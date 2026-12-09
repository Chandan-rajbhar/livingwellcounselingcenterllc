import React from 'react';
import { Clock, DollarSign, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteInfo';
import ConsultationForm from '../components/ConsultationForm';

export default function Contact() {
  return (
    <div className="pb-6">
      <div className="px-4 py-5 space-y-4">
        {/* Direct Contact Rows matching Screen 6 */}
        <section className="bg-white rounded-2xl border border-[#134e4a]/10 p-4 space-y-3 shadow-sm">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="flex items-center gap-3 text-[14px] font-medium text-[#1e2d2b] no-underline hover:text-[#134e4a]"
          >
            <Phone className="w-4 h-4 text-[#134e4a] shrink-0" />
            <span>{BUSINESS_INFO.phone}</span>
          </a>

          <a
            href={BUSINESS_INFO.emailHref}
            className="flex items-center gap-3 text-[13.5px] font-medium text-[#1e2d2b] no-underline hover:text-[#134e4a] break-all"
          >
            <Mail className="w-4 h-4 text-[#134e4a] shrink-0" />
            <span>{BUSINESS_INFO.email}</span>
          </a>

          <a
            href={BUSINESS_INFO.address.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-start gap-3 text-[13.5px] text-[#1e2d2b] no-underline hover:text-[#134e4a]"
          >
            <MapPin className="w-4 h-4 text-[#134e4a] shrink-0 mt-0.5" />
            <div>
              <p className="font-medium leading-snug">{BUSINESS_INFO.address.full}</p>
              <span className="text-[11.5px] text-[#134e4a] inline-flex items-center gap-1 mt-0.5">
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </a>

          {/* Embedded Map matching Screen 6 */}
          <div className="rounded-xl overflow-hidden border border-[#134e4a]/10 h-36 pt-1">
            <iframe
              title="Living Well Counseling Center Location"
              src={BUSINESS_INFO.address.embedUrl}
              className="w-full h-full border-0 rounded-xl"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="flex items-start gap-3 text-[12.5px] text-[#526360] pt-1">
            <Clock className="w-4 h-4 text-[#134e4a] shrink-0 mt-0.5" />
            <span>{BUSINESS_INFO.hours}</span>
          </div>

          <div className="flex items-start gap-3 text-[12.5px] text-[#526360] pt-2 border-t border-[#134e4a]/10">
            <DollarSign className="w-4 h-4 text-[#134e4a] shrink-0 mt-0.5" />
            <div>
              <p>
                Initial evaluation: {BUSINESS_INFO.pricing.initialEvaluation} · Individual therapy:{' '}
                {BUSINESS_INFO.pricing.individualTherapy}
              </p>
              <p className="text-[11.5px] mt-0.5">{BUSINESS_INFO.pricing.practiceType}</p>
            </div>
          </div>
        </section>

        {/* Send Us a Message / Consultation Form matching Screen 6 */}
        <ConsultationForm id="request" title="Send Us a Message" />
      </div>
    </div>
  );
}
