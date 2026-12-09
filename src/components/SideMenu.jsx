import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, ChevronDown, Phone, Mail, MapPin } from 'lucide-react';
import { BUSINESS_INFO, NAV_GROUPS } from '../data/siteInfo';
import LotusLogo from './LotusLogo';

export default function SideMenu({ open, onClose }) {
  const { pathname } = useLocation();
  const [expandedGroup, setExpandedGroup] = useState('Who We Are');

  useEffect(() => {
    onClose();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed md:absolute inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
    >
      <div
        className="absolute inset-0 bg-[#1e2d2b]/45 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-[86%] max-w-[330px] h-full bg-[#f7f6f2] shadow-2xl flex flex-col border-l border-[#134e4a]/10 animate-[pageEnter_200ms_ease_both]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#134e4a]/10 bg-white">
          <div className="flex items-center gap-2.5">
            <LotusLogo className="w-9 h-6" />
            <div className="leading-tight">
              <span className="font-head text-[16px] font-semibold text-[#1e2d2b] block">
                Living Well
              </span>
              <span className="text-[10.5px] uppercase tracking-[0.08em] text-[#526360]">
                Counseling Center
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-full text-[#1e2d2b] hover:bg-[#dcebe3]/70 transition"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto mobile-scroll px-4 py-3 space-y-1.5">
          <Link
            to="/"
            className={`block px-3.5 py-2.5 rounded-xl text-[14px] font-medium no-underline transition ${
              pathname === '/'
                ? 'bg-[#dcebe3] text-[#134e4a] font-semibold'
                : 'text-[#1e2d2b] hover:bg-white'
            }`}
          >
            Home
          </Link>

          {NAV_GROUPS.map((group) => {
            const isExpanded = expandedGroup === group.title;
            return (
              <div
                key={group.title}
                className="border border-[#134e4a]/10 rounded-xl bg-white overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setExpandedGroup(isExpanded ? '' : group.title)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 text-left text-[14px] font-semibold text-[#1e2d2b]"
                  aria-expanded={isExpanded}
                >
                  <span>{group.title}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#526360] transition-transform duration-200 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isExpanded && (
                  <div className="px-2 pb-2 space-y-0.5 border-t border-[#134e4a]/5 pt-1">
                    {group.items.map((item) => {
                      const active = pathname === item.to;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          className={`block px-3 py-2 rounded-lg text-[13.5px] no-underline transition ${
                            active
                              ? 'bg-[#dcebe3] text-[#134e4a] font-semibold'
                              : 'text-[#526360] hover:text-[#1e2d2b] hover:bg-[#f7f6f2]'
                          }`}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="p-4 border-t border-[#134e4a]/10 bg-white space-y-2.5">
          <Link
            to="/contact#request"
            className="block w-full text-center py-2.5 px-4 rounded-full bg-[#134e4a] text-white text-[13.5px] font-medium no-underline hover:bg-[#0f3f3c] transition"
          >
            Request a Consultation →
          </Link>
          <div className="flex items-center justify-between gap-2 text-[12px] text-[#526360] pt-1">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="flex items-center gap-1.5 text-[#134e4a] font-medium no-underline"
            >
              <Phone className="w-3.5 h-3.5" />
              {BUSINESS_INFO.phone}
            </a>
            <a
              href={BUSINESS_INFO.emailHref}
              className="flex items-center gap-1 text-[#134e4a] font-medium no-underline"
            >
              <Mail className="w-3.5 h-3.5" />
              Email
            </a>
            <a
              href={BUSINESS_INFO.address.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-[#134e4a] font-medium no-underline"
            >
              <MapPin className="w-3.5 h-3.5" />
              Map
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
