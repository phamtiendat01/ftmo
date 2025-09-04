import React, { useEffect, useMemo, useRef, useState } from "react";
import type { PropsWithChildren, ButtonHTMLAttributes, HTMLAttributes } from "react";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Download, SlidersHorizontal, RefreshCw, Plus, Trash2, HelpCircle } from "lucide-react";
import domToPdf from 'dom-to-pdf';
import { mixGetV1, mixPostV1 } from "services/mixin";
import { useParams } from "react-router-dom";
import './style.scss'
import Sparkline from "./components/Sparkline";
import Badge from "./components/Badge";
import HeaderStat from "./components/HeaderStat";
import LegacyCard from "./components/LegacyCard";
import RuleSettingsForm from "./components/RuleSettingsForm";
import PreTradePlanForm from "./components/PreTradePlanForm";
import PreEntryJournalForm from "./components/PreEntryJournalForm";
import fetchRulesFromBackend from "./components/FetchRulesFromBackend";
import loadJournalsFromBackend from "./components/LoadJournalsFromBackend";
import parseRulesToSettings from "./components/ParseRulesToSettings";
import saveSettingsToBackend from "./components/SaveSettingsToBackend";
import { TradeJournalEntry, APIRule } from "./types";

// --- Minimal shadcn-like primitives (fallbacks) ---
type WithClassName = { className?: string };
const Button: React.FC<PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement> & WithClassName>> = ({ className = "", children, ...props }) => (
  <button className={`inline-flex items-center gap-2 px-3 py-2 rounded-2xl shadow-sm hover:shadow transition bg-white border border-gray-200 text-gray-800 ${className}`} {...props}>{children}</button>
);
const Card: React.FC<PropsWithChildren<HTMLAttributes<HTMLDivElement> & WithClassName>> = ({ className = "", children, ...rest }) => (
  <div {...rest} className={`bg-white rounded-2xl shadow-sm border border-gray-100 ${className}`}>{children}</div>
);
const CardHeader: React.FC<PropsWithChildren<HTMLAttributes<HTMLDivElement> & WithClassName>> = ({ className = "", children, ...rest }) => (
  <div {...rest} className={`p-3 border-b border-gray-100 ${className}`}>{children}</div>
);
const CardContent: React.FC<PropsWithChildren<HTMLAttributes<HTMLDivElement> & WithClassName>> = ({ className = "", children, ...rest }) => (
  <div {...rest} className={`p-3 ${className}`}>{children}</div>
);

// ---- API → UI mapping helpers ----
type ApiRuleStatus = 'passed' | 'failed' | 'not_executed';

function normalizeApiRuleKey(name: string): string {
  const n = name.toLowerCase();
  if (n.includes('max risk')) return 'max_risk_percent';
  if (n.includes('no overtrade')) return 'no_overtrade';
  if (n.includes('stop loss required')) return 'stop_loss_required';
  if (n.includes('max sl ')) return 'max_sl_percent';
  if (n.includes('max daily dd')) return 'max_daily_dd';
  if (n.includes('rr target declared')) return 'rr_target_declared';
  if (n.includes('allowed trading sessions')) return 'session_allowed';
  if (n.includes('first trade must have goal')) return 'first_trade_goal';
  if (n.includes('max sl/tp change')) return 'max_sl_tp_change_percent';
  return n.replace(/\s+/g, '_');
}

type RuleParams = {
  max_risk_percent?: number;
  max_sl_percent?: number;
  max_daily_dd?: number;
  no_overtrade?: { max_positions?: number; max_lots_per_trade?: number };
  min_rr_allowed?: number;
  sessions?: RuleSession[];
  violate_outside_session?: boolean;
  max_sl_tp_change_percent?: number;
};

function buildRuleCheckFromApi(r: APIRule): RuleCheck {
  const key = normalizeApiRuleKey(r.name);
  const status = (r.condition?.status ?? 'not_executed') as ApiRuleStatus;
  const level: RuleCheck['level'] =
    status === 'failed' ? 'error' : status === 'passed' ? 'info' : 'warning';

  const limit: RuleCheck['limit'] = (() => {
    switch (key) {
      case 'max_risk_percent': return `${r.condition?.max_risk_percent}%`;
      case 'max_sl_percent': return `${r.condition?.max_sl_percent}%`;
      case 'max_daily_dd': return `${r.condition?.max_dd_percent}%`;
      case 'no_overtrade':
        return `${r.condition?.max_positions} positions${r.condition?.max_lots_per_trade ? `, ${r.condition.max_lots_per_trade} lot/trade` : ''}`;
      case 'rr_target_declared': return r.condition?.min_rr_allowed;
      case 'max_sl_tp_change_percent': return `${r.condition?.max_sl_tp_change_percent}%`;
      default: return null;
    }
  })();

  const notes =
    key === 'session_allowed'
      ? (r.condition?.allowed_sessions || [])
          .map((s: any) => `${s.label || ''} ${s.start}-${s.end} (${s.tz})`)
          .join('; ')
      : status === 'not_executed'
      ? 'Chưa thực thi'
      : undefined;

  return {
    key,
    title: r.name,
    description: r.description,
    pass: status === 'passed',
    level,
    limit,
    notes,
  };
}

