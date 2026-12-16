import React from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useScrollProgress } from '../../hooks/useScrollProgress';

interface ScrollProgressProps {
  visible: boolean;
  onScrollTop: () => void;
}

export const ScrollProgress: React.FC<ScrollProgressProps> = ({
  visible,
  onScrollTop,
}) => {
  const { progress, isScrolled } = useScrollProgress(visible);

  if (!visible) return null;

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] bg-[#D6BD83]/15 pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-[#D6BD83] via-[#B99B5D] to-[#D6BD83] origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <AnimatePresence>
        {isScrolled && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={onScrollTop}
            aria-label="Scroll to top"
            className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-[#FAF9F5]/92 backdrop-blur-md border border-[#D6BD83]/75 text-[#69765F] shadow-md hover:border-[#B99B5D] hover:text-[#46483F] hover:scale-105 transition-all flex items-center justify-center"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};
