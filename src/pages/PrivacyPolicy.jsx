import React from 'react';
import { privacyPolicy } from '../data/legalData';
import ContentRenderer from '../components/ContentRenderer';

export default function PrivacyPolicy() {
  return (
    <div className="pb-4">
      <section className="px-5 pt-6 pb-5 bg-[#eef2f6] border-b border-[#25323d]/10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#a5734f] mb-1">
          Legal
        </p>
        <h1 className="font-head text-[27px] leading-tight text-[#25323d]">
          {privacyPolicy.h1 || 'Privacy Policy'}
        </h1>
        <p className="text-[14px] leading-relaxed text-[#54636f] mt-2">
          {privacyPolicy.description}
        </p>
      </section>

      <ContentRenderer sections={privacyPolicy.sections} skipHero={false} />
    </div>
  );
}
