import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { whoWeAre } from '../data/legalData';
import LazyImage from '../components/LazyImage';
import { CTACard } from '../components/ContentRenderer';

export default function WhoWeAre() {
  const imgs = whoWeAre.images || [];
  return (
    <div className="pb-4">
      <section className="px-5 pt-6 pb-5 bg-[#eef2f6] border-b border-[#25323d]/10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#a5734f] mb-1">
          Living Well Counseling Center
        </p>
        <h1 className="font-head text-[28px] leading-tight text-[#25323d]">
          {whoWeAre.h1}
        </h1>
        <p className="text-[14.5px] leading-relaxed text-[#54636f] mt-2">
          Living Well Counseling Center was founded by Lindsey Capelli, LPC, NCC, SAC, in 2015.
        </p>
      </section>

      <section className="px-4 py-6 space-y-4">
        <Link
          to="/meet-lindsey"
          className="block bg-white rounded-2xl border border-[#25323d]/12 overflow-hidden shadow-sm no-underline hover:border-[#6f8fae] transition"
        >
          {imgs[0]?.src && (
            <LazyImage src={imgs[0].src} alt="Lindsey Capelli" aspectClass="w-full h-48" className="object-top" />
          )}
          <div className="p-4">
            <span className="text-[11px] font-semibold tracking-[0.1em] text-[#a5734f]">01</span>
            <h2 className="font-head text-[20px] text-[#25323d] mt-0.5">Meet Lindsey</h2>
            <p className="text-[13.5px] text-[#54636f] mt-1">
              Founder of Living Well Counseling Center, trauma specialist, and Brainspotting Consultant.
            </p>
            <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#425d7a] mt-3">
              <span>View Lindsey’s Profile</span>
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>

        <Link
          to="/team"
          className="block bg-white rounded-2xl border border-[#25323d]/12 overflow-hidden shadow-sm no-underline hover:border-[#6f8fae] transition"
        >
          {imgs[1]?.src && (
            <LazyImage src={imgs[1].src} alt="Our Therapy Team" aspectClass="w-full h-48" className="object-top" />
          )}
          <div className="p-4">
            <span className="text-[11px] font-semibold tracking-[0.1em] text-[#a5734f]">02</span>
            <h2 className="font-head text-[20px] text-[#25323d] mt-0.5">Our Team</h2>
            <p className="text-[13.5px] text-[#54636f] mt-1">
              Meet all four therapists at Living Well Counseling Center and compare specialties and availability.
            </p>
            <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#425d7a] mt-3">
              <span>Meet Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>
      </section>

      <CTACard />
    </div>
  );
}
