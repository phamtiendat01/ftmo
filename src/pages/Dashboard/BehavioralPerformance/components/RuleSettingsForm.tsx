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
          <NumberField label="Max risk %/trade" value={v.maxRiskPercent} step={0.1} onChange={(n) => set({ maxRiskPercent: n })} />
          <NumberField label="Max positions" value={v.maxPositions} step={1} onChange={(n) => set({ maxPositions: Math.max(0, Math.round(n)) })} />
          <NumberField label="Max lots/trade" value={v.maxLotsPerTrade} step={0.01} onChange={(n) => set({ maxLotsPerTrade: Math.max(0, n) })} />
          <NumberField label="Max SL %" value={v.maxSLPercent} step={0.1} onChange={(n) => set({ maxSLPercent: n })} />
          <NumberField label="Max daily DD %" value={v.maxDailyDDPercent} step={0.1} onChange={(n) => set({ maxDailyDDPercent: n })} />
          <NumberField label="Min RR allowed" value={v.minRRAllowed} step={0.1} onChange={(n) => set({ minRRAllowed: n })} />
          <NumberField label="Max SL/TP change %" value={v.maxSLTPChangePercent} step={1} onChange={(n) => set({ maxSLTPChangePercent: n })} />
          <label className="flex items-center gap-2 mt-2">
            <input type="checkbox" className="rounded border-gray-300" checked={v.requireFirstTradeGoal} onChange={e => set({ requireFirstTradeGoal: e.target.checked })} />
            <span>Require RR target declaration for first trade</span>
          </label>
          <label className="flex items-center gap-2 mt-2">
            <input type="checkbox" className="rounded border-gray-300" checked={v.requireJournalBeforeNewTrade} onChange={e => set({ requireJournalBeforeNewTrade: e.target.checked })} />
            <span>Require writing a journal before opening a new trade</span>
          </label>
        </div>
  
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-gray-700">Allowed sessions</span>
            <Button onClick={addSession}><Plus className="w-4 h-4" />Add session</Button>
          </div>
          <div className="space-y-2">
            {v.allowedSessions.map((s, idx) => (
              <div key={idx}>
                <div className="grid md:grid-cols-2 gap-2">
                  <input placeholder="Label" className="rounded-md border border-gray-300 px-3 py-2" value={s.label || ''} onChange={e => updateSession(idx, { label: e.target.value })} />
                  <input placeholder="Time zone" className="rounded-md border border-gray-300 px-3 py-2" value={s.tz} onChange={e => updateSession(idx, { tz: e.target.value })} />
                </div>
                <div className="grid md:grid-cols-2 gap-2 mt-2">
                  <input type="time" className="rounded-md border border-gray-300 px-3 py-2" value={s.start} onChange={e => updateSession(idx, { start: e.target.value })} />
                  <input type="time" className="rounded-md border border-gray-300 px-3 py-2" value={s.end} onChange={e => updateSession(idx, { end: e.target.value })} />
                </div>
                <div className="flex w-full justify-center mt-2">
                  <Button className="justify-center w-full" onClick={() => removeSession(idx)}><Trash2 className="w-4 h-4" />Remove</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
  
        <div className="text-xs text-gray-500">Changes are applied immediately to rule evaluation in the table below.</div>
      </div>
    );
  }
