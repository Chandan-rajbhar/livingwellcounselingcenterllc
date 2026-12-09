import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  Phone,
  Sparkles
} from 'lucide-react';
import {
  BUSINESS_INFO,
  HOME_IMAGES,
  SPECIALTIES_SUMMARY,
  THERAPISTS_SUMMARY,
  WHAT_BRINGS_YOU_HERE
} from '../data/siteInfo';
import LazyImage from '../components/LazyImage';
import ConditionCard from '../components/ConditionCard';
import { CTACard } from '../components/ContentRenderer';

const WHY_LIVING_WELL = [
  {
    num: '01',
    title: 'Care built around you',
    desc: 'Each plan is shaped around your history and what you want to change.'
  },
  {
    num: '02',
    title: 'A calm office near Red Bank',
    desc: '55 Gilbert St N, Ste 3202, Tinton Falls. We serve Tinton Falls, Red Bank, Eatontown, Middletown, Shrewsbury, and Long Branch.'
  },
  {
    num: '03',
    title: 'In person or virtual',
    desc: 'Meet at the office in Tinton Falls, or from home anywhere in New Jersey. Virtual sessions are HIPAA-compliant.'
  },
  {
    num: '04',
    title: 'Brain and body methods',
    desc: 'Brainspotting, EMDR, somatic work, DBT, CBT, and Compassion-Focused Therapy.'
  }
];

