import React, {
  useEffect,
  useRef,
  useState,
  useImperativeHandle,
  forwardRef,
} from "react";
import { createChart, BaselineSeries } from "lightweight-charts";
import { BaselineChartHandle } from "../AccountMetriXFree/HightChart";

const chartOptions = {
  layout: {
    textColor: "black",
    background: { type: "solid", color: "white" },
  },
  rightPriceScale: {
    visible: false, // Ẩn trục phải
  },
  leftPriceScale: {
    visible: true, // Hiện trục trái
  },
  grid: {
    vertLines: {
      visible: false, // Ẩn các ô dọc
    },
    horzLines: {
      visible: false, // Ẩn các ô ngang
    },
  },
  localization: {
    timeFormatter: (timestamp: any) => {
      const date = new Date(timestamp * 1000);
      const day = date.getDate().toString().padStart(2, '0');
      const month = date.toLocaleString('en-US', { month: 'short' }); // "Jun"
      const hour = date.getHours().toString().padStart(2, '0');
      const minute = date.getMinutes().toString().padStart(2, '0');
      return `${day}.${month} ${hour}:${minute}`;
    }
  }
} as any;

const baselineSeriesOptionsDf = {
  baseValue: { type: "price", price: 25 },
  topLineColor: "rgba(38, 166, 154, 1)",
  topFillColor1: "rgba(38, 166, 154, 0.28)",
  topFillColor2: "rgba(38, 166, 154, 0.05)",
  bottomLineColor: "rgba(239, 83, 80, 1)",
  bottomFillColor1: "rgba(239, 83, 80, 0.05)",
  bottomFillColor2: "rgba(239, 83, 80, 0.28)",
  // lastValueVisible: false,
  // priceLineVisible: false,
  // axisMarkerVisible: false,
} as any;

const getDateTimeMap = (dataTime: any) => {
  const d = Math.floor(new Date(dataTime).getTime() / 1000);
  return d;
}

type Props = {
  listData?: any;
  listData2?: any;
};

const BaselineChart = forwardRef<BaselineChartHandle, Props>(
  ({ listData = {}, listData2 = {} }, ref) => {

    const chartContainerRef = useRef<HTMLDivElement>(null);
    const chartRef = useRef<any>(null);
    const [data, setData] = useState([]);
    const [baselineSeriesOptions, setBaselineSeriesOptions] = useState(baselineSeriesOptionsDf as any);

    useEffect(() => {
      if (!listData.timeseries_by_trades || !listData.timeseries_by_trades.length) return;

      setBaselineSeriesOptions({
        ...baselineSeriesOptionsDf,
        baseValue: {
          type: "price",
          price: listData.balance_init
        },
      });

      const formattedData = listData.timeseries_by_trades.map((item: any) => ({
        time: getDateTimeMap(item.x),
        value: item.y,
      }))
        .sort((a: any, b: any) => a.time - b.time);
      const uniqueData = formattedData.filter(
        (item: any, index: number, self: any[]) =>
          index === self.findIndex((d: any) => d.time === item.time)
      );

      setData(uniqueData);
    }, [listData]);

    useImperativeHandle(ref, () => ({
          capture: () => {
            const container = chartContainerRef.current;
            if (!container) return null;
    
            const canvases = container.querySelectorAll("canvas");
            if (!canvases.length) return null;
    
            const width = Math.max(...Array.from(canvases).map((c) => c.width));
            const height = Math.max(...Array.from(canvases).map((c) => c.height));
    
            const mergedCanvas = document.createElement("canvas");
            mergedCanvas.width = width;
            mergedCanvas.height = height;
            const ctx = mergedCanvas.getContext("2d");
            if (!ctx) return null;
    
            canvases.forEach((canvas) => {
              try {
                ctx.drawImage(canvas, 0, 0);
              } catch (err) {
                console.warn("Error drawing canvas:", err);
              }
            });
    
            return mergedCanvas.toDataURL("image/png");
          },
        }));
        
    useEffect(() => {
      if (!chartContainerRef.current) return;

      const chart = createChart(chartContainerRef.current, chartOptions);

      const baselineSeries = chart.addSeries(BaselineSeries, baselineSeriesOptions);
      baselineSeries.setData(data);

      baselineSeries.createPriceLine({
        price: baselineSeriesOptions.baseValue.price,
        color: 'black',
        lineWidth: 1,
        lineStyle: 2,
        axisLabelVisible: true,
        title: 'Account size',
      });

      baselineSeries.createPriceLine({
        price: Number(listData2.equity),
        color: 'red',
        lineWidth: 1,
        lineStyle: 2,
        axisLabelVisible: true,
        title: 'Equity',
      });

      baselineSeries.createPriceLine({
        price: Number(listData2.balance),
        color: 'blue',
        lineWidth: 1,
        lineStyle: 2,
        axisLabelVisible: true,
        title: 'Balance',
      });

      chart.timeScale().fitContent();

      return () => {
        chart.remove();
      };
    }, [data, listData2]);

    return (
      <div
        ref={chartContainerRef}
        id="container"
        style={{ width: "100%", height: 400 }}
      />
    );
  }

);

export default BaselineChart;