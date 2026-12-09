import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronDown,
  Clock,
  Loader2
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteInfo';
import Calendar from './ui/Calendar';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d().\-\s]{7,25}$/;

const TIME_SLOTS = [
  '9:00 AM',
  '10:30 AM',
  '12:00 PM',
  '2:00 PM',
  '3:30 PM',
  '5:00 PM',
  '6:00 PM'
];

function getUpcomingDays(count = 7) {
  const days = [];
  const base = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const dayOfWeek = d.getDay(); // 0 = Sun, 6 = Sat
    const isClosed = dayOfWeek === 0 || dayOfWeek === 6;
    const iso = d.toISOString().split('T')[0];
    const weekday = d.toLocaleDateString('en-US', { weekday: 'short' });
    const dayNum = d.getDate();
    const month = d.toLocaleDateString('en-US', { month: 'short' });
    const fullLabel = d.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
    days.push({ iso, weekday, dayNum, month, fullLabel, isClosed });
  }
  return days;
}

function saveBookingToStorage(booking) {
  try {
    const existing = JSON.parse(localStorage.getItem('lw_booked_consultations') || '[]');
    const updated = [booking, ...existing];
    localStorage.setItem('lw_booked_consultations', JSON.stringify(updated));
  } catch {
    // ignore storage errors
  }
}