// Chuẩn hoá các rule mock để khớp key/limit từ API
function normalizeBuiltInRule(
  r: RuleCheck,
  apiParams: RuleParams,
  settings: RuleSettings
): RuleCheck {
  const parseNum = (v: any) =>
    typeof v === 'string' ? parseFloat(v.replace('%', '')) : Number(v);

  if (r.key === 'max_risk_2_percent') {
    const limit = apiParams.max_risk_percent ?? settings.maxRiskPercent;
    const val = parseNum(r.value);
    const pass = Number.isFinite(val) ? val <= limit : r.pass;
    return { ...r, key: 'max_risk_percent', title: `Max Risk ${limit}%`, limit: `${limit}%`, pass };
  }
  if (r.key === 'max_sl_0_5_percent') {
    const limit = apiParams.max_sl_percent ?? settings.maxSLPercent;
    const val = parseNum(r.value);
    const pass = Number.isFinite(val) ? val <= limit : r.pass;
    return { ...r, key: 'max_sl_percent', title: `Max SL ${limit}%`, limit: `${limit}%`, pass };
  }
  if (r.key === 'max_daily_dd') {
    const limit = apiParams.max_daily_dd ?? settings.maxDailyDDPercent;
    const val = parseNum(r.value);
    const pass = Number.isFinite(val) ? val <= limit : r.pass;
    return { ...r, title: `Max Daily DD ${limit}%`, limit: `${limit}%`, pass };
  }
  return r;
}

// ========================= Types =========================
/** One rule's pass/fail with optional metrics */
type RuleCheck = {
  key: string;                // e.g. "has_sl", "max_trades_per_day"
  title: string;              // label
  description?: string;       // detailed description
  pass: boolean;              // compliance
  level?: "info" | "warning" | "error"; // severity
  value?: number | string | null;         // measured value (e.g. 2.1%)
  limit?: number | string | null;         // threshold (e.g. 2%)
  notes?: string;
};

export type RuleSession = { start: string; end: string; tz: string; label?: string };
export type RuleSettings = {
  maxRiskPercent: number;        // e.g. 5
  maxPositions: number;          // e.g. 5
  maxLotsPerTrade: number;       // e.g. 1 (placeholder in demo)
  maxSLPercent: number;          // e.g. 2
  maxDailyDDPercent: number;     // e.g. 5
  minRRAllowed: number;          // e.g. 1.5
  allowedSessions: RuleSession[];
  violateOutsideSession: boolean;
  maxSLTPChangePercent: number;  // e.g. 10
  requireFirstTradeGoal: boolean; // enforce pre-trade plan rule
  requireJournalBeforeNewTrade: boolean;
};

/** A day's checklist */
type ChecklistDay = {
  date: string;               // ISO date (YYYY-MM-DD)
  trader: string;             // trader id/name
  equityOpen?: number;        // equity at day open
  equityClose?: number;       // equity at day close
  ddPercent?: number;         // max drawdown % during day
  journalUrl?: string | null; // link to daily journal
  rules: RuleCheck[];         // rule outcomes
  tradesCount: number;        // trades executed
};

export type PreTradePlan = {
  mood: string;
  plannedTrades: number;
  plannedWindows: { start: string; end: string; label?: string }[];
  expectedHighTime?: string; // HH:mm
  expectedLowTime?: string;  // HH:mm
  rrTarget: number;
  notes?: string;
  submittedAt: string; // ISO datetime
};

// ========================= Utilities =========================
function fmt(date: Date) {
  return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "2-digit" });
}
function ymd(d: Date) { return d.toISOString().slice(0, 10); }
function addDays(iso: string, n: number) { const d = new Date(iso + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return ymd(d); }

function badgeColor(pass: boolean, level?: RuleCheck["level"]) {
  if (pass) return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (level === "error") return "bg-rose-50 text-rose-700 border-rose-200";
  return "bg-amber-50 text-amber-700 border-amber-200";
}

function pct(n: number) { return `${Math.round(n * 100)}%`; }

// ========================= Mock API (replace with real calls) =========================
const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));


function rng(seed: number) {
  // simple xorshift rng for deterministic mock
  let x = seed || 123456789;
  return () => {
    x ^= x << 13; x ^= x >> 17; x ^= x << 5; return (x >>> 0) / 4294967296;
  };
}

