import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import LazyImage from './LazyImage';

export default function ConditionCard({ condition, layout = 'list' }) {
  if (layout === 'grid') {
    return (
      <Link
        to={condition.route}
        className="group flex flex-col rounded-2xl bg-white border border-[#134e4a]/10 overflow-hidden shadow-sm no-underline hover:border-[#134e4a]/35 active:scale-[0.99] transition"
      >
        {condition.image && (
          <LazyImage
            src={condition.image}
            alt={condition.title}
            aspectClass="w-full h-28"
            className="object-top"
          />
        )}
        <div className="p-3 flex-1 flex flex-col justify-between text-center">
          <h3 className="font-head text-[15px] font-semibold text-[#1e2d2b] leading-snug">
            {condition.title}
          </h3>
          <span className="inline-flex items-center justify-center gap-1 text-[12px] font-medium text-[#134e4a] mt-2">
            <span>Explore</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={condition.route}
      className="flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-[#134e4a]/10 shadow-sm no-underline hover:border-[#134e4a]/35 active:scale-[0.99] transition"
    >
      {condition.image && (
        <LazyImage
          src={condition.image}
          alt={condition.title}
          aspectClass="w-20 h-20 rounded-xl shrink-0"
          className="object-top"
        />
      )}
      <div className="min-w-0 flex-1">
        <h3 className="font-head text-[16px] font-semibold text-[#1e2d2b] leading-snug">
          {condition.title}
        </h3>
        <p className="text-[12.5px] text-[#526360] mt-0.5 leading-relaxed line-clamp-2">
          {condition.description}
        </p>
      </div>
      <ChevronRight className="w-4 h-4 text-[#134e4a] shrink-0" />
    </Link>
  );
}