export default function Home() {
  const videoRef = useRef(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      vid.pause();
      return;
    }
    vid.play().catch(() => { });
  }, []);

  return (
    <div className="pb-2">
      {/* A. Hero Section — live reference website background video + curved organic overlay */}
      <section className="relative overflow-hidden bg-[#134e4a] text-white">
        <img
          src={HOME_IMAGES.heroPoster}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          poster={HOME_IMAGES.heroPoster}
          muted
          autoPlay
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src={HOME_IMAGES.heroVideoMobileWebm} type="video/webm" />
          <source src={HOME_IMAGES.heroVideoMobileMp4} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f3f3c]/55 via-[#134e4a]/65 to-[#0f3f3c]/85" />

        <div className="relative px-4 pt-6 pb-8 text-center space-y-2.5">
          <h1 className="font-head text-[22px] leading-[1.2] text-white drop-shadow-sm">
            {BUSINESS_INFO.heroHeading}.
          </h1>

          <p className="font-head italic text-[14px] text-[#efe6da]">
            {BUSINESS_INFO.tagline}
          </p>

          <p className="text-[12px] leading-relaxed text-white/90 max-w-[310px] mx-auto">
            In-person therapy in Tinton Falls, NJ and virtual counseling throughout New Jersey.
          </p>

          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <Link
              to="/team"
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#134e4a] border border-white/25 text-white text-[12.5px] font-medium no-underline hover:bg-[#0f3f3c] transition shadow-md whitespace-nowrap"
            >
              <span>Find Your Therapist</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-white text-[#1e2d2b] text-[12.5px] font-medium no-underline hover:bg-[#f7f6f2] transition shadow-sm whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#134e4a] shrink-0" />
              <span>Call Now</span>
            </a>
          </div>
        </div>

        {/* Organic wave bottom divider */}
        <svg
          viewBox="0 0 400 28"
          preserveAspectRatio="none"
          className="relative block w-full h-6 -mb-px text-[#f7f6f2]"
          aria-hidden="true"
        >
          <path
            d="M0,18 C110,32 270,0 400,16 L400,28 L0,28 Z"
            fill="currentColor"
          />
        </svg>
      </section>

      {/* B. Meet the Founder Card — matching mockup */}
      <section className="px-4 pt-3 pb-4">
        <div className="bg-white rounded-2xl border border-[#134e4a]/10 p-3.5 shadow-sm flex items-center gap-3.5">
          <LazyImage
            src={HOME_IMAGES.founderMug}
            alt="Lindsey Capelli, LPC, NCC, SAC"
            aspectClass="w-20 h-22 rounded-xl shrink-0"
            className="object-top"
          />
          <div className="min-w-0 flex-1">
            <p className="text-[11.5px] text-[#526360] font-medium">Meet the Founder</p>
            <h2 className="font-head text-[17px] leading-snug text-[#1e2d2b] mt-0.5">
              Lindsey Capelli, LPC, NCC, SAC
            </h2>
            <p className="text-[12px] text-[#526360] mt-0.5 line-clamp-1">
              Founded Living Well in 2015 · Brainspotting Consultant
            </p>
            <Link
              to="/meet-lindsey"
              className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#134e4a] mt-1.5 no-underline hover:underline"
            >
              <span>Read More</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* D. What Brings You Here? — 2-column grid matching mockup */}
      <section className="px-4 py-4">
        <div className="flex items-end justify-between gap-2 mb-3">
          <h2 className="font-head text-[22px] leading-snug text-[#1e2d2b]">
            What Brings You Here?
          </h2>
          <Link
            to="/conditions"
            className="text-[12.5px] font-semibold text-[#134e4a] no-underline shrink-0"
          >
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {WHAT_BRINGS_YOU_HERE.slice(0, 6).map((cond) => (
            <ConditionCard key={cond.slug} condition={cond} layout="grid" />
          ))}
        </div>
      </section>

      {/* E. Specialized Care */}
      <section className="px-4 py-6">
        <div className="flex items-end justify-between gap-2 mb-3.5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#134e4a] mb-1">
              Specialized Care
            </p>
            <h2 className="font-head text-[22px] leading-snug text-[#1e2d2b]">
              A Whole-Person Approach to Healing
            </h2>
          </div>
          <Link
            to="/specialties"
            className="text-[12.5px] font-semibold text-[#134e4a] no-underline shrink-0"
          >
            View all →
          </Link>
        </div>

        <p className="text-[13.5px] leading-relaxed text-[#526360] mb-3.5">
          Explore our evidence-based and brain-body modalities:
        </p>

        <div className="space-y-2.5">
          {SPECIALTIES_SUMMARY.map((spec) => (
            <Link
              key={spec.slug}
              to={spec.route}
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-[#134e4a]/10 shadow-xs no-underline hover:border-[#134e4a]/35 active:scale-[0.99] transition"
            >
              <div className="w-9 h-9 rounded-xl bg-[#eef3f0] text-[#134e4a] flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-head text-[15px] font-semibold text-[#1e2d2b] leading-snug">
                  {spec.title}
                </h3>
                {spec.shortDesc && (
                  <p className="text-[12px] text-[#526360] mt-0.5 line-clamp-1">
                    {spec.shortDesc}
                  </p>
                )}
              </div>
              <ChevronRight className="w-4 h-4 text-[#134e4a]/70 shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      {/* F. Our Therapy Team */}
      <section className="px-4 py-6 bg-[#eef3f0]">
        <div className="flex items-end justify-between gap-2 mb-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#134e4a] mb-1">
              Our Therapists
            </p>
            <h2 className="font-head text-[22px] leading-snug text-[#1e2d2b]">
              Meet Our Team
            </h2>
          </div>
          <Link
            to="/team"
            className="text-[12.5px] font-semibold text-[#134e4a] no-underline shrink-0"
          >
            Compare team →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {THERAPISTS_SUMMARY.map((t) => (
            <Link
              key={t.slug}
              to={t.route}
              className="bg-white rounded-2xl border border-[#134e4a]/10 overflow-hidden shadow-sm no-underline hover:border-[#134e4a]/35 transition flex flex-col"
            >
              <div className="p-2 pb-0">
                <LazyImage
                  src={t.photo}
                  alt={t.alt}
                  aspectClass="w-full h-36 rounded-xl"
                  className="object-top"
                />
              </div>
              <div className="p-3 text-center">
                <h3 className="font-head text-[15px] leading-snug text-[#1e2d2b]">{t.name}</h3>
                <p className="text-[11.5px] font-medium text-[#526360] mt-0.5">
                  {t.credentials}
                </p>
                <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#134e4a] mt-1.5">
                  <span>View Profile</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* G. Why Living Well? */}
      <section className="px-4 py-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#134e4a] mb-1">
          Why Living Well
        </p>
        <h2 className="font-head text-[22px] leading-snug text-[#1e2d2b] mb-3">
          A calm office in Tinton Falls.
        </h2>
        <div className="space-y-2.5">
          {WHY_LIVING_WELL.map((item) => (
            <div
              key={item.num}
              className="bg-white rounded-2xl p-4 border border-[#134e4a]/10 flex items-start gap-3 shadow-sm"
            >
              <span className="text-[12px] font-bold text-[#134e4a] bg-[#dcebe3] px-2 py-1 rounded-md shrink-0">
                {item.num}
              </span>
              <div>
                <h3 className="font-head text-[16px] text-[#1e2d2b]">{item.title}</h3>
                <p className="text-[13px] text-[#526360] mt-0.5 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* H. Brainspotting Consultation */}
      <section className="px-4 py-2">
        <div className="bg-[#dcebe3]/70 rounded-2xl border border-[#134e4a]/15 p-5 space-y-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#134e4a]">
            For Mental Health Professionals
          </p>
          <h2 className="font-head text-[21px] leading-snug text-[#1e2d2b]">
            Brainspotting Consultation & Professional Growth
          </h2>
          <p className="text-[13.5px] leading-relaxed text-[#526360]">
            Lindsey Capelli, LPC, NCC, SAC, a Brainspotting Consultant, provides personalized
            consultation for certification and therapy for therapists.
          </p>
          <Link
            to="/consultation-for-clinicians"
            className="inline-flex items-center gap-1.5 py-2.5 px-5 rounded-full bg-[#134e4a] text-white text-[13px] font-medium no-underline hover:bg-[#0f3f3c] transition"
          >
            <span>Learn About Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* L. Final CTA */}
      <CTACard />
    </div>
  );
}