/** Build a fake day based on date + trader for the demo */
function buildFakeDay(dateISO: string, trader: string, settings: RuleSettings): ChecklistDay {
  const base = parseInt(dateISO.replace(/-/g, ""), 10) + trader.length * 97;
  const r = rng(base);
  const trades = Math.floor(r() * 5); // 0..4
  const riskPerTrade = Math.round((r() * 3 + 0.2) * 10) / 10; // 0.2..3.2%
  const dd = Math.round((r() * 6) * 10) / 10; // 0..6%
  const hasJournal = r() > 0.3;
  const allHaveSL = r() > 0.15; // 85% chance compliant

  const rules: RuleCheck[] = [
    {
      key: "max_risk_2_percent",
      title: "Max Risk 2%",
      description: "Không được để rủi ro vượt quá 2% tổng tài khoản",
      pass: riskPerTrade <= 2,
      value: `${riskPerTrade}%`,
      limit: "2%",
      level: riskPerTrade <= 2 ? "info" : "error",
      notes: riskPerTrade <= 2 ? "Within risk limit" : "Risk exceeded 2% threshold",
    },
    {
      key: "no_overtrade",
      title: "No Overtrade",
      description: "Không được mở quá nhiều vị thế cùng lúc",
      pass: trades <= 3,
      value: trades,
      limit: 3,
      level: trades <= 3 ? "info" : "warning",
      notes: trades <= 3 ? "Position count OK" : `Too many positions: ${trades}`,
    },
    {
      key: "stop_loss_required",
      title: "Stop Loss Required",
      description: "Bắt buộc phải đặt stop loss cho mọi giao dịch",
      pass: allHaveSL,
      level: allHaveSL ? "info" : "error",
      notes: allHaveSL ? "All trades have SL" : "Some trades missing SL",
    },
    {
      key: "max_sl_0_5_percent",
      title: "Max SL 0.5%",
      description: "Stop loss không được vượt quá 0.5% tổng tài khoản",
      pass: riskPerTrade <= 0.5,
      value: `${riskPerTrade}%`,
      limit: "0.5%",
      level: riskPerTrade <= 0.5 ? "info" : "error",
      notes: riskPerTrade <= 0.5 ? "SL within limit" : "SL exceeded 0.5%",
    },
    {
      key: "max_daily_dd",
      title: `Max Daily DD ${settings.maxDailyDDPercent}%`,
      description: "Daily drawdown must not exceed % of opening equity",
      pass: (dd ?? 0) <= settings.maxDailyDDPercent,
      value: `${dd}%`,
      limit: `${settings.maxDailyDDPercent}%`,
      level: (dd ?? 0) <= settings.maxDailyDDPercent ? "info" : "error",
      notes: (dd ?? 0) <= settings.maxDailyDDPercent ? "DD within limit" : "DD exceeded",
    },
    // Placeholders (can't be evaluated without live order telemetry)
    {
      key: "session_allowed",
      title: "Allowed Trading Sessions",
      description: "Only trade within the defined sessions",
      pass: true,
      level: "info",
      notes: settings.allowedSessions.map(s => `${s.label || ""} ${s.start}-${s.end} (${s.tz})`).join("; ") || "No sessions set",
    },
    {
      key: "max_sl_tp_change_percent",
      title: `Max SL/TP Change ${settings.maxSLTPChangePercent}%`,
      description: "SL/TP changes must not exceed % of initial distance",
      pass: true,
      level: "warning",
      notes: "Realtime check required",
    },
  ];

  const eqOpen = 10000 + Math.round(r() * 1000);
  const eqClose = eqOpen * (1 + (r() - 0.5) * 0.02);

  return {
    date: dateISO,
    trader,
    equityOpen: Math.round(eqOpen * 100) / 100,
    equityClose: Math.round(eqClose * 100) / 100,
    ddPercent: dd,
    journalUrl: hasJournal ? `https://journals.example/${trader}/${dateISO}` : null,
    rules,
    tradesCount: trades,
  };
}

async function saveJournalToBackend(accountNumber: number, journal: TradeJournalEntry) {
  try {
    const payload = {
      account_number: accountNumber.toString(),
      condition: {
        mood: journal.mood,
        conditions: journal.conditions,
        entry: journal.entry,
        lots: journal.lots,
        sl: journal.sl,
        rr: journal.rr,
        valuePerPoint: journal.valuePerPoint,
        equityAtEntry: journal.equityAtEntry,
        riskCash: journal.riskCash,
        riskPct: journal.riskPct,
        profitAtTP: journal.profitAtTP,
        lossAtSL: journal.lossAtSL
      },
      type: "pre_entry"
    };

    const response = await fetch(`https://ftmo-api-dev.buso.asia/api/v1/daily_behavioral_checklist&limit=3&page=1`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`Failed to save journal: ${response.status}`);
    }

    console.log('Pre-entry journal saved successfully');
  } catch (e) {
    console.error('Save journal failed', e);
    throw e;
  }
}

