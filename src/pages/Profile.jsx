import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bell,
  Calendar,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Compass,
  HelpCircle,
  LogOut,
  Pencil,
  User,
  Users
} from 'lucide-react';
import { BUSINESS_INFO, NAV_GROUPS, THERAPISTS_SUMMARY } from '../data/siteInfo';

function getInitials(name) {
  const parts = (name || 'LW').trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return (parts[0] || 'LW').slice(0, 2).toUpperCase();
}

export default function Profile({ onLogout }) {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [userName, setUserName] = useState(() => {
    try {
      return sessionStorage.getItem('lw_user_name') || 'Living Well Client';
    } catch {
      return 'Living Well Client';
    }
  });
  const [userEmail, setUserEmail] = useState(() => {
    try {
      return sessionStorage.getItem('lw_user_email') || BUSINESS_INFO.email;
    } catch {
      return BUSINESS_INFO.email;
    }
  });
  const [avatarUrl, setAvatarUrl] = useState(() => {
    try {
      return sessionStorage.getItem('lw_user_avatar') || '';
    } catch {
      return '';
    }
  });
  const [bookings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('lw_booked_consultations') || '[]');
    } catch {
      return [];
    }
  });

  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(userName);
  const [draftEmail, setDraftEmail] = useState(userEmail);
  const [savedMsg, setSavedMsg] = useState('');
  const [showBookings, setShowBookings] = useState(bookings.length > 0);
  const [showDirectory, setShowDirectory] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState('Who We Are');

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      setAvatarUrl(result);
      try {
        sessionStorage.setItem('lw_user_avatar', result);
      } catch {
        // ignore storage quota errors
      }
      setSavedMsg('Profile picture updated.');
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const nextName = draftName.trim() || 'Living Well Client';
    const nextEmail = draftEmail.trim() || BUSINESS_INFO.email;
    setUserName(nextName);
    setUserEmail(nextEmail);
    try {
      sessionStorage.setItem('lw_user_name', nextName);
      sessionStorage.setItem('lw_user_email', nextEmail);
    } catch {
      // ignore
    }
    setEditing(false);
    setSavedMsg('Personal details saved.');
  };

  return (
    <div className="p-4 space-y-4 pb-10">
      {savedMsg && (
        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs flex items-center gap-2 shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{savedMsg}</span>
        </div>
      )}

      {/* Top Profile Card */}
      <div className="rounded-3xl bg-white border border-[#134e4a]/12 overflow-hidden shadow-xs">
        <div className="px-5 pt-6 pb-5 flex flex-col items-center text-center">
          <div className="relative">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={userName}
                className="w-20 h-20 rounded-full object-cover object-top ring-4 ring-[#dcebe3] border border-[#134e4a]/15 shadow-xs"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-[#134e4a] ring-4 ring-[#dcebe3] flex items-center justify-center text-white font-bold text-2xl shadow-xs">
                {getInitials(userName)}
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-white border border-[#134e4a]/20 shadow-sm flex items-center justify-center text-[#134e4a] hover:bg-[#f7f6f2] transition cursor-pointer"
              title="Upload Profile Picture"
              aria-label="Upload Profile Picture"
            >
              <Camera className="w-3.5 h-3.5" />
            </button>
          </div>

          <h1 className="font-head text-[19px] font-bold text-[#1e2d2b] tracking-tight mt-3">
            {userName}
          </h1>
          <span className="text-xs text-[#526360] mt-0.5 break-all">{userEmail}</span>

          <button
            type="button"
            onClick={() => {
              setDraftName(userName);
              setDraftEmail(userEmail);
              setEditing((prev) => !prev);
              setSavedMsg('');
            }}
            className="mt-3.5 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-[#134e4a]/20 hover:bg-[#f7f6f2] active:scale-95 text-[#1e2d2b] text-xs font-semibold shadow-2xs transition-all cursor-pointer"
          >
            <Pencil className="w-3 h-3 text-[#134e4a]" />
            <span>{editing ? 'Cancel' : 'Edit Profile'}</span>
          </button>
        </div>

        {/* Inline Edit Form */}
        {editing && (
          <form
            onSubmit={handleSaveProfile}
            className="px-4 pb-4 pt-3 border-t border-[#134e4a]/10 bg-[#f7f6f2]/60 space-y-2.5"
          >
            <input
              type="text"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              placeholder="Full Name"
              className="w-full px-3.5 py-2 rounded-xl border border-[#134e4a]/20 bg-white text-xs text-[#1e2d2b] focus:outline-none focus:border-[#134e4a]"
            />
            <input
              type="email"
              value={draftEmail}
              onChange={(e) => setDraftEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full px-3.5 py-2 rounded-xl border border-[#134e4a]/20 bg-white text-xs text-[#1e2d2b] focus:outline-none focus:border-[#134e4a]"
            />
            <button
              type="submit"
              className="w-full py-2 rounded-full bg-[#134e4a] text-white text-xs font-semibold hover:bg-[#0f3f3c] transition"
            >
              Save Changes
            </button>
          </form>
        )}
      </div>

      {/* ACCOUNT Menu Card */}
      <div className="space-y-2">
        <span className="px-1.5 text-[11px] font-bold uppercase tracking-wider text-[#526360] block">
          ACCOUNT
        </span>

        <div className="rounded-3xl bg-white border border-[#134e4a]/12 divide-y divide-[#134e4a]/10 overflow-hidden shadow-xs">
          <button
            type="button"
            onClick={() => setShowBookings((prev) => !prev)}
            className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-[#f7f6f2] active:bg-[#eef3f0] transition-colors text-left cursor-pointer"
            aria-expanded={showBookings}
          >
            <span className="flex items-center gap-3.5 min-w-0">
              <span className="w-10 h-10 rounded-full bg-[#134e4a] text-[#dcebe3] flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4" />
              </span>
              <span className="min-w-0">
                <span className="text-[13px] font-bold text-[#1e2d2b] block">
                  My Booked Consultations
                </span>
                <span className="text-[11px] text-[#526360] block truncate">
                  {bookings.length > 0
                    ? `${bookings.length} booked consultation${bookings.length === 1 ? '' : 's'}`
                    : 'No consultations booked yet'}
                </span>
              </span>
            </span>
            <ChevronDown
              className={`w-4 h-4 text-[#526360] shrink-0 transition-transform ${
                showBookings ? 'rotate-180' : ''
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => {
              setDraftName(userName);
              setDraftEmail(userEmail);
              setEditing(true);
            }}
            className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-[#f7f6f2] active:bg-[#eef3f0] transition-colors text-left cursor-pointer"
          >
            <span className="flex items-center gap-3.5 min-w-0">
              <span className="w-10 h-10 rounded-full bg-[#134e4a] text-[#dcebe3] flex items-center justify-center shrink-0">
                <User className="w-4 h-4" />
              </span>
              <span className="min-w-0">
                <span className="text-[13px] font-bold text-[#1e2d2b] block">
                  Personal Details
                </span>
                <span className="text-[11px] text-[#526360] block truncate">
                  Name, email & account info
                </span>
              </span>
            </span>
            <ChevronRight className="w-4 h-4 text-[#526360] shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => navigate('/team')}
            className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-[#f7f6f2] active:bg-[#eef3f0] transition-colors text-left cursor-pointer"
          >
            <span className="flex items-center gap-3.5 min-w-0">
              <span className="w-10 h-10 rounded-full bg-[#134e4a] text-[#dcebe3] flex items-center justify-center shrink-0">
                <Users className="w-4 h-4" />
              </span>
              <span className="min-w-0">
                <span className="text-[13px] font-bold text-[#1e2d2b] block">
                  Our Therapy Team
                </span>
                <span className="text-[11px] text-[#526360] block truncate">
                  {THERAPISTS_SUMMARY.length} licensed therapists in NJ
                </span>
              </span>
            </span>
            <ChevronRight className="w-4 h-4 text-[#526360] shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => navigate('/contact#request')}
            className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-[#f7f6f2] active:bg-[#eef3f0] transition-colors text-left cursor-pointer"
          >
            <span className="flex items-center gap-3.5 min-w-0">
              <span className="w-10 h-10 rounded-full bg-[#134e4a] text-[#dcebe3] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </span>
              <span className="min-w-0">
                <span className="text-[13px] font-bold text-[#1e2d2b] block">
                  Book a Consultation
                </span>
                <span className="text-[11px] text-[#526360] block truncate">
                  Select weekday date & time slot
                </span>
              </span>
            </span>
            <ChevronRight className="w-4 h-4 text-[#526360] shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => navigate('/notifications')}
            className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-[#f7f6f2] active:bg-[#eef3f0] transition-colors text-left cursor-pointer"
          >
            <span className="flex items-center gap-3.5 min-w-0">
              <span className="w-10 h-10 rounded-full bg-[#134e4a] text-[#dcebe3] flex items-center justify-center shrink-0">
                <Bell className="w-4 h-4" />
              </span>
              <span className="min-w-0">
                <span className="text-[13px] font-bold text-[#1e2d2b] block">
                  Notifications
                </span>
                <span className="text-[11px] text-[#526360] block truncate">
                  Consultation & session updates
                </span>
              </span>
            </span>
            <ChevronRight className="w-4 h-4 text-[#526360] shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => setShowDirectory((prev) => !prev)}
            className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-[#f7f6f2] active:bg-[#eef3f0] transition-colors text-left cursor-pointer"
            aria-expanded={showDirectory}
          >
            <span className="flex items-center gap-3.5 min-w-0">
              <span className="w-10 h-10 rounded-full bg-[#134e4a] text-[#dcebe3] flex items-center justify-center shrink-0">
                <Compass className="w-4 h-4" />
              </span>
              <span className="min-w-0">
                <span className="text-[13px] font-bold text-[#1e2d2b] block">
                  Explore All Pages
                </span>
                <span className="text-[11px] text-[#526360] block truncate">
                  Conditions, specialties, services & legal
                </span>
              </span>
            </span>
            <ChevronDown
              className={`w-4 h-4 text-[#526360] shrink-0 transition-transform ${
                showDirectory ? 'rotate-180' : ''
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-[#f7f6f2] active:bg-[#eef3f0] transition-colors text-left cursor-pointer"
          >
            <span className="flex items-center gap-3.5 min-w-0">
              <span className="w-10 h-10 rounded-full bg-[#134e4a] text-[#dcebe3] flex items-center justify-center shrink-0">
                <HelpCircle className="w-4 h-4" />
              </span>
              <span className="min-w-0">
                <span className="text-[13px] font-bold text-[#1e2d2b] block">
                  Help & Support
                </span>
                <span className="text-[11px] text-[#526360] block truncate">
                  {BUSINESS_INFO.phone} · {BUSINESS_INFO.hoursShort}
                </span>
              </span>
            </span>
            <ChevronRight className="w-4 h-4 text-[#526360] shrink-0" />
          </button>
        </div>
      </div>

      {/* My Booked Consultations List */}
      {showBookings && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between px-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#134e4a]">
              MY BOOKED CONSULTATIONS
            </span>
            <Link
              to="/contact#request"
              className="text-[11.5px] font-semibold text-[#134e4a] no-underline hover:underline"
            >
              + Book New
            </Link>
          </div>

          {bookings.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#134e4a]/12 p-4 text-center space-y-2 shadow-xs">
              <p className="text-xs text-[#526360]">
                You haven’t booked a consultation yet.
              </p>
              <Link
                to="/contact#request"
                className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#134e4a] text-white text-xs font-semibold no-underline hover:bg-[#0f3f3c] transition"
              >
                Book a Consultation
              </Link>
            </div>
          ) : (
            <div className="space-y-2">
              {bookings.map((b) => (
                <div
                  key={b.id}
                  className="rounded-2xl bg-white border border-[#134e4a]/12 p-3.5 shadow-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-head text-[14.5px] font-semibold text-[#1e2d2b]">
                      {b.date} · {b.time}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#dcebe3] text-[#134e4a] text-[10.5px] font-semibold">
                      {b.status || 'Requested'}
                    </span>
                  </div>
                  <p className="text-xs text-[#526360]">
                    {b.name} · {b.email}
                  </p>
                  {b.message && (
                    <p className="text-[11.5px] text-[#526360] bg-[#f7f6f2] rounded-lg px-2.5 py-1.5">
                      {b.message}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Expandable Full Page Directory */}
      {showDirectory && (
        <div className="space-y-2">
          {NAV_GROUPS.map((group) => {
            const isExpanded = expandedGroup === group.title;
            return (
              <div
                key={group.title}
                className="border border-[#134e4a]/12 rounded-2xl bg-white overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setExpandedGroup(isExpanded ? '' : group.title)}
                  className="w-full flex items-center justify-between px-4 py-2.5 text-left text-[13.5px] font-semibold text-[#1e2d2b]"
                  aria-expanded={isExpanded}
                >
                  <span>{group.title}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#526360] transition-transform ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isExpanded && (
                  <div className="px-2 pb-2 space-y-0.5 border-t border-[#134e4a]/10 pt-1">
                    {group.items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="flex items-center justify-between px-3 py-2 rounded-xl text-[13px] text-[#526360] hover:text-[#1e2d2b] hover:bg-[#eef3f0] no-underline transition"
                      >
                        <span>{item.label}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#134e4a]" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Log Out Button */}
      {onLogout && (
        <div className="pt-1">
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-white border border-red-100 hover:bg-red-50/80 active:scale-[0.99] text-red-600 font-bold text-[13px] shadow-xs transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4 text-red-500" />
            <span>Log Out</span>
          </button>
        </div>
      )}
    </div>
  );
}
