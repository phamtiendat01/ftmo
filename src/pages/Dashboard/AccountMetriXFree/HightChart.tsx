import React, { useEffect, useRef } from "react";
import { createChart, BaselineSeries } from "lightweight-charts";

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
} as any;

const baselineSeriesOptions = {
  baseValue: { type: "price", price: 25 },
  topLineColor: "rgba(38, 166, 154, 1)",
  topFillColor1: "rgba(38, 166, 154, 0.28)",
  topFillColor2: "rgba(38, 166, 154, 0.05)",
  bottomLineColor: "rgba(239, 83, 80, 1)",
  bottomFillColor1: "rgba(239, 83, 80, 0.05)",
  bottomFillColor2: "rgba(239, 83, 80, 0.28)",
} as any;

const data = [
  { value: 1, time: 1642425322 },
  { value: 8, time: 1642511722 },
  { value: 10, time: 1642598122 },
  { value: 20, time: 1642684522 },
  { value: 3, time: 1642770922 },
  { value: 43, time: 1642857322 },
  { value: 41, time: 1642943722 },
  { value: 43, time: 1643030122 },
  { value: 56, time: 1643116522 },
  { value: 46, time: 1643202922 },
] as any;

function BaselineChart() {
  const chartContainerRef = useRef(null);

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

    const minValue = Math.min(...data.map((d: any) => d.value));
    baselineSeries.createPriceLine({
      price: minValue,
      color: 'red',
      lineWidth: 1,
      lineStyle: 2,
      axisLabelVisible: true,
      title: 'Equity',
    });

    baselineSeries.createPriceLine({
      price: 15,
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
  }, []);

  return (
    <div
      ref={chartContainerRef}
      id="container"
      style={{ width: "100%", height: 400 }}
    />
  );
}

export default BaselineChart;