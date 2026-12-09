import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { therapistProfiles } from '../data/teamData';
import { THERAPISTS_SUMMARY } from '../data/siteInfo';
import LazyImage from '../components/LazyImage';
import ContentRenderer, { CTACard } from '../components/ContentRenderer';

export default function TherapistProfile() {
  const { slug } = useParams();
  const profile = therapistProfiles.find((t) => t.slug === slug);
  const summary = THERAPISTS_SUMMARY.find((t) => t.slug === slug);

  if (!profile) {
    return <Navigate to="/team" replace />;
  }

  const heroImg = profile.images?.[0];

  return (
    <div className="pb-4">
      <section className="px-5 pt-6 pb-6 bg-[#eef2f6] border-b border-[#25323d]/10">
        {heroImg?.src && (
          <LazyImage
            src={heroImg.src}
            alt={heroImg.alt || profile.h1}
            aspectClass="w-full h-64 rounded-2xl mb-4 shadow-sm"
            className="object-top"
          />
        )}
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#a5734f] mb-1">
          Meet Your Therapist
        </p>
        <h1 className="font-head text-[27px] leading-tight text-[#25323d]">
          {summary ? `${summary.name}, ${summary.credentials}` : profile.h1}
        </h1>
        {summary?.whoWeServe && (
          <p className="text-[13px] font-medium text-[#425d7a] mt-1.5">
            Who we serve: {summary.whoWeServe} · {summary.availability}
          </p>
        )}
        <p className="text-[14px] leading-relaxed text-[#54636f] mt-2">
          {profile.description}
        </p>
      </section>

      <ContentRenderer sections={profile.sections} faqs={profile.faqs} skipHero />
      <CTACard />
    </div>
  );
}
