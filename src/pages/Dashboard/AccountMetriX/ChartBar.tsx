import React, { useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { Card, Row, Col } from 'antd';
import { mixGetV1, mixGetV2 } from 'services/mixin';
import { useParams } from 'react-router-dom';

const chartStyle = { height: 300, width: '100%' };

type BarChartProps = {
    title: string;
    data: number[];
    xAxis: string[];
    labelType?: 'currency' | 'number' | 'percentage' | 'time';
};

const BarChart: React.FC<BarChartProps> = ({ title, data, xAxis , labelType}) => {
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
            right: 0,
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
            axisLabel: { interval: 'auto', rotate: 0, hideOverlap: true },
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

interface OpenTimeObject {
    x: string
    y: number
}
interface VolumeProp {
    x: number
    y: number
}
interface SymbolProp {
    x: string
    y: number
}
interface listDataProps {
    journal_buy_sell: Array<{
        x: string;
        y: number;
    }>
    timeseries_by_trades: Array<OpenTimeObject>
}

const DashboardCharts = () => {

    const { tradePlatform, id } = useParams()

    const [listData, setListData] = useState<listDataProps>()
    const [timeOpenX, setTimeOpenX] = useState<string[]>()
    const [timeOpenY, setTimeOpenY] = useState<number[]>()
    const [volumeX, setVolumeX] = useState<string[]>()
    const [volumeY, setVolumeY] = useState<number[]>()
    const [symbolX, setSymbolX] = useState<string[]>()
    const [symbolY, setSymbolY] = useState<number[]>()

    const getData = async () => {
        // const res = await mixGetV2(`/${tradePlatform?.toLocaleLowerCase().replace('4', '5')}/page/live-metrix?account_number=${id}`)
        const res = await mixGetV1(`/api/v1/be/trade-history/reports?account_number=${id}`)

        if (res.success) {

            // Get first 10 timeseries_by_trades and sort by x in ascending order
            const timeseriesByTrades = res.data.timeseries_by_trades
            if (timeseriesByTrades) {
                timeseriesByTrades.sort((a: OpenTimeObject, b: OpenTimeObject) => new Date(b.x).getTime() - new Date(a.x).getTime());
                let temp = timeseriesByTrades.slice(0, 10);
                temp.sort((a: OpenTimeObject, b: OpenTimeObject) => new Date(a.x).getTime() - new Date(b.x).getTime());
                res.data.timeseries_by_trades = temp;
            }

            setListData(res.data)

            if (res.data.journal_hourly) {
                const timeOpenXHan = res.data.journal_hourly.map((item: OpenTimeObject) => item.x)
                const timeOpenYhan = res.data.journal_hourly.map((item: OpenTimeObject) => item.y)

                setTimeOpenX(timeOpenXHan)
                setTimeOpenY(timeOpenYhan)
            }

            if (res.data.journal_volume) {
                const volumeXHan = res.data.journal_volume.map((item: VolumeProp) => item.x)
                const volumeYHan = res.data.journal_volume.map((item: VolumeProp) => item.y)

                setVolumeX(volumeXHan)
                setVolumeY(volumeYHan)
            }

            if (res.data.journal_symbol) {
                const symbolXHan = res.data.journal_symbol.map((item: SymbolProp) => item.x)
                const symbolYHan = res.data.journal_symbol.map((item: SymbolProp) => item.y)

                setSymbolX(symbolXHan)
                setSymbolY(symbolYHan)
            }
        }
    }

    useEffect(() => {
        getData()
    }, [id])

    return (
        <div className="lits-bar-chart">
            <div className="portlet">
                {timeOpenX && timeOpenY && <BarChart
                    title="Open time hour"
                    xAxis={timeOpenX}
                    data={timeOpenY}
                />}
            </div>
            <div className="portlet">
                {listData && listData.journal_buy_sell && <BarChart
                    title="Buy/Sell"
                    xAxis={[listData.journal_buy_sell[1]?.x || 'No Data', listData.journal_buy_sell[0]?.x || 'No Data']}
                    data={[listData.journal_buy_sell[1]?.y || 0, listData.journal_buy_sell[0]?.y || 0]}
                />}
            </div>
            <div className="portlet">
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
            </div>
        </div >
    );
};

export default DashboardCharts;
