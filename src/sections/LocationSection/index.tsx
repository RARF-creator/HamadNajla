import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { weddingConfig } from '../../config/weddingConfig';
import { LocationCard } from '../../components/LocationCards';
import {
  GoldDivider,
  GoldFrame,
  SubtleGeometricLattice,
} from '../../components/GoldFrame';

gsap.registerPlugin(ScrollTrigger);

export const LocationSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const routePathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !routePathRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const length = routePathRef.current?.getTotalLength() || 240;
      gsap.set(routePathRef.current, {
        strokeDasharray: `${length}`,
        strokeDashoffset: length,
      });

      gsap.to(routePathRef.current, {
        strokeDashoffset: 0,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="location"
      ref={sectionRef}
      aria-label="Wedding Location"
      className="relative w-full py-20 sm:py-28 lg:py-36 px-7 sm:px-14 md:px-20 bg-[#F5F0E5]/55 overflow-hidden border-t border-[#D6BD83]/25"
    >
      <div aria-hidden="true" className="paper-grain absolute inset-0 pointer-events-none" />
      <SubtleGeometricLattice />

      <GoldFrame delay={0.1} />

      <div className="relative z-20 max-w-5xl mx-auto min-w-0">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="text-center mb-10 sm:mb-14"
        >
          <p className="text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#7C8975] font-medium mb-3">
            Venues &amp; Directions
          </p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.1rem)] text-[#46483F] font-medium text-balance">
            The Journey of the Day
          </h2>
          <GoldDivider className="mt-5" />
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8 lg:gap-14 items-stretch">
          <svg
            aria-hidden="true"
            viewBox="0 0 200 60"
            className="hidden md:block pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-12 z-30"
          >
            <path
              ref={routePathRef}
              d="M 8 30 C 60 8, 140 52, 192 30"
              fill="none"
              stroke="#B99B5D"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <circle cx="192" cy="30" r="3" fill="#B99B5D" />
          </svg>

          <LocationCard venue={weddingConfig.venues.startingLocation} index={0} />
          <LocationCard venue={weddingConfig.venues.weddingVenue} index={1} />
        </div>
      </div>
    </section>
  );
};
