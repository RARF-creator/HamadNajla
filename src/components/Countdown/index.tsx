import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCountdown } from '../../hooks/useCountdown';

interface CountdownProps {
  targetIsoKolkata: string;
}

interface RollingUnitProps {
  value: number;
  label: string;
  padLength?: number;
}

const RollingUnit: React.FC<RollingUnitProps> = ({ value, label, padLength = 2 }) => {
  const formatted = String(value).padStart(padLength, '0');

  return (
    <div className="flex flex-col items-center justify-center min-w-0 py-1 sm:min-w-[84px] md:min-w-[96px]">
      <div className="relative h-12 sm:h-16 md:h-20 w-full flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-medium text-[#46483F] tabular-nums tracking-tight"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1 text-[10px] sm:text-xs tracking-[0.22em] uppercase text-[#7C8975] font-medium">
        {label}
      </span>
    </div>
  );
};

export const Countdown: React.FC<CountdownProps> = ({ targetIsoKolkata }) => {
  const timerRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  // Only tick React/Framer Motion updates while the countdown section is near/in viewport
  useEffect(() => {
    const el = timerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setInView(entries[0].isIntersecting);
        }
      },
      { rootMargin: '120px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { days, hours, minutes, seconds, isPast } = useCountdown(
    targetIsoKolkata,
    inView
  );

  if (isPast) {
    return (
      <div ref={timerRef} className="py-4 text-center">
        <p className="font-display italic text-xl sm:text-2xl text-[#69765F]">
          Alhamdulillah — The Blessed Day Has Arrived
        </p>
      </div>
    );
  }

  return (
    <div
      ref={timerRef}
      role="timer"
      aria-live="off"
      aria-label="Countdown to Wedding Date"
      className="grid grid-cols-2 gap-y-6 gap-x-6 max-w-[270px] mx-auto sm:max-w-none sm:flex sm:items-center sm:justify-center sm:gap-4 md:gap-7"
    >
      <RollingUnit value={days} label="Days" padLength={days >= 100 ? 3 : 2} />
      <span
        aria-hidden="true"
        className="hidden sm:inline-block font-display text-3xl md:text-4xl text-[#D6BD83] pb-5 animate-pulse"
      >
        :
      </span>
      <RollingUnit value={hours} label="Hours" />
      <span
        aria-hidden="true"
        className="hidden sm:inline-block font-display text-3xl md:text-4xl text-[#D6BD83] pb-5 animate-pulse"
      >
        :
      </span>
      <RollingUnit value={minutes} label="Minutes" />
      <span
        aria-hidden="true"
        className="hidden sm:inline-block font-display text-3xl md:text-4xl text-[#D6BD83] pb-5 animate-pulse"
      >
        :
      </span>
      <RollingUnit value={seconds} label="Seconds" />
    </div>
  );
};
