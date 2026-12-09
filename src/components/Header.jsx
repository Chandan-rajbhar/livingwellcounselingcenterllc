import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Bell, ChevronLeft, User } from 'lucide-react';

export default function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === '/';

  const [avatarUrl, setAvatarUrl] = useState(() => {
    try {
      return sessionStorage.getItem('lw_user_avatar') || '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    const syncAvatar = () => {
      try {
        setAvatarUrl(sessionStorage.getItem('lw_user_avatar') || '');
      } catch {
        // ignore
      }
    };
    syncAvatar();
    window.addEventListener('lw-profile-updated', syncAvatar);
    return () => window.removeEventListener('lw-profile-updated', syncAvatar);
  }, [pathname]);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const renderRightActions = () => (
    <div className="flex items-center gap-2.5 shrink-0">
      {/* Notification Bell -> opens /notifications page */}
      <Link
        to="/notifications"
        className={`relative flex items-center justify-center w-9 h-9 rounded-full text-[#134e4a] hover:bg-[#dcebe3]/60 active:scale-95 transition no-underline ${
          pathname === '/notifications' ? 'bg-[#dcebe3]/80' : ''
        }`}
        aria-label="Notifications"
      >
        <Bell className="w-[21px] h-[21px]" strokeWidth={1.9} />
        <span className="absolute top-0.5 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#d32027] text-white text-[10px] font-bold leading-[17px] text-center shadow-sm">
          2
        </span>
      </Link>

      {/* Circular Profile Icon / Avatar -> opens /profile page */}
      <Link
        to="/profile"
        className={`flex items-center justify-center w-9 h-9 rounded-full text-[#134e4a] hover:bg-[#cde0dd] active:scale-95 transition no-underline overflow-hidden ${
          pathname === '/profile' ? 'bg-[#b9d4cf] ring-2 ring-[#134e4a]/30' : 'bg-[#dce8e6]'
        }`}
        aria-label="Profile"
      >
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt="Profile"
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <User className="w-5 h-5" strokeWidth={1.9} />
        )}
      </Link>
    </div>
  );

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#134e4a]/10 shrink-0">
      {/* Desktop smartphone status bar */}
      <div className="hidden md:flex items-center justify-between px-6 pt-2 pb-1 text-[11px] font-semibold text-[#1e2d2b]/85 select-none">
        <span>9:41</span>
        <div className="w-20 h-3.5 bg-[#171d22] rounded-full mx-auto" aria-hidden="true" />
        <span className="text-[10px] tracking-tight">5G · 100%</span>
      </div>

      <div className="flex items-center justify-between px-4 h-14">
        {isHome ? (
          <Link
            to="/"
            className="flex items-center no-underline"
            aria-label="Living Well Counseling Center, home"
          >
            <span className="font-script text-[24px] leading-none text-[#134e4a]">
              Living Well
            </span>
          </Link>
        ) : (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleBack}
              className="flex items-center justify-center w-9 h-9 -ml-1.5 rounded-full text-[#1e2d2b] hover:bg-[#dcebe3]/60 active:scale-95 transition"
              aria-label="Go back"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <Link
              to="/"
              className="flex items-center no-underline"
              aria-label="Living Well Counseling Center, home"
            >
              <span className="font-script text-[24px] leading-none text-[#134e4a]">
                Living Well
              </span>
            </Link>
          </div>
        )}

        {renderRightActions()}
      </div>
    </header>
  );
}