async function loadChecklistRange(trader: string, startISO: string, endISO: string, settings: RuleSettings): Promise<ChecklistDay[]> {
  // Replace with: GET /api/checklists/range?trader=...&start=YYYY-MM-DD&end=YYYY-MM-DD
  await delay(200);
  const days: string[] = [];
  let d = new Date(startISO + "T00:00:00Z");
  const end = new Date(endISO + "T00:00:00Z");
  for (; d <= end; d = new Date(d.getTime() + 86400000)) {
    const iso = d.toISOString().slice(0, 10);
    days.push(iso);
  }
  return days.map(iso => buildFakeDay(iso, trader, settings));
}

// Pure builder to help testing
function buildCsv(rows: any[]): string {
  if (!rows?.length) return "";
  const headers = Object.keys(rows[0]);
  const esc = (v: any) => {
    const s = String(v ?? "");
    if (/[",\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  };
  const lines = [headers.join(","), ...rows.map(r => headers.map(h => esc(r[h])).join(","))];
  return lines.join("\n");
}

export default function DailyChecklistHistory() {
  // ---- State for enhanced interface ----
  const [settings, setSettings] = useState<RuleSettings>({
    maxRiskPercent: 5,
    maxPositions: 5,
    maxLotsPerTrade: 1,
    maxSLPercent: 2,
    maxDailyDDPercent: 5,
    minRRAllowed: 1.5,
    allowedSessions: [
      { start: "07:00", end: "11:00", tz: "Asia/Ho_Chi_Minh", label: "VN" },
      { start: "19:00", end: "23:00", tz: "Asia/Ho_Chi_Minh", label: "VN" },
    ],
    violateOutsideSession: true,
    maxSLTPChangePercent: 10,
    requireFirstTradeGoal: true,
    requireJournalBeforeNewTrade: true,
  });
  const [journals, setJournals] = useState<Record<string, TradeJournalEntry[]>>({});
  const [trader, setTrader] = useState("trader_01");
  const [focusDate, setFocusDate] = useState(ymd(new Date()));
  const [rangeDays, setRangeDays] = useState(7); // last 7 days by default
  const [list, setList] = useState<ChecklistDay[]>([]);
  const [serverRules, setServerRules] = useState<APIRule[] | null>(null);
  const [apiRuleChecks, setApiRuleChecks] = useState<Record<string, RuleCheck>>({});
  const [apiRuleParams, setApiRuleParams] = useState<RuleParams>({});// Compare panel removed
  const [loading, setLoading] = useState(false);
  const printRef = useRef<HTMLDivElement>(null)

  const [plans, setPlans] = useState<Record<string, PreTradePlan | undefined>>({});

  const planForFocus = plans[focusDate];
  const { id } = useParams()
  const accountNumber = Number(id)

  const startISO = addDays(focusDate, -(rangeDays - 1));
  const endISO = focusDate;

  function removeJournalEntry(id: string) {
    setJournals(prev => ({ ...prev, [focusDate]: (prev[focusDate] || []).filter(x => x.id !== id) }));
  }

  function saveJournalEntry(e: TradeJournalEntry) {
    // Update local state immediately
    setJournals(prev => ({ ...prev, [focusDate]: [...(prev[focusDate] || []), e] }));
    // Also save to backend
    saveJournalToBackend(accountNumber, e).then(() => {
      // Reload journals from backend to get the latest data with IDs
      loadJournalsFromBackend(accountNumber).then(journalData => {
        const journalsRecord: Record<string, TradeJournalEntry[]> = {};
        journalData.forEach(journal => {
          const date = journal.createdAt ? journal.createdAt.split('T')[0] : focusDate;
          if (!journalsRecord[date]) journalsRecord[date] = [];
          journalsRecord[date].push(journal);
        });
        setJournals(journalsRecord);
      });
    }).catch(console.error);
  }

  async function handleLoadRules() {
    try {
      const rules = await fetchRulesFromBackend(accountNumber);
      setServerRules(rules);
      setSettings(prev => parseRulesToSettings(rules, prev));
    } catch (e) { console.warn(e); }
  }

  async function handleSaveSettings() {
    try { await saveSettingsToBackend(settings, serverRules); }
    catch (e) { console.warn(e); }
  }

  const listWithExtras = useMemo(() => {
    return list.map((d) => {
      // 1) Chuẩn hoá các rule mock
      let baseRules = d.rules.map(r => normalizeBuiltInRule(r, apiRuleParams, settings));
  
      // 2) Tính lại No Overtrade dựa trên tradesCount và limit từ API (fallback settings)
      const posLimit = apiRuleParams.no_overtrade?.max_positions ?? settings.maxPositions ?? 3;
      const idxNoOver = baseRules.findIndex(x => x.key === 'no_overtrade');
      if (idxNoOver >= 0) {
        const passNoOver = d.tradesCount <= posLimit;
        baseRules[idxNoOver] = {
          ...baseRules[idxNoOver],
          limit: posLimit,
          pass: passNoOver,
          level: passNoOver ? 'info' : 'warning',
          notes: passNoOver ? 'Position count OK' : `Too many positions: ${d.tradesCount}`,
        };
      }
  
      // 3) Overlay metadata từ API (title/desc/limit/notes/status) nhưng KHÔNG ghi đè pass đã tính từ dữ liệu ngày
      const merged = baseRules.map(r => {
        const api = apiRuleChecks[r.key];
        if (!api) return r;
  
        // Với các rule có thể tính từ dữ liệu (max_risk_percent, max_sl_percent, max_daily_dd, no_overtrade)
        // giữ pass của local; còn lại dùng pass theo API (passed/failed/not_executed)
        const keepLocalPass = ['max_risk_percent', 'max_sl_percent', 'max_daily_dd', 'no_overtrade'].includes(r.key);
        return {
          ...r,
          title: api.title ?? r.title,
          description: api.description ?? r.description,
          limit: api.limit ?? r.limit,
          notes: api.notes ?? r.notes,
          level: keepLocalPass ? r.level : api.level,
          pass: keepLocalPass ? r.pass : api.pass,
        };
      });
  
      // 4) Thêm các rule chỉ có ở API mà mock chưa có
      for (const [k, api] of Object.entries(apiRuleChecks)) {
        if (!merged.some(x => x.key === k)) merged.push(api);
      }
  
      // 5) RR declared & Journal như cũ, nhưng limit RR lấy từ API nếu có
      const plan = plans[d.date];
      const dayJournals = journals[d.date] || [];
      const minRR = apiRuleParams.min_rr_allowed ?? settings.minRRAllowed;
      const rrOk = !!plan && plan.rrTarget >= minRR && !!plan.mood && plan.plannedTrades > 0 &&
                   plan.plannedWindows.length > 0 && !!plan.expectedHighTime && !!plan.expectedLowTime;
  
      const rrRule: RuleCheck = {
        key: 'rr_target_declared',
        title: `RR Target Declared (≥ ${minRR})`,
        description: 'Must declare RR target/plan for first trade of the day',
        pass: settings.requireFirstTradeGoal ? rrOk : true,
        value: plan ? `RR ${plan.rrTarget}` : null,
        limit: minRR,
        level: rrOk ? 'info' : 'warning',
        notes: plan ? `${plan.plannedTrades} trades • ${plan.mood}` : 'RR target/plan not declared',
      };
  
      const journalRule: RuleCheck = {
        key: 'journal_before_new_trade',
        title: 'Journal before new trade',
        description: 'Must write journal before opening a new trade',
        pass: settings.requireJournalBeforeNewTrade ? dayJournals.length > 0 : true,
        value: dayJournals.length,
        limit: settings.requireJournalBeforeNewTrade ? 1 : 0,
        level: (settings.requireJournalBeforeNewTrade && dayJournals.length === 0) ? 'warning' : 'info',
        notes: dayJournals.length ? `${dayJournals.length} entries` : 'No pre-entry journal yet',
      };
  
      return { ...d, rules: [...merged, rrRule, journalRule] };
    });
  }, [list, plans, journals, settings, apiRuleChecks, apiRuleParams]);
  
  console.log(listWithExtras)
  console.log(focusDate)


  const getDataListWithExtras = async () => {
    const base = `/api/v1/trade-rules?account_number=${id}`;
    const [passed, failed, notExec] = await Promise.all([
      mixGetV1(`${base}&status=passed`),
      mixGetV1(`${base}&status=failed`),
      mixGetV1(`${base}&status=not_executed`),
    ]);
  
    const all: APIRule[] = [
      ...(passed?.data ?? []),
      ...(failed?.data ?? []),
      ...(notExec?.data ?? []),
    ];
  
    const checks: Record<string, RuleCheck> = {};
    const params: RuleParams = {};
  
    all.forEach((r) => {
      const key = normalizeApiRuleKey(r.name);
      checks[key] = buildRuleCheckFromApi(r);
      switch (key) {
        case 'max_risk_percent':
          params.max_risk_percent = Number(r.condition?.max_risk_percent);
          break;
        case 'max_sl_percent':
          params.max_sl_percent = Number(r.condition?.max_sl_percent);
          break;
        case 'max_daily_dd':
          params.max_daily_dd = Number(r.condition?.max_dd_percent);
          break;
        case 'no_overtrade':
          params.no_overtrade = {
            max_positions: Number(r.condition?.max_positions),
            max_lots_per_trade: Number(r.condition?.max_lots_per_trade),
          };
          break;
        case 'rr_target_declared':
          params.min_rr_allowed = Number(r.condition?.min_rr_allowed);
          break;
        case 'session_allowed':
          params.sessions = r.condition?.allowed_sessions;
          params.violate_outside_session = !!r.condition?.violate_outside_session;
          break;
        case 'max_sl_tp_change_percent':
          params.max_sl_tp_change_percent = Number(r.condition?.max_sl_tp_change_percent);
          break;
      }
    });
  
    setApiRuleChecks(checks);
    setApiRuleParams(params);
  };
  

  useEffect(() => {
    getDataListWithExtras()
  }, [])

  // ---- Mock data for legacy interface ----
  const user = { name: "Alex Nguyen", level: "Disciplined" };
  const today = new Date().toISOString().slice(0, 10);
  const passRate7 = [62, 71, 78, 74, 81, 68, 72];
  const dd7 = [2.1, 1.3, 3.2, 2.6, 1.9, 2.4, 1.6];

  const daily = {
    compliance: 0.72,
    trades: 8,
    maxDD: 0.025,
  };

  // ---- Enhanced interface logic ----
  useEffect(() => {
    setLoading(true);
    loadChecklistRange(trader, startISO, endISO, settings)
      .then(setList)
      .finally(() => setLoading(false));
  }, [trader, startISO, endISO]);

  // compare loaders removed

  const currentDay = useMemo(() => list.find(d => d.date === focusDate) || null, [list, focusDate]);

  const equityForFocus = currentDay?.equityOpen ?? 10000;

  // Aggregate compliance in range
  const summary = useMemo(() => {
    if (!list.length) return { passRate: 0, days: 0 };
    const rates = list.map(d => d.rules.filter(r => r.pass).length / d.rules.length);
    const avg = rates.reduce((a, b) => a + b, 0) / rates.length;
    return { passRate: avg, days: list.length };
  }, [list]);

  const exportRows = useMemo(() => {
    return list.map(d => ({
      date: d.date,
      trader: d.trader,
      trades: d.tradesCount,
      ddPercent: d.ddPercent,
      passRate: Math.round(100 * (d.rules.filter(r => r.pass).length / d.rules.length))
    }));
  }, [list]);

  // ========== Lightweight runtime tests (never block UI) ==========
  useEffect(() => {
    try {
      const csv = buildCsv([
        { a: "plain", b: "x" },
        { a: "has,comma", b: "multi\nline" },
        { a: 'quote "q"', b: "ok" },
      ]);
      console.assert(csv.split("\n").length === 4, "CSV should have header + 3 rows");
      console.assert(csv.includes('"has,comma"'), "Comma field must be quoted");
      console.assert(csv.includes('"quote ""q"""'), "Quotes must be doubled when quoted");
    } catch (e) {
      console.warn("CSV self-test failed", e);
    }
  }, []);

  const [isDown, setIsDown] = useState<boolean>(false)
  const journalsForFocus = journals[focusDate] || [];

  const handleDownloadPdf = () => {
    setIsDown(true)
    const element = printRef.current;
    const options = {
      filename: 'checklist-history.pdf',
      overrideWidth: 1200,
      // jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    };

    domToPdf(element, options, () => {
      setIsDown(false)
    });
  };


  useEffect(() => {
    handleLoadRules()
  }, [])

  return (
    <div id="printArea" ref={printRef} className="mx-auto max-w-6xl p-4 space-y-4 bg-white">
      {/* HEADER */}
      <header className="rounded-2xl border border-gray-200 bg-gray-50 p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-[220px]">
            <p className="text-gray-600 text-sm">Trader: <span className="font-medium">{user.name}</span> • Date: {today}</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge tone="success">Level: {user.level}</Badge>
            <Badge tone="neutral">Compliance Today: {(daily.compliance * 100).toFixed(0)}%</Badge>
            <Button onClick={handleDownloadPdf} style={{ opacity: isDown ? '0.3' : '1', pointerEvents: isDown ? 'none' : 'all', cursor: isDown ? 'not-allowed' : 'pointer' }}><Download className="w-4 h-4" />Export PDF</Button>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
          <HeaderStat label="Pass rate (7d)">
            <div className="flex items-end gap-3">
              <span className="text-emerald-600 font-medium">{passRate7[passRate7.length - 1]}%</span>
              <Sparkline data={passRate7} height={36} />
            </div>
          </HeaderStat>
          <HeaderStat label="Max DD% (7d)">
            <div className="flex items-end gap-3">
              <span className="text-gray-800 font-medium">{dd7[dd7.length - 1]}%</span>
              <Sparkline data={dd7} height={36} strokeClass="stroke-red-500" />
            </div>
          </HeaderStat>
          <HeaderStat label="Trades today">
            <span className="text-gray-800 font-medium">{daily.trades}</span>
          </HeaderStat>
        </div>
      </header>

      {/* PRE‑TRADE PLAN + SETTINGS */}
      <LegacyCard title="Rule Settings">
        <RuleSettingsForm
          value={settings}
          onChange={setSettings}
        />
        <div className="mt-3 flex gap-2">
          <Button className="bg-indigo-600 border-indigo-600 hover:bg-indigo-700" onClick={handleSaveSettings}>Save</Button>
        </div>
      </LegacyCard>

      <LegacyCard title="Pre‑Trade Plan">
        <PreTradePlanForm
          settings={settings}
          value={planForFocus}
          onSave={(p) => { setPlans(prev => ({ ...prev, [focusDate]: p })); savePlanToBackend(accountNumber, focusDate, p).catch(console.error); }}
        />
      </LegacyCard>

      <LegacyCard title="Pre‑Entry Journal">
        <PreEntryJournalForm
          dateISO={focusDate}
          equity={equityForFocus}
          settings={settings}
          onSave={saveJournalEntry}
        />
        {journalsForFocus.length > 0 && (
          <div className="mt-3">
            <h4 className="text-sm font-semibold text-gray-900 mb-2">History</h4>
            <div className="space-y-2">
              {journalsForFocus.map(j => (
                <Card key={j.id} className="border border-gray-200">
                  <CardContent>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-sm text-gray-700"><span className="font-medium">{new Date(j.createdAt).toLocaleTimeString()} • Mood:</span> {j.mood}</div>
                        <div className="text-xs text-gray-500 mt-1">{j.conditions}</div>
                        <div className="text-xs text-gray-700 mt-2">Entry <span className="font-mono">{j.entry}</span> • SL <span className="font-mono">{j.sl}</span> • Lots <span className="font-mono">{j.lots}</span> • RR <span className="font-mono">{j.rr}</span></div>
                        <div className="text-xs text-gray-700">Risk≈ <span className="font-mono">{(j.riskCash ?? 0).toFixed(2)}</span> ({(j.riskPct ?? 0).toFixed(2)}%) • TP P/L≈ <span className="font-mono">{(j.profitAtTP ?? 0).toFixed(2)}</span> • SL P/L≈ <span className="font-mono">{(j.lossAtSL ?? 0).toFixed(2)}</span></div>
                      </div>
                      <Button onClick={() => removeJournalEntry(j.id)} className="text-rose-600 hover:text-rose-700"><Trash2 className="w-4 h-4" />Delete</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </LegacyCard>

      {/* MAIN CONTROLS */}
      <div className="grid grid-cols-1 gap-4">
        <Card>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-3 items-center">
              <div className="col-span-1">
                <label className="text-xs text-gray-500">Trader</label>
                <div className="mt-1 flex gap-2">
                  <input value={trader} onChange={e => setTrader((e.target as HTMLInputElement).value)} placeholder="trader id" className="w-full px-3 py-2 rounded-xl border border-gray-200" />
                </div>
              </div>
              <div className="col-span-1">
                <label className="text-xs text-gray-500">Focus date</label>
                <div className="mt-1 flex items-center gap-2">
                  <input type="date" className="px-3 py-2 rounded-xl border border-gray-200 w-full" value={focusDate} onChange={e => setFocusDate((e.target as HTMLInputElement).value)} />
                </div>
              </div>
              <div className="col-span-1 flex flex-col" style={{ display: 'flex' }}>
                <label className="text-xs text-gray-500">Range</label>
                <select value={rangeDays} onChange={e => setRangeDays(parseInt((e.target as HTMLSelectElement).value))} className="mt-1 px-3 py-2 rounded-xl border border-gray-200 mt-[10px] h-[42px]">
                  <option value={7}>Last 7 days</option>
                  <option value={14}>Last 14 days</option>
                  <option value={30}>Last 30 days</option>
                  <option value={60}>Last 60 days</option>
                </select>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="text-sm text-gray-600 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4" />
                {loading ? "Loading…" : `${summary.days} days, avg pass rate ${Math.round(summary.passRate * 100)}%`}
              </div>
              <div className="flex gap-2">
                <Button onClick={() => setFocusDate(addDays(focusDate, -1))}><ChevronLeft className="w-4 h-4" />Prev</Button>
                <Button onClick={() => setFocusDate(addDays(focusDate, +1))}><ChevronRight className="w-4 h-4" />Next</Button>
                <Button onClick={() => setFocusDate(ymd(new Date()))}><RefreshCw className="w-4 h-4" />Today</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* CURRENT DAY */}
      <div className="space-y-3">
        {settings.requireFirstTradeGoal && !planForFocus && (
          <Card>
            <CardContent>
              <div className="text-sm text-amber-700">⚠️ You haven't declared RR target/plan for {fmt(new Date(focusDate + "T00:00:00Z"))}. Complete the form above before your first trade.</div>
            </CardContent>
          </Card>
        )}

        {currentDay ? (
          <DayChecklistCard day={currentDay} />
        ) : (
          <Card><CardContent>No data for {fmt(new Date(focusDate + "T00:00:00Z"))}</CardContent></Card>
        )}
      </div>

      {/* OVERVIEW TABLE */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="font-medium">Overview</div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="min-w-[800px] w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500">
                  <th className="py-2 pr-4">Date</th>
                  <th className="py-2 pr-4">Trades</th>
                  <th className="py-2 pr-4">Pass rate</th>
                  <th className="py-2 pr-4">DD%</th>
                  <th className="py-2 pr-4">Max Risk</th>
                  <th className="py-2 pr-4">No Overtrade</th>
                  <th className="py-2 pr-4">SL Required</th>
                  <th className="py-2 pr-4">Max SL</th>
                  <th className="py-2 pr-4">RR Declared</th>
                  <th className="py-2 pr-4">Journal</th>
                </tr>
              </thead>
              <tbody>
                {listWithExtras.map(d => {
                  const passRate = Math.round(100 * (d.rules.filter(r => r.pass).length / d.rules.length));
                  const get = (k: string) => d.rules.find(x => x.key === k);
                  return (
                    <tr key={d.date} className="border-t border-gray-100 hover:bg-gray-50 cursor-pointer" onClick={() => setFocusDate(d.date)}>
                      <td className="py-2 pr-4">{fmt(new Date(d.date + "T00:00:00Z"))}</td>
                      <td className="py-2 pr-4">{d.tradesCount}</td>
                      <td className="py-2 pr-4 font-medium">{passRate}%</td>
                      <td className={`py-2 pr-4 ${d.ddPercent && d.ddPercent >= 3 ? 'text-rose-600 font-medium' : 'text-gray-700'}`}>{d.ddPercent?.toFixed(1)}%</td>
                      <td className="py-2 pr-4">{get("max_risk_percent")?.pass ? "✓" : "✗"}</td>
                      <td className="py-2 pr-4">{get("no_overtrade")?.pass ? "✓" : "✗"}</td>
                      <td className="py-2 pr-4">{get("stop_loss_required")?.pass ? "✓" : "✗"}</td>
                      <td className="py-2 pr-4">{get("max_sl_percent")?.pass ? "✓" : "✗"}</td>
                      <td className="py-2 pr-4">{get("rr_target_declared")?.pass ? "✓" : "✗"}</td>
                      <td className="py-2 pr-4">{get("journal_before_new_trade")?.pass ? "✓" : "✗"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="text-xs text-gray-500">Tip: Replace mock loaders with your backend endpoints. See comments in code.</div>
    </div>
  );
}

async function savePlanToBackend(accountNumber: number, dateISO: string, plan: PreTradePlan) {
  try {
    // await fetch(`/api/pretrade-plans`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ account_number: accountNumber, date: dateISO, plan }) });

    const res = await mixPostV1('/api/pretrade-plans', {
      account_number: accountNumber,
      date: dateISO, plan
    })
  } catch (e) { console.warn('Save plan failed', e); }
}

// ========================= New Components =========================
const DayRuleRow: React.FC<{ rc: RuleCheck }> = ({ rc }) => (
  <div className="flex items-start justify-between gap-3 py-1.5">
    <div className="min-w-0">
      <div className="font-medium text-gray-900 truncate">{rc.title}</div>
      {rc.notes && <div className="text-xs text-gray-500 mt-0.5">{rc.notes}</div>}
    </div>
    <div className={`text-xs px-2.5 py-1 rounded-full border whitespace-nowrap ${badgeColor(rc.pass, rc.level)}`}>
      {rc.pass ? "PASS" : (rc.level === "error" ? "ERROR" : "WARN")}
      {rc.value != null && <span className="ml-2 text-gray-700">{String(rc.value)}{rc.limit ? ` / ${rc.limit}` : ``}</span>}
    </div>
  </div>
);

const DayChecklistCard: React.FC<{ day: ChecklistDay }> = ({ day }) => {
  const passed = day.rules.filter(r => r.pass).length;
  const rate = passed / day.rules.length;
  return (
    <Card className="w-full">
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
          <Card className="p-3">
            <div className="text-xs text-gray-500">Compliance</div>
            <div className="text-xl font-semibold">{pct(rate)}</div>
            <div className="text-xs text-gray-500 mt-1">{passed}/{day.rules.length} rules passed</div>
          </Card>
          <Card className="p-3">
            <div className="text-xs text-gray-500">Trades</div>
            <div className="text-xl font-semibold">{day.tradesCount}</div>
            <div className="text-xs text-gray-500 mt-1">Today</div>
          </Card>
          <Card className="p-3">
            <div className="text-xs text-gray-500">Max Drawdown (day)</div>
            <div className={`text-xl font-semibold ${day.ddPercent && day.ddPercent >= 3 ? 'text-rose-600' : 'text-gray-900'}`}>{day.ddPercent?.toFixed(1)}%</div>
            <div className="text-xs text-gray-500 mt-1">Reset threshold 3%</div>
          </Card>
        </div>
        <div className="divide-y">
          {day.rules.map(r => <DayRuleRow key={r.key} rc={r} />)}
        </div>
      </CardContent>
    </Card>
  );
};