import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  LabelList,
  ReferenceLine,
} from 'recharts';

interface dataProp {
  symbol: string;
  side: string;
  close_time: string;
  open_price: number;
  close_price: number;
  quantity_closed: number;
  volume_lots_closed: number;
  swap: number;
  commission: number;
  profit_gross: number;
  net_profit: number;
  balance_after: number;
  pips: number;
  varpc_balance: number;
  dividend: number;
  rt: number;
  index: number;
  index_rt: number;
  index_m_rt: number;
  index_m_cumprod: number;
}

interface PerformanceChartProps {
  data: dataProp[];
}

export default function PerformanceChart({ data }: PerformanceChartProps) {
  const { t } = useTranslation();
  const [finalData, setFinalData] = useState<any>()

  function formatDate(dateTimeStr: string) {
    const [datePart] = dateTimeStr.split(" ");
    const [year, month, day] = datePart.split("-");

    return `${day}/${month}/${year}`;
  }

  const toPct2 = (v: any) => {
    const n = Number(v);
    return Number.isFinite(n) ? +(n * 100).toFixed(2) : 0; // trả về number
  };

  const numberWithPct = (v: number) => `${Number(v).toFixed(2)}%`;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const monthly = payload.find((p: any) => p.dataKey === 'index_m_rt');
      const cumulative = payload.find((p: any) => p.dataKey === 'index_m_cumprod');
      return (
        <div style={{
          background: 'rgba(255,255,255,0.98)',
          border: '1px solid #e5e7eb',
          boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
          borderRadius: 8,
          padding: '10px 12px',
          minWidth: 180,
        }}>
          <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 6 }}>{t('Date')}</div>
          <div style={{ fontWeight: 600, color: '#111827', marginBottom: 8 }}>{label}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 2, background: '#1677ff' }} />
            <span style={{ fontSize: 12, color: '#374151', flex: 1 }}>{t('Monthly_return')}</span>
            <span style={{ fontWeight: 600, color: '#111827' }}>{monthly ? numberWithPct(monthly.value) : '-'}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 2, background: '#ef4444' }} />
            <span style={{ fontSize: 12, color: '#374151', flex: 1 }}>{t('Cumulative_Return')}</span>
            <span style={{ fontWeight: 600, color: '#111827' }}>{cumulative ? numberWithPct(cumulative.value) : '-'}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  useEffect(() => {
    const res = data?.map((item: any) => ({
      close_time: formatDate(item.close_time),
      index_m_rt: +(Number(item.index_m_rt) * 100).toFixed(2),
      index_m_cumprod: toPct2(item.index_m_cumprod),
    }))

    setFinalData(res)
  }, [data])

  return (
    <div style={{ width: '100%', height: 420 }}>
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
        <div id="chart-pdf" className="chart-print w-full">
          <ResponsiveContainer width="100%" height={400}>
            <ComposedChart data={finalData} margin={{ top: 24, right: 24, bottom: 30, left: 12 }} className='w-full'>
              <defs>
                <linearGradient id="gradMonthly" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#60a5fa" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#1d4ed8" stopOpacity={0.8} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="close_time" tick={{ fontSize: 12, fill: '#6b7280', dy: 8 }} axisLine={{ stroke: '#e5e7eb' }} tickLine={{ stroke: '#e5e7eb' }} className='w-full' />
              <YAxis
                yAxisId="left"
                tickFormatter={(value) => `${Number(value).toFixed(0)}%`}
                label={{ value: t('Monthly_return_percent'), angle: -90, position: 'insideLeft', offset: 10, fill: '#6b7280' }}
                tick={{ fontSize: 12, fill: '#6b7280' }}
                axisLine={{ stroke: '#e5e7eb' }}
                tickLine={{ stroke: '#e5e7eb' }}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tickFormatter={(value) => `${Number(value).toFixed(0)}%`}
                label={{ value: t('Cumulative_Return_percent'), angle: -90, position: 'insideRight', offset: 10, fill: '#6b7280' }}
                tick={{ fontSize: 12, fill: '#6b7280' }}
                axisLine={{ stroke: '#e5e7eb' }}
                tickLine={{ stroke: '#e5e7eb' }}
              />
              <ReferenceLine yAxisId="left" y={0} stroke="#9ca3af" strokeDasharray="4 4" />
              <RechartsTooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="top"
                align="right"
                wrapperStyle={{
                  paddingBottom: 8,
                  fontSize: 12,
                  transform: 'translateY(-10px)',
                }}
              />
              <Bar name={t('Monthly_percent')} yAxisId="left" dataKey="index_m_rt" fill="url(#gradMonthly)" radius={[6, 6, 0, 0]}>
                <LabelList dataKey="index_m_rt" position="top" formatter={(val: number) => `${val}%`} style={{ fill: '#111827', fontWeight: 600, fontSize: 11 }} />
              </Bar>
              <Line
                name={t('Cumulative_percent')}
                yAxisId="right"
                type="monotone"
                dataKey="index_m_cumprod"
                stroke="#ef4444"
                strokeWidth={2}
                dot={{ r: 3, fill: '#ef4444', stroke: '#ef4444' }}
                activeDot={{ r: 4 }}
              >
                <LabelList
                  dataKey="index_m_cumprod"
                  position="top"
                  dy={-10}
                  formatter={(val: number) => `${val}%`}
                  style={{ fill: '#ef4444', fontWeight: 600, fontSize: 11 }}
                />
              </Line>
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
