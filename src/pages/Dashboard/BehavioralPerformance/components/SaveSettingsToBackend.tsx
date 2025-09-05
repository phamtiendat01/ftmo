import { APIRule, RuleDataProps, RuleSettings } from "../types";
import { API_URL } from "../../../../env";

function rulesArrayFrom(input: any): any[] {
    if (Array.isArray(input)) return input;
    if (input && Array.isArray(input.data)) return input.data;
    return [];
  }
export default async function saveSettingsToBackend(settings: RuleSettings, existing: APIRule[] | { data?: RuleDataProps[] } | null) {
    console.log(existing)
    if (!existing) throw new Error("No server rules loaded yet");
    const arr = rulesArrayFrom(existing);
    const upd = (name: string, conditionPatch: any) => {
      const r = arr.find((x: RuleDataProps) => x.name.toLowerCase().includes(name.toLowerCase()));
      if (!r) return Promise.resolve(undefined);
      return fetch(`${API_URL}/api/v1/trade-rules/${r.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ condition: { ...r.condition, ...conditionPatch } }) });
    };
    await Promise.all([
      upd("Max Risk", { max_risk_percent: settings.maxRiskPercent, apply_to: "all_trades" }),
      upd("No Overtrade", { max_positions: settings.maxPositions, max_lots_per_trade: settings.maxLotsPerTrade }),
      upd("Max SL", { max_sl_percent: settings.maxSLPercent, apply_to: "all_positions", enforce_strict: true }),
      upd("Max Daily DD", { max_dd_percent: settings.maxDailyDDPercent, window: "daily", apply_to: "account" }),
      upd("RR Target Declared", { min_rr_allowed: settings.minRRAllowed, require_rr_declared: true, apply_to: "all_trades" }),
      upd("Allowed Trading Sessions", { allowed_sessions: settings.allowedSessions, violate_outside_session: settings.violateOutsideSession, apply_to: "all_trades" }),
      upd("First Trade Must Have Goal", { require_first_trade_goal: settings.requireFirstTradeGoal, window: "daily", apply_to: "first_trade_of_day" }),
      upd("Max SL/TP Change", { max_sl_tp_change_percent: settings.maxSLTPChangePercent, apply_to: "all_positions" }),
    ]);
  }
