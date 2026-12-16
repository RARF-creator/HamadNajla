import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../../config/weddingConfig';
import { Countdown } from '../../components/Countdown';
import {
  GoldDivider,
  GoldFrame,
  SubtleGeometricLattice,
} from '../../components/GoldFrame';
import { ParticleEffects } from '../../components/ParticleEffects';

export const DateSection: React.FC = () => {
  return (
    <section
      id="date"
      aria-label="Wedding Date and Countdown"
      className="relative w-full py-20 sm:py-28 lg:py-36 px-7 sm:px-14 md:px-20 bg-[#FAF9F5] overflow-hidden border-t border-[#D6BD83]/25"
    >
      <div aria-hidden="true" className="paper-grain absolute inset-0 pointer-events-none" />
      <SubtleGeometricLattice />
      <ParticleEffects density="low" />

      <GoldFrame delay={0.1} />

      <div className="relative z-20 w-full max-w-4xl mx-auto text-center px-2 sm:px-6 min-w-0">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-[11px] sm:text-xs tracking-[0.3em] uppercase text-[#7C8975] font-medium mb-4">
            Save The Date
          </p>

          <p className="font-serif-secondary text-sm sm:text-base tracking-[0.28em] uppercase text-[#69765F] mb-2">
            {weddingConfig.date.dayOfWeek}
          </p>

          <h2 className="font-display text-[clamp(2.2rem,6.5vw,4.25rem)] font-medium text-[#46483F] tracking-wide leading-tight text-balance">
            {weddingConfig.date.fullDate}
          </h2>

          <p className="mt-3 font-serif-secondary italic text-lg sm:text-2xl text-[#69765F]">
            {weddingConfig.date.hijriDate}
          </p>

          <p className="mt-3 font-calligraphy text-3xl sm:text-4xl text-[#B99B5D]">
            {weddingConfig.date.inshaAllah}
          </p>
        </motion.div>

        <GoldDivider className="my-8 sm:my-12" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative border-y border-[#D6BD83]/60 py-8 sm:py-11 px-2 sm:px-8 max-w-2xl mx-auto"
        >
          <Countdown targetIsoKolkata={weddingConfig.date.targetIsoKolkata} />
        </motion.div>
      </div>
    </section>
  );
};
