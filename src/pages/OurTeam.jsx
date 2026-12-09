import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { THERAPISTS_SUMMARY, BUSINESS_INFO } from '../data/siteInfo';
import { comparisonTable, teamPage } from '../data/teamData';
import LazyImage from '../components/LazyImage';
import FAQAccordion from '../components/FAQAccordion';

export default function OurTeam() {
  return (
    <div className="pb-6">
      {/* Centered Header matching Screen 3 */}
      <section className="px-5 pt-6 pb-4 text-center">
        <h1 className="font-head text-[26px] leading-tight text-[#1e2d2b]">
          Meet Our Therapists
        </h1>
        <p className="text-[13.5px] leading-relaxed text-[#526360] mt-1.5">
          A compassionate team dedicated to your well-being.
        </p>
      </section>

      {/* 2x2 Therapist Grid matching Screen 3 */}
      <section className="px-4 pb-4">
        <div className="grid grid-cols-2 gap-3">
          {THERAPISTS_SUMMARY.map((t) => (
            <Link
              key={t.slug}
              to={t.route}
              className="bg-white rounded-2xl border border-[#134e4a]/10 overflow-hidden shadow-sm no-underline hover:border-[#134e4a]/35 transition flex flex-col"
            >
              <div className="p-2 pb-0">
                <LazyImage
                  src={t.photo}
                  alt={t.alt}
                  aspectClass="w-full h-40 rounded-xl"
                  className="object-top"
                />
              </div>
              <div className="p-3 text-center flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-head text-[15px] font-semibold leading-snug text-[#1e2d2b]">
                    {t.name}
                  </h2>
                  <p className="text-[11.5px] text-[#526360] mt-0.5">{t.credentials}</p>
                </div>
                <span className="inline-flex items-center justify-center gap-1 text-[12px] font-semibold text-[#134e4a] mt-2">
                  <span>View Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-4">
          <Link
            to="/contact#request"
            className="flex items-center justify-center gap-2 w-full py-3 px-5 rounded-full bg-[#134e4a] text-white text-[14px] font-medium no-underline hover:bg-[#0f3f3c] transition shadow-sm"
          >
            <span>Request Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Comparison Section (preserving all existing functionality & info) */}
      {comparisonTable?.rows?.length > 0 && (
        <section className="px-4 py-6 bg-[#eef3f0] mt-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#134e4a] mb-1">
            Compare Therapists
          </p>
          <h2 className="font-head text-[21px] text-[#1e2d2b] mb-3">Who works on what</h2>
          <div className="space-y-2.5">
            {comparisonTable.rows.map((row, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#134e4a]/10 p-3.5 space-y-1 shadow-sm"
              >
                {comparisonTable.headers.map((header, hIdx) => (
                  <div key={hIdx} className="text-[12.5px]">
                    <span className="font-semibold text-[#134e4a]">{header}: </span>
                    <span className="text-[#1e2d2b]">{row[hIdx] || '—'}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Getting Started */}
      <section className="px-4 py-5">
        <h2 className="font-head text-[20px] text-[#1e2d2b] mb-2.5">Getting started</h2>
        <div className="bg-white rounded-2xl border border-[#134e4a]/10 p-4 space-y-2 text-[13px] text-[#526360] shadow-sm">
          <p>
            1. Call {BUSINESS_INFO.phone} or send a request through the contact form. Please leave
            health details out of the form.
          </p>
          <p>2. Our care coordinator will reach out to help you schedule.</p>
          <p>
            3. Meet in person at {BUSINESS_INFO.address.full}, or virtually from anywhere in New
            Jersey (HIPAA-compliant).
          </p>
          <p>
            4. Hours: {BUSINESS_INFO.hoursShort}. Fees: {BUSINESS_INFO.pricing.initialEvaluation}{' '}
            (evaluation) and {BUSINESS_INFO.pricing.individualTherapy} (50-min session).
          </p>
        </div>
      </section>

      <FAQAccordion
        title="Questions about our team"
        items={teamPage.faqs}
        showStillHaveQuestions
      />
    </div>
  );
}
