import React from 'react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

const data = [
  { value: 100 },
  { value: 105 },
  { value: 110 },
  { value: 108 },
  { value: 115 },
  { value: 120 },
];

const MiniLineChart = () => {
  return (
    <div style={{ width: 100, height: 48 }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <Area
            type="monotone"
            dataKey="value"
            stroke="#00C6B7" // màu viền như hình
            strokeWidth={2}
            fill="url(#gradient)" // gradient bóng mờ
          />
          <defs>
            <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00C6B7" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#00C6B7" stopOpacity={0} />
            </linearGradient>
          </defs>
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MiniLineChart;
