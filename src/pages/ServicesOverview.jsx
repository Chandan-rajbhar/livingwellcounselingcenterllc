import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Monitor, UserCheck, Users } from 'lucide-react';
import { servicesOverview } from '../data/servicesData';
import { HOME_IMAGES } from '../data/siteInfo';
import ServiceCard from '../components/ServiceCard';
import LotusLogo from '../components/LotusLogo';
import ContentRenderer from '../components/ContentRenderer';

export default function ServicesOverview() {
  return (
    <div className="pb-6">
      {/* Curved Hero Banner matching Screen 2 */}
      <section className="relative overflow-hidden bg-[#134e4a] text-white">
        <img
          src={HOME_IMAGES.mindBodyOffice}
          alt="Living Well Counseling Center therapy room"
          className="w-full h-44 object-cover"
        />
        <div className="bg-[#134e4a] px-5 pt-4 pb-6 -mt-4 rounded-t-3xl relative">
          <h1 className="font-head text-[26px] leading-tight text-white">Our Services</h1>
          <p className="text-[13.5px] text-[#dcebe3] mt-1">
            Compassionate care for your mental health journey.
          </p>
        </div>
      </section>

      <section className="px-4 py-5 space-y-3">
        <ServiceCard
          title="Individual Therapy"
          description="Personalized support for your unique needs."
          to="/services/individual-therapy"
          icon={UserCheck}
        />
        <ServiceCard
          title="Virtual Therapy"
          description="Convenient, secure, and effective online therapy."
          to="/services/virtual-therapy"
          icon={Monitor}
        />
        <ServiceCard
          title="Consultation for Clinicians"
          description="Professional consultation and support."
          to="/consultation-for-clinicians"
          icon={Users}
        />
      </section>

      {/* Warm sage/cream Take the First Step card matching Screen 2 */}
      <section className="px-4 pb-2">
        <div className="rounded-2xl bg-[#efe6da]/75 border border-[#a5734f]/20 p-5 text-center space-y-2.5">
          <div className="flex justify-center">
            <LotusLogo className="w-11 h-7" />
          </div>
          <h2 className="font-head text-[21px] text-[#1e2d2b]">Take the First Step</h2>
          <p className="text-[13px] text-[#526360]">Schedule a consultation today.</p>
          <div className="pt-1">
            <Link
              to="/contact#request"
              className="inline-flex items-center justify-center gap-2 w-full max-w-[240px] py-2.5 px-5 rounded-full bg-[#134e4a] text-white text-[13.5px] font-medium no-underline hover:bg-[#0f3f3c] transition"
            >
              <span>Request Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <ContentRenderer sections={servicesOverview.sections} faqs={servicesOverview.faqs} skipHero />
    </div>
  );
}
