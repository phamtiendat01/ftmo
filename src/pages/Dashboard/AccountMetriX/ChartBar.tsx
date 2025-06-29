import React from 'react';
import ReactECharts from 'echarts-for-react';
import { Card, Row, Col } from 'antd';

const chartStyle = { height: 300, width: '100%' };

type BarChartProps = {
    title: string;
    data: number[];
    xAxis: string[];
};

const BarChart: React.FC<BarChartProps> = ({ title, data, xAxis }) => {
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
                data: data,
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

const DashboardCharts = () => {
    return (
        <div className="lits-bar-chart">
            <div className="portlet">
                <BarChart
                    title="Open time hour"
                    xAxis={['1:00', '13:00', '7:00', '12:00', '20:00', '16:00', '15:00', '21:00']}
                    data={[-9500, -250, 400, -3030, -200, 1250, 1200, -1020]}
                />
            </div>
            <div className="portlet">
                <BarChart
                    title="Buy/Sell"
                    xAxis={['sell', 'buy']}
                    data={[-13000, 2000]}
                />
            </div>
            <div className="portlet">
                <BarChart
                    title="Volume"
                    xAxis={['10.00', '7.00', '3.00', '0.01']}
                    data={[-6500, -3745, -2000, -800]}
                />
            </div>
            <div className="portlet">
                <BarChart
                    title="Symbol"
                    xAxis={['USDC/USDT']}
                    data={[-12000]}
                />
            </div>
        </div >
    );
};

export default DashboardCharts;
