import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../../config/weddingConfig';
import {
  GoldDivider,
  GoldFrame,
  SubtleGeometricLattice,
} from '../../components/GoldFrame';

export const InvitationSection: React.FC = () => {
  return (
    <section
      id="invitation"
      aria-label="Personal Invitation from Fahad Malik"
      className="relative w-full py-20 sm:py-28 lg:py-36 px-7 sm:px-14 md:px-20 bg-[#F5F0E5]/55 overflow-hidden border-t border-[#D6BD83]/25"
    >
      <div aria-hidden="true" className="paper-grain absolute inset-0 pointer-events-none" />
      <SubtleGeometricLattice />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-light-sweep z-10"
      />

      <GoldFrame delay={0.1} />

      <div className="relative z-20 w-full max-w-2xl mx-auto text-center space-y-5 sm:space-y-7 px-3 sm:px-8 py-4 min-w-0">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#7C8975] font-medium"
        >
          Personal Invitation
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display italic text-[clamp(1.2rem,3.6vw,1.625rem)] text-[#69765F] leading-relaxed text-balance"
        >
          “{weddingConfig.invitationCopy.openingLine1}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.32 }}
          className="font-display text-[clamp(1.1rem,3.4vw,1.5rem)] text-[#46483F] leading-relaxed text-balance"
        >
          {weddingConfig.invitationCopy.openingLine2}”
        </motion.p>

        <GoldDivider className="py-2" />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, delay: 0.42 }}
          className="py-1 min-w-0"
        >
          <p className="font-calligraphy text-[clamp(2.15rem,7vw,3.35rem)] text-[#46483F] leading-snug">
            {weddingConfig.couple.groom}
          </p>
          <p className="font-display italic text-xl sm:text-2xl text-[#B99B5D] my-1">
            &amp;
          </p>
          <p className="font-calligraphy text-[clamp(2.15rem,7vw,3.35rem)] text-[#46483F] leading-snug">
            {weddingConfig.couple.bride}
          </p>
        </motion.div>

        <GoldDivider className="py-2" />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.52 }}
          className="font-display text-[clamp(1.05rem,3vw,1.28rem)] text-[#46483F]/90 leading-relaxed text-balance max-w-xl mx-auto"
        >
          “{weddingConfig.invitationCopy.bodyLine}”
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.62 }}
          className="pt-3"
        >
          <p className="font-display italic text-sm sm:text-base text-[#7C8975]">
            {weddingConfig.host.closingSignOff}
          </p>
          <p className="mt-1 font-serif-secondary text-base sm:text-lg tracking-[0.18em] uppercase text-[#46483F] font-medium">
            {weddingConfig.host.name}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
