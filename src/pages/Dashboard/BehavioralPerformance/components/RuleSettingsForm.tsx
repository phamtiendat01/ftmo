import React from 'react';
import { RuleSession, RuleSettings } from "../types";
import NumberField from "./NumberField";
import { Plus, Trash2 } from 'lucide-react';

function Button(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { className = "", ...rest } = props;
  return <button className={`inline-flex items-center gap-2 px-3 py-2 rounded-2xl border border-gray-200 ${className}`} {...rest} />
}

export default function RuleSettingsForm({ value, onChange }: { value: RuleSettings; onChange: (v: RuleSettings) => void }) {
    const v = value;
    const set = (patch: Partial<RuleSettings>) => onChange({ ...v, ...patch });
    const updateSession = (idx: number, patch: Partial<RuleSession>) => {
      const arr = v.allowedSessions.slice();
      arr[idx] = { ...arr[idx], ...patch };
      set({ allowedSessions: arr });
    };
    const addSession = () => set({ allowedSessions: [...v.allowedSessions, { start: "", end: "", tz: "Asia/Ho_Chi_Minh", label: "" }] });
    const removeSession = (idx: number) => set({ allowedSessions: v.allowedSessions.filter((_, i) => i !== idx) });
  
    return (
      <div className="grid grid-cols-1 gap-3 text-sm">
        <div className="grid md:grid-cols-3 gap-3">
          <NumberField
            label="Max risk %/trade"
            value={v.maxRiskPercent}
            step={0.1}
            onChange={(n) => set({ maxRiskPercent: n })}
          />
          <NumberField
            label="Max positions"
            value={v.maxPositions}
            step={1}
            onChange={(n) => set({ maxPositions: Math.max(0, Math.round(n)) })}
          />
          <NumberField
            label="Max lots/trade"
            value={v.maxLotsPerTrade}
            step={0.01}
            onChange={(n) => set({ maxLotsPerTrade: Math.max(0, n) })}
          />
          <NumberField
            label="Max SL %"
            value={v.maxSLPercent}
            step={0.1}
            onChange={(n) => set({ maxSLPercent: n })}
          />
          <NumberField
            label="Max daily DD %"
            value={v.maxDailyDDPercent}
            step={0.1}
            onChange={(n) => set({ maxDailyDDPercent: n })}
          />
          <NumberField
            label="Min RR allowed"
            value={v.minRRAllowed}
            step={0.1}
            onChange={(n) => set({ minRRAllowed: n })}
          />
          <NumberField
            label="Max SL/TP change %"
            value={v.maxSLTPChangePercent}
            step={1}
            onChange={(n) => set({ maxSLTPChangePercent: n })}
          />
        </div>
        <div className="flex flex-col md:flex-row flex-wrap gap-4">
          <label className="!flex items-center gap-2 mt-2 md:w-[40%]">
            <input
              type="checkbox"
              className="rounded border-gray-300"
              checked={v.requireFirstTradeGoal}
              onChange={(e) => set({ requireFirstTradeGoal: e.target.checked })}
            />
            <span>Require RR target declaration for first trade</span>
          </label>
          <label className="!flex items-center gap-2 mt-2 md:w-[40%]">
            <input
              type="checkbox"
              className="rounded border-gray-300"
              checked={v.requireJournalBeforeNewTrade}
              onChange={(e) =>
                set({ requireJournalBeforeNewTrade: e.target.checked })
              }
            />
            <span>Require writing a journal before opening a new trade</span>
          </label>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-gray-700">Allowed sessions</span>
            <button
              onClick={addSession}
              className="flex items-center gap-1 px-3  py-2  text-white !rounded-lg bg-[#E9B460] hover:bg-[#d1a154] transition-colors duration-200 text-sm"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="lucide lucide-plus w-4 h-4"
              >
                <path d="M5 12h14"></path>
                <path d="M12 5v14"></path>
              </svg>
              <span className="inline">Add session</span>
            </button>
          </div>
          <div className="space-y-2">
            {v.allowedSessions.map((s, idx) => (
              <div key={idx} className='border border-gray-300 rounded-md p-3'>
                <div className="grid md:grid-cols-2 gap-2">
                  <div className="flex flex-col">
                    <label className="text-gray-700">Label</label>
                    <input
                      placeholder="Label"
                      className="rounded-md border border-gray-300 px-3 py-2"
                      value={s.label || ""}
                      onChange={(e) =>
                        updateSession(idx, { label: e.target.value })
                      }
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-gray-700">Time zone</label>
                    <input
                      placeholder="Time zone"
                      className="rounded-md border border-gray-300 px-3 py-2"
                      value={s.tz}
                      onChange={(e) => updateSession(idx, { tz: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-2 mt-2">
                  <div className="flex flex-col">
                    <label className="text-gray-700">Start time</label>
                    <input
                      type="time"
                      className="rounded-md border border-gray-300 px-3 py-2"
                      value={s.start}
                      onChange={(e) =>
                        updateSession(idx, { start: e.target.value })
                      }
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-gray-700">End time</label>
                    <input
                      type="time"
                      className="rounded-md border border-gray-300 px-3 py-2"
                      value={s.end}
                      onChange={(e) =>
                        updateSession(idx, { end: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="flex w-full justify-center mt-2">
                  <Button
                    className="justify-center w-full hover:bg-red-600 hover:border-red-600 !text-red-600 hover:!text-white transition-colors duration-500"
                    onClick={() => removeSession(idx)}
                  >
                    <Trash2 className="w-4 h-4" />
                    Remove
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-xs text-gray-500">
          Changes are applied immediately to rule evaluation in the table below.
        </div>
      </div>
    );
  }
