import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Flower2, Calendar, FileText, Users } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', to: '/', icon: Home, match: (p) => p === '/' },
  {
    label: 'Services',
    to: '/services',
    icon: Flower2,
    match: (p) => p.startsWith('/services') || p === '/consultation-for-clinicians'
  },
  {
    label: 'Book',
    to: '/contact',
    icon: Calendar,
    match: (p) => p === '/contact'
  },
  {
    label: 'Articles',
    to: '/articles',
    icon: FileText,
    match: (p) => p.startsWith('/articles')
  },
  {
    label: 'Our Team',
    to: '/team',
    icon: Users,
    match: (p) => p.startsWith('/team') || p === '/meet-lindsey' || p === '/who-we-are'
  }
];

export default function BottomNavigation() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <nav
      aria-label="Primary bottom navigation"
      className="shrink-0 z-30 px-3 pt-1.5 pb-2.5 bg-gradient-to-t from-[#f7f6f2] via-[#f7f6f2]/90 to-transparent"
    >
      <div className="grid grid-cols-5 items-center max-w-md mx-auto bg-white/95 backdrop-blur-md rounded-full border border-[#134e4a]/15 shadow-[0_8px_24px_rgba(23,23,23,0.1)] px-2.5 py-1.5">
        {NAV_ITEMS.map(({ label, to, icon: Icon, match }) => {
          const active = match(pathname);
          return (
            <motion.button
              key={to}
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => navigate(to)}
              aria-current={active ? 'page' : undefined}
              className="relative flex flex-col items-center justify-center py-1 px-1 rounded-full focus:outline-none cursor-pointer"
            >
              {active && (
                <motion.span
                  layoutId="bottom-nav-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-x-2 top-0.5 h-7 rounded-full bg-[#134e4a]/12"
                />
              )}
              <div className="relative z-10 h-6 flex items-center justify-center">
                <Icon
                  className={`w-5 h-5 transition-colors duration-200 ${
                    active ? 'text-[#134e4a]' : 'text-[#526360]'
                  }`}
                  strokeWidth={active ? 2.4 : 1.9}
                />
              </div>
              <span
                className={`relative z-10 mt-1.5 text-[11px] leading-none transition-colors duration-200 ${
                  active ? 'text-[#134e4a] font-bold' : 'text-[#526360] font-medium'
                }`}
              >
                {label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}
