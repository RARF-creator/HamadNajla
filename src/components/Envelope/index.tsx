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
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Back envelope body + drop shadow + inner liner (sibling to innerCard so fading it never fades innerCard) */}
          <div ref={backPocketRef} className="absolute inset-0" style={{ zIndex: 4 }}>
            <div
              aria-hidden="true"
              className="absolute -bottom-7 left-1/2 -translate-x-1/2 w-[82%] h-10 rounded-full bg-[#46483F]/14 blur-xl pointer-events-none"
            />
            <div className="absolute inset-0 rounded-[3px] bg-[#EFE8D7] border border-[#D6BD83]/60 shadow-[0_24px_60px_-20px_rgba(70,72,63,0.22)]" />
            <div className="absolute inset-2 rounded-[2px] bg-[#FAF9F5] border border-[#D6BD83]/30" />
          </div>

          {/* Invitation card inside pocket (independent opacity/transform from pocket layers) */}
          <div
            ref={innerCardRef}
            style={{ zIndex: 8 }}
            className="absolute left-4 right-4 top-3 bottom-3 rounded-[2px] ivory-card-surface border border-[#D6BD83]/75 flex flex-col items-center justify-center px-4 text-center shadow-md"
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
              className="absolute inset-2.5 border border-[#D6BD83]/60 pointer-events-none rounded-[2px]"
            />
          </div>

          {/* Top 3D Envelope Flap */}
          <div
            ref={flapRef}
            style={{ zIndex: 20 }}
            className="envelope-flap-3d absolute inset-x-0 top-0 h-[58%] pointer-events-none"
          >
            <svg
              viewBox="0 0 520 208"
              className="w-full h-full drop-shadow-[0_10px_14px_rgba(70,72,63,0.12)]"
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
                d="M2,2 L518,2 L268,196 C263,200 257,200 252,196 Z"
                fill="url(#flapPaperGrad)"
                stroke="#D6BD83"
                strokeWidth="1.2"
              />
              <path
                d="M16,10 L504,10 L264,184 C261,186 259,186 256,184 Z"
                fill="none"
                stroke="#D6BD83"
                strokeOpacity="0.48"
                strokeWidth="0.9"
              />
            </svg>
          </div>

          {/* Central Gold Wax Seal */}
          <div
            ref={sealRef}
            style={{ zIndex: 25 }}
            className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center"
          >
            <div
              ref={sealGlowRef}
              className="absolute -inset-3 rounded-full bg-[#D6BD83]/45 blur-md opacity-0 pointer-events-none"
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
