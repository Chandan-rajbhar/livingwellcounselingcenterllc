import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export function Select({
  id,
  value,
  onValueChange,
  options = [],
  placeholder = 'Select an option',
  icon: Icon,
  customIcon,
  className = ''
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    const handlePointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const selectedOption = options.find((opt) =>
    typeof opt === 'string' ? opt === value : opt.value === value
  );
  const displayLabel = selectedOption
    ? typeof selectedOption === 'string'
      ? selectedOption
      : selectedOption.label
    : placeholder;

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-2.5 rounded-full border bg-white px-3.5 py-2.5 text-left text-[13.5px] transition cursor-pointer focus:outline-none ${
          open
            ? 'border-[#0d6e6e] ring-2 ring-[#0d6e6e]/15'
            : 'border-[#134e4a]/15 hover:border-[#0d6e6e]/40 shadow-[0_1px_4px_rgba(19,78,74,0.04)]'
        }`}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          {customIcon || (Icon && <Icon className="w-4 h-4 text-[#0d6e6e]/80 shrink-0" />)}
          <span
            className={`truncate font-medium ${
              selectedOption ? 'text-[#1e2d2b]' : 'text-[#526360]/70'
            }`}
          >
            {displayLabel}
          </span>
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#526360] shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#0d6e6e]' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 right-0 z-40 mt-1.5 rounded-2xl border border-[#134e4a]/15 bg-white p-1.5 shadow-[0_12px_32px_rgba(15,63,60,0.14)] animate-in fade-in-0 zoom-in-95"
        >
          {options.map((opt) => {
            const optValue = typeof opt === 'string' ? opt : opt.value;
            const optLabel = typeof opt === 'string' ? opt : opt.label;
            const optDesc = typeof opt === 'string' ? null : opt.description;
            const isSelected = optValue === value;

            return (
              <button
                key={optValue}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onValueChange?.(optValue);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-[13px] transition cursor-pointer ${
                  isSelected
                    ? 'bg-[#eef5f3] text-[#0d6e6e] font-semibold'
                    : 'text-[#1e2d2b] hover:bg-[#f7f6f2]'
                }`}
              >
                <div className="min-w-0">
                  <div className="truncate">{optLabel}</div>
                  {optDesc && (
                    <div className="text-[11px] font-normal text-[#526360] truncate">
                      {optDesc}
                    </div>
                  )}
                </div>
                {isSelected && <Check className="w-4 h-4 text-[#0d6e6e] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Select;
