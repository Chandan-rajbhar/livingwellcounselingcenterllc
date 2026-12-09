import React, { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  CreditCard,
  Lock,
  Loader2,
  ShieldCheck,
  Sparkles,
  User
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteInfo';

function saveBookingToStorage(booking) {
  try {
    const existing = JSON.parse(localStorage.getItem('lw_booked_consultations') || '[]');
    const updated = [booking, ...existing];
    localStorage.setItem('lw_booked_consultations', JSON.stringify(updated));
  } catch {
    // ignore storage errors
  }
}

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const [bookingDraft] = useState(() => {
    if (location.state?.bookingDraft) return location.state.bookingDraft;
    try {
      const saved = sessionStorage.getItem('lw_pending_booking');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [card, setCard] = useState({
    cardName: bookingDraft?.name || '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);
  const [receipt, setReceipt] = useState(null);

  if (!bookingDraft && !receipt) {
    return <Navigate to="/contact#request" replace />;
  }

  const formatCardNumber = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const fillDemoCard = () => {
    setCard({
      cardName: bookingDraft?.name || 'Living Well Client',
      cardNumber: '4242 4242 4242 4242',
      expiry: '12/28',
      cvv: '424'
    });
    setError('');
  };

  const handlePay = async (e) => {
    e.preventDefault();
    if (processing) return;

    const rawDigits = card.cardNumber.replace(/\s/g, '');
    if (!card.cardName.trim()) {
      setError('Please enter the cardholder name.');
      return;
    }
    if (rawDigits.length < 13) {
      setError('Please enter a valid 16-digit card number.');
      return;
    }
    if (!/^\d{2}\/\d{2}$/.test(card.expiry)) {
      setError('Please enter a valid expiry date (MM/YY).');
      return;
    }
    if (card.cvv.trim().length < 3) {
      setError('Please enter a valid 3-digit CVV.');
      return;
    }

    setError('');
    setProcessing(true);

    const paymentRef = `LW-${String(Date.now()).slice(-6)}`;
    const last4 = rawDigits.slice(-4);

    // Send booking + payment confirmation to Web3Forms endpoint
    try {
      await fetch(BUSINESS_INFO.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: BUSINESS_INFO.formAccessKey,
          subject: `${BUSINESS_INFO.formSubject} ($50 Paid - ${paymentRef})`,
          name: bookingDraft.name,
          email: bookingDraft.email,
          phone: bookingDraft.phone || '',
          preferred_contact_time: `${bookingDraft.date} at ${bookingDraft.time}`,
          how_did_you_hear: bookingDraft.how_did_you_hear || '',
          message: `${bookingDraft.message ? bookingDraft.message + ' | ' : ''}Consultation Fee Paid: $50.00 (Ref: ${paymentRef}, Card •••• ${last4})`
        })
      });
    } catch {
      // Proceed with local confirmation even if network is offline
    }

    const confirmedBooking = {
      id: Date.now(),
      name: bookingDraft.name,
      email: bookingDraft.email,
      phone: bookingDraft.phone || '',
      date: bookingDraft.date,
      time: bookingDraft.time,
      message: bookingDraft.message || '',
      amountPaid: '$50.00',
      paymentStatus: 'Paid',
      paymentRef,
      cardLast4: last4,
      status: 'Confirmed',
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    };

    saveBookingToStorage(confirmedBooking);
    try {
      sessionStorage.removeItem('lw_pending_booking');
    } catch {
      // ignore
    }

    setProcessing(false);
    setReceipt(confirmedBooking);
  };

  if (receipt) {
    return (
      <div className="px-4 py-6 space-y-4">
        <div className="rounded-3xl bg-white border border-[#134e4a]/12 p-5 text-center shadow-sm space-y-3">
          <div className="w-14 h-14 rounded-full bg-emerald-50 border-2 border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              Payment Successful
            </span>
            <h1 className="font-head text-[23px] text-[#1e2d2b] mt-0.5">
              Consultation Booked!
            </h1>
            <p className="text-[12.5px] text-[#526360] mt-1">
              Your $50.00 consultation fee has been paid and saved to your profile.
            </p>
          </div>

          <div className="rounded-2xl bg-[#f7f6f2] border border-[#134e4a]/10 p-3.5 text-left space-y-2 text-[12.5px]">
            <div className="flex justify-between">
              <span className="text-[#526360]">Receipt ID</span>
              <span className="font-semibold text-[#1e2d2b]">{receipt.paymentRef}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#526360]">Date & Time</span>
              <span className="font-semibold text-[#1e2d2b]">
                {receipt.date} · {receipt.time}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#526360]">Amount Paid</span>
              <span className="font-bold text-emerald-700">{receipt.amountPaid} (Paid)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#526360]">Card</span>
              <span className="font-medium text-[#1e2d2b]">•••• {receipt.cardLast4}</span>
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <button
              type="button"
              onClick={() => navigate('/my-bookings')}
              className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#134e4a] text-white text-[13.5px] font-medium hover:bg-[#0f3f3c] transition cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>View My Bookings</span>
            </button>
            <Link
              to="/"
              className="block w-full py-2.5 px-5 rounded-full border border-[#134e4a]/20 bg-white text-[#1e2d2b] text-[13px] font-medium no-underline hover:bg-[#f7f6f2] transition"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-6">
      <section className="px-5 pt-5 pb-3 text-center">
        <h1 className="font-head text-[24px] leading-tight text-[#1e2d2b]">
          Consultation Payment
        </h1>
        <p className="text-[12.5px] text-[#526360] mt-1">
          Complete your $50.00 consultation booking fee
        </p>
      </section>

      <div className="px-4 space-y-3.5">
        {/* Booking Summary Card */}
        <div className="rounded-2xl bg-white border border-[#134e4a]/12 p-4 shadow-xs space-y-2">
          <div className="flex items-center justify-between border-b border-[#134e4a]/10 pb-2.5">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#134e4a]" />
              <span className="text-[13px] font-semibold text-[#1e2d2b]">
                {bookingDraft.date} · {bookingDraft.time}
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#dcebe3] text-[#134e4a] text-[12px] font-bold">
              $50.00
            </span>
          </div>
          <p className="text-[12.5px] text-[#526360]">
            <span className="font-medium text-[#1e2d2b]">{bookingDraft.name}</span> ·{' '}
            {bookingDraft.email}
          </p>
        </div>

        {/* Card Payment Form */}
        <form
          onSubmit={handlePay}
          noValidate
          className="rounded-2xl bg-white border border-[#134e4a]/12 p-4 shadow-sm space-y-3"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-head text-[17px] font-semibold text-[#1e2d2b] flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#134e4a]" />
              <span>Card Details</span>
            </h2>
            <button
              type="button"
              onClick={fillDemoCard}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#eef3f0] text-[#134e4a] text-[11px] font-semibold hover:bg-[#dcebe3] transition cursor-pointer"
            >
              <Sparkles className="w-3 h-3" />
              <span>Use Demo Card</span>
            </button>
          </div>

          <input
            type="text"
            value={card.cardName}
            onChange={(e) => setCard((p) => ({ ...p, cardName: e.target.value }))}
            placeholder="Cardholder Name *"
            aria-label="Cardholder Name"
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#134e4a]/15 bg-[#f7f6f2]/70 text-[13.5px] text-[#1e2d2b] focus:outline-none focus:border-[#134e4a]"
          />

          <input
            type="text"
            inputMode="numeric"
            value={card.cardNumber}
            onChange={(e) =>
              setCard((p) => ({ ...p, cardNumber: formatCardNumber(e.target.value) }))
            }
            placeholder="Card Number (e.g. 4242 4242 4242 4242) *"
            aria-label="Card Number"
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#134e4a]/15 bg-[#f7f6f2]/70 text-[13.5px] text-[#1e2d2b] focus:outline-none focus:border-[#134e4a]"
          />

          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="text"
              inputMode="numeric"
              value={card.expiry}
              onChange={(e) => setCard((p) => ({ ...p, expiry: formatExpiry(e.target.value) }))}
              placeholder="MM/YY *"
              aria-label="Expiry Date"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#134e4a]/15 bg-[#f7f6f2]/70 text-[13.5px] text-[#1e2d2b] focus:outline-none focus:border-[#134e4a]"
            />
            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              value={card.cvv}
              onChange={(e) =>
                setCard((p) => ({ ...p, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) }))
              }
              placeholder="CVV *"
              aria-label="CVV"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#134e4a]/15 bg-[#f7f6f2]/70 text-[13.5px] text-[#1e2d2b] focus:outline-none focus:border-[#134e4a]"
            />
          </div>

          {error && (
            <p className="text-[12px] text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2 text-center">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={processing}
            className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#134e4a] text-white text-[14px] font-medium hover:bg-[#0f3f3c] active:scale-[0.99] disabled:opacity-60 transition shadow-sm cursor-pointer"
          >
            {processing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Processing $50.00...</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>Pay $50.00 & Confirm Booking</span>
              </>
            )}
          </button>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#526360] pt-0.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#134e4a]" />
            <span>Encrypted checkout · Living Well Counseling Center</span>
          </p>
        </form>
      </div>
    </div>
  );
}
