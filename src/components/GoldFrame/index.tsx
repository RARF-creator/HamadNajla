import React from 'react';
import { motion } from 'framer-motion';

type Corner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

const CORNER_FLIP: Record<Corner, string> = {
  'top-left': 'scale(1, 1)',
  'top-right': 'scale(-1, 1)',
  'bottom-left': 'scale(1, -1)',
  'bottom-right': 'scale(-1, -1)',
};

const CORNER_POS: Record<Corner, string> = {
  'top-left': 'top-0 left-0',
  'top-right': 'top-0 right-0',
  'bottom-left': 'bottom-0 left-0',
  'bottom-right': 'bottom-0 right-0',
};

interface GoldFrameProps {
  className?: string;
  animateDraw?: boolean;
  delay?: number;
  showMedallions?: boolean;
}

/**
 * Minimal, symmetrical champagne-gold Islamic geometric ornamental frame
 * used consistently across all framed sections.
 */
export const GoldFrame: React.FC<GoldFrameProps> = ({
  className = '',
  animateDraw = true,
  delay = 0.15,
  showMedallions = true,
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-2.5 sm:inset-5 md:inset-7 lg:inset-9 z-10 ${className}`}
    >
      {/* Outer 1px champagne-gold line */}
      <motion.div
        initial={animateDraw ? { opacity: 0, scale: 0.994 } : { opacity: 1, scale: 1 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: animateDraw ? 0.9 : 0, delay: animateDraw ? delay : 0, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 rounded-[2px] border border-[#D6BD83]/70"
      />

      {/* Inner 1px delicate hairline */}
      <motion.div
        initial={animateDraw ? { opacity: 0, scale: 0.988 } : { opacity: 1, scale: 1 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: animateDraw ? 1.05 : 0, delay: animateDraw ? delay + 0.08 : 0, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-1.5 sm:inset-2 rounded-[1px] border border-[#D6BD83]/38"
      />

      {/* Four balanced geometric corner ornaments (zero botanical motifs) */}
      {(['top-left', 'top-right', 'bottom-left', 'bottom-right'] as Corner[]).map(
        (corner) => (
          <svg
            key={corner}
            viewBox="0 0 44 44"
            fill="none"
            className={`absolute w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10 ${CORNER_POS[corner]}`}
            style={{ transform: CORNER_FLIP[corner] }}
          >
            {/* Geometric stepped Islamic corner linework */}
            <path
              d="M2 24 L2 2 L24 2 M7 18 L7 7 L18 7"
              stroke="#D6BD83"
              strokeWidth="1.15"
            />
            <polygon
              points="11,5 13,9 17,11 13,13 11,17 9,13 5,11 9,9"
              fill="none"
              stroke="#B99B5D"
              strokeWidth="0.9"
            />
            <circle cx="11" cy="11" r="1.4" fill="#B99B5D" />
          </svg>
        )
      )}

      {/* Optional top & bottom centered geometric diamond medallions */}
      {showMedallions && (
        <>
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 bg-[#FAF9F5]">
            <GeometricMedallion />
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 bg-[#FAF9F5]">
            <GeometricMedallion />
          </div>
        </>
      )}
    </div>
  );
};

export const GeometricMedallion: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 40 18"
    fill="none"
    className={`w-8 h-4 text-[#D6BD83] ${className}`}
    aria-hidden="true"
  >
    <path d="M2 9 H11 M29 9 H38" stroke="#D6BD83" strokeWidth="1" />
    {/* Rub el Hizb inspired 8-point geometric star */}
    <rect
      x="15.5"
      y="4.5"
      width="9"
      height="9"
      stroke="#D6BD83"
      strokeWidth="1"
      fill="#FAF9F5"
    />
    <rect
      x="15.5"
      y="4.5"
      width="9"
      height="9"
      transform="rotate(45 20 9)"
      stroke="#B99B5D"
      strokeWidth="0.95"
      fill="none"
    />
    <circle cx="20" cy="9" r="1.5" fill="#B99B5D" />
  </svg>
);

export const GoldDivider: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    className={`flex items-center justify-center gap-3 ${className}`}
    aria-hidden="true"
  >
    <div className="h-[1px] w-12 sm:w-24 bg-gradient-to-r from-transparent to-[#D6BD83]/75" />
    <GeometricMedallion />
    <div className="h-[1px] w-12 sm:w-24 bg-gradient-to-l from-transparent to-[#D6BD83]/75" />
  </div>
);

/**
 * Ultra-subtle Islamic geometric lattice watermark pattern for background depth.
 */
export const SubtleGeometricLattice: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-0 opacity-[0.035] ${className}`}
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='72' height='72' viewBox='0 0 72 72' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23B99B5D' stroke-width='0.75'%3E%3Crect x='22' y='22' width='28' height='28'/%3E%3Crect x='22' y='22' width='28' height='28' transform='rotate(45 36 36)'/%3E%3Ccircle cx='36' cy='36' r='6'/%3E%3C/g%3E%3C/svg%3E")`,
      backgroundSize: '72px 72px',
    }}
  />
);
