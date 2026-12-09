import React from 'react';
import { WHAT_BRINGS_YOU_HERE } from '../../data/siteInfo';
import ConditionCard from '../../components/ConditionCard';
import { CTACard } from '../../components/ContentRenderer';

export default function ConditionsOverview() {
  return (
    <div className="pb-4">
      <section className="px-4 pt-5 pb-4 space-y-3">
        {WHAT_BRINGS_YOU_HERE.map((cond) => (
          <ConditionCard key={cond.slug} condition={cond} layout="list" />
        ))}
      </section>

      <CTACard />
    </div>
  );
}
