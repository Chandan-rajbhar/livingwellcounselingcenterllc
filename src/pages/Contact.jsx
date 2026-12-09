import React from 'react';
import ConsultationForm from '../components/ConsultationForm';

export default function Contact() {
  return (
    <div className="pb-6">
      <section className="px-5 pt-5 pb-3 text-center">
        <h1 className="font-head text-[25px] leading-tight text-[#1e2d2b]">
          Book a Consultation
        </h1>
        <p className="text-[12.5px] text-[#526360] mt-1">
          Brief 15-minute consultation · Mon–Fri, 8 AM – 7 PM
        </p>
      </section>

      <div className="px-4 pb-4">
        <ConsultationForm id="request" title="Book a Consultation" />
      </div>
    </div>
  );
}
