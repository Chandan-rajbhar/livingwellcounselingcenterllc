import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import BottomNavigation from './BottomNavigation';
import SideMenu from './SideMenu';

export default function PageLayout({ children, hideChrome = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const scrollRef = useRef(null);
  const hideBottomNav = pathname === '/contact' || pathname === '/payment';

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, hideChrome]);

  return (
    <div className="min-h-dvh w-full bg-[#ECEEF2] sm:py-5 sm:px-4 flex items-center justify-center">
      <div className="relative w-full sm:max-w-[430px] h-dvh sm:h-[min(860px,calc(100dvh-2.5rem))]">
        {/* Realistic smartphone hardware side buttons (desktop/tablet preview only) */}
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -left-[3px] top-24 w-[3px] h-6 bg-[#2c3136] rounded-l-sm shadow-xs"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -left-[3px] top-34 w-[3px] h-11 bg-[#2c3136] rounded-l-sm shadow-xs"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -left-[3px] top-48 w-[3px] h-11 bg-[#2c3136] rounded-l-sm shadow-xs"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -right-[3px] top-36 w-[3px] h-16 bg-[#2c3136] rounded-r-sm shadow-xs"
        />

        <div className="w-full h-full bg-[#f7f6f2] sm:rounded-[2.25rem] sm:border-[6px] sm:border-[#171717] sm:shadow-[0_24px_60px_rgba(23,23,23,0.22)] flex flex-col overflow-hidden relative">
          {!hideChrome && <Header onOpenMenu={() => setMenuOpen(true)} />}

          <main
            ref={scrollRef}
            className={`flex-1 min-h-0 flex flex-col overflow-x-hidden ${
              pathname === '/' || pathname === '/contact'
                ? 'overflow-y-auto no-scrollbar'
                : 'overflow-y-auto mobile-scroll'
            } ${hideChrome || hideBottomNav ? '' : 'pb-6'}`}
          >
            {children}
          </main>

          {!hideChrome && !hideBottomNav && <BottomNavigation />}
          {!hideChrome && <SideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />}
        </div>
      </div>
    </div>
  );
}
