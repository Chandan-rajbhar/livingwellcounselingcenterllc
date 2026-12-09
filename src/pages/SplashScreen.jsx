import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import LotusLogo from '../components/LotusLogo';

export default function SplashScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish?.();
    }, 2200);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="relative h-full w-full flex flex-col justify-between overflow-hidden bg-[#f7f7f3]">
      {/* Generated Zen Stones & White Lotus Backdrop */}
      <img
        src="/images/zen-backdrop.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-bottom"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/35 to-transparent" />

      {/* Top-right translucent teal decorative curve */}
      <svg
        viewBox="0 0 220 120"
        className="absolute top-0 right-0 w-48 h-28 pointer-events-none"
        aria-hidden="true"
      >
        <path d="M25,0 C90,55 155,40 220,115 L220,0 Z" fill="#89bab5" fillOpacity="0.35" />
        <path d="M85,0 C130,38 175,30 220,80 L220,0 Z" fill="#5e9c96" fillOpacity="0.28" />
      </svg>

      {/* Center Brand & Circular Spinner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center text-center px-6 pt-28"
      >
        <LotusLogo variant="outline" className="w-24 h-16 mb-2" />

        <h1 className="font-head text-[36px] font-semibold leading-none text-[#0b5856]">
          Living Well
        </h1>

        <div className="flex items-center gap-2.5 mt-2 w-full max-w-[250px]">
          <span className="h-px flex-1 bg-[#0b5856]/30" />
          <span className="text-[14px] font-medium text-[#0b5856]">
            Counseling Center
          </span>
          <span className="h-px flex-1 bg-[#0b5856]/30" />
        </div>

        <p className="font-head italic text-[15px] text-[#0b5856] mt-3">
          Heal the Past. Strengthen the Present.
        </p>

        {/* Subtle curved accent arc under tagline */}
        <svg viewBox="0 0 120 12" className="w-28 h-3 mt-1.5 text-[#5d9e91]" aria-hidden="true">
          <path
            d="M4,10 Q60,0 116,10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>

        {/* Horizontal Progress Bar */}
        <div className="mt-10 w-56 h-1.5 rounded-full bg-[#0b5856]/20 overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 2.0, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full bg-[#0b5856]"
          />
        </div>
      </motion.div>

      {/* Bottom layered teal waves */}
      <div className="relative z-10 w-full shrink-0 mt-auto">
        <svg
          viewBox="0 0 400 58"
          preserveAspectRatio="none"
          className="block w-full h-14"
          aria-hidden="true"
        >
          <path
            d="M0,22 C110,2 250,42 400,12 L400,58 L0,58 Z"
            fill="#89bab5"
            fillOpacity="0.65"
          />
          <path
            d="M0,30 C130,10 270,50 400,22 L400,58 L0,58 Z"
            fill="#0b5856"
          />
        </svg>
      </div>
    </div>
  );
}
