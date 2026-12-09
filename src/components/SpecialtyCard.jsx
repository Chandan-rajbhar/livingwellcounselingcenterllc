import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function SpecialtyCard({ specialty }) {
  return (
    <Link
      to={specialty.route}
      className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-[#134e4a]/10 shadow-sm no-underline hover:border-[#134e4a]/35 active:scale-[0.99] transition"
    >
      <div className="min-w-0">
        <h3 className="font-head text-[16px] font-semibold text-[#1e2d2b] leading-snug">
          {specialty.title}
        </h3>
        {specialty.shortDesc && (
          <p className="text-[12.5px] text-[#526360] mt-1 leading-relaxed">
            {specialty.shortDesc}
          </p>
        )}
      </div>
      <ChevronRight className="w-4 h-4 text-[#134e4a] shrink-0" />
    </Link>
  );
}
