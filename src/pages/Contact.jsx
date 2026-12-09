import React from 'react';
import ConsultationForm from '../components/ConsultationForm';

export default function Contact() {
  return (
    <div className="pb-6">
      <div className="px-4 py-5">
        <ConsultationForm id="request" title="Send Us a Message" />
      </div>
    </div>
  );
}
