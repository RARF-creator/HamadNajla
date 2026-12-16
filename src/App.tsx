import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { weddingConfig } from './config/weddingConfig';
import { useAudio } from './hooks/useAudio';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { OpeningScene } from './sections/OpeningScene';
import { CoupleSection } from './sections/CoupleSection';
import { InvitationSection } from './sections/InvitationSection';
import { DateSection } from './sections/DateSection';
import { LocationSection } from './sections/LocationSection';
import { DuaSection } from './sections/DuaSection';
import { ClosingSection } from './sections/ClosingSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isRevealed, setIsRevealed] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  const audio = useAudio({
    src: weddingConfig.audio.path,
    targetVolume: weddingConfig.audio.defaultVolume,
  });

  // Preload and decode static image assets & fonts silently before user starts transition
  useEffect(() => {
    const preloadAssets = () => {
      if (document.fonts && typeof document.fonts.ready?.then === 'function') {
        void document.fonts.ready;
      }

      const imagePaths = [
        weddingConfig.venues.startingLocation.qrImagePath,
        weddingConfig.venues.weddingVenue.qrImagePath,
      ];

      for (const path of imagePaths) {
        const img = new Image();
        img.src = path;
        if (typeof img.decode === 'function') {
          void img.decode().catch(() => {
            // Ignore decode errors
          });
        }
      }
    };

    const idleApi = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof idleApi.requestIdleCallback === 'function') {
      const idleId = idleApi.requestIdleCallback(preloadAssets, { timeout: 1200 });
      return () => idleApi.cancelIdleCallback?.(idleId);
    }

    const timerId = globalThis.setTimeout(preloadAssets, 150);
    return () => globalThis.clearTimeout(timerId);
  }, []);

  // Lock page scrolling cleanly ONLY while the envelope is closed/opening, unlock permanently once revealed
  useEffect(() => {
    if (isRevealed) {
      document.documentElement.style.overflowY = '';
      return;
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    document.documentElement.style.overflowY = 'hidden';

    return () => {
      document.documentElement.style.overflowY = '';
    };
  }, [isRevealed]);

  // Initialize smooth scrolling with Lenis synced to GSAP ScrollTrigger once revealed
  useEffect(() => {
    if (!isRevealed) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isRevealed]);

  const handleOpenEnvelopeStart = useCallback(() => {
    // Unlock playback permission inside the user's click gesture without playing audible sound yet
    audio.authorizeInGesture();
  }, [audio]);

  const handleAnimationComplete = useCallback(() => {
    setIsRevealed(true);
    // Start uploaded background audio at ~12% volume immediately after transition completes
    audio.startAfterTransition();
  }, [audio]);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleScrollTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FAF9F5] text-[#46483F]">
      <CustomCursor />
      <ScrollProgress visible={isRevealed} onScrollTop={handleScrollTop} />

      <main className="relative">
        {/* Hero composition: CoupleSection shared background/content + foreground OpeningScene overlay */}
        <div className="relative">
          <CoupleSection
            isRevealed={isRevealed}
            onContinue={() => scrollToSection('invitation')}
          />
          <OpeningScene
            isRevealed={isRevealed}
            onOpenEnvelopeStart={handleOpenEnvelopeStart}
            onAnimationComplete={handleAnimationComplete}
          />
        </div>

        <InvitationSection />
        <DateSection />
        <LocationSection />
        <DuaSection />
        <ClosingSection onBackToBeginning={handleScrollTop} />
      </main>
    </div>
  );
}
