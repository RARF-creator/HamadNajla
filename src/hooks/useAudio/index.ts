import { useCallback, useEffect, useRef } from 'react';

interface UseAudioOptions {
  src: string;
  targetVolume?: number;
}

export interface UseBackgroundAudioReturn {
  /**
   * Call synchronously inside the user's envelope-open click gesture.
   * Unlocks Web Audio / HTMLAudio playback permission silently without playing audible sound.
   */
  authorizeInGesture: () => void;
  /**
   * Call immediately when the envelope-to-couple transition reaches completion.
   * Starts continuous looping playback with zero delay, smoothly ramping to targetVolume (0.12).
   */
  startAfterTransition: () => void;
}

export function useAudio({
  src,
  targetVolume = 0.12,
}: UseAudioOptions): UseBackgroundAudioReturn {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioBufferRef = useRef<AudioBuffer | null>(null);
  const bufferSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Fallback HTMLAudioElement in case fetch/decodeAudioData is still in flight
  const htmlAudioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);

  const transitionDoneRef = useRef(false);
  const isPlayingRef = useRef(false);
  const retryHandlerRef = useRef<(() => void) | null>(null);

  const cancelRafFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      window.cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const clearRetryListeners = useCallback(() => {
    if (!retryHandlerRef.current) return;
    window.removeEventListener('pointerdown', retryHandlerRef.current);
    window.removeEventListener('keydown', retryHandlerRef.current);
    retryHandlerRef.current = null;
  }, []);

  const stopAll = useCallback(() => {
    cancelRafFade();
    clearRetryListeners();
    if (bufferSourceRef.current) {
      try {
        bufferSourceRef.current.stop();
        bufferSourceRef.current.disconnect();
      } catch {
        // Ignore if already stopped
      }
      bufferSourceRef.current = null;
    }
    if (htmlAudioRef.current) {
      htmlAudioRef.current.pause();
      htmlAudioRef.current.currentTime = 0;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      void audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
    isPlayingRef.current = false;
  }, [cancelRafFade, clearRetryListeners]);

  // Preload and pre-decode the uploaded MP3 immediately on mount so playback has zero startup delay
  useEffect(() => {
    let cancelled = false;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

    if (AudioCtx) {
      try {
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;

        fetch(src)
          .then((res) => {
            if (!res.ok) throw new Error('Audio fetch failed');
            return res.arrayBuffer();
          })
          .then((arrayBuffer) => ctx.decodeAudioData(arrayBuffer))
          .then((decoded) => {
            if (!cancelled) {
              audioBufferRef.current = decoded;
            }
          })
          .catch(() => {
            // HTMLAudioElement fallback remains available below
          });
      } catch {
        // Ignore if AudioContext cannot be constructed before gesture
      }
    }

    const htmlAudio = new Audio(src);
    htmlAudio.loop = true;
    htmlAudio.controls = false;
    htmlAudio.preload = 'auto';
    htmlAudio.volume = 0;
    htmlAudio.muted = true;
    htmlAudio.load();
    htmlAudioRef.current = htmlAudio;

    const handleUnload = () => {
      stopAll();
    };

    window.addEventListener('beforeunload', handleUnload);
    window.addEventListener('pagehide', handleUnload);

    return () => {
      cancelled = true;
      window.removeEventListener('beforeunload', handleUnload);
      window.removeEventListener('pagehide', handleUnload);
      stopAll();
      if (htmlAudioRef.current) {
        htmlAudioRef.current.src = '';
        htmlAudioRef.current = null;
      }
    };
  }, [src, stopAll]);

  const fadeHtmlAudioTo = useCallback(
    (audio: HTMLAudioElement, to: number, durationMs: number) => {
      cancelRafFade();
      const from = audio.volume;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        audio.volume = Math.max(0, Math.min(1, from + (to - from) * eased));

        if (progress < 1) {
          fadeRafRef.current = window.requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
        }
      };

      fadeRafRef.current = window.requestAnimationFrame(step);
    },
    [cancelRafFade]
  );

  const attachGracefulRetry = useCallback(
    (retryFn: () => void) => {
      if (retryHandlerRef.current) return;

      const handleRetry = () => {
        if (!transitionDoneRef.current || isPlayingRef.current) return;
        clearRetryListeners();
        retryFn();
      };

      retryHandlerRef.current = handleRetry;
      window.addEventListener('pointerdown', handleRetry, { passive: true });
      window.addEventListener('keydown', handleRetry, { passive: true });
    },
    [clearRetryListeners]
  );

  const startBufferSource = useCallback(
    (ctx: AudioContext, buffer: AudioBuffer) => {
      if (isPlayingRef.current || bufferSourceRef.current) return;

      const gainNode = ctx.createGain();
      const now = ctx.currentTime;
      gainNode.gain.setValueAtTime(0.001, now);
      gainNode.gain.linearRampToValueAtTime(targetVolume, now + 0.65);

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.connect(gainNode);
      gainNode.connect(ctx.destination);
      source.start(0);

      bufferSourceRef.current = source;
      gainNodeRef.current = gainNode;
      isPlayingRef.current = true;
      clearRetryListeners();
    },
    [clearRetryListeners, targetVolume]
  );

  const startPlaybackNow = useCallback(() => {
    if (isPlayingRef.current) return;

    const ctx = audioCtxRef.current;
    const buffer = audioBufferRef.current;

    // Preferred path: Zero-latency Web Audio API sample-accurate playback
    if (ctx && buffer && ctx.state !== 'closed') {
      if (ctx.state === 'running') {
        try {
          startBufferSource(ctx, buffer);
          return;
        } catch {
          // Fall through to HTMLAudioElement
        }
      } else if (ctx.state === 'suspended') {
        void ctx
          .resume()
          .then(() => {
            if (!isPlayingRef.current && ctx.state === 'running') {
              startBufferSource(ctx, buffer);
            }
          })
          .catch(() => {
            attachGracefulRetry(startPlaybackNow);
          });
        return;
      }
    }

    // Fallback path: Preloaded HTMLAudioElement
    const htmlAudio = htmlAudioRef.current;
    if (!htmlAudio) return;

    htmlAudio.currentTime = 0;
    htmlAudio.muted = false;
    htmlAudio.volume = 0;

    const playPromise = htmlAudio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          isPlayingRef.current = true;
          clearRetryListeners();
          fadeHtmlAudioTo(htmlAudio, targetVolume, 650);
        })
        .catch(() => {
          isPlayingRef.current = false;
          attachGracefulRetry(startPlaybackNow);
        });
    } else {
      isPlayingRef.current = true;
      clearRetryListeners();
      fadeHtmlAudioTo(htmlAudio, targetVolume, 650);
    }
  }, [
    attachGracefulRetry,
    clearRetryListeners,
    fadeHtmlAudioTo,
    startBufferSource,
    targetVolume,
  ]);

  const authorizeInGesture = useCallback(() => {
    // 1. Unlock Web Audio API synchronously inside the click gesture
    const ctx = audioCtxRef.current;
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume();
    }

    // 2. Also unlock the HTMLAudioElement silently in case buffer decode hasn't completed
    const htmlAudio = htmlAudioRef.current;
    if (htmlAudio) {
      htmlAudio.muted = true;
      htmlAudio.volume = 0;
      const playPromise = htmlAudio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (!transitionDoneRef.current) {
              htmlAudio.pause();
              htmlAudio.currentTime = 0;
            }
          })
          .catch(() => {
            // Handled gracefully if blocked
          });
      }
    }
  }, []);

  const startAfterTransition = useCallback(() => {
    transitionDoneRef.current = true;
    startPlaybackNow();
  }, [startPlaybackNow]);

  return {
    authorizeInGesture,
    startAfterTransition,
  };
}
