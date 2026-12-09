import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { conditions } from '../../data/conditionsData';
import { WHAT_BRINGS_YOU_HERE } from '../../data/siteInfo';
import LazyImage from '../../components/LazyImage';
import ContentRenderer, { CTACard } from '../../components/ContentRenderer';

export default function ConditionDetail() {
  const { slug } = useParams();
  const page = conditions.find((c) => c.slug === slug);

  if (!page) {
    return <Navigate to="/conditions" replace />;
  }

  const heroImg = page.images?.[0];

  return (
    <div className="pb-4">
      {/* Quick condition switcher */}
      <div className="px-4 py-2.5 bg-white border-b border-[#25323d]/10 overflow-x-auto flex items-center gap-1.5 no-scrollbar">
        {WHAT_BRINGS_YOU_HERE.map((c) => {
          const active = c.slug === slug;
          return (
            <Link
              key={c.slug}
              to={c.route}
              className={`shrink-0 px-3 py-1.5 rounded-full text-[12px] font-medium no-underline transition ${
                active
                  ? 'bg-[#425d7a] text-white'
                  : 'bg-[#eef2f6] text-[#25323d] hover:bg-[#dfe8f0]'
              }`}
            >
              {c.title}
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
          Conditions We Treat
        </p>
        <h1 className="font-head text-[27px] leading-tight text-[#25323d]">{page.h1}</h1>
        <p className="text-[14px] leading-relaxed text-[#54636f] mt-2">{page.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            to="/team"
            className="inline-flex items-center gap-1.5 py-2 px-3.5 rounded-lg bg-[#425d7a] text-white text-[13px] font-medium no-underline"
          >
            <span>Find Your Therapist</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to="/services/individual-therapy"
            className="inline-flex items-center py-2 px-3.5 rounded-lg border border-[#425d7a]/30 bg-white text-[#425d7a] text-[13px] font-medium no-underline"
          >
            Individual Therapy
          </Link>
        </div>
      </section>

      <ContentRenderer sections={page.sections} faqs={page.faqs} skipHero />
      <CTACard />
    </div>
  );
}
