import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../../config/weddingConfig';
import {
  GoldDivider,
  GoldFrame,
  SubtleGeometricLattice,
} from '../../components/GoldFrame';

export const DuaSection: React.FC = () => {
  return (
    <section
      id="dua"
      aria-label="Wedding Dua"
      className="relative w-full py-24 sm:py-32 lg:py-40 px-7 sm:px-14 md:px-20 bg-[#FAF9F5] overflow-hidden border-t border-[#D6BD83]/25"
    >
      <div aria-hidden="true" className="paper-grain absolute inset-0 pointer-events-none" />
      <SubtleGeometricLattice />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.85) 0%, rgba(245,240,229,0.4) 55%, rgba(250,249,245,0.95) 100%)',
        }}
      />

      <GoldFrame delay={0.15} />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.05, ease: 'easeOut' }}
        className="relative z-20 w-full max-w-2xl mx-auto text-center px-3 sm:px-8 min-w-0"
      >
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#7C8975] font-medium mb-4"
        >
          {weddingConfig.dua.title}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="font-calligraphy text-3xl sm:text-4xl text-[#B99B5D] mb-6"
        >
          Dua
        </motion.p>

        <motion.blockquote
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.95, delay: 0.35 }}
          className="font-display italic text-[clamp(1.35rem,4vw,2.25rem)] text-[#46483F] leading-relaxed text-balance"
        >
          “{weddingConfig.dua.transliterationLine1}{' '}
          <span className="sm:block">{weddingConfig.dua.transliterationLine2}”</span>
        </motion.blockquote>

        <GoldDivider className="my-8 sm:my-10" />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.45 }}
        >
          <p className="text-[11px] tracking-[0.24em] uppercase text-[#7C8975] mb-2">
            Meaning
          </p>
          <p className="font-display text-[clamp(1.05rem,3vw,1.25rem)] text-[#69765F] leading-relaxed max-w-md mx-auto text-balance">
            “{weddingConfig.dua.meaning}”
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};
