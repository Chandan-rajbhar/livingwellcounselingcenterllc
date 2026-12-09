import React from 'react';
import { services } from '../data/servicesData';
import LazyImage from '../components/LazyImage';
import ContentRenderer, { CTACard } from '../components/ContentRenderer';

export default function ClinicianConsultation() {
  const page = services.find((s) => s.slug === 'consultation-for-clinicians');
  const heroImg = page?.images?.[0];

  return (
    <div className="pb-4">
      <section className="px-5 pt-6 pb-5 bg-[#eef2f6] border-b border-[#25323d]/10">
        {heroImg?.src && (
          <LazyImage
            src={heroImg.src}
            alt={heroImg.alt || page.h1}
            aspectClass="w-full h-52 rounded-2xl mb-4 shadow-sm"
            className="object-top"
          />
        )}
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#a5734f] mb-1">
          For Mental Health Professionals
        </p>
        <h1 className="font-head text-[27px] leading-tight text-[#25323d]">{page.h1}</h1>
        <p className="text-[14px] leading-relaxed text-[#54636f] mt-2">{page.description}</p>
      </section>

      <ContentRenderer sections={page.sections} faqs={page.faqs} skipHero />
      <CTACard title="Inquire About Consultation" />
    </div>
  );
}
