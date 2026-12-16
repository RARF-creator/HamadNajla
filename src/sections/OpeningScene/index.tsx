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
  const hasRunMasterRef = useRef(false);

  // Subtle initial entrance on page load using GSAP (runs once on mount; never reverts when opening begins)
  useEffect(() => {
    if (isRevealed) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        introRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.85, delay: 0.12, ease: 'power2.out' }
      );
      gsap.fromTo(
        envelopeWrapRef.current,
        { opacity: 0, y: 20, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.9, delay: 0.25, ease: 'power3.out' }
      );
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.45, ease: 'power2.out' }
      );
    }, overlayRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Single master GSAP timeline coordinating Steps 1–4 seamlessly across foreground card + underlying CoupleSection
  useEffect(() => {
    if (!isOpeningAnimation || hasRunMasterRef.current) return;
    hasRunMasterRef.current = true;

    const handles = envelopeHandlesRef.current;
    const coupleContent = document.getElementById('couple-content');
    if (!handles || !handles.innerCard || !handles.envelopeBody || !coupleContent) {
      onAnimationCompleteRef.current();
      return;
    }

    const q = gsap.utils.selector(coupleContent);
    const stageBismillah = q('[data-couple-stage="bismillah"]');
    const stageSubtitle = q('[data-couple-stage="subtitle"]');
    const stageGroom = q('[data-couple-stage="groom"]');
    const stageDivider = q('[data-couple-stage="divider"]');
    const stageBride = q('[data-couple-stage="bride"]');
    const stageMeta = q('[data-couple-stage="meta"]');

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      gsap.set(
        [stageBismillah, stageSubtitle, stageGroom, stageDivider, stageBride, stageMeta],
        { opacity: 1, y: 0, scale: 1, clearProps: 'filter,transform' }
      );
      if (overlayRef.current) {
        overlayRef.current.style.visibility = 'hidden';
        overlayRef.current.style.pointerEvents = 'none';
      }
      onAnimationCompleteRef.current();
      return;
    }

    // Kill any remaining entrance tweens so the master timeline has exclusive control
    gsap.killTweensOf([introRef.current, envelopeWrapRef.current, ctaRef.current]);

    // Calculate responsive transform geometry relative to the actual viewport & card dimensions
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cardRect = handles.innerCard.getBoundingClientRect();
    const envRect = handles.envelopeBody.getBoundingClientRect();

    const emergeY = -Math.min(118, Math.max(54, envRect.height * 0.33));
    const pocketDropY = Math.min(84, Math.max(42, envRect.height * 0.2));
    const centerDeltaX = vw / 2 - (cardRect.left + cardRect.width / 2);
    const centerDeltaY = vh / 2 - (cardRect.top + cardRect.height / 2);

    const rawCoverScale =
      Math.max(vw / Math.max(1, cardRect.width), vh / Math.max(1, cardRect.height)) * 1.14;
    const expandScale = Math.max(1.65, Math.min(4.1, rawCoverScale));

    const ctx = gsap.context(() => {
      const master = gsap.timeline({
        onComplete: () => {
          gsap.set(
            [stageBismillah, stageSubtitle, stageGroom, stageDivider, stageBride, stageMeta],
            { opacity: 1, y: 0, scale: 1, clearProps: 'filter,transform' }
          );
          if (overlayRef.current) {
            overlayRef.current.style.visibility = 'hidden';
            overlayRef.current.style.pointerEvents = 'none';
          }
          onAnimationCompleteRef.current();
        },
      });

      // STEP 1A (0.00s – 0.45s): Intro header & CTA recede gently; wax seal fractures
      master
        .to(
          introRef.current,
          { opacity: 0, y: -12, duration: 0.42, ease: 'power2.out' },
          0
        )
        .to(
          ctaRef.current,
          { opacity: 0, y: 10, duration: 0.36, ease: 'power2.out' },
          0
        )
        .to(
          handles.sealGlow,
          { opacity: 0.9, scale: 1.35, duration: 0.22, ease: 'power2.out' },
          0
        )
        .to(handles.seal, { scale: 1.06, duration: 0.2, ease: 'power2.out' }, 0)
        .to(
          handles.sealLeft,
          { x: -18, y: -7, rotation: -18, opacity: 0, duration: 0.44, ease: 'power2.inOut' },
          0.16
        )
        .to(
          handles.sealRight,
          { x: 18, y: 7, rotation: 18, opacity: 0, duration: 0.44, ease: 'power2.inOut' },
          0.16
        )
        .fromTo(
          handles.burst,
          { scale: 0.45, opacity: 0.85 },
          { scale: 2.25, opacity: 0, duration: 0.58, ease: 'power2.out' },
          0.18
        )
        .to(
          handles.sealGlow,
          { opacity: 0, duration: 0.28, ease: 'power2.out' },
          0.3
        );

      // STEP 1B (0.42s – 1.28s): 3D Envelope flap opens smoothly
      master
        .to(
          handles.flap,
          {
            rotateX: -176,
            duration: 0.86,
            ease: 'power3.inOut',
            transformPerspective: 1500,
          },
          0.42
        )
        .set(handles.flap, { zIndex: 5 }, 0.86);

      // STEP 1C (0.94s – 1.72s): Invitation card emerges smoothly from pocket
      master.to(
        handles.innerCard,
        {
          y: emergeY,
          scale: 1.06,
          duration: 0.78,
          ease: 'power3.out',
        },
        0.94
      );

      // STEP 2A (1.68s – 2.48s): Envelope pocket recedes smoothly while card glides to exact viewport center
      master
        .set(handles.innerCard, { zIndex: 30 }, 1.66)
        .to(
          [handles.backPocket, handles.frontPocket, handles.flap],
          {
            y: pocketDropY,
            scale: 0.94,
            opacity: 0,
            duration: 0.78,
            ease: 'power2.inOut',
          },
          1.68
        )
        .to(
          handles.innerCard,
          {
            x: centerDeltaX,
            y: centerDeltaY,
            scale: 1.15,
            duration: 0.8,
            ease: 'power2.inOut',
          },
          1.68
        );

      // STEP 2B (2.22s – 4.05s): Invitation expands seamlessly past viewport edges and blends into shared canvas
      master
        .to(
          handles.innerCardText,
          {
            opacity: 0,
            duration: 0.55,
            ease: 'power2.out',
          },
          2.18
        )
        .to(
          handles.innerCard,
          {
            scale: expandScale,
            duration: 1.62,
            ease: 'power2.inOut',
          },
          2.22
        )
        .to(
          handles.innerCard,
          {
            opacity: 0,
            duration: 1.18,
            ease: 'power1.inOut',
          },
          2.85
        );

      // STEP 3 (2.48s – 4.65s): CoupleSection underneath emerges in exact choreographed order while card expands
      master
        .to(
          stageBismillah,
          { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out' },
          2.48
        )
        .to(
          stageSubtitle,
          { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' },
          2.74
        )
        .to(
          stageGroom,
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.85,
            ease: 'power3.out',
          },
          2.96
        )
        .to(
          stageDivider,
          { opacity: 1, scale: 1, duration: 0.65, ease: 'power2.out' },
          3.26
        )
        .to(
          stageBride,
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.85,
            ease: 'power3.out',
          },
          3.46
        )
        .to(
          stageMeta,
          { opacity: 1, y: 0, duration: 0.78, ease: 'power2.out' },
          3.86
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
