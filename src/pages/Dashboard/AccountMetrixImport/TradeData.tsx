import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

interface EquityCurveProp{
  data: DataProp[]
}

interface DataProp{
  balance_after: number
  close_time: string
}

export default function EquityCurve(props: EquityCurveProp) {

  const {data} = props

  const [finalData, setFinalData] = useState<any>()

  const formatCurrency = (value: number) => {
    return `$${Number(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const balance = payload[0].value;
      return (
        <div style={{
          background: 'rgba(255,255,255,0.98)',
          border: '1px solid #e5e7eb',
          boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
          borderRadius: 8,
          padding: '10px 12px',
          minWidth: 160,
        }}>
          <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 6 }}>Trade #{label + 1}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 2, background: '#3b82f6' }} />
            <span style={{ fontSize: 12, color: '#374151', flex: 1 }}>Balance</span>
            <span style={{ fontWeight: 600, color: '#111827' }}>{formatCurrency(balance)}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  useEffect(() => {
    const res = data.map((item: any, index) => ({
      balance: item.balance_after,
      trade: index
    }))

    setFinalData(res)
  }, [data])

  return (
    <div style={{ width: "100%", height: 420 }}>
      {(!finalData || finalData.length === 0) ? (
        <div style={{
          height: 400,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#6b7280',
          background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
          border: '1px solid #e5e7eb',
          borderRadius: 8,
        }}>
          No data available
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={finalData} margin={{ top: 24, right: 24, bottom: 20, left: 12 }}>
            <defs>
              <linearGradient id="gradBalance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#60a5fa" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#1d4ed8" stopOpacity={0.6} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="trade"
              label={{ value: "Trade", position: "insideTop", offset: 30, fill: '#6b7280' }}
              tick={{ fontSize: 12, fill: '#6b7280' }}
              axisLine={{ stroke: '#e5e7eb' }}
              tickLine={{ stroke: '#e5e7eb' }}
            />
            <YAxis
              label={{ value: "Balance", angle: -90, position: "insideLeft", offset: -5, fill: '#6b7280' }}
              tick={{ fontSize: 12, fill: '#6b7280' }}
              tickFormatter={(value) => `$${Number(value).toLocaleString()}`}
              axisLine={{ stroke: '#e5e7eb' }}
              tickLine={{ stroke: '#e5e7eb' }}
            />
            <ReferenceLine y={0} stroke="#9ca3af" strokeDasharray="4 4" />
            <RechartsTooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              align="right"
              wrapperStyle={{
                paddingBottom: 8,
                fontSize: 12,
              }}
            />
            <Line 
              type="monotone" 
              dataKey="balance" 
              stroke="url(#gradBalance)"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 3, fill: '#3b82f6', stroke: '#3b82f6' }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
