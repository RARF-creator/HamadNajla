import React, { useEffect, useMemo, useState } from 'react';

interface GoldMote {
  id: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  opacity: number;
}

interface ParticleEffectsProps {
  density?: 'low' | 'medium';
  className?: string;
}

export const ParticleEffects: React.FC<ParticleEffectsProps> = ({
  density = 'low',
  className = '',
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(motionQuery.matches);
    checkViewport();

    const handleMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    window.addEventListener('resize', checkViewport, { passive: true });
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.removeEventListener('resize', checkViewport);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  const particles = useMemo<GoldMote[]>(() => {
    const baseCount = density === 'medium' ? 14 : 9;
    const count = isMobile ? Math.ceil(baseCount * 0.55) : baseCount;

    return Array.from({ length: count }, (_, idx) => {
      const seed = (idx + 1) * 41.17;
      const pseudo = (offset: number) => {
        const val = Math.sin(seed + offset) * 10000;
        return val - Math.floor(val);
      };

      return {
        id: idx,
        left: Math.round(pseudo(1) * 92) + 4,
        top: Math.round(pseudo(2) * 88) + 6,
        size: 2 + pseudo(3) * 2.2,
        duration: 11 + Math.round(pseudo(4) * 9),
        delay: -(pseudo(5) * 12),
        driftX: (pseudo(6) - 0.5) * 28,
        opacity: 0.25 + pseudo(7) * 0.3,
      };
    });
  }, [density, isMobile]);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <style>{`
        @keyframes goldMoteRise {
          0% {
            transform: translate3d(0, 20px, 0);
            opacity: 0;
          }
          20% {
            opacity: var(--p-opacity);
          }
          80% {
            opacity: var(--p-opacity);
          }
          100% {
            transform: translate3d(var(--p-drift), -95px, 0);
            opacity: 0;
          }
        }
      `}</style>
      {particles.map((p) => (
        <span
          key={p.id}
          style={
            {
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              '--p-opacity': p.opacity,
              '--p-drift': `${p.driftX}px`,
              animation: `goldMoteRise ${p.duration}s ease-in-out ${p.delay}s infinite`,
            } as React.CSSProperties
          }
          className="absolute rounded-full bg-[#D6BD83] shadow-[0_0_5px_rgba(214,189,131,0.45)]"
        />
      ))}
    </div>
  );
};
