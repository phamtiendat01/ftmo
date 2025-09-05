import React, { useEffect, useMemo, useRef, useState } from "react";
import type { PropsWithChildren, ButtonHTMLAttributes, HTMLAttributes } from "react";
import { Minus, XCircle, ChevronLeft, ChevronRight, Download, SlidersHorizontal, RefreshCw, Trash2, CheckCircle } from "lucide-react";
import domToPdf from "dom-to-pdf";
import { mixGetV1 } from "services/mixin";
import { useParams } from "react-router-dom";
import { API_URL } from "env";
import './style.scss'
import Sparkline from "./components/Sparkline";
import Badge from "./components/Badge";
import HeaderStat from "./components/HeaderStat";
import LegacyCard from "./components/LegacyCard";
import RuleSettingsForm from "./components/RuleSettingsForm";
import PreTradePlanForm from "./components/PreTradePlanForm";
import PreEntryJournalForm from "./components/PreEntryJournalForm";
import fetchRulesFromBackend from "./components/FetchRulesFromBackend";
import parseRulesToSettings from "./components/ParseRulesToSettings";
import saveSettingsToBackend from "./components/SaveSettingsToBackend";

type WithClassName = { className?: string };
const Button: React.FC<PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement> & WithClassName>> = ({ className = "", children, ...props }) => (
  <button className={`inline-flex items-center gap-2 px-4 py-3 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 bg-white border border-gray-200 text-gray-800 hover:bg-gray-50 hover:border-gray-300 font-medium ${className}`} {...props}>
    {children}
  </button>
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

type ApiRuleStatus = 'passed' | 'failed' | 'not_executed';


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

type RuleCheck = {
  key: string;
  title: string;
  description?: string;
  pass: boolean;
  level?: "info" | "warning" | "error";
  value?: number | string | null;
  limit?: number | string | null;
  notes?: string;
  /** NEW: trạng thái hiển thị theo API */
  status?: ApiRuleStatus;
};

export type APIRule = {
  id: number;
  account_number: number;
  name: string;
  description?: string;
  condition: any;
  created_at?: string;
  updated_at?: string;
};

export type RuleSession = { start: string; end: string; tz: string; label?: string };
export type RuleSettings = {
  maxRiskPercent: number;
  maxPositions: number;
  maxLotsPerTrade: number;
  maxSLPercent: number;
  maxDailyDDPercent: number;
  minRRAllowed: number;
  allowedSessions: RuleSession[];
  violateOutsideSession: boolean;
  maxSLTPChangePercent: number;
  requireFirstTradeGoal: boolean;
  requireJournalBeforeNewTrade: boolean;
};

type ChecklistDay = {
  date: string; // YYYY-MM-DD
  trader: string;
  equityOpen?: number;
  equityClose?: number;
  ddPercent?: number;
  journalUrl?: string | null;
  rules: RuleCheck[];
  tradesCount: number;
};

export type PreTradePlan = {
  mood: string;
  plannedTrades: number;
  plannedWindows: { start: string; end: string; label?: string }[];
  expectedHighTime?: string;
  expectedLowTime?: string;
  rrTarget: number;
  notes?: string;
  submittedAt: string;
};

export type TradeJournalEntry = {
  id: string;
  createdAt: string;
  mood: "Calm" | "Focused" | "Anxious" | "Euphoric" | "Stressed";
  conditions: string;
  entry: number;
  lots: number;
  sl: number;
  rr: number;
  valuePerPoint: number;
  equityAtEntry?: number;
  riskCash?: number;
  riskPct?: number;
  profitAtTP?: number;
  lossAtSL?: number;
};

/* ---------------- Utils ---------------- */
function countTradesOn(dateISO: string, journalMap: Record<string, TradeJournalEntry[]>): number {
  return journalMap?.[dateISO]?.length ?? 0;
}

function calcStatusPassRate(rules: RuleCheck[]): { pct: number; passed: number; total: number } {
  const relevant = rules.filter(r => r.status === "passed" || r.status === "failed");
  const passed = relevant.filter(r => r.status === "passed").length;
  const total = relevant.length;
  const pct = total ? Math.round((passed / total) * 100) : 0;
  return { pct, passed, total };
}


function fmt(date: Date) {
  return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "2-digit" });
}
function ymd(d: Date) { return d.toISOString().slice(0, 10); }
function addDays(iso: string, n: number) { const d = new Date(iso + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return ymd(d); }
const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

/* ---------------- Fake data builder (giữ nguyên tính năng cũ) ---------------- */
function rng(seed: number) { let x = seed || 123456789; return () => { x ^= x << 13; x ^= x >> 17; x ^= x << 5; return (x >>> 0) / 4294967296; }; }

function buildFakeDay(dateISO: string, trader: string, settings: RuleSettings): ChecklistDay {
  const base = parseInt(dateISO.replace(/-/g, ""), 10) + trader.length * 97;
  const r = rng(base);
  const trades = Math.floor(r() * 5); // 0..4
  const riskPerTrade = Math.round((r() * 3 + 0.2) * 10) / 10; // 0.2..3.2%
  const dd = Math.round((r() * 6) * 10) / 10; // 0..6%
  const hasJournal = r() > 0.3;
  const allHaveSL = r() > 0.15;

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
      value: `${riskyToStr(riskPerTrade)}`,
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
function riskyToStr(n: number) { return `${n}%`; }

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

    const response = await fetch(`${API_URL}/api/v1/daily_behavioral_checklist&limit=3&page=1`, {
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
  await delay(150);
  const days: string[] = [];
  let d = new Date(startISO + "T00:00:00Z");
  const end = new Date(endISO + "T00:00:00Z");
  for (; d <= end; d = new Date(d.getTime() + 86400000)) {
    days.push(d.toISOString().slice(0, 10));
  }
  return days.map(iso => buildFakeDay(iso, trader, settings));
}

function normalizeApiRuleKey(name: string): string {
  const n = name.trim().toLowerCase();
  if (n.includes("max risk")) return "max_risk_percent";
  if (n.includes("no overtrade")) return "no_overtrade";
  if (n.includes("stop loss required")) return "stop_loss_required";
  if (/\bmax\s*sl\b/.test(n)) return "max_sl_percent";
  if (n.includes("max daily dd")) return "max_daily_dd";
  if (n.includes("rr target declared") || n.includes("pre-trade journal")) return "rr_target_declared";
  if (n.includes("allowed trading sessions")) return "session_allowed";
  if (n.includes("first trade must have goal")) return "first_trade_goal";
  if (n.includes("max sl/tp change")) return "max_sl_tp_change_percent";
  // fallback: biến mọi ký tự không phải a-z0-9 thành _
  return n.replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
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

function buildRuleCheckFromApi(r: APIRule): RuleCheck {
  const key = normalizeApiRuleKey(r.name);
  const status = (r.condition?.status ?? "not_executed") as ApiRuleStatus;
  const level: RuleCheck["level"] = status === "failed" ? "error" : status === "passed" ? "info" : "warning";
  const limit: RuleCheck["limit"] = (() => {
    switch (key) {
      case "max_risk_percent": return `${r.condition?.max_risk_percent}%`;
      case "max_sl_percent": return `${r.condition?.max_sl_percent}%`;
      case "max_daily_dd": return `${r.condition?.max_dd_percent}%`;
      case "no_overtrade":
        return `${r.condition?.max_positions} positions${r.condition?.max_lots_per_trade ? `, ${r.condition.max_lots_per_trade} lot/trade` : ""}`;
      case "rr_target_declared": return r.condition?.require_rr_declared;
      case "max_sl_tp_change_percent": return `${r.condition?.max_sl_tp_change_percent}%`;
      default: return null;
    }
  })();
  const notes = key === "session_allowed"
    ? (r.condition?.allowed_sessions || [])
      .map((s: any) => `${s.label || ""} ${s.start}-${s.end} (${s.tz})`)
      .join("; ")
    : undefined;

  return {
    key,
    title: r.name,
    description: r.description,
    pass: status === "passed",
    level,
    limit,
    notes,
    status,
  };
}


function StatusIcon({ status }: { status?: ApiRuleStatus | "not_excuted" }) {
  const s: ApiRuleStatus =
    (status ?? "not_executed") === "not_excuted"
      ? "not_executed"
      : ((status ?? "not_executed") as ApiRuleStatus);

  const map = {
    passed: {
      Icon: CheckCircle,
      ring: "ring-emerald-200",
      bg: "bg-emerald-50",
      iconCls: "text-emerald-700",
      title: "passed",
    },
    failed: {
      Icon: XCircle,
      ring: "ring-rose-200",
      bg: "bg-rose-50",
      iconCls: "text-rose-700",
      title: "failed",
    },
    not_executed: {
      Icon: Minus,
      ring: "ring-gray-200",
      bg: "bg-gray-50",
      iconCls: "text-gray-500",
      title: "not_executed",
    },
  } as const;

  const { Icon, ring, bg, iconCls, title } = map[s];

  return (
    <span
      className={`inline-flex items-center justify-center w-6 h-6 rounded-full ring-1 ${bg} ${ring}`}
      title={title}
      aria-label={title}
    >
      <Icon className={`w-3.5 h-3.5 ${iconCls}`} strokeWidth={3} />
    </span>
  );
}



/* ---------------- Main ---------------- */
export default function DailyChecklistHistory() {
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
  const [rangeDays, setRangeDays] = useState(7);
  const [list, setList] = useState<ChecklistDay[]>([]);
  const [serverRules, setServerRules] = useState<APIRule[] | null>(null);
  const [loading, setLoading] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  const [plans, setPlans] = useState<Record<string, PreTradePlan | undefined>>({});

  const planForFocus = plans[focusDate];

  const [apiRuleDefaults, setApiRuleDefaults] = useState<Record<string, RuleCheck>>({});
  const [apiRuleByDate, setApiRuleByDate] = useState<Record<string, Record<string, RuleCheck>>>({});

  const { id } = useParams();
  const accountNumber = Number(id);
  const startISO = addDays(focusDate, -(rangeDays - 1));
  const endISO = focusDate;

  const RULE_COLUMNS: { key: string; label: string }[] = [
    { key: "max_risk_percent", label: "Max Risk" },
    { key: "no_overtrade", label: "No Overtrade" },
    { key: "stop_loss_required", label: "SL Required" },
    { key: "max_sl_percent", label: "Max SL" },
    { key: "max_daily_dd", label: "Max Daily DD" },
    { key: "rr_target_declared", label: "Pre-Trade Journal" },
    { key: "session_allowed", label: "Sessions" },
    { key: "first_trade_goal", label: "First Trade Goal" },
    { key: "max_sl_tp_change_percent", label: "SL/TP Change" }
  ];

  /* ---------- Data loaders ---------- */
  useEffect(() => {
    setLoading(true);
    loadChecklistRange(trader, startISO, endISO, settings).then(setList).finally(() => setLoading(false));
  }, [trader, startISO, endISO]);

  useEffect(() => { void fetchApiStatuses(); }, [id]);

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
  async function fetchApiStatuses() {
    try {
      const base = `/api/v1/trade-rules?account_number=${id}`;

      // 1) Mặc định not_executed
      const notExecRes = await mixGetV1(`${base}&status=not_executed`);
      const notExecArr: APIRule[] = (notExecRes?.data ?? []) as APIRule[];
      const defaults: Record<string, RuleCheck> = {};
      notExecArr.forEach((r) => {
        defaults[buildRuleCheckFromApi(r).key] = buildRuleCheckFromApi(r);
      });

      // 2) Executed theo ngày
      const executedRes = await mixGetV1(`${base}&status_not=not_executed`);
      const executedArr: APIRule[] = (executedRes?.data ?? []) as APIRule[];
      const byDate: Record<string, Record<string, RuleCheck>> = {};
      const toDay = (s?: string) => (s ? new Date(s).toISOString().slice(0, 10) : "");

      executedArr.forEach((r) => {
        const day = toDay(r.created_at);
        if (!day) return;
        if (!byDate[day]) byDate[day] = {};
        const rc = buildRuleCheckFromApi(r); // rc.status: 'passed' | 'failed'
        byDate[day][rc.key] = rc;
      });

      setApiRuleDefaults(defaults);
      setApiRuleByDate(byDate);
    } catch (err) {
      console.warn("fetchApiStatuses error", err);
    }
  }
  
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
  };

  useEffect(() => {
    getDataListWithExtras()
  }, [])

  // ---- Mock data for legacy interface ----
  const getLocalData = localStorage.getItem('user')
  let fullname

  if (getLocalData) {
    const handledData = JSON.parse(getLocalData)
    fullname = handledData.first_name && handledData.last_name ? handledData.first_name + ' ' + handledData.last_name : null
  }
  const user = { name: fullname ? fullname : '', level: "Disciplined" };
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
  /* ---------- Merge API status → từng ngày ---------- */
  const listWithApiStatus: ChecklistDay[] = useMemo(() => {
    return list.map((d) => {
      // chuẩn hoá 3 rule mock có limit cố định để hiển thị đúng tiêu đề/limit
      const normalizeLimit = (r: RuleCheck): RuleCheck => {
        const parseNum = (v: any) => (typeof v === "string" ? parseFloat(v.replace("%", "")) : Number(v));
        if (r.key === "max_risk_2_percent") {
          const limit = getLimitNum("max_risk_percent");
          const v = parseNum(r.value);
          const pass = Number.isFinite(v) ? v <= limit : r.pass;
          return { ...r, key: "max_risk_percent", title: `Max Risk ${limit}%`, limit: `${limit}%`, pass };
        }
        if (r.key === "max_sl_0_5_percent") {
          const limit = getLimitNum("max_sl_percent");
          const v = parseNum(r.value);
          const pass = Number.isFinite(v) ? v <= limit : r.pass;
          return { ...r, key: "max_sl_percent", title: `Max SL ${limit}%`, limit: `${limit}%`, pass };
        }
        if (r.key === "max_daily_dd") {
          const limit = getLimitNum("max_daily_dd");
          const v = parseNum(r.value);
          const pass = Number.isFinite(v) ? v <= limit : r.pass;
          return { ...r, title: `Max Daily DD ${limit}%`, limit: `${limit}%`, pass };
        }
        return r;
      };

      const getLimitNum = (key: string) => {
        const meta = apiRuleByDate[d.date]?.[key] || apiRuleDefaults[key];
        if (!meta?.limit) return ({
          max_risk_percent: 5,
          max_sl_percent: 2,
          max_daily_dd: 5,
        } as any)[key] ?? null;
        if (typeof meta.limit === "string" && meta.limit.endsWith("%")) return Number(meta.limit.slice(0, -1));
        return Number(meta.limit);
      };

      // a) chuẩn hoá bộ rule của ngày
      let rules = d.rules.map(normalizeLimit);

      // b) thêm các rule có trong API nhưng chưa có trong mock
      Object.keys(apiRuleDefaults).forEach((key) => {
        if (!rules.some((r) => r.key === key)) {
          rules.push(apiRuleDefaults[key]);
        }
      });

      // c) gắn status theo API cho TỪNG RULE của ngày:
      // - nếu ngày trùng với created_at trong executed → dùng status (passed/failed)
      // - nếu không có → mặc định not_executed
      rules = rules.map((r) => {
        const metaForDay = apiRuleByDate[d.date]?.[r.key]; // executed tại ngày đó
        const defaultMeta = apiRuleDefaults[r.key];
        const showMeta = metaForDay || defaultMeta; // lấy title/desc/limit/notes từ meta
        const status: ApiRuleStatus = metaForDay?.status || "not_executed";
        return {
          ...r,
          title: showMeta?.title || r.title,
          description: showMeta?.description || r.description,
          limit: showMeta?.limit ?? r.limit,
          notes: showMeta?.notes ?? r.notes,
          status, // <-- hiển thị text
          // pass vẫn giữ để tính compliance nội bộ; có thể tách nếu muốn
        };
      });

      // d) Rule "Pre-Trade Journal" lấy status từ API nếu có key rr_target_declared trong ngày
      //    nếu không có -> not_executed (chỉ hiển thị text)
      const rrKey = "rr_target_declared";
      if (!rules.some(r => r.key === rrKey)) {
        rules.push(apiRuleDefaults[rrKey] ?? {
          key: rrKey,
          title: "RR Target Declared",
          pass: false,
          status: "not_executed",
        });
      }
      // sau đó mới override trạng thái theo ngày:
      rules = rules.map(r =>
        r.key === rrKey
          ? { ...r, status: (apiRuleByDate[d.date]?.[rrKey]?.status as ApiRuleStatus) || "not_executed" }
          : r
      );

      return { ...d, rules };
    });
  }, [list, apiRuleDefaults, apiRuleByDate, settings.minRRAllowed]);

  const currentDay = useMemo(() => listWithApiStatus.find((d) => d.date === focusDate) || null, [listWithApiStatus, focusDate]);


  /* ---------- Journal (giữ chức năng cũ) ---------- */
  function removeJournalEntry(id: string) {
    setJournals((prev) => ({ ...prev, [focusDate]: (prev[focusDate] || []).filter((x) => x.id !== id) }));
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
          lossAtSL: journal.lossAtSL,
        },
        type: "pre_entry",
      };
      await fetch(`${API_URL}/api/v1/daily_behavioral_checklist&limit=3&page=1`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (e) {
      console.error("Save journal failed", e);
    }
  }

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

  function saveJournalEntry(e: TradeJournalEntry) {
    setJournals((prev) => ({ ...prev, [focusDate]: [...(prev[focusDate] || []), e] }));
    saveJournalToBackend(accountNumber, e).catch(console.error);
  }

  /* ---------- Export PDF ---------- */
  const [isDown, setIsDown] = useState<boolean>(false);
  const journalsForFocus = journals[focusDate] || [];



  useEffect(() => {
    handleLoadRules()
  }, [])
  const handleDownloadPdf = () => {
    setIsDown(true);
    const element = printRef.current;
    const options = { filename: "checklist-history.pdf", overrideWidth: 1200 };
    if (!element) return;
    domToPdf(element, options, () => setIsDown(false));
  };

  /* ---------- UI ---------- */
  return (
    <div id="printArea" ref={printRef} className="mx-auto max-w-6xl p-4 space-y-4 bg-white overflow-x-hidden max-w-full">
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
          onSave={(p) => { setPlans(prev => ({ ...prev, [focusDate]: p })); }}
        />
      </LegacyCard>

      <LegacyCard title="Pre‑Entry Journal">
        <PreEntryJournalForm
          dateISO={focusDate}
          equity={currentDay?.equityOpen || 10000}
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
          <Card>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                <Card className="p-3">
                  <div className="text-xs text-gray-500">Compliance</div>
                  {(() => {
                    const { pct, passed, total } = calcStatusPassRate(currentDay.rules);
                    return (
                      <>
                        <div className="text-xl font-semibold">{pct}%</div>
                        <div className="text-xs text-gray-500 mt-1">
                          {passed}/{total} rules passed
                        </div>
                      </>
                    );
                  })()}
                </Card>
                <Card className="p-3">
                  <div className="text-xs text-gray-500">Trades</div>
                  <div className="text-xl font-semibold">
                    {countTradesOn(currentDay.date, journals) || currentDay.tradesCount || 0}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">Today</div>
                </Card>
                <Card className="p-3">
                  <div className="text-xs text-gray-500">Max Drawdown (day)</div>
                  <div className={`text-xl font-semibold ${currentDay.ddPercent && currentDay.ddPercent >= 3 ? "text-rose-600" : "text-gray-900"}`}>{currentDay.ddPercent?.toFixed(1)}%</div>
                  <div className="text-xs text-gray-500 mt-1">Reset threshold 3%</div>
                </Card>
              </div>

              <div className="divide-y">
                {currentDay.rules.map((rc) => (
                  <div key={rc.key} className="flex items-start justify-between gap-3 py-1.5">
                    <div className="min-w-0">
                      <div className="font-medium text-gray-900 truncate">{rc.title}</div>
                      {rc.notes && <div className="text-xs text-gray-500 mt-0.5">{rc.notes}</div>}
                    </div>
                    <div className="flex items-center gap-2">
                      {rc.value != null && (
                        <span className="text-xs text-gray-600">
                          {String(rc.value)}
                          {rc.limit ? ` / ${rc.limit}` : ``}
                        </span>
                      )}
                      <StatusIcon status={rc.status} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card><CardContent>No data for {fmt(new Date(focusDate + "T00:00:00Z"))}</CardContent></Card>
        )}
      </div>

      {/* OVERVIEW TABLE */}
      {/* Controls */}
      <Card>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-3 items-center">
            <div>
              <label className="text-xs text-gray-500">Trader</label>
              <input value={trader} onChange={(e) => setTrader((e.target as HTMLInputElement).value)} placeholder="trader id" className="w-full mt-1 px-3 py-2 rounded-xl border border-gray-200" />
            </div>
            <div>
              <label className="text-xs text-gray-500">Focus date</label>
              <input type="date" className="w-full mt-1 px-3 py-2 rounded-xl border border-gray-200" value={focusDate} onChange={(e) => setFocusDate((e.target as HTMLInputElement).value)} />
            </div>
            <div>
              <label className="text-xs text-gray-500">Range</label>
              <select value={rangeDays} onChange={(e) => setRangeDays(parseInt((e.target as HTMLSelectElement).value))} className="w-full mt-1 px-3 py-2 rounded-xl border border-gray-200">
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
              <Button onClick={handleDownloadPdf} style={{ opacity: isDown ? 0.5 : 1, pointerEvents: isDown ? "none" : "auto" }}>
                <Download className="w-4 h-4" /> Export PDF
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current day quick cards */}
      {currentDay ? (
        <Card>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
              <Card className="p-3">
                <div className="text-xs text-gray-500">Compliance</div>
                {(() => {
                  const { pct, passed, total } = calcStatusPassRate(currentDay.rules);
                  return (
                    <>
                      <div className="text-xl font-semibold">{pct}%</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {passed}/{total} rules passed
                      </div>
                    </>
                  );
                })()}
              </Card>
              <Card className="p-3">
                <div className="text-xs text-gray-500">Trades</div>
                <div className="text-xl font-semibold">
                  {countTradesOn(currentDay.date, journals) || currentDay.tradesCount || 0}
                </div>
                <div className="text-xs text-gray-500 mt-1">Today</div>
              </Card>
              <Card className="p-3">
                <div className="text-xs text-gray-500">Max Drawdown (day)</div>
                <div className={`text-xl font-semibold ${currentDay.ddPercent && currentDay.ddPercent >= 3 ? "text-rose-600" : "text-gray-900"}`}>{currentDay.ddPercent?.toFixed(1)}%</div>
                <div className="text-xs text-gray-500 mt-1">Reset threshold 3%</div>
              </Card>
            </div>

            <div className="divide-y">
              {currentDay.rules.map((rc) => (
                <div key={rc.key} className="flex items-start justify-between gap-3 py-1.5">
                  <div className="min-w-0">
                    <div className="font-medium text-gray-900 truncate">{rc.title}</div>
                    {rc.notes && <div className="text-xs text-gray-500 mt-0.5">{rc.notes}</div>}
                  </div>
                  <div className="flex items-center gap-2">
                    {rc.value != null && (
                      <span className="text-xs text-gray-600">
                        {String(rc.value)}
                        {rc.limit ? ` / ${rc.limit}` : ``}
                      </span>
                    )}
                    <StatusIcon status={rc.status} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card><CardContent>No data for {fmt(new Date(focusDate + "T00:00:00Z"))}</CardContent></Card>
      )}

      {/* Overview table (status text thay vì ✓/✗) */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="font-medium">Overview</div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="max-w-full overflow-x-auto rounded-lg">
            <table className="min-w-max w-full text-sm whitespace-nowrap">
              <thead>
                <tr className="text-left text-gray-500">
                  <th className="py-2 pr-4 sticky left-0 z-10 bg-white">Date</th>
                  <th className="py-2 pr-4">Trades</th>
                  <th className="py-2 pr-4">Pass rate</th>
                  {RULE_COLUMNS.map(col => (
                    <th key={col.key} className="py-2 pr-4">{col.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {listWithApiStatus.map((d) => {
                  const trades = countTradesOn(d.date, journals) || d.tradesCount || 0;
                  const { pct } = calcStatusPassRate(d.rules);

                  const get = (k: string) => d.rules.find((x) => x.key === k);

                  return (
                    <tr
                      key={d.date}
                      className="border-t border-gray-100 hover:bg-gray-50 cursor-pointer"
                      onClick={() => setFocusDate(d.date)}
                    >
                      <td className="py-2 pr-4 sticky left-0 bg-white">
                        {fmt(new Date(d.date + "T00:00:00Z"))}
                      </td>

                      {/* Trades (mới) */}
                      <td className="py-2 pr-4">{trades}</td>

                      {/* Pass rate (mới, theo status) */}
                      <td className="py-2 pr-4 font-medium">{pct}%</td>

                      {RULE_COLUMNS.map((col) => (
                        <td key={col.key} className="py-2 pr-4">
                          <StatusIcon status={get(col.key)?.status} />
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>

            </table>
          </div>
        </CardContent>
      </Card>

      <div className="text-xs text-gray-500">Tip: Status được lấy từ <code>condition.status</code> của API theo ngày <code>created_at</code> (mặc định <code>not_executed</code>).</div>
    </div>
  );
}
