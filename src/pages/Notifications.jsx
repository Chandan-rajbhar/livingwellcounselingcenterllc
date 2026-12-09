import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCheck, ChevronRight, Sparkles, Video } from 'lucide-react';

const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    title: '15-Minute Consultation Available',
    body: 'Care coordinator responds within one business day.',
    time: 'Today',
    unread: true,
    to: '/contact#request',
    icon: Calendar
  },
  {
    id: 2,
    title: 'In-Person & Virtual NJ Sessions',
    body: 'Tinton Falls office or HIPAA-compliant online therapy.',
    time: 'New',
    unread: true,
    to: '/services/virtual-therapy',
    icon: Video
  },
  {
    id: 3,
    title: 'Explore Mind-Body Specialties',
    body: 'Brainspotting, EMDR, Somatic work, DBT & CBT.',
    time: 'Resource',
    unread: false,
    to: '/specialties',
    icon: Sparkles
  }
];

export default function Notifications() {
  const [items, setItems] = useState(INITIAL_NOTIFICATIONS);
  const unreadCount = items.filter((i) => i.unread).length;

  const markAllRead = () => {
    setItems((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  return (
    <div className="pb-6">
      <section className="px-4 py-3 flex items-center justify-between border-b border-[#134e4a]/10 bg-white">
        <p className="text-[12.5px] font-medium text-[#526360]">
          {unreadCount > 0 ? `${unreadCount} unread updates` : 'All caught up'}
        </p>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllRead}
            className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#134e4a] px-2.5 py-1 rounded-full bg-[#eef3f0] hover:bg-[#dcebe3] transition"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            <span>Mark all read</span>
          </button>
        )}
      </section>

      <section className="px-3.5 py-3 space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              to={item.to}
              onClick={() =>
                setItems((prev) =>
                  prev.map((n) => (n.id === item.id ? { ...n, unread: false } : n))
                )
              }
              className={`flex items-center gap-3 p-3 rounded-xl border shadow-xs no-underline active:scale-[0.99] transition ${
                item.unread
                  ? 'bg-white border-[#134e4a]/20'
                  : 'bg-white/75 border-[#134e4a]/10'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                  item.unread ? 'bg-[#134e4a] text-white' : 'bg-[#eef3f0] text-[#134e4a]'
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    {item.unread && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d32027] shrink-0" />
                    )}
                    <h2 className="font-head text-[14px] font-semibold text-[#1e2d2b] truncate">
                      {item.title}
                    </h2>
                  </div>
                  <span className="text-[10.5px] font-medium text-[#526360] shrink-0">
                    {item.time}
                  </span>
                </div>
                <p className="text-[12px] text-[#526360] mt-0.5 leading-snug line-clamp-1">
                  {item.body}
                </p>
              </div>

              <ChevronRight className="w-3.5 h-3.5 text-[#134e4a]/70 shrink-0" />
            </Link>
          );
        })}
      </section>
    </div>
  );
}
