import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { TimePicker } from 'antd';
import { useParams } from 'react-router-dom';
import { PreTradePlan, RuleSettings } from '../types';
import { mixGetV1, mixPostV1 } from 'services/mixin';
import { Plus, Trash2 } from 'lucide-react';

interface getPreEntryProp {
  account_number: string
  condition: {
    expectedHighTime: number | null
    expectedLowTime: number | null
    mood: string
    notes: string | null
    plannedTrades: number
    plannedWindows: timeGetPreEntryProp[]
    rrTarget: number
    submittedAt: string
  }
  created_at: string
  id: number
  trade_account: {
    account_number: string
    account_password: string | null
    balance: number
    broker: string
    created_at: string
    id: number
    nickname: string
    platform: string
    updated_at: string
    user_id: number
  }
  type: string
  updated_at: string
}

interface timeGetPreEntryProp{
  end: string
  label: string
  start: string
}

function Button(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { className = "", ...rest } = props;
  return <button className={`inline-flex items-center gap-2 px-3 py-2 rounded-2xl border border-gray-200 ${className}`} {...rest} />
}

export default function PreTradePlanForm({ settings, value, onSave }: { settings: RuleSettings; value?: PreTradePlan; onSave: (p: PreTradePlan) => void }) {
    const { id } = useParams()
    const [mood, setMood] = useState(value?.mood || "Calm");
    const [plannedTrades, setPlannedTrades] = useState<number>(value?.plannedTrades ?? 1);
    const [rrTarget, setRrTarget] = useState<number>(value?.rrTarget ?? settings.minRRAllowed);
    const [expectedHighTime, setExpectedHighTime] = useState<any>(value?.expectedHighTime || "");
    const [expectedLowTime, setExpectedLowTime] = useState<any>(value?.expectedLowTime || "");
    const [plannedWindows, setPlannedWindows] = useState<{ start: string; end: string; label?: string }[]>([{ start: "09:00", end: "10:00", label: "Setup A" }]);
    const [notes, setNotes] = useState<string>(value?.notes || "");
    const [getPreEntry, setGetPreEntry] = useState<getPreEntryProp[]>([])
  
    const addWindow = () => setPlannedWindows(ws => [...ws, { start: "", end: "", label: "" }]);
    const removeWindow = (idx: number) => setPlannedWindows(ws => ws.filter((_, i) => i !== idx));
  
    const getPreEntryData = async () => {
      try {
        const res = await mixGetV1(`/api/v1/daily_behavioral_checklist?account_number=${id}&type=daily`)
        
        if (res.status && Array.isArray(res.data)) {
          setGetPreEntry(res.data)
        } else {
          setGetPreEntry([])
        }
      } catch (error) {
        console.error('Error fetching pre-entry data:', error)
        setGetPreEntry([])
      }
    }
  
    useEffect(() => {
      getPreEntryData()
    }, [])
  
    function formatTo12Hour(timeString: string): string {
      return dayjs(timeString).format("h:mm:ss A");
    }
  
    const handlePreEntry = async () => {
      const now = new Date().toISOString()
  
      const res = await mixPostV1('/api/v1/daily_behavioral_checklist', {
        account_number: id,
        condition: {
          mood,
          plannedTrades,
          plannedWindows,
          expectedHighTime,
          expectedLowTime,
          rrTarget,
          notes,
          submittedAt: now
        },
        type: "daily"
      })
  
      if (res.status) {
  
        getPreEntryData()
  
        const plan: PreTradePlan = { mood, plannedTrades: Math.max(0, plannedTrades), plannedWindows: plannedWindows.filter(w => w.start && w.end), expectedHighTime, expectedLowTime, rrTarget: Math.max(0, rrTarget), notes, submittedAt: new Date().toISOString() };
        onSave(plan);
      }
    }
  
    return (
      <div className="grid grid-cols-1 gap-3 text-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <label className="flex gap-3 items-center" style={{ display: 'flex' }}>
            <span className="text-gray-700">Today's Mood</span>
            <select className="rounded-md border border-gray-300 px-3 py-2 w-24" value={mood} onChange={e => setMood(e.target.value)}>
              {['Calm', 'Focused', 'Anxious', 'Euphoric', 'Stressed'].map(m => <option key={m}>{m}</option>)}
            </select>
          </label>
          <label className="flex gap-3 items-center" style={{ display: 'flex' }}>
            <span className="text-gray-700">Expected Trades Today</span>
            <input type="number" className="rounded-md border border-gray-300 px-3 py-2 w-24" min={0} value={plannedTrades} onChange={e => setPlannedTrades(parseInt(e.target.value || '0'))} />
          </label>
          <label className="flex gap-3 items-center" style={{ display: 'flex' }}>
            <span className="text-gray-700">Minimum RR Target</span>
            <input type="number" step="0.1" className="rounded-md border border-gray-300 px-3 py-2 w-24" value={rrTarget} onChange={e => setRrTarget(parseFloat(e.target.value || '0'))} />
            <span className="text-xs text-gray-500">Requires ≥ {settings.minRRAllowed}</span>
          </label>
        </div>
  
        <div className="grid md:grid-cols-2 gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-gray-700">Expected HIGH Time of Day</span>
            <TimePicker
              format="HH:mm"
              value={expectedHighTime ? dayjs(expectedHighTime, "HH:mm") : null}
              onChange={(time, timeString) => setExpectedHighTime(timeString)}
              className="rounded-md border border-gray-300 px-3 py-2 w-full"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-gray-700">Expected LOW Time of Day</span>
            <TimePicker
              format="HH:mm"
              value={expectedLowTime ? dayjs(expectedLowTime, "HH:mm") : null}
              onChange={(time, timeString) => setExpectedLowTime(timeString)}
              className="rounded-md border border-gray-300 px-3 py-2 w-full"
            />
          </label>
        </div>
  
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-gray-700">Expected Market Entry Times</span>
            <Button onClick={addWindow}><Plus className="w-4 h-4" />Add Window</Button>
          </div>
          <div className="space-y-2 mt-3">
            {plannedWindows.map((w, idx) => (
              <div key={idx} className="grid md:grid-cols-4 gap-2">
                <input placeholder="Label" className="rounded-md border border-gray-300 px-3 py-2" value={w.label || ''} onChange={e => setPlannedWindows(ws => ws.map((it, i) => i === idx ? { ...it, label: e.target.value } : it))} />
                <input type="time" className="rounded-md border border-gray-300 px-3 py-2" value={w.start} onChange={e => setPlannedWindows(ws => ws.map((it, i) => i === idx ? { ...it, start: e.target.value } : it))} />
                <input type="time" className="rounded-md border border-gray-300 px-3 py-2" value={w.end} onChange={e => setPlannedWindows(ws => ws.map((it, i) => i === idx ? { ...it, end: e.target.value } : it))} />
                <Button className="justify-center" onClick={() => removeWindow(idx)}><Trash2 className="w-4 h-4" />Remove</Button>
              </div>
            ))}
          </div>
        </div>
  
        <label className="flex flex-col gap-1" style={{ display: 'flex' }}>
          <span className="text-gray-700">Notes</span>
          <textarea className="rounded-md border border-gray-300 px-3 py-2" rows={3} value={notes} onChange={e => setNotes(e.target.value)} />
        </label>
  
        <div className="flex items-center gap-3">
          <Button className="shadow-sm" onClick={handlePreEntry}>Save</Button>
          {value && <span className="text-xs text-gray-500">Saved at {new Date(value.submittedAt).toLocaleTimeString()}</span>}
        </div>
  
        <div>
          <strong>Pre-Trade Plan Save History</strong>
          {Array.isArray(getPreEntry) && getPreEntry?.map((item: any) => (<div className="flex flex-col p-2 mt-2 cts-pre-entry">
            <div className="flex items-center gap-1.5">
              <p className="m-0 h-[20px]">{formatTo12Hour(item.condition.submittedAt)}</p>
              <p className="m-0 h-[20px]">.</p>
              <p className="m-0 h-[20px]">RR &ge; {item.condition.rrTarget}</p>
            </div>
            <div className="flex items-center gap-1.5 content">
              <p className="m-0 text-[13px] h-[20px] text-gray">Trade: {item.condition.plannedTrades}</p>
              <p className="m-0 text-[13px] h-[20px] text-gray">.</p>
              <p className="m-0 text-[13px] h-[20px] text-gray">Mood: {item.condition.mood}</p>
            </div>
            <div className="flex items-center gap-1.5 content">
              <p className="m-0 text-[13px] h-[20px] text-gray flex gap-1">
                <span>Windows:</span>
                <p className="flex flex-col">
                  {item.condition.plannedWindows.map((item: any) => (
                    <span> {item.label} {item.start}-{item.end}</span>
                  ))}
                </p>
              </p>
            </div>
          </div>))}
        </div>
      </div>
    );
  }
