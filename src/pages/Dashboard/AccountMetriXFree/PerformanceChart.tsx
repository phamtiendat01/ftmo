import { useEffect, useState } from 'react';
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LabelList,
} from 'recharts';

interface ChartData {
  month: string;
  monthly: number;
  cumulative: number;
}

const data1: ChartData[] = [
  { month: '202504', monthly: 0, cumulative: 0 },
  { month: '202505', monthly: 89.46, cumulative: 89.46 },
  { month: '202506', monthly: 84.1, cumulative: 248.8 },
  { month: '202507', monthly: 35.67, cumulative: 373.22 },
  { month: '202508', monthly: 2.59, cumulative: 385.49 },
];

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

  const [finalData, setFinalData] = useState<any>()

  function formatDate(dateTimeStr: string) {
    // Tách phần ngày ra (YYYY-MM-DD)
    const [datePart] = dateTimeStr.split(" ");
    const [year, month, day] = datePart.split("-");

    // Trả về định dạng DD/MM/YYYY
    return `${day}/${month}/${year}`;
  }

  const toPct2 = (v: any) => {
    const n = Number(v);
    return Number.isFinite(n) ? +(n * 100).toFixed(2) : 0; // trả về number
  };

  useEffect(() => {
    const res = data?.map((item: any) => ({
      close_time: formatDate(item.close_time),
      index_m_rt: (Number(item.index_m_rt) * 100).toFixed(2),
      index_m_cumprod: toPct2(item.index_m_cumprod),
    }))

    setFinalData(res)
  }, [data])

  return (
    <ResponsiveContainer width="100%" height={400}>
      <ComposedChart data={finalData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="close_time" />
        <YAxis yAxisId="left" tickFormatter={(value) => `${value}%`} label={{ value: "Monthly Return %", angle: -90, position: "insideLeft" }} />
        <YAxis yAxisId="right" tickFormatter={(value) => `${value}%`} orientation="right" label={{ value: "Cumulative Return %", angle: -90, position: "insideRight" }} />
        <Tooltip />

        {/* Legend trong chart */}
        <Legend
          layout="vertical"
          align="left"
          verticalAlign="top"
          wrapperStyle={{
            position: 'absolute',
            top: 20,
            left: 20,
            backgroundColor: 'rgba(255,255,255,0.8)',
            borderRadius: 6,
            padding: '6px 10px',
            fontSize: 12,
          }}
        />

        {/* Bar: Monthly % */}
        <Bar name="Monthly %" yAxisId="left" dataKey="index_m_rt" fill="#1677ff">
          <LabelList dataKey="index_m_rt" position="top" formatter={(val: number) => `${val}%`} />
        </Bar>

        {/* Line: Cumulative % */}
        <Line
          name="Cumulative %"
          yAxisId="right"
          type="monotone"
          dataKey="index_m_cumprod"
          stroke="red"
          dot={{ r: 4, fill: 'red' }}
        >
          <LabelList
            dataKey="index_m_cumprod"
            position="top"
            dy={-10}
            formatter={(val: number) => `${val}%`}
            style={{ fill: "red" }}
          />
        </Line>
      </ComposedChart>
    </ResponsiveContainer>
  );
}
