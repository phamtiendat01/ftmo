export type RuleCheck = {
  key: string;
  title: string;
  description?: string;
  pass: boolean;
  level?: "info" | "warning" | "error";
  value?: number | string | null;
  limit?: number | string | null;
  notes?: string;
};

export type RuleDataProps = {
  account_number: number;
  condition: Record<string, any>;
  created_at: string;
  description: string;
  id: number;
  name: string;
  updated_at: string;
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

export type RuleSession = { start: string; end: string; label?: string; isActive?: boolean; };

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

export type ChecklistDay = {
  date: string;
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
  mood?: 'Calm' | 'Focused' | 'Anxious' | 'Euphoric' | 'Stressed';
  conditions: any;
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
  type?: string;
};


