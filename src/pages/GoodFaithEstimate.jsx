import React from 'react';
import { goodFaithEstimate } from '../data/legalData';
import ContentRenderer, { CTACard } from '../components/ContentRenderer';

export default function GoodFaithEstimate() {
  return (
    <div className="pb-4">
      <section className="px-5 pt-6 pb-5 bg-[#eef2f6] border-b border-[#25323d]/10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#a5734f] mb-1">
          Patient Notice
        </p>
        <h1 className="font-head text-[27px] leading-tight text-[#25323d]">
          {goodFaithEstimate.h1 || 'Good Faith Estimate'}
        </h1>
        <p className="text-[14px] leading-relaxed text-[#54636f] mt-2">
          {goodFaithEstimate.description}
        </p>
      </section>

      <ContentRenderer sections={goodFaithEstimate.sections} skipHero={false} />
      <CTACard />
    </div>
  );
}
