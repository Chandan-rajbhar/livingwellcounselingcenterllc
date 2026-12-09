import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Pencil, Phone, ShieldCheck, User } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteInfo';

function getInitials(name) {
  const parts = (name || 'LW').trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return (parts[0] || 'LW').slice(0, 2).toUpperCase();
}

export default function PersonalDetails() {
  const [details] = useState(() => {
    try {
      return {
        name: sessionStorage.getItem('lw_user_name') || 'Living Well Client',
        email: sessionStorage.getItem('lw_user_email') || BUSINESS_INFO.email,
        phone: sessionStorage.getItem('lw_user_phone') || '',
        address: sessionStorage.getItem('lw_user_address') || '',
        avatarUrl: sessionStorage.getItem('lw_user_avatar') || ''
      };
    } catch {
      return {
        name: 'Living Well Client',
        email: BUSINESS_INFO.email,
        phone: '',
        address: '',
        avatarUrl: ''
      };
    }
  });

  const infoRows = [
    { label: 'Full Name', value: details.name, icon: User, empty: false },
    { label: 'Email Address', value: details.email, icon: Mail, empty: false },
    {
      label: 'Mobile Number',
      value: details.phone || 'Not added yet',
      icon: Phone,
      empty: !details.phone
    },
    {
      label: 'Address',
      value: details.address || 'Not added yet',
      icon: MapPin,
      empty: !details.address
    }
  ];

  return (
    <div className="p-4 space-y-4 pb-10">
      {/* Compact Mobile Identity Card */}
      <div className="rounded-3xl bg-white border border-[#134e4a]/12 p-4 shadow-xs flex items-center gap-3.5">
        {details.avatarUrl ? (
          <img
            src={details.avatarUrl}
            alt={details.name}
            className="w-14 h-14 rounded-full object-cover object-top ring-2 ring-[#dcebe3] shrink-0"
          />
        ) : (
          <div className="w-14 h-14 rounded-full bg-[#134e4a] ring-2 ring-[#dcebe3] flex items-center justify-center text-white font-bold text-lg shrink-0">
            {getInitials(details.name)}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <h1 className="font-head text-[18px] font-bold text-[#1e2d2b] leading-snug truncate">
            {details.name}
          </h1>
          <p className="text-[12px] text-[#526360] truncate">{details.email}</p>
          <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full bg-[#eef3f0] text-[#134e4a] text-[10px] font-semibold">
            <ShieldCheck className="w-3 h-3" />
            <span>Client Profile</span>
          </span>
        </div>
      </div>

      {/* Contact & Address Details */}
      <div className="space-y-2">
        <span className="px-1.5 text-[11px] font-bold uppercase tracking-wider text-[#526360] block">
          PERSONAL INFORMATION
        </span>

        <div className="rounded-3xl bg-white border border-[#134e4a]/12 divide-y divide-[#134e4a]/10 overflow-hidden shadow-xs">
          {infoRows.map(({ label, value, icon: Icon, empty }) => (
            <div key={label} className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <span className="w-9 h-9 rounded-full bg-[#eef3f0] text-[#134e4a] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#526360] block">
                    {label}
                  </span>
                  <p
                    className={`text-[13.5px] mt-0.5 break-words ${
                      empty ? 'text-[#526360]/70 italic' : 'font-semibold text-[#1e2d2b]'
                    }`}
                  >
                    {value}
                  </p>
                </div>
              </div>

              {empty && (
                <Link
                  to="/edit-profile"
                  className="text-[11.5px] font-semibold text-[#134e4a] bg-[#eef3f0] px-2.5 py-1 rounded-full no-underline hover:bg-[#dcebe3] transition shrink-0"
                >
                  + Add
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Full-Width Thumb-Friendly Edit Button */}
      <Link
        to="/edit-profile"
        className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#134e4a] text-white text-[13.5px] font-semibold no-underline hover:bg-[#0f3f3c] active:scale-[0.99] transition shadow-sm"
      >
        <Pencil className="w-4 h-4" />
        <span>Edit Personal Details</span>
      </Link>
    </div>
  );
}
