import React, { useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';

const chartStyle = { height: 300, width: '100%' };

type BarChartProps = {
    title: string;
    data: number[];
    xAxis: string[];
};

const BarChart: React.FC<BarChartProps> = ({ title, data, xAxis }) => {
    const formattedData = data.map((value: number) => {
        const isNegative = value < 0;
        return {
            value,
            itemStyle: {
                color: isNegative ? '#ff3648' : 'rgba(3, 199, 180, 0.4)',
                borderColor: isNegative ? 'rgba(217, 48, 37, 1)' : 'rgba(3, 199, 180, 1)',
            },
        };
    });

    const option = {
        title: {
            text: title,
            left: 'center',
            textStyle: { fontSize: 14 },
        },
        grid: {
            top: 40,
            bottom: 0,
            left: 0,
            right: 0, // ép vùng vẽ sát phải
            containLabel: true,
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' },
            backgroundColor: '#fff',
            borderColor: '#e0e0e0',
            borderWidth: 1,
            textStyle: {
                color: '#000',
                fontSize: 12,
            },
            formatter: (params: any) => {
                const item = params[0];
                const volume = item.name;
                const result = item.value;
                const isPositive = result >= 0;
                const resultFormatted = `${isPositive ? '+' : '-'}$${Math.abs(result).toLocaleString()}`;
                const resultColor = isPositive ? '#188038' : '#d93025';

                return `
                  <div style="padding: 6px 8px;">
                    <div><strong>Volume: ${volume}</strong></div>
                    <div style="margin-top: 4px; display: flex; align-items: center;">
                      <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${item.color};margin-right:6px;"></span>
                      <span>Result: <strong style="color:${resultColor}">${resultFormatted}</strong></span>
                    </div>
                  </div>
                `;
            },
        },
        xAxis: {
            type: 'category',
            data: xAxis,
            axisLabel: { interval: 0, rotate: 0 },
            axisLine: { show: false },
            axisTick: { show: false },
        },
        yAxis: {
            type: 'value',
        },

        series: [
            {
                type: 'bar',
                data: formattedData,
                barWidth: '80%',
                barCategoryGap: '0%',
                barGap: '0%',
                itemStyle: {
                    color: 'rgba(3, 199, 180, 0.4)',
                    borderColor: 'rgba(3, 199, 180, 1)',
                    borderWidth: 1,
                },
                emphasis: {
                    itemStyle: {
                        borderColor: 'rgba(0, 0, 0, 0.3)',
                        borderWidth: 1,
                        borderType: 'dashed',
                    },
                },
            },
        ],
    };

    return <ReactECharts option={option} style={chartStyle} />;
};


interface DashboardChartsProp {
    monthlyAnalysis: monthlyAnalysisProp[]
    dailyAnalysis: dailyAnalysisProp[]
    hourlyAnalysis: hourlyAnalysisProp[]
}

interface monthlyAnalysisProp {
    month: string
    month_name: string
    trades: number
    profit: number
    win: number
    losses: number
    win_rate: number
}

interface dailyAnalysisProp {
    day: string
    trades: number
    profit: number
    win: number
    losses: number
    win_rate: number
}

interface hourlyAnalysisProp {
    hour: string
    trades: number
    profit: number
    win: number
    losses: number
    win_rate: number
}

const DashboardCharts = (props: DashboardChartsProp) => {

    const { monthlyAnalysis, dailyAnalysis, hourlyAnalysis } = props

    return (
        <>
            <div className="lits-bar-chart mt-4">
                <div className="portlet">
                    <BarChart
                        title="Profit by Month"
                        xAxis={monthlyAnalysis.map(item => item.month_name)}
                        data={monthlyAnalysis.map(item => item.profit)}
                    />
                </div>
                <div className="portlet">
                    <BarChart
                        title="Profit by daily"
                        xAxis={dailyAnalysis.map(item => item.day)}
                        data={dailyAnalysis.map(item => item.profit)}
                    />
                </div>
                {/* <div className="portlet">
                {volumeX && volumeY && <BarChart
                    title="Volume"
                    xAxis={volumeX}
                    data={volumeY}
                />}
            </div>
            <div className="portlet">
                {symbolX && symbolY && <BarChart
                    title="Symbol"
                    xAxis={symbolX}
                    data={symbolY}
                />}
            </div> */}
            </div >
            <div className="w-full mt-4">
                <div className="portlet">
                    <BarChart
                        title="Volume"
                        xAxis={hourlyAnalysis.map(item => item.hour)}
                        data={hourlyAnalysis.map(item => item.profit)}
                    />
                </div>
            </div>
        </>
    );
};

export default DashboardCharts;
