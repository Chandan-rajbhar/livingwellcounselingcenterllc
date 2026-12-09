import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  Mail,
  Phone,
  Plus,
  User,
  X
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteInfo';

async function renderHeaderLogoPng() {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
  const canvas = document.createElement('canvas');
  canvas.width = 480;
  canvas.height = 120;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#134e4a';
  ctx.font = '72px "Pinyon Script", cursive';
  ctx.textBaseline = 'middle';
  ctx.fillText('Living Well', 10, 62);
  return canvas.toDataURL('image/png');
}

async function downloadBookingPdf(booking) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();

  // Header band
  doc.setFillColor(247, 246, 242);
  doc.rect(0, 0, pageW, 110, 'F');

  try {
    const logoPng = await renderHeaderLogoPng();
    doc.addImage(logoPng, 'PNG', 40, 22, 160, 40);
  } catch {
    doc.setFont('times', 'italic');
    doc.setFontSize(26);
    doc.setTextColor(19, 78, 74);
    doc.text('Living Well', 44, 52);
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(82, 99, 96);
  doc.text('Living Well Counseling Center, LLC', 44, 76);
  doc.text(BUSINESS_INFO.address.full, 44, 91);

  // Receipt title on right
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(19, 78, 74);
  doc.text('CONSULTATION RECEIPT', pageW - 44, 48, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(82, 99, 96);
  doc.text(`Receipt ID: ${booking.paymentRef || `LW-${booking.id}`}`, pageW - 44, 68, {
    align: 'right'
  });
  doc.text(`Date Issued: ${booking.createdAt || booking.date}`, pageW - 44, 84, {
    align: 'right'
  });

  // Divider
  doc.setDrawColor(210, 220, 216);
  doc.line(44, 126, pageW - 44, 126);

  // Booking Details Table
  let y = 158;
  const rows = [
    ['Client Name', booking.name || '—'],
    ['Email Address', booking.email || '—'],
    ['Phone', booking.phone || 'Not provided'],
    ['Consultation Date', booking.date || '—'],
    ['Time Slot', `${booking.time || '—'} (15-min Consultation)`],
    ['Booking Status', booking.status || 'Confirmed'],
    [
      'Payment Status',
      booking.paymentStatus === 'Paid'
        ? `Paid (${booking.amountPaid || '$50.00'})`
        : 'Pending'
    ]
  ];

  if (booking.message) {
    rows.push(['Notes', booking.message]);
  }

  rows.forEach(([label, value], idx) => {
    if (idx % 2 === 0) {
      doc.setFillColor(247, 246, 242);
      doc.roundedRect(44, y - 16, pageW - 88, 28, 4, 4, 'F');
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(82, 99, 96);
    doc.text(label, 56, y + 2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.setTextColor(30, 45, 43);
    const wrapped = doc.splitTextToSize(String(value), pageW - 250);
    doc.text(wrapped, 200, y + 2);
    y += Math.max(32, wrapped.length * 16 + 14);
  });

  // Footer
  doc.setDrawColor(210, 220, 216);
  doc.line(44, y + 16, pageW - 44, y + 16);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(82, 99, 96);
  doc.text(
    `Questions? Call ${BUSINESS_INFO.phone} or email ${BUSINESS_INFO.email}`,
    44,
    y + 38
  );
  doc.text(BUSINESS_INFO.hours, 44, y + 54);

  const fileId = booking.paymentRef || booking.id;
  doc.save(`LivingWell-Consultation-${fileId}.pdf`);
}

export default function MyBookings() {
  const [bookings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('lw_booked_consultations') || '[]');
    } catch {
      return [];
    }
  });
  const [selectedBooking, setSelectedBooking] = useState(null);

  return (
    <div className="pb-8">
      <section className="px-5 pt-5 pb-3 flex items-center justify-between gap-2">
        <div>
          <h1 className="font-head text-[22px] leading-tight text-[#1e2d2b]">My Bookings</h1>
          <p className="text-[12px] text-[#526360] mt-0.5">
            {bookings.length > 0
              ? `${bookings.length} booked consultation${bookings.length === 1 ? '' : 's'}`
              : 'Your booked consultations'}
          </p>
        </div>

        <Link
          to="/contact#request"
          className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#134e4a] text-white text-[12px] font-semibold no-underline hover:bg-[#0f3f3c] transition shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Book New</span>
        </Link>
      </section>

      <section className="px-4 pt-1 space-y-2.5">
        {bookings.length === 0 ? (
          <div className="rounded-3xl bg-white border border-[#134e4a]/12 p-6 text-center space-y-3 shadow-xs">
            <div className="w-12 h-12 rounded-full bg-[#eef3f0] text-[#134e4a] flex items-center justify-center mx-auto">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-head text-[17px] text-[#1e2d2b]">No Bookings Yet</h2>
              <p className="text-[12.5px] text-[#526360] mt-1">
                Book a 15-minute consultation to see your appointment details here.
              </p>
            </div>
            <Link
              to="/contact#request"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#134e4a] text-white text-[13px] font-medium no-underline hover:bg-[#0f3f3c] transition"
            >
              Book a Consultation
            </Link>
          </div>
        ) : (
          bookings.map((b) => (
            <article
              key={b.id}
              className="rounded-2xl bg-white border border-[#134e4a]/12 p-3.5 shadow-xs space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-head text-[14.5px] font-semibold text-[#1e2d2b] leading-snug">
                    {b.date}
                  </p>
                  <p className="text-[12px] text-[#526360] mt-0.5">
                    {b.time} · {b.name}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#dcebe3] text-[#134e4a] text-[10px] font-semibold">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{b.status || 'Confirmed'}</span>
                  </span>
                  {b.paymentStatus === 'Paid' && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                      Paid · {b.amountPaid || '$50.00'}
                    </span>
                  )}
                </div>
              </div>

              {/* 2 Action Pills: Details & PDF */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#134e4a]/10">
                <button
                  type="button"
                  onClick={() => setSelectedBooking(b)}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-full border border-[#134e4a]/20 bg-white text-[#1e2d2b] text-[12.5px] font-semibold hover:bg-[#f7f6f2] active:scale-[0.98] transition cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-[#134e4a]" />
                  <span>Details</span>
                </button>
                <button
                  type="button"
                  onClick={() => downloadBookingPdf(b)}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-full bg-[#134e4a] text-white text-[12.5px] font-semibold hover:bg-[#0f3f3c] active:scale-[0.98] transition cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>PDF</span>
                </button>
              </div>
            </article>
          ))
        )}
      </section>

      {/* Booking Details Modal (contained inside phone wrapper) */}
      {selectedBooking && (
        <div
          className="fixed sm:absolute inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1e2d2b]/45 backdrop-blur-[2px] p-3"
          role="dialog"
          aria-modal="true"
          aria-label="Booking Details"
          onClick={() => setSelectedBooking(null)}
        >
          <div
            className="w-full max-w-[380px] rounded-3xl bg-white border border-[#134e4a]/15 shadow-2xl p-5 space-y-3.5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#134e4a]/10 pb-2.5">
              <div>
                <span className="font-script text-[22px] leading-none text-[#134e4a] block">
                  Living Well
                </span>
                <h2 className="font-head text-[17px] font-semibold text-[#1e2d2b] mt-0.5">
                  Booking Details
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#526360] hover:bg-[#eef3f0] transition cursor-pointer"
                aria-label="Close details"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-[13px] text-[#526360]">
              <div className="flex items-center gap-2 text-[#1e2d2b] font-semibold">
                <Calendar className="w-4 h-4 text-[#134e4a] shrink-0" />
                <span>{selectedBooking.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#134e4a] shrink-0" />
                <span>{selectedBooking.time} · 15-min Consultation</span>
              </div>
              <div className="flex items-center gap-2 text-[#1e2d2b]">
                <User className="w-4 h-4 text-[#134e4a] shrink-0" />
                <span>{selectedBooking.name}</span>
              </div>
              <div className="flex items-center gap-2 break-all">
                <Mail className="w-4 h-4 text-[#134e4a] shrink-0" />
                <span>{selectedBooking.email}</span>
              </div>
              {selectedBooking.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#134e4a] shrink-0" />
                  <span>{selectedBooking.phone}</span>
                </div>
              )}
              {selectedBooking.paymentRef && (
                <p className="text-[12px] font-medium text-[#134e4a] pt-1">
                  Receipt ID: {selectedBooking.paymentRef} ·{' '}
                  {selectedBooking.paymentStatus === 'Paid'
                    ? `Paid (${selectedBooking.amountPaid || '$50.00'})`
                    : selectedBooking.status}
                </p>
              )}
              {selectedBooking.message && (
                <div className="bg-[#f7f6f2] rounded-xl p-2.5 text-[12px] text-[#526360]">
                  {selectedBooking.message}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                className="py-2.5 px-4 rounded-full border border-[#134e4a]/20 bg-white text-[#1e2d2b] text-[13px] font-semibold hover:bg-[#f7f6f2] transition cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => downloadBookingPdf(selectedBooking)}
                className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-[#134e4a] text-white text-[13px] font-semibold hover:bg-[#0f3f3c] transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
