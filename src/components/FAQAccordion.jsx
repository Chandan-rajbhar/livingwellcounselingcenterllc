import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import LotusLogo from './LotusLogo';

export default function FAQAccordion({
  items = [],
  title = 'Frequently Asked Questions',
  eyebrow,
  subtitle = 'Find answers to common questions about our services.',
  showStillHaveQuestions = false
}) {
  const [openIndex, setOpenIndex] = useState(-1);

  if (!items.length) return null;

  return (
    <section className="px-4 py-6">
      <div className="text-center mb-5">
        {eyebrow && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#134e4a] mb-1">
            {eyebrow}
          </p>
        )}
        {title && (
          <h2 className="font-head text-[25px] leading-snug text-[#1e2d2b]">{title}</h2>
        )}
        {subtitle && (
          <p className="text-[13px] text-[#526360] mt-1">{subtitle}</p>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-[#134e4a]/12 divide-y divide-[#134e4a]/10 overflow-hidden shadow-sm">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left text-[14px] font-semibold text-[#1e2d2b] hover:bg-[#eef3f0]/50 transition-colors"
                aria-expanded={isOpen}
              >
                <span className="leading-snug">{item.q}</span>
                {isOpen ? (
                  <Minus className="w-4 h-4 text-[#134e4a] shrink-0" />
                ) : (
                  <Plus className="w-4 h-4 text-[#134e4a] shrink-0" />
                )}
              </button>
              {isOpen && (
                <div className="px-4 pb-4 text-[13.5px] leading-relaxed text-[#526360]">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {showStillHaveQuestions && (
        <div className="mt-5 rounded-2xl bg-[#dcebe3]/70 border border-[#134e4a]/12 p-5 text-center space-y-2.5">
          <div className="flex justify-center">
            <LotusLogo className="w-11 h-7" />
          </div>
          <h3 className="font-head text-[18px] text-[#1e2d2b]">Still have questions?</h3>
          <p className="text-[13px] text-[#526360]">Contact us today.</p>
          <div className="pt-1">
            <Link
              to="/contact#request"
              className="inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-full bg-[#134e4a] text-white text-[13.5px] font-medium no-underline hover:bg-[#0f3f3c] transition"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
