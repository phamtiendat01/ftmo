import React, { useEffect, useState } from 'react';
import Input from 'antd/es/input/Input';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    Legend,
    CartesianGrid
} from 'recharts';

// Tạo dữ liệu giả lập 10 đường + 1 đường trung bình
const NUM_CURVES = 2;
const NUM_POINTS = 6;
const BASE = 10000;

const colors = [
    '#1E40AF', '#67E8F9', '#A21CAF', '#7C3AED', '#F59E42',
    '#F43F5E', '#22D3EE', '#FBBF24', '#6366F1', '#EF4444'
];

const data = Array.from({ length: NUM_POINTS }, (_, i) => {
    const point: any = { trade: i + 1 };
    let sum = 0;
    for (let c = 0; c < NUM_CURVES; c++) {
        const val = BASE + Math.round(Math.sin(i / (5 + c)) * 3000 + Math.random() * 6000 - 1000);
        point[`curve${c + 1}`] = val;
        sum += val;
    }
    point.avg = Math.round(sum / NUM_CURVES);
    return point;
});

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div style={{ background: '#fff', border: '1px solid #ccc', padding: 12, minWidth: 180 }}>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>Month: {label}</div>
                {payload
                    .filter((entry: any) => entry.dataKey !== 'avg')
                    .map((entry: any, idx: number) => (
                        <div key={entry.dataKey} style={{ color: entry.stroke, fontWeight: 500 }}>
                            {idx === 0 && <span>Avg: ${entry.value.toLocaleString()}</span>}
                            {idx === 1 && <span>Compound: ${entry.value.toLocaleString()}</span>}
                            {/* Curve {idx + 1}: ${entry.value.toLocaleString()} */}
                        </div>
                    ))}
            </div>
        );
    }
    return null;
};

interface TradingChartLiveProp {
    setNumberMonth: (e: number) => void
    numberMonth: number
    listDataChart: listDataChartProp
}
interface curveEquityProp{
  x: number
  y: number
  risk_cash: number
}
interface listDataChartProp {
  params: {
    winrate: number
    avg_risk_percent: number
    avg_loss: number
    avg_profitable: number
    avg_rr: number
    avg_trades: number
    trades_by_months: {
      [month: string]: number
    }
  }
  curve_equity: curveEquityProp[]
  curve_compound: curveEquityProp[]
}
interface listDataProp {
    line1: number
    line2: number
    trade: number
}

const TradingChartLive = (props: TradingChartLiveProp) => {

    const {setNumberMonth, numberMonth, listDataChart} = props
    const [listMonth, setListMonth] = useState<number[]>()
    const [listData, setListData] = useState<listDataProp[]>()
    const [maxNumber, setMaxNumber] = useState<number>(0)
    const [minNumber, setMinNumber] = useState<number>(0)
    const [dataY, setDataY] = useState<number[]>()

    const handleMonth = () => {
        let listMonths = []
        for(let i = 0; i <= numberMonth; i++){
            listMonths.push(i)
        }
        setListMonth(listMonths)
    }

    const handledData = () => {
        const curveEquity = listDataChart.curve_equity.map(item => item.y);
        const curveCompound = listDataChart.curve_compound.map(item => item.y);

        const data = curveEquity.map((val, index) => ({
            line1: val,
            line2: curveCompound[index],
            trade: index,
        }));

        const allValues = data.flatMap(item => [item.line1, item.line2]);

        const maxValue = Math.max(...allValues);
        const minValue = Math.min(...allValues);

        setMaxNumber(maxValue)
        setMinNumber(minValue)

        let listYChart = []
        for (let i = 1; i <= 10; i++) {
            listYChart.push(Number(Number(maxValue / 10 * i).toFixed(0)))
        }
        
        setDataY(listYChart)

        setListData(data);
    };

    useEffect(() => {
        handleMonth()
        handledData()
    }, [numberMonth, listDataChart])

    return (
        // e9b460
        <div className='flex flex-col gap-8 lg:basis-[60%]' style={{ width: '100%' }}>
            <div className="flex flex-col gap-3">
                {/* <button className='text-[14px] border rounded px-3 py-1.5' style={{ color: numberMonth === 3 ? '#e9b460' : '', borderColor: numberMonth === 3 ? '#e9b460' : '' }} onClick={() => setNumberMonth(3)}>3 months</button>
                <button className='text-[14px] border rounded px-3 py-1.5' style={{ color: numberMonth === 6 ? '#e9b460' : '', borderColor: numberMonth === 6 ? '#e9b460' : '' }} onClick={() => setNumberMonth(6)}>6 months</button>
                <button className='text-[14px] border rounded px-3 py-1.5' style={{ color: numberMonth === 12 ? '#e9b460' : '', borderColor: numberMonth === 12 ? '#e9b460' : '' }} onClick={() => setNumberMonth(12)}>12 months</button> */}
                <label htmlFor="">Number of months:</label>
                <Input type="Number" onChange={(e) => setNumberMonth(Number(e.target.value))} value={numberMonth} />
            </div>
            <ResponsiveContainer width="100%" height={400}>
                <LineChart data={listData} margin={{ top: 0, right: 0, left: 30, bottom: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                        dataKey="trade"
                        type="number"
                        domain={[0, numberMonth]}
                        ticks={listMonth}
                        tick={{ fontSize: 14 }}
                        tickLine={false}
                        axisLine={false}
                        label={{
                            value: 'Months',
                            position: 'insideBottom',
                            offset: -5,
                            fontWeight: 300,
                            fontSize: 12,
                            dy: 0,
                            color: '#c6c6c6'
                        }}
                    />
                    {maxNumber && dataY && <YAxis
                        domain={[minNumber - minNumber * 0.1, maxNumber + maxNumber * 0.1]}
                        ticks={dataY}
                        tickFormatter={(val) => `$${val.toLocaleString()}`}
                        tick={{ fontSize: 14 }}
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        label={{
                            value: 'Balance',
                            angle: -90,
                            position: 'insideLeft',
                            fontWeight: 300,
                            fontSize: 12,
                            dy: 30,
                            dx: -30,
                            fill: '#c6c6c6'
                        }}
                    />}
                    <Tooltip content={<CustomTooltip />} />
                    {Array.from({ length: 3 }).map((_, idx) => (
                        <Line
                            key={`line${idx}`}
                            type="linear"
                            dataKey={`line${idx}`}
                            stroke={colors[idx]}
                            strokeWidth={1}
                            dot={false}
                            activeDot={{ r: 4 }}
                            isAnimationActive={false}
                        />
                    ))}
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default TradingChartLive;
