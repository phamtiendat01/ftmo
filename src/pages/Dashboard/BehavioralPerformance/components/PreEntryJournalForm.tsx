import React, { useState } from 'react';
import { TradeJournalEntry, RuleSettings } from "../types";
import NumberField from "./NumberField";
import { useTranslation } from 'react-i18next';

function Button(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
    const { className = "", ...rest } = props;
    return <button className={`inline-flex items-center gap-2 px-3 py-2 rounded-2xl border border-gray-200 ${className}`} {...rest} />
}

export default function PreEntryJournalForm({ dateISO, equity, settings, onSave }: { dateISO: string; equity: number; settings: RuleSettings; onSave: (e: TradeJournalEntry) => void }) {
    const [mood, setMood] = useState<TradeJournalEntry['mood']>('Calm');
    const [conditions, setConditions] = useState<string>('');
    const [entry, setEntry] = useState<number>(0);
    const [sl, setSL] = useState<number>(0);
    const [lots, setLots] = useState<number>(1);
    const [rr, setRR] = useState<number>(settings.minRRAllowed);
    const [valuePerPoint, setValuePerPoint] = useState<number>(1);
    const {t} = useTranslation();

    const riskPoints = Math.abs((entry || 0) - (sl || 0));
    const cashRisk = riskPoints * (valuePerPoint || 0) * (lots || 0);
    const profitAtTP = cashRisk * (rr || 0);
    const riskPct = equity ? (cashRisk / equity) * 100 : 0;
    const tpPrice = (entry && sl && rr) ? (entry > sl ? entry + rr * (entry - sl) : entry - rr * (sl - entry)) : NaN;

    const rrTooLow = rr > 0 && rr < settings.minRRAllowed;
    const riskTooHigh = riskPct > settings.maxRiskPercent;

    function save() {
        const id = `${dateISO}-${Date.now()}`;
        const payload: TradeJournalEntry = {
            id,
            createdAt: new Date().toISOString(),
            mood,
            conditions: conditions.trim(),
            entry: Number(entry) || 0,
            lots: Number(lots) || 0,
            sl: Number(sl) || 0,
            rr: Number(rr) || 0,
            valuePerPoint: Number(valuePerPoint) || 0,
            equityAtEntry: equity,
            riskCash: cashRisk,
            riskPct,
            profitAtTP,
            lossAtSL: cashRisk,
        };
        onSave(payload);
        // reset minimal
        setConditions('');
    }

    return (
        <div className="grid grid-cols-1 gap-3 text-sm">
            <div className="grid md:grid-cols-5 gap-3">
                <label className="flex flex-col gap-1" style={{ display: 'flex' }}>
                    <span className="text-gray-700">{t('Mood')}</span>
                    <select className="rounded-md border border-gray-300 px-3 py-2" value={mood} onChange={e => setMood(e.target.value as any)}>
                        {['Calm', 'Focused', 'Anxious', 'Euphoric', 'Stressed'].map(m => <option key={m}>{m}</option>)}
                    </select>
                </label>
                <NumberField label={t('Entryprice')} value={entry} onChange={setEntry} step={0.01} />
                <NumberField label={t("Lots")} value={lots} onChange={setLots} step={0.01} />
                <NumberField label={t('StopLossprice')} value={sl} onChange={setSL} step={0.01} />
                <NumberField label={t("RRratio")} value={rr} onChange={setRR} step={0.1} />
            </div>

            <label className="flex flex-col gap-1" style={{ display: 'flex' }}>
                <span className="text-gray-700">{t('Entryfactors/conditions')}</span>
                <textarea className="rounded-md border border-gray-300 px-3 py-2" rows={3} value={conditions} onChange={e => setConditions(e.target.value)} placeholder="e.g., H1 uptrend, pullback to H15 demand, London session confluence…" />
            </label>

            <div className="grid md:grid-cols-4 gap-3">
                <NumberField label="Value per 1 point (per lot)" value={valuePerPoint} onChange={setValuePerPoint} step={0.01} />
                <div className="rounded-xl border border-gray-200 p-3 whitespace-nowrap">
                    <div className="text-xs text-gray-500">{t('RiskcashifSLhit')}</div>
                    <div className={`text-lg font-semibold ${riskTooHigh ? 'text-rose-600' : 'text-gray-900'}`}>{cashRisk.toFixed(2)}</div>
                    <div className="text-xs text-gray-500">≈ {riskPct.toFixed(2)}% {t('ofequity')}</div>
                </div>
                <div className="rounded-xl border border-gray-200 p-3">
                    <div className="text-xs text-gray-500">{t('ProfitatTP(RRrisk)')}</div>
                    <div className="text-lg font-semibold">{profitAtTP.toFixed(2)}</div>
                    <div className="text-xs text-gray-500">RR = {Number.isFinite(rr) ? rr.toFixed(2) : '—'}</div>
                    <div className="text-xs text-gray-500 mt-1">{t('TPprice')}: <span className="font-mono">{Number.isFinite(tpPrice) ? tpPrice.toFixed(5) : '—'}</span></div>
                </div>
                <div className="rounded-xl border border-gray-200 p-3">
                    <div className="text-xs text-gray-500">{t("Equity(reference)")}</div>
                    <div className="text-lg font-semibold">{equity.toFixed(2)}</div>
                    <div className="text-xs text-gray-500">{t('Fromdayopen')}</div>
                </div>
            </div>

            {(rrTooLow || riskTooHigh) && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-amber-800 text-sm">
                    {rrTooLow && <div>⚠️ {t("CurrentRR")} ({rr.toFixed(2)}) {t('is')} <span className="font-semibold">{t('below')}</span> {t('theminimumrequired')} {settings.minRRAllowed}.</div>}
                    {riskTooHigh && <div>⚠️ {t('Estimatedrisk')} ~{riskPct.toFixed(2)}% {t('exceedsthemaximum')} {settings.maxRiskPercent}%.</div>}
                </div>
            )}

            <div className="flex items-center gap-3">
                <button onClick={save} className="px-4 sm:px-6 py-2 sm:py-3 bg-[#E9B460] hover:bg-[#d1a154] text-white !rounded-lg  transition-colors duration-200 font-medium text-sm sm:text-base">
                    {t('Save')}
                </button>
                <span className="text-xs text-gray-500">{t("Time")}: {new Date().toLocaleTimeString()}</span>
            </div>
        </div>
    );
}
