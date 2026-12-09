import React from 'react';
import ConsultationForm from '../components/ConsultationForm';
import LazyImage from '../components/LazyImage';
import { HOME_IMAGES } from '../data/siteInfo';

export default function Contact() {
  return (
    <div className="bg-white min-h-full flex flex-col">
      {/* Top Serene Zen Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#e7f3f0] via-[#d7ebe6] to-[#c7e2db] pt-3.5 pb-8 px-5 shrink-0">
        <div className="absolute inset-0 pointer-events-none">
          <LazyImage
            src={HOME_IMAGES.mindBodyOffice}
            alt="Living Well Counseling Center therapy office"
            aspectClass="w-full h-full"
            className="object-cover object-right opacity-90"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#eaf4f1] via-[#eaf4f1]/85 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-[230px]">
          <h1 className="font-head text-[23px] leading-[1.12] font-semibold text-[#0f3f3c]">
            Book a
            <br />
            Consultation
          </h1>
          <p className="font-head italic text-[12px] leading-snug text-[#134e4a] mt-1">
            Take the first step toward
            <br />
            feeling better.
          </p>
          <svg
            viewBox="0 0 120 12"
            className="w-20 h-2 mt-1 text-[#0d6e6e]/65"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 8.5C32 2.5 76 2.5 118 7.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </section>

      {/* Overlapping Rounded Form Sheet */}
      <div className="-mt-5 relative z-10 flex-1 flex flex-col rounded-t-[26px] bg-white shadow-[0_-8px_24px_rgba(15,63,60,0.08)]">
        <ConsultationForm id="request" />
      </div>
    </div>
  );
}
