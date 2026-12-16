import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import {
  GoldDivider,
  GoldFrame,
  SubtleGeometricLattice,
} from '../../components/GoldFrame';
import { ParticleEffects } from '../../components/ParticleEffects';

interface ClosingSectionProps {
  onBackToBeginning: () => void;
}

export const ClosingSection: React.FC<ClosingSectionProps> = ({
  onBackToBeginning,
}) => {
  return (
    <section
      id="closing"
      aria-label="Closing Invitation"
      className="relative w-full py-24 sm:py-32 lg:py-36 px-7 sm:px-14 md:px-20 bg-gradient-to-b from-[#F5F0E5]/55 via-[#FAF9F5] to-[#F5F0E5] overflow-hidden border-t border-[#D6BD83]/25"
    >
      <div aria-hidden="true" className="paper-grain absolute inset-0 pointer-events-none" />
      <SubtleGeometricLattice />
      <ParticleEffects density="low" />

      <GoldFrame delay={0.1} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 w-full max-w-2xl mx-auto text-center px-3 sm:px-8 py-4 min-w-0"
      >
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="font-display text-[clamp(1.65rem,4.5vw,2.6rem)] text-[#46483F] leading-snug text-balance"
        >
          “{weddingConfig.invitationCopy.closingLine1}”
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, delay: 0.22 }}
          className="mt-5 font-display text-[clamp(1.1rem,3.2vw,1.3rem)] text-[#69765F] leading-relaxed text-balance"
        >
          “{weddingConfig.invitationCopy.closingLine2}”
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, delay: 0.34 }}
          className="mt-4 font-display italic text-[clamp(1.1rem,3.2vw,1.3rem)] text-[#46483F]/90 leading-relaxed text-balance"
        >
          “{weddingConfig.invitationCopy.closingLine3}”
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, delay: 0.44 }}
          className="mt-6 font-calligraphy text-3xl sm:text-4xl text-[#B99B5D]"
        >
          “{weddingConfig.date.inshaAllah}”
        </motion.p>

        <GoldDivider className="my-8 sm:my-10" />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, delay: 0.52 }}
          className="space-y-1.5"
        >
          <p className="font-display italic text-base text-[#7C8975]">
            {weddingConfig.host.closingSignOff}
          </p>
          <p className="font-serif-secondary text-base sm:text-lg tracking-[0.2em] uppercase text-[#46483F] font-medium">
            {weddingConfig.host.name}
          </p>
        </motion.div>

        <GoldDivider className="my-8 sm:my-10" />

        <div className="flex justify-center">
          <button
            type="button"
            onClick={onBackToBeginning}
            className="inline-flex items-center justify-center gap-2 px-7 py-3 border border-[#D6BD83] bg-[#FAF9F5] hover:bg-[#F5F0E5] hover:border-[#B99B5D] text-[#46483F] text-xs tracking-[0.22em] uppercase font-medium rounded-[2px] transition-all duration-300 hover:shadow-[0_0_20px_rgba(214,189,131,0.3)] whitespace-nowrap"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#B99B5D]" />
            <span>Back to Beginning</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};
