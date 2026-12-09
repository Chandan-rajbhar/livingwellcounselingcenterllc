import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Users } from 'lucide-react';
import LazyImage from './LazyImage';

export default function TherapistCard({ therapist }) {
  return (
    <article className="bg-white rounded-2xl border border-[#25323d]/12 overflow-hidden shadow-sm">
      <div className="flex items-start gap-3.5 p-4">
        <LazyImage
          src={therapist.photo}
          alt={therapist.alt}
          aspectClass="w-20 h-24 rounded-xl shrink-0"
          className="object-top"
        />
        <div className="min-w-0 flex-1">
          <h3 className="font-head text-[18px] leading-tight text-[#25323d]">
            {therapist.name}
          </h3>
          <p className="text-[12.5px] font-semibold text-[#425d7a] mt-0.5">
            {therapist.credentials}
          </p>
          <p className="text-[12px] text-[#54636f] mt-1 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#a5734f] shrink-0" />
            <span>{therapist.whoWeServe}</span>
          </p>
          <p className="text-[11.5px] text-[#54636f] mt-1 flex items-start gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#6f8fae] shrink-0 mt-0.5" />
            <span>{therapist.availability}</span>
          </p>
        </div>
      </div>

      <div className="px-4 pb-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#54636f] mb-1.5">
          Areas of focus
        </p>
        <div className="flex flex-wrap gap-1.5">
          {therapist.areasOfFocus.map((area) => (
            <span
              key={area}
              className="px-2.5 py-1 rounded-md bg-[#eef2f6] text-[#25323d] text-[11.5px] font-medium"
            >
              {area}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 px-4 pb-4 pt-2 border-t border-[#25323d]/8">
        <Link
          to={therapist.route}
          className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-[#425d7a]/30 text-[#425d7a] text-[12.5px] font-medium no-underline hover:bg-[#dfe8f0]/50 transition"
        >
          <span>View Profile</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          to="/contact#request"
          className="flex items-center justify-center py-2 px-3 rounded-lg bg-[#425d7a] text-white text-[12.5px] font-medium no-underline hover:bg-[#354c64] transition"
        >
          Request Consultation
        </Link>
      </div>
    </article>
  );
}