export default function ConsultationForm({ id = 'request', title = 'Book a Consultation' }) {
  const upcomingDays = useMemo(() => getUpcomingDays(7), []);
  const firstOpenDay = upcomingDays.find((d) => !d.isClosed)?.iso || '';

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    how_did_you_hear: '',
    message: '',
    botcheck: ''
  });
  const [selectedDate, setSelectedDate] = useState(firstOpenDay);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [selectedTime, setSelectedTime] = useState('10:30 AM');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });
  const inFlightRef = useRef(false);

  const selectedDayObj = upcomingDays.find((d) => d.iso === selectedDate);
  const isSelectedDateClosed = useMemo(() => {
    if (!selectedDate) return false;
    const [y, m, day] = selectedDate.split('-').map(Number);
    const dt = new Date(y, m - 1, day);
    const dow = dt.getDay();
    return dow === 0 || dow === 6;
  }, [selectedDate]);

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
    if (!selectedDate) {
      return 'Please select a consultation date.';
    }
    if (isSelectedDateClosed) {
      return 'Our office is closed on Saturdays and Sundays. Please select a weekday (Mon–Fri).';
    }
    if (!selectedTime) {
      return 'Please select a preferred time slot.';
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

    const formattedDate =
      selectedDayObj?.fullLabel ||
      new Date(`${selectedDate}T12:00:00`).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });

    try {
      const payload = {
        access_key: BUSINESS_INFO.formAccessKey,
        subject: BUSINESS_INFO.formSubject,
        botcheck: form.botcheck,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        preferred_contact_time: `${formattedDate} at ${selectedTime}`,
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
        saveBookingToStorage({
          id: Date.now(),
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          date: formattedDate,
          time: selectedTime,
          message: form.message.trim(),
          status: 'Requested',
          createdAt: new Date().toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          })
        });

        setForm({
          name: '',
          email: '',
          phone: '',
          how_did_you_hear: '',
          message: '',
          botcheck: ''
        });
        setStatus({
          type: 'ok',
          text: `Booked for ${formattedDate} at ${selectedTime}. Our care coordinator will confirm shortly, and you can view it in your Profile.`
        });
      } else {
        setStatus({
          type: 'error',
          text: `Your request could not be sent. Please call ${BUSINESS_INFO.phone} or email us instead.`
        });
      }
    } catch {
      setStatus({
        type: 'error',
        text: `Your request could not be sent. Please call ${BUSINESS_INFO.phone} or email us instead.`
      });
    } finally {
      inFlightRef.current = false;
      setSubmitting(false);
    }
  };

  return (
    <section id={id} className="bg-white rounded-2xl border border-[#134e4a]/12 p-4 shadow-sm">
      <div className="mb-3.5">
        <h2 className="font-head text-[19px] font-semibold text-[#1e2d2b]">{title}</h2>
        <p className="text-[12.5px] text-[#526360] leading-snug mt-0.5">
          Fill in your details and choose a date & time for your 15-minute consultation.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-3">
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
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#134e4a]/15 bg-[#f7f6f2]/70 text-[13.5px] text-[#1e2d2b] placeholder:text-[#526360]/70 focus:outline-none focus:border-[#134e4a] focus:ring-2 focus:ring-[#134e4a]/15"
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
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#134e4a]/15 bg-[#f7f6f2]/70 text-[13.5px] text-[#1e2d2b] placeholder:text-[#526360]/70 focus:outline-none focus:border-[#134e4a] focus:ring-2 focus:ring-[#134e4a]/15"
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
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#134e4a]/15 bg-[#f7f6f2]/70 text-[13.5px] text-[#1e2d2b] placeholder:text-[#526360]/70 focus:outline-none focus:border-[#134e4a] focus:ring-2 focus:ring-[#134e4a]/15"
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
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#134e4a]/15 bg-[#f7f6f2]/70 text-[13.5px] text-[#1e2d2b] placeholder:text-[#526360]/70 focus:outline-none focus:border-[#134e4a] focus:ring-2 focus:ring-[#134e4a]/15"
        />

        <textarea
          id="cf-message"
          name="message"
          rows={2}
          maxLength={1000}
          value={form.message}
          onChange={handleChange}
          placeholder="Anything you'd like us to know (optional)"
          aria-label="Anything you'd like us to know (optional)"
          className="w-full px-3.5 py-2 rounded-xl border border-[#134e4a]/15 bg-[#f7f6f2]/70 text-[13.5px] text-[#1e2d2b] placeholder:text-[#526360]/70 focus:outline-none focus:border-[#134e4a] focus:ring-2 focus:ring-[#134e4a]/15 resize-y"
        />

        {/* Date Selection */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between gap-2">
            <label className="text-[12.5px] font-semibold text-[#1e2d2b] flex items-center gap-1.5">
              <CalendarIcon className="w-3.5 h-3.5 text-[#134e4a]" />
              <span>Select Date *</span>
            </label>
            <button
              type="button"
              onClick={() => setCalendarOpen((prev) => !prev)}
              aria-expanded={calendarOpen}
              className="inline-flex items-center gap-1.5 text-[12px] text-[#134e4a] font-medium border border-[#134e4a]/20 rounded-xl px-2.5 py-1.5 bg-[#f7f6f2] hover:bg-[#eef3f0] transition cursor-pointer"
            >
              <CalendarIcon className="w-3.5 h-3.5" />
              <span>
                {selectedDate
                  ? new Date(`${selectedDate}T12:00:00`).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })
                  : 'Pick a date'}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  calendarOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {calendarOpen && (
            <Calendar
              selectedIso={selectedDate}
              minIso={upcomingDays[0].iso}
              onSelect={(iso) => {
                setSelectedDate(iso);
                setCalendarOpen(false);
              }}
            />
          )}

          <div className="grid grid-cols-7 gap-1">
            {upcomingDays.map((d) => {
              const active = d.iso === selectedDate;
              return (
                <button
                  key={d.iso}
                  type="button"
                  disabled={d.isClosed}
                  onClick={() => setSelectedDate(d.iso)}
                  className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl border text-center transition ${
                    d.isClosed
                      ? 'bg-red-50/70 border-red-100 text-red-400 cursor-not-allowed'
                      : active
                      ? 'bg-[#134e4a] border-[#134e4a] text-white shadow-xs'
                      : 'bg-[#f7f6f2] border-[#134e4a]/15 text-[#1e2d2b] hover:border-[#134e4a]/40'
                  }`}
                >
                  <span className="text-[9.5px] font-medium uppercase">{d.weekday}</span>
                  <span className="text-[13px] font-bold leading-tight mt-0.5">{d.dayNum}</span>
                  <span className="text-[9px] leading-none mt-0.5">
                    {d.isClosed ? 'Off' : d.month}
                  </span>
                </button>
              );
            })}
          </div>

          {isSelectedDateClosed && (
            <p className="text-[11.5px] text-red-700 bg-red-50 border border-red-200 rounded-lg px-2.5 py-1.5">
              We are closed on Saturdays and Sundays. Please choose a weekday (Mon–Fri).
            </p>
          )}
        </div>

        {/* Time Slot Selection */}
        <div className="space-y-1.5">
          <label className="text-[12.5px] font-semibold text-[#1e2d2b] flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#134e4a]" />
            <span>Select Time Slot *</span>
          </label>
          <div className="flex flex-wrap gap-1.5">
            {TIME_SLOTS.map((slot) => {
              const active = slot === selectedTime;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedTime(slot)}
                  className={`px-3 py-1.5 rounded-full text-[12px] font-medium border transition ${
                    active
                      ? 'bg-[#134e4a] border-[#134e4a] text-white shadow-xs'
                      : 'bg-[#f7f6f2] border-[#134e4a]/15 text-[#1e2d2b] hover:border-[#134e4a]/40'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          aria-busy={submitting}
          className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#134e4a] text-white text-[14px] font-medium hover:bg-[#0f3f3c] active:scale-[0.99] disabled:opacity-60 transition shadow-sm"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>{submitting ? 'Booking Consultation...' : 'Book a Consultation'}</span>
        </button>

        {status.text && (
          <div
            role="status"
            aria-live="polite"
            className={`flex items-start gap-2 rounded-xl p-3 text-[12.5px] ${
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
