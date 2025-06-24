import React from 'react';
import {
    LineChart,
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
    { time: '10:20', value: 9991 },
    { time: '10:29', value: 9989.26 }
];

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div style={{
                background: '#fff',
                border: '1px solid #ccc',
                padding: 8,
                fontSize: 13
            }}>
                <div><b>{label}</b></div>
                <div>Giá trị: <b>${payload[0].payload.value.toFixed(2)}</b></div>
            </div>
        );
    }
    return null;
};

const TradingChart = () => {
    // Nếu điểm cuối lớn hơn hoặc bằng vốn ban đầu thì line màu xanh, ngược lại màu đỏ
    const lastValue = rawData[rawData.length - 1].value;
    const lineColor = lastValue >= INITIAL_CAPITAL ? '#00C9A7' : '#FF4D4F';

    return (
        <ResponsiveContainer width="100%" height={320}>
            <LineChart
                data={rawData}
                margin={{ top: 20, right: 30, bottom: 30, left: 10 }}
            >
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis
                    dataKey="time"
                    tick={{ fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                />

                <YAxis
                    domain={[9988, 10004]}
                    tickFormatter={(val) => `$${val.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
                    tick={{ fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                />

                <Tooltip content={<CustomTooltip />} />

                {/* Line duy nhất */}
                <Line
                    type="monotone"
                    dataKey="value"
                    stroke={lineColor}
                    strokeWidth={2.5}
                    dot={false}
                    isAnimationActive={false}
                />

                <ReferenceLine y={INITIAL_CAPITAL} stroke="#000" strokeWidth={2}>
                    <Label
                        value="$10,000.00   Số vốn ban đầu"
                        position="insideLeft"
                        fill="#fff"
                        fontSize={13}
                        offset={-10}
                        style={{
                            background: '#000',
                            padding: '2px 8px',
                            borderRadius: 4,
                            fontWeight: 600,
                        } as React.CSSProperties}
                        content={({ viewBox }: any) => (
                            <g>
                                <rect x={viewBox.x} y={viewBox.y - 16} width={180} height={20} rx={4} fill="#000" />
                                <text x={viewBox.x + 5} y={viewBox.y - 3} fill="#fff" fontSize={13} fontWeight={600}>
                                    $10,000.00   Số vốn ban đầu
                                </text>
                            </g>
                        )}
                    />
                </ReferenceLine>

                <ReferenceLine y={ACCOUNT_BALANCE} stroke="#1890FF" strokeDasharray="3 3">
                    <Label
                        value={`$${ACCOUNT_BALANCE.toLocaleString(undefined, { minimumFractionDigits: 2 })}   Số dư tài khoản`}
                        position="insideLeft"
                        fill="#1890FF"
                        fontSize={13}
                        offset={-10}
                        style={{
                            background: '#1890FF',
                            padding: '2px 8px',
                            borderRadius: 4,
                            fontWeight: 600,
                        } as React.CSSProperties}
                        content={({ viewBox }: any) => (
                            <g>
                                <rect x={viewBox.x} y={viewBox.y - 16} width={165} height={20} rx={4} fill="#1890FF" />
                                <text x={viewBox.x + 5} y={viewBox.y - 3} fill="#fff" fontSize={13} fontWeight={600}>
                                    ${ACCOUNT_BALANCE.toLocaleString(undefined, { minimumFractionDigits: 2 })}   Số dư tài khoản
                                </text>
                            </g>
                        )}
                    />
                </ReferenceLine>

                <ReferenceLine y={OWNER_EQUITY} stroke="#FF4D4F" strokeDasharray="3 3">
                    <Label
                        value={`$${OWNER_EQUITY.toLocaleString(undefined, { minimumFractionDigits: 2 })}   Vốn chủ sở hữu`}
                        position="insideLeft"
                        fill="#FF4D4F"
                        fontSize={13}
                        offset={-10}
                        style={{
                            background: '#FF4D4F',
                            padding: '2px 8px',
                            borderRadius: 4,
                            fontWeight: 600,
                        } as React.CSSProperties}
                        content={({ viewBox }: any) => (
                            <g>
                                <rect x={viewBox.x} y={viewBox.y - 16} width={170} height={20} rx={4} fill="#FF4D4F" />
                                <text x={viewBox.x + 5} y={viewBox.y - 3} fill="#fff" fontSize={13} fontWeight={600}>
                                    ${OWNER_EQUITY.toLocaleString(undefined, { minimumFractionDigits: 2 })}   Vốn chủ sở hữu
                                </text>
                            </g>
                        )}
                    />
                </ReferenceLine>
            </LineChart>
        </ResponsiveContainer>
    );
};

export default TradingChart;