import React, { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar as CalendarIcon,
  Check,
  Clock,
  CreditCard,
  Mail,
  Phone,
  User
} from 'lucide-react';
import Calendar from './ui/Calendar';
import Select from './ui/Select';
import LotusLogo from './LotusLogo';

const TIME_SLOTS = [
  '9:00 AM',
  '10:30 AM',
  '12:00 PM',
  '2:00 PM',
  '3:30 PM',
  '5:00 PM',
  '6:00 PM'
];

const CONSULTATION_TYPES = [
  'Initial Consultation',
  'Individual Therapy Inquiry',
  'Virtual Therapy Inquiry',
  'Clinician Consultation'
];

function getFirstOpenDay() {
  const base = new Date();
  for (let i = 0; i < 14; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const dow = d.getDay();
    if (dow !== 0 && dow !== 6) {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    }
  }
  return '';
}

export default function ConsultationForm({ id = 'request', title }) {
  const navigate = useNavigate();
  const todayIso = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }, []);
  const firstOpenDay = useMemo(() => getFirstOpenDay(), []);

  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    consultation_type: CONSULTATION_TYPES[0],
    how_did_you_hear: '',
    message: '',
    botcheck: ''
  });
  const [selectedDate, setSelectedDate] = useState(firstOpenDay);
  const [selectedTime, setSelectedTime] = useState('2:00 PM');
  const inFlightRef = useRef(false);

  const formattedDate = useMemo(() => {
    if (!selectedDate) return '—';
    return new Date(`${selectedDate}T12:00:00`).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }, [selectedDate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((prev) => prev - 1);
    } else {
      navigate(-1);
    }
  };

  const handleNext = () => {
    if (step < 3) {
      setStep((prev) => prev + 1);
      return;
    }

    handleSubmit();
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (inFlightRef.current) return;

    inFlightRef.current = true;

    const bookingDraft = {
      name: form.name.trim() || 'Guest',
      email: form.email.trim(),
      phone: form.phone.trim(),
      consultationType: form.consultation_type,
      how_did_you_hear: form.how_did_you_hear.trim(),
      message: form.message.trim(),
      date: formattedDate,
      time: selectedTime
    };

    try {
      sessionStorage.setItem('lw_pending_booking', JSON.stringify(bookingDraft));
    } catch {
      // ignore
    }

    inFlightRef.current = false;
    navigate('/payment', { state: { bookingDraft } });
  };

  const steps = [
    { num: 1, label: 'Your Details' },
    { num: 2, label: 'Choose a Time' },
    { num: 3, label: 'Confirm' }
  ];

  return (
    <section id={id} className="flex-1 flex flex-col justify-between">
      <div className="px-4 pt-3.5 pb-2 space-y-3">
        {title && (
          <div className="mb-1">
            <h2 className="font-head text-[19px] font-semibold text-[#1e2d2b]">{title}</h2>
          </div>
        )}

        {/* 3-Step Progress Stepper */}
        <div className="relative flex items-start justify-between px-3 pt-0 pb-0.5">
          <div
            className="absolute left-10 right-10 top-3.5 h-[1.5px] bg-[#134e4a]/15"
            aria-hidden="true"
          />
          {steps.map((s) => {
            const isCurrent = s.num === step;
            const isDone = s.num < step;
            const canJump = s.num < step;
            return (
              <button
                key={s.num}
                type="button"
                disabled={!canJump}
                onClick={() => canJump && setStep(s.num)}
                className={`relative z-10 flex flex-col items-center gap-1 bg-white px-2 ${
                  canJump ? 'cursor-pointer' : 'cursor-default'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full text-[12px] font-semibold flex items-center justify-center transition ${
                    isCurrent || isDone
                      ? 'bg-[#0d6e6e] text-white shadow-xs'
                      : 'bg-white border border-[#134e4a]/25 text-[#526360]'
                  }`}
                >
                  {isDone ? <Check className="w-3.5 h-3.5" /> : s.num}
                </span>
                <span
                  className={`text-[11px] font-medium ${
                    isCurrent || isDone ? 'text-[#0d6e6e]' : 'text-[#526360]'
                  }`}
                >
                  {s.label}
                </span>
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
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

          {/* STEP 1: Your Details ONLY (No Date/Time here) */}
          {step === 1 && (
            <div className="space-y-3">
              {/* Full Name */}
              <div className="relative">
                <User className="w-4 h-4 text-[#0d6e6e]/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="cf-name"
                  name="name"
                  type="text"
                  required
                  maxLength={120}
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  aria-label="Full Name"
                  className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#134e4a]/15 bg-white text-[13.5px] text-[#1e2d2b] placeholder:text-[#526360]/65 focus:outline-none focus:border-[#0d6e6e] focus:ring-2 focus:ring-[#0d6e6e]/15 transition"
                />
              </div>

              {/* Email Address */}
              <div className="relative">
                <Mail className="w-4 h-4 text-[#0d6e6e]/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="cf-email"
                  name="email"
                  type="email"
                  required
                  maxLength={160}
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  aria-label="Email Address"
                  className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#134e4a]/15 bg-white text-[13.5px] text-[#1e2d2b] placeholder:text-[#526360]/65 focus:outline-none focus:border-[#0d6e6e] focus:ring-2 focus:ring-[#0d6e6e]/15 transition"
                />
              </div>

              {/* Phone Number */}
              <div className="relative">
                <Phone className="w-4 h-4 text-[#0d6e6e]/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="cf-phone"
                  name="phone"
                  type="tel"
                  maxLength={40}
                  autoComplete="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone Number (optional)"
                  aria-label="Phone Number"
                  className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#134e4a]/15 bg-white text-[13.5px] text-[#1e2d2b] placeholder:text-[#526360]/65 focus:outline-none focus:border-[#0d6e6e] focus:ring-2 focus:ring-[#0d6e6e]/15 transition"
                />
              </div>

              {/* Consultation Type — shadcn Select */}
              <div className="space-y-1.5 pt-1">
                <label
                  htmlFor="cf-type"
                  className="block text-[13px] font-semibold text-[#1e2d2b]"
                >
                  Consultation Type
                </label>
                <Select
                  id="cf-type"
                  value={form.consultation_type}
                  onValueChange={(val) =>
                    setForm((prev) => ({ ...prev, consultation_type: val }))
                  }
                  options={CONSULTATION_TYPES}
                  customIcon={<LotusLogo className="w-6 h-4 shrink-0" />}
                />
              </div>

              {/* Optional Note for Clinician */}
              <div className="pt-0.5">
                <textarea
                  id="cf-message"
                  name="message"
                  rows={2}
                  maxLength={1000}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Anything you'd like us to know (optional)"
                  aria-label="Anything you'd like us to know (optional)"
                  className="w-full px-4 py-2.5 rounded-2xl border border-[#134e4a]/15 bg-white text-[13.5px] text-[#1e2d2b] placeholder:text-[#526360]/65 focus:outline-none focus:border-[#0d6e6e] focus:ring-2 focus:ring-[#0d6e6e]/15 resize-none transition"
                />
              </div>
            </div>
          )}

          {/* STEP 2: Choose a Time (Date & Time) */}
          {step === 2 && (
            <div className="space-y-3">
              {/* Select Date */}
              <div className="space-y-1.5">
                <label className="block text-[12.5px] font-semibold text-[#1e2d2b]">
                  Select Date
                </label>
                <Calendar
                  selectedIso={selectedDate}
                  minIso={todayIso}
                  onSelect={(iso) => setSelectedDate(iso)}
                />
              </div>

              {/* Select Time — Compact 4-Column Pill Grid */}
              <div className="space-y-1.5">
                <label className="block text-[12.5px] font-semibold text-[#1e2d2b]">
                  Select Time
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {TIME_SLOTS.map((slot) => {
                    const active = slot === selectedTime;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`py-1.5 px-1 rounded-full text-[11px] font-medium border transition cursor-pointer ${
                          active
                            ? 'bg-[#0d6e6e] border-[#0d6e6e] text-white shadow-xs'
                            : 'bg-white border-[#134e4a]/15 text-[#1e2d2b] hover:border-[#0d6e6e]/40 hover:bg-[#f7f6f2]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Confirm (Payment Preview Summary) */}
          {step === 3 && (
            <div className="space-y-3.5">
              <div className="rounded-2xl bg-[#f7f6f2] border border-[#134e4a]/12 p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-[#134e4a]/10 pb-2.5">
                  <div className="flex items-center gap-2">
                    <LotusLogo className="w-6 h-4 shrink-0" />
                    <span className="text-[13.5px] font-semibold text-[#1e2d2b]">
                      {form.consultation_type}
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#dcebe3] text-[#0d6e6e] text-[12px] font-bold">
                    $50.00
                  </span>
                </div>

                <div className="space-y-2 text-[12.5px]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#526360] flex items-center gap-1.5">
                      <CalendarIcon className="w-3.5 h-3.5 text-[#0d6e6e]" />
                      Date
                    </span>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="font-semibold text-[#1e2d2b] hover:text-[#0d6e6e] cursor-pointer"
                    >
                      {formattedDate}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#526360] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#0d6e6e]" />
                      Time
                    </span>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="font-semibold text-[#1e2d2b] hover:text-[#0d6e6e] cursor-pointer"
                    >
                      {selectedTime} (15-min)
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#134e4a]/10">
                    <span className="text-[#526360]">Client</span>
                    <span className="font-medium text-[#1e2d2b] truncate max-w-[200px]">
                      {form.name}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#526360]">Email</span>
                    <span className="font-medium text-[#1e2d2b] truncate max-w-[200px]">
                      {form.email}
                    </span>
                  </div>

                  {form.phone && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#526360]">Phone</span>
                      <span className="font-medium text-[#1e2d2b]">{form.phone}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="rounded-2xl bg-[#eef5f3] border border-[#0d6e6e]/15 p-3 flex items-center gap-2.5 text-[12px] text-[#0f3f3c]">
                <CreditCard className="w-4 h-4 text-[#0d6e6e] shrink-0" />
                <span>
                  Next step: Complete your <strong>$50.00</strong> consultation booking payment.
                </span>
              </div>
            </div>
          )}

        </form>
      </div>

      {/* Bottom Action Footer (Back on left, Next on right, matching pill size) */}
      <div className="mt-auto sticky bottom-0 z-20 bg-white/95 backdrop-blur-md border-t border-[#134e4a]/10 px-5 py-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleBack}
          className="w-[132px] flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full border border-[#134e4a]/18 bg-white text-[#1e2d2b] text-[13.5px] font-semibold shadow-[0_1px_4px_rgba(15,63,60,0.06)] hover:bg-[#f7f6f2] active:scale-[0.98] transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="w-[132px] flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-[#0d6e6e] text-white text-[13.5px] font-semibold shadow-sm hover:bg-[#0f3f3c] active:scale-[0.99] transition cursor-pointer"
        >
          <span className="truncate">{step === 3 ? 'Pay $50' : 'Next'}</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </div>
    </section>
  );
}
