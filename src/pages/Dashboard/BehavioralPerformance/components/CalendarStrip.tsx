import React, { useMemo } from 'react';

export default function CalendarStrip({ startISO, endISO, selectedISO, onPick }: { startISO: string, endISO: string, selectedISO: string, onPick: (iso: string) => void }) {
  const days = useMemo(() => {
    const items: string[] = [];
    let d = new Date(startISO + "T00:00:00Z");
    const e = new Date(endISO + "T00:00:00Z");
    for (; d <= e; d = new Date(d.getTime() + 86400000)) items.push(d.toISOString().slice(0, 10));
    return items;
  }, [startISO, endISO]);

  return (
    <div className="flex flex-wrap gap-2">
      {days.map(iso => {
        const active = iso === selectedISO;
        return (
          <button key={iso} onClick={() => onPick(iso)}
            className={`px-3 py-1 rounded-full border text-sm ${active ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'}`}>
            {new Date(iso + "T00:00:00Z").getUTCDate()}
          </button>
        );
      })}
    </div>
  );
}


