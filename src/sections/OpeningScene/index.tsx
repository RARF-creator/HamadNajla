import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { Envelope, EnvelopeHandles } from '../../components/Envelope';

interface OpeningSceneProps {
  isRevealed: boolean;
  onOpenEnvelopeStart: () => void;
  onAnimationComplete: () => void;
}

export const OpeningScene: React.FC<OpeningSceneProps> = ({
  isRevealed,
  onOpenEnvelopeStart,
  onAnimationComplete,
}) => {
  const [isOpeningAnimation, setIsOpeningAnimation] = useState(false);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const introRef = useRef<HTMLDivElement | null>(null);
  const envelopeWrapRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const envelopeHandlesRef = useRef<EnvelopeHandles | null>(null);

  const onAnimationCompleteRef = useRef(onAnimationComplete);
  onAnimationCompleteRef.current = onAnimationComplete;

  // Stage 1: Subtle initial appearance on fresh load
  useEffect(() => {
    if (isRevealed) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        introRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.78, delay: 0.08, ease: 'power2.out', force3D: true }
      );
      gsap.fromTo(
        envelopeWrapRef.current,
        { opacity: 0, y: 16, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.88,
          delay: 0.18,
          ease: 'power3.out',
          force3D: true,
        }
      );
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.75, delay: 0.36, ease: 'power2.out', force3D: true }
      );
    }, overlayRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Single master GSAP timeline coordinating all 4 stages into CoupleSection at 60fps
  useEffect(() => {
    if (!isOpeningAnimation) return;

    const handles = envelopeHandlesRef.current;
    const coupleContent = document.getElementById('couple-content');
    if (!handles || !handles.innerCard || !handles.envelopeBody || !coupleContent) {
      onAnimationCompleteRef.current();
      return;
    }

    const q = gsap.utils.selector(coupleContent);
    const stageBismillah = q('[data-couple-stage="bismillah"]');
    const stageSubtitle = q('[data-couple-stage="subtitle"]');
    const stageGroomLabel = q('[data-couple-stage="groom-label"]');
    const stageGroomWords = q('[data-groom-word]');
    const stageDivider = q('[data-couple-stage="divider"]');
    const stageBrideLabel = q('[data-couple-stage="bride-label"]');
    const stageBrideWords = q('[data-bride-word]');
    const stageMeta = q('[data-couple-stage="meta"]');

    const allCoupleTargets = [
      ...stageBismillah,
      ...stageSubtitle,
      ...stageGroomLabel,
      ...stageGroomWords,
      ...stageDivider,
      ...stageBrideLabel,
      ...stageBrideWords,
      ...stageMeta,
    ];

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      gsap.set(allCoupleTargets, {
        opacity: 1,
        y: 0,
        scale: 1,
        clearProps: 'transform,willChange',
      });
      if (overlayRef.current) {
        overlayRef.current.style.visibility = 'hidden';
        overlayRef.current.style.pointerEvents = 'none';
      }
      onAnimationCompleteRef.current();
      return;
    }

    // Kill any remaining entrance tweens so the master timeline has exclusive control
    gsap.killTweensOf([introRef.current, envelopeWrapRef.current, ctaRef.current]);

    // Calculate responsive geometry relative to actual viewport & element bounds
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cardRect = handles.innerCard.getBoundingClientRect();
    const envRect = handles.envelopeBody.getBoundingClientRect();

    // Keep emerging card cleanly inside viewport even on compact mobile heights
    const maxSafeEmerge = Math.max(48, cardRect.top - 36);
    const emergeY = -Math.min(envRect.height * 0.52, maxSafeEmerge);
    const pocketDropY = Math.min(82, Math.max(40, envRect.height * 0.22));
    const centerDeltaX = vw / 2 - (cardRect.left + cardRect.width / 2);
    const centerDeltaY = vh / 2 - (cardRect.top + cardRect.height / 2);

    const isMobile = vw < 640;
    const rawCoverScale = isMobile
      ? (vw / Math.max(1, cardRect.width)) * 1.18
      : Math.max(vw / Math.max(1, cardRect.width), vh / Math.max(1, cardRect.height)) * 1.08;
    const expandScale = Math.max(1.65, Math.min(3.15, rawCoverScale));

    const animatedNodes = [
      introRef.current,
      ctaRef.current,
      handles.flap,
      handles.sealLeft,
      handles.sealRight,
      handles.burst,
      handles.backPocket,
      handles.frontPocket,
      handles.innerCard,
      handles.innerCardText,
      ...allCoupleTargets,
    ];

    const ctx = gsap.context(() => {
      gsap.set(animatedNodes, { willChange: 'transform, opacity' });

      const master = gsap.timeline({
        defaults: { force3D: true },
        onComplete: () => {
          gsap.set(allCoupleTargets, {
            opacity: 1,
            y: 0,
            scale: 1,
            clearProps: 'transform,willChange',
          });
          gsap.set(
            [
              introRef.current,
              ctaRef.current,
              handles.flap,
              handles.sealLeft,
              handles.sealRight,
              handles.burst,
              handles.backPocket,
              handles.frontPocket,
              handles.innerCard,
              handles.innerCardText,
            ],
            { clearProps: 'willChange' }
          );
          if (overlayRef.current) {
            overlayRef.current.style.visibility = 'hidden';
            overlayRef.current.style.pointerEvents = 'none';
          }
          onAnimationCompleteRef.current();
        },
      });

      // STAGE 2 (0.00s – 0.50s): Button press feedback, header fade, wax seal highlight & dissolution
      master
        .to(ctaRef.current, { scale: 0.96, duration: 0.1, ease: 'power2.out' }, 0)
        .to(ctaRef.current, { opacity: 0, y: 8, duration: 0.32, ease: 'power2.out' }, 0.08)
        .to(
          introRef.current,
          { opacity: 0, y: -10, duration: 0.4, ease: 'power2.out' },
          0.02
        )
        .to(
          handles.sealGlow,
          { opacity: 0.9, scale: 1.3, duration: 0.2, ease: 'power2.out' },
          0
        )
        .to(handles.seal, { scale: 1.06, duration: 0.18, ease: 'power2.out' }, 0)
        .to(
          handles.sealLeft,
          { x: -16, y: -6, rotation: -14, opacity: 0, duration: 0.42, ease: 'power2.inOut' },
          0.14
        )
        .to(
          handles.sealRight,
          { x: 16, y: 6, rotation: 14, opacity: 0, duration: 0.42, ease: 'power2.inOut' },
          0.14
        )
        .fromTo(
          handles.burst,
          { scale: 0.45, opacity: 0.8 },
          { scale: 2.15, opacity: 0, duration: 0.54, ease: 'power2.out' },
          0.16
        )
        .to(
          handles.sealGlow,
          { opacity: 0, duration: 0.26, ease: 'power2.out' },
          0.26
        );

      // STAGE 3 (0.36s – 1.24s): True two-sided 3D flap rotates upward around top hinge & moves behind card
      master
        .to(
          handles.flap,
          {
            rotateX: 174,
            duration: 0.88,
            ease: 'power2.inOut',
            transformPerspective: 1400,
          },
          0.36
        )
        .set(handles.flap, { zIndex: 5 }, 0.8);

      // STAGE 4A (0.82s – 1.62s): Invitation card emerges smoothly upward from pocket
      master.to(
        handles.innerCard,
        {
          y: emergeY,
          scale: 1.05,
          duration: 0.8,
          ease: 'power3.out',
        },
        0.82
      );

      // STAGE 4B (1.44s – 2.26s): Envelope pocket & open flap recede cleanly while card settles at center
      master
        .set(handles.innerCard, { zIndex: 30 }, 1.42)
        .to(
          [handles.backPocket, handles.frontPocket, handles.flap],
          {
            y: pocketDropY,
            scale: 0.94,
            opacity: 0,
            duration: 0.78,
            ease: 'power2.inOut',
          },
          1.44
        )
        .to(
          handles.innerCard,
          {
            x: centerDeltaX,
            y: centerDeltaY,
            scale: 1.14,
            duration: 0.82,
            ease: 'power3.out',
          },
          1.44
        );

      // STAGE 5 (2.18s – 3.92s): Invitation smoothly expands & dissolves into the shared background
      master
        .to(
          handles.innerCardText,
          {
            opacity: 0,
            duration: 0.52,
            ease: 'power2.out',
          },
          2.14
        )
        .to(
          handles.innerCard,
          {
            scale: expandScale,
            duration: 1.56,
            ease: 'power2.inOut',
          },
          2.18
        )
        .to(
          handles.innerCard,
          {
            opacity: 0,
            duration: 1.12,
            ease: 'power1.inOut',
          },
          2.78
        );

      // STAGE 6 (2.36s – 4.42s): CoupleSection emerges in exact choreographed sequence behind expanding card
      master
        .to(
          stageBismillah,
          { opacity: 1, y: 0, duration: 0.72, ease: 'power2.out' },
          2.36
        )
        .to(
          stageSubtitle,
          { opacity: 1, y: 0, duration: 0.62, ease: 'power2.out' },
          2.6
        )
        .to(
          stageGroomLabel,
          { opacity: 1, y: 0, duration: 0.52, ease: 'power2.out' },
          2.78
        )
        .to(
          stageGroomWords,
          { opacity: 1, y: 0, duration: 0.78, stagger: 0.1, ease: 'power3.out' },
          2.84
        )
        .to(
          stageDivider,
          { opacity: 1, scale: 1, duration: 0.62, ease: 'power2.out' },
          3.12
        )
        .to(
          stageBrideLabel,
          { opacity: 1, y: 0, duration: 0.52, ease: 'power2.out' },
          3.28
        )
        .to(
          stageBrideWords,
          { opacity: 1, y: 0, duration: 0.78, stagger: 0.1, ease: 'power3.out' },
          3.34
        )
        .to(
          stageMeta,
          { opacity: 1, y: 0, duration: 0.76, ease: 'power2.out' },
          3.68
        );
    });

    return () => ctx.revert();
  }, [isOpeningAnimation]);

  const handleOpenClick = () => {
    if (isOpeningAnimation || isRevealed) return;
    setIsOpeningAnimation(true);
    onOpenEnvelopeStart();
  };

  return (
    <div
      ref={overlayRef}
      aria-label="Wedding Invitation Envelope"
      aria-hidden={isRevealed}
      className={`absolute inset-0 z-30 w-full h-[100dvh] flex flex-col items-center justify-center overflow-hidden px-6 sm:px-10 py-10 ${
        isRevealed || isOpeningAnimation ? 'pointer-events-none' : 'pointer-events-auto'
      } ${isRevealed ? 'invisible' : ''}`}
    >
      <div className="relative z-20 w-full max-w-3xl mx-auto flex flex-col items-center text-center px-3 sm:px-6 min-w-0">
        {/* Introductory Bismillah & Tagline */}
        <div ref={introRef} className="flex flex-col items-center">
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic text-2xl sm:text-3xl md:text-[34px] text-[#69765F] leading-relaxed mb-2"
          >
            {weddingConfig.islamicOpening.arabicBismillah}
          </p>

          <p className="font-display italic text-sm sm:text-base text-[#7C8975] max-w-md text-balance">
            “{weddingConfig.islamicOpening.englishBismillah}”
          </p>

          <p className="mt-2 mb-7 sm:mb-9 text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#46483F]/80 font-medium max-w-md text-balance">
            {weddingConfig.islamicOpening.tagline}
          </p>
        </div>

        {/* Centerpiece 3D Envelope */}
        <div ref={envelopeWrapRef} className="w-full">
          <Envelope ref={envelopeHandlesRef} isOpening={isOpeningAnimation} />
        </div>

        {/* Open Your Invitation CTA */}
        <div ref={ctaRef} className="mt-8 sm:mt-10">
          <button
            type="button"
            onClick={handleOpenClick}
            disabled={isOpeningAnimation}
            className="group relative inline-flex items-center gap-3 px-7 sm:px-9 py-3.5 bg-[#FAF9F5] border border-[#D6BD83] text-[#46483F] text-xs sm:text-sm tracking-[0.2em] uppercase font-medium rounded-[2px] shadow-[0_8px_24px_-8px_rgba(185,155,93,0.3)] hover:border-[#B99B5D] hover:scale-[1.03] hover:bg-[#F5F0E5] hover:shadow-[0_0_28px_rgba(214,189,131,0.42)] active:scale-[0.96] transition-all duration-300 disabled:pointer-events-none whitespace-nowrap"
          >
            <span>Open Your Invitation</span>
            <ArrowRight className="w-4 h-4 text-[#B99B5D] transition-transform duration-300 group-hover:translate-x-1.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
