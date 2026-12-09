import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { specialties } from '../../data/specialtiesData';
import { SPECIALTIES_SUMMARY } from '../../data/siteInfo';
import LazyImage from '../../components/LazyImage';
import ContentRenderer, { CTACard } from '../../components/ContentRenderer';

export default function SpecialtyDetail() {
  const { slug } = useParams();
  const page = specialties.find((s) => s.slug === slug);

  if (!page) {
    return <Navigate to="/specialties" replace />;
  }

  const heroImg = page.images?.[0];

  return (
    <div className="pb-4">
      {/* Quick specialty switcher */}
      <div className="px-4 py-2.5 bg-white border-b border-[#25323d]/10 overflow-x-auto flex items-center gap-1.5">
        {SPECIALTIES_SUMMARY.map((s) => {
          const active = s.slug === slug;
          return (
            <Link
              key={s.slug}
              to={s.route}
              className={`shrink-0 px-3 py-1.5 rounded-full text-[12px] font-medium no-underline transition ${
                active
                  ? 'bg-[#425d7a] text-white'
                  : 'bg-[#eef2f6] text-[#25323d] hover:bg-[#dfe8f0]'
              }`}
            >
              {s.title}
            </Link>
          );
        })}
      </div>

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
          Specialty Approach
        </p>
        <h1 className="font-head text-[27px] leading-tight text-[#25323d]">{page.h1}</h1>
        <p className="text-[14px] leading-relaxed text-[#54636f] mt-2">{page.description}</p>
      </section>

      <ContentRenderer sections={page.sections} faqs={page.faqs} skipHero />
      <CTACard />
    </div>
  );
}
