import React from 'react';
import { therapistProfiles } from '../data/teamData';
import LazyImage from '../components/LazyImage';
import ContentRenderer, { CTACard } from '../components/ContentRenderer';

export default function MeetLindsey() {
  const lindsey = therapistProfiles[0];
  const heroImg = lindsey.images?.[0];

  return (
    <div className="pb-4">
      <section className="px-5 pt-6 pb-6 bg-[#eef2f6] border-b border-[#25323d]/10">
        {heroImg?.src && (
          <LazyImage
            src={heroImg.src}
            alt={heroImg.alt || lindsey.h1}
            aspectClass="w-full h-64 rounded-2xl mb-4 shadow-sm"
            className="object-top"
          />
        )}
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#a5734f] mb-1">
          Meet the Founder · License #37PC00529600
        </p>
        <h1 className="font-head text-[27px] leading-tight text-[#25323d]">
          Lindsey Capelli, LPC, NCC, SAC
        </h1>
        <p className="text-[14px] leading-relaxed text-[#54636f] mt-2">
          {lindsey.description}
        </p>
      </section>

      <ContentRenderer sections={lindsey.sections} faqs={lindsey.faqs} skipHero />
      <CTACard title="Talk with Lindsey" />
    </div>
  );
}
