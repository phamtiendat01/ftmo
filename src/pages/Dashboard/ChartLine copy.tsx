import React from 'react';
import {
    AreaChart,
    Area,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    ReferenceLine,
    Label
} from 'recharts';

const INITIAL_CAPITAL = 10000;
const ACCOUNT_BALANCE = 9992.06;
const OWNER_EQUITY = 9989.26;

const rawData = [
    { time: '10:00', value: 10000 },
    { time: '10:01', value: 10002 },
    { time: '10:05', value: 9995 },
    { time: '10:10', value: 9992 },
    { time: '10:20', value: 10009 },
    { time: '10:29', value: 10012 }
];

// Gộp dữ liệu để tính vùng lời/lỗ
const processedData = rawData.map((d) => ({
    ...d,
    profit: d.value > INITIAL_CAPITAL ? d.value : INITIAL_CAPITAL,
    loss: d.value < INITIAL_CAPITAL ? d.value : INITIAL_CAPITAL,
}));

const TradingChart = () => {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <AreaChart
                data={processedData}
                margin={{ top: 20, right: 30, bottom: 30, left: 10 }}
            >
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="time" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />

                <YAxis
                    domain={[9988, 10020]}
                    tickFormatter={(val) => `$${val.toFixed(2)}`}
                    tick={{ fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                />

                <Tooltip formatter={(val) => `$${val}`} />

                {/* Vùng fill đỏ (thua lỗ) */}
                <Area
                    type="monotone"
                    dataKey="loss"
                    stroke="none"
                    fill="#FF4D4F"
                    fillOpacity={0.2}
                    dot={false}
                    isAnimationActive={false}
                />

                {/* Vùng fill xanh (có lời) */}
                <Area
                    type="monotone"
                    dataKey="profit"
                    stroke="none"
                    fill="#00C9A7"
                    fillOpacity={0.15}
                    dot={false}
                    isAnimationActive={false}
                />

                {/* Line giao dịch chia màu theo từng đoạn */}
                {processedData.map((point, idx) => {
                    if (idx === 0) return null;
                    const prev = processedData[idx - 1];
                    const curr = point;
                    const isProfit = prev.value >= INITIAL_CAPITAL;

                    return (
                        <Line
                            key={idx}
                            type="monotone"
                            dataKey="value"
                            data={[prev, curr]}
                            stroke={isProfit ? '#00C9A7' : '#FF4D4F'}
                            strokeWidth={2}
                            dot={false}
                            isAnimationActive={false}
                        />
                    );
                })}

                {/* Mốc Số vốn ban đầu */}
                <ReferenceLine y={INITIAL_CAPITAL} stroke="#000" strokeDasharray="3 3">
                    <Label
                        value="$10,000.00 Số vốn ban đầu"
                        position="insideLeft"
                        fill="#000"
                        fontSize={13}
                    />
                </ReferenceLine>

                {/* Mốc Số dư tài khoản */}
                <ReferenceLine y={ACCOUNT_BALANCE} stroke="#1890FF" strokeDasharray="3 3">
                    <Label
                        value={`$${ACCOUNT_BALANCE} \nSố dư tài khoản`}
                        position="insideLeft"
                        fill="#1890FF"
                        fontSize={13}
                    />
                </ReferenceLine>

                {/* Mốc Vốn chủ sở hữu */}
                <ReferenceLine y={OWNER_EQUITY} stroke="#FF4D4F" strokeDasharray="3 3">
                    <Label
                        value={`$${OWNER_EQUITY} \nVốn chủ sở hữu`}
                        position="insideLeft"
                        fill="#FF4D4F"
                        fontSize={13}
                    />
                </ReferenceLine>
            </AreaChart>
        </ResponsiveContainer>
    );
};

export default TradingChart;
