import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { Modal, TimePicker } from 'antd';
import { useParams } from 'react-router-dom';
import { RuleSettings } from '../types';
import { mixGetV1, mixPostV1 } from 'services/mixin';
import { Plus, Trash2 } from 'lucide-react';
import { API_URL } from "env";
import { useTranslation } from 'react-i18next';

type getPreEntryProp = any;
type PreTradePlan = any;

function Button(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { className = "", ...rest } = props;
  return <button className={`inline-flex items-center gap-2 px-3 py-2 rounded-2xl border border-gray-200 ${className}`} {...rest} />
}

export default function PreTradePlanForm({ settings, value, onSave }: { settings: RuleSettings; value?: PreTradePlan; onSave: (p: PreTradePlan) => void }) {
  const { id } = useParams()
  const [mood, setMood] = useState(value?.mood || "Calm");
  const [plannedTrades, setPlannedTrades] = useState<number>(value?.plannedTrades ?? 1);
  const [rrTarget, setRrTarget] = useState<number>(value?.rrTarget ?? settings.minRRAllowed);
  const [expectedHighPrice, setExpectedHighPrice] = useState<any>(value?.expectedHighPrice || "");
  const [expectedLowPrice, setExpectedLowPrice] = useState<any>(value?.expectedLowPrice || "");
  const [plannedWindows, setPlannedWindows] = useState<{ start: string; end: string; label?: string }[]>([{ start: "09:00", end: "10:00", label: "Setup A" }]);
  const [notes, setNotes] = useState<string>(value?.notes || "");
  const [getPreEntry, setGetPreEntry] = useState<getPreEntryProp[]>([])
  const [preTradePlan, setPreTradePlan] = useState<PreTradePlan[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
  const [selectedSymbol, setSelectedSymbol] = useState<string>(value?.symbol || "US30");
  const { t } = useTranslation();
  const Dialog: React.FC<{
    open: boolean;
    onClose: () => void;
    children: React.ReactNode;
  }> = ({ open, onClose, children }) => {
    if (!open) return null;
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
      }}>
        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '8px',
          maxWidth: '600px',
          width: '100%',
          maxHeight: '80vh',
          overflowY: 'auto',
        }}>
          <button onClick={onClose} style={{ float: 'right', cursor: 'pointer' }}>
            Close
          </button>
          {children}
        </div>
      </div>
    );
  };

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
  const getPreTradePlan = async () => {
    try {
      const response = await fetch(
        `${API_URL}/api/v1/daily_behavioral_checklist?account_number=${id}&type=daily&limit=10&page=1`
      );
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const responseData = await response.json();

      let preTradePlanData: PreTradePlan[] = [];
      if (responseData && typeof responseData === 'object' && Array.isArray(responseData.data?.data)) {
        preTradePlanData = responseData.data.data;
      } else {
        console.warn('Dữ liệu pre-trade plan từ API không phải mảng:', responseData);
        setPreTradePlan([]);
        return;
      }

      setPreTradePlan(preTradePlanData);
    } catch (error) {
      console.error('Error fetching pre-trade plan:', error);
      setPreTradePlan([]);
    }
  };

  useEffect(() => {
    getPreEntryData()
    getPreTradePlan()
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
        expectedHighPrice,
        expectedLowPrice,
        rrTarget,
        notes,
        submittedAt: now,
        symbol: selectedSymbol
      },
      type: "daily"
    })

    if (res.status) {

      getPreEntryData()

      const plan: PreTradePlan = { mood, plannedTrades: Math.max(0, plannedTrades), plannedWindows: plannedWindows.filter(w => w.start && w.end), expectedHighPrice, expectedLowPrice, rrTarget: Math.max(0, rrTarget), notes, submittedAt: new Date().toISOString() };
      onSave(plan);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-3 text-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <label className="flex gap-3 items-center" style={{ display: 'flex' }}>
          <span className="text-gray-700">{t('TodayMood')}</span>
          <select className="rounded-md border border-gray-300 px-3 py-2 w-fit" value={mood} onChange={e => setMood(e.target.value)}>
            {['Calm', 'Focused', 'Anxious', 'Euphoric', 'Stressed'].map(m => <option key={m}>{t(m)}</option>)}
          </select>
        </label>
        <label className="flex gap-3 items-center" style={{ display: 'flex' }}>
          <span className="text-gray-700">{t("Symbol")}</span>
          <select className="rounded-md border border-gray-300 px-3 py-2 w-27" value={selectedSymbol} onChange={e => setSelectedSymbol(e.target.value)}>
            {['US30', 'S&P500', 'XAUUSD', 'BTCUSD'].map(s => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label className="flex gap-3 items-center" style={{ display: 'flex' }}>
          <span className="text-gray-700">{t('ExpectedTradesToday')}</span>
          <input type="number" className="rounded-md border border-gray-300 px-3 py-2 w-24" min={0} value={plannedTrades} onChange={e => setPlannedTrades(parseInt(e.target.value || '0'))} />
        </label>
        <label className="flex gap-3 items-center" style={{ display: 'flex' }}>
          <span className="text-gray-700">{t('MinimumRRTarget')}</span>
          <input type="number" step="0.1" className="rounded-md border border-gray-300 px-3 py-2 w-24" value={rrTarget} onChange={e => setRrTarget(parseFloat(e.target.value || '0'))} />
          <span className="text-xs text-gray-500">{t("Requires")} ≥ {settings.minRRAllowed}</span>
        </label>
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <label className="flex flex-col gap-1">
          <span className="text-gray-700">{t('ExpectedHIGHPriceofDay')}</span>
          <input
            type="number"
            min="0"
            value={expectedHighPrice || ''}
            onChange={(e) => setExpectedHighPrice(e.target.value ? parseInt(e.target.value) : null)}
            placeholder="Enter price"
            className="rounded-md border border-gray-300 px-3 py-2 w-full"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-gray-700">{t('ExpectedLOWPriceofDay')}</span>
          <input
            type="number"
            min="0"
            value={expectedLowPrice || ''}
            onChange={(e) => setExpectedLowPrice(e.target.value ? parseInt(e.target.value) : null)}
            placeholder="Enter price"
            className="rounded-md border border-gray-300 px-3 py-2 w-full"
          />
        </label>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-gray-700">{t('ExpectedMarketEntryTimes')}</span>
          <Button className='bg-[#E9B460] hover:bg-[#d1a154] !rounded-lg text-white' onClick={addWindow}><Plus className="w-4 h-4" />{t("AddWindow")}</Button>
        </div>
        <div className="space-y-2 mt-3">
          {plannedWindows.map((w, idx) => (
            <div key={idx} className="grid md:grid-cols-4 gap-2">
              <input placeholder="Label" className="rounded-md border border-gray-300 px-3 py-2" value={w.label || ''} onChange={e => setPlannedWindows(ws => ws.map((it, i) => i === idx ? { ...it, label: e.target.value } : it))} />
              <input type="time" className="rounded-md border border-gray-300 px-3 py-2" value={w.start} onChange={e => setPlannedWindows(ws => ws.map((it, i) => i === idx ? { ...it, start: e.target.value } : it))} />
              <input type="time" className="rounded-md border border-gray-300 px-3 py-2" value={w.end} onChange={e => setPlannedWindows(ws => ws.map((it, i) => i === idx ? { ...it, end: e.target.value } : it))} />
              <Button className="justify-center" onClick={() => removeWindow(idx)}><Trash2 className="w-4 h-4" />{t("Remove")}</Button>
            </div>
          ))}
        </div>
      </div>

      <label className="flex flex-col gap-1" style={{ display: 'flex' }}>
        <span className="text-gray-700">{t('Notes')}</span>
        <textarea className="rounded-md border border-gray-300 px-3 py-2" rows={3} value={notes} onChange={e => setNotes(e.target.value)} />
      </label>

      <div className="flex items-center gap-3">
        <button onClick={handlePreEntry} className="px-6 py-2 bg-[#E9B460] hover:bg-[#d1a154] text-white !rounded-lg  transition-colors duration-200 font-medium text-base">{t("Save")}</button>
        {value && <span className="text-xs text-gray-500 whitespace-nowrap">{t("Savedat")} {new Date(value.submittedAt).toLocaleTimeString()}</span>}
      </div>

      
    </div>
  );
}

const DetailsPlans = ({key, item }: {key:any,  item: PreTradePlan }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t } = useTranslation();
  function formatTo12Hour(timeString: string): string {
    return dayjs(timeString).format("h:mm:ss A");
  }

  return (
    <div key={key} className="flex p-2 mt-2 cts-pre-entry w-full cursor-pointer " 
    onClick={() => {
      setIsModalOpen(true) 
    }}>
      <Modal
        title="Pre-Trade Plan Details"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        afterOpenChange={(open) => {
          if (!open) setIsModalOpen(false);
        }}
        // Prevent click bubbling from modal content to parent div
        modalRender={modal => (
          <div onClick={e => e.stopPropagation()}>{modal}</div>
        )}
      >
        <div className="flex flex-col gap-2">
          <div className='w-full flex flex-row justify-center items-center  whitespace-nowrap'>
            <p className='w-1/2 !mb-0 whitespace-nowrap'><strong>{t('SubmittedAt')}:</strong> {formatTo12Hour(item.condition.submittedAt || item.created_at)}</p>
            <p className='w-1/2 !mb-0 whitespace-nowrap'><strong>{t("Mood")}:</strong> {item.condition.mood}</p>
          </div>
          <div className='w-full flex flex-row justify-center items-center whitespace-nowrap'>
            <p className='w-1/2 !mb-0 whitespace-nowrap'><strong>{t("PlannedTrades")}:</strong> {item.condition.plannedTrades || item.condition.lots || 'N/A'}</p>
            <p className='w-1/2 !mb-0 whitespace-nowrap'><strong>{t("RRTarget")}:</strong> {item.condition.rrTarget || item.condition.rr || 'N/A'}</p>
          </div>
          
          <div>
            <strong>{t("PlannedWindows")}:</strong>
            <ul>
              {item.condition.plannedWindows.map((window: { label: string | number | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | null | undefined; start: string | number | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | null | undefined; end: string | number | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | null | undefined; }, index: React.Key | null | undefined) => (
                <li key={index} className="whitespace-nowrap">
                  {window.label} {window.start}-{window.end}
                </li>
              ))}
            </ul>
          </div>
          {item.condition.notes && <p className=' whitespace-nowrap'><strong>{t("Notes")}:</strong> {item.condition.notes}</p>}
        </div>
      </Modal>
      <div className="flex flex-row items-between gap-1.5 w-full">
          <div className="flex flex-col items-start gap-1.5 w-1/2">
            <p className="m-0 h-[20px] whitespace-nowrap">{formatTo12Hour(item.condition.submittedAt || item.created_at)}</p>
            <p className="m-0 h-[20px] whitespace-nowrap">{t('MinimumRRTarget')} &ge; {item.condition.rrTarget || item.condition.rr || 'N/A'}</p>
          </div>
          <div className="flex flex-col items-end gap-1.5 w-1/2">
            <div className="flex flex-row items-center gap-1.5 content">
              <p className="m-0 text-[13px] h-[20px] text-gray whitespace-nowrap">
                {t("Trade")}: {item.condition.plannedTrades || item.condition.lots || 'N/A'}
              </p>
              <p className="m-0 text-[13px] h-[20px] text-gray whitespace-nowrap">{t("Mood")}: {item.condition.mood}</p>
            </div>
          <div className="flex items-center gap-1.5 content">
            <p className="m-0 text-[13px] h-[20px] text-gray flex gap-1 whitespace-nowrap">
              <span className=' whitespace-nowrap'>{t('Windows')}:</span>
              <p className="flex flex-col whitespace-nowrap">
                {item.condition.plannedWindows.map((window: { label: string | number | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | null | undefined; start: string | number | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | null | undefined; end: string | number | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | null | undefined; }, index: React.Key | null | undefined) => (
                  <span key={index} className="whitespace-nowrap">
                    {window.label} {window.start}-{window.end}
                  </span>
                ))}
              </p>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export { DetailsPlans };