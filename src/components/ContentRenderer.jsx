import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Phone, Users } from 'lucide-react';
import LazyImage from './LazyImage';
import FAQAccordion from './FAQAccordion';
import LotusLogo from './LotusLogo';
import { BUSINESS_INFO, HOME_IMAGES } from '../data/siteInfo';

const SKIP_HEADINGS = new Set([
  'Start with a conversation.',
  'Request a consultation',
  'Talk with Lindsey'
]);

export function CTACard({
  title = 'Take the First Step Toward Living Well.',
  subtitle = 'You deserve support. Let’s find the right therapist for you.'
}) {
  return (
    <section className="mx-4 my-5 rounded-3xl overflow-hidden border border-[#134e4a]/12 shadow-sm bg-[#eef3f0]">
      <div className="bg-white/90 px-5 pt-5 pb-4 text-center border-b border-[#134e4a]/10">
        <div className="flex items-center justify-center gap-2">
          <LotusLogo className="w-9 h-6" />
          <div className="text-left leading-tight">
            <span className="font-head text-[15px] font-semibold text-[#1e2d2b] block">
              Living Well
            </span>
            <span className="text-[10px] text-[#526360] block">Counseling Center</span>
          </div>
        </div>
      </div>

      <div className="relative px-5 py-6 text-center">
        <img
          src={HOME_IMAGES.heroPoster}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f7f6f2]/85 via-[#f7f6f2]/75 to-[#134e4a]/25" />

        <div className="relative space-y-2.5">
          <h2 className="font-head text-[24px] leading-tight text-[#1e2d2b]">{title}</h2>
          <p className="text-[13.5px] leading-relaxed text-[#526360] max-w-[290px] mx-auto">
            {subtitle}
          </p>

          <div className="pt-3 space-y-2.5">
            <Link
              to="/team"
              className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-full bg-[#134e4a] text-white text-[13.5px] font-medium no-underline hover:bg-[#0f3f3c] transition shadow-sm"
            >
              <Users className="w-4 h-4" />
              <span>Find Your Therapist</span>
            </Link>
            <Link
              to="/contact#request"
              className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-full bg-white text-[#1e2d2b] border border-[#134e4a]/20 text-[13.5px] font-medium no-underline hover:bg-[#f7f6f2] transition shadow-sm"
            >
              <Calendar className="w-4 h-4 text-[#134e4a]" />
              <span>Schedule a Consultation</span>
            </Link>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-full bg-[#134e4a] text-white text-[13.5px] font-medium no-underline hover:bg-[#0f3f3c] transition shadow-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ContentRenderer({ sections = [], faqs = [], skipHero = true }) {
  const displaySections = skipHero ? sections.slice(1) : sections;

  return (
    <div className="space-y-2">
      {displaySections.map((sec, sIdx) => {
        const firstH2 = sec.blocks.find((b) => b.type === 'h2')?.text;
        if (firstH2 && SKIP_HEADINGS.has(firstH2) && sec.faqs.length === 0) {
          return null;
        }

        if (sec.faqs && sec.faqs.length > 0 && sec.blocks.length <= 3) {
          return (
            <FAQAccordion
              key={sIdx}
              title={firstH2 || 'Frequently Asked Questions'}
              items={sec.faqs}
              showStillHaveQuestions
            />
          );
        }

        return (
          <section
            key={sIdx}
            className={`px-4 py-5 ${sIdx % 2 === 1 ? 'bg-[#eef3f0]/75' : ''}`}
          >
            {sec.images?.[0]?.src && (
              <LazyImage
                src={sec.images[0].src}
                alt={sec.images[0].alt || ''}
                aspectClass="w-full h-52 rounded-2xl mb-4 shadow-sm"
                className="object-top"
              />
            )}

            <div className="space-y-3">
              {sec.blocks.map((block, bIdx) => {
                if (block.type === 'h2') {
                  return (
                    <h2 key={bIdx} className="font-head text-[22px] leading-snug text-[#1e2d2b] pt-1">
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === 'h3' || block.type === 'h4') {
                  return (
                    <h3 key={bIdx} className="font-head text-[17.5px] leading-snug text-[#134e4a] pt-1">
                      {block.text}
                    </h3>
                  );
                }
                if (block.type === 'list') {
                  return (
                    <ul key={bIdx} className="space-y-2 pl-1">
                      {block.items.map((item, iIdx) => (
                        <li
                          key={iIdx}
                          className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#1e2d2b]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#134e4a] mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={bIdx} className="text-[14.5px] leading-relaxed text-[#526360]">
                    {block.text}
                  </p>
                );
              })}
            </div>

            {sec.faqs && sec.faqs.length > 0 && (
              <div className="mt-4">
                <FAQAccordion items={sec.faqs} />
              </div>
            )}
          </section>
        );
      })}

      {faqs && faqs.length > 0 && !displaySections.some((s) => s.faqs?.length > 0) && (
        <FAQAccordion
          title="Frequently Asked Questions"
          items={faqs}
          showStillHaveQuestions
        />
      )}
    </div>
  );
}
