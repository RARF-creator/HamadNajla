import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { weddingConfig } from '../../config/weddingConfig';

export interface EnvelopeHandles {
  envelopeBody: HTMLDivElement | null;
  backPocket: HTMLDivElement | null;
  frontPocket: HTMLDivElement | null;
  flap: HTMLDivElement | null;
  sealGlow: HTMLDivElement | null;
  sealLeft: HTMLDivElement | null;
  sealRight: HTMLDivElement | null;
  seal: HTMLDivElement | null;
  burst: HTMLDivElement | null;
  innerCard: HTMLDivElement | null;
  innerCardText: HTMLDivElement | null;
}

interface EnvelopeProps {
  isOpening: boolean;
}

export const Envelope = forwardRef<EnvelopeHandles, EnvelopeProps>(
  ({ isOpening }, ref) => {
    const envelopeBodyRef = useRef<HTMLDivElement | null>(null);
    const backPocketRef = useRef<HTMLDivElement | null>(null);
    const frontPocketRef = useRef<HTMLDivElement | null>(null);
    const flapRef = useRef<HTMLDivElement | null>(null);
    const sealRef = useRef<HTMLDivElement | null>(null);
    const sealGlowRef = useRef<HTMLDivElement | null>(null);
    const sealLeftRef = useRef<HTMLDivElement | null>(null);
    const sealRightRef = useRef<HTMLDivElement | null>(null);
    const burstRef = useRef<HTMLDivElement | null>(null);
    const innerCardRef = useRef<HTMLDivElement | null>(null);
    const innerCardTextRef = useRef<HTMLDivElement | null>(null);

    useImperativeHandle(ref, () => ({
      get envelopeBody() {
        return envelopeBodyRef.current;
      },
      get backPocket() {
        return backPocketRef.current;
      },
      get frontPocket() {
        return frontPocketRef.current;
      },
      get flap() {
        return flapRef.current;
      },
      get seal() {
        return sealRef.current;
      },
      get sealGlow() {
        return sealGlowRef.current;
      },
      get sealLeft() {
        return sealLeftRef.current;
      },
      get sealRight() {
        return sealRightRef.current;
      },
      get burst() {
        return burstRef.current;
      },
      get innerCard() {
        return innerCardRef.current;
      },
      get innerCardText() {
        return innerCardTextRef.current;
      },
    }));

    return (
      <div
        className={`envelope-stage relative w-full max-w-[300px] sm:max-w-[440px] md:max-w-[500px] mx-auto select-none ${
          !isOpening ? 'animate-float-idle' : ''
        }`}
      >
        <div
          ref={envelopeBodyRef}
          className="relative w-full aspect-[1.45/1] rounded-[3px]"
        >
          {/* Back envelope body + soft shadow + inner liner (sibling to innerCard so fading it never fades innerCard) */}
          <div ref={backPocketRef} className="absolute inset-0" style={{ zIndex: 4 }}>
            <div
              aria-hidden="true"
              className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[82%] h-10 rounded-full pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(70, 72, 63, 0.14) 0%, rgba(70, 72, 63, 0) 72%)',
              }}
            />
            <div className="absolute inset-0 rounded-[3px] bg-[#EFE8D7] border border-[#D6BD83]/60 shadow-[0_18px_40px_-18px_rgba(70,72,63,0.2)]" />
            <div className="absolute inset-2 rounded-[2px] bg-[#FAF9F5] border-x border-b border-[#D6BD83]/30" />
          </div>

          {/* Invitation card inside pocket (flat GPU-composited transform layer) */}
          <div
            ref={innerCardRef}
            style={{ zIndex: 8 }}
            className="absolute left-4 right-4 top-3 bottom-3 rounded-[2px] ivory-card-surface border border-[#D6BD83]/75 flex flex-col items-center justify-center px-4 text-center"
          >
            <div className="w-full h-full border border-[#D6BD83]/45 flex flex-col items-center justify-center p-3 sm:p-4">
              <div ref={innerCardTextRef} className="flex flex-col items-center">
                <p className="font-arabic text-base sm:text-lg text-[#69765F] mb-1">
                  {weddingConfig.islamicOpening.arabicBismillah}
                </p>
                <p className="font-calligraphy text-2xl sm:text-3xl text-[#46483F]">
                  {weddingConfig.couple.groom} &amp; {weddingConfig.couple.bride}
                </p>
                <span className="mt-1.5 text-[10px] sm:text-xs tracking-[0.22em] uppercase text-[#7C8975]">
                  {weddingConfig.date.fullDate}
                </span>
              </div>
            </div>
          </div>

          {/* Front folded pocket wings, bottom triangle, seam line, and crisp symmetrical gold border */}
          <div
            ref={frontPocketRef}
            className="absolute inset-0 pointer-events-none"
            style={{ zIndex: 12 }}
          >
            <div
              aria-hidden="true"
              style={{
                clipPath: 'polygon(0 0, 52% 52%, 0 100%)',
              }}
              className="absolute inset-0 bg-gradient-to-br from-[#F7F2E7] to-[#EDE4D0] rounded-l-[3px]"
            />
            <div
              aria-hidden="true"
              style={{
                clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)',
              }}
              className="absolute inset-0 bg-gradient-to-bl from-[#F7F2E7] to-[#EBE1CB] rounded-r-[3px]"
            />
            <div
              aria-hidden="true"
              style={{
                clipPath: 'polygon(0 100%, 50% 42%, 100% 100%)',
              }}
              className="absolute inset-0 bg-gradient-to-t from-[#F5F0E5] via-[#FAF9F5] to-[#F2EBD9] rounded-b-[3px]"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 520 358"
              className="absolute inset-0 w-full h-full pointer-events-none"
              preserveAspectRatio="none"
            >
              <polyline
                points="1,357 260,151 519,357"
                fill="none"
                stroke="#D6BD83"
                strokeWidth="1.15"
                strokeOpacity="0.65"
              />
            </svg>
            <div
              aria-hidden="true"
              className="absolute inset-2.5 border-x border-b border-[#D6BD83]/60 pointer-events-none rounded-b-[2px]"
            />
          </div>

          {/* Top 3D Envelope Flap — True two-sided 3D fold around top hinge */}
          <div
            ref={flapRef}
            style={{ zIndex: 20 }}
            className="envelope-flap-3d absolute inset-x-0 top-0 h-[58%] pointer-events-none"
          >
            {/* Outer front face of flap (visible from 0deg to 90deg) */}
            <div
              className="absolute inset-0"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <svg
                viewBox="0 0 520 208"
                className="w-full h-full"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="flapPaperGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FAF9F5" />
                    <stop offset="70%" stopColor="#F4EEDF" />
                    <stop offset="100%" stopColor="#EAE0CA" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,0 L520,0 L268,196 C263,200 257,200 252,196 Z"
                  fill="url(#flapPaperGrad)"
                />
                <path
                  d="M2,1 L252,196 C257,200 263,200 268,196 L518,1"
                  fill="none"
                  stroke="#D6BD83"
                  strokeWidth="1.2"
                />
                <path
                  d="M14,6 L256,184 C259,186 261,186 264,184 L506,6"
                  fill="none"
                  stroke="#D6BD83"
                  strokeOpacity="0.48"
                  strokeWidth="0.9"
                />
              </svg>
            </div>

            {/* Inner liner face of flap (visible from 90deg to 176deg when folded open upward) */}
            <div
              className="absolute inset-0"
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
            >
              <svg
                viewBox="0 0 520 208"
                className="w-full h-full"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="flapInnerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#F7F2E7" />
                    <stop offset="100%" stopColor="#FDFBF7" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,0 L520,0 L268,196 C263,200 257,200 252,196 Z"
                  fill="url(#flapInnerGrad)"
                />
                <path
                  d="M2,1 L252,196 C257,200 263,200 268,196 L518,1"
                  fill="none"
                  stroke="#D6BD83"
                  strokeOpacity="0.65"
                  strokeWidth="1.15"
                />
              </svg>
            </div>
          </div>

          {/* Central Gold Wax Seal */}
          <div
            ref={sealRef}
            style={{ zIndex: 25 }}
            className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center"
          >
            <div
              ref={sealGlowRef}
              className="absolute -inset-4 rounded-full opacity-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(214, 189, 131, 0.55) 0%, rgba(214, 189, 131, 0) 70%)',
              }}
            />

            <div
              ref={burstRef}
              className="absolute inset-0 rounded-full border border-[#D6BD83] bg-[#D6BD83]/20 opacity-0 pointer-events-none"
            />

            <div
              ref={sealLeftRef}
              style={{ clipPath: 'inset(0 50% 0 0)' }}
              className="absolute inset-0 rounded-full bg-gradient-to-br from-[#E2CA8E] via-[#C6A865] to-[#9E8144] shadow-[0_6px_16px_rgba(70,72,63,0.28)] border border-[#F5E8C7]/60 flex items-center justify-center"
            >
              <div className="w-[78%] h-[78%] rounded-full border border-[#FAF9F5]/45 flex items-center justify-center">
                <span className="font-display text-xs sm:text-sm tracking-widest text-[#FAF9F5] font-semibold">
                  {weddingConfig.couple.monogram}
                </span>
              </div>
            </div>

            <div
              ref={sealRightRef}
              style={{ clipPath: 'inset(0 0 0 50%)' }}
              className="absolute inset-0 rounded-full bg-gradient-to-br from-[#E2CA8E] via-[#C6A865] to-[#9E8144] shadow-[0_6px_16px_rgba(70,72,63,0.28)] border border-[#F5E8C7]/60 flex items-center justify-center"
            >
              <div className="w-[78%] h-[78%] rounded-full border border-[#FAF9F5]/45 flex items-center justify-center">
                <span className="font-display text-xs sm:text-sm tracking-widest text-[#FAF9F5] font-semibold">
                  {weddingConfig.couple.monogram}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

Envelope.displayName = 'Envelope';
