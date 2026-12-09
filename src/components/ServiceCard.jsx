import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function ServiceCard({ title, description, to, icon: Icon }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3.5 p-4 rounded-2xl bg-white border border-[#134e4a]/10 shadow-sm no-underline hover:border-[#134e4a]/35 active:scale-[0.99] transition"
    >
      {Icon && (
        <div className="w-11 h-11 rounded-xl bg-[#eef3f0] text-[#134e4a] flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5" strokeWidth={1.8} />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <h3 className="font-head text-[16.5px] font-semibold text-[#1e2d2b] leading-snug">
          {title}
        </h3>
        <p className="text-[12.5px] text-[#526360] mt-0.5 leading-relaxed line-clamp-2">
          {description}
        </p>
      </div>
      <ChevronRight className="w-4 h-4 text-[#134e4a] shrink-0" />
    </Link>
  );
}
