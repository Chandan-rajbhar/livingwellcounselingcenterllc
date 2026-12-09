import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteInfo';
import LotusLogo from './LotusLogo';

export default function Footer() {
  return (
    <footer className="mx-4 mb-5 mt-2 rounded-3xl bg-[#0f3f3c] text-[#f7f6f2] p-5 shadow-md border border-[#134e4a]/20">
      <div className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="bg-white/95 rounded-xl p-1.5">
            <LotusLogo className="w-8 h-6" />
          </div>
          <div>
            <span className="font-head text-[17px] font-semibold text-white block leading-none">
              Living Well Counseling Center
            </span>
            <p className="text-[11.5px] text-[#dcebe3]/85 mt-1">
              {BUSINESS_INFO.pricing.practiceType}
            </p>
          </div>
        </div>

        <div className="space-y-2 text-[13px] text-[#dcebe3]">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="flex items-center gap-2.5 text-white no-underline hover:underline"
          >
            <Phone className="w-4 h-4 text-[#a9cbb7] shrink-0" />
            <span>{BUSINESS_INFO.phone}</span>
          </a>
          <a
            href={BUSINESS_INFO.emailHref}
            className="flex items-center gap-2.5 text-white no-underline hover:underline break-all"
          >
            <Mail className="w-4 h-4 text-[#a9cbb7] shrink-0" />
            <span>{BUSINESS_INFO.email}</span>
          </a>
          <a
            href={BUSINESS_INFO.address.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-start gap-2.5 text-white no-underline hover:underline"
          >
            <MapPin className="w-4 h-4 text-[#a9cbb7] shrink-0 mt-0.5" />
            <span>{BUSINESS_INFO.address.full}</span>
          </a>
          <div className="flex items-start gap-2.5 text-[#dcebe3]/90">
            <Clock className="w-4 h-4 text-[#a9cbb7] shrink-0 mt-0.5" />
            <span>{BUSINESS_INFO.hours}</span>
          </div>
        </div>

        <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#dcebe3]/80">
          <div className="flex items-center gap-4">
            <Link to="/good-faith-estimate" className="text-[#dcebe3] no-underline hover:underline">
              Good Faith Estimate
            </Link>
            <Link to="/privacy-policy" className="text-[#dcebe3] no-underline hover:underline">
              Privacy Policy
            </Link>
          </div>
          <span>© {new Date().getFullYear()} Living Well Counseling Center</span>
        </div>
      </div>
    </footer>
  );
}
