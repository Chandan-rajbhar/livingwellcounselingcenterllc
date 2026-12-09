import React from 'react';
import { SPECIALTIES_SUMMARY } from '../../data/siteInfo';
import { specialtiesOverview } from '../../data/specialtiesData';
import SpecialtyCard from '../../components/SpecialtyCard';
import { CTACard } from '../../components/ContentRenderer';

export default function SpecialtiesOverview() {
  return (
    <div className="pb-4">
      <section className="px-5 pt-6 pb-5 bg-[#eef2f6] border-b border-[#25323d]/10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#a5734f] mb-1">
          Therapeutic Modalities
        </p>
        <h1 className="font-head text-[28px] leading-tight text-[#25323d]">
          {specialtiesOverview.h1 || 'Specialties & Approaches'}
        </h1>
        <p className="text-[14px] leading-relaxed text-[#54636f] mt-2">
          {specialtiesOverview.description}
        </p>
      </section>

      <section className="px-4 py-5 space-y-2.5">
        {SPECIALTIES_SUMMARY.map((spec) => (
          <SpecialtyCard key={spec.slug} specialty={spec} />
        ))}
      </section>

      <CTACard />
    </div>
  );
}
