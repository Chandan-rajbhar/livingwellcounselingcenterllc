import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function toIso(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function Calendar({ selectedIso, onSelect, minIso }) {
  const initialDate = useMemo(() => {
    if (selectedIso) {
      const [y, m, d] = selectedIso.split('-').map(Number);
      return new Date(y, m - 1, d);
    }
    return new Date();
  }, [selectedIso]);

  const [viewMonth, setViewMonth] = useState(
    new Date(initialDate.getFullYear(), initialDate.getMonth(), 1)
  );

  const todayIso = toIso(new Date());

  const days = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDayOfMonth = new Date(year, month, 1);
    const startOffset = firstDayOfMonth.getDay();
    const gridStart = new Date(year, month, 1 - startOffset);

    const cells = [];
    for (let i = 0; i < 42; i++) {
      const date = new Date(gridStart);
      date.setDate(gridStart.getDate() + i);
      const iso = toIso(date);
      const inMonth = date.getMonth() === month;
      const dow = date.getDay();
      const isWeekend = dow === 0 || dow === 6;
      const isBeforeMin = minIso ? iso < minIso : false;
      cells.push({
        date,
        iso,
        day: date.getDate(),
        inMonth,
        isWeekend,
        disabled: isWeekend || isBeforeMin
      });
    }
    return cells;
  }, [viewMonth, minIso]);

  const monthLabel = viewMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  });

  const prevMonth = () => {
    setViewMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setViewMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  return (
    <div className="w-full rounded-2xl border border-[#134e4a]/15 bg-white p-3.5 shadow-md">
      {/* shadcn Calendar Header */}
      <div className="flex items-center justify-between mb-3 px-1">
        <button
          type="button"
          onClick={prevMonth}
          className="w-7 h-7 rounded-lg border border-[#134e4a]/15 flex items-center justify-center text-[#1e2d2b] hover:bg-[#eef3f0] transition cursor-pointer"
          aria-label="Previous month"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <span className="text-[13.5px] font-semibold text-[#1e2d2b]">{monthLabel}</span>

        <button
          type="button"
          onClick={nextMonth}
          className="w-7 h-7 rounded-lg border border-[#134e4a]/15 flex items-center justify-center text-[#1e2d2b] hover:bg-[#eef3f0] transition cursor-pointer"
          aria-label="Next month"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Weekday Headers */}
      <div className="grid grid-cols-7 mb-1.5">
        {WEEKDAYS.map((wd, idx) => (
          <div
            key={wd}
            className={`text-center text-[11px] font-medium py-1 ${
              idx === 0 || idx === 6 ? 'text-red-500/80' : 'text-[#526360]'
            }`}
          >
            {wd}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((cell) => {
          const isSelected = cell.iso === selectedIso;
          const isToday = cell.iso === todayIso;

          return (
            <button
              key={cell.iso}
              type="button"
              disabled={cell.disabled}
              onClick={() => onSelect(cell.iso)}
              className={`h-8 w-full rounded-lg text-[12.5px] font-medium flex items-center justify-center transition ${
                isSelected
                  ? 'bg-[#134e4a] text-white font-semibold shadow-xs'
                  : cell.isWeekend
                  ? 'text-red-400/75 bg-red-50/40 cursor-not-allowed line-through'
                  : cell.disabled
                  ? 'text-[#526360]/35 cursor-not-allowed'
                  : !cell.inMonth
                  ? 'text-[#526360]/50 hover:bg-[#eef3f0]'
                  : isToday
                  ? 'bg-[#dcebe3] text-[#134e4a] font-semibold ring-1 ring-[#134e4a]/30 hover:bg-[#cde0d6]'
                  : 'text-[#1e2d2b] hover:bg-[#eef3f0] cursor-pointer'
              }`}
              title={cell.isWeekend ? 'Closed (Sat & Sun)' : cell.iso}
            >
              {cell.day}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between pt-2.5 mt-2.5 border-t border-[#134e4a]/10 text-[11px]">
        <span className="text-[#526360]">Sat & Sun: Closed</span>
        <button
          type="button"
          onClick={() => {
            const now = new Date();
            setViewMonth(new Date(now.getFullYear(), now.getMonth(), 1));
            const dow = now.getDay();
            if (dow !== 0 && dow !== 6) {
              onSelect(todayIso);
            }
          }}
          className="font-semibold text-[#134e4a] hover:underline cursor-pointer"
        >
          Today
        </button>
      </div>
    </div>
  );
}
