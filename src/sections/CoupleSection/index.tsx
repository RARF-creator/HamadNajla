import React, { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import {
  GoldDivider,
  GoldFrame,
  SubtleGeometricLattice,
} from '../../components/GoldFrame';
import { ParticleEffects } from '../../components/ParticleEffects';

gsap.registerPlugin(ScrollTrigger);

interface CoupleSectionProps {
  isRevealed: boolean;
  onContinue?: () => void;
}

export const CoupleSection: React.FC<CoupleSectionProps> = ({
  isRevealed,
  onContinue,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const groomWrapRef = useRef<HTMLDivElement | null>(null);
  const brideWrapRef = useRef<HTMLDivElement | null>(null);
  const ampersandRef = useRef<HTMLDivElement | null>(null);

  // Set deterministic pre-reveal state before first paint so the master GSAP
  // transition timeline owns every reveal property with zero Framer Motion competition.
  useLayoutEffect(() => {
    if (!sectionRef.current || isRevealed) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.set('[data-couple-stage="bismillah"]', { opacity: 0, y: 12 });
      gsap.set('[data-couple-stage="subtitle"]', { opacity: 0, y: 10 });
      gsap.set('[data-couple-stage="groom-label"]', { opacity: 0, y: 8 });
      gsap.set('[data-groom-word]', { opacity: 0, y: 16 });
      gsap.set('[data-couple-stage="divider"]', { opacity: 0, scale: 0.92 });
      gsap.set('[data-couple-stage="bride-label"]', { opacity: 0, y: 8 });
      gsap.set('[data-bride-word]', { opacity: 0, y: 16 });
      gsap.set('[data-couple-stage="meta"]', { opacity: 0, y: 10 });
    }, sectionRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Subtle scroll parallax activates only after the opening transition settles
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !sectionRef.current || !isRevealed) return;

    const ctx = gsap.context(() => {
      gsap.to(groomWrapRef.current, {
        y: -16,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.85,
        },
      });

      gsap.to(brideWrapRef.current, {
        y: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.85,
        },
      });

      gsap.to(ampersandRef.current, {
        scale: 1.05,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.85,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isRevealed]);

  const groomWords = weddingConfig.couple.groom.split(' ');
  const brideWords = weddingConfig.couple.bride.split(' ');

  return (
    <section
      id="couple"
      ref={sectionRef}
      aria-label="The Couple — A Beautiful Beginning"
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden bg-[#FAF9F5] px-7 sm:px-14 md:px-20 py-14 sm:py-24"
    >
      {/* Single shared canvas background across the entire opening-to-couple composition */}
      <div aria-hidden="true" className="paper-grain absolute inset-0 pointer-events-none" />
      <SubtleGeometricLattice />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(255,255,255,0.92) 0%, rgba(245,240,229,0.48) 60%, rgba(250,249,245,1) 100%)',
        }}
      />

      <GoldFrame animateDraw={false} />
      <ParticleEffects density="low" />

      <div
        id="couple-content"
        className="relative z-20 w-full max-w-3xl mx-auto text-center px-2 sm:px-8 min-w-0"
      >
        {/* Bismillah */}
        <div data-couple-stage="bismillah" className="mb-6 sm:mb-8">
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic text-[clamp(1.45rem,4.5vw,2.15rem)] text-[#69765F] leading-relaxed"
          >
            {weddingConfig.islamicOpening.arabicBismillah}
          </p>
          <p className="mt-1.5 font-display italic text-sm sm:text-base text-[#7C8975] text-balance px-2">
            “{weddingConfig.islamicOpening.englishBismillah}”
          </p>
        </div>

        <p
          data-couple-stage="subtitle"
          className="text-[11px] sm:text-xs tracking-[0.26em] sm:tracking-[0.3em] uppercase text-[#69765F] font-medium mb-7 sm:mb-9"
        >
          A Beautiful Beginning
        </p>

        {/* The Groom */}
        <div ref={groomWrapRef} className="mb-5 sm:mb-6 min-w-0">
          <p
            data-couple-stage="groom-label"
            className="text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#7C8975] mb-2"
          >
            The Groom
          </p>
          <h1 className="font-calligraphy text-[clamp(2.3rem,8.5vw,5rem)] text-[#46483F] leading-[1.15] px-1">
            <span className="inline-flex flex-wrap justify-center gap-x-[0.26em] max-w-full">
              {groomWords.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  data-groom-word=""
                  className="inline-block whitespace-nowrap"
                >
                  {word}
                </span>
              ))}
            </span>
          </h1>
        </div>

        {/* Geometric gold divider + central ampersand */}
        <div ref={ampersandRef} className="my-5 sm:my-6">
          <div data-couple-stage="divider" className="flex flex-col items-center">
            <GoldDivider className="mb-2" />
            <span className="font-display italic text-2xl sm:text-3xl text-[#B99B5D]">
              &amp;
            </span>
            <GoldDivider className="mt-2" />
          </div>
        </div>

        {/* The Bride */}
        <div ref={brideWrapRef} className="mt-5 sm:mt-6 min-w-0">
          <p
            data-couple-stage="bride-label"
            className="text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#7C8975] mb-2"
          >
            The Bride
          </p>
          <h1 className="font-calligraphy text-[clamp(2.3rem,8.5vw,5rem)] text-[#46483F] leading-[1.15] px-1">
            <span className="inline-flex flex-wrap justify-center gap-x-[0.26em] max-w-full">
              {brideWords.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  data-bride-word=""
                  className="inline-block whitespace-nowrap"
                >
                  {word}
                </span>
              ))}
            </span>
          </h1>
        </div>

        {/* Date metadata & Read Invitation button */}
        <div
          data-couple-stage="meta"
          className="mt-9 sm:mt-11 flex flex-col items-center gap-5"
        >
          <p className="font-serif-secondary text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.18em] uppercase text-[#69765F] text-balance leading-relaxed">
            {weddingConfig.date.dayOfWeek}, {weddingConfig.date.fullDate}{' '}
            <span className="text-[#D6BD83] mx-1.5">·</span>{' '}
            {weddingConfig.date.hijriDate}{' '}
            <span className="text-[#D6BD83] mx-1.5">·</span>{' '}
            {weddingConfig.venues.weddingVenue.city}
          </p>

          {onContinue && (
            <button
              type="button"
              onClick={onContinue}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs tracking-[0.22em] uppercase text-[#46483F] border border-[#D6BD83]/85 bg-[#FAF9F5]/90 hover:bg-[#F5F0E5] hover:border-[#B99B5D] hover:shadow-[0_0_20px_rgba(214,189,131,0.28)] transition-all duration-300 rounded-[2px] whitespace-nowrap"
            >
              <span>Read Invitation</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#B99B5D] animate-bounce" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
