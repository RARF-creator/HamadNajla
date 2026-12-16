import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MapPin } from 'lucide-react';
import { VenueInfo } from '../../config/weddingConfig';

interface LocationCardProps {
  venue: VenueInfo;
  index: number;
}

export const LocationCard: React.FC<LocationCardProps> = ({ venue, index }) => {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 4,
      rotateY: x * 4,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay: index * 0.14, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="group relative bg-[#FAF9F5]/95 border border-[#D6BD83]/70 hover:border-[#B99B5D] rounded-[2px] px-6 py-9 sm:p-10 text-center overflow-hidden transition-[border-color,box-shadow] duration-300 hover:shadow-[0_18px_40px_-20px_rgba(185,155,93,0.28)] flex flex-col justify-between min-w-0"
    >
      <div aria-hidden="true" className="paper-grain absolute inset-0 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 border border-[#D6BD83]/35 rounded-[1px]"
      />

      <div className="relative z-20 flex flex-col items-center">
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.5 }}
          className="w-11 h-11 rounded-full border border-[#D6BD83]/75 bg-[#FAF9F5] flex items-center justify-center text-[#B99B5D] mb-4 group-hover:scale-105 transition-transform duration-300"
        >
          <MapPin className="w-4 h-4" />
        </motion.div>

        <h3 className="font-display text-3xl sm:text-[34px] font-medium text-[#46483F] leading-snug">
          {venue.name}
        </h3>

        <p className="mt-1 font-serif-secondary italic text-base sm:text-lg text-[#69765F]">
          {venue.city}
        </p>

        <p className="mt-2 text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#7C8975] font-medium">
          {venue.roleLabel}
        </p>

        {/* Actual Scannable QR Code from Formal Invitation */}
        <div className="my-7 flex flex-col items-center">
          <div className="p-3 sm:p-3.5 bg-white border border-[#D6BD83]/65 rounded-[2px] shadow-xs">
            <img
              src={venue.qrImagePath}
              alt={`Scan QR code for ${venue.name}, ${venue.city}`}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-40 h-40 sm:w-44 sm:h-44 aspect-square object-contain block"
            />
          </div>
          <span className="mt-2.5 text-xs tracking-[0.18em] uppercase text-[#69765F] font-medium">
            {venue.qrLabel}
          </span>
          <span className="mt-0.5 text-[11px] text-[#7C8975]">
            Scan for Directions
          </span>
        </div>
      </div>

      <div className="relative z-20 pt-1">
        <a
          href={venue.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 px-6 py-3 w-full sm:w-auto border border-[#D6BD83] bg-[#FAF9F5] hover:bg-[#F5F0E5] hover:border-[#B99B5D] text-[#46483F] text-xs tracking-[0.22em] uppercase font-medium rounded-[2px] transition-all duration-300 hover:shadow-[0_0_20px_rgba(214,189,131,0.3)] whitespace-nowrap"
        >
          <span>Get Directions</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#B99B5D]" />
        </a>
      </div>
    </motion.div>
  );
};
