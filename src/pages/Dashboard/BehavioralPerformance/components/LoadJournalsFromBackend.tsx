import { TradeJournalEntry } from "../types";
import { API_URL } from "../../../../env";
export default async function loadJournalsFromBackend(accountNumber: number): Promise<TradeJournalEntry[]> {
    try {
      const response = await fetch(`${API_URL}/api/v1/daily_behavioral_checklist?account_number=${accountNumber}&type=pre_entry&limit=3&page=1`);
  
      if (!response.ok) {
        throw new Error(`Failed to load journals: ${response.status}`);
      }
  
      const result = await response.json();
  
      if (result.status && result.data) {
        return result.data.map((item: any, index: number) => ({
          id: item.id?.toString() || `journal_${index}`,
          createdAt: item.created_at,
          mood: item.condition.mood,
          conditions: item.condition.conditions,
          entry: item.condition.entry,
          lots: item.condition.lots,
          sl: item.condition.sl,
          rr: item.condition.rr,
          valuePerPoint: item.condition.valuePerPoint,
          equityAtEntry: item.condition.equityAtEntry,
          riskCash: item.condition.riskCash,
          riskPct: item.condition.riskPct,
          profitAtTP: item.condition.profitAtTP,
          lossAtSL: item.condition.lossAtSL
        }));
      }
  
      return [];
    } catch (e) {
      console.error('Failed to load journals from backend:', e);
      return [];
    }
  }