import React, { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, ShieldAlert } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteInfo';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d().\-\s]{7,25}$/;

export default function ConsultationForm({ id = 'request', title = 'Send Us a Message' }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    preferred_contact_time: '',
    how_did_you_hear: '',
    message: '',
    botcheck: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });
  const inFlightRef = useRef(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (!form.name.trim()) {
      return 'Please enter your name.';
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (form.phone.trim() && !PHONE_RE.test(form.phone.trim())) {
      return 'Please enter a valid phone number or leave it blank.';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (inFlightRef.current || submitting) return;

    const validationError = validate();
    if (validationError) {
      setStatus({ type: 'error', text: validationError });
      return;
    }

    inFlightRef.current = true;
    setSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      const payload = {
        access_key: BUSINESS_INFO.formAccessKey,
        subject: BUSINESS_INFO.formSubject,
        botcheck: form.botcheck,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        preferred_contact_time: form.preferred_contact_time.trim(),
        how_did_you_hear: form.how_did_you_hear.trim(),
        message: form.message.trim()
      };

      const res = await fetch(BUSINESS_INFO.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== false) {
        setForm({
          name: '',
          email: '',
          phone: '',
          preferred_contact_time: '',
          how_did_you_hear: '',
          message: '',
          botcheck: ''
        });
        setStatus({
          type: 'ok',
          text: 'Thank you. Your message was sent, and our care coordinator will reach out.'
        });
      } else {
        setStatus({
          type: 'error',
          text: `Your message could not be sent. Please call ${BUSINESS_INFO.phone} or email us instead.`
        });
      }
    } catch {
      setStatus({
        type: 'error',
        text: `Your message could not be sent. Please call ${BUSINESS_INFO.phone} or email us instead.`
      });
    } finally {
      inFlightRef.current = false;
      setSubmitting(false);
    }
  };

  return (
    <section id={id} className="bg-white rounded-2xl border border-[#134e4a]/10 p-4 shadow-sm">
      <h2 className="font-head text-[20px] font-semibold text-[#1e2d2b] mb-1">{title}</h2>
      <p className="text-[12.5px] text-[#526360] leading-snug mb-3.5">
        Fill out the form and our care coordinator will reach out within one business day for a
        brief 15-minute consultation.
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
        {/* Honeypot spam protection */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="cf-botcheck">Leave this field empty</label>
          <input
            id="cf-botcheck"
            type="text"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            value={form.botcheck}
            onChange={handleChange}
          />
        </div>

        <input
          id="cf-name"
          name="name"
          type="text"
          required
          maxLength={120}
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name *"
          aria-label="Name"
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#134e4a]/15 bg-[#f7f6f2]/70 text-[14px] text-[#1e2d2b] placeholder:text-[#526360]/70 focus:outline-none focus:border-[#134e4a] focus:ring-2 focus:ring-[#134e4a]/15"
        />

        <input
          id="cf-email"
          name="email"
          type="email"
          required
          maxLength={160}
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email *"
          aria-label="Email"
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#134e4a]/15 bg-[#f7f6f2]/70 text-[14px] text-[#1e2d2b] placeholder:text-[#526360]/70 focus:outline-none focus:border-[#134e4a] focus:ring-2 focus:ring-[#134e4a]/15"
        />

        <input
          id="cf-phone"
          name="phone"
          type="tel"
          maxLength={40}
          autoComplete="tel"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone (optional)"
          aria-label="Phone (optional)"
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#134e4a]/15 bg-[#f7f6f2]/70 text-[14px] text-[#1e2d2b] placeholder:text-[#526360]/70 focus:outline-none focus:border-[#134e4a] focus:ring-2 focus:ring-[#134e4a]/15"
        />

        <input
          id="cf-time"
          name="preferred_contact_time"
          type="text"
          maxLength={120}
          value={form.preferred_contact_time}
          onChange={handleChange}
          placeholder="Preferred contact time (optional)"
          aria-label="Preferred contact time (optional)"
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#134e4a]/15 bg-[#f7f6f2]/70 text-[14px] text-[#1e2d2b] placeholder:text-[#526360]/70 focus:outline-none focus:border-[#134e4a] focus:ring-2 focus:ring-[#134e4a]/15"
        />

        <input
          id="cf-heard"
          name="how_did_you_hear"
          type="text"
          maxLength={160}
          value={form.how_did_you_hear}
          onChange={handleChange}
          placeholder="How did you hear about us (optional)"
          aria-label="How did you hear about us (optional)"
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#134e4a]/15 bg-[#f7f6f2]/70 text-[14px] text-[#1e2d2b] placeholder:text-[#526360]/70 focus:outline-none focus:border-[#134e4a] focus:ring-2 focus:ring-[#134e4a]/15"
        />

        <textarea
          id="cf-message"
          name="message"
          rows={3}
          maxLength={1000}
          value={form.message}
          onChange={handleChange}
          placeholder="Anything you'd like us to know (optional)"
          aria-label="Anything you'd like us to know (optional)"
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#134e4a]/15 bg-[#f7f6f2]/70 text-[14px] text-[#1e2d2b] placeholder:text-[#526360]/70 focus:outline-none focus:border-[#134e4a] focus:ring-2 focus:ring-[#134e4a]/15 resize-y"
        />

        <div className="rounded-xl bg-[#eef3f0] border border-[#134e4a]/12 p-3 space-y-1 text-[11.5px] text-[#1e2d2b]">
          <p className="flex items-start gap-2 font-medium">
            <ShieldAlert className="w-4 h-4 text-[#a5734f] shrink-0 mt-0.5" />
            <span>Please do not include medical or health details in this form.</span>
          </p>
          <p className="text-[#526360] pl-6">
            Please do not use the contact form for urgent needs. If this is an emergency, call 911.
          </p>
        </div>

        <button
          type="submit"
          disabled={submitting}
          aria-busy={submitting}
          className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#134e4a] text-white text-[14px] font-medium hover:bg-[#0f3f3c] active:scale-[0.99] disabled:opacity-60 transition shadow-sm"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>{submitting ? 'Submitting...' : 'Request a Consultation'}</span>
        </button>

        {status.text && (
          <div
            role="status"
            aria-live="polite"
            className={`flex items-start gap-2 rounded-xl p-3 text-[13px] ${
              status.type === 'ok'
                ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                : 'bg-red-50 text-red-900 border border-red-200'
            }`}
          >
            {status.type === 'ok' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
            )}
            <span>{status.text}</span>
          </div>
        )}
      </form>
    </section>
  );
}
