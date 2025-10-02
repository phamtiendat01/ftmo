import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react'
import Layout from 'Layout'
import './AccountLiveMetriX.scss'
import './isDownload.scss'
import HightChart, { BaselineChartHandle } from './HightChart'
import { Button, DatePicker, Tooltip } from 'antd';
import { mixGetV1, mixGetV2 } from 'services/mixin';
import TransactionItem from './components/TransactionItem';
import ClosedTradeItem from './components/ClosedTradeItem';
import { Link, useParams, useSearchParams } from 'react-router-dom'
import CalanderApi from 'components/CalanderApi';
import TradingChartLive from './components/TradingChartLive';
import { notification } from 'antd';
import type { CollapseProps, TabsProps } from 'antd';
import dayjs from 'dayjs';
import { Helmet } from 'react-helmet-async';
import TransactionItemMobile from './components/TransactionMobile';
import { API_URL } from 'env';
import PerformanceChart from './PerformanceChart';
import DashboardCharts from './ChartBar';
import DashboardCharts2 from './ChartBar2';
import DashboardCharts3 from './ChartBar3';
import EquityCurve from './TradeData';
import TradingChart from '../AccountMetrixImport/TradingChart';
import { Download } from 'lucide-react';
import { toCanvas } from "html-to-image"
// import jsPDF from "jspdf";
import OptimizedTable from './components/PaginatedJournalClosedTradesTable';
import PaginatedDailySummaryTable from './components/PaginatedDailySummaryTable';
import { useTranslation } from 'react-i18next';
import domToPdf from 'dom-to-pdf';
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { PDFDocument } from "pdf-lib";

interface HtmlToPdfOptions {
  jsPDF: {
    unit: "px" | "pt" | "mm" | "in" | "cm";
    format: string | number[];
    orientation: "portrait" | "landscape";
  };
  html2canvas: {
    useCORS: boolean;
    allowTaint: boolean;
    scale: number;
    logging: boolean;
    backgroundColor: string;
    removeContainer: boolean;
  };
}

const generatePdfBuffer = async (
  element: HTMLElement,
  options: HtmlToPdfOptions
): Promise<ArrayBuffer> => {
  // Chờ images load hoàn toàn
  const images = element.querySelectorAll('img');
  await Promise.all(
    Array.from(images).map(
      (img) =>
        new Promise((resolve) => {
          if (img.complete) {
            resolve(null);
          } else {
            img.onload = () => resolve(null);
            img.onerror = () => resolve(null);
          }
        })
    )
  );

  const canvas = await html2canvas(element, options.html2canvas);

  const pdf = new jsPDF(options.jsPDF);
  const imgData = canvas.toDataURL("image/jpeg", 0.85); // Giảm quality xuống 0.85

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  const imgWidth = pdfWidth;
  const imgHeight = (canvas.height * pdfWidth) / canvas.width;
  let heightLeft = imgHeight;
  let position = 0;

  pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight, undefined, 'FAST');
  heightLeft -= pdfHeight;

  while (heightLeft >= 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight, undefined, 'FAST');
    heightLeft -= pdfHeight;
  }

  return pdf.output("arraybuffer");
};

const mergeAndDownloadPdfs = async (
  pdfBuffers: ArrayBuffer[],
  outputFilename: string = "Metrix_Rule_Report.pdf"
) => {
  try {
    const mergedPdf = await PDFDocument.create();

    for (const buffer of pdfBuffers) {
      const pdf = await PDFDocument.load(buffer);
      const copiedPages = await mergedPdf.copyPages(
        pdf,
        pdf.getPageIndices()
      );
      copiedPages.forEach((page) => mergedPdf.addPage(page));
    }

    const mergedPdfBytes = await mergedPdf.save();

    const blob = new Blob([mergedPdfBytes], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = outputFilename;
    document.body.appendChild(a); // Thêm vào DOM
    a.click();
    document.body.removeChild(a); // Xóa khỏi DOM
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Lỗi merge PDF:", error);
    throw error;
  }
};

interface dailySummaryProp {
  date: string
  trades: number
  lots: number
  result: number
}
interface journalClosedTradesProps {
  close_time: string
  symbol: string
  side: string
  volume: number
  net_profit: number
  commission: number
  swap: number
  profit_gross: number
  balance_after: number
  history_id?: string
  type: string
  opentime: string
  PnL: number
  pips: number
  duration: number
}

interface XY<TX = string | number, TY = string | number> {
  x: TX
  y: TY
}
interface PerformanceSummary {
  total_trades: number
  net_profit: number
  gross_profit: number
  total_fees: number
  profitable_trades: number
  losing_trades: number
  avg_profit_per_trade: number
  avg_profit_per_win: number
  avg_loss_per_loss: number
  avg_rrr: number
  best_trade: {
    symbol: string
    side: string
    profit: number
    date: string
  }
  worst_trade: {
    symbol: string
    side: string
    loss: number
    date: string
  }
}
interface BehavioralAnalysis {
  rapid_fire_trades: number
  revenge_trades: number
  max_consecutive_wins: number
  max_consecutive_losses: number
  behavioral_flags: {
    high_frequency_trading: boolean
    revenge_trading_detected: boolean
    long_losing_streaks: boolean
  }
}
interface RiskMetrics {
  largest_loss: number
  largest_win: number
  win_loss_ratio: number
  drawdown_periods: number
  avg_drawdown_duration: number
}

interface RiskManagement {
  profit_factor: number
  expectancy: number
  max_drawdown: number
  max_drawdown_percent: number
  average_volume: number
  max_volume: number
  min_volume: number
  rick_metrics: RiskMetrics
}

interface TimeAnalysis {
  monthly_analysis: MonthlyAnalysis[]
  daily_analysis: DailyAnalysis[]
  hourly_analysis: HourlyAnalysis[]
}

interface ListDataProps {
  today_balance: number
  total_trades: number
  consistency_score: number
  abs_most_result_day: number
  abs_result_all_trading_day: number
  mean_profitable: number
  mean_loss: number
  mean_RRR: number
  sum_profitable: number
  sum_volume: number
  sum_loss: number
  win_rate: number
  profit_factor: number
  expectancy: number
  count_trading_days: number
  max_daily_loss: number
  balance_init: number
  max_loss: number
  sum_net_profit: number
  today_permitted_loss: number
  max_permitted_loss: number
  net_profit_today: number
  sharpe_ratio: number
  start_time: string

  timeseries_by_trades: XY<string, string>
  daily_summary: dailySummaryProp[]
  journal_hourly: XY<string, number>
  journal_buy_sell: XY<string, number>
  journal_volume: XY<number, number>
  journal_symbol: XY<string, number>
  journal_closed_trades: journalClosedTradesProps[]

  performance_summary: PerformanceSummary
  symbol_analysis: symbolAnalysis[]
  behavioral_analysis: BehavioralAnalysis
  risk_management: RiskManagement

  intradays_strategy_performance: any
  time_analysis: TimeAnalysis
  raw_trades: rawTradesProp[],

  equity_analysis: any
}

interface rawTradesProp {
  balance_after: number
  close_time: string
}
interface BaseAnalysis {
  trades: number
  profit: number
  win: number
  losses: number
  win_rate: number
}

interface MonthlyAnalysis extends BaseAnalysis {
  month: string
  month_name: string
}

interface DailyAnalysis extends BaseAnalysis {
  day: string
}

interface HourlyAnalysis extends BaseAnalysis {
  hour: string
}


interface symbolAnalysis {
  symbol: string
  total_trades: number
  total_profit: number
  total_volume: number
  profitable_trades: number
  losing_trades: number
  win_rate: number
}
interface TransactionItemProps {
  SymbolName: string
  TradeType: number
  VolumeInUnits: number
  Id: number
  GrossProfit: number
  EntryPrice: number
  LastUpdateTime: string
  StopLoss: number
  TakeProfit: number | null
  NetProfit: number
  Swap: number
  Commissions: number
  EntryTime: string
  Pips: number
  Label: string | null
  Comment: string | null
  Quantity: number
  HasTrailingStop: boolean
  StopLossTriggerMethod: number
  Margin: number
  CurrentPrice: number
  Symbol: any
  SymbolCode: string
  Volume: number
  Profit: number
}

interface listDataProps2 {
  login_id: string
  extra_id: string
  equity: string
  today_balance: string
  profit: string
  time: string
  orders: any
  positions: any
  balance: number
  data: any[]
  equity_analysis: any
}

interface curveEquityProp {
  x: number
  y: number
  risk_cash: number
  risk_percent?: number
  result_percent?: number
}
interface listDataChartProp {
  params: {
    balance_size: number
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

type EquityCurveProps = {
  avg_equity: number;
  line1: number;
  line2: number;
  line3: number;
  line4: number;
  line5: number;
  line6: number;
  line7: number;
  line8: number;
  line9: number;
  line10: number;
  trade: number;
};

interface EquitySimulationData {
  equity_curves: EquityCurveProps[];
  analyze_equity_curves: {
    avg_drawdown_percent: number;
    max_consecutive_losers: number;
    max_consecutive_winners: number;
    max_drawdown_percent: number;
    max_equity: number;
    min_equity: number;
  };
}

export type TradeJournalEntry = {
  id: string;
  createdAt: string; // ISO datetime
  mood: 'Calm' | 'Focused' | 'Anxious' | 'Euphoric' | 'Stressed';
  conditions: string; // entry factors/conditions for taking the trade
  entry: number; // entry price
  lots: number;  // position size (lots)
  sl: number;    // stop loss price
  rr: number;    // expected risk-reward ratio
  valuePerPoint: number; // cash value per 1 price unit per lot
  equityAtEntry?: number; // reference equity (if available)
  riskCash?: number;      // cash risk if SL is hit
  riskPct?: number;       // % of equity that can be lost
  profitAtTP?: number;    // potential profit at TP (RR * risk)
  lossAtSL?: number;      // loss at SL (= risk)
};

const AccountLiveMetriX: React.FC = () => {
  const { tradePlatform, id } = useParams()
  const { t } = useTranslation();
  const printRef = useRef<HTMLDivElement>(null)

  const [searchParams] = useSearchParams();
  const shareId = searchParams.get("shareId");
  const [searchTradingJounal, setSearchTradingJournal] = useState<string>('');
  const [isShowSelectPnl, setShowSelectPnl] = useState(false);
  const [isShowSelectGDL, setShowSelectGDL] = useState(false);
  const [sortBy, setSortBy] = useState<'close_time_desc' | 'close_time_asc'>('close_time_asc');
  const [isShowLine, setShowLine] = useState(true);
  const [listData, setListData] = useState<ListDataProps>()
  const [listData2, setListData2] = useState<listDataProps2>()
  const [dataPdf2, setDataPdf2] = useState([]) as any
  const [listData3, setListData3] = useState<any>()
  const [countSecond, setCountSecond] = useState<number>(11)
  const [dailySummary, setDailySummary] = useState<dailySummaryProp[]>()
  const [listDataChart, setListDataChart] = useState<listDataChartProp>()
  const [numberMonth, setNumberMonth] = useState<number>(12)
  const [equitySimulationData, setEquitySimulationData] = useState<EquitySimulationData | null>(null)
  const [showEquitySimulation, setShowEquitySimulation] = useState(true)
  // Empty dependency array means this only runs once

  const [closeTimeFrom, setCloseTimeFrom] = useState<string>('')
  const [closeTimeTo, setCloseTimeTo] = useState<string>('')
  const [checkDownPdf, setCheckDownPdf] = useState<number>(0)

  // Memoize dayjs values to prevent recreation on every render
  const dayjsFrom = useMemo(() => {
    return (closeTimeFrom && closeTimeFrom !== '*' && closeTimeFrom !== '') ? dayjs(closeTimeFrom) : null
  }, [closeTimeFrom])

  const dayjsTo = useMemo(() => {
    return (closeTimeTo && closeTimeTo !== '*' && closeTimeTo !== '') ? dayjs(closeTimeTo) : null
  }, [closeTimeTo])
  const [isShowModalShare, setShowModalShare] = useState(false);
  const [mobileCurrentPage, setMobileCurrentPage] = useState(1);
  const [metaImg, setMetaImg] = useState<string | null>(null);
  const [shareIDImage, setShareIDImage] = useState<number | null>(null);
  const [showChart1, setShowChart1] = useState<boolean>(false)
  const [showChart2, setShowChart2] = useState<boolean>(false)
  const [showChart3, setShowChart3] = useState<boolean>(false)
  const [showChart4, setShowChart4] = useState<boolean>(false)
  const chartRef = useRef<BaselineChartHandle>(null);

  //state for simulator
  const [isShowRun, setIsShowRun] = useState(false)
  const [avgDataTable, setAvgDataTable] = useState<{
    avg_drawdown_percent: number
    max_consecutive_losers: number
    max_consecutive_winners: number
    max_drawdown_percent: number
    max_equity: number
    min_equity: number
  }>()
  const [equityCurves, setEquityCurves] = useState<EquityCurveProps[]>()
  const [capital, setCapital] = useState(50000)
  const [win, setWin] = useState<number>(50);
  const [rrr, setRRR] = useState<number>(1);
  const [iterations, setIterations] = useState(100)
  const [lines, setLines] = useState(10)
  const [risk, setRisk] = useState(1)
  const hasInitializedListData = useRef(false);
  const [dataPdf, setDataPdf] = useState([]) as any

  useEffect(() => {
    setTimeout(() => {
      setShowChart2(true)
    }, 1000)
  }, [showChart1])

  useEffect(() => {
    setTimeout(() => {
      setShowChart3(true)
    }, 1000)
  }, [showChart2])

  useEffect(() => {
    setTimeout(() => {
      setShowChart4(true)
    }, 1000)
  }, [showChart3])

  async function handleShare() {
    const dataUrl = chartRef.current?.capture();
    const token = localStorage.getItem('token');
    if (dataUrl) {
      const fileName = `metrix_${id}_${dayjs().format('YYYYMMDD_HHmmss')}_${tradePlatform}.png`;
      const alt_text = `MetriX chart for account ${id} on ${tradePlatform} platform at ${dayjs().format('YYYY-MM-DD HH:mm:ss')}`;
      const uploadImage = await fetch(`${API_URL}/api/v1/be/media/upload-base64`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          filename: fileName,
          alt_text: alt_text,
          image: dataUrl,
        }),
      })
      const uploadImageData = await uploadImage.json();
      if (!uploadImageData.status) {
        console.error('Failed to upload image:', uploadImageData);
        return;
      }
      setMetaImg(uploadImageData.data.url);
      setShareIDImage(uploadImageData.data.id);
    }
  };

  const getMetaImg = async () => {
    if (!shareId) return;
    else {
      const metaImgLink = await fetch(`${API_URL}/api/v1/media/${shareId}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
      const metaImgData = await metaImgLink.json();
      if (metaImgData) {
        setMetaImg(metaImgData.url);
        setShareIDImage(metaImgData.id);
      } else {
        console.error('Failed to fetch meta image:', metaImgData);
      }
    }
  }

  useEffect(() => {
    // Chỉ chạy nếu listData tồn tại và chưa khởi tạo
    if (listData && !hasInitializedListData.current) {
      const newWin = parseFloat((listData?.win_rate * 100)?.toFixed(1));
      const newRRR = parseFloat((listData?.mean_RRR)?.toFixed(2));

      // Kiểm tra giá trị hợp lệ trước khi set
      if (!isNaN(newWin) && !isNaN(newRRR)) {
        setWin(newWin);
        setRRR(newRRR);
        hasInitializedListData.current = true;
        sendData()
      }
    }
  }, [listData]);


  useEffect(() => {
    getMetaImg();
  }, [shareId]);

  const getDataPdf = async () => {
    const res = await mixGetV1(`/api/v1/be/trade-history/reports?account_number=${id}`)
    if (res.success) {
      setDataPdf(res.data)
      console.log(res)
    }
  }

  useEffect(() => {
    getDataPdf()
  }, [])

  const getData = async () => {
    // const res2 = await mixGetV2(`/${tradePlatform?.toLocaleLowerCase().replace('4', '5')}/live-trading?account_number=${id}`)
    const res2 = await mixGetV1(`/api/v1/live-trading?account_number=${id}`)

    console.log(res2.data.data)

    if (res2.status) {
      setListData2(res2.data)
      setDataPdf2(res2.data.data)

      const dataHandled = res2?.data?.data?.map((item: any) => ({
        account_number: item.account_number,
        balance: item.balancebalance,
        created_at: item.created_at,
        equity: item.equity,
        id: item.id,
        order: item.order,
        order_id: item.order_id,
        position: JSON.parse(item.position),
        position_id: item.position_id,
        profit: item.profit,
        time: item.time,
        updated_at: item.updated_at
      }))

      setListData3(dataHandled)
    }

    // Build API URL with conditional date_from parameter
    let apiUrl = `/api/v1/be/trade-history/reports?account_number=${id}&date_to=${closeTimeTo}`
    if (closeTimeFrom && closeTimeFrom !== '') {
      apiUrl += `&date_from=${closeTimeFrom}`
    }

    const res3 = await mixGetV1(apiUrl)

    if (res3.success) {
      setListData(res3.data)
      if (res3.data.daily_summary) {
        const dailyReverse = [...res3.data.daily_summary].reverse()
        setDailySummary(dailyReverse)
      }

      setTimeout(() => {
        setShowChart1(true)
      }, 1000)
    }
  }

  const getDataChart = async () => {
    const res = await mixGetV2(`/tool/equity-curve-forcast?account_number=${id}&periods=${numberMonth}`)

    if (res.status) {
      setListDataChart(res.data)
    }
  }

  const handleChange = (setter: React.Dispatch<React.SetStateAction<number>>, value: number, min: number, max: number, step = 1) => {
    setter((prev) => {
      let next = prev + value * step
      if (next < min) next = min
      if (next > max) next = max
      return Number(next?.toFixed(8))
    })
  }

  const sendData = async () => {
    const res = await mixGetV2(`/tool/simulator-matrix-rr-risk?matrix_balance_size=10&matrix_number_trades=10&matrix_rr=10&matrix_list_winrate=0.4%2C%200.5%2C%200.6%2C%200.7&matrix_list_risk_percent=0.002%2C%200.0025%2C%200.003%2C%200.0035%2C%200.004&chart_balance_size=${capital}&chart_lines=${lines}&chart_number_trades=${iterations}&chart_winrate=${win / 100}&chart_rr=${rrr}&chart_risk_percent=${risk / 100}`)

    if (res) {
      setIsShowRun(true)
      setAvgDataTable(res.analyze_equity_curves.avg_equity)
      setEquityCurves(res.equity_curves)
    }
  }

  const generateEquitySimulationFromData = () => {
    if (!listData) return;

    // Extract real trading data from API response
    const winRate = listData?.win_rate; // Win rate percentage
    const avgRR = listData?.mean_RRR; // Average Risk/Reward ratio
    const capital = listData?.balance_init; // Initial capital
    const rawTrades = listData?.raw_trades || []; // Actual trade data
    const totalTrades = rawTrades.length; // Use actual number of trades from raw_trades
    const riskPercent = 2; // Default 2% risk per trade
    const iterations = Math.min(200, totalTrades); // Increased limit to 200, use actual trades count
    const lines = 10; // Number of simulation lines

    const generateRealisticCurves = () => {
      const curves = [];

      // Use actual trade data if available, otherwise use iterations
      const actualTrades = rawTrades.length > 0 ? rawTrades : [];
      const maxTrades = actualTrades.length > 0 ? actualTrades.length : iterations;

      for (let i = 0; i < maxTrades; i++) {
        const trade = i + 1;
        const curveData: any = { trade };
        let sum = 0;

        // If we have actual trade data, use it as base for simulation
        let baseEquity = capital;
        if (actualTrades.length > 0 && actualTrades[i]) {
          baseEquity = actualTrades[i].balance_after;
        }

        for (let line = 1; line <= lines; line++) {
          let equity;

          if (actualTrades.length > 0 && actualTrades[i]) {
            // Use actual trade data as base and add realistic variations
            const actualBalance = actualTrades[i].balance_after;
            const baseVolatility = 0.01 + (Math.random() * 0.02); // 1-3% volatility
            const variation = (Math.random() - 0.5) * baseVolatility * actualBalance;
            equity = actualBalance + variation;
          } else {
            // Fallback to mathematical simulation
            const baseVolatility = 0.015 + (Math.random() * 0.025); // 1.5-4% volatility
            const winRateFactor = winRate / 100; // Convert to decimal
            const rrFactor = (avgRR - 1) / 10; // Normalize RRR impact
            const trend = winRateFactor * rrFactor * 0.01; // Expected return per trade
            const randomFactor = (Math.random() - 0.5) * baseVolatility;

            // Compound growth with realistic market conditions
            equity = capital * Math.pow(1 + trend + randomFactor, trade);
          }

          curveData[`line${line}`] = Math.max(equity, capital * 0.3); // Minimum 30% of capital
          sum += curveData[`line${line}`];
        }

        curveData.avg_equity = sum / lines;
        curves.push(curveData);
      }

      return curves;
    };

    const equityCurves = generateRealisticCurves();
    const maxEquity = Math.max(...equityCurves.map(c => Math.max(...Object.values(c).filter(v => typeof v === 'number' && v > 0) as number[])));
    const minEquity = Math.min(...equityCurves.map(c => Math.min(...Object.values(c).filter(v => typeof v === 'number' && v > 0) as number[])));

    // Calculate realistic drawdown based on actual performance
    const maxDrawdownPercent = Math.max(
      (listData?.max_daily_loss) * 1.2, // 20% higher than max daily loss
      ((capital - minEquity) / capital) * 100 // Actual drawdown from simulation
    );

    const simulationData = {
      equity_curves: equityCurves,
      analyze_equity_curves: {
        avg_drawdown_percent: listData?.max_daily_loss,
        max_consecutive_losers: Math.min(10, Math.floor(totalTrades * 0.05)), // Max 5% of trades
        max_consecutive_winners: Math.min(15, Math.floor(totalTrades * 0.08)), // Max 8% of trades
        max_drawdown_percent: maxDrawdownPercent,
        max_equity: maxEquity,
        min_equity: minEquity,
      }
    };

    setEquitySimulationData(simulationData);
  }
  function formatDateToDayMonthShort(dateStr: string): string {
    const date = new Date(dateStr);

    if (isNaN(date.getTime())) return "";

    const day = date.getDate();
    const month = date.toLocaleString("en-US", { month: "short" });

    return `${day} ${month}`;
  }

  useEffect(() => {
    if (countSecond === 10) {
      getData()
    }

    if (countSecond === 0) {
      setCountSecond(10)
      return
    }

    const timer = setTimeout(() => {
      setCountSecond(prev => prev - 1)
    }, 1000)

    return () => clearTimeout(timer)
  }, [countSecond])

  // Auto-generate equity simulation when listData is available
  useEffect(() => {
    if (listData && showEquitySimulation && !equitySimulationData) {
      generateEquitySimulationFromData()
    }
  }, [listData, showEquitySimulation, equitySimulationData])

  useEffect(() => {
    const percentage = Number((Number(listData?.consistency_score) * 100)?.toFixed(0));
    const fadeCount = 5
    const subArcs = document.querySelectorAll('g.subArc');
    const total = subArcs.length;
    const fillCount = Math.floor(total * (percentage / 100));
    let color: string

    if (percentage < 30) {
      color = '#FF3648'
    } else if (percentage >= 80 && percentage <= 100) {
      color = '#03C7B4'
    } else {
      color = '#fe9b07'
    }

    subArcs.forEach((el, index) => {
      if (index < fillCount) {
        el.setAttribute('fill', color);
        el.setAttribute('opacity', '1');
      } else if (index < fillCount - 2 + fadeCount) {
        el.setAttribute('fill', '');
        el.setAttribute('opacity', '0');
      } else {
        el.setAttribute('fill', 'rgb(147, 157, 172)');
        el.setAttribute('opacity', '1');
      }
    });
  }, [listData])

  useEffect(() => {
    setTimeout(() => {
      getDataChart()
    }, 2000)
  }, [id, numberMonth])

  const [api, contextHolder] = notification.useNotification();
  const openNotification = () => {
    api.open({
      key: 'updatable',
      type: 'info',
      message: 'Copy successful',
      description: 'The URL has been copied to your clipboard.',
    });
  };
  const statChartItems: CollapseProps['items'] = [
    {
      key: '1',
      label: (
        <div className="w-full">
          <p className="text-left text-[16px] m-0 font-semibold text-content-primary">
            {t('TradingStatistics')}
          </p>
        </div>
      ),
      children: (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 w-full">
          <div className="px-2 pb-2 md:px-3 w-full">
            <div className="flex justify-between items-center rounded-lg bg-trang px-3 py-3 shadow-cts-sm border border-gray-100">
              <div className="text-sm text-cts-gray-600 font-medium">{t("Balance")}</div>
              <div className="text-sm font-semibold text-cts-green-600">
                {listDataChart ? `$${Number(listDataChart.params.balance_size).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : 'N/A'}
              </div>
            </div>
          </div>
          <div className="px-2 pb-2 md:px-3 w-full">
            <div className="flex justify-between items-center rounded-lg bg-trang px-3 py-3 shadow-cts-sm border border-gray-100">
              <div className="text-sm text-cts-gray-600 font-medium">{t('AvgTrades')}</div>
              <div className="text-sm font-semibold text-cts-blue-600">
                {listDataChart ? Number(listDataChart.params.avg_trades) : 'N/A'}
              </div>
            </div>
          </div>
          <div className="px-2 pb-2 md:px-3 w-full">
            <div className="flex justify-between items-center rounded-lg bg-trang px-3 py-3 shadow-cts-sm border border-gray-100">
              <div className="text-sm text-cts-gray-600 font-medium">{t('winrate')}</div>
              <div className="text-sm font-semibold text-cts-green-600">
                {listDataChart ? `${(Number(listDataChart.params.winrate) * 100)?.toFixed(2)}%` : 'N/A'}
              </div>
            </div>
          </div>
          <div className="px-2 pb-2 md:px-3 w-full">
            <div className="flex justify-between items-center rounded-lg bg-trang px-3 py-3 shadow-cts-sm border border-gray-100">
              <div className="text-sm text-cts-gray-600 font-medium">{t('AvgProfitable')}</div>
              <div className="text-sm font-semibold text-cts-green-600">
                {listDataChart ? `$${Number(listDataChart.params.avg_profitable)?.toFixed(2)}` : 'N/A'}
              </div>
            </div>
          </div>
          <div className="px-2 pb-2 md:px-3 w-full">
            <div className="flex justify-between items-center rounded-lg bg-trang px-3 py-3 shadow-cts-sm border border-gray-100">
              <div className="text-sm text-cts-gray-600 font-medium">{t('AvgLoss')}</div>
              <div className="text-sm font-semibold text-cts-red-600">
                {listDataChart ? `$${Number(listDataChart.params.avg_loss)?.toFixed(2)}` : 'N/A'}
              </div>
            </div>
          </div>
          <div className="px-2 pb-2 md:px-3 w-full">
            <div className="flex justify-between items-center rounded-lg bg-trang px-3 py-3 shadow-cts-sm border border-gray-100">
              <div className="text-sm text-cts-gray-600 font-medium">{t('AvgRRR')}</div>
              <div className="text-sm font-semibold text-cts-green-600">
                {listDataChart ? Number(listDataChart.params.avg_rr)?.toFixed(2) : 'N/A'}
              </div>
            </div>
          </div>
          <div className="px-2 pb-2 md:px-3 w-full">
            <div className="flex justify-between items-center rounded-lg bg-trang px-3 py-3 shadow-cts-sm border border-gray-100">
              <div className="text-sm text-cts-gray-600 font-medium">{t('AvgRisk')} %</div>
              <div className="text-sm font-semibold text-cts-blue-600">
                {listDataChart ? `${(Number(listDataChart.params.avg_risk_percent) * 100)?.toFixed(2)}%` : 'N/A'}
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ]

  const [isDown, setIsDown] = useState<boolean>(false)

  const startDownload = () => {
    setIsDown(true)
    setCheckDownPdf(checkDownPdf + 1)
  }

  useEffect(() => {
    handleDownloadPdf()
  }, [checkDownPdf])

  const handleDownloadPdf = useCallback(async () => {
    try {
      const element = printRef.current;
      if (!element) {
        console.error("Không tìm thấy printRef");
        return;
      }

      const htmlElement = element as HTMLElement;
      const part1 = htmlElement.querySelector<HTMLDivElement>("#part1");
      const part2 = htmlElement.querySelector<HTMLDivElement>("#part2");

      if (!part1 || !part2) {
        console.error("Không tìm thấy part1/part2");
        return;
      }

      const commonOptions: HtmlToPdfOptions = {
        jsPDF: {
          unit: "px",
          format: "a4", // A4 ratio với width 1200px
          orientation: "portrait"
        },
        html2canvas: {
          useCORS: true,
          allowTaint: true,
          scale: 1, // Giảm scale từ 2 xuống 1.5
          logging: false,
          backgroundColor: "#ffffff",
          removeContainer: true,
        },
      };

      // Backup style
      const styleBackup = {
        position: htmlElement.style.position,
        visibility: htmlElement.style.visibility,
        opacity: htmlElement.style.opacity,
        width: htmlElement.style.width,
        overflow: htmlElement.style.overflow,
      };

      // Set style để render
      htmlElement.style.position = "absolute";
      htmlElement.style.left = "-9999px";
      htmlElement.style.top = "0";
      htmlElement.style.visibility = "visible";
      htmlElement.style.opacity = "1";
      htmlElement.style.width = "1200px";
      htmlElement.style.overflow = "visible";

      const pdfBuffers: ArrayBuffer[] = [];

      console.log("Bắt đầu render Part 1...");
      part2.style.display = "none";
      part1.style.display = "block";
      await new Promise((r) => setTimeout(r, 3000)); // Tăng thời gian chờ

      const buffer1 = await generatePdfBuffer(htmlElement, commonOptions);
      pdfBuffers.push(buffer1);
      console.log("Part 1 hoàn thành, size:", buffer1.byteLength);

      console.log("Bắt đầu render Part 2...");
      part1.style.display = "none";
      part2.style.display = "block";
      await new Promise((r) => setTimeout(r, 3000));

      const buffer2 = await generatePdfBuffer(htmlElement, commonOptions);
      pdfBuffers.push(buffer2);
      console.log("Part 2 hoàn thành, size:", buffer2.byteLength);

      // Restore style
      Object.assign(htmlElement.style, styleBackup);
      part1.style.display = "";
      part2.style.display = "";

      // Merge + download
      if (pdfBuffers.length > 0) {
        console.log("Bắt đầu merge PDF...");
        await mergeAndDownloadPdfs(pdfBuffers, "Metrix_Rule_Report.pdf");
        console.log("Download hoàn tất!");
      }

    } catch (error) {
      console.error("Lỗi tạo/ghép PDF:", error);
      alert("Có lỗi xảy ra khi tạo PDF. Vui lòng thử lại.");
    } finally {
      setIsDown(false);
    }
  }, []);

  // const handleDownloadPdf = async () => {
  //   setIsDown(true);

  //   await new Promise(r => setTimeout(r, 50))

  //   try {
  //     const element = document.getElementById("chart-pdf");
  //     if (!element) return;

  //     // render ra canvas
  //     const canvas = await toCanvas(element, { cacheBust: true, useCORS: true } as any);

  //     const imgWidth = 595.28; // chiều ngang A4 px (nếu unit = "pt")
  //     const pageHeight = 841.89; // chiều cao A4 px
  //     const pdf = new jsPDF("p", "pt", "a4");

  //     const imgHeight = (canvas.height * imgWidth) / canvas.width;
  //     let heightLeft = imgHeight;

  //     let position = 0;

  //     // vẽ khúc đầu tiên
  //     pdf.addImage(
  //       canvas.toDataURL("image/png"),
  //       "PNG",
  //       0,
  //       position,
  //       imgWidth,
  //       imgHeight
  //     );

  //     heightLeft -= pageHeight;

  //     // cắt tiếp cho tới khi hết canvas
  //     while (heightLeft > 0) {
  //       position -= pageHeight;
  //       pdf.addPage();
  //       pdf.addImage(
  //         canvas.toDataURL("image/png"),
  //         "PNG",
  //         0,
  //         position,
  //         imgWidth,
  //         imgHeight
  //       );
  //       heightLeft -= pageHeight;
  //     }

  //     pdf.save("report.pdf");
  //   } catch (err) {
  //     console.error("❌ Error generating PDF:", err);
  //   } finally {
  //     setIsDown(false);
  //   }
  // };

  return (
    <>
      <Layout>
        <Helmet>
          {/* HTML Meta Tags */}
          <title>
            Account Live MetriX {id ? id : ''} - Dashboard
          </title>
          <meta name="description" content={`Account Live MetriX for ${id} on ${tradePlatform}`} />

          {/* Facebook Meta Tags */}
          <meta property="og:url" content={``} />
          <meta property="og:type" content="website" />
          <meta property="og:title" content={`Account Live MetriX ${id ? id : ''} - Dashboard`} />
          <meta property="og:description" content={`Account Live MetriX for ${id} on ${tradePlatform}`} />
          <meta property="og:image" content={metaImg || ""} />

          {/* Twitter Meta Tags */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta property="twitter:domain" content="" />
          <meta property="twitter:url" content="" />
          <meta name="twitter:title" content={`Account Live MetriX ${id ? id : ''} - Dashboard`} />
          <meta name="twitter:description" content={`Account Live MetriX for ${id} on ${tradePlatform}`} />
          <meta name="twitter:image" content={metaImg || ""} />
        </Helmet>
        <div className={`_tw ${isDown ? 'is-download-page' : ''}`}>
          <div id="chart-pdf">
            <div className="_breadcrumbContainer_x7nfb_3 mb-6 mr-0 sm:mx-0 flex justify-between items-center pdf-section hide-mod">
              <nav className="_breadcrumbWrapper_x7nfb_38" style={{ margin: 0, alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="_homeIcon_x7nfb_95">
                    <g clipPath="url(#clip0_17_303)">
                      <path
                        d="M23.4923 8.29219L12.4816 2.12579C12.1856 1.95807 11.8206 1.95807 11.5147 2.12579L0.503991 8.29219C0.109342 8.50924 -0.0781117 8.96309 0.0304168 9.40707C0.138945 9.84118 0.53358 10.147 0.987427 10.147H2.20098V20.3191C2.20098 20.8618 2.64496 21.3057 3.18761 21.3057C3.73025 21.3057 4.17423 20.8618 4.17423 20.3191V9.16041C4.17423 8.95322 4.11502 8.76576 3.99663 8.59804L11.9981 4.11877L19.9996 8.59804C19.8911 8.7559 19.8221 8.95322 19.8221 9.16041V20.3191C19.8221 20.8618 20.266 21.3057 20.8087 21.3057C21.3513 21.3057 21.7953 20.8618 21.7953 20.3191V10.147H23.0089C23.4627 10.147 23.8475 9.84118 23.9659 9.40707C24.0843 8.97295 23.8869 8.50924 23.4923 8.29219Z"
                        fill="currentColor"
                      ></path>
                      <path
                        d="M11.9981 11.2126C10.2025 11.2126 8.74225 12.6728 8.74225 14.4684V20.3191C8.74225 20.7236 9.07771 21.0591 9.48222 21.0591H14.514C14.9185 21.0591 15.254 20.7236 15.254 20.3191V14.4684C15.254 12.6728 13.7938 11.2126 11.9981 11.2126ZM13.774 19.5791H10.2222V14.4684C10.2222 13.4917 11.0214 12.6925 11.9981 12.6925C12.9749 12.6925 13.774 13.4917 13.774 14.4684V19.5791Z"
                        fill="currentColor"
                      ></path>
                    </g>
                    <defs>
                      <clipPath id="clip0_17_303"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                    </defs>``
                  </svg>
                  <a href="/accounts-overview" className="text-labels-medium _link_x7nfb_12">{t('Trader')}</a>
                </div>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <svg width="7" height="17" viewBox="0 0 7 17" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="_divider_x7nfb_87"><path d="M6.348 0.783999L2.54 16.464H0.986L4.794 0.783999H6.348Z" fill="currentColor"></path></svg>
                  <a href="/accounts-overview" className="text-labels-medium _link_x7nfb_12">{t('Overviewofaccounts')}</a>
                </div>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <svg width="7" height="17" viewBox="0 0 7 17" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="_divider_x7nfb_87"><path d="M6.348 0.783999L2.54 16.464H0.986L4.794 0.783999H6.348Z" fill="currentColor"></path></svg>
                  <a className="text-labels-medium _link_x7nfb_12 _activeLink_x7nfb_79">{t('AccountLiveMetriX')} {id ? id : ''}</a>
                </div>
              </nav>

              {listData && <Button onClick={startDownload} style={{ opacity: isDown ? '0.3' : '1', pointerEvents: isDown ? 'none' : 'all', cursor: isDown ? 'not-allowed' : 'pointer' }}><Download className="w-4 h-4" />{t('ExportPDF')}</Button>}
            </div>

            <div className='pdf-section'>
              <div className="rounded-1 bg-background-secondary border border-cts-gray-200 fix-boder-head">
                <div className="_sectionHeaderItem_1aplf_3 _itemWithPadding_1aplf_8">
                  <div className="_mainSectionContainer_1aplf_56">
                    <div className="_itemTitleWrapper_1aplf_32 justify-between md:flex-row flex-col w-full" >
                      <div className="inline-flex align-items-center gap-4">
                        <span className="_itemIcon_1aplf_24">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#clip0_6_2798)">
                              <path d="M2.59566 21.4054V0H0V24H24V21.4054H2.59566Z" fill="currentColor"></path>
                              <path
                                d="M4.94773 11.8576H6.86175C7.22307 11.8576 7.56485 11.6526 7.73087 11.3305L10.4945 6.01051C10.5628 5.88361 10.7484 5.89337 10.7679 5.89337C10.7972 5.89337 10.9534 5.91289 10.9925 6.01051L14.8596 15.8988C15.1721 16.709 15.9631 17.2361 16.881 17.2556C16.9006 17.2556 16.9103 17.2556 16.9299 17.2556C17.8283 17.2556 18.6193 16.7578 18.9611 15.9769L21.2852 10.7057H23.0235C23.5606 10.7057 24 10.2665 24 9.72959C24 9.19272 23.5606 8.75345 23.0235 8.75345H20.6505C20.2599 8.75345 19.9083 8.97796 19.7521 9.33914L17.174 15.1862C17.1252 15.3033 16.9592 15.3131 16.9201 15.3131C16.8615 15.3131 16.7248 15.3033 16.676 15.196L12.8089 5.29792C12.4964 4.50725 11.7542 3.9899 10.8656 3.94109C9.96714 3.89229 9.16638 4.34131 8.766 5.1027L6.27582 9.9053H4.94773C4.41063 9.9053 3.97119 10.3446 3.97119 10.8814C3.97119 11.4183 4.41063 11.8576 4.94773 11.8576Z"
                                fill="currentColor"
                              ></path>
                            </g>
                            <defs>
                              <clipPath id="clip0_6_2798"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                            </defs>
                          </svg>
                        </span>
                        <h5 className="_itemTitle_1aplf_17 text-headings-h5 justify-between w-full">
                          <div className="inline-flex align-items-center gap-4">
                            <h5 className="mb-0">{t('AccMetriX')} {id}</h5>
                          </div>

                        </h5>
                      </div>
                      <div className="inline-flex items-center gap-2 w-[40%] float-end hide-mod">
                        <p className="text-labels-small text-content-secondary m-0">
                          {t('Time_filter')}:
                        </p>
                        <DatePicker
                          placeholder='Start date'
                          value={dayjsFrom}
                          allowClear={false}
                          format="YYYY-MM-DD"
                          onChange={
                            (date, dateString) => {
                              if (date) {
                                setCloseTimeFrom(date.format('YYYY-MM-DD'));
                              } else {
                                setCloseTimeFrom(''); // Set to empty string instead of '*'
                              }
                            }
                          } />
                        <DatePicker
                          placeholder='End date'
                          value={dayjsTo}
                          allowClear={false}
                          format="YYYY-MM-DD"
                          onChange={
                            (date, dateString) => {
                              if (date) {
                                setCloseTimeTo(date.format('YYYY-MM-DD'));
                              } else {
                                setCloseTimeTo(''); // Set to empty string instead of '*'
                              }
                            }
                          } />
                      </div>
                    </div>
                    <div></div>
                  </div>
                </div>
                <div className="_contentBoxTransitionWrapper_1aplf_90 _close_1aplf_106">
                  <div className="p-3 md:p-6"><div className="m-0 text-content-secondary"></div></div>
                </div>
              </div>
            </div>
            {contextHolder}
            {
              isShowModalShare && (
                <div className={`modal fade show ${isShowModalShare ? 'd-block' : 'd-none'}`} id="modal_share" role="dialog" aria-modal="true">
                  <div className="modal-backdrop fade show" onClick={() => setShowModalShare(false)}></div>
                  <div className="modal-dialog z-1111" role="document">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5 className="modal-title">{t("Sharing")}</h5>
                        <button type="button" className="btn-close" onClick={() => setShowModalShare(false)}></button>
                      </div>
                      <div className="modal-body">
                        <div id="modal_share_loaded_body" className="pb-3">
                          <div>
                            <p>{t('share_tooltip')}</p>

                            <form id="toggle-share-form">
                              <input type="hidden" name="type" value="1" />
                              <input type="hidden" name="login" value="1510971109" />
                              <input type="hidden" name="deactivated" value="0" />

                              <label htmlFor="inp_modal_share_url">Link : </label>
                              <input className="form-control" id="modal_share_input" value={
                                `${window.location.href}?shareId=${shareIDImage ? shareIDImage : ''}`
                              } readOnly
                              />

                              <div className="d-flex gap-2 mt-3">
                                <button
                                  type="button"
                                  id="modal_share_clipboard"
                                  onClick={() => {
                                    navigator.clipboard.writeText(`${window.location.href}?shareId=${shareIDImage ? shareIDImage : ''}`);
                                    openNotification();
                                  }}
                                  className="btn btn-secondary"
                                >
                                  Copy URL
                                </button>
                                <button className="btn btn-danger" onClick={() => setShowModalShare(false)}>
                                  {t('Stop sharing')}
                                </button>
                              </div>
                            </form>
                          </div>

                          <hr className="share-modal__separator" />

                          <div className="share-modal__label mb-3">
                            {t('Or share via')}:
                          </div>
                          <div id="modal_share_icons" className="d-flex gap-2">
                            <Link
                              to="#"
                              target="_blank"
                              id="modal_share_facebook"
                              className="badge badge--circle"
                            >
                              <img src="/images/sharing-facebook.svg" alt="facebook" />
                            </Link>
                            <Link
                              target="_blank"
                              to="#"
                              id="modal_share_twitter"
                              className="badge badge--circle"
                            >
                              <img src="/images/sharing-x.svg" alt="X" />
                            </Link>
                            <Link
                              target="_blank"
                              to="#"
                              className="badge badge--circle"
                            >
                              <img src="/images/sharing-pinterest.svg" alt="pinterest" />
                            </Link>
                            <Link
                              target="_blank"
                              to="#"
                              id="modal_share_linkedin"
                              className="badge badge--circle"
                            >
                              <img src="/images/sharing-linkedin.svg" alt="linkedin" />
                            </Link>
                            <Link
                              target="_blank"
                              to="#"
                              id="modal_share_whatsapp"
                              className="badge badge--circle"
                            >
                              <img src="/images/sharing-whatsapp.svg" alt="whatsapp" />
                            </Link>
                            <Link
                              target="_blank"
                              to="#"
                              id="modal_share_telegram"
                              className="badge badge--circle"
                            >
                              <img src="/images/sharing-telegram.svg" alt="telegram" />
                            </Link>
                            <Link
                              target="_blank"
                              to="#"
                              id="modal_share_line"
                              className="badge badge--circle"
                            >
                              <img src="/images/sharing-line.svg" alt="line" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            }
            <div className='wrap-box1'>
              <div className="_liveMetrixGridWithNewComponent_1na7g_94 pdf-section">
                <div className="_liveMetrixActions_1na7g_66 mb-3">
                  <div className="mr-2 flex items-center justify-between md:mr-0">
                    <div className="_sectionHeaderItem_1aplf_3 _showActionScrollButton_1fok4_50 px-3 sm:px-0">
                      <div className="_mainSectionContainer_1aplf_56">
                        <div className="_itemTitleWrapper_1aplf_32"><h6 className="_itemTitle_1aplf_17 text-headings-h6">Free Trial</h6></div>
                        <div></div>
                      </div>
                    </div>
                    <div className="_contentBoxTransitionWrapper_1aplf_90 _close_1aplf_106">
                      <div className="p-3 md:p-6"><div className="m-0 text-content-secondary"></div></div>
                    </div>
                  </div>
                </div>
                <div className="_generalInfo_1na7g_22" data-testid="general-info-container">
                  <div className="_sectionHeaderItem_1aplf_3 _showActionScrollTitle_1fok4_41 px-3 md:px-0">
                    <div className="_mainSectionContainer_1aplf_56">
                      <div className="_itemTitleWrapper_1aplf_32"><h6 className="_itemTitle_1aplf_17 text-headings-h6">{t('Account')}</h6></div>
                      <div></div>
                    </div>
                  </div>

                  <div className="relative rounded-1 bg-background-secondary p-[12px] lg:p-[0px] border border-cts-gray-200">
                    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-lg">
                      <div className="_gradientWrapper_vdvau_18 _large_vdvau_3 bg-functional-success absolute right-[-50px] top-[-100px]"></div>
                    </div>
                    <div className="grid grid-cols-1 gap-[8px] rounded-lg lg:block">
                      <div className="_infoItem_1fok4_3">
                        <div className="_infoValue_1fok4_18 mb-1 text-labels-small text-content-tertiary lg:mb-0 lg:text-left lg:text-body-medium">{t('Status')}:</div>
                        <div className="_infoValue_1fok4_18 flex justify-center text-buttons-large text-content-primary lg:justify-end lg:text-body-medium">{t("Active")}</div>
                      </div>
                      <div className="h-px bg-separators-primary"></div>
                      <div className="_infoItem_1fok4_3">
                        <div className="_infoValue_1fok4_18 mb-1 text-labels-small text-content-tertiary lg:mb-0 lg:text-left lg:text-body-medium">Free Trial:</div>
                        <div className="_infoValue_1fok4_18 flex justify-center text-buttons-large text-content-primary lg:justify-end lg:text-body-medium">{id}</div>
                      </div>
                      <div className="h-px bg-separators-primary"></div>
                      <div className="_infoItem_1fok4_3">
                        <div className="_infoValue_1fok4_18 mb-1 text-labels-small text-content-tertiary lg:mb-0 lg:text-left lg:text-body-medium">{t("Start")}:</div>
                        <div className="_infoValue_1fok4_18 flex justify-center text-buttons-large text-content-primary lg:justify-end lg:text-body-medium">
                          {listData?.start_time ? dayjs(listData?.start_time).format('DD MMM YYYY HH:mm') : 'N/A'}
                          <Tooltip
                            title={
                              <span>
                                {t('Inyourtimezone')}:<br />
                                GMT {dayjs().format('Z')}<br />
                                {listData?.start_time
                                  ? dayjs(listData?.start_time).add(dayjs().utcOffset(), 'minute').format('DD MMM YYYY HH:mm')
                                  : 'N/A'}
                              </span>
                            }
                            placement="top"
                            style={{ whiteSpace: 'pre-line' }}
                          >
                            <span className="relative bottom-[2px] ml-1 text-content-tertiary">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clipPath="url(#clip0_17_307)">
                                  <path d="M13.2271 10.4172H10.7731V16.6748H13.2271V10.4172Z" fill="currentColor"></path>
                                  <path
                                    d="M12.0001 8.55216C12.3191 8.55216 12.6381 8.41719 12.8712 8.19633C13.1044 7.9632 13.2271 7.65645 13.2271 7.32516C13.2271 7.00614 13.0921 6.68713 12.8712 6.454C12.4172 6.00001 11.5952 6.00001 11.1412 6.454C10.908 6.68713 10.7731 7.00614 10.7731 7.32516C10.7731 7.64418 10.908 7.9632 11.1289 8.19633C11.362 8.41719 11.681 8.55216 12.0001 8.55216Z"
                                    fill="currentColor"
                                  ></path>
                                  <path
                                    d="M12 0C5.3865 0 0 5.3865 0 12C0 18.6135 5.3865 24 12 24C18.6135 24 24 18.6135 24 12C24 5.3865 18.6258 0 12 0ZM12 21.546C6.7362 21.546 2.45399 17.2638 2.45399 12C2.45399 6.7362 6.7362 2.45399 12 2.45399C17.2638 2.45399 21.546 6.7362 21.546 12C21.546 17.2638 17.2638 21.546 12 21.546Z"
                                    fill="currentColor"
                                  ></path>
                                </g>
                                <defs>
                                  <clipPath id="clip0_17_307"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                                </defs>
                              </svg>
                            </span>
                          </Tooltip>
                        </div>
                      </div>

                      <div className="h-px bg-separators-primary"></div>
                      <div className="_infoItem_1fok4_3">
                        <div className="_infoValue_1fok4_18 mb-1 text-labels-small text-content-tertiary lg:mb-0 lg:text-left lg:text-body-medium">{t('AccountSize')}:</div>
                        <div className="_infoValue_1fok4_18 flex justify-center text-buttons-large text-content-primary lg:justify-end lg:text-body-medium"><span>${Number(listData2?.balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></div>
                      </div>
                      <div className="h-px bg-separators-primary"></div>
                      <div className="_infoItem_1fok4_3">
                        <div className="_infoValue_1fok4_18 mb-1 text-labels-small text-content-tertiary lg:mb-0 lg:text-left lg:text-body-medium">{t('AccountType')}:</div>
                        <div className="_infoValue_1fok4_18 flex justify-center text-buttons-large text-content-primary lg:justify-end lg:text-body-medium">LUMIR</div>
                      </div>
                      <div className="h-px bg-separators-primary"></div>
                      <div className="_infoItem_1fok4_3">
                        <div className="_infoValue_1fok4_18 mb-1 text-labels-small text-content-tertiary lg:mb-0 lg:text-left lg:text-body-medium">{t('Platform')} ({tradePlatform}):</div>
                        <div className="_infoValue_1fok4_18 flex justify-center text-buttons-large text-content-primary lg:justify-end lg:text-body-medium">
                          <button type="button" className="_infoValue_1fok4_18 appearance-none border-none bg-transparent p-0 text-buttons-large text-content-primary hover:cursor-pointer xl:text-body-medium">{t('Download')}</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="_currentResults_1na7g_18 lg:mr-3 xl:mr-4 xl:flex xl:flex-col">
                  <div className="_sectionHeaderItem_1aplf_3 px-3 sm:px-0">
                    <div className="_mainSectionContainer_1aplf_56">
                      <div className={`_itemTitleWrapper_1aplf_32 ${isDown && 'px-6'}`}><h6 className="_itemTitle_1aplf_17 text-headings-h6">{t("currentResults")}</h6></div>
                      <div></div>
                    </div>
                  </div>
                  {(!listData2 || listData2.data.length === 0) && (listData?.today_balance == null) && (
                    <div
                      className="w-full bg-yellow-50 border border-yellow-200 p-3 rounded-lg my-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-yellow-700 flex-shrink-0" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 17C11.45 17 11 16.55 11 16C11 15.45 11.45 15 12 15C12.55 15 13 15.45 13 16C13 16.55 12.55 17 12 17ZM13 12H11V7H13V12Z" fill="currentColor" />
                        </svg>
                        <span className="text-sm sm:text-base text-yellow-700">
                          {t('botmissingMessage')}
                        </span>
                      </div>
                    </div>
                  )}
                  <div className="_contentBoxTransitionWrapper_1aplf_90 _close_1aplf_106">
                    <div className="p-3 md:p-6"><div className="m-0 text-content-secondary"></div></div>
                  </div>
                  <div className="_chartContainer_1fqjh_3 bg-background-secondary border border-cts-gray-200 xl:flex-grow" data-testid="final-lightweight-chart" data-sentry-component="CurrentResultsChartViewBase" data-sentry-source-file="CurrentResultsChartViewBase.tsx">
                    <div className="grid grid-cols-2 gap-2 md:grid-cols-3" data-testid="current-results-cards">
                      <div data-testid="balance-card" className="flex-grow">
                        <div className="align-center mb-2 flex items-baseline gap-2" data-testid="label">
                          <span className="truncate text-labels-medium text-content-secondary">{t("Balance")}</span>
                          <Tooltip className="text-content-secondary hide-mod" title="Account cash balance after closed trades only (no open PnL).">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clipPath="url(#clip0_17_307)">
                                <path d="M13.2271 10.4172H10.7731V16.6748H13.2271V10.4172Z" fill="currentColor"></path>
                                <path
                                  d="M12.0001 8.55216C12.3191 8.55216 12.6381 8.41719 12.8712 8.19633C13.1044 7.9632 13.2271 7.65645 13.2271 7.32516C13.2271 7.00614 13.0921 6.68713 12.8712 6.454C12.4172 6.00001 11.5952 6.00001 11.1412 6.454C10.908 6.68713 10.7731 7.00614 10.7731 7.32516C10.7731 7.64418 10.908 7.9632 11.1289 8.19633C11.362 8.41719 11.681 8.55216 12.0001 8.55216Z"
                                  fill="currentColor"
                                ></path>
                                <path
                                  d="M12 0C5.3865 0 0 5.3865 0 12C0 18.6135 5.3865 24 12 24C18.6135 24 24 18.6135 24 12C24 5.3865 18.6258 0 12 0ZM12 21.546C6.7362 21.546 2.45399 17.2638 2.45399 12C2.45399 6.7362 6.7362 2.45399 12 2.45399C17.2638 2.45399 21.546 6.7362 21.546 12C21.546 17.2638 17.2638 21.546 12 21.546Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_17_307"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </Tooltip>
                        </div>
                        <div className="rounded-lg bg-background-tertiary p-2 text-center" data-sentry-component="GreyBox" data-sentry-source-file="StatisticCard.tsx">
                          {listData && !isNaN(listData?.today_balance) ? (
                            <span>${listData ? Number(listData?.today_balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}</span>
                          ) : (
                            <span>{t('NoData')}</span>
                          )}
                        </div>
                      </div>
                      <div data-testid="equity-card" className="flex-grow">
                        <div className="align-center mb-2 flex items-baseline gap-2" data-testid="label">
                          <span className="truncate text-labels-medium text-content-secondary">{t("Equity")}</span>
                          <Tooltip className="text-content-secondary hide-mod" title="Real-time account value including open PnL.">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clipPath="url(#clip0_17_307)">
                                <path d="M13.2271 10.4172H10.7731V16.6748H13.2271V10.4172Z" fill="currentColor"></path>
                                <path
                                  d="M12.0001 8.55216C12.3191 8.55216 12.6381 8.41719 12.8712 8.19633C13.1044 7.9632 13.2271 7.65645 13.2271 7.32516C13.2271 7.00614 13.0921 6.68713 12.8712 6.454C12.4172 6.00001 11.5952 6.00001 11.1412 6.454C10.908 6.68713 10.7731 7.00614 10.7731 7.32516C10.7731 7.64418 10.908 7.9632 11.1289 8.19633C11.362 8.41719 11.681 8.55216 12.0001 8.55216Z"
                                  fill="currentColor"
                                ></path>
                                <path
                                  d="M12 0C5.3865 0 0 5.3865 0 12C0 18.6135 5.3865 24 12 24C18.6135 24 24 18.6135 24 12C24 5.3865 18.6258 0 12 0ZM12 21.546C6.7362 21.546 2.45399 17.2638 2.45399 12C2.45399 6.7362 6.7362 2.45399 12 2.45399C17.2638 2.45399 21.546 6.7362 21.546 12C21.546 17.2638 17.2638 21.546 12 21.546Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_17_307"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </Tooltip>
                        </div>
                        <div className="rounded-lg bg-background-tertiary p-2 text-center" data-sentry-component="GreyBox" data-sentry-source-file="StatisticCard.tsx">
                          <span className="text-buttons-large text-functional-success" style={{ color: listData2?.profit && !isNaN(Number(listData2?.profit)) && Number(listData2?.profit) < 0 ? '#FD3647' : '' }}>
                            ${listData2?.equity ? Number(listData2.equity).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : listData ? Number(listData?.today_balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}
                          </span>
                        </div>
                      </div>
                      <div data-testid="todays-profit-card" className="flex-grow">
                        <div className="align-center mb-2 flex items-baseline gap-2" data-testid="label">
                          <span className="truncate text-labels-medium text-content-secondary">PnL</span>
                          <Tooltip className="text-content-secondary hide-mod" title="Giá trị thực cho biết lãi hoặc lỗ">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clipPath="url(#clip0_17_307)">
                                <path d="M13.2271 10.4172H10.7731V16.6748H13.2271V10.4172Z" fill="currentColor"></path>
                                <path
                                  d="M12.0001 8.55216C12.3191 8.55216 12.6381 8.41719 12.8712 8.19633C13.1044 7.9632 13.2271 7.65645 13.2271 7.32516C13.2271 7.00614 13.0921 6.68713 12.8712 6.454C12.4172 6.00001 11.5952 6.00001 11.1412 6.454C10.908 6.68713 10.7731 7.00614 10.7731 7.32516C10.7731 7.64418 10.908 7.9632 11.1289 8.19633C11.362 8.41719 11.681 8.55216 12.0001 8.55216Z"
                                  fill="currentColor"
                                ></path>
                                <path
                                  d="M12 0C5.3865 0 0 5.3865 0 12C0 18.6135 5.3865 24 12 24C18.6135 24 24 18.6135 24 12C24 5.3865 18.6258 0 12 0ZM12 21.546C6.7362 21.546 2.45399 17.2638 2.45399 12C2.45399 6.7362 6.7362 2.45399 12 2.45399C17.2638 2.45399 21.546 6.7362 21.546 12C21.546 17.2638 17.2638 21.546 12 21.546Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_17_307"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </Tooltip>
                        </div>

                        <div className="rounded-lg bg-background-tertiary p-2 text-center" data-sentry-component="GreyBox" data-sentry-source-file="StatisticCard.tsx">
                          <span className="text-buttons-large text-functional-success" style={{ color: listData?.equity_analysis?.final_balance && listData?.balance_init && (Number(listData?.equity_analysis.final_balance) - Number(listData?.balance_init)) < 0 ? '#FD3647' : '' }}>
                            {listData?.equity_analysis?.final_balance && listData?.balance_init ? (
                              <span>
                                ${Number(listData?.equity_analysis.final_balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                              </span>
                            ) : (
                              <span>{t('NoData')}</span>
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="mb-6 mt-3 grid grid-cols-[1fr_1fr] items-end gap-2 md:grid-cols-[2fr_1fr_1fr] hide-mod">
                      <div>
                        <div className="mb-2 truncate text-labels-medium text-content-secondary">{t('tradingObjectiveLine')}</div>
                        <div className="_switchContainer_1fqjh_76 h-[40px] rounded-lg bg-background-tertiary p-1" data-testid="switchContainer">
                          <div className={`_chip_1fqjh_85 ${!isShowLine ? '_moveRight_1fqjh_93' : ''}`}></div>
                          <div className={`z-1 inline w-[50%] select-none truncate text-center text-labels-medium ${isShowLine ? 'text-content-white' : 'text-content-tertiary'}`} onClick={() => setShowLine(true)}>{t('On')}</div>
                          <div className={`z-1 inline w-[50%] select-none truncate text-center text-labels-medium ${!isShowLine ? 'text-content-white' : 'text-content-tertiary'}`} onClick={() => setShowLine(false)}>{t("Off")}</div>
                        </div>
                      </div>
                      <div id="chart-toggle" data-sentry-component="PNLSelectComponent" data-sentry-source-file="PNLSelect.tsx">
                        <div className="mb-2 truncate text-labels-medium text-content-secondary">{t('PnLValues')}</div>
                        <div className="css-oe4zih-container">
                          <div className="css-1evir0q-control" onClick={() => setShowSelectPnl(!isShowSelectPnl)}>
                            <div className="css-138nhis">
                              <div className="css-nfimb8-singleValue">{('Absolute')}</div>
                              <div className="css-1b33x7g" data-value="">
                                <input
                                  autoCapitalize="none"
                                  autoComplete="off"
                                  autoCorrect="off"
                                  id="react-select-20-input"
                                  spellCheck={false}
                                  tabIndex={0}
                                  aria-autocomplete="list"
                                  aria-expanded="false"
                                  aria-haspopup="true"
                                  role="combobox"
                                  aria-activedescendant=""
                                  type="text"
                                  value=""
                                  style={{
                                    color: 'inherit',
                                    background: '0px center',
                                    opacity: 1,
                                    width: '100%',
                                    gridArea: '1 / 2',
                                    font: 'inherit',
                                    minWidth: '2px',
                                    border: 0,
                                    margin: 0,
                                    outline: 0,
                                    padding: 0,
                                  }}
                                />
                              </div>
                            </div>
                            <div className="css-1c0nlh9">
                              <span className="css-1uei4ir-indicatorSeparator"></span>
                              <div className="css-q44c6n-indicatorContainer" aria-hidden="true">
                                <svg height="20" width="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false" className="css-8mmkcg">
                                  <path
                                    d="M4.516 7.548c0.436-0.446 1.043-0.481 1.576 0l3.908 3.747 3.908-3.747c0.533-0.481 1.141-0.446 1.574 0 0.436 0.445 0.408 1.197 0 1.615-0.406 0.418-4.695 4.502-4.695 4.502-0.217 0.223-0.502 0.335-0.787 0.335s-0.57-0.112-0.789-0.335c0 0-4.287-4.084-4.695-4.502s-0.436-1.17 0-1.615z"
                                  ></path>
                                </svg>
                              </div>
                            </div>
                          </div>
                          <div className={`list-options-pnl ${isShowSelectPnl ? 'active' : ''}`}>
                            <div className="one-option" onClick={() => setShowSelectPnl(!isShowSelectPnl)}>{t("Absolute")}</div>
                            <div className="one-option" onClick={() => setShowSelectPnl(!isShowSelectPnl)}>{t('Percentage')}</div>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="_button_rcmwj_3 _size-medium_rcmwj_254 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 col-span-2 inline truncate md:col-span-1 _fullWidth_rcmwj_278"
                      >
                        {t('Zoomout')}
                      </button>
                    </div>
                    <div className="h-px bg-separators-primary mb-6"></div>
                    <div className="relative xl:min-h-[300px] xl:flex-grow">
                      {listData && listData2 &&
                        <HightChart listData={listData} listData2={listData2}
                          ref={chartRef}
                        />
                      }

                      {/* <div data-testid="lightweight-chart" className="absolute inset-0">
                  <div
                    className="tv-lightweight-charts"
                    style={{
                      overflow: 'hidden',
                      direction: 'ltr',
                      width: '100%',
                      height: '300px',
                      userSelect: 'none',
                      WebkitTapHighlightColor: 'transparent',
                    }}
                  >
                    {listData && listData2 && liveMetrix && <ChartLine data={listData?.timeseries_by_trades} balance={listData2.balance} equity={listData2.equity} balance_init={liveMetrix?.balance_init} />}
                  </div>
                </div> */}
                    </div>
                  </div>
                </div>
              </div>
              <div className="_openTrades_1na7g_26 h-max pdf-section">
                <div className='h-max'>
                  <div className="_sectionHeaderItem_1aplf_3 px-3 sm:px-0 h-max">
                    <div className="_mainSectionContainer_1aplf_56">
                      <div className="_itemTitleWrapper_1aplf_32">
                        <div className="relative flex size-4 items-center justify-center -mr-2">
                          <div className="_animation_unxb2_3 bg-symbol-badge-success-opacity absolute inset-0 rounded-full"></div>
                          <div className="bg-symbol-badge-success-full size-[4px] flex-shrink-0 rounded-full"></div>
                        </div>
                        <h6 className="_itemTitle_1aplf_17 text-headings-h6">{t('Opentrades')}</h6>
                      </div>
                      <div></div>
                    </div>
                  </div>
                  <div className="_contentBoxTransitionWrapper_1aplf_90 _close_1aplf_106">
                    <div className="p-3 md:p-6"><div className="m-0 text-content-secondary"></div></div>
                  </div>
                  <div className="height-r1">
                    <div className="rounded-b-none">
                      <table className="_table_11ccc_13 dn-1400">
                        <thead>
                          <tr>
                            <th colSpan={1} style={{ width: '100px', minWidth: '100px', maxWidth: '104px' }}>
                              <div className="select-none text-headings-headline text-content-tertiary">{t('Commands')}</div>
                            </th>
                            <th colSpan={1} style={{ width: '112px', minWidth: '112px', maxWidth: '112px' }}>
                              <div className="select-none text-headings-headline text-content-tertiary">{t('Open')}</div>
                            </th>
                            <th colSpan={1} style={{ width: '80px', minWidth: '80px', maxWidth: '80px' }}>
                              <div className="select-none text-headings-headline text-content-tertiary">{t('volume')}</div>
                            </th>
                            <th colSpan={1} style={{ width: '120px', minWidth: '110px', maxWidth: '120px' }}>
                              <div className="select-none text-headings-headline text-content-tertiary">{t('symbol')}</div>
                            </th>
                            <th colSpan={1} style={{ width: '216px', minWidth: '200px', maxWidth: '216px' }}>
                              <div className="select-none text-headings-headline text-content-tertiary">PnL</div>
                            </th>
                            <th colSpan={1} style={{ width: '100px', minWidth: '100px', maxWidth: '100px' }}>
                              <div className="select-none text-headings-headline text-content-tertiary">{t('Pips')}</div>
                            </th>
                            <th colSpan={1} style={{ width: '132px', minWidth: '132px', maxWidth: '132px' }}>
                              <div className="select-none text-headings-headline text-content-tertiary">{t('Type')}</div>
                            </th>
                            <th colSpan={1} style={{ width: '112px', minWidth: '112px', maxWidth: '112px' }}>
                              <div className="select-none text-headings-headline text-content-tertiary"></div>
                            </th>
                          </tr>
                        </thead>
                        <tbody>

                          {listData3 && listData3.map((item: TransactionItemProps, index: number) => (
                            <TransactionItem data={item} key={index} platform={tradePlatform?.toLocaleLowerCase().replace('4', '5')} />
                          ))}

                        </tbody>
                      </table>

                      <div className="_mobileContainer_nes5f_3" data-sentry-component="MobileList" data-sentry-source-file="MobileList.tsx">
                        <div>
                          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                            {
                              listData2 && listData2.positions?.map((item: TransactionItemProps, index: number) => (
                                <TransactionItemMobile data={item} key={index} platform={tradePlatform?.toLocaleLowerCase().replace('4', '5')} />
                              ))
                            }
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="_paginationWrapper_f7gul_3 hide-mod">
                      <div className="_totalTrades_f7gul_42">{t('Totalopentrades')}: {listData2?.positions?.length}</div>
                      <div className="_pagination_f7gul_3">
                        <div className="_openTradesPagination_1q9g2_3" role="navigation" aria-label="pagination-navigation">
                          <button type="button" aria-label="go-to-next-page" className="_paginationButton_1q9g2_56"
                            onClick={() => {
                              if (mobileCurrentPage > 1) {
                                setMobileCurrentPage(mobileCurrentPage - 1);
                              }
                            }} disabled={mobileCurrentPage <= 1} aria-disabled={mobileCurrentPage <= 1}
                          >
                            <svg width="8" height="12" viewBox="0 0 8 12" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="text-content-primary">
                              <g clipPath="url(#clip0_1915_519)"><path fillRule="evenodd" clipRule="evenodd" d="M3.46155 5.99995L7.50005 10.3902L6.01928 12L1.98077 7.6097L0.500053 6L6.01923 -0.000103238L7.5 1.6097L3.46155 5.99995Z" fill="currentColor"></path></g>
                              <defs>
                                <clipPath id="clip0_1915_519"><rect width="12" height="8" fill="currentColor" transform="translate(0 12) rotate(-90)"></rect></clipPath>
                              </defs>
                            </svg>
                          </button>
                          <span className="inline-flex items-center gap-2 _paginationInputContainer_1q9g2_56">
                            Page
                            <span className="inline-flex items-center gap-4 m-0">
                              <input aria-label="current-page-number" min="1" max={
                                listData2 && listData2?.positions?.length ? Math.ceil(listData2?.positions?.length / (window.innerWidth < 768 ? 2 : 5)) : 1
                              } className="_paginationInput_1q9g2_56" onChange={(e) => {
                                const value = Number(e.target.value);
                                if (value >= 1 && value <= Math.ceil(listData2?.positions?.length / (window.innerWidth < 768 ? 2 : 5))) {
                                  setMobileCurrentPage(value);
                                }
                              }} type="number" value={mobileCurrentPage} />
                              <p className="!m-0"> / </p>
                              <span>
                                {listData2 && listData2?.positions?.length
                                  ? Math.ceil(listData2.positions.length / (window.innerWidth < 768 ? 2 : 5))
                                  : 1}
                              </span>
                            </span>

                          </span>

                          <button type="button" aria-label="go-to-next-page" className="_paginationButton_1q9g2_56"
                            onClick={() => {
                              if (
                                mobileCurrentPage <
                                Math.ceil(listData2?.positions?.length / (window.innerWidth < 768 ? 2 : 5))
                              ) {
                                setMobileCurrentPage(mobileCurrentPage + 1);
                              }
                            }} disabled={
                              mobileCurrentPage >=
                              Math.ceil(listData2?.positions?.length / (window.innerWidth < 768 ? 2 : 5))
                            }
                            aria-disabled={
                              mobileCurrentPage >=
                              Math.ceil(listData2?.positions?.length / (window.innerWidth < 768 ? 2 : 5))
                            }
                          >
                            <svg width="8" height="12" viewBox="0 0 8 12" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                              <g clipPath="url(#clip0_1915_521)">
                                <path fillRule="evenodd" clipRule="evenodd" d="M4.53845 6.00005L0.499946 1.60976L1.98072 -2.41256e-07L6.01923 4.3903L7.49995 6L1.98077 12.0001L0.499996 10.3903L4.53845 6.00005Z" fill="currentColor"></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_1915_521"><rect width="12" height="8" fill="currentColor" transform="translate(8) rotate(90)"></rect></clipPath>
                              </defs>
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="_contentBoxTransitionWrapper_1aplf_90 _close_1aplf_106 pdf-section">
              <div className="p-3 md:p-6"><div className="m-0 text-content-secondary"></div></div>
            </div>

            {/* Trading Statistics Section */}
            {listData && (
              <div className="bg-background-secondary rounded-1 mt-6 p-6 border border-cts-gray-200 no-boder">
                <div className="flex items-center gap-3 mb-6">
                  <h3 className="text-headings-h6 text-content-primary">{t('TradingStatisticsOverview')}</h3>
                </div>

                {/* Primary Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-cts-indigo-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-cts-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Real-time account value including open PnL."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t("Equity")}</p></Tooltip>
                        <p className="text-lg font-semibold text-cts-gray-900">
                          ${listData2?.equity ? Number(listData2.equity).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : listData ? Number(listData?.today_balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-cts-cyan-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-cts-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Account cash balance after closed trades only (no open PnL)."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t("Balance")}</p></Tooltip>
                        <p className="text-lg font-semibold text-cts-gray-900">
                          ${listData ? Number(listData?.today_balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-cts-blue-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-cts-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Total number of executed trades (closed orders)."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t('TotalTrades')}</p></Tooltip>
                        <p className="text-lg font-semibold text-cts-gray-900">{listData?.total_trades || 0}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-cts-green-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-cts-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Percentage of trades that closed with profit."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t('winrate')}</p></Tooltip>
                        <p className="text-lg font-semibold text-cts-green-600">{(listData?.win_rate * 100)?.toFixed(1)}%</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Extended Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
                  <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-cts-orange-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-cts-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Ratio of gross profit to gross loss (values > 1 indicate profitability)."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t('profitfactor')}</p></Tooltip>
                        <p className="text-lg font-semibold text-cts-blue-600">
                          {Number(listData?.profit_factor)?.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-cts-cyan-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-cts-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Total profit after subtracting losses and fees."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t('NetProfit')}</p></Tooltip>
                        <p className="text-lg font-semibold text-cts-cyan-600">
                          ${Number(listData?.performance_summary?.net_profit || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-cts-emerald-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-cts-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Total profit from winning trades before subtracting losses and fees."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t('GrossProfit')}</p></Tooltip>
                        <p className="text-lg font-semibold text-cts-green-600">
                          ${Number(listData?.performance_summary?.gross_profit || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-cts-red-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-cts-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Sum of trading costs such as commissions and swaps."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t('TotalFees')}</p></Tooltip>
                        <p className="text-lg font-semibold text-cts-red-600">
                          ${Number(listData?.performance_summary?.total_fees || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-cts-green-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-cts-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Number of trades that ended with profit."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t('ProfitableTrades')}</p></Tooltip>
                        <p className="text-lg font-semibold text-cts-green-600">{listData?.performance_summary?.profitable_trades || 0}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-cts-red-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-cts-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Number of trades that ended with a loss."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t('LosingTrades')}</p></Tooltip>
                        <p className="text-lg font-semibold text-cts-red-600">{listData?.performance_summary?.losing_trades || 0}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-cts-yellow-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-cts-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Total traded volume measured in standard lots (1 lot = 100,000 units FX)."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t("Lots")}</p></Tooltip>
                        <p className="text-lg font-semibold text-cts-yellow-600">
                          {Number(listData?.sum_volume || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-cts-violet-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-cts-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Risk-adjusted return: average excess return divided by its volatility."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t("Sharpe Ratio")}</p></Tooltip>
                        <p className="text-lg font-semibold text-cts-violet-600">
                          {Number(listData?.sharpe_ratio || 0)?.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                    <h4 className="text-sm font-semibold text-cts-gray-700 mb-3"><Tooltip title="Measures stability of your trading performance over time. Higher is more consistent."><span>{t('consistency_score')}</span></Tooltip></h4>
                    <div className="flex items-center justify-between">
                      <div className="w-16 h-16 bg-cts-emerald-100 rounded-full flex items-center justify-center">
                        <span className="text-lg font-bold text-cts-emerald-8000">
                          {((listData?.consistency_score || 0) * 100)?.toFixed(0)}%
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-cts-gray-500">{t('Performance')}</p>
                        <p className={`text-sm font-medium ${(listData?.consistency_score || 0) >= 0.8 ? 'text-cts-green-600' :
                          (listData?.consistency_score || 0) >= 0.5 ? 'text-cts-yellow-600' : 'text-cts-red-600'
                          }`}>
                          {(listData?.consistency_score || 0) >= 0.8 ? 'Excellent' :
                            (listData?.consistency_score || 0) >= 0.5 ? 'Good' : 'Needs Improvement'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                    <h4 className="text-sm font-semibold text-cts-gray-700 mb-3"><Tooltip title="Key measures of trading risk such as drawdowns and losses."><span>{t('RiskMetrics')}</span></Tooltip></h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Largest single loss across all trades."><span className="text-cts-gray-600 whitespace-nowrap">{t('max_loss')}:</span></Tooltip>
                        <span className="font-medium text-cts-red-600">
                          ${Math.abs(Number(listData?.max_loss || 0)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Largest loss incurred in a single day."><span className="text-cts-gray-600 whitespace-nowrap">{t('max_daily_loss')}:</span></Tooltip>
                        <span className="font-medium text-cts-red-600">
                          ${Math.abs(Number(listData?.max_daily_loss || 0)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Average expected profit per trade (win/loss adjusted)."><span className="text-cts-gray-600 whitespace-nowrap">{t("Expectancy")}:</span></Tooltip>
                        <span className={`font-medium ${Number(listData?.expectancy || 0) >= 0 ? 'text-cts-green-600' : 'text-cts-red-600'}`}>
                          ${Number(listData?.expectancy || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                    <h4 className="text-sm font-semibold text-cts-gray-700 mb-3"><Tooltip title="Overview of trading activity, counts, and averages."><span>{t('TradingSummary')}</span></Tooltip></h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Number of distinct days with at least one trade."><span className="text-cts-gray-600 whitespace-nowrap">{t('trading_days')}:</span></Tooltip>
                        <span className="font-medium text-cts-gray-900">{listData?.count_trading_days || 0}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Average profit/loss per trade across all trades."><span className="text-cts-gray-600 whitespace-nowrap">{t('AvgProfitPerTrade')}:</span></Tooltip>
                        <span className="font-medium text-cts-green-600">
                          ${Number(listData?.performance_summary?.avg_profit_per_trade || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Average profit of winning trades."><span className="text-cts-gray-600 whitespace-nowrap">{t('AvgProfit')}:</span></Tooltip>
                        <span className="font-medium text-cts-green-600">
                          ${Number(listData?.mean_profitable || listData?.performance_summary?.avg_profit_per_win || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Average loss of losing trades."><span className="text-cts-gray-600 whitespace-nowrap">{t('AvgLoss')}:</span></Tooltip>
                        <span className="font-medium text-cts-red-600">
                          ${Math.abs(Number(listData?.mean_loss || listData?.performance_summary?.avg_loss_per_loss || 0)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                    <h4 className="text-sm font-semibold text-cts-gray-700 mb-3"><Tooltip title="Performance breakdown including best/worst trades and RRR."><span>{t('TradePerformance')}</span></Tooltip></h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Highest profit from a single trade."><span className="text-cts-gray-600 whitespace-nowrap">{t('BestTrade')}:</span></Tooltip>
                        <span className="font-medium text-cts-green-600">
                          ${Number(listData?.performance_summary?.best_trade?.profit || listData?.performance_summary?.best_trade?.profit || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Largest loss from a single trade."><span className="text-cts-gray-600 whitespace-nowrap">{t('WorstTrade')}:</span></Tooltip>
                        <span className="font-medium text-cts-red-600">
                          ${Math.abs(Number(listData?.performance_summary?.worst_trade.loss || listData?.performance_summary?.worst_trade?.loss || 0)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Average risk-reward ratio across trades."><span className="text-cts-gray-600 whitespace-nowrap">{t('AvgRRR')}:</span></Tooltip>
                        <span className="font-medium text-cts-blue-600">
                          {Number(listData?.mean_RRR || 0)?.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                    <h4 className="text-sm font-semibold text-cts-gray-700 mb-3"><Tooltip title="Additional indicators providing deeper analytical insight."><span>{t('AdvancedMetrics')}</span></Tooltip></h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Risk-adjusted return: average excess return divided by its volatility."><span className="text-cts-gray-600 whitespace-nowrap">{t('Sharpe Ratio')}:</span></Tooltip>
                        <span className="font-medium text-cts-violet-600">
                          {Number(listData?.sharpe_ratio || 0)?.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Ratio of gross profit to gross loss (values > 1 indicate profitability)."><span className="text-cts-gray-600 whitespace-nowrap">{t('profitfactor')}:</span></Tooltip>
                        <span className="font-medium text-cts-blue-600">
                          {Number(listData?.profit_factor || 0)?.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Total traded volume measured in standard lots (1 lot = 100,000 units FX)."><span className="text-cts-gray-600 whitespace-nowrap">{t('TotalLots')}:</span></Tooltip>
                        <span className="font-medium text-cts-yellow-600">
                          {Number(listData?.sum_volume || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                    <h4 className="text-sm font-semibold text-cts-gray-700 mb-3"><Tooltip title="Aggregated profit and loss breakdown across your trades."><span>{t('FinancialSummary')}</span></Tooltip></h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Total profit from winning trades before subtracting losses and fees."><span className="text-cts-gray-600 whitespace-nowrap">{t('GrossProfit')}:</span></Tooltip>
                        <span className="font-medium text-cts-green-600">
                          ${Number(listData?.performance_summary?.gross_profit || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Sum of trading costs such as commissions and swaps."><span className="text-cts-gray-600 whitespace-nowrap">{t('TotalFees')}:</span></Tooltip>
                        <span className="font-medium text-cts-red-600">
                          ${Number(listData?.performance_summary?.total_fees || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Total profit after subtracting losses and fees."><span className="text-cts-gray-600 whitespace-nowrap">{t('NetProfit')}:</span></Tooltip>
                        <span className={`font-medium ${Number(listData?.sum_net_profit || 0) >= 0 ? 'text-cts-green-600' : 'text-cts-red-600'}`}>
                          ${Number(listData?.sum_net_profit || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="d-flex column-767 p-6 bg-background-secondary rounded-1 border border-cts-gray-200 no-boder" style={{ marginTop: '20px' }}>
              <div className="_consistencyScore_1l4jq_3 _consistency_1na7g_38 mt-4 md:mr-4 lg:mt-0 border border-cts-gray-200" data-sentry-component="ConsistencyScore" data-sentry-source-file="ConsistencyScore.tsx">
                <div className="_consistencyScoreContent_1l4jq_12">
                  <div>
                    <div className="_consistencyScoreHeader_1l4jq_19" data-sentry-component="ScoreHeader" data-sentry-source-file="ScoreHeader.tsx">
                      <h6 className="mb-0 text-headings-h6">{t('consistency_score')}</h6>
                      <div className="_consistencyScoreTooltip_1l4jq_100">
                        <Tooltip title="A measure of how stable your trading performance is over time. Higher scores indicate more consistent results.">
                          <svg className="w-[12px] h-[12px]" width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-sentry-element="InfoIcon" data-sentry-source-file="ScoreHeader.tsx">
                            <g clipPath="url(#clip0_17_307)">
                              <path d="M13.2271 10.4172H10.7731V16.6748H13.2271V10.4172Z" fill="currentColor"></path>
                              <path
                                d="M12.0001 8.55216C12.3191 8.55216 12.6381 8.41719 12.8712 8.19633C13.1044 7.9632 13.2271 7.65645 13.2271 7.32516C13.2271 7.00614 13.0921 6.68713 12.8712 6.454C12.4172 6.00001 11.5952 6.00001 11.1412 6.454C10.908 6.68713 10.7731 7.00614 10.7731 7.32516C10.7731 7.64418 10.908 7.9632 11.1289 8.19633C11.362 8.41719 11.681 8.55216 12.0001 8.55216Z"
                                fill="currentColor"
                              ></path>
                              <path
                                d="M12 0C5.3865 0 0 5.3865 0 12C0 18.6135 5.3865 24 12 24C18.6135 24 24 18.6135 24 12C24 5.3865 18.6258 0 12 0ZM12 21.546C6.7362 21.546 2.45399 17.2638 2.45399 12C2.45399 6.7362 6.7362 2.45399 12 2.45399C17.2638 2.45399 21.546 6.7362 21.546 12C21.546 17.2638 17.2638 21.546 12 21.546Z"
                                fill="currentColor"
                              ></path>
                            </g>
                            <defs>
                              <clipPath id="clip0_17_307"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                            </defs>
                          </svg>
                        </Tooltip>
                      </div>
                    </div>
                    <div className="_scoreLegendWrap_1l4jq_27" data-sentry-component="ScoreLegend" data-sentry-source-file="ScoreLegend.tsx">
                      <div className="_scoreLegend_1l4jq_27"><span className="_scoreLegendDotDanger_1l4jq_36"></span><span className="_scoreLegendLabel_1l4jq_50">0 - 30%</span></div>
                      <div className="_scoreLegend_1l4jq_27"><span className="_scoreLegendDotWarning_1l4jq_36"></span><span className="_scoreLegendLabel_1l4jq_50">30 - 80%</span></div>
                      <div className="_scoreLegend_1l4jq_27"><span className="_scoreLegendDotSuccess_1l4jq_36"></span><span className="_scoreLegendLabel_1l4jq_50">80 - 100%</span></div>
                    </div>
                  </div>
                  <div>
                    <div className="_gaugeContainer_1l4jq_121">
                      <div id="gaugeChart" className="semicircle-gauge">
                        <svg width="316" height="159.215087890625">
                          <g transform="translate(46.28, 28)">
                            <g className="doughnut" transform="translate(111.72000000000003, 111.72000000000003)">
                              <g className="subArc"><path d="M-111.681,-2.949A111.72,111.72,0,0,1,-111.609,-4.982L-89.293,-3.843A89.376,89.376,0,0,0,-89.341,-2.503Z"></path></g>
                              <g className="subArc"><path d="M-111.536,-6.411A111.72,111.72,0,0,1,-111.401,-8.441L-89.131,-6.61A89.376,89.376,0,0,0,-89.22,-5.272Z"></path></g>
                              <g className="subArc"><path d="M-111.283,-9.867A111.72,111.72,0,0,1,-111.085,-11.892L-88.883,-9.371A89.376,89.376,0,0,0,-89.014,-8.036Z"></path></g>
                              <g className="subArc"><path d="M-110.924,-13.313A111.72,111.72,0,0,1,-110.663,-15.331L-88.55,-12.123A89.376,89.376,0,0,0,-88.722,-10.793Z"></path></g>
                              <g className="subArc"><path d="M-110.458,-16.747A111.72,111.72,0,0,1,-110.134,-18.755L-88.131,-14.863A89.376,89.376,0,0,0,-88.345,-13.539Z"></path></g>
                              <g className="subArc"><path d="M-109.885,-20.164A111.72,111.72,0,0,1,-109.5,-22.162L-87.628,-17.589A89.376,89.376,0,0,0,-87.882,-16.272Z"></path></g>
                              <g className="subArc"><path d="M-109.207,-23.562A111.72,111.72,0,0,1,-108.76,-25.547L-87.041,-20.298A89.376,89.376,0,0,0,-87.335,-18.99Z"></path></g>
                              <g className="subArc"><path d="M-108.424,-26.937A111.72,111.72,0,0,1,-107.915,-28.907L-86.369,-22.987A89.376,89.376,0,0,0,-86.704,-21.689Z"></path></g>
                              <g className="subArc"><path d="M-107.536,-30.287A111.72,111.72,0,0,1,-106.967,-32.24L-85.615,-25.655A89.376,89.376,0,0,0,-85.99,-24.367Z"></path></g>
                              <g className="subArc"><path d="M-106.545,-33.607A111.72,111.72,0,0,1,-105.916,-35.541L-84.778,-28.297A89.376,89.376,0,0,0,-85.193,-27.022Z"></path></g>
                              <g className="subArc"><path d="M-105.452,-36.895A111.72,111.72,0,0,1,-104.763,-38.809L-83.86,-30.913A89.376,89.376,0,0,0,-84.314,-32.251Z"></path></g>
                              <g className="subArc"><path d="M-104.257,-40.147A111.72,111.72,0,0,1,-103.509,-42.039L-82.861,-33.499A89.376,89.376,0,0,0,-83.354,-32.251Z"></path></g>
                              <g className="subArc"><path d="M-102.962,-43.361A111.72,111.72,0,0,1,-102.155,-45.229L-81.782,-36.052A89.376,89.376,0,0,0,-82.314,-34.821Z"></path></g>
                              <g className="subArc"><path d="M-101.568,-46.533A111.72,111.72,0,0,1,-100.704,-48.375L-80.625,-38.571A89.376,89.376,0,0,0,-81.195,-37.357Z"></path></g>
                              <g className="subArc"><path d="M-100.076,-49.661A111.72,111.72,0,0,1,-99.155,-51.475L-79.39,-41.053A89.376,89.376,0,0,0,-79.997,-39.857Z"></path></g>
                              <g className="subArc"><path d="M-98.488,-52.74A111.72,111.72,0,0,1,-97.511,-54.525L-78.079,-43.495A89.376,89.376,0,0,0,-78.723,-42.318Z"></path></g>
                              <g className="subArc"><path d="M-96.805,-55.769A111.72,111.72,0,0,1,-95.773,-57.522L-76.692,-45.895A89.376,89.376,0,0,0,-77.372,-44.739Z"></path></g>
                              <g className="subArc"><path d="M-95.029,-58.744A111.72,111.72,0,0,1,-93.943,-60.465L-75.232,-48.251A89.376,89.376,0,0,0,-75.948,-47.117Z"></path></g>
                              <g className="subArc"><path d="M-93.161,-61.663A111.72,111.72,0,0,1,-92.023,-63.349L-73.7,-50.561A89.376,89.376,0,0,0,-74.45,-49.45Z"></path></g>
                              <g className="subArc"><path d="M-91.204,-64.522A111.72,111.72,0,0,1,-90.014,-66.172L-72.096,-52.822A89.376,89.376,0,0,0,-72.881,-51.734Z"></path></g>
                              <g className="subArc"><path d="M-89.16,-67.319A111.72,111.72,0,0,1,-87.919,-68.932L-70.423,-55.033A89.376,89.376,0,0,0,-71.241,-53.97Z"></path></g>
                              <g className="subArc"><path d="M-87.029,-70.052A111.72,111.72,0,0,1,-85.739,-71.625L-68.683,-57.19A89.376,89.376,0,0,0,-69.534,-56.153Z"></path></g>
                              <g className="subArc"><path d="M-84.815,-72.717A111.72,111.72,0,0,1,-83.477,-74.25L-66.876,-59.293A89.376,89.376,0,0,0,-67.759,-58.282Z"></path></g>
                              <g className="subArc"><path d="M-82.519,-75.312A111.72,111.72,0,0,1,-81.134,-76.802L-65.006,-61.338A89.376,89.376,0,0,0,-65.919,-60.356Z"></path></g>
                              <g className="subArc"><path d="M-80.144,-77.835A111.72,111.72,0,0,1,-78.713,-79.282L-63.072,-63.324A89.376,89.376,0,0,0,-64.015,-62.371Z"></path></g>
                              <g className="subArc"><path d="M-77.692,-80.283A111.72,111.72,0,0,1,-76.217,-81.684L-61.078,-65.25A89.376,89.376,0,0,0,-62.05,-64.326Z"></path></g>
                              <g className="subArc"><path d="M-75.165,-82.654A111.72,111.72,0,0,1,-73.647,-84.009L-59.025,-67.113A89.376,89.376,0,0,0,-60.026,-66.219Z"></path></g>
                              <g className="subArc"><path d="M-72.565,-84.945A111.72,111.72,0,0,1,-71.006,-86.252L-56.916,-68.911A89.376,89.376,0,0,0,-57.943,-68.049Z"></path></g>
                              ```
                              <g className="subArc"><path d="M-69.896,-87.154A111.72,111.72,0,0,1,-68.298,-88.413L-54.751,-70.643A89.376,89.376,0,0,0,-55.805,-69.813Z"></path></g>
                              <g className="subArc"><path d="M-67.16,-89.28A111.72,111.72,0,0,1,-65.523,-90.488L-52.534,-72.306A89.376,89.376,0,0,0,-53.613,-71.51Z"></path></g>
                              <g className="subArc"><path d="M-64.359,-91.32A111.72,111.72,0,0,1,-62.685,-92.477L-50.267,-73.901A89.376,89.376,0,0,0,-51.37,-73.138Z"></path></g>
                              <g className="subArc"><path d="M-61.496,-93.272A111.72,111.72,0,0,1,-59.787,-94.376L-47.951,-75.424A89.376,89.376,0,0,0,-49.077,-74.696Z"></path></g>
                              <g className="subArc"><path d="M-58.574,-95.134A111.72,111.72,0,0,1,-56.832,-96.185L-45.589,-76.875A89.376,89.376,0,0,0,-46.737,-76.182Z"></path></g>
                              <g className="subArc"><path d="M-55.596,-96.905A111.72,111.72,0,0,1,-53.822,-97.901L-43.183,-78.252A89.376,89.376,0,0,0,-44.352,-77.595Z"></path></g>
                              <g className="subArc"><path d="M-52.564,-98.582A111.72,111.72,0,0,1,-50.76,-99.523L-40.735,-79.553A89.376,89.376,0,0,0,-41.925,-78.933Z"></path></g>
                              <g className="subArc"><path d="M-49.481,-100.165A111.72,111.72,0,0,1,-47.649,-101.049L-38.249,-80.778A89.376,89.376,0,0,0,-39.457,-80.195Z"></path></g>
                              <g className="subArc"><path d="M-46.351,-101.651A111.72,111.72,0,0,1,-44.493,-102.478L-35.725,-81.925A89.376,89.376,0,0,0,-36.951,-81.38Z"></path></g>
                              <g className="subArc"><path d="M-43.177,-103.039A111.72,111.72,0,0,1,-41.293,-103.809L-33.168,-82.994A89.376,89.376,0,0,0,-34.409,-82.487Z"></path></g>
                              <g className="subArc"><path d="M-39.961,-104.329A111.72,111.72,0,0,1,-38.054,-105.039L-30.578,-83.983A89.376,89.376,0,0,0,-31.835,-83.514Z"></path></g>
                              <g className="subArc"><path d="M-36.706,-105.518A111.72,111.72,0,0,1,-34.779,-106.169L-27.959,-84.89A89.376,89.376,0,0,0,-29.23,-84.461Z"></path></g>
                              <g className="subArc"><path d="M-33.416,-106.605A111.72,111.72,0,0,1,-31.469,-107.196L-25.313,-85.717A89.376,89.376,0,0,0,-26.596,-85.327Z"></path></g>
                              <g className="subArc"><path d="M-30.094,-107.59A111.72,111.72,0,0,1,-28.13,-108.121L-22.643,-86.46A89.376,89.376,0,0,0,-23.938,-86.111Z"></path></g>
                              <g className="subArc"><path d="M-26.743,-108.472A111.72,111.72,0,0,1,-24.764,-108.941L-19.95,-87.121A89.376,89.376,0,0,0,-21.256,-86.812Z"></path></g>
                              <g className="subArc"><path d="M-23.367,-109.249A111.72,111.72,0,0,1,-21.373,-109.656L-17.239,-87.698A89.376,89.376,0,0,0,-18.553,-87.429Z"></path></g>
                              <g className="subArc"><path d="M-19.967,-109.921A111.72,111.72,0,0,1,-17.963,-110.267L-14.511,-88.19A89.376,89.376,0,0,0,-15.833,-87.962Z"></path></g>
                              <g className="subArc"><path d="M-16.549,-110.488A111.72,111.72,0,0,1,-14.534,-110.771L-11.769,-88.598A89.376,89.376,0,0,0,-13.098,-88.411Z"></path></g>
                              <g className="subArc"><path d="M-13.115,-110.948A111.72,111.72,0,0,1,-11.092,-111.168L-9.016,-88.92A89.376,89.376,0,0,0,-10.35,-88.775Z"></path></g>
                              <g className="subArc"><path d="M-9.668,-111.301A111.72,111.72,0,0,1,-7.64,-111.458L-6.254,-89.157A89.376,89.376,0,0,0,-7.592,-89.053Z"></path></g>
                              <g className="subArc"><path d="M-6.212,-111.547A111.72,111.72,0,0,1,-4.179,-111.642L-3.487,-89.308A89.376,89.376,0,0,0,-4.826,-89.246Z"></path></g>
                              <g className="subArc"><path d="M-2.749,-111.686A111.72,111.72,0,0,1,-0.715,-111.718L-0.715,-89.373A89.376,89.376,0,0,0,-2.057,-89.352Z"></path></g>
                              <g className="subArc"><path d="M0.715,-111.718A111.72,111.72,0,0,1,2.749,-111.686L2.057,-89.352A89.376,89.376,0,0,0,0.715,-89.373Z"></path></g>
                              <g className="subArc"><path d="M4.179,-111.642A111.72,111.72,0,0,1,6.212,-111.547L4.826,-89.246A89.376,89.376,0,0,0,3.487,-89.308Z"></path></g>
                              <g className="subArc"><path d="M7.64,-111.458A111.72,111.72,0,0,1,9.668,-111.301L7.592,-89.053A89.376,89.376,0,0,0,6.254,-89.157Z"></path></g>
                              <g className="subArc"><path d="M11.092,-111.168A111.72,111.72,0,0,1,13.115,-110.948L10.35,-88.775A89.376,89.376,0,0,0,9.016,-88.92Z"></path></g>
                              <g className="subArc"><path d="M14.534,-110.771A111.72,111.72,0,0,1,16.549,-110.488L13.098,-88.411A89.376,89.376,0,0,0,11.769,-88.598Z"></path></g>
                              <g className="subArc"><path d="M17.963,-110.267A111.72,111.72,0,0,1,19.967,-109.921L15.833,-87.962A89.376,89.376,0,0,0,14.511,-88.19Z"></path></g>
                              <g className="subArc"><path d="M21.373,-109.656A111.72,111.72,0,0,1,23.367,-109.249L18.553,-87.429A89.376,89.376,0,0,0,17.239,-87.698Z"></path></g>
                              <g className="subArc"><path d="M24.764,-108.941A111.72,111.72,0,0,1,26.743,-108.472L21.256,-86.812A89.376,89.376,0,0,0,19.95,-87.121Z"></path></g>
                              <g className="subArc"><path d="M28.13,-108.121A111.72,111.72,0,0,1,30.094,-107.59L23.938,-86.111A89.376,89.376,0,0,0,22.643,-86.46Z"></path></g>
                              <g className="subArc"><path d="M31.469,-107.196A111.72,111.72,0,0,1,33.416,-106.605L26.596,-85.327A89.376,89.376,0,0,0,25.313,-85.717Z"></path></g>
                              <g className="subArc"><path d="M34.779,-106.169A111.72,111.72,0,0,1,36.706,-105.518L29.23,-84.461A89.376,89.376,0,0,0,27.959,-84.89Z"></path></g>
                              <g className="subArc"><path d="M38.054,-105.039A111.72,111.72,0,0,1,39.961,-104.329L31.835,-83.514A89.376,89.376,0,0,0,30.578,-83.983Z"></path></g>
                              <g className="subArc"><path d="M41.293,-103.809A111.72,111.72,0,0,1,43.177,-103.039L34.409,-82.487A89.376,89.376,0,0,0,33.168,-82.994Z"></path></g>
                              <g className="subArc">
                                <path d="M44.490,-102.478A111.720,111.720,0,0,1,46.350,-101.650L36.938,-81.383A89.376,89.376,0,0,0,35.713,-81.926Z"></path>
                              </g>
                              <g className="subArc">
                                <path d="M47.642,-101.049A111.720,111.720,0,0,1,49.480,-100.160L39.437,-80.200A89.376,89.376,0,0,0,38.228,-80.779Z"></path>
                              </g>
                              <g className="subArc">
                                <path d="M50.747,-99.521A111.720,111.720,0,0,1,52.560,-98.573L41.892,-78.936A89.376,89.376,0,0,0,40.699,-79.551Z"></path>
                              </g>
                              <g className="subArc">
                                <path d="M53.802,-97.901A111.720,111.720,0,0,1,55.589,-96.892L44.300,-77.595A89.376,89.376,0,0,0,43.122,-78.245Z"></path>
                              </g>
                              <g className="subArc">
                                <path d="M56.803,-96.186A111.720,111.720,0,0,1,58.562,-95.118L46.661,-76.175A89.376,89.376,0,0,0,45.497,-76.860Z"></path>
                              </g>
                              <g className="subArc">
                                <path d="M59.747,-94.383A111.720,111.720,0,0,1,61.476,-93.255L48.973,-74.680A89.376,89.376,0,0,0,47.823,-75.399Z"></path>
                              </g>
                              <g className="subArc">
                                <path d="M62.630,-92.489A111.720,111.720,0,0,1,64.327,-91.305L51.236,-73.112A89.376,89.376,0,0,0,50.099,-73.864Z"></path>
                              </g>
                              <g className="subArc">
                                <path d="M65.451,-90.512A111.720,111.720,0,0,1,67.114,-89.270L53.449,-71.473A89.376,89.376,0,0,0,52.325,-72.257Z"></path>
                              </g>
                              <g className="subArc">
                                <path d="M68.207,-88.449A111.720,111.720,0,0,1,69.944,-87.160L55.610,-69.765A89.376,89.376,0,0,0,54.498,-70.580Z"></path>
                              </g>
                              <g className="subArc"><path d="M71.006,-86.252A111.72,111.72,0,0,1,72.565,-84.945L57.943,-68.049A89.376,89.376,0,0,0,56.916,-68.911Z"></path></g>
                              <g className="subArc"><path d="M73.647,-84.009A111.72,111.72,0,0,1,75.165,-82.654L60.026,-66.219A89.376,89.376,0,0,0,59.025,-67.113Z"></path></g>
                              <g className="subArc"><path d="M76.217,-81.684A111.72,111.72,0,0,1,77.692,-80.283L62.05,-64.326A89.376,89.376,0,0,0,61.078,-65.25Z"></path></g>
                              <g className="subArc"><path d="M78.713,-79.282A111.72,111.72,0,0,1,80.144,-77.835L64.015,-62.371A89.376,89.376,0,0,0,63.072,-63.324Z"></path></g>
                              <g className="subArc"><path d="M81.134,-76.802A111.72,111.72,0,0,1,82.519,-75.312L65.919,-60.356A89.376,89.376,0,0,0,65.006,-61.338Z"></path></g>
                              <g className="subArc"><path d="M83.477,-74.25A111.72,111.72,0,0,1,84.815,-72.717L67.759,-58.282A89.376,89.376,0,0,0,66.876,-59.293Z"></path></g>
                              <g className="subArc"><path d="M85.739,-71.625A111.72,111.72,0,0,1,87.029,-70.052L69.534,-56.153A89.376,89.376,0,0,0,68.683,-57.19Z"></path></g>
                              <g className="subArc"><path d="M87.919,-68.932A111.72,111.72,0,0,1,89.16,-67.319L71.241,-53.97A89.376,89.376,0,0,0,70.423,-55.033Z"></path></g>
                              <g className="subArc"><path d="M90.014,-66.172A111.72,111.72,0,0,1,91.204,-64.522L72.881,-51.734A89.376,89.376,0,0,0,72.096,-52.822Z"></path></g>
                              <g className="subArc"><path d="M92.023,-63.349A111.72,111.72,0,0,1,93.161,-61.663L74.45,-49.45A89.376,89.376,0,0,0,73.7,-50.561Z"></path></g>
                              <g className="subArc"><path d="M93.943,-60.465A111.72,111.72,0,0,1,95.029,-58.744L75.948,-47.117A89.376,89.376,0,0,0,75.232,-48.251Z"></path></g>
                              <g className="subArc"><path d="M95.773,-57.522A111.72,111.72,0,0,1,96.805,-55.769L77.372,-44.739A89.376,89.376,0,0,0,76.692,-45.895Z"></path></g>
                              <g className="subArc"><path d="M97.511,-54.525A111.72,111.72,0,0,1,98.488,-52.74L78.723,-42.318A89.376,89.376,0,0,0,78.079,-43.495Z"></path></g>
                              <g className="subArc"><path d="M99.155,-51.475A111.72,111.72,0,0,1,100.076,-49.661L79.997,-39.857A89.376,89.376,0,0,0,79.39,-41.053Z"></path></g>
                              <g className="subArc"><path d="M100.704,-48.375A111.72,111.72,0,0,1,101.568,-46.533L81.195,-37.357A89.376,89.376,0,0,0,80.625,-38.571Z"></path></g>
                              <g className="subArc"><path d="M102.155,-45.229A111.72,111.72,0,0,1,102.962,-43.361L82.314,-34.821A89.376,89.376,0,0,0,81.782,-36.052Z"></path></g>
                              <g className="subArc"><path d="M103.509,-42.039A111.72,111.72,0,0,1,104.257,-40.147L83.354,-32.251A89.376,89.376,0,0,0,82.861,-33.499Z"></path></g>
                              <g className="subArc"><path d="M104.763,-38.809A111.72,111.72,0,0,1,105.452,-36.895L84.314,-29.651A89.376,89.376,0,0,0,83.86,-30.913Z"></path></g>
                              <g className="subArc"><path d="M105.916,-35.541A111.72,111.72,0,0,1,106.545,-33.607L85.193,-27.022A89.376,89.376,0,0,0,84.778,-28.297Z"></path></g>
                              <g className="subArc"><path d="M106.967,-32.24A111.72,111.72,0,0,1,107.536,-30.287L85.99,-24.367A89.376,89.376,0,0,0,85.615,-25.655Z"></path></g>
                              <g className="subArc"><path d="M107.915,-28.907A111.72,111.72,0,0,1,108.424,-26.937L86.704,-21.689A89.376,89.376,0,0,0,86.369,-22.987Z"></path></g>
                              <g className="subArc"><path d="M108.76,-25.547A111.72,111.72,0,0,1,109.207,-23.562L87.335,-18.99A89.376,89.376,0,0,0,87.041,-20.298Z"></path></g>
                              <g className="subArc"><path d="M109.5,-22.162A111.72,111.72,0,0,1,109.885,-20.164L87.882,-16.272A89.376,89.376,0,0,0,87.628,-17.589Z"></path></g>
                              <g className="subArc"><path d="M110.134,-18.755A111.72,111.72,0,0,1,110.458,-16.747L88.345,-13.539A89.376,89.376,0,0,0,88.131,-14.863Z"></path></g>
                              <g className="subArc"><path d="M110.663,-15.331A111.72,111.72,0,0,1,110.924,-13.313L88.722,-10.793A89.376,89.376,0,0,0,88.55,-12.123Z"></path></g>
                              <g className="subArc"><path d="M111.085,-11.892A111.72,111.72,0,0,1,111.283,-9.867L89.014,-8.036A89.376,89.376,0,0,0,88.883,-9.371Z"></path></g>
                              <g className="subArc"><path d="M111.401,-8.441A111.72,111.72,0,0,1,111.536,-6.411L89.22,-5.272A89.376,89.376,0,0,0,89.131,-6.61Z"></path></g>
                              <g className="subArc"><path d="M111.609,-4.982A111.72,111.72,0,0,1,111.681,-2.949L89.341,-2.503A89.376,89.376,0,0,0,89.293,-3.843Z"></path></g>
                            </g>
                            <g className="pointer"></g>
                            <g className="value-text" transform="translate(111.72000000000003, 94.48000000000002)">
                              <text
                                transform="rotate(0)"
                                style={{
                                  fontSize: '15.9264px',
                                  fill: 'rgb(54, 55, 59)',
                                  textShadow: 'none',
                                  fontWeight: 600,
                                  textAnchor: 'middle',
                                }}
                              >{listData && (Number(listData?.consistency_score) * 100)?.toFixed(2)}%</text>
                            </g>
                            <g className="tick-value" transform="translate(-7.985230440704399, 112.57407997142886)">
                              <text
                                transform="rotate(0)"
                                style={{
                                  fontSize: 10,
                                  fill: 'rgb(162, 172, 189)',
                                  fontWeight: 600,
                                  textAnchor: 'end',
                                }}
                              >0%</text>
                            </g>
                            <g className="tick-value" transform="translate(41.96029577407809, 17.158814634069998)">
                              <text
                                transform="rotate(0)"
                                style={{
                                  fontSize: 10,
                                  fill: 'rgb(162, 172, 189)',
                                  fontWeight: 600,
                                  textAnchor: 'end',
                                }}
                              >30%</text>
                            </g>
                            <g className="tick-value" transform="translate(111.72000000000001, -6.265439999999998)">
                              <text
                                transform="rotate(0)"
                                style={{
                                  fontSize: 10,
                                  fill: 'rgb(162, 172, 189)',
                                  fontWeight: 600,
                                  textAnchor: 'middle',
                                }}
                              >50%</text>
                            </g>
                            <g className="tick-value" transform="translate(207.90800442142398, 43.17520671011577)">
                              <text
                                transform="rotate(0)"
                                style={{
                                  fontSize: 10,
                                  fill: 'rgb(162, 172, 189)',
                                  fontWeight: 600,
                                  textAnchor: 'start',
                                }}
                              >80%</text>
                            </g>
                            <g className="tick-value" transform="translate(231.42523044070447, 112.57407997142886)">
                              <text
                                transform="rotate(0)"
                                style={{
                                  fontSize: 10,
                                  fill: 'rgb(162, 172, 189)',
                                  fontWeight: 600,
                                  textAnchor: 'start',
                                }}
                              >100%</text>
                            </g>
                          </g>
                        </svg>
                      </div>
                      <div className="_scoreLevelLabel_1l4jq_65 _scoreLevelLabelPoor_1l4jq_87" style={{ color: Number((Number(listData?.consistency_score) * 100)?.toFixed(2)) > 50 ? '#03C7B4' : '#FF3648' }}>{listData && Number((Number(listData?.consistency_score) * 100)?.toFixed(2)) > 50 ? 'Good' : 'Poor'}</div>
                    </div>
                  </div>
                </div>
                <div className="_gradientWrapper_vdvau_18 _large_vdvau_3 bg-functional-danger _consistencyScoreGradient_1l4jq_110" data-sentry-component="Gradient" data-sentry-source-file="Gradient.tsx"></div>
              </div>
              <div className="_objectives_1na7g_42 mt-3 rounded-1 border border-cts-gray-200 flex-grow-1 bg-background-secondary md:mt-0 xl:mt-0" data-testid="objectives-container" data-sentry-component="TradingObjectivesWrapper" data-sentry-source-file="TradingObjectivesWrapper.tsx">
                <h6 className="m-0 rounded-lg p-3 pb-1 text-headings-h6 md:p-4">{t('objectives')}</h6>
                <table className="_table_11ccc_13 _tradingObjectivesTable_13r60_4">
                  <thead>
                    <tr>
                      <th colSpan={1} style={{ width: 280, minWidth: 20, maxWidth: Number.MAX_VALUE }}>
                        <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">
                          <div className="text-headings-headline text-content-secondary">{t('trading_objectives')}</div>
                        </div>
                      </th>
                      <th colSpan={1} style={{ width: 150, minWidth: 20, maxWidth: Number.MAX_VALUE }}>
                        <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx"><div className="text-headings-headline text-content-secondary">{t('Results')}</div></div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="cursor-pointer" data-testid="trading-objectives-minTradingDays">
                      <td tabIndex={0} style={{ width: 280, minWidth: 20, maxWidth: 9.0072e15 }}><div className="text-body-small text-content-active md:text-body-medium"><Tooltip title="Maximum loss allowed for today based on account rules."><span>{t('Todayspermittedloss')}</span></Tooltip></div></td>
                      <td tabIndex={1} style={{ width: 150, minWidth: 20, maxWidth: 9.0072e15 }}><div className="text-body-small text-content-secondary md:text-body-medium md:text-content-primary">
                        {listData && <span>${Number(listData?.today_permitted_loss).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>}
                      </div>
                      </td>

                    </tr>
                    <tr className="cursor-pointer" data-testid="trading-objectives-maxDailyLoss">
                      <td tabIndex={0} style={{ width: '280px', minWidth: '20px', maxWidth: '9.0072e15px' }}>
                        <div className="text-body-small text-content-active md:text-body-medium"><Tooltip title="Total maximum drawdown allowed from the initial balance."><span>{t('Maxpermittedloss')}</span></Tooltip> </div>
                      </td>
                      <td tabIndex={1} style={{ width: '200px', minWidth: 20, maxWidth: 9.0072e15 }}>
                        {listData &&
                          <div className="text-body-small text-content-secondary md:text-body-medium md:text-content-primary">
                            <span>
                              ${Math.abs(Number(listData?.max_permitted_loss)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> ({((Number(listData?.max_permitted_loss) / Number(listData?.balance_init)) * 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%)</div>}
                      </td>
                    </tr>
                    <tr className="cursor-pointer" data-testid="trading-objectives-profitTarget">
                      <td tabIndex={0} style={{ width: '280px', minWidth: 20, maxWidth: 9.0072e15 }}>
                        <div className="text-body-small text-content-active md:text-body-medium"><Tooltip title="Net profit (or loss) realized today."><span>{t('Todayprofit')}</span></Tooltip> </div>
                      </td>
                      <td tabIndex={1} style={{ width: '150px', minWidth: 20, maxWidth: 9.0072e15 }}>
                        {listData && <div className="text-body-small text-content-secondary md:text-body-medium md:text-content-primary">
                          <span>{(Number(listData?.net_profit_today)) < 0 ? "-" : ""}${Math.abs(Number(listData?.net_profit_today)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                        </div>}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            {/* <div className="_chartContainer_1na7g_30">
            <div className="_chartWrapper_1na7g_30">
              <div className="_chartHeader_1na7g_30">
                <h6 className="_chartTitle_1na7g_30">Biểu đồ giao dịch</h6>
                </div>
              <div className="_chartContent_1na7g_30">
                <div className="_chartPlaceholder_1na7g_30">Chưa có dữ liệu</div>
              </div>
                </div>
            </div> */}

            {isDown && <div className="h-[270px]" />}

            {showChart1 && listData?.behavioral_analysis && (
              <div className="grid grid-cols-1 md:grid-cols-2 mt-6 gap-6">
                {/* Behavioral Analysis Section */}
                <div className="bg-background-secondary rounded-1 p-6 border border-cts-gray-200 no-boder">
                  <div className="flex items-center gap-3 mb-4">
                    <h3 className="text-headings-h6 text-content-primary"><Tooltip title="Analysis of trading behaviors and patterns that may impact results."><span>{t('BehavioralAnalysis')}</span></Tooltip></h3>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                      <Tooltip title="High number of quick, back-to-back trades in a short period."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('RapidFireTrades')}</span></Tooltip>
                      <span className="text-cts-blue-600 font-semibold">{listData?.behavioral_analysis.rapid_fire_trades || 0}</span>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                      <Tooltip title="Trades taken impulsively to recover recent losses."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('RevengeTrades')}</span></Tooltip>
                      <span className="text-cts-red-600 font-semibold">{listData?.behavioral_analysis.revenge_trades || 0}</span>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                      <Tooltip title="Longest streak of winning trades in a row."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('MaxConsecutiveWins')}</span></Tooltip>
                      <span className="text-cts-green-600 font-semibold">{listData?.behavioral_analysis.max_consecutive_wins || 0}</span>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                      <Tooltip title="Longest streak of losing trades in a row."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('MaxConsecutiveLosses')}</span></Tooltip>
                      <span className="text-cts-red-600 font-semibold">{listData?.behavioral_analysis.max_consecutive_losses || 0}</span>
                    </div>
                  </div>

                  {/* Behavioral Flags */}
                  {listData && listData?.behavioral_analysis.behavioral_flags && (
                    <div className="mt-4">
                      <h4 className="text-lg font-semibold text-cts-gray-800 mb-3"><Tooltip title="Indicators that highlight potential risk-prone behaviors."><span>{t('BehavioralFlags')}</span></Tooltip></h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${listData?.behavioral_analysis.behavioral_flags.high_frequency_trading ? 'bg-cts-red-500' : 'bg-cts-green-500'}`}></div>
                          <Tooltip title="Very frequent trading activity, which may increase risk."><span className="text-sm text-cts-gray-700 whitespace-nowrap">{t('HighFrequencyTrading')}</span></Tooltip>
                          <span className={`ml-auto text-xs px-2 py-1 rounded-full ${listData?.behavioral_analysis.behavioral_flags.high_frequency_trading ? 'bg-cts-red-100 text-cts-red-800' : 'bg-cts-green-100 text-cts-green-800'}`}>
                            {listData?.behavioral_analysis.behavioral_flags.high_frequency_trading ? 'Yes' : 'No'}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${listData?.behavioral_analysis.behavioral_flags.revenge_trading_detected ? 'bg-cts-red-500' : 'bg-cts-green-500'}`}></div>
                          <Tooltip title="Signals taking trades driven by emotions after losses."><span className="text-sm text-cts-gray-700 whitespace-nowrap">{t('RevengeTradingDetected')}</span></Tooltip>
                          <span className={`ml-auto text-xs px-2 py-1 rounded-full ${listData?.behavioral_analysis.behavioral_flags.revenge_trading_detected ? 'bg-cts-red-100 text-cts-red-800' : 'bg-cts-green-100 text-cts-green-800'}`}>
                            {listData?.behavioral_analysis.behavioral_flags.revenge_trading_detected ? 'Yes' : 'No'}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${listData?.behavioral_analysis.behavioral_flags.long_losing_streaks ? 'bg-cts-red-500' : 'bg-cts-green-500'}`}></div>
                          <Tooltip title="Extended sequences of losses that may require risk adjustments."><span className="text-sm text-cts-gray-700 whitespace-nowrap">{t('LongLosingStreaks')}</span></Tooltip>
                          <span className={`ml-auto text-xs px-2 py-1 rounded-full ${listData?.behavioral_analysis.behavioral_flags.long_losing_streaks ? 'bg-cts-red-100 text-cts-red-800' : 'bg-cts-green-100 text-cts-green-800'}`}>
                            {listData?.behavioral_analysis.behavioral_flags.long_losing_streaks ? 'Yes' : 'No'}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  {/* Risk Management Section */}
                  <div className="bg-background-secondary rounded-1 p-6 border border-cts-gray-200 no-boder">
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-headings-h6 text-content-primary"><Tooltip title="Key measures that quantify and monitor trading risk."><span>{t('RiskManagement')}</span></Tooltip></h3>
                    </div>

                    {listData && <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                        <Tooltip title="Ratio of gross profit to gross loss (values > 1 indicate profitability)."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('profitfactor')}</span></Tooltip>
                        <span className="text-cts-green-600 font-semibold">
                          {listData?.risk_management ? Number(listData?.risk_management.profit_factor).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                        <Tooltip title="Average expected profit per trade (win/loss adjusted)."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('Expectancy')}</span></Tooltip>
                        <span className={`font-semibold ${listData?.risk_management && Number(listData?.risk_management.expectancy) >= 0 ? 'text-cts-green-600' : 'text-cts-red-600'}`}>
                          {listData?.risk_management ? Number(listData?.risk_management.expectancy).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                        <Tooltip title="Largest peak-to-trough equity decline."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('MaxDrawdown')}</span></Tooltip>
                        <span className="text-cts-red-600 font-semibold">
                          {listData?.risk_management ? Number(listData?.risk_management.max_drawdown).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                        <Tooltip title="Max drawdown expressed as a percentage of equity."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('MaxDrawdown')} %</span></Tooltip>
                        <span className="text-cts-red-600 font-semibold">
                          {listData?.risk_management ? Number(listData?.risk_management.max_drawdown_percent).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}%
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                        <Tooltip title="Average trade size (lots) over the evaluated period."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('AverageVolume')}</span></Tooltip>
                        <span className="text-cts-blue-600 font-semibold">
                          {listData?.risk_management ? Number(listData?.risk_management.average_volume).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                        <Tooltip title="Largest trade size (lots) recorded."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('MaxVolume')}</span></Tooltip>
                        <span className="text-cts-blue-600 font-semibold">
                          {listData?.risk_management?.max_volume ? Number(listData?.risk_management.max_volume).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                        <Tooltip title="Smallest trade size (lots) recorded."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('MinVolume')}</span></Tooltip>
                        <span className="text-cts-blue-600 font-semibold">
                          {listData?.risk_management?.min_volume ? Number(listData?.risk_management.min_volume).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                        </span>
                      </div>
                    </div>}
                    {/* Risk Sub-metrics */}
                    {listData?.risk_management?.rick_metrics && (
                      <div className="mt-4">
                        <h4 className="text-lg font-semibold text-cts-gray-800 mb-3">{t('RiskSubmetrics')}</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center p-2 bg-trang rounded-lg shadow-cts-sm">
                            <span className="text-sm text-cts-gray-700 whitespace-nowrap">{t('LargestLoss')}</span>
                            <span className="text-cts-red-600 font-semibold text-sm">
                              ${Number(listData?.risk_management.rick_metrics.largest_loss).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                          </div>

                          <div className="flex justify-between items-center p-2 bg-trang rounded-lg shadow-cts-sm">
                            <span className="text-sm text-cts-gray-700 whitespace-nowrap">{t('LargestWin')}</span>
                            <span className="text-cts-green-600 font-semibold text-sm">
                              ${Number(listData?.risk_management.rick_metrics.largest_win).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                          </div>

                          <div className="flex justify-between items-center p-2 bg-trang rounded-lg shadow-cts-sm">
                            <span className="text-sm text-cts-gray-700 whitespace-nowrap">{t('Win/LossRatio')}</span>
                            <span className="text-cts-blue-600 font-semibold text-sm">
                              {Number(listData?.risk_management.rick_metrics.win_loss_ratio).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                          </div>

                          <div className="flex justify-between items-center p-2 bg-trang rounded-lg shadow-cts-sm">
                            <span className="text-sm text-cts-gray-700 whitespace-nowrap">{t('DrawdownPeriods')}</span>
                            <span className="text-cts-orange-600 font-semibold text-sm">
                              {listData?.risk_management.rick_metrics.drawdown_periods}
                            </span>
                          </div>

                          <div className="flex justify-between items-center p-2 bg-trang rounded-lg shadow-cts-sm">
                            <span className="text-sm text-cts-gray-700 whitespace-nowrap">{t('AvgDrawdownDuration')}</span>
                            <span className="text-cts-orange-600 font-semibold text-sm">
                              {Number(listData?.risk_management.rick_metrics.avg_drawdown_duration).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} {t('Days')}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

              </div>)}

            {listData?.intradays_strategy_performance && showChart2 && (
              <div className="bg-background-secondary rounded-1 mt-6 p-6 border border-cts-gray-200 w-full pdf-section no-boder">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-headings-h6 text-content-primary"><Tooltip title="Performance of your strategies within the trading day, by intraday intervals."><span>{t('IntradayStrategyPerformance')}</span></Tooltip></h3>
                </div>
                <PerformanceChart data={listData?.intradays_strategy_performance} />
              </div>
            )}

            {isDown && <div className="h-[310px]" />}

            {/* Time Analysis Charts */}
            {listData?.time_analysis && showChart3 && (
              <div className="bg-background-secondary rounded-1 mt-6 p-6 border border-cts-gray-200 w-full pdf-section no-boder">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-headings-h6 text-content-primary"><Tooltip title="Analysis of results grouped by time (months, days, hours)."><span>{t('TimebasedAnalysis')}</span></Tooltip></h3>
                </div>
                <DashboardCharts
                  monthlyAnalysis={listData?.time_analysis.monthly_analysis}
                />
              </div>
            )}
            {listData?.time_analysis && showChart3 && (
              <div className="bg-background-secondary rounded-1 mt-6 p-6 border border-cts-gray-200 pdf-section no-boder">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-headings-h6 text-content-primary"><Tooltip title="Analysis of results grouped by time (months, days, hours)."><span>{t('TimebasedDayInWeekAnalysis')}</span></Tooltip></h3>
                </div>
                <DashboardCharts2
                  dailyAnalysis={listData?.time_analysis.daily_analysis}
                />
              </div>
            )}
            {listData?.time_analysis && showChart3 && (
              <div className="bg-background-secondary rounded-1 mt-6 p-6 border border-cts-gray-200 pdf-section no-boder">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-headings-h6 text-content-primary"><Tooltip title="Analysis of results grouped by time (months, days, hours)."><span>{t('TimebasedHourAnalysis')}</span></Tooltip></h3>
                </div>
                <DashboardCharts3
                  hourlyAnalysis={listData?.time_analysis.hourly_analysis}
                />
              </div>
            )}

            {/* Equity Simulation Section */}
            <div className="mt-6 pdf-section">
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-cts-gray-200 shadow-cts-sm">
                <div className="flex items-center gap-4 mb-6">
                  <div>
                    <div className="text-xl font-bold text-cts-gray-900 mb-1">
                      {t('EquitySimulation')}
                    </div>
                    <p className="text-sm text-cts-gray-600">{t('EquitySimulationDesc1')}</p>
                  </div>
                </div>

                {equityCurves && avgDataTable ? (
                  <TradingChart
                    equityCurves={equityCurves}
                    avgDataTable={avgDataTable}
                  />
                ) : (
                  <>
                    {showEquitySimulation && equitySimulationData ? (
                      <>
                        <TradingChart
                          equityCurves={equitySimulationData.equity_curves}
                          avgDataTable={equitySimulationData.analyze_equity_curves}
                        />
                      </>
                    ) : (
                      <div className="bg-trang rounded-lg p-8 border border-gray-100 text-center">
                        <div className="text-4xl mb-4">⏳</div>
                        <h4 className="text-lg font-semibold text-cts-gray-900 mb-2">{t('LoadingSimulation')}</h4>
                        <p className="text-cts-gray-600 mb-4">
                          {t('EquitySimulationDesc2')}

                        </p>
                        <div className="text-sm text-cts-gray-500">
                          {listData ? (
                            <div className="space-y-1">
                              <div>{t('UsingActualtradingData')}:</div>
                              <div className="grid grid-cols-2 gap-4 text-xs">
                                <div>{t('Capital')}: <span className="font-semibold">${listData?.balance_init?.toLocaleString()}</span></div>
                                <div>{t('winrate')}: <span className="font-semibold">{listData?.win_rate?.toFixed(1)}%</span></div>
                                <div>RRR: <span className="font-semibold">{listData?.mean_RRR?.toFixed(2)}</span></div>
                                <div>{t('TotalTrades')}: <span className="font-semibold">{listData?.total_trades}</span></div>
                                <div>{t('RawTrades')}: <span className="font-semibold">{listData?.raw_trades?.length || 0}</span></div>
                                <div>{t("Simulation")}: <span className="font-semibold">{Math.min(200, listData?.raw_trades?.length || 0)}</span></div>
                              </div>
                            </div>
                          ) : (
                            'Loading trading data...'
                          )}
                        </div>
                      </div>
                    )}
                  </>
                )}
                <div className="portlet mt-2">
                  <div className="portlet__body pt-0">
                    <form id="equity_simulator_form" action="#" method="post">
                      <div className="row">
                        {/* Capital */}
                        <div className="col-12 col-md-4 mt-2">
                          <Tooltip title="Your starting capital for the simulation. Choose a realistic amount to see how your account could evolve. 👉 Example: $50,000.">
                            <label htmlFor="capital" className="col-form-label">
                              <span>{t("Capital")}</span>
                              <i className="bi bi-info-circle ms-1"></i>
                            </label>
                          </Tooltip>
                          <div className="number-input__parent">
                            {/* <span
                                  className="number-input__arrow number-input__before"
                                  onClick={() => handleChange(setCapital, -1, 1, 100000000, 1000)}
                                  style={{ cursor: 'pointer' }}
                                ></span> */}
                            <input
                              className="form-control text-success number-input__input"
                              value={listData2?.equity ? Number(listData2.equity).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : listData ? Number(listData?.today_balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}
                              data-decimals="2"
                              onChange={e => setCapital(Number(e.target.value.replace(/,/g, '')))}
                            />
                            <input
                              name="capital"
                              className="number-input__hidden"
                              value={capital}
                              type="number"
                              min="1"
                              max="100000000"
                              step="any"
                              readOnly
                            />
                            {/* <span
                                  className="number-input__arrow number-input__after"
                                  onClick={() => handleChange(setCapital, 1, 1, 100000000, 1000)}
                                  style={{ cursor: 'pointer' }}
                                ></span> */}
                          </div>
                          <div className="invalid-feedback">{t('min')}. 1</div>
                        </div>
                        {/* Win rate */}
                        <div className="col-12 col-md-4 mt-2 mt-md-0">
                          <Tooltip title="The percentage of winning trades you expect on average. Even a modest win rate can be profitable with a good RRR. 👉 Try 50% to start.">
                            <label htmlFor="win" className="col-form-label">
                              <span>{t('winrate')}</span>
                              <i className="bi bi-info-circle ms-1"></i>
                            </label>
                          </Tooltip>
                          <div className="number-input__parent">
                            <span
                              className="number-input__arrow number-input__before"
                              onClick={() => handleChange(setWin, -1, 0, 100, 0.1)}
                              style={{ cursor: 'pointer' }}
                            ></span>
                            <input
                              className="form-control text-success number-input__input"
                              value={win}
                              data-decimals="0"
                              onChange={e => setWin(Number(e.target.value))}
                            />
                            <input
                              name="win"
                              className="number-input__hidden"
                              value={win}
                              type="number"
                              min="0"
                              max="100"
                            />
                            <span
                              className="number-input__arrow number-input__after"
                              onClick={() => handleChange(setWin, 1, 0, 100, 0.1)}
                              style={{ cursor: 'pointer' }}
                            ></span>
                          </div>
                          <div className="invalid-feedback">0 - 100</div>
                        </div>
                        {/* RRR */}
                        <div className="col-12 col-md-4 mt-2 mt-md-0">
                          <Tooltip title="The reward compared to the risk per trade. A higher RRR means more upside per risk taken. 👉 Try 1:2 to see the advantage clearly.">
                            <label htmlFor="rrr" className="col-form-label">
                              <span>RRR</span>
                              <i className="bi bi-info-circle ms-1"></i>
                            </label>
                          </Tooltip>
                          <div className="number-input__parent">
                            <span
                              className="number-input__arrow number-input__before"
                              onClick={() => handleChange(setRRR, -1, 0, 100, 0.01)}
                              style={{ cursor: 'pointer' }}
                            ></span>
                            <input
                              className="form-control text-success number-input__input"
                              value={rrr?.toFixed(2)}
                              data-decimals="2"
                              onChange={e => setRRR(Number(e.target.value))}
                            />
                            <input
                              name="rrr"
                              className="number-input__hidden"
                              value={rrr?.toFixed(2)}
                              type="number"
                              min="0"
                              max="100"
                              step="any"
                              onChange={e => setRRR(Number(e.target.value))}
                            />
                            <span
                              className="number-input__arrow number-input__after"
                              onClick={() => handleChange(setRRR, 1, 0, 100, 0.01)}
                              style={{ cursor: 'pointer' }}
                            ></span>
                          </div>
                          <div className="invalid-feedback">{t('isrequired')}</div>
                        </div>
                      </div>
                      <div className="row mt-2">
                        {/* Iterations */}
                        <div className="col-12 col-md-4 mt-2">
                          <Tooltip title="Number of trades in this simulation. More trades give you a clearer and more realistic account journey. 👉 Try 100 trades to see long-term growth.">
                            <label htmlFor="iterations" className="col-form-label">
                              <span>{t("Iterations")}</span>
                              <i className="bi bi-info-circle ms-1"></i>
                            </label>
                          </Tooltip>
                          <div className="number-input__parent">
                            <span
                              className="number-input__arrow number-input__before"
                              onClick={() => handleChange(setIterations, -1, 1, 1000)}
                              style={{ cursor: 'pointer' }}
                            ></span>
                            <input
                              className="form-control text-success number-input__input"
                              value={iterations}
                              data-decimals="0"
                              onChange={e => setIterations(Number(e.target.value))}
                            />
                            <input
                              name="iterations"
                              className="number-input__hidden"
                              value={iterations}
                              type="number"
                              min="1"
                              max="1000"
                            />
                            <span
                              className="number-input__arrow number-input__after"
                              onClick={() => handleChange(setIterations, 1, 1, 1000)}
                              style={{ cursor: 'pointer' }}
                            ></span>
                          </div>
                          <div className="invalid-feedback">{t("min")}. 1</div>
                        </div>
                        {/* Lines */}
                        <div className="col-12 col-md-4 mt-2 mt-md-0">
                          <Tooltip title="Number of equity curves to display at once. More lines = more possible scenarios to compare. 👉 Try 10 lines to explore different outcomes.">
                            <label htmlFor="lines" className="col-form-label">
                              <span>{t("Lines")}</span>
                              <i className="bi bi-info-circle ms-1"></i>
                            </label>
                          </Tooltip>
                          <div className="number-input__parent">
                            {/* <span
                                  className="number-input__arrow number-input__before"
                                  onClick={() => handleChange(setLines, -1, 1, 100)}
                                  style={{ cursor: 'pointer' }}
                                ></span> */}
                            <input
                              className="form-control text-success number-input__input"
                              value={lines}
                              data-decimals="0"
                              onChange={e => setLines(Number(e.target.value))}
                            />
                            <input
                              name="lines"
                              className="number-input__hidden"
                              value={lines}
                              type="number"
                              min="1"
                              max="100"
                            />
                            {/* <span
                                  className="number-input__arrow number-input__after"
                                  onClick={() => handleChange(setLines, 1, 1, 100)}
                                  style={{ cursor: 'pointer' }}
                                ></span> */}
                          </div>
                          {/* <div className="invalid-feedback">0 - 100</div> */}
                        </div>
                        {/* Risk percent */}
                        <div className="col-12 col-md-4 mt-2 mt-md-0">
                          <Tooltip title="The percentage of capital you risk per trade. A balanced level keeps you safe and growing. 👉 Try 2% for stability and growth.">
                            <label htmlFor="lines" className="col-form-label">
                              <span>{t('RiskPercent')}</span>
                              <i className="bi bi-info-circle ms-1"></i>
                            </label>
                          </Tooltip>
                          <div className="number-input__parent">
                            <span
                              className="number-input__arrow number-input__before"
                              onClick={() => handleChange(setRisk, -1, 1, 100)}
                              style={{ cursor: 'pointer' }}
                            ></span>
                            <input
                              className="form-control text-success number-input__input"
                              value={risk}
                              data-decimals="0"
                              onChange={e => setRisk(Number(e.target.value))}
                            />
                            <input
                              name="risk"
                              className="number-input__hidden"
                              value={risk}
                              type="number"
                              min="1"
                              max="100"
                            />
                            <span
                              className="number-input__arrow number-input__after"
                              onClick={() => handleChange(setRisk, 1, 1, 100)}
                              style={{ cursor: 'pointer' }}
                            ></span>
                          </div>
                          {/* <div className="invalid-feedback">0 - 100</div> */}
                        </div>
                      </div>
                      <hr className="my-4 my-lg-5" />
                      <div className="row mb-lg-3">
                        <div className="col-12 col-md-4"></div>
                        <div className="col-12 col-md-4">
                          <button type="button" className="btn btn-primary btn--fluid" id="btn_run_equity_simulation" data-is-initialized="true" onClick={sendData}>
                            <span className="equity-simulation__btn--compute">{t('Run')}</span>
                            <span className="equity-simulation__btn--loading d-none"> {t("Running")} <div style={{ color: "white", backgroundColor: "#0781fe" }}></div> </span>
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-background-secondary pdf-section">
              <div className="_summary_1na7g_58 mt-3 md:mt-4 xl:mt-4 p-6">
                <div className="h-full w-full rounded bg-background-secondary" data-testid="daily-summary-container" data-sentry-component="DailySummary" data-sentry-source-file="DailySummary.tsx">
                  <div className='list-tb1-fix box-border flex max-h-[380px] min-h-[380px] w-full min-w-0 flex-col overflow-y-hidden rounded-1 border border-cts-gray-200'>
                    <div className="flex items-center justify-between p-4 pb-1">
                      <div className="flex items-center gap-1">
                        <h6 className="m-0 p-0 text-headings-h6">{t('daily_summary')}</h6>
                        <Tooltip className="text-content-secondary" title={t('daily_summary_tooltip')}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-sentry-element="InfoIcon" data-sentry-source-file="DailySummary.tsx">
                            <g clipPath="url(#clip0_17_307)">
                              <path d="M13.2271 10.4172H10.7731V16.6748H13.2271V10.4172Z" fill="currentColor"></path>
                              <path
                                d="M12.0001 8.55216C12.3191 8.55216 12.6381 8.41719 12.8712 8.19633C13.1044 7.9632 13.2271 7.65645 13.2271 7.32516C13.2271 7.00614 13.0921 6.68713 12.8712 6.454C12.4172 6.00001 11.5952 6.00001 11.1412 6.454C10.908 6.68713 10.7731 7.00614 10.7731 7.32516C10.7731 7.64418 10.908 7.9632 11.1289 8.19633C11.362 8.41719 11.681 8.55216 12.0001 8.55216Z"
                                fill="currentColor"
                              ></path>
                              <path
                                d="M12 0C5.3865 0 0 5.3865 0 12C0 18.6135 5.3865 24 12 24C18.6135 24 24 18.6135 24 12C24 5.3865 18.6258 0 12 0ZM12 21.546C6.7362 21.546 2.45399 17.2638 2.45399 12C2.45399 6.7362 6.7362 2.45399 12 2.45399C17.2638 2.45399 21.546 6.7362 21.546 12C21.546 17.2638 17.2638 21.546 12 21.546Z"
                                fill="currentColor"
                              ></path>
                            </g>
                            <defs>
                              <clipPath id="clip0_17_307"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                            </defs>
                          </svg>
                        </Tooltip>
                      </div>
                      {!isDown && <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                        <button type="button" aria-label="show-daily-summary-chart" className="_button_4x09j_27 _size-large_4x09j_57 _kind-with-border_4x09j_71" data-testid="display-daily-summary-chart-button">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#clip0_6_2798)">
                              <path d="M2.59566 21.4054V0H0V24H24V21.4054H2.59566Z" fill="currentColor"></path>
                              <path
                                d="M4.94773 11.8576H6.86175C7.22307 11.8576 7.56485 11.6526 7.73087 11.3305L10.4945 6.01051C10.5628 5.88361 10.7484 5.89337 10.7679 5.89337C10.7972 5.89337 10.9534 5.91289 10.9925 6.01051L14.8596 15.8988C15.1721 16.709 15.9631 17.2361 16.881 17.2556C16.9006 17.2556 16.9103 17.2556 16.9299 17.2556C17.8283 17.2556 18.6193 16.7578 18.9611 15.9769L21.2852 10.7057H23.0235C23.5606 10.7057 24 10.2665 24 9.72959C24 9.19272 23.5606 8.75345 23.0235 8.75345H20.6505C20.2599 8.75345 19.9083 8.97796 19.7521 9.33914L17.174 15.1862C17.1252 15.3033 16.9592 15.3131 16.9201 15.3131C16.8615 15.3131 16.7248 15.3033 16.676 15.196L12.8089 5.29792C12.4964 4.50725 11.7542 3.9899 10.8656 3.94109C9.96714 3.89229 9.16638 4.34131 8.766 5.1027L6.27582 9.9053H4.94773C4.41063 9.9053 3.97119 10.3446 3.97119 10.8814C3.97119 11.4183 4.41063 11.8576 4.94773 11.8576Z"
                                fill="currentColor"
                              ></path>
                            </g>
                            <defs>
                              <clipPath id="clip0_6_2798"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                            </defs>
                          </svg>
                        </button>
                      </div>}
                    </div>
                    <div className={`bg-trang-500 ${isDown ? 'h-max overflow-visible' : 'overflow-y-auto'}`}>
                      <PaginatedDailySummaryTable dailySummary={dailySummary} formatDateToDayMonthShort={formatDateToDayMonthShort} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="_closedTrades_1na7g_30 rounded-lg pdf-section" style={{ paddingTop: '20px' }}>
              <div className='fix-tb2-layout' role="radiogroup" aria-required="false" dir="ltr" aria-label="View density" data-sentry-element="RadioGroup.Root" data-sentry-source-file="ComponentsRootProvider.tsx" tabIndex={-1} style={{ outline: 'none' }}>
                <div dir="ltr" className='area1' data-orientation="horizontal" data-sentry-element="Tabs.Root" data-sentry-source-file="ComponentsRootProvider.tsx">
                  <div role="group" dir="ltr" data-sentry-element="ToggleGroup.Root" data-sentry-source-file="ComponentsRootProvider.tsx" tabIndex={-1} style={{ outline: 'none' }}>
                    <div className="flex flex-col border border-cts-gray-200 rounded-1 no-boder" data-testid="closed-trades-container">
                      <div className="_contentBoxTransitionWrapper_1aplf_90 _close_1aplf_106">
                        <div className="p-3 md:p-6"><div className="m-0 text-content-secondary"></div></div>
                      </div>
                      <div className="border-0 border-b border-solid border-separators-primary bg-background-secondary">
                        <div className="_tabContainer_1dcxo_29" data-sentry-component="PrimaryItemTabs" data-sentry-source-file="PrimaryItemTabs.tsx">
                          <div className="_mainSectionContainer_1aplf_56">
                            <div className="_itemTitleWrapper_1aplf_32 fixpading"><h6 className="_itemTitle_1aplf_17 text-headings-h6" style={{ paddingTop: '20px' }}><Tooltip title="Detailed log of closed trades with filters and sorting."><span>{t('TradingJournal')}</span></Tooltip></h6></div>
                            <div></div>
                          </div>
                          {/* <div className="_tabListWrapper_1dcxo_65">
                            <div role="tablist" aria-orientation="horizontal" className="_tabList_1dcxo_65" data-sentry-element="Tabs.List" data-sentry-source-file="PrimaryItemTabs.tsx" tabIndex={0} data-orientation="horizontal" style={{ outline: 'none' }}>
                              <div>
                                <button
                                  type="button"
                                  role="tab"
                                  aria-selected="true"
                                  aria-controls="radix-«r6k»-content-CLOSED_TRADES"
                                  data-state="active"
                                  id="radix-«r6k»-trigger-CLOSED_TRADES"
                                  className="text-labels-medium _tabItem_1dcxo_3 _activeTabItem_1dcxo_18"
                                  data-sentry-element="Tabs.Trigger"
                                  data-sentry-component="TabTrigger"
                                  data-sentry-source-file="PrimaryItemTab.tsx"
                                  tabIndex={-1}
                                  data-orientation="horizontal"
                                  data-radix-collection-item=""
                                >
                                  Closed trades
                                </button>
                              </div>
                              <div>
                                <button
                                  type="button"
                                  role="tab"
                                  aria-selected="false"
                                  aria-controls="radix-«r6k»-content-CHARTS"
                                  data-state="inactive"
                                  id="radix-«r6k»-trigger-CHARTS"
                                  className="text-labels-medium _tabItem_1dcxo_3"
                                  data-sentry-element="Tabs.Trigger"
                                  data-sentry-component="TabTrigger"
                                  data-sentry-source-file="PrimaryItemTab.tsx"
                                  tabIndex={-1}
                                  data-orientation="horizontal"
                                  data-radix-collection-item=""
                                >
                                  Charts
                                </button> 
                              </div>
                            </div>
                          </div> */}
                        </div>
                      </div>
                      <div className="mb-3 xl:mb-0">
                        <div className="gap-3 bg-background-secondary px-3 py-3 md:px-6 _grid_15g01_3 hide-mod">
                          <div className="_area_sort_15g01_57 flex flex-col gap-1">
                            <div className="text-labels-small font-semibold text-content-tertiary">{t('Sortby')}</div>
                            <div className="w-full css-dwi5zf-container" style={{ position: 'relative' }}>
                              <span id="react-select-47-live-region" className="css-7pg0cj-a11yText"></span><span aria-live="polite" aria-atomic="false" aria-relevant="additions text" role="log" className="css-7pg0cj-a11yText"></span>
                              <div className="css-vwm274-control py-4px" onClick={() => setShowSelectGDL(!isShowSelectGDL)}>
                                <div className="css-138nhis">
                                  <div className="css-ca5q89-singleValue">
                                    {
                                      sortBy === 'close_time_desc'
                                        ? t('closeTimeOldtoNew')
                                        : sortBy === 'close_time_asc'
                                          ? t('closeTimeNewtoOld')
                                          : t('closeTimeSortNone')
                                    }
                                  </div>
                                  <div className="css-1b33x7g" data-value="">
                                    <input
                                      className=""
                                      autoCapitalize="none"
                                      autoComplete="off"
                                      autoCorrect="off"
                                      id="react-select-47-input"
                                      spellCheck={false}
                                      tabIndex={0}
                                      aria-autocomplete="list"
                                      aria-expanded="false"
                                      aria-haspopup="true"
                                      role="combobox"
                                      aria-activedescendant=""
                                      type="text"
                                      value=""
                                      style={{
                                        color: 'inherit',
                                        background: '0px center',
                                        opacity: 1,
                                        width: '100%',
                                        gridArea: '1 / 2',
                                        font: 'inherit',
                                        minWidth: '2px',
                                        border: 0,
                                        margin: 0,
                                        outline: 0,
                                        padding: 0,
                                      }}
                                    />
                                  </div>
                                </div>
                                <div className="css-yef67a">
                                  <span className="css-1uei4ir-indicatorSeparator"></span>
                                  <div className="css-q44c6n-indicatorContainer" aria-hidden="true">
                                    <svg height="20" width="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false" className="css-8mmkcg">
                                      <path
                                        d="M4.516 7.548c0.436-0.446 1.043-0.481 1.576 0l3.908 3.747 3.908-3.747c0.533-0.481 1.141-0.446 1.574 0 0.436 0.445 0.408 1.197 0 1.615-0.406 0.418-4.695 4.502-4.695 4.502-0.217 0.223-0.502 0.335-0.787 0.335s-0.57-0.112-0.789-0.335c0 0-4.287-4.084-4.695-4.502s-0.436-1.17 0-1.615z"
                                      ></path>
                                    </svg>
                                  </div>
                                </div>
                              </div>
                              <div className={`list-options-pnl ${isShowSelectGDL ? 'active' : ''}`}>
                                <div className="one-option" onClick={() => {
                                  setShowSelectGDL(!isShowSelectGDL);
                                  setSortBy('close_time_desc');
                                }} style={{ fontSize: '10px' }}>{t('closeTimeOldtoNew')}</div>
                                <div className="one-option" onClick={() => {
                                  setShowSelectGDL(!isShowSelectGDL);
                                  setSortBy('close_time_asc');
                                }} style={{ fontSize: '10px' }}>{t('closeTimeNewtoOld')}</div>
                              </div>
                            </div>
                          </div>

                          <div className="_area_search_15g01_27 flex flex-col gap-1">
                            <div className="text-labels-small font-semibold text-content-tertiary">{t('search_ticket_or_tag')}</div>
                            <div className="w-full css-dwi5zf-container">
                              <span id="react-select-15-live-region" className="css-7pg0cj-a11yText"></span><span aria-live="polite" aria-atomic="false" aria-relevant="additions text" role="log" className="css-7pg0cj-a11yText"></span>
                              <div className="css-135gybz-control">
                                <div className="css-138nhis">
                                  <div className="css-1b33x7g" data-value="">
                                    <input
                                      autoCapitalize="none"
                                      autoComplete="off"
                                      autoCorrect="off"
                                      id="react-select-15-input"
                                      spellCheck={false}
                                      tabIndex={0}
                                      aria-autocomplete="list"
                                      aria-haspopup="true"
                                      aria-activedescendant=""
                                      aria-describedby="react-select-15-placeholder"
                                      type="text"
                                      value={searchTradingJounal}
                                      onChange={(e) => setSearchTradingJournal(e.target.value)}
                                      placeholder='Key...'
                                      style={{
                                        color: 'rgb(38, 39, 41)',
                                        background: '0px center',
                                        opacity: 1,
                                        gridArea: '1 / 2',
                                        font: 'inherit',
                                        minWidth: '2px',
                                        fontSize: '10px',
                                        border: 0,
                                        margin: 0,
                                        outline: 0,
                                        padding: 0,
                                      }}
                                    />
                                  </div>
                                </div>
                                <div className="css-1rdphav">
                                  <span className="css-1uei4ir-indicatorSeparator"></span>
                                  <div className="relative h-[12px] w-[24px] d-flex align-items-center justify-content-center" data-sentry-component="CustomDropdownIndicator" data-sentry-source-file="SearchInput.tsx">
                                    <svg width="12" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute" data-sentry-element="SearchIcon" data-sentry-source-file="SearchInput.tsx">
                                      <g clipPath="url(#clip0_22_192)">
                                        <path
                                          d="M23.6442 21.9141L19.0552 17.3252C20.5521 15.4479 21.3742 13.1288 21.3742 10.6871C21.3742 7.82822 20.2577 5.1411 18.2454 3.12883C16.2209 1.11656 13.546 0 10.6871 0C7.82822 0 5.1411 1.11656 3.12883 3.12883C-1.04295 7.30061 -1.04295 14.0736 3.12883 18.2454C5.15337 20.2699 7.82822 21.3742 10.6871 21.3742C13.1288 21.3742 15.4479 20.5521 17.3252 19.0552L21.9141 23.6442C22.1595 23.8896 22.4663 24 22.7853 24C23.1043 24 23.411 23.8773 23.6564 23.6442C24.1227 23.1656 24.1227 22.3926 23.6442 21.9141ZM4.8589 16.5153C1.64417 13.3006 1.64417 8.07362 4.8589 4.87117C6.41718 3.31288 8.4908 2.45399 10.6871 2.45399C12.8834 2.45399 14.9571 3.31288 16.5153 4.87117C18.0736 6.42945 18.9325 8.4908 18.9325 10.6994C18.9325 12.908 18.0736 14.9693 16.5153 16.5276C14.9571 18.0859 12.8957 18.9448 10.6871 18.9448C8.47853 18.9448 6.41718 18.0736 4.8589 16.5153Z"
                                          fill="currentColor"
                                        ></path>
                                      </g>
                                      <defs>
                                        <clipPath id="clip0_22_192"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                                      </defs>
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="_area_export_15g01_42 hidden xl:visible xl:block xl:h-auto xl:opacity-100">
                            <button
                              type="button"
                              className="_button_rcmwj_3 _type-primary_rcmwj_31 _kind-filled_rcmwj_31 _size-small_rcmwj_266"
                              aria-label="show-actions-dropdown-menu"
                              aria-haspopup="menu"
                              aria-expanded="false"
                              data-state="closed"
                              data-sentry-element="DropdownMenu.Trigger"
                              data-sentry-source-file="MultiActionButton.tsx"
                            >
                              <div className="flex items-center gap-2">
                                {t('export')}
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="" data-sentry-element="ArrowDownIcon" data-sentry-source-file="MultiActionButton.tsx">
                                  <path d="M12.0001 13.4039L3.95121 6L1 8.71473L12 18.8333L23 8.71483L20.0488 6.0001L12.0001 13.4039Z" fill="currentColor"></path>
                                </svg>
                              </div>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-state="active" data-orientation="horizontal" role="tabpanel" aria-labelledby="radix-«r6k»-trigger-CLOSED_TRADES" id="radix-«r6k»-content-CLOSED_TRADES" tabIndex={0}>
                    <div>
                      <div>
                        <div className="" data-sentry-component="TradesTable" data-sentry-source-file="TradesTable.tsx">
                          <div className='list-tb2-fix' style={{ maxHeight: '750px', overflowY: 'scroll', overflowX: 'hidden' }}>
                            <OptimizedTable listData={listData} sortBy={sortBy} searchTradingJounal={searchTradingJounal} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="_sectionHeaderItem_1aplf_3 _statsTitle_12n6c_62 px-6 sm:px-0 bg-background-secondary mt-4 pdf-section hide-mod">
              <div className="_mainSectionContainer_1aplf_56">
                <div className="_itemTitleWrapper_1aplf_32"><h6 className="_itemTitle_1aplf_17 text-headings-h6 px-6">{t('EconomicCalendar')}</h6></div>
                <div></div>
              </div>
            </div>

            <div className="pdf-section hide-mod">
              <CalanderApi />
            </div>
          </div>

          <div className="_portlet_pkebm_3 mt-6 p-6 text-center text-labels-medium uppercase text-content-tertiary pdf-section hide-mod">
            {t('Disclaimer_live')}
          </div>

          <div className="footer mb-5 mb-md-auto hide-mod">
            <div className="row my-4 small">
              <div className="col-12 small text-center text-md-end mb-md-1 mb-2 fw-bold">
                <a href="#" id="ftmo-cookie-settings" className=""> {t('CookieSettings')} </a>
                &nbsp;
                <a href="#" data-bs-toggle="modal" data-bs-target="#modal_privacy_policy">  {t('PrivacyPolicy')} </a>
                &nbsp;
                <a href="#" id="footer__link-terms-conditions"> {t('TermsConditions')} </a>
              </div>

              <div className="col-12 small">
                <div className="col-12 small">
                  <p className="text-justify">
                    {t('Disclaimer')}<br />

                    {t('Disclaimer_text1')}<br />

                    {t('Disclaimer_text2')}<br />

                    {t('Disclaimer_text3')}<br />

                    {t('Disclaimer_text4')}<br />

                    {t('Disclaimer_text5')}<br />

                    {t('Disclaimer_text6')}<br />
                    {t('Disclaimer_text7')}<br />
                    {t('Disclaimer_text8')}<br />
                  </p>
                </div>
              </div>
              {/* <div className="col-12 small text-left">2025 © Copyright - LUMIR.com Made with <span className="text-danger">❤</span> for trading.</div>
            <div className="col-12">
              <small>Version: 720ddb17 </small>
            </div> */}
            </div>
          </div>
        </div >
      </Layout >
      {isDown && (
        <div className="fixed inset-0 flex items-center justify-center z-50 top-0 left-0">
          <div className="absolute bg-black-cts w-screen h-screen top-0 left-0 z-50 opacity-35"></div>
          <svg className="w-16 h-16 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-51" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><radialGradient id="a11" cx=".66" fx=".66" cy=".3125" fy=".3125" gradientTransform="scale(1.5)"><stop offset="0" stopColor="#FFFFFF"></stop><stop offset=".3" stopColor="#FFFFFF" stopOpacity=".9"></stop><stop offset=".6" stopColor="#FFFFFF" stopOpacity=".6"></stop><stop offset=".8" stopColor="#FFFFFF" stopOpacity=".3"></stop><stop offset="1" stopColor="#FFFFFF" stopOpacity="0"></stop></radialGradient><circle transform-origin="center" fill="none" stroke="url(#a11)" strokeWidth="15" strokeLinecap="round" strokeDasharray="200 1000" strokeDashoffset="0" cx="100" cy="100" r="70"><animateTransform type="rotate" attributeName="transform" calcMode="spline" dur="2" values="360;0" keyTimes="0;1" keySplines="0 0 1 1" repeatCount="indefinite"></animateTransform></circle><circle transform-origin="center" fill="none" opacity=".2" stroke="#FFFFFF" strokeWidth="15" strokeLinecap="round" cx="100" cy="100" r="70"></circle></svg>
        </div>
      )}
      {isDown && dataPdf && dataPdf2 && listData && <div className="w-full" ref={printRef}>
        <div className="w-full" id="part1">
          <div className="w-full">
            <img src="/downPdf/firstpage.jpg" alt="" />
          </div>
          <div className="w-full p-10">
            <HeaderPart />
            <div className="px-20">
              <p className='pt-8 text-3xl font-bold yellow-color'>👋 Xin chào bạn,</p>
              <div className="flex flex-col gap-3 pt-10">
                <p className='text-2xl m-0' style={{ lineHeight: '30px' }}>Thị trường tài chính chưa bao giờ dễ dàng. Mỗi lệnh giao dịch đều là sự kết hợp của <strong>kiến thức, cảm xúc</strong> và <strong>kỷ luật</strong> – và chỉ cần một mắt xích yếu đi, kết quả có thể thay đổi hoàn toàn.</p>
                <p className='text-2xl m-0' style={{ lineHeight: '30px' }}>Trong nhiều năm quan sát, chúng tôi nhận thấy phần lớn thất bại không xuất phát từ việc chọn sai chiến lược, mà từ việc <strong>thiếu một hệ thống theo dõi và cảnh báo rõ ràng</strong>. Con người vốn dễ cảm tính; và khi thị trường biến động, cảm xúc thường lấn át lý trí.</p>
                <p className='text-2xl m-0' style={{ lineHeight: '30px' }}>Chính vì vậy, chúng tôi đã phát triển <strong>Metrix Rule Report của LUMIR</strong> – một cuốn <strong>playbook</strong> chuẩn hoá <strong>33 chỉ số LIVE METRIX</strong> thành những công cụ rõ ràng, trực quan và hành động được.</p>
                <p className='text-2xl m-0' style={{ lineHeight: '30px' }}>
                  Mỗi chỉ số không chỉ là con số khô khan, mà được gắn với ngưỡng <strong>Good/Warning/Danger</strong> và <strong>3 gợi ý hành động thực tế</strong>, giúp bạn biến dữ liệu thành <strong>quyết định đúng lúc</strong>.
                </p>

                <p className='text-2xl m-0 pt-4' style={{ lineHeight: '30px' }}>
                  Đây không chỉ là một bộ chỉ số, mà là một cuốn <strong>playbook giao dịch</strong> – đồng hành cùng bạn trên hành trình <strong>kiểm soát rủi ro</strong>, duy trì <strong>kỷ luật</strong> và <strong>tối ưu lợi nhuận</strong>.
                </p>

                <p className='text-2xl m-0' style={{ lineHeight: '30px' }}>
                  Đây không phải là <strong>“chiếc chìa khoá vạn năng”</strong> đảm bảo lợi nhuận, nhưng là <strong>bản đồ định hướng</strong>, giúp bạn đi qua những vùng nhiễu loạn với sự <strong>tự tin cao hơn</strong>.
                </p>

                <p className='text-2xl m-0' style={{ lineHeight: '30px' }}>
                  Chúng tôi tin rằng, với sự <strong>kỷ luật</strong> và <strong>hệ thống đo lường đúng</strong>, trader có thể biến những sai lầm thành bài học, biến những con số thành sức mạnh, và biến những giao dịch rời rạc thành một <strong>hành trình bền vững</strong>.
                </p>

                <p className='text-2xl m-0' style={{ lineHeight: '30px' }}>Chúng tôi mong rằng bạn sẽ đón nhận tài liệu này như một <strong>kim chỉ nam</strong>, để mỗi con số không còn khô khan, mà trở thành tín hiệu giúp bạn đưa ra <strong>quyết định chính xác hơn</strong>.
                </p>

                <p className='text-2xl m-0' style={{ lineHeight: '30px' }}>
                  <strong>Metrix Rule Report</strong> – Cuốn playbook cho một hành trình trading bền vững.
                </p>

                <p className='text-2xl m-0' style={{ lineHeight: '30px' }}>
                  <strong>Biến dữ liệu thành sức mạnh</strong>
                </p>

                <p className='pt-10 text-2xl' style={{ lineHeight: '30px' }}>
                  <strong>Trân trọng</strong>
                </p>

                <p className='text-2xl m-0' style={{ lineHeight: '30px' }}>
                  <strong>Đội ngũ Huấn luyện Hành vi Giao dịch LUMIR (TBI Coach Team)</strong>
                </p>
              </div>
              <div className="mt-80">
                <FooterPart page={1} />
              </div>
            </div>
          </div>
          <div className="w-full p-12">
            <HeaderPart />
            <div className="my-12 pt-8 flex flex-col items-center">
              <p className='m-0 font-bold text-5xl yellow-color whitespace-nowrap'>LUMIR LIVE METRIX</p>
              <p className='m-0 font-bold text-4xl pt-10 bold-blue-color whitespace-nowrap'>Metrix Rule Report / Playbook – v1</p>
              <p className='m-0 text-2xl pt-12 whitespace-nowrap'><strong>Metrix Rule Report</strong> – Cuốn playbook cho một hành trình trading bền vững.</p>
              <p className='m-0 text-[28px] font-bold pt-3 italic whitespace-nowrap bold-blue-color'>Biến dữ liệu thành sức mạnh</p>
            </div>
            <div className="px-20">
              <p className='m-0 mt-3 text-2xl' style={{ lineHeight: '30px' }}>
                <strong>80%</strong> trader thất bại không phải vì thiếu chiến lược, mà vì thiếu kỷ luật và một hệ thống đo lường hiệu quả.
              </p>

              <p className='m-0 mt-3 text-2xl' style={{ lineHeight: '30px' }}>
                <strong>Metrix Rule Report</strong> của LUMIR ra đời để thay đổi điều đó. Với <strong>33 chỉ số LIVE METRIX</strong> được chuẩn hóa, bạn có thể theo dõi sức khỏe giao dịch như bác sĩ đọc kết quả xét nghiệm.
              </p>

              <p className='m-0 mt-3 text-2xl' style={{ lineHeight: '30px' }}>
                Mỗi chỉ số đi kèm ngưỡng <strong>Good/Warning/Danger</strong> cùng <strong> 3 hành động</strong> gợi ý mỗi ngưỡng, giúp bạn nhận diện kịp thời rủi ro, bảo toàn vốn, và tối ưu lợi nhuận.
              </p>

              <p className='m-0 mt-3 text-2xl' style={{ lineHeight: '30px' }}>
                Đây không chỉ là một tài liệu tham khảo, mà là <strong>playbook thực chiến</strong> – kim chỉ nam để bạn giao dịch kỷ luật, thông minh và bền vững.
              </p>

              <p className='m-0 mt-3 text-2xl' style={{ lineHeight: '30px' }}>
                Cấu trúc bộ chỉ số <strong>Metrix Rule</strong> bao gồm <strong>6 nhóm:</strong>
              </p>

              <ul className='text-2xl list-decimal mt-3 ml-16'>
                <li className='font-bold list-decimal mt-3'>Financial</li>
                <li className='font-bold list-decimal mt-3'>Performance</li>
                <li className='font-bold list-decimal mt-3'>Trades</li>
                <li className='font-bold list-decimal mt-3'>Volume</li>
                <li className='font-bold list-decimal mt-3'>Behavioral</li>
                <li className='font-bold list-decimal mt-3'>Risk Management & Discipline</li>
              </ul>

              <p className='w-full h-0.5 mt-4 mb-4 bg-black-cts' />

              <p className='m-0 mt-3 text-2xl' style={{ lineHeight: '30px' }}>
                <strong>Quy ước</strong>
              </p>

              <ul className='text-2xl list-disc mt-3 ml-16'>
                <li className='list-disc mt-3'><strong>Direction:</strong> Higher better / Lower better / Neutral (cao hơn tốt hơn / thấp hơn tốt hơn / trung tính).</li>
                <li className='list-disc mt-3'><strong>Ranges:</strong> ✅ Good | ⚠ Warning | ❌ Danger.</li>
                <li className='list-disc mt-3'><strong>Examples:</strong> Value (example) to illustrate typical values.</li>
              </ul>
            </div>
            <div className="pt-40 px-20">
              <FooterPart page={2} />
            </div>
          </div>
          <div className="w-full p-12">
            <HeaderPart />
            <div className="px-18">
              {listData && (
                <div className="bg-background-secondary rounded-1 mt-6 p-6 border border-cts-gray-200 no-boder">
                  <div className="flex items-center gap-3 mb-6">
                    <h3 className="text-headings-h6 text-content-primary whitespace-nowrap">{t('TradingStatisticsOverview')}</h3>
                  </div>

                  {/* Primary Metrics */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-cts-indigo-100 rounded-lg flex items-center justify-center mr-3">
                          <svg className="w-4 h-4 text-cts-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                          </svg>
                        </div>
                        <div>
                          <Tooltip title="Real-time account value including open PnL."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t("Equity")}</p></Tooltip>
                          <p className="text-lg font-semibold text-cts-gray-900">
                            ${listData2?.equity ? Number(listData2.equity).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : listData ? Number(listData?.today_balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-cts-cyan-100 rounded-lg flex items-center justify-center mr-3">
                          <svg className="w-4 h-4 text-cts-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                        </div>
                        <div>
                          <Tooltip title="Account cash balance after closed trades only (no open PnL)."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t("Balance")}</p></Tooltip>
                          <p className="text-lg font-semibold text-cts-gray-900">
                            ${listData ? Number(listData?.today_balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-cts-blue-100 rounded-lg flex items-center justify-center mr-3">
                          <svg className="w-4 h-4 text-cts-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                          </svg>
                        </div>
                        <div>
                          <Tooltip title="Total number of executed trades (closed orders)."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t('TotalTrades')}</p></Tooltip>
                          <p className="text-lg font-semibold text-cts-gray-900">{listData?.total_trades || 0}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-cts-green-100 rounded-lg flex items-center justify-center mr-3">
                          <svg className="w-4 h-4 text-cts-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div>
                          <Tooltip title="Percentage of trades that closed with profit."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t('winrate')}</p></Tooltip>
                          <p className="text-lg font-semibold text-cts-green-600">{(listData?.win_rate * 100)?.toFixed(1)}%</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Extended Metrics */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
                    <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-cts-orange-100 rounded-lg flex items-center justify-center mr-3">
                          <svg className="w-4 h-4 text-cts-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        </div>
                        <div>
                          <Tooltip title="Ratio of gross profit to gross loss (values > 1 indicate profitability)."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t('profitfactor')}</p></Tooltip>
                          <p className="text-lg font-semibold text-cts-blue-600">
                            {Number(listData?.profit_factor)?.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-cts-cyan-100 rounded-lg flex items-center justify-center mr-3">
                          <svg className="w-4 h-4 text-cts-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                          </svg>
                        </div>
                        <div>
                          <Tooltip title="Total profit after subtracting losses and fees."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t('NetProfit')}</p></Tooltip>
                          <p className="text-lg font-semibold text-cts-cyan-600">
                            ${Number(listData?.performance_summary?.net_profit || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-cts-emerald-100 rounded-lg flex items-center justify-center mr-3">
                          <svg className="w-4 h-4 text-cts-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                          </svg>
                        </div>
                        <div>
                          <Tooltip title="Total profit from winning trades before subtracting losses and fees."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t('GrossProfit')}</p></Tooltip>
                          <p className="text-lg font-semibold text-cts-green-600">
                            ${Number(listData?.performance_summary?.gross_profit || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-cts-red-100 rounded-lg flex items-center justify-center mr-3">
                          <svg className="w-4 h-4 text-cts-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                          </svg>
                        </div>
                        <div>
                          <Tooltip title="Sum of trading costs such as commissions and swaps."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t('TotalFees')}</p></Tooltip>
                          <p className="text-lg font-semibold text-cts-red-600">
                            ${Number(listData?.performance_summary?.total_fees || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-cts-green-100 rounded-lg flex items-center justify-center mr-3">
                          <svg className="w-4 h-4 text-cts-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div>
                          <Tooltip title="Number of trades that ended with profit."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t('ProfitableTrades')}</p></Tooltip>
                          <p className="text-lg font-semibold text-cts-green-600">{listData?.performance_summary?.profitable_trades || 0}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-cts-red-100 rounded-lg flex items-center justify-center mr-3">
                          <svg className="w-4 h-4 text-cts-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </div>
                        <div>
                          <Tooltip title="Number of trades that ended with a loss."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t('LosingTrades')}</p></Tooltip>
                          <p className="text-lg font-semibold text-cts-red-600">{listData?.performance_summary?.losing_trades || 0}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-cts-yellow-100 rounded-lg flex items-center justify-center mr-3">
                          <svg className="w-4 h-4 text-cts-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                          </svg>
                        </div>
                        <div>
                          <Tooltip title="Total traded volume measured in standard lots (1 lot = 100,000 units FX)."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t("Lots")}</p></Tooltip>
                          <p className="text-lg font-semibold text-cts-yellow-600">
                            {Number(listData?.sum_volume || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-cts-violet-100 rounded-lg flex items-center justify-center mr-3">
                          <svg className="w-4 h-4 text-cts-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                        </div>
                        <div>
                          <Tooltip title="Risk-adjusted return: average excess return divided by its volatility."><p className="text-sm text-cts-gray-600 whitespace-nowrap">{t("Sharpe Ratio")}</p></Tooltip>
                          <p className="text-lg font-semibold text-cts-violet-600">
                            {Number(listData?.sharpe_ratio || 0)?.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                      <h4 className="text-sm font-semibold text-cts-gray-700 mb-3"><Tooltip title="Measures stability of your trading performance over time. Higher is more consistent."><span className='text-sm'>{t('consistency_score')}</span></Tooltip></h4>
                      <div className="flex items-center justify-between">
                        <div className="w-16 h-16 bg-cts-emerald-100 rounded-full flex items-center justify-center">
                          <span className="text-lg font-bold text-cts-emerald-8000">
                            {((listData?.consistency_score || 0) * 100)?.toFixed(0)}%
                          </span>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-cts-gray-500">{t('Performance')}</p>
                          <p className={`text-sm font-medium ${(listData?.consistency_score || 0) >= 0.8 ? 'text-cts-green-600' :
                            (listData?.consistency_score || 0) >= 0.5 ? 'text-cts-yellow-600' : 'text-cts-red-600'
                            }`}>
                            {(listData?.consistency_score || 0) >= 0.8 ? 'Excellent' :
                              (listData?.consistency_score || 0) >= 0.5 ? 'Good' : 'Needs Improvement'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                      <h4 className="text-sm font-semibold text-cts-gray-700 mb-3"><Tooltip title="Key measures of trading risk such as drawdowns and losses."><span className='text-sm'>{t('RiskMetrics')}</span></Tooltip></h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <Tooltip title="Largest single loss across all trades."><span className="text-cts-gray-600 whitespace-nowrap">{t('max_loss')}:</span></Tooltip>
                          <span className="font-medium text-cts-red-600">
                            ${Math.abs(Number(listData?.max_loss || 0)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <Tooltip title="Largest loss incurred in a single day."><span className="text-cts-gray-600 whitespace-nowrap">{t('max_daily_loss')}:</span></Tooltip>
                          <span className="font-medium text-cts-red-600">
                            ${Math.abs(Number(listData?.max_daily_loss || 0)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <Tooltip title="Average expected profit per trade (win/loss adjusted)."><span className="text-cts-gray-600 whitespace-nowrap">{t("Expectancy")}:</span></Tooltip>
                          <span className={`font-medium ${Number(listData?.expectancy || 0) >= 0 ? 'text-cts-green-600' : 'text-cts-red-600'}`}>
                            ${Number(listData?.expectancy || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                      <h4 className="text-sm font-semibold text-cts-gray-700 mb-3"><Tooltip title="Overview of trading activity, counts, and averages."><span className='text-sm'>{t('TradingSummary')}</span></Tooltip></h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <Tooltip title="Number of distinct days with at least one trade."><span className="text-cts-gray-600 whitespace-nowrap">{t('trading_days')}:</span></Tooltip>
                          <span className="font-medium text-cts-gray-900">{listData?.count_trading_days || 0}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <Tooltip title="Average profit/loss per trade across all trades."><span className="text-cts-gray-600 whitespace-nowrap">{t('AvgProfitPerTrade')}:</span></Tooltip>
                          <span className="font-medium text-cts-green-600">
                            ${Number(listData?.performance_summary?.avg_profit_per_trade || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <Tooltip title="Average profit of winning trades."><span className="text-cts-gray-600 whitespace-nowrap">{t('AvgProfit')}:</span></Tooltip>
                          <span className="font-medium text-cts-green-600">
                            ${Number(listData?.mean_profitable || listData?.performance_summary?.avg_profit_per_win || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <Tooltip title="Average loss of losing trades."><span className="text-cts-gray-600 whitespace-nowrap">{t('AvgLoss')}:</span></Tooltip>
                          <span className="font-medium text-cts-red-600">
                            ${Math.abs(Number(listData?.mean_loss || listData?.performance_summary?.avg_loss_per_loss || 0)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                      <h4 className="text-sm font-semibold text-cts-gray-700 mb-3"><Tooltip title="Performance breakdown including best/worst trades and RRR."><span className='text-sm'>{t('TradePerformance')}</span></Tooltip></h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <Tooltip title="Highest profit from a single trade."><span className="text-cts-gray-600 whitespace-nowrap">{t('BestTrade')}:</span></Tooltip>
                          <span className="font-medium text-cts-green-600">
                            ${Number(listData?.performance_summary?.best_trade?.profit || listData?.performance_summary?.best_trade?.profit || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <Tooltip title="Largest loss from a single trade."><span className="text-cts-gray-600 whitespace-nowrap">{t('WorstTrade')}:</span></Tooltip>
                          <span className="font-medium text-cts-red-600">
                            ${Math.abs(Number(listData?.performance_summary?.worst_trade.loss || listData?.performance_summary?.worst_trade?.loss || 0)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <Tooltip title="Average risk-reward ratio across trades."><span className="text-cts-gray-600 whitespace-nowrap">{t('AvgRRR')}:</span></Tooltip>
                          <span className="font-medium text-cts-blue-600">
                            {Number(listData?.mean_RRR || 0)?.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                      <h4 className="text-sm font-semibold text-cts-gray-700 mb-3"><Tooltip title="Additional indicators providing deeper analytical insight."><span className='text-sm'>{t('AdvancedMetrics')}</span></Tooltip></h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <Tooltip title="Risk-adjusted return: average excess return divided by its volatility."><span className="text-cts-gray-600 whitespace-nowrap">{t('Sharpe Ratio')}:</span></Tooltip>
                          <span className="font-medium text-cts-violet-600">
                            {Number(listData?.sharpe_ratio || 0)?.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <Tooltip title="Ratio of gross profit to gross loss (values > 1 indicate profitability)."><span className="text-cts-gray-600 whitespace-nowrap">{t('profitfactor')}:</span></Tooltip>
                          <span className="font-medium text-cts-blue-600">
                            {Number(listData?.profit_factor || 0)?.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <Tooltip title="Total traded volume measured in standard lots (1 lot = 100,000 units FX)."><span className="text-cts-gray-600 whitespace-nowrap">{t('TotalLots')}:</span></Tooltip>
                          <span className="font-medium text-cts-yellow-600">
                            {Number(listData?.sum_volume || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-trang rounded-lg p-4 shadow-cts-sm border border-cts-emerald-200">
                      <h4 className="text-sm font-semibold text-cts-gray-700 mb-3"><Tooltip title="Aggregated profit and loss breakdown across your trades."><span className='text-sm'>{t('FinancialSummary')}</span></Tooltip></h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <Tooltip title="Total profit from winning trades before subtracting losses and fees."><span className="text-cts-gray-600 whitespace-nowrap">{t('GrossProfit')}:</span></Tooltip>
                          <span className="font-medium text-cts-green-600">
                            ${Number(listData?.performance_summary?.gross_profit || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <Tooltip title="Sum of trading costs such as commissions and swaps."><span className="text-cts-gray-600 whitespace-nowrap">{t('TotalFees')}:</span></Tooltip>
                          <span className="font-medium text-cts-red-600">
                            ${Number(listData?.performance_summary?.total_fees || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <Tooltip title="Total profit after subtracting losses and fees."><span className="text-cts-gray-600 whitespace-nowrap">{t('NetProfit')}:</span></Tooltip>
                          <span className={`font-medium ${Number(listData?.sum_net_profit || 0) >= 0 ? 'text-cts-green-600' : 'text-cts-red-600'}`}>
                            ${Number(listData?.sum_net_profit || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div className="d-flex column-767 bg-background-secondary rounded-1 no-boder" style={{ marginTop: '8px' }}>
                <div className="_consistencyScore_1l4jq_3 _consistency_1na7g_38 mt-4 md:mr-4 lg:mt-0 border border-cts-gray-200" data-sentry-component="ConsistencyScore" data-sentry-source-file="ConsistencyScore.tsx">
                  <div className="_consistencyScoreContent_1l4jq_12">
                    <div>
                      <div className="_consistencyScoreHeader_1l4jq_19" data-sentry-component="ScoreHeader" data-sentry-source-file="ScoreHeader.tsx">
                        <h6 className="mb-0 text-headings-h6 whitespace-nowrap">{t('consistency_score')}</h6>
                        <div className="_consistencyScoreTooltip_1l4jq_100">
                          <Tooltip title="A measure of how stable your trading performance is over time. Higher scores indicate more consistent results.">
                            <svg className="w-[12px] h-[12px]" width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-sentry-element="InfoIcon" data-sentry-source-file="ScoreHeader.tsx">
                              <g clipPath="url(#clip0_17_307)">
                                <path d="M13.2271 10.4172H10.7731V16.6748H13.2271V10.4172Z" fill="currentColor"></path>
                                <path
                                  d="M12.0001 8.55216C12.3191 8.55216 12.6381 8.41719 12.8712 8.19633C13.1044 7.9632 13.2271 7.65645 13.2271 7.32516C13.2271 7.00614 13.0921 6.68713 12.8712 6.454C12.4172 6.00001 11.5952 6.00001 11.1412 6.454C10.908 6.68713 10.7731 7.00614 10.7731 7.32516C10.7731 7.64418 10.908 7.9632 11.1289 8.19633C11.362 8.41719 11.681 8.55216 12.0001 8.55216Z"
                                  fill="currentColor"
                                ></path>
                                <path
                                  d="M12 0C5.3865 0 0 5.3865 0 12C0 18.6135 5.3865 24 12 24C18.6135 24 24 18.6135 24 12C24 5.3865 18.6258 0 12 0ZM12 21.546C6.7362 21.546 2.45399 17.2638 2.45399 12C2.45399 6.7362 6.7362 2.45399 12 2.45399C17.2638 2.45399 21.546 6.7362 21.546 12C21.546 17.2638 17.2638 21.546 12 21.546Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_17_307"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </Tooltip>
                        </div>
                      </div>
                      <div className="_scoreLegendWrap_1l4jq_27" data-sentry-component="ScoreLegend" data-sentry-source-file="ScoreLegend.tsx">
                        <div className="_scoreLegend_1l4jq_27"><span className="_scoreLegendDotDanger_1l4jq_36"></span><span className="_scoreLegendLabel_1l4jq_50 whitespace-nowrap">0 - 30%</span></div>
                        <div className="_scoreLegend_1l4jq_27"><span className="_scoreLegendDotWarning_1l4jq_36"></span><span className="_scoreLegendLabel_1l4jq_50 whitespace-nowrap">30 - 80%</span></div>
                        <div className="_scoreLegend_1l4jq_27"><span className="_scoreLegendDotSuccess_1l4jq_36"></span><span className="_scoreLegendLabel_1l4jq_50 whitespace-nowrap">80 - 100%</span></div>
                      </div>
                    </div>
                    <div>
                      <div className="_gaugeContainer_1l4jq_121">
                        <div id="gaugeChart" className="semicircle-gauge">
                          <svg width="316" height="159.215087890625">
                            <g transform="translate(46.28, 28)">
                              <g className="doughnut" transform="translate(111.72000000000003, 111.72000000000003)">
                                <g className="subArc"><path d="M-111.681,-2.949A111.72,111.72,0,0,1,-111.609,-4.982L-89.293,-3.843A89.376,89.376,0,0,0,-89.341,-2.503Z"></path></g>
                                <g className="subArc"><path d="M-111.536,-6.411A111.72,111.72,0,0,1,-111.401,-8.441L-89.131,-6.61A89.376,89.376,0,0,0,-89.22,-5.272Z"></path></g>
                                <g className="subArc"><path d="M-111.283,-9.867A111.72,111.72,0,0,1,-111.085,-11.892L-88.883,-9.371A89.376,89.376,0,0,0,-89.014,-8.036Z"></path></g>
                                <g className="subArc"><path d="M-110.924,-13.313A111.72,111.72,0,0,1,-110.663,-15.331L-88.55,-12.123A89.376,89.376,0,0,0,-88.722,-10.793Z"></path></g>
                                <g className="subArc"><path d="M-110.458,-16.747A111.72,111.72,0,0,1,-110.134,-18.755L-88.131,-14.863A89.376,89.376,0,0,0,-88.345,-13.539Z"></path></g>
                                <g className="subArc"><path d="M-109.885,-20.164A111.72,111.72,0,0,1,-109.5,-22.162L-87.628,-17.589A89.376,89.376,0,0,0,-87.882,-16.272Z"></path></g>
                                <g className="subArc"><path d="M-109.207,-23.562A111.72,111.72,0,0,1,-108.76,-25.547L-87.041,-20.298A89.376,89.376,0,0,0,-87.335,-18.99Z"></path></g>
                                <g className="subArc"><path d="M-108.424,-26.937A111.72,111.72,0,0,1,-107.915,-28.907L-86.369,-22.987A89.376,89.376,0,0,0,-86.704,-21.689Z"></path></g>
                                <g className="subArc"><path d="M-107.536,-30.287A111.72,111.72,0,0,1,-106.967,-32.24L-85.615,-25.655A89.376,89.376,0,0,0,-85.99,-24.367Z"></path></g>
                                <g className="subArc"><path d="M-106.545,-33.607A111.72,111.72,0,0,1,-105.916,-35.541L-84.778,-28.297A89.376,89.376,0,0,0,-85.193,-27.022Z"></path></g>
                                <g className="subArc"><path d="M-105.452,-36.895A111.72,111.72,0,0,1,-104.763,-38.809L-83.86,-30.913A89.376,89.376,0,0,0,-84.314,-32.251Z"></path></g>
                                <g className="subArc"><path d="M-104.257,-40.147A111.72,111.72,0,0,1,-103.509,-42.039L-82.861,-33.499A89.376,89.376,0,0,0,-83.354,-32.251Z"></path></g>
                                <g className="subArc"><path d="M-102.962,-43.361A111.72,111.72,0,0,1,-102.155,-45.229L-81.782,-36.052A89.376,89.376,0,0,0,-82.314,-34.821Z"></path></g>
                                <g className="subArc"><path d="M-101.568,-46.533A111.72,111.72,0,0,1,-100.704,-48.375L-80.625,-38.571A89.376,89.376,0,0,0,-81.195,-37.357Z"></path></g>
                                <g className="subArc"><path d="M-100.076,-49.661A111.72,111.72,0,0,1,-99.155,-51.475L-79.39,-41.053A89.376,89.376,0,0,0,-79.997,-39.857Z"></path></g>
                                <g className="subArc"><path d="M-98.488,-52.74A111.72,111.72,0,0,1,-97.511,-54.525L-78.079,-43.495A89.376,89.376,0,0,0,-78.723,-42.318Z"></path></g>
                                <g className="subArc"><path d="M-96.805,-55.769A111.72,111.72,0,0,1,-95.773,-57.522L-76.692,-45.895A89.376,89.376,0,0,0,-77.372,-44.739Z"></path></g>
                                <g className="subArc"><path d="M-95.029,-58.744A111.72,111.72,0,0,1,-93.943,-60.465L-75.232,-48.251A89.376,89.376,0,0,0,-75.948,-47.117Z"></path></g>
                                <g className="subArc"><path d="M-93.161,-61.663A111.72,111.72,0,0,1,-92.023,-63.349L-73.7,-50.561A89.376,89.376,0,0,0,-74.45,-49.45Z"></path></g>
                                <g className="subArc"><path d="M-91.204,-64.522A111.72,111.72,0,0,1,-90.014,-66.172L-72.096,-52.822A89.376,89.376,0,0,0,-72.881,-51.734Z"></path></g>
                                <g className="subArc"><path d="M-89.16,-67.319A111.72,111.72,0,0,1,-87.919,-68.932L-70.423,-55.033A89.376,89.376,0,0,0,-71.241,-53.97Z"></path></g>
                                <g className="subArc"><path d="M-87.029,-70.052A111.72,111.72,0,0,1,-85.739,-71.625L-68.683,-57.19A89.376,89.376,0,0,0,-69.534,-56.153Z"></path></g>
                                <g className="subArc"><path d="M-84.815,-72.717A111.72,111.72,0,0,1,-83.477,-74.25L-66.876,-59.293A89.376,89.376,0,0,0,-67.759,-58.282Z"></path></g>
                                <g className="subArc"><path d="M-82.519,-75.312A111.72,111.72,0,0,1,-81.134,-76.802L-65.006,-61.338A89.376,89.376,0,0,0,-65.919,-60.356Z"></path></g>
                                <g className="subArc"><path d="M-80.144,-77.835A111.72,111.72,0,0,1,-78.713,-79.282L-63.072,-63.324A89.376,89.376,0,0,0,-64.015,-62.371Z"></path></g>
                                <g className="subArc"><path d="M-77.692,-80.283A111.72,111.72,0,0,1,-76.217,-81.684L-61.078,-65.25A89.376,89.376,0,0,0,-62.05,-64.326Z"></path></g>
                                <g className="subArc"><path d="M-75.165,-82.654A111.72,111.72,0,0,1,-73.647,-84.009L-59.025,-67.113A89.376,89.376,0,0,0,-60.026,-66.219Z"></path></g>
                                <g className="subArc"><path d="M-72.565,-84.945A111.72,111.72,0,0,1,-71.006,-86.252L-56.916,-68.911A89.376,89.376,0,0,0,-57.943,-68.049Z"></path></g>
                                ```
                                <g className="subArc"><path d="M-69.896,-87.154A111.72,111.72,0,0,1,-68.298,-88.413L-54.751,-70.643A89.376,89.376,0,0,0,-55.805,-69.813Z"></path></g>
                                <g className="subArc"><path d="M-67.16,-89.28A111.72,111.72,0,0,1,-65.523,-90.488L-52.534,-72.306A89.376,89.376,0,0,0,-53.613,-71.51Z"></path></g>
                                <g className="subArc"><path d="M-64.359,-91.32A111.72,111.72,0,0,1,-62.685,-92.477L-50.267,-73.901A89.376,89.376,0,0,0,-51.37,-73.138Z"></path></g>
                                <g className="subArc"><path d="M-61.496,-93.272A111.72,111.72,0,0,1,-59.787,-94.376L-47.951,-75.424A89.376,89.376,0,0,0,-49.077,-74.696Z"></path></g>
                                <g className="subArc"><path d="M-58.574,-95.134A111.72,111.72,0,0,1,-56.832,-96.185L-45.589,-76.875A89.376,89.376,0,0,0,-46.737,-76.182Z"></path></g>
                                <g className="subArc"><path d="M-55.596,-96.905A111.72,111.72,0,0,1,-53.822,-97.901L-43.183,-78.252A89.376,89.376,0,0,0,-44.352,-77.595Z"></path></g>
                                <g className="subArc"><path d="M-52.564,-98.582A111.72,111.72,0,0,1,-50.76,-99.523L-40.735,-79.553A89.376,89.376,0,0,0,-41.925,-78.933Z"></path></g>
                                <g className="subArc"><path d="M-49.481,-100.165A111.72,111.72,0,0,1,-47.649,-101.049L-38.249,-80.778A89.376,89.376,0,0,0,-39.457,-80.195Z"></path></g>
                                <g className="subArc"><path d="M-46.351,-101.651A111.72,111.72,0,0,1,-44.493,-102.478L-35.725,-81.925A89.376,89.376,0,0,0,-36.951,-81.38Z"></path></g>
                                <g className="subArc"><path d="M-43.177,-103.039A111.72,111.72,0,0,1,-41.293,-103.809L-33.168,-82.994A89.376,89.376,0,0,0,-34.409,-82.487Z"></path></g>
                                <g className="subArc"><path d="M-39.961,-104.329A111.72,111.72,0,0,1,-38.054,-105.039L-30.578,-83.983A89.376,89.376,0,0,0,-31.835,-83.514Z"></path></g>
                                <g className="subArc"><path d="M-36.706,-105.518A111.72,111.72,0,0,1,-34.779,-106.169L-27.959,-84.89A89.376,89.376,0,0,0,-29.23,-84.461Z"></path></g>
                                <g className="subArc"><path d="M-33.416,-106.605A111.72,111.72,0,0,1,-31.469,-107.196L-25.313,-85.717A89.376,89.376,0,0,0,-26.596,-85.327Z"></path></g>
                                <g className="subArc"><path d="M-30.094,-107.59A111.72,111.72,0,0,1,-28.13,-108.121L-22.643,-86.46A89.376,89.376,0,0,0,-23.938,-86.111Z"></path></g>
                                <g className="subArc"><path d="M-26.743,-108.472A111.72,111.72,0,0,1,-24.764,-108.941L-19.95,-87.121A89.376,89.376,0,0,0,-21.256,-86.812Z"></path></g>
                                <g className="subArc"><path d="M-23.367,-109.249A111.72,111.72,0,0,1,-21.373,-109.656L-17.239,-87.698A89.376,89.376,0,0,0,-18.553,-87.429Z"></path></g>
                                <g className="subArc"><path d="M-19.967,-109.921A111.72,111.72,0,0,1,-17.963,-110.267L-14.511,-88.19A89.376,89.376,0,0,0,-15.833,-87.962Z"></path></g>
                                <g className="subArc"><path d="M-16.549,-110.488A111.72,111.72,0,0,1,-14.534,-110.771L-11.769,-88.598A89.376,89.376,0,0,0,-13.098,-88.411Z"></path></g>
                                <g className="subArc"><path d="M-13.115,-110.948A111.72,111.72,0,0,1,-11.092,-111.168L-9.016,-88.92A89.376,89.376,0,0,0,-10.35,-88.775Z"></path></g>
                                <g className="subArc"><path d="M-9.668,-111.301A111.72,111.72,0,0,1,-7.64,-111.458L-6.254,-89.157A89.376,89.376,0,0,0,-7.592,-89.053Z"></path></g>
                                <g className="subArc"><path d="M-6.212,-111.547A111.72,111.72,0,0,1,-4.179,-111.642L-3.487,-89.308A89.376,89.376,0,0,0,-4.826,-89.246Z"></path></g>
                                <g className="subArc"><path d="M-2.749,-111.686A111.72,111.72,0,0,1,-0.715,-111.718L-0.715,-89.373A89.376,89.376,0,0,0,-2.057,-89.352Z"></path></g>
                                <g className="subArc"><path d="M0.715,-111.718A111.72,111.72,0,0,1,2.749,-111.686L2.057,-89.352A89.376,89.376,0,0,0,0.715,-89.373Z"></path></g>
                                <g className="subArc"><path d="M4.179,-111.642A111.72,111.72,0,0,1,6.212,-111.547L4.826,-89.246A89.376,89.376,0,0,0,3.487,-89.308Z"></path></g>
                                <g className="subArc"><path d="M7.64,-111.458A111.72,111.72,0,0,1,9.668,-111.301L7.592,-89.053A89.376,89.376,0,0,0,6.254,-89.157Z"></path></g>
                                <g className="subArc"><path d="M11.092,-111.168A111.72,111.72,0,0,1,13.115,-110.948L10.35,-88.775A89.376,89.376,0,0,0,9.016,-88.92Z"></path></g>
                                <g className="subArc"><path d="M14.534,-110.771A111.72,111.72,0,0,1,16.549,-110.488L13.098,-88.411A89.376,89.376,0,0,0,11.769,-88.598Z"></path></g>
                                <g className="subArc"><path d="M17.963,-110.267A111.72,111.72,0,0,1,19.967,-109.921L15.833,-87.962A89.376,89.376,0,0,0,14.511,-88.19Z"></path></g>
                                <g className="subArc"><path d="M21.373,-109.656A111.72,111.72,0,0,1,23.367,-109.249L18.553,-87.429A89.376,89.376,0,0,0,17.239,-87.698Z"></path></g>
                                <g className="subArc"><path d="M24.764,-108.941A111.72,111.72,0,0,1,26.743,-108.472L21.256,-86.812A89.376,89.376,0,0,0,19.95,-87.121Z"></path></g>
                                <g className="subArc"><path d="M28.13,-108.121A111.72,111.72,0,0,1,30.094,-107.59L23.938,-86.111A89.376,89.376,0,0,0,22.643,-86.46Z"></path></g>
                                <g className="subArc"><path d="M31.469,-107.196A111.72,111.72,0,0,1,33.416,-106.605L26.596,-85.327A89.376,89.376,0,0,0,25.313,-85.717Z"></path></g>
                                <g className="subArc"><path d="M34.779,-106.169A111.72,111.72,0,0,1,36.706,-105.518L29.23,-84.461A89.376,89.376,0,0,0,27.959,-84.89Z"></path></g>
                                <g className="subArc"><path d="M38.054,-105.039A111.72,111.72,0,0,1,39.961,-104.329L31.835,-83.514A89.376,89.376,0,0,0,30.578,-83.983Z"></path></g>
                                <g className="subArc"><path d="M41.293,-103.809A111.72,111.72,0,0,1,43.177,-103.039L34.409,-82.487A89.376,89.376,0,0,0,33.168,-82.994Z"></path></g>
                                <g className="subArc">
                                  <path d="M44.490,-102.478A111.720,111.720,0,0,1,46.350,-101.650L36.938,-81.383A89.376,89.376,0,0,0,35.713,-81.926Z"></path>
                                </g>
                                <g className="subArc">
                                  <path d="M47.642,-101.049A111.720,111.720,0,0,1,49.480,-100.160L39.437,-80.200A89.376,89.376,0,0,0,38.228,-80.779Z"></path>
                                </g>
                                <g className="subArc">
                                  <path d="M50.747,-99.521A111.720,111.720,0,0,1,52.560,-98.573L41.892,-78.936A89.376,89.376,0,0,0,40.699,-79.551Z"></path>
                                </g>
                                <g className="subArc">
                                  <path d="M53.802,-97.901A111.720,111.720,0,0,1,55.589,-96.892L44.300,-77.595A89.376,89.376,0,0,0,43.122,-78.245Z"></path>
                                </g>
                                <g className="subArc">
                                  <path d="M56.803,-96.186A111.720,111.720,0,0,1,58.562,-95.118L46.661,-76.175A89.376,89.376,0,0,0,45.497,-76.860Z"></path>
                                </g>
                                <g className="subArc">
                                  <path d="M59.747,-94.383A111.720,111.720,0,0,1,61.476,-93.255L48.973,-74.680A89.376,89.376,0,0,0,47.823,-75.399Z"></path>
                                </g>
                                <g className="subArc">
                                  <path d="M62.630,-92.489A111.720,111.720,0,0,1,64.327,-91.305L51.236,-73.112A89.376,89.376,0,0,0,50.099,-73.864Z"></path>
                                </g>
                                <g className="subArc">
                                  <path d="M65.451,-90.512A111.720,111.720,0,0,1,67.114,-89.270L53.449,-71.473A89.376,89.376,0,0,0,52.325,-72.257Z"></path>
                                </g>
                                <g className="subArc">
                                  <path d="M68.207,-88.449A111.720,111.720,0,0,1,69.944,-87.160L55.610,-69.765A89.376,89.376,0,0,0,54.498,-70.580Z"></path>
                                </g>
                                <g className="subArc"><path d="M71.006,-86.252A111.72,111.72,0,0,1,72.565,-84.945L57.943,-68.049A89.376,89.376,0,0,0,56.916,-68.911Z"></path></g>
                                <g className="subArc"><path d="M73.647,-84.009A111.72,111.72,0,0,1,75.165,-82.654L60.026,-66.219A89.376,89.376,0,0,0,59.025,-67.113Z"></path></g>
                                <g className="subArc"><path d="M76.217,-81.684A111.72,111.72,0,0,1,77.692,-80.283L62.05,-64.326A89.376,89.376,0,0,0,61.078,-65.25Z"></path></g>
                                <g className="subArc"><path d="M78.713,-79.282A111.72,111.72,0,0,1,80.144,-77.835L64.015,-62.371A89.376,89.376,0,0,0,63.072,-63.324Z"></path></g>
                                <g className="subArc"><path d="M81.134,-76.802A111.72,111.72,0,0,1,82.519,-75.312L65.919,-60.356A89.376,89.376,0,0,0,65.006,-61.338Z"></path></g>
                                <g className="subArc"><path d="M83.477,-74.25A111.72,111.72,0,0,1,84.815,-72.717L67.759,-58.282A89.376,89.376,0,0,0,66.876,-59.293Z"></path></g>
                                <g className="subArc"><path d="M85.739,-71.625A111.72,111.72,0,0,1,87.029,-70.052L69.534,-56.153A89.376,89.376,0,0,0,68.683,-57.19Z"></path></g>
                                <g className="subArc"><path d="M87.919,-68.932A111.72,111.72,0,0,1,89.16,-67.319L71.241,-53.97A89.376,89.376,0,0,0,70.423,-55.033Z"></path></g>
                                <g className="subArc"><path d="M90.014,-66.172A111.72,111.72,0,0,1,91.204,-64.522L72.881,-51.734A89.376,89.376,0,0,0,72.096,-52.822Z"></path></g>
                                <g className="subArc"><path d="M92.023,-63.349A111.72,111.72,0,0,1,93.161,-61.663L74.45,-49.45A89.376,89.376,0,0,0,73.7,-50.561Z"></path></g>
                                <g className="subArc"><path d="M93.943,-60.465A111.72,111.72,0,0,1,95.029,-58.744L75.948,-47.117A89.376,89.376,0,0,0,75.232,-48.251Z"></path></g>
                                <g className="subArc"><path d="M95.773,-57.522A111.72,111.72,0,0,1,96.805,-55.769L77.372,-44.739A89.376,89.376,0,0,0,76.692,-45.895Z"></path></g>
                                <g className="subArc"><path d="M97.511,-54.525A111.72,111.72,0,0,1,98.488,-52.74L78.723,-42.318A89.376,89.376,0,0,0,78.079,-43.495Z"></path></g>
                                <g className="subArc"><path d="M99.155,-51.475A111.72,111.72,0,0,1,100.076,-49.661L79.997,-39.857A89.376,89.376,0,0,0,79.39,-41.053Z"></path></g>
                                <g className="subArc"><path d="M100.704,-48.375A111.72,111.72,0,0,1,101.568,-46.533L81.195,-37.357A89.376,89.376,0,0,0,80.625,-38.571Z"></path></g>
                                <g className="subArc"><path d="M102.155,-45.229A111.72,111.72,0,0,1,102.962,-43.361L82.314,-34.821A89.376,89.376,0,0,0,81.782,-36.052Z"></path></g>
                                <g className="subArc"><path d="M103.509,-42.039A111.72,111.72,0,0,1,104.257,-40.147L83.354,-32.251A89.376,89.376,0,0,0,82.861,-33.499Z"></path></g>
                                <g className="subArc"><path d="M104.763,-38.809A111.72,111.72,0,0,1,105.452,-36.895L84.314,-29.651A89.376,89.376,0,0,0,83.86,-30.913Z"></path></g>
                                <g className="subArc"><path d="M105.916,-35.541A111.72,111.72,0,0,1,106.545,-33.607L85.193,-27.022A89.376,89.376,0,0,0,84.778,-28.297Z"></path></g>
                                <g className="subArc"><path d="M106.967,-32.24A111.72,111.72,0,0,1,107.536,-30.287L85.99,-24.367A89.376,89.376,0,0,0,85.615,-25.655Z"></path></g>
                                <g className="subArc"><path d="M107.915,-28.907A111.72,111.72,0,0,1,108.424,-26.937L86.704,-21.689A89.376,89.376,0,0,0,86.369,-22.987Z"></path></g>
                                <g className="subArc"><path d="M108.76,-25.547A111.72,111.72,0,0,1,109.207,-23.562L87.335,-18.99A89.376,89.376,0,0,0,87.041,-20.298Z"></path></g>
                                <g className="subArc"><path d="M109.5,-22.162A111.72,111.72,0,0,1,109.885,-20.164L87.882,-16.272A89.376,89.376,0,0,0,87.628,-17.589Z"></path></g>
                                <g className="subArc"><path d="M110.134,-18.755A111.72,111.72,0,0,1,110.458,-16.747L88.345,-13.539A89.376,89.376,0,0,0,88.131,-14.863Z"></path></g>
                                <g className="subArc"><path d="M110.663,-15.331A111.72,111.72,0,0,1,110.924,-13.313L88.722,-10.793A89.376,89.376,0,0,0,88.55,-12.123Z"></path></g>
                                <g className="subArc"><path d="M111.085,-11.892A111.72,111.72,0,0,1,111.283,-9.867L89.014,-8.036A89.376,89.376,0,0,0,88.883,-9.371Z"></path></g>
                                <g className="subArc"><path d="M111.401,-8.441A111.72,111.72,0,0,1,111.536,-6.411L89.22,-5.272A89.376,89.376,0,0,0,89.131,-6.61Z"></path></g>
                                <g className="subArc"><path d="M111.609,-4.982A111.72,111.72,0,0,1,111.681,-2.949L89.341,-2.503A89.376,89.376,0,0,0,89.293,-3.843Z"></path></g>
                              </g>
                              <g className="pointer"></g>
                              <g className="value-text" transform="translate(111.72000000000003, 94.48000000000002)">
                                <text
                                  transform="rotate(0)"
                                  style={{
                                    fontSize: '15.9264px',
                                    fill: 'rgb(54, 55, 59)',
                                    textShadow: 'none',
                                    fontWeight: 600,
                                    textAnchor: 'middle',
                                  }}
                                >{listData && (Number(listData?.consistency_score) * 100)?.toFixed(2)}%</text>
                              </g>
                              <g className="tick-value" transform="translate(-7.985230440704399, 112.57407997142886)">
                                <text
                                  transform="rotate(0)"
                                  style={{
                                    fontSize: 10,
                                    fill: 'rgb(162, 172, 189)',
                                    fontWeight: 600,
                                    textAnchor: 'end',
                                  }}
                                >0%</text>
                              </g>
                              <g className="tick-value" transform="translate(41.96029577407809, 17.158814634069998)">
                                <text
                                  transform="rotate(0)"
                                  style={{
                                    fontSize: 10,
                                    fill: 'rgb(162, 172, 189)',
                                    fontWeight: 600,
                                    textAnchor: 'end',
                                  }}
                                >30%</text>
                              </g>
                              <g className="tick-value" transform="translate(111.72000000000001, -6.265439999999998)">
                                <text
                                  transform="rotate(0)"
                                  style={{
                                    fontSize: 10,
                                    fill: 'rgb(162, 172, 189)',
                                    fontWeight: 600,
                                    textAnchor: 'middle',
                                  }}
                                >50%</text>
                              </g>
                              <g className="tick-value" transform="translate(207.90800442142398, 43.17520671011577)">
                                <text
                                  transform="rotate(0)"
                                  style={{
                                    fontSize: 10,
                                    fill: 'rgb(162, 172, 189)',
                                    fontWeight: 600,
                                    textAnchor: 'start',
                                  }}
                                >80%</text>
                              </g>
                              <g className="tick-value" transform="translate(231.42523044070447, 112.57407997142886)">
                                <text
                                  transform="rotate(0)"
                                  style={{
                                    fontSize: 10,
                                    fill: 'rgb(162, 172, 189)',
                                    fontWeight: 600,
                                    textAnchor: 'start',
                                  }}
                                >100%</text>
                              </g>
                            </g>
                          </svg>
                        </div>
                        <div className="_scoreLevelLabel_1l4jq_65 _scoreLevelLabelPoor_1l4jq_87" style={{ color: Number((Number(listData?.consistency_score) * 100)?.toFixed(2)) > 50 ? '#03C7B4' : '#FF3648' }}>{listData && Number((Number(listData?.consistency_score) * 100)?.toFixed(2)) > 50 ? 'Good' : 'Poor'}</div>
                      </div>
                    </div>
                  </div>
                  <div className="_gradientWrapper_vdvau_18 _large_vdvau_3 bg-functional-danger _consistencyScoreGradient_1l4jq_110" data-sentry-component="Gradient" data-sentry-source-file="Gradient.tsx"></div>
                </div>
                <div className="_objectives_1na7g_42 mt-3 rounded-1 border border-cts-gray-200 flex-grow-1 bg-background-secondary md:mt-0 xl:mt-0" data-testid="objectives-container" data-sentry-component="TradingObjectivesWrapper" data-sentry-source-file="TradingObjectivesWrapper.tsx">
                  <h6 className="m-0 rounded-lg p-3 pb-1 text-headings-h6 md:p-4">{t('objectives')}</h6>
                  <table className="_table_11ccc_13 _tradingObjectivesTable_13r60_4">
                    <thead>
                      <tr>
                        <th colSpan={1} style={{ width: 280, minWidth: 20, maxWidth: Number.MAX_VALUE }}>
                          <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">
                            <div className="text-headings-headline text-content-secondary">{t('trading_objectives')}</div>
                          </div>
                        </th>
                        <th colSpan={1} style={{ width: 150, minWidth: 20, maxWidth: Number.MAX_VALUE }}>
                          <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx"><div className="text-headings-headline text-content-secondary">{t('Results')}</div></div>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="cursor-pointer" data-testid="trading-objectives-minTradingDays">
                        <td tabIndex={0} style={{ width: 280, minWidth: 20, maxWidth: 9.0072e15 }}><div className="text-body-small text-content-active md:text-body-medium"><Tooltip title="Maximum loss allowed for today based on account rules."><span>{t('Todayspermittedloss')}</span></Tooltip></div></td>
                        <td tabIndex={1} style={{ width: 150, minWidth: 20, maxWidth: 9.0072e15 }}><div className="text-body-small text-content-secondary md:text-body-medium md:text-content-primary">
                          {listData && <span>${Number(listData?.today_permitted_loss).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>}
                        </div>
                        </td>

                      </tr>
                      <tr className="cursor-pointer" data-testid="trading-objectives-maxDailyLoss">
                        <td tabIndex={0} style={{ width: '280px', minWidth: '20px', maxWidth: '9.0072e15px' }}>
                          <div className="text-body-small text-content-active md:text-body-medium"><Tooltip title="Total maximum drawdown allowed from the initial balance."><span>{t('Maxpermittedloss')}</span></Tooltip> </div>
                        </td>
                        <td tabIndex={1} style={{ width: '200px', minWidth: 20, maxWidth: 9.0072e15 }}>
                          {listData &&
                            <div className="text-body-small text-content-secondary md:text-body-medium md:text-content-primary">
                              <span>
                                ${Math.abs(Number(listData?.max_permitted_loss)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> ({((Number(listData?.max_permitted_loss) / Number(listData?.balance_init)) * 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%)</div>}
                        </td>
                      </tr>
                      <tr className="cursor-pointer" data-testid="trading-objectives-profitTarget">
                        <td tabIndex={0} style={{ width: '280px', minWidth: 20, maxWidth: 9.0072e15 }}>
                          <div className="text-body-small text-content-active md:text-body-medium"><Tooltip title="Net profit (or loss) realized today."><span>{t('Todayprofit')}</span></Tooltip> </div>
                        </td>
                        <td tabIndex={1} style={{ width: '150px', minWidth: 20, maxWidth: 9.0072e15 }}>
                          {listData && <div className="text-body-small text-content-secondary md:text-body-medium md:text-content-primary">
                            <span>{(Number(listData?.net_profit_today)) < 0 ? "-" : ""}${Math.abs(Number(listData?.net_profit_today)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                          </div>}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className="mt-24 px-20">
              <FooterPart page={3} />
            </div>
          </div>
          <div className="w-full p-12">
            <HeaderPart />
            <div className="mt-10 px-20">
              <div className="flex justify-center">
                <img src="/downPdf/icon1.png" className='w-40 h-40' alt="" />
              </div>
              <p className='font-bold text-5xl pt-8 text-center'>Financial Group</p>
              <p className='pt-14 small-blue-title'>Nhóm 1: Financial – Đo sức khỏe tài chính tổng thể</p>
              <p className='normal-text'>Nhóm Financial phản ánh tình trạng tài chính tổng thể của tài khoản giao dịch. Đây là nhóm chỉ số cốt lõi, giúp trader nắm bắt sức khỏe vốn, khả năng sinh lời, cũng như chi phí phải bỏ ra để duy trì hoạt động trên thị trường. Khi được theo dõi và phân tích thường xuyên, nhóm Financial đóng vai trò nền tảng cho mọi quyết định quản trị rủi ro và phân bổ vốn.</p>
              <p className='small-blue-title'>Ý nghĩa đối với trader</p>
              <ul className='text-2xl list-disc ml-8'>
                <li className='list-disc' style={{ lineHeight: '48px' }}>Đo lường sức khỏe vốn hiện tại và biến động giá trị tài khoản.</li>
                <li className='list-disc' style={{ lineHeight: '48px' }}>Giúp trader hiểu rõ lợi nhuận ròng và lợi nhuận gộp thực sự.</li>
                <li className='list-disc' style={{ lineHeight: '48px' }}>Phát hiện mức độ “ăn mòn” lợi nhuận từ chi phí giao dịch.</li>
                <li className='list-disc' style={{ lineHeight: '48px' }}>Phát hiện mức độ “ăn mòn” lợi nhuận từ chi phí giao dịch.</li>
              </ul>
              <p className='small-blue-title'>Danh mục chỉ số chính</p>
              <ul className='text-2xl list-decimal mt-3 ml-8'>
                <li style={{ lineHeight: '48px' }}>
                  <strong>Equity</strong> – Giá trị vốn thực tế nếu đóng toàn bộ lệnh ngay lập tức
                </li>
                <li style={{ lineHeight: '48px' }}>
                  <strong>Balance</strong> – Số dư tài khoản từ các lệnh đã đóng, chưa tính lãi/lỗ đang treo
                </li>
                <li style={{ lineHeight: '48px' }}>
                  <strong>Fees/Profit Ratio</strong> – Tỷ lệ phí giao dịch so với lợi nhuận; đo mức “ăn mòn lợi nhuận” từ chi phí
                </li>
                <li style={{ lineHeight: '48px' }}>
                  <strong>Net Profit</strong> – Lợi nhuận ròng sau khi trừ toàn bộ phí và thua lỗ
                </li>
                <li style={{ lineHeight: '48px' }}>
                  <strong>Gross Profit</strong> – Tổng lợi nhuận gộp trước khi trừ phí và thua lỗ
                </li>
                <li style={{ lineHeight: '48px' }}>
                  <strong>Total Fees</strong> – Tổng chi phí giao dịch (spread, commission, swap…)
                </li>
              </ul>
              <p className='normal-text'>Nhóm Financial cho trader cái nhìn tổng quát về sức khỏe tài chính của tài khoản. Khi kết hợp với nhóm Performance, trader không chỉ biết vốn có an toàn mà còn hiểu chiến lược đang sử dụng có tạo ra lợi nhuận bền vững hay không.</p>
            </div>
            <div className="pt-32 px-20">
              <FooterPart page={4} />
            </div>
          </div>
          <div className="w-full px-12 pt-8">
            <HeaderPart />
            <div className="pt-10 px-20">
              <p className='small-blue-title'>1. Equity</p>
              <p className='normal-text'>Equity thể hiện giá trị tài khoản hiện tại nếu tất cả các vị thế đang mở được đóng ngay lập tức. Đây là chỉ số quan trọng nhất vì nó phản ánh <strong>sức khỏe vốn thực tế.</strong></p>
              <ul className='text-2xl list-disc ml-8'>
                <li className='list-disc' style={{ lineHeight: '48px' }}><strong>Value (ví dụ): </strong>{Number(((Number(dataPdf2[0].equity) - dataPdf.balance_init) / dataPdf.balance_init) * 100).toFixed(2)}% so với đầu kỳ</li>
                <li className='list-disc' style={{ lineHeight: '48px' }}>
                  <strong>Ghi chú: </strong>Đánh giá tăng/giảm vốn trong kỳ (so với opening equity)
                </li>
                <li className='list-disc' style={{ lineHeight: '48px' }}>
                  <strong>Chiều hướng: </strong>Giá trị càng cao càng tốt - Higher better
                </li>
                <li className='list-disc' style={{ lineHeight: '48px' }}><strong>Ngưỡng: </strong></li>
                <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li style={{ lineHeight: '48px' }}>
                    ✅ Good: ≥ 0%
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    ⚠ Warning: -0% đến -5%
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    ❌ Danger: &lt; -5%
                  </li>
                </ul>
              </ul>
              <p className='normal-text font-bold'>Insight gợi ý:</p>
              <ul className='text-2xl list-disc ml-8'>
                {Number(((Number(dataPdf2[0].equity) - dataPdf.balance_init) / dataPdf.balance_init) * 100) > 0 && <li className='list-disc' style={{ lineHeight: '48px' }}><strong>✅ Good (≥ 0%): </strong>Vốn tăng trưởng ổn định</li>}
                {Number(((Number(dataPdf2[0].equity) - dataPdf.balance_init) / dataPdf.balance_init) * 100) > 0 && <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li style={{ lineHeight: '48px' }}>
                    Duy trì chiến lược hiện tại, tuân thủ risk ≤ 1%.
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    Tái đầu tư lợi nhuận một phần để tăng quy mô bền vững.
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    Nhật ký các lệnh hiệu quả nhất để nhân rộng.
                  </li>
                </ul>}
                {Number(((Number(dataPdf2[0].equity) - dataPdf.balance_init) / dataPdf.balance_init) * 100) < 0 && Number(((Number(dataPdf2[0].equity) - dataPdf.balance_init) / dataPdf.balance_init) * 100) > -5 && <li className='list-disc' style={{ lineHeight: '48px' }}>
                  <strong>⚠ Warning (-0% đến -5%): </strong>Vốn giảm nhẹ.
                </li>}
                {Number(((Number(dataPdf2[0].equity) - dataPdf.balance_init) / dataPdf.balance_init) * 100) < 0 && Number(((Number(dataPdf2[0].equity) - dataPdf.balance_init) / dataPdf.balance_init) * 100) > -5 && <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Giảm khối lượng giao dịch 20–30%.
                  </li>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Rà soát lại các lệnh thua gần nhất để điều chỉnh điểm vào/thoát.
                  </li>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Tạm dừng thêm vốn mới cho đến khi phục hồi.
                  </li>
                </ul>}
                {Number(((Number(dataPdf2[0].equity) - dataPdf.balance_init) / dataPdf.balance_init) * 100) < -5 && <li className="list-disc mt-6" style={{ lineHeight: '48px' }}>
                  <strong>❌ Danger (&lt;-5%): </strong>Vốn giảm mạnh &gt;5%.
                </li>}
                {Number(((Number(dataPdf2[0].equity) - dataPdf.balance_init) / dataPdf.balance_init) * 100) < -5 && <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Kích hoạt chế độ bảo toàn vốn: giảm 50% khối lượng.
                  </li>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Ngưng mọi chiến lược thử nghiệm, chỉ giữ core setup.
                  </li>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Đánh giá lại hệ thống quản trị rủi ro ngay.
                  </li>
                </ul>}
              </ul>
            </div>
            <div className="pt-[570px] px-20">
              <FooterPart page={5} />
            </div>
          </div>
          <div className="w-full px-12 pt-16">
            <HeaderPart />
            <div className="pt-10 px-20">
              <p className='small-blue-title'>2. Balance</p>
              <p className='normal-text'>Balance là số dư tài khoản sau khi đã tính toàn bộ giao dịch đã đóng (chưa tính lãi/lỗ từ các lệnh đang mở). Đây là cơ sở để so sánh với Equity nhằm đánh giá tác động của floating P/L.</p>
              <ul className='text-2xl list-disc ml-8'>
                <li className='list-disc' style={{ lineHeight: '48px' }}><strong>Value (ví dụ): </strong>{Number(((Number(dataPdf.today_balance) - dataPdf.balance_init) / dataPdf.balance_init) * 100).toFixed(2)}% so với đầu kỳ</li>
                <li className='list-disc' style={{ lineHeight: '48px' }}>
                  <strong>Ghi chú: </strong>Số dư sau khi đóng toàn bộ lệnh (so với opening balance).
                </li>
                <li className='list-disc' style={{ lineHeight: '48px' }}>
                  <strong>Chiều hướng: </strong>Giá trị càng cao càng tốt - Higher better
                </li>
                <li className='list-disc' style={{ lineHeight: '48px' }}><strong>Ngưỡng: </strong></li>
                <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li style={{ lineHeight: '48px' }}>
                    ✅ Good: ≥ 0%
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    ⚠ Warning: -0% đến -5%
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    ❌ Danger: &lt; -5%
                  </li>
                </ul>
              </ul>
              <p className='normal-text font-bold'>Insight gợi ý:</p>
              <ul className='text-2xl list-disc ml-8'>
                {Number(((Number(dataPdf.today_balance) - dataPdf.balance_init) / dataPdf.balance_init) * 100) > 0 && <li className='list-disc' style={{ lineHeight: '48px' }}><strong>✅ Good (≥ 0%): </strong>Số dư tài khoản tăng trưởng tốt.</li>}
                {Number(((Number(dataPdf.today_balance) - dataPdf.balance_init) / dataPdf.balance_init) * 100) > 0 && <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li style={{ lineHeight: '48px' }}>
                    Số dư tài khoản tăng trưởng tốt.
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    Xem xét tăng trưởng vốn theo tuần/tháng.
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    Ghi chú các giai đoạn thị trường thuận lợi.
                  </li>
                </ul>}
                {Number(((Number(dataPdf.today_balance) - dataPdf.balance_init) / dataPdf.balance_init) * 100) < 0 && Number(((Number(dataPdf.today_balance) - dataPdf.balance_init) / dataPdf.balance_init) * 100) > -5 && <li className='list-disc' style={{ lineHeight: '48px' }}>
                  <strong>⚠ Warning (-0% đến -5%): </strong>Balance giảm nhẹ.
                </li>}
                {Number(((Number(dataPdf.today_balance) - dataPdf.balance_init) / dataPdf.balance_init) * 100) < 0 && Number(((Number(dataPdf.today_balance) - dataPdf.balance_init) / dataPdf.balance_init) * 100) > -5 && <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Xác định nguyên nhân: phí, drawdown, hoặc chuỗi lỗ.
                  </li>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Giới hạn lệnh mỗi ngày để kiểm soát suy giảm.
                  </li>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Tập trung vào chiến lược có Win Rate cao.
                  </li>
                </ul>}
                {Number(((Number(dataPdf.today_balance) - dataPdf.balance_init) / dataPdf.balance_init) * 100) < -5 && <li className="list-disc mt-6" style={{ lineHeight: '48px' }}>
                  <strong>❌ Danger (&lt;-5%): </strong>Balance giảm sâu.
                </li>}
                {Number(((Number(dataPdf.today_balance) - dataPdf.balance_init) / dataPdf.balance_init) * 100) < -5 && <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Dừng giao dịch ngay 1–2 ngày.
                  </li>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Review top 10 lệnh lỗ để tìm lỗi hệ thống.
                  </li>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Lập lại kế hoạch vốn với max DD cho phép ≤ 20%.
                  </li>
                </ul>}
              </ul>
            </div>
            <div className="pt-[570px] px-20">
              <FooterPart page={6} />
            </div>
          </div>
          <div className="w-full px-12 pt-20">
            <HeaderPart />
            <div className="pt-10 px-20">
              <p className='small-blue-title'>3. Net Profit</p>
              <p className='normal-text'>Net Profit là tổng lợi nhuận ròng, sau khi trừ đi toàn bộ phí và lỗ. Đây là thước đo hiệu quả cuối cùng của hoạt động giao dịch trong một giai đoạn nhất định.</p>
              <ul className='text-2xl list-disc ml-8'>
                <li className='list-disc' style={{ lineHeight: '48px' }}><strong>Value (ví dụ): </strong>{listData?.performance_summary?.net_profit}</li>
                <li className='list-disc' style={{ lineHeight: '48px' }}>
                  <strong>Ghi chú: </strong>Lợi nhuận ròng trong kỳ (ưu tiên dương).
                </li>
                <li className='list-disc' style={{ lineHeight: '48px' }}>
                  <strong>Chiều hướng: </strong>Giá trị càng cao càng tốt - Higher better
                </li>
                <li className='list-disc' style={{ lineHeight: '48px' }}><strong>Ngưỡng: </strong></li>
                <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li style={{ lineHeight: '48px' }}>
                    ✅ Good: ≥ 0%
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    ⚠ Warning: -2% equity đến &lt; 0
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    ❌ Danger: ≤ -2% equity
                  </li>
                </ul>
              </ul>
              <p className='normal-text font-bold'>Insight gợi ý:</p>
              <ul className='text-2xl list-disc ml-8'>
                {Number(((Number(listData?.performance_summary?.net_profit) + dataPdf.balance_init) / dataPdf.balance_init) * 100) >= 0 && <li className='list-disc' style={{ lineHeight: '48px' }}><strong>✅ Good (≥ 0%): </strong>Lợi nhuận ổn định.</li>}
                {Number(((Number(listData?.performance_summary?.net_profit) + dataPdf.balance_init) / dataPdf.balance_init) * 100) >= 0 && <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li style={{ lineHeight: '48px' }}>
                    Giữ chiến lược đang có PF ≥ 1.5.
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    Nhật ký chi tiết các lệnh lời để nhân bản.
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    Tái đầu tư một phần lợi nhuận.
                  </li>
                </ul>}
                {Number(((Number(listData?.performance_summary?.net_profit) + dataPdf.balance_init) / dataPdf.balance_init) * 100) > -2 && Number(((Number(listData?.performance_summary?.net_profit) + dataPdf.balance_init) / dataPdf.balance_init) * 100) < 0 && <li className='list-disc' style={{ lineHeight: '48px' }}>
                  <strong>⚠ Warning (-2% equity đến &lt; 0): </strong>Lợi nhuận giảm nhẹ (gần hòa vốn).
                </li>}
                {Number(((Number(listData?.performance_summary?.net_profit) + dataPdf.balance_init) / dataPdf.balance_init) * 100) > -2 && Number(((Number(listData?.performance_summary?.net_profit) + dataPdf.balance_init) / dataPdf.balance_init) * 100) < 0 && <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Hạn chế số lệnh thử nghiệm.
                  </li>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Giảm khối lượng cho đến khi kỳ vọng phục hồi.
                  </li>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Giảm khối lượng cho đến khi kỳ vọng phục hồi.
                  </li>
                </ul>}
                {Number(((Number(listData?.performance_summary?.net_profit) + dataPdf.balance_init) / dataPdf.balance_init) * 100) <= -2 && <li className="list-disc mt-6" style={{ lineHeight: '48px' }}>
                  <strong>❌ Danger (≤ -2% equity): </strong>Thua lỗ rõ rệt.
                </li>}
                {Number(((Number(listData?.performance_summary?.net_profit) + dataPdf.balance_init) / dataPdf.balance_init) * 100) <= -2 && <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Kích hoạt chế độ giảm rủi ro (cut 50% volume).
                  </li>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Ngưng các chiến lược ngoài core.
                  </li>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Coaching hoặc review lại hệ thống.
                  </li>
                </ul>}
              </ul>
            </div>
            <div className="pt-[582px] px-20">
              <FooterPart page={7} />
            </div>
          </div>
          <div className="w-full px-12 pt-[85px]">
            <HeaderPart />
            <div className="pt-10 px-20">
              <p className='small-blue-title'>4. Gross Profit</p>
              <p className='normal-text'>Gross Profit là tổng lợi nhuận gộp trước khi trừ phí và lỗ. Chỉ số này cho thấy <strong>khả năng tạo lợi nhuận thô</strong> của chiến lược, giúp trader phân biệt giữa hiệu quả chiến lược và chi phí phát sinh.</p>
              <ul className='text-2xl list-disc ml-8'>
                <li className='list-disc' style={{ lineHeight: '48px' }}><strong>Value (ví dụ): </strong>{Number(listData?.performance_summary?.gross_profit)}</li>
                <li className='list-disc' style={{ lineHeight: '48px' }}>
                  <strong>Ghi chú: </strong>Tổng lợi nhuận trước khi trừ lỗ/chi phí.
                </li>
                <li className='list-disc' style={{ lineHeight: '48px' }}>
                  <strong>Chiều hướng: </strong>Giá trị càng cao càng tốt - Higher better
                </li>
                <li className='list-disc' style={{ lineHeight: '48px' }}><strong>Ngưỡng: </strong></li>
                <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li style={{ lineHeight: '48px' }}>
                    ✅ Good: ≥ 0
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    ⚠ Warning: = 0
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    ❌ Danger: &lt; 0
                  </li>
                </ul>
              </ul>
              <p className='normal-text font-bold'>Insight gợi ý:</p>
              <ul className='text-2xl list-disc ml-8'>
                {Number(((Number(listData?.performance_summary?.gross_profit) + dataPdf.balance_init) / dataPdf.balance_init) * 100) > 0 && <li className='list-disc' style={{ lineHeight: '48px' }}><strong>✅ Good (≥ 0%): </strong>Tổng lợi nhuận dương.</li>}
                {Number(((Number(listData?.performance_summary?.gross_profit) + dataPdf.balance_init) / dataPdf.balance_init) * 100) > 0 && <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li style={{ lineHeight: '48px' }}>
                    Giữ nguyên risk management hiện tại.
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    Tăng dần khối lượng khi equity tăng.
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    Lưu ý tỷ lệ phí/lợi nhuận.
                  </li>
                </ul>}
                {Number(((Number(listData?.performance_summary?.gross_profit) + dataPdf.balance_init) / dataPdf.balance_init) * 100) === 0 && <li className='list-disc' style={{ lineHeight: '48px' }}>
                  <strong>Warning (= 0): </strong>Hòa vốn.
                </li>}
                {Number(((Number(listData?.performance_summary?.gross_profit) + dataPdf.balance_init) / dataPdf.balance_init) * 100) === 0 && <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Tạm dừng mở rộng chiến lược.
                  </li>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Phân tích lại RR của từng setup.
                  </li>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Ưu tiên thời điểm thị trường có thanh khoản cao.
                  </li>
                </ul>}
                {Number(((Number(listData?.performance_summary?.gross_profit) + dataPdf.balance_init) / dataPdf.balance_init) * 100) < 0 && <li className="list-disc mt-6" style={{ lineHeight: '48px' }}>
                  <strong>❌ Danger (&lt; 0): </strong>Lỗ gộp.
                </li>}
                {Number(((Number(listData?.performance_summary?.gross_profit) + dataPdf.balance_init) / dataPdf.balance_init) * 100) < 0 && <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Ngưng giao dịch ngay.
                  </li>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Rà soát lại chiến lược trong backtest/demo.
                  </li>
                  <li className="list-decimal" style={{ lineHeight: '48px' }}>
                    Loại bỏ setup không hiệu quả.
                  </li>
                </ul>}
              </ul>
            </div>
            <div className="pt-[570px] px-20">
              <FooterPart page={8} />
            </div>
          </div>
          <div className="w-full px-12 pt-20">
            <HeaderPart />
            <div className="pt-10 px-20">
              <p className='small-blue-title'>5. Total Fees</p>
              <p className='normal-text'>Total Fees là tổng tất cả chi phí giao dịch (spread, commission, swap…). Đây là “giá phải trả” để duy trì hoạt động trên thị trường, và ảnh hưởng trực tiếp đến lợi nhuận ròng.</p>
              <ul className='text-2xl list-disc ml-8'>
                <li className='list-disc' style={{ lineHeight: '48px' }}><strong>Value (ví dụ): </strong>{Number(listData?.performance_summary?.total_fees)} (chiếm {Number(Number(Number(listData?.performance_summary?.total_fees) / Number(listData?.performance_summary?.gross_profit)) * 100).toFixed(2)}% Gross Profit)</li>
                <li className='list-disc' style={{ lineHeight: '48px' }}>
                  <strong>Ghi chú: </strong>Tổng chi phí: commission, spread, swap.
                </li>
                <li className='list-disc' style={{ lineHeight: '48px' }}>
                  <strong>Chiều hướng: </strong>Giá trị càng thấp càng tốt - Lower better
                </li>
                <li className='list-disc' style={{ lineHeight: '48px' }}>
                  <strong>Ngưỡng: </strong>
                </li>
                <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li style={{ lineHeight: '48px' }}>
                    ✅ Good: ≤ 15% Gross Profit
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    ⚠ Warning: &gt;15% – 25%
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    ❌ Danger: &gt;25%
                  </li>
                </ul>
              </ul>
              <p className='normal-text font-bold'>Insight gợi ý:</p>
              {/* Good */}
              {(Number(Number(listData?.performance_summary?.total_fees) / Number(listData?.performance_summary?.gross_profit)) * 100) <= 15 && <ul className="text-2xl list-disc ml-8">
                <li className="list-disc" style={{ lineHeight: '48px' }}>
                  <strong>✅ Good (≤ 15% Gross Profit): </strong>Chi phí giao dịch hợp lý.
                </li>
                <ul className="text-2xl list-decimal mt-3 ml-14">
                  <li style={{ lineHeight: '48px' }}>
                    Duy trì broker/khung giờ hiện tại.
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    Ưu tiên trade ít nhưng chất lượng cao.
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    Tiếp tục kiểm soát số lệnh nhỏ không cần thiết.
                  </li>
                </ul>
              </ul>}

              {/* Warning */}
              {(Number(Number(listData?.performance_summary?.total_fees) / Number(listData?.performance_summary?.gross_profit)) * 100) > 15 && (Number(Number(listData?.performance_summary?.total_fees) / Number(listData?.performance_summary?.gross_profit)) * 100) < 25 && <ul className="text-2xl list-disc ml-8 mt-6">
                <li className="list-disc" style={{ lineHeight: '48px' }}>
                  <strong>⚠ Warning (&gt;15% – 25%): </strong>Chi phí bắt đầu cao.
                </li>
                <ul className="text-2xl list-decimal mt-3 ml-14">
                  <li style={{ lineHeight: '48px' }}>
                    Giảm số lượng lệnh nhỏ, tập trung A+ setup.
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    Xem xét lại broker, spread, swap.
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    Tránh giao dịch phiên kém thanh khoản.
                  </li>
                </ul>
              </ul>}

              {/* Danger */}
              {(Number(Number(listData?.performance_summary?.total_fees) / Number(listData?.performance_summary?.gross_profit)) * 100) >= 25 && <ul className="text-2xl list-disc ml-8 mt-6">
                <li className="list-disc" style={{ lineHeight: '48px' }}>
                  <strong>❌ Danger (&gt;25%): </strong>Chi phí vượt ngưỡng (&gt;25%).
                </li>

                <ul className="text-2xl list-decimal mt-3 ml-14">
                  <li style={{ lineHeight: '48px' }}>
                    Đàm phán lại phí với broker hoặc đổi sàn.
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    Cắt giảm mạnh số lệnh không cần thiết.
                  </li>
                  <li style={{ lineHeight: '48px' }}>
                    Rà soát lại chiến lược scalping quá tốn phí.
                  </li>
                </ul>
              </ul>}
            </div>
            <div className="pt-[585px] px-20">
              <FooterPart page={9} />
            </div>
          </div>
          <div className="w-full px-12 pt-24">
            <HeaderPart />
            <div className="pt-10 px-20">
              <p className='small-blue-title'>6. Fees/Profit Ratio</p>
              <p className='normal-text'>Fees/Profit Ratio là tỷ lệ giữa <strong>tổng chi phí giao dịch</strong> và <strong>tổng lợi nhuận</strong> tạo ra. Đây là chỉ số thể hiện mức độ “ăn mòn lợi nhuận” của phí. Tỷ lệ càng thấp chứng tỏ chi phí ít ảnh hưởng đến hiệu quả chung; tỷ lệ cao cảnh báo rằng chiến lược có thể đang tiêu tốn quá nhiều phí so với lợi nhuận thu về.</p>
              <ul className='text-2xl list-disc ml-8'>
                <li className='list-disc' style={{ lineHeight: '47px' }}><strong>Lebel: </strong>Fees/Profit Ratio</li>
                <li className='list-disc' style={{ lineHeight: '47px' }}>
                  <strong>Ghi chú: </strong>Tỷ lệ phí trên lợi nhuận gộp.
                </li>
                <li className='list-disc' style={{ lineHeight: '47px' }}><strong>Value (ví dụ): </strong>{Number(Number(Number(listData?.performance_summary?.total_fees) / Number(listData?.performance_summary?.net_profit)) * 100).toFixed(2)}%</li>
                <li className='list-disc' style={{ lineHeight: '47px' }}>
                  <strong>Chiều hướng: </strong>Giá trị càng thấp càng tốt - Lower better
                </li>
                <li className='list-disc' style={{ lineHeight: '47px' }}>
                  <strong>Ngưỡng: </strong>
                </li>
                <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li style={{ lineHeight: '47px' }}>
                    ✅ Good: ≤ 15%
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    ⚠ Warning: &gt;15% đến 25%
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    ❌ Danger: &gt;25%
                  </li>
                </ul>
              </ul>
              <p className='normal-text font-bold'>Insight gợi ý:</p>
              {/* Good */}
              {(Number(Number(listData?.performance_summary?.total_fees) / Number(listData?.performance_summary?.net_profit)) * 100) <= 15 && <ul className="text-2xl list-disc ml-8">
                <li className="list-disc" style={{ lineHeight: '47px' }}>
                  <strong>✅ Good (≤ 15%): </strong>Chi phí giao dịch đang kiểm soát tốt.
                </li>
                <ul className="text-2xl list-decimal mt-1 ml-14">
                  <li style={{ lineHeight: '47px' }}>
                    Duy trì broker và khung giờ có thanh khoản cao.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Giữ chiến lược tập trung vào các setup chất lượng cao (A+).
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Tiếp tục kiểm soát số lượng lệnh nhỏ để hạn chế phí.
                  </li>
                </ul>
              </ul>}

              {/* Warning */}
              {(Number(Number(listData?.performance_summary?.total_fees) / Number(listData?.performance_summary?.net_profit)) * 100) > 15 && (Number(Number(listData?.performance_summary?.total_fees) / Number(listData?.performance_summary?.net_profit)) * 100) < 25 && <ul className="text-2xl list-disc ml-8 mt-6">
                <li className="list-disc" style={{ lineHeight: '47px' }}>
                  <strong>⚠ Warning (&gt; 15% – 25%): </strong>Chi phí bắt đầu cao, ảnh hưởng lợi nhuận.
                </li>
                <ul className="text-2xl list-decimal mt-1 ml-14">
                  <li style={{ lineHeight: '47px' }}>
                    Rà soát lại tần suất vào lệnh, giảm overtrading.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Tránh giao dịch trong phiên có spread cao (châu Á/phiên trễ).
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Đàm phán lại mức phí với broker hoặc xem xét thay đổi gói phí.
                  </li>
                </ul>
              </ul>}

              {/* Danger */}
              {(Number(Number(listData?.performance_summary?.total_fees) / Number(listData?.performance_summary?.net_profit)) * 100) >= 25 && <ul className="text-2xl list-disc ml-8 mt-6">
                <li className="list-disc" style={{ lineHeight: '47px' }}>
                  <strong>❌ Danger (&gt; 25%): </strong>Chi phí chiếm tỉ trọng quá lớn, ăn mòn lợi nhuận.
                </li>

                <ul className="text-2xl list-decimal mt-1 ml-14">
                  <li style={{ lineHeight: '47px' }}>
                    Cắt giảm mạnh các chiến lược scalping/entry quá nhiều lệnh nhỏ.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Đổi broker hoặc loại tài khoản có phí thấp hơn.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Xây dựng lại chiến lược tập trung ít lệnh nhưng chất lượng cao để giảm phí/lot.
                  </li>
                </ul>
              </ul>}

            </div>
            <div className="pt-[500px] px-20">
              <FooterPart page={10} />
            </div>
          </div>
          <div className="w-full p-12 pt-20">
            <HeaderPart />
            <div className="mt-10 px-20">
              <div className="flex justify-center">
                <img src="/downPdf/icon2.png" className='w-40 h-40' alt="" />
              </div>
              <p className='font-bold text-5xl pt-8 text-center'>Performance Group</p>
              <p className='pt-14 small-blue-title'>Nhóm 2: Performance – Đo chất lượng và hiệu quả chiến lược</p>
              <p className='normal-text'>Nhóm Performance phản ánh mức độ ổn định, lợi nhuận kỳ vọng và hiệu quả rủi ro–lợi nhuận của hệ thống giao dịch. Đây là nhóm chỉ số quan trọng để trader biết chiến lược mình đang sử dụng có thật sự đáng tin cậy hay chỉ mang tính may rủi trong ngắn hạn. Khi được theo dõi thường xuyên, nhóm Performance giúp phát hiện sớm dấu hiệu suy giảm hiệu suất, từ đó trader có thể kịp thời điều chỉnh điểm vào/ra, quy mô vị thế và tần suất giao dịch.</p>
              <p className='small-blue-title'>Ý nghĩa đối với trader</p>
              <ul className='text-2xl list-disc ml-8'>
                <li className='list-disc' style={{ lineHeight: '48px' }}>Đánh giá khả năng sinh lời dài hạn của chiến lược.</li>
                <li className='list-disc' style={{ lineHeight: '48px' }}>Phát hiện dấu hiệu bất ổn hoặc suy giảm hiệu suất.</li>
                <li className='list-disc' style={{ lineHeight: '48px' }}>Giúp tinh chỉnh điểm vào/ra và khối lượng lệnh để tối ưu hóa kết quả.</li>
                <li className='list-disc' style={{ lineHeight: '48px' }}>Giúp tinh chỉnh điểm vào/ra và khối lượng lệnh để tối ưu hóa kết quả.</li>
              </ul>
              <p className='small-blue-title'>Danh mục chỉ số chính</p>
              <ul className='text-2xl list-decimal mt-3 ml-8'>
                <li style={{ lineHeight: '48px' }}>
                  <strong>Win Rate</strong> – Tỷ lệ phần trăm số lệnh thắng trên tổng số lệnh.
                </li>
                <li style={{ lineHeight: '48px' }}>
                  <strong>Average Profit</strong> – Lợi nhuận trung bình trên mỗi lệnh thắng.
                </li>
                <li style={{ lineHeight: '48px' }}>
                  <strong>Average Loss</strong> – Mức lỗ trung bình trên mỗi lệnh thua.
                </li>
                <li style={{ lineHeight: '48px' }}>
                  <strong>Expectancy</strong> – Lợi nhuận kỳ vọng trung bình cho mỗi giao dịch, tính cả tỷ lệ thắng và lời/lỗ.
                </li>
                <li style={{ lineHeight: '48px' }}>
                  <strong>Profit Factor</strong> – Tỷ lệ tổng lợi nhuận so với tổng thua lỗ.
                </li>
                <li style={{ lineHeight: '48px' }}>
                  <strong>Sharpe Ratio</strong> – Lợi nhuận điều chỉnh theo rủi ro (profit per unit of volatility).
                </li>
                <li style={{ lineHeight: '48px' }}>
                  <strong>Risk-Reward Ratio (RRR)</strong> – So sánh rủi ro trung bình trên lệnh thua với lợi nhuận trung bình trên lệnh thắng.
                </li>
              </ul>
            </div>
            <div className="pt-28 px-20">
              <FooterPart page={11} />
            </div>
          </div>
          <div className="w-full px-12 pt-6">
            <HeaderPart />
            <div className="pt-10 px-20">
              <li className='list-none text-2xl ml-20' style={{ lineHeight: '40px' }}>
                8. <strong>Win/Loss Ratio</strong> – Tỷ lệ lợi nhuận trung bình của lệnh thắng so với mức lỗ trung bình của lệnh thua.
              </li>
              <p className='small-blue-title pt-6'>1. Win Rate</p>
              <p className='normal-text'>Win Rate là tỷ lệ phần trăm số lệnh thắng trên tổng số lệnh. Đây là chỉ số dễ hiểu nhưng có thể gây ảo tưởng: tỷ lệ thắng cao không đảm bảo lợi nhuận nếu lệnh thua quá lớn.</p>
              <ul className='text-2xl list-disc ml-8'>
                <li className='list-disc' style={{ lineHeight: '47px' }}>
                  <strong>Ghi chú: </strong>Tỷ lệ lệnh thắng trên tổng số lệnh.
                </li>
                <li className='list-disc' style={{ lineHeight: '47px' }}><strong>Value (ví dụ): </strong>{(Number(listData?.win_rate) * 100).toFixed(2)}%</li>
                <li className='list-disc' style={{ lineHeight: '47px' }}>
                  <strong>Chiều hướng: </strong>Giá trị càng cao càng tốt - Higher better
                </li>
                <li className='list-disc' style={{ lineHeight: '47px' }}>
                  <strong>Ngưỡng: </strong>
                </li>
                <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li style={{ lineHeight: '47px' }}>
                    ✅ Good: ≥ 55%
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    ⚠ Warning: 45% – &lt; 55%
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    ❌ Danger: &lt; 45%
                  </li>
                </ul>
              </ul>
              <p className='normal-text font-bold'>Insight gợi ý:</p>

              {/* Good */}
              {(Number(listData?.win_rate) * 100) >= 55 && <ul className="text-2xl list-disc ml-8">
                <li className="list-disc" style={{ lineHeight: '47px' }}>
                  <strong>✅ Good (≥ 55%): </strong>Win Rate bền vững.
                </li>
                <ul className="text-2xl list-decimal mt-1 ml-14">
                  <li style={{ lineHeight: '47px' }}>
                    Duy trì checklist trước khi vào lệnh.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Tập trung vào setup A+.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Ghi chú các mẫu hình thành công để nhân rộng.
                  </li>
                </ul>
              </ul>}

              {/* Warning */}
              {(Number(listData?.win_rate) * 100) < 55 && (Number(listData?.win_rate) * 100) > 45 && <ul className="text-2xl list-disc ml-8 mt-6">
                <li className="list-disc" style={{ lineHeight: '47px' }}>
                  <strong>⚠ Warning (45% – &lt; 55%): </strong>Tỷ lệ thắng giảm nhẹ.
                </li>
                <ul className="text-2xl list-decimal mt-1 ml-14">
                  <li style={{ lineHeight: '47px' }}>
                    Review 20 lệnh gần nhất để tìm nguyên nhân.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Giảm lệnh thử nghiệm.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Điều chỉnh điểm thoát để cải thiện Win Rate.
                  </li>
                </ul>
              </ul>}

              {/* Danger */}
              {(Number(listData?.win_rate) * 100) < 45 && <ul className="text-2xl list-disc ml-8 mt-6">
                <li className="list-disc" style={{ lineHeight: '47px' }}>
                  <strong>❌ Danger (&lt; 45%): </strong>Win Rate thấp.
                </li>
                <ul className="text-2xl list-decimal mt-1 ml-14">
                  <li style={{ lineHeight: '47px' }}>
                    Tạm ngừng giao dịch tài khoản thật.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Backtest lại chiến lược.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Giảm khối lượng để hạn chế thua lỗ.
                  </li>
                </ul>
              </ul>}
            </div>
            <div className="pt-[530px] px-20">
              <FooterPart page={12} />
            </div>
          </div>
          <div className="w-full px-12 pt-20">
            <HeaderPart />
            <div className="pt-10 px-20">
              <p className='small-blue-title pt-6'>2. Average Profit</p>
              <p className='normal-text'>
                Average Profit đo lường lợi nhuận trung bình trên mỗi lệnh thắng. Nó cho thấy chiến lược có tạo ra “cú ăn dày” hay chỉ lợi nhuận nhỏ lẻ.
              </p>
              <ul className='text-2xl list-disc ml-8'>
                <li className='list-disc' style={{ lineHeight: '47px' }}>
                  <strong>Ghi chú: </strong>Lợi nhuận trung bình mỗi lệnh thắng (so với độ lớn lỗ trung bình).
                </li>
                <li className='list-disc' style={{ lineHeight: '47px' }}>
                  <strong>Value (ví dụ): </strong>+{listData?.performance_summary?.avg_profit_per_win} USD (Avg Loss = {listData?.performance_summary?.avg_loss_per_loss} USD → {Number(Number(listData?.performance_summary?.avg_profit_per_win) / (Number(listData?.performance_summary?.avg_loss_per_loss) * -1)).toFixed(2)}x)
                </li>
                <li className='list-disc' style={{ lineHeight: '47px' }}>
                  <strong>Chiều hướng: </strong>Giá trị càng cao càng tốt - Higher better
                </li>
                <li className='list-disc' style={{ lineHeight: '47px' }}>
                  <strong>Ngưỡng: </strong>
                </li>
                <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li style={{ lineHeight: '47px' }}>
                    ✅ Good: ≥ 1.5 × Avg Loss
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    ⚠ Warning: 1.0 – &lt; 1.5 × Avg Loss
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    ❌ Danger: &lt; 1.0 × Avg Loss
                  </li>
                </ul>
              </ul>

              <p className='normal-text font-bold'>Insight gợi ý:</p>

              {/* Good */}
              {(Number(listData?.performance_summary?.avg_profit_per_win) / (Number(listData?.performance_summary?.avg_loss_per_loss) * -1)) >= 1.5 && <ul className="text-2xl list-disc ml-8">
                <li className="list-disc" style={{ lineHeight: '47px' }}>
                  <strong>✅ Good (≥ 1.5 × Avg Loss): </strong>Lãi trung bình cao hơn lỗ trung bình.
                </li>
                <ul className="text-2xl list-decimal mt-1 ml-14">
                  <li style={{ lineHeight: '47px' }}>
                    Duy trì mức TP hiện tại.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Nhật ký các lệnh lời lớn để nhân bản.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Tăng trưởng bền vững với RR tốt.
                  </li>
                </ul>
              </ul>}

              {/* Warning */}
              {(Number(listData?.performance_summary?.avg_profit_per_win) / (Number(listData?.performance_summary?.avg_loss_per_loss) * -1)) < 1.5 && (Number(listData?.performance_summary?.avg_profit_per_win) / (Number(listData?.performance_summary?.avg_loss_per_loss) * -1)) > 1 && <ul className="text-2xl list-disc ml-8 mt-6">
                <li className="list-disc" style={{ lineHeight: '47px' }}>
                  <strong>⚠ Warning (1.0 – &lt; 1.5 × Avg Loss): </strong>Lãi trung bình chỉ ngang ngửa lỗ trung bình.
                </li>
                <ul className="text-2xl list-decimal mt-1 ml-14">
                  <li style={{ lineHeight: '47px' }}>
                    Nâng TP tối thiểu ≥ 1.5R.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Tránh chốt lời non.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Tập trung vào setup có biên lợi nhuận rõ ràng.
                  </li>
                </ul>
              </ul>}

              {/* Danger */}
              {(Number(listData?.performance_summary?.avg_profit_per_win) / (Number(listData?.performance_summary?.avg_loss_per_loss) * -1)) <= 1 && <ul className="text-2xl list-disc ml-8 mt-6">
                <li className="list-disc" style={{ lineHeight: '47px' }}>
                  <strong>❌ Danger (&lt; 1.0 × Avg Loss): </strong>Lãi trung bình thấp hơn lỗ trung bình.
                </li>
                <ul className="text-2xl list-decimal mt-1 ml-14">
                  <li style={{ lineHeight: '47px' }}>
                    Ngưng chiến lược hiện tại.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Rà soát lại setup để tăng TP.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Dùng trailing stop để bảo vệ lãi.
                  </li>
                </ul>
              </ul>}
            </div>

            <div className="pt-[560px] px-20">
              <FooterPart page={13} />
            </div>
          </div>
          <div className="w-full px-12 pt-28">
            <HeaderPart />
            <div className="pt-10 px-20">
              <p className='small-blue-title pt-6'>3. Average Loss</p>
              <p className='normal-text'>
                Average Loss là mức lỗ trung bình trên mỗi lệnh thua. Khi so sánh với Average Profit, trader có thể đánh giá mức cân bằng giữa rủi ro và lợi nhuận.
              </p>
              <ul className='text-2xl list-disc ml-8'>
                <li className='list-disc' style={{ lineHeight: '47px' }}>
                  <strong>Ghi chú: </strong>Mức lỗ trung bình mỗi lệnh thua (so với lãi trung bình).
                </li>
                <li className='list-disc' style={{ lineHeight: '47px' }}>
                  <strong>Value (ví dụ): </strong>{listData?.performance_summary?.avg_loss_per_loss} USD (Avg Profit = +{listData?.performance_summary?.avg_profit_per_win} USD → {Number(Number(listData?.performance_summary?.avg_loss_per_loss) / Number(listData?.performance_summary?.avg_profit_per_win)).toFixed(2)}x)
                </li>
                <li className='list-disc' style={{ lineHeight: '47px' }}>
                  <strong>Chiều hướng: </strong>Giá trị càng thấp càng tốt - Lower better
                </li>
                <li className='list-disc' style={{ lineHeight: '47px' }}>
                  <strong>Ngưỡng: </strong>
                </li>
                <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li style={{ lineHeight: '47px' }}>
                    ✅ Good: &le; -0.67 &times; Avg Profit
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    ⚠ Warning: -0.67 đến -1.0 &times; Avg Profit
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    ❌ Danger: &lt; -1.0 &times; Avg Profit
                  </li>
                </ul>
              </ul>

              <p className='normal-text font-bold'>Insight gợi ý:</p>

              {/* Good */}
              {Number(Number(listData?.performance_summary?.avg_loss_per_loss) / Number(listData?.performance_summary?.avg_profit_per_win)) >= -0.67 && <ul className="text-2xl list-disc ml-8">
                <li className="list-disc" style={{ lineHeight: '47px' }}>
                  <strong>✅ Good (&lt; -0.67 &times; Avg Profit): </strong>Lỗ trung bình nhỏ hơn lãi trung bình.
                </li>
                <ul className="text-2xl list-decimal mt-1 ml-14">
                  <li style={{ lineHeight: '47px' }}>
                    Giữ nguyên nguyên tắc RR ≥ 1.5.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Duy trì SL hợp lý theo setup.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Ghi chú mẫu lệnh lỗ ít để học.
                  </li>
                </ul>
              </ul>}

              {/* Warning */}
              {Number(Number(listData?.performance_summary?.avg_loss_per_loss) / Number(listData?.performance_summary?.avg_profit_per_win)) > -0.67 && Number(Number(listData?.performance_summary?.avg_loss_per_loss) / Number(listData?.performance_summary?.avg_profit_per_win)) < -1 && <ul className="text-2xl list-disc ml-8 mt-6">
                <li className="list-disc" style={{ lineHeight: '47px' }}>
                  <strong>⚠ Warning (-0.67 đến -1.0 &times; Avg Profit): </strong>Lỗ trung bình gần bằng lãi trung bình.
                </li>
                <ul className="text-2xl list-decimal mt-1 ml-14">
                  <li style={{ lineHeight: '47px' }}>
                    Điều chỉnh SL để giảm mức lỗ.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Cải thiện entry để tránh false break.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Giới hạn chuỗi lỗ liên tiếp.
                  </li>
                </ul>
              </ul>}

              {/* Danger */}
              {Number(Number(listData?.performance_summary?.avg_loss_per_loss) / Number(listData?.performance_summary?.avg_profit_per_win)) <= -1 && <ul className="text-2xl list-disc ml-8 mt-6">
                <li className="list-disc" style={{ lineHeight: '47px' }}>
                  <strong>❌ Danger (&lt; -1.0 &times; Avg Profit): </strong>Lỗ trung bình lớn hơn lãi trung bình.
                </li>
                <ul className="text-2xl list-decimal mt-1 ml-14">
                  <li style={{ lineHeight: '47px' }}>
                    Ngưng giao dịch.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Review toàn bộ SL placement.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Backtest lại hệ thống quản trị lệnh.
                  </li>
                </ul>
              </ul>}
            </div>
            <div className="pt-[570px] px-20">
              <FooterPart page={14} />
            </div>
          </div>
          <div className="w-full px-12 pt-24">
            <HeaderPart />
            <div className="pt-10 px-20">
              <p className='small-blue-title pt-6'>4. Expectancy ($/trade)</p>
              <p className='normal-text'>
                Expectancy thể hiện lợi nhuận kỳ vọng trung bình cho mỗi giao dịch, tính đến cả tỷ lệ thắng và mức lời/lỗ.
                Đây là “thước đo vàng” cho biết nếu lặp lại chiến lược nhiều lần, trader có khả năng lời hay lỗ.
              </p>
              <ul className='text-2xl list-disc ml-8'>
                <li className='list-disc' style={{ lineHeight: '47px' }}>
                  <strong>Ghi chú: </strong>Giá trị kỳ vọng lợi nhuận trên mỗi lệnh.
                </li>
                <li className='list-disc' style={{ lineHeight: '47px' }}>
                  <strong>Value (ví dụ): </strong>{Number(listData?.expectancy).toFixed(2)} USD
                </li>
                <li className='list-disc' style={{ lineHeight: '47px' }}>
                  <strong>Direction: </strong>Higher better
                </li>
                <li className='list-disc' style={{ lineHeight: '47px' }}>
                  <strong>Ngưỡng: </strong>
                </li>
                <ul className='text-2xl list-decimal mt-3 ml-14'>
                  <li style={{ lineHeight: '47px' }}>
                    ✅ Good: ≥ 5
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    ⚠ Warning: 0 – &lt; 5
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    ❌ Danger: &lt; 0
                  </li>
                </ul>
              </ul>

              <p className='normal-text font-bold'>Insight gợi ý:</p>

              {/* Good */}
              {Number(listData?.expectancy) >= 5 && <ul className="text-2xl list-disc ml-8">
                <li className="list-disc" style={{ lineHeight: '47px' }}>
                  <strong>✅ Good (≥ 5): </strong>Mỗi lệnh kỳ vọng dương.
                </li>
                <ul className="text-2xl list-decimal mt-1 ml-14">
                  <li style={{ lineHeight: '47px' }}>
                    Duy trì chiến lược hiện tại.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Mở rộng giao dịch với mẫu hình hiệu quả.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Giữ risk per trade ≤ 1%.
                  </li>
                </ul>
              </ul>}

              {/* Warning */}
              {Number(listData?.expectancy) < 5 && Number(listData?.expectancy) > 0 && <ul className="text-2xl list-disc ml-8 mt-6">
                <li className="list-disc" style={{ lineHeight: '47px' }}>
                  <strong>⚠ Warning (0 – &lt; 5): </strong>Expectancy gần bằng 0.
                </li>
                <ul className="text-2xl list-decimal mt-1 ml-14">
                  <li style={{ lineHeight: '47px' }}>
                    Giảm lệnh noise.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Chỉ trade trong phiên thanh khoản cao.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Review lại setup chưa hiệu quả.
                  </li>
                </ul>
              </ul>}

              {/* Danger */}
              {Number(listData?.expectancy) < 0 && <ul className="text-2xl list-disc ml-8 mt-6">
                <li className="list-disc" style={{ lineHeight: '47px' }}>
                  <strong>❌ Danger (&lt; 0): </strong>Expectancy âm.
                </li>
                <ul className="text-2xl list-decimal mt-1 ml-14">
                  <li style={{ lineHeight: '47px' }}>
                    Dừng giao dịch tài khoản thật.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Backtest hệ thống.
                  </li>
                  <li style={{ lineHeight: '47px' }}>
                    Điều chỉnh RR để kéo expectancy về dương.
                  </li>
                </ul>
              </ul>}
            </div>
            <div className="pt-[570px] px-20">
              <FooterPart page={15} />
            </div>
          </div>

          <div className="w-full px-12 pt-20">
            <HeaderPart />
            <div className="pt-10 px-20">
              <p className="small-blue-title">5. Profit Factor</p>
              <p className="normal-text" style={{ lineHeight: '48px' }}>
                Profit Factor là tỷ lệ tổng lợi nhuận so với tổng thua lỗ. PF &gt; 1 cho thấy hệ thống có lợi; PF &lt; 1 cho thấy hệ thống thua lỗ.
                Đây là chỉ số phổ biến để đánh giá tính khả thi của một chiến lược.
              </p>
              <ul className="text-2xl list-disc ml-8">
                <li style={{ lineHeight: '48px' }}>
                  <strong>Ghi chú: </strong>Kích thước lệnh lớn nhất trong kỳ (lots).
                </li>
                <li style={{ lineHeight: '48px' }}>
                  <strong>Value (ví dụ): </strong>{Number(listData?.profit_factor)?.toFixed(2)} lots
                </li>
                <li style={{ lineHeight: '48px' }}>
                  <strong>Chiều hướng: </strong>Giá trị càng thấp càng tốt - Lower better
                </li>
                <li style={{ lineHeight: '48px' }}>
                  <strong>Ngưỡng:</strong>
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>✅ Good: ≤ 2 lots</li>
                    <li style={{ lineHeight: '48px' }}>⚠ Warning: &gt; 2 đến 5 lots</li>
                    <li style={{ lineHeight: '48px' }}>❌ Danger: &gt; 5 lots</li>
                  </ul>
                </li>
              </ul>

              <p className="normal-text font-bold mt-8" style={{ lineHeight: '48px' }}>Insight gợi ý</p>
              <ul className="text-2xl list-disc ml-8">
                {Number(listData?.profit_factor) >= 1.5 && <li style={{ lineHeight: '48px' }}>
                  <strong>✅ Good (≥ 1.5): </strong>Hệ thống sinh lời tốt.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Giữ risk per trade ≤ 1%.</li>
                    <li style={{ lineHeight: '48px' }}>Duy trì setup hiệu quả.</li>
                    <li style={{ lineHeight: '48px' }}>Theo dõi PF theo tháng để đảm bảo bền vững.</li>
                  </ul>
                </li>}
                {Number(listData?.profit_factor) < 1.5 && Number(listData?.profit_factor) > 1.2 && <li style={{ lineHeight: '48px' }}>
                  <strong>⚠ Warning (1.2 – &lt;1.5): </strong>PF trung bình.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Loại bỏ entry vớ/vnoise.</li>
                    <li style={{ lineHeight: '48px' }}>Giảm scalping tốn phí.</li>
                    <li style={{ lineHeight: '48px' }}>Nâng chuẩn lọc setup A+.</li>
                  </ul>
                </li>}
                {Number(listData?.profit_factor) <= 1.2 && <li style={{ lineHeight: '48px' }}>
                  <strong>❌ Danger: PF &lt; 1.2.</strong>
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Đừng giao dịch ngay.</li>
                    <li style={{ lineHeight: '48px' }}>Review 20 lệnh thua lớn nhất.</li>
                    <li style={{ lineHeight: '48px' }}>Test lại hệ thống ở demo trước khi quay lại real.</li>
                  </ul>
                </li>}
              </ul>
            </div>
            <div className="pt-[525px] px-20">
              <FooterPart page={16} />
            </div>
          </div>

          <div className="w-full px-12 pt-18">
            <HeaderPart />
            <div className="pt-10 px-20">
              <p className="small-blue-title">6. Sharpe Ratio (Sharpe-like)</p>
              <p className="normal-text" style={{ lineHeight: '48px' }}>
                Sharpe Ratio đo lường mức lợi nhuận điều chỉnh theo rủi ro (profit per unit of volatility).
                Nó cho biết chiến lược có "đáng" với rủi ro bỏ ra hay không.
              </p>
              <ul className="text-2xl list-disc ml-8">
                <li style={{ lineHeight: '48px' }}><strong>Ghi chú: </strong>Lợi nhuận trên đơn vị biến động (proxy Sharpe).</li>
                <li style={{ lineHeight: '48px' }}><strong>Value (ví dụ): </strong>{Number(listData?.sharpe_ratio || 0)?.toFixed(2)}</li>
                <li style={{ lineHeight: '48px' }}><strong>Chiều hướng: </strong>Giá trị càng cao càng tốt - Higher better</li>
                <li style={{ lineHeight: '48px' }}><strong>Ngưỡng:</strong></li>
                <ul className="text-2xl list-decimal mt-3 ml-14">
                  <li style={{ lineHeight: '48px' }}>✅ Good: ≥ 1.0</li>
                  <li style={{ lineHeight: '48px' }}>⚠ Warning: 0.5 - &lt;1.0</li>
                  <li style={{ lineHeight: '48px' }}>❌ Danger: &lt; 0.5</li>
                </ul>
              </ul>

              <p className="normal-text font-bold mt-8" style={{ lineHeight: '48px' }}>Insight gợi ý</p>
              <ul className="text-2xl list-disc ml-8">
                {Number(listData?.sharpe_ratio) >= 1 && <li style={{ lineHeight: '48px' }}>
                  <strong>✅ Good (≥ 1.0): </strong>Hiệu quả lợi nhuận trên rủi ro tốt.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Tiếp tục quản trị vốn hiện tại.</li>
                    <li style={{ lineHeight: '48px' }}>Scale up khi equity tăng.</li>
                    <li style={{ lineHeight: '48px' }}>Giữ setup RR cao.</li>
                  </ul>
                </li>}
                {Number(listData?.sharpe_ratio) > 0.5 && Number(listData?.sharpe_ratio) < 1 && <li style={{ lineHeight: '48px' }}>
                  <strong>⚠ Warning (0.5 – &lt;1.0): </strong>Hiệu quả trung bình.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Hạn chế overtrade.</li>
                    <li style={{ lineHeight: '48px' }}>Giữ lot size nhất quán.</li>
                    <li style={{ lineHeight: '48px' }}>Ưu tiên khung giờ thị trường rõ xu hướng.</li>
                  </ul>
                </li>}
                {Number(listData?.sharpe_ratio) <= 0.5 && <li style={{ lineHeight: '48px' }}>
                  <strong>❌ Danger (&lt; 0.5): </strong>Hiệu quả kém.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Ngừng giao dịch thật.</li>
                    <li style={{ lineHeight: '48px' }}>Rà soát chiến lược gây drawdown.</li>
                    <li style={{ lineHeight: '48px' }}>Chuyển sang quản trị vốn an toàn hơn.</li>
                  </ul>
                </li>}
              </ul>
            </div>
            <div className="pt-[535px] px-20">
              <FooterPart page={17} />
            </div>
          </div>

          <div className="w-full px-12 pt-16">
            <HeaderPart />
            <div className="pt-10 px-20">
              <p className="small-blue-title">7. Risk-Reward Ratio (RRR)</p>
              <p className="normal-text" style={{ lineHeight: '48px' }}>
                RRR so sánh mức rủi ro trung bình trên mỗi lệnh thua với lợi nhuận trung bình trên mỗi lệnh thắng.
                RRR thấp nghĩa là trader chấp nhận rủi ro nhỏ để tìm kiếm lợi nhuận lớn – đây là đặc điểm của một hệ thống bền vững.
              </p>
              <ul className="text-2xl list-disc ml-8">
                <li style={{ lineHeight: '48px' }}><strong>Ghi chú: </strong>Tỷ lệ lợi nhuận kỳ vọng so với rủi ro.</li>
                <li style={{ lineHeight: '48px' }}><strong>Value (ví dụ): </strong>{Number(listData?.mean_RRR)?.toFixed(2)}</li>
                <li style={{ lineHeight: '48px' }}><strong>Chiều hướng: </strong>Giá trị càng cao càng tốt - Higher better</li>
                <li style={{ lineHeight: '48px' }}><strong>Ngưỡng:</strong></li>
                <ul className="text-2xl list-decimal mt-3 ml-14">
                  <li style={{ lineHeight: '48px' }}>✅ Good: ≥ 1.5</li>
                  <li style={{ lineHeight: '48px' }}>⚠ Warning: 1.2 – &lt;1.5</li>
                  <li style={{ lineHeight: '48px' }}>❌ Danger: &lt; 1.2</li>
                </ul>
              </ul>

              <p className="normal-text font-bold mt-8" style={{ lineHeight: '48px' }}>Insight gợi ý</p>
              <ul className="text-2xl list-disc ml-8">
                {Number(listData?.mean_RRR) >= 1.5 && <li style={{ lineHeight: '48px' }}>
                  <strong>✅ Good (≥ 1.5): </strong>RR bền vững.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Giữ kỷ luật SL/TP.</li>
                    <li style={{ lineHeight: '48px' }}>Tập trung setup có RR cao.</li>
                    <li style={{ lineHeight: '48px' }}>Nhật ký RR tốt nhất để nhân bản.</li>
                  </ul>
                </li>}
                {Number(listData?.mean_RRR) < 1.5 && Number(listData?.mean_RRR) > 1.2 && <li style={{ lineHeight: '48px' }}>
                  <strong>⚠ Warning (1.2 – &lt;1.5): </strong>RR hơi thấp.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Điều chỉnh SL/TP để nâng RR.</li>
                    <li style={{ lineHeight: '48px' }}>Loại bỏ lệnh RR &lt; 1.2.</li>
                    <li style={{ lineHeight: '48px' }}>Backtest tìm setup tối ưu.</li>
                  </ul>
                </li>}
                {Number(listData?.mean_RRR) <= 1.2 && <li style={{ lineHeight: '48px' }}>
                  <strong>❌ Danger (&lt; 1.2): </strong>RR dưới chuẩn.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Ngừng chiến lược hiện tại.</li>
                    <li style={{ lineHeight: '48px' }}>Review toàn bộ entry.</li>
                    <li style={{ lineHeight: '48px' }}>Giữ lại setup RR ≥ 1.5.</li>
                  </ul>
                </li>}
              </ul>
            </div>
            <div className="pt-[510px] px-20">
              <FooterPart page={18} />
            </div>
          </div>

          <div className="w-full px-12 pt-20">
            <HeaderPart />
            <div className="pt-10 px-20">
              <p className="small-blue-title">8. Win/Loss Ratio</p>
              <p className="normal-text" style={{ lineHeight: '48px' }}>
                Win/Loss Ratio thể hiện mức lợi nhuận trung bình của lệnh thắng so với mức lỗ trung
                bình của lệnh thua. Khác với Win Rate, chỉ số này tập trung vào kích thước của việc thắng
                và thua thay vì số lượng.
              </p>
              <ul className="text-2xl list-disc ml-8">
                <li style={{ lineHeight: '48px' }}><strong>Ghi chú: </strong>Tỷ số số lệnh thắng / số lệnh thua.</li>
                <li style={{ lineHeight: '48px' }}><strong>Value (ví dụ): </strong>{Number(Number(listData?.performance_summary?.profitable_trades) / Number(listData?.performance_summary?.losing_trades)).toFixed(2)}</li>
                <li style={{ lineHeight: '48px' }}><strong>Chiều hướng: </strong>Giá trị càng cao càng tốt - Higher better</li>
                <li style={{ lineHeight: '48px' }}><strong>Ngưỡng:</strong></li>
                <ul className="text-2xl list-decimal mt-3 ml-14">
                  <li style={{ lineHeight: '48px' }}>✅ Good: ≥ 1.1</li>
                  <li style={{ lineHeight: '48px' }}>⚠ Warning: 0.9 - &lt;1.1</li>
                  <li style={{ lineHeight: '48px' }}>❌ Danger: &lt; 0.9</li>
                </ul>
              </ul>

              <p className="normal-text font-bold mt-8" style={{ lineHeight: '48px' }}>Insight gợi ý</p>
              <ul className="text-2xl list-disc ml-8">
                {Number(Number(listData?.performance_summary?.profitable_trades) / Number(listData?.performance_summary?.losing_trades)) >= 1.1 && <li style={{ lineHeight: '48px' }}>
                  <strong>✅ Good (≥ 1.1): </strong>Lệnh thắng nhiều hơn lệnh thua.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Duy trì setup A+.</li>
                    <li style={{ lineHeight: '48px' }}>Quản trị rủi ro ≤ 1% mỗi lệnh.</li>
                    <li style={{ lineHeight: '48px' }}>Nhân đông mẫu hình thành công.</li>
                  </ul>
                </li>}
                {Number(Number(listData?.performance_summary?.profitable_trades) / Number(listData?.performance_summary?.losing_trades)) < 1.1 && Number(Number(listData?.performance_summary?.profitable_trades) / Number(listData?.performance_summary?.losing_trades)) > 0.9 && <li style={{ lineHeight: '48px' }}>
                  <strong>⚠ Warning (0.9 – &lt;1.1): </strong>Tỷ lệ gần hòa.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Giảm lệnh không có xác suất cao.</li>
                    <li style={{ lineHeight: '48px' }}>Cải thiện kỹ năng quản lý lệnh.</li>
                    <li style={{ lineHeight: '48px' }}>Review 10 lệnh gần nhất để điều chỉnh.</li>
                  </ul>
                </li>}
                {Number(Number(listData?.performance_summary?.profitable_trades) / Number(listData?.performance_summary?.losing_trades)) <= 0.9 && <li style={{ lineHeight: '48px' }}>
                  <strong>❌ Danger (&lt; 0.9): </strong>Lệnh thua nhiều hơn thắng.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Ngừng giao dịch ngay.</li>
                    <li style={{ lineHeight: '48px' }}>Rà soát toàn bộ chiến lược.</li>
                    <li style={{ lineHeight: '48px' }}>Quay về demo cho đến khi ổn định.</li>
                  </ul>
                </li>}
              </ul>
            </div>
            <div className="pt-[510px] px-20">
              <FooterPart page={19} />
            </div>
          </div>

          <div className="w-full px-12 pt-16">
            <HeaderPart />
            <div className="pt-10 px-20">
              {/* Logo trên đầu */}
              <div className="flex justify-center mb-8">
                <img src="/downPdf/page-20.png" alt="Trade Group Logo" className="w-20 h-20" />
              </div>

              <h1 className="text-4xl font-bold text-center mb-6">Trade Group</h1>

              <p className="small-blue-title">Nhóm 3: Trades – Đặc điểm hành vi giao dịch</p>
              <p className="normal-text" style={{ lineHeight: '48px' }}>
                Nhóm Trades phân tích số lượng và kết quả của các lệnh giao dịch, quan đó cho thấy
                cách trader thực thi chiến lược và quản lý các lệnh. Những chỉ số trong nhóm này phản
                ánh mức độ hoạt động, sự cân bằng giữa lệnh thắng và thua, cũng như các điểm cực trị
                như lệnh có lãi/lỗ chính lớn nhất. Theo đó nhóm Trades giúp trader nhận rõ overtrading, quản lý tâm lý về tỷ lệ thắng và cải thiện tình kỹ luật
                trong giao dịch.
              </p>

              <p className="normal-text font-bold mt-8" style={{ lineHeight: '48px' }}>Ý nghĩa với từ trader</p>
              <ul className="text-2xl list-disc ml-8">
                <li style={{ lineHeight: '48px' }}>Giúp trader hiểu rõ tần suất và cường độ giao dịch.</li>
                <li style={{ lineHeight: '48px' }}>Cho thấy sự phân bố giữa số lệnh thắng và lệnh thua.</li>
                <li style={{ lineHeight: '48px' }}>Xác định các giao dịch tốt nhất/worst trade để rút ra bài học kinh nghiệm.</li>
                <li style={{ lineHeight: '48px' }}>Phát hiện chuỗi thắng/thua bất thường, cảnh báo nguy cơ mất kiểm soát tâm lý.</li>
              </ul>

              <p className="normal-text font-bold mt-8" style={{ lineHeight: '48px' }}>Danh mục chỉ số chính</p>
              <ol className="text-2xl list-decimal ml-8">
                <li style={{ lineHeight: '48px' }}><strong>Number of Trades</strong> – Tổng số lệnh đã thực hiện trong giai đoạn phân tích.</li>
                <li style={{ lineHeight: '48px' }}><strong>Profitable Trades</strong> – Số lượng lệnh có lãi.</li>
                <li style={{ lineHeight: '48px' }}><strong>Losing Trades</strong> – Số lượng lệnh thua lỗ.</li>
                <li style={{ lineHeight: '48px' }}><strong>Best Trade (Profit)</strong> – Lệnh có lợi nhuận cao nhất trong giai đoạn phân tích.</li>
                <li style={{ lineHeight: '48px' }}><strong>Worst Trade (Loss)</strong> – Lệnh thua lỗ nặng nhất trong giai đoạn phân tích.</li>
                <li style={{ lineHeight: '48px' }}><strong>Max Consecutive Wins</strong> – Số lệnh thắng liên tiếp nhiều nhất.</li>
                <li style={{ lineHeight: '48px' }}><strong>Max Consecutive Losses</strong> – Số lệnh thua liên tiếp nhiều nhất.</li>
              </ol>

              <p className="normal-text mt-8" style={{ lineHeight: '48px' }}>
                Nhóm Trades tương đối đơn giản, nhưng cung cấp cái nhìn tổng quan hiệu quả về thế
                của từng lệnh. Khi kết hợp với nhóm Performance, trader sẽa hiểu được chất lượng tổng
              </p>
            </div>
            <div className="pt-28 px-20">
              <FooterPart page={20} />
            </div>
          </div>
      
          <div className="w-full px-12 pt-12">
            <HeaderPart />
            <div className="pt-10 px-20">
              <p className="normal-text" style={{ lineHeight: '48px' }}>
                thể của chiến lược, với biết cách chiến lược đó được triển khai trong thực tế, từ đó có
                năng cao khả năng duy trì lợi thế thống kê lâu dài.
              </p>

              <p className="small-blue-title">1. Number of Trades</p>
              <p className="normal-text" style={{ lineHeight: '48px' }}>
                Tổng số lệnh được thực hiện trong giai đoạn phân tích. Con số này phản ánh mức độ
                hoạt động, quá nhiều hoặc quá ít đều có thể là dấu hiệu không tối ưu.
              </p>
              <ul className="text-2xl list-disc ml-8">
                <li style={{ lineHeight: '48px' }}><strong>Ghi chú: </strong>Tổng số lệnh thực hiện so với kế hoạch.</li>
                <li style={{ lineHeight: '48px' }}><strong>Value (ví dụ): </strong>{listData?.total_trades} lệnh</li>
                <li style={{ lineHeight: '48px' }}><strong>Chiều hướng: </strong>Trung tình - Neutral - không đánh giá theo hướng cao/thấp.</li>
                <li style={{ lineHeight: '48px' }}><strong>Ngưỡng:</strong></li>
                <ul className="text-2xl list-decimal mt-3 ml-14">
                  <li style={{ lineHeight: '48px' }}>✅ Good: Trong ±20% kế hoạch</li>
                  <li style={{ lineHeight: '48px' }}>⚠ Warning: Lệch 20-50%</li>
                  <li style={{ lineHeight: '48px' }}>❌ Danger: Lệch &gt; 50%</li>
                </ul>
              </ul>

              <p className="normal-text font-bold mt-8" style={{ lineHeight: '48px' }}>Insight gợi ý</p>
              <ul className="text-2xl list-disc ml-8">
                <li style={{ lineHeight: '48px' }}>
                  <strong>✅ Good (Trong ±20% kế hoạch): </strong>Tần suất giao dịch hợp lý.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Tiếp tục bám sát kế hoạch trading.</li>
                    <li style={{ lineHeight: '48px' }}>Đảm bảo mỗi lệnh có lý do rõ ràng.</li>
                    <li style={{ lineHeight: '48px' }}>Nhật ký setup hiệu quả để giữ nhịp độ.</li>
                  </ul>
                </li>
                <li style={{ lineHeight: '48px' }}>
                  <strong>⚠ Warning (Lệch 20-50%): </strong>Lệch nhẹ so với kế hoạch.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Kiểm tra nguyên nhân (overtrade hoặc bỏ lỡ cơ hội).</li>
                    <li style={{ lineHeight: '48px' }}>Giới hạn số lệnh/ngày.</li>
                    <li style={{ lineHeight: '48px' }}>Điều chỉnh lại kế hoạch cho sát thực tế.</li>
                  </ul>
                </li>
                <li style={{ lineHeight: '48px' }}>
                  <strong>❌ Danger (Lệch &gt; 50%): </strong>Lệch quá xa kế hoạch.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Ngừng giao dịch để tránh rủi ro.</li>
                    <li style={{ lineHeight: '48px' }}>Rà soát lại kỷ luật vào/thoát lệnh.</li>
                    <li style={{ lineHeight: '48px' }}>Đặt giới hạn max/min lệnh hàng ngày.</li>
                  </ul>
                </li>
              </ul>
            </div>
            <div className="pt-8 px-20">
              <FooterPart page={21} />
            </div>
          </div>

          <div className="w-full px-12 pt-14">
            <HeaderPart />
            <div className="pt-10 px-20">
              <p className="small-blue-title">2. Profitable Trades</p>
              <p className="normal-text" style={{ lineHeight: '48px' }}>
                Số lượng lệnh có lãi. Chỉ số này khi kết hợp với Win Rate và Expectancy sẽ cho cái nhìn
                rõ hơn về mức độ thành công của chiến lược.
              </p>
              <ul className="text-2xl list-disc ml-8">
                <li style={{ lineHeight: '48px' }}><strong>Ghi chú: </strong>Số lượng lệnh thắng.</li>
                <li style={{ lineHeight: '48px' }}><strong>Value (ví dụ): </strong>{listData?.performance_summary?.profitable_trades} lệnh</li>
                <li style={{ lineHeight: '48px' }}><strong>Chiều hướng: </strong>Giá trị càng cao càng tốt - Higher better</li>
                <li style={{ lineHeight: '48px' }}><strong>Ngưỡng:</strong></li>
                <ul className="text-2xl list-decimal mt-3 ml-14">
                  <li style={{ lineHeight: '48px' }}>✅ Good: ≥ 55% tổng số lệnh</li>
                  <li style={{ lineHeight: '48px' }}>⚠ Warning: 45 - &lt;55%</li>
                  <li style={{ lineHeight: '48px' }}>❌ Danger: &lt;45%</li>
                </ul>
              </ul>

              <p className="normal-text font-bold mt-8" style={{ lineHeight: '48px' }}>Insight gợi ý</p>
              <ul className="text-2xl list-disc ml-8">
                {(Number(Number(listData?.performance_summary?.profitable_trades) / Number(listData?.total_trades)) * 100) >= 55 && <li style={{ lineHeight: '48px' }}>
                  <strong>✅ Good (≥ 55% tổng số lệnh): </strong>Tỷ lệ lệnh thắng cao.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Tiếp tục duy trì hệ thống lọc setup.</li>
                    <li style={{ lineHeight: '48px' }}>Tăng dần quy mô cho hiệu quả chất lượng cao.</li>
                    <li style={{ lineHeight: '48px' }}>Nhật ký chi tiết để nhân bản mẫu hình.</li>
                  </ul>
                </li>}
                {(Number(Number(listData?.performance_summary?.profitable_trades) / Number(listData?.total_trades)) * 100) > 45 && (Number(Number(listData?.performance_summary?.profitable_trades) / Number(listData?.total_trades)) * 100) < 55 && <li style={{ lineHeight: '48px' }}>
                  <strong>⚠ Warning (45 - &lt;55%): </strong>Lệnh thắng giảm.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Kiểm tra điểm entry/exit để tối ưu.</li>
                    <li style={{ lineHeight: '48px' }}>Tránh lệnh thử nghiệm RR thấp.</li>
                    <li style={{ lineHeight: '48px' }}>Tập trung trade khung giờ thành khóan.</li>
                  </ul>
                </li>}
                {(Number(Number(listData?.performance_summary?.profitable_trades) / Number(listData?.total_trades)) * 100) <= 45 && <li style={{ lineHeight: '48px' }}>
                  <strong>❌ Danger (&lt; 45%): </strong>Lệnh thắng thấp.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Ngừng trading tại khoản thật.</li>
                    <li style={{ lineHeight: '48px' }}>Backtest lại chiến lược.</li>
                    <li style={{ lineHeight: '48px' }}>Giảm volume để bảo toàn vốn.</li>
                  </ul>
                </li>}
              </ul>
            </div>
            <div className="pt-[560px] px-20">
              <FooterPart page={22} />
            </div>
          </div>
 
          <div className="w-full px-12 pt-18">
            <HeaderPart />
            <div className="pt-10 px-20">
              <p className="small-blue-title">3. Losing Trades</p>
              <p className="normal-text" style={{ lineHeight: '48px' }}>
                Số lượng lệnh thua lỗ. Nếu tỷ trọng lệnh thua cao hoặc mức lỗ lớn, trader cần đánh giá
                lại chiến lược hoặc quản lý vốn.
              </p>
              <ul className="text-2xl list-disc ml-8">
                <li style={{ lineHeight: '48px' }}><strong>Ghi chú: </strong>Số lượng lệnh thua.</li>
                <li style={{ lineHeight: '48px' }}><strong>Value (ví dụ): </strong>{listData?.performance_summary?.losing_trades} lệnh</li>
                <li style={{ lineHeight: '48px' }}><strong>Chiều hướng: </strong>Giá trị càng thấp càng tốt - Lower better</li>
                <li style={{ lineHeight: '48px' }}><strong>Ngưỡng:</strong></li>
                <ul className="text-2xl list-decimal mt-3 ml-14">
                  <li style={{ lineHeight: '48px' }}>✅ Good: ≤ 45% tổng số lệnh</li>
                  <li style={{ lineHeight: '48px' }}>⚠ Warning: 45-55%</li>
                  <li style={{ lineHeight: '48px' }}>❌ Danger: &gt; 55%</li>
                </ul>
              </ul>

              <p className="normal-text font-bold mt-8" style={{ lineHeight: '48px' }}>Insight gợi ý</p>
              <ul className="text-2xl list-disc ml-8">
                {(Number(Number(listData?.performance_summary?.losing_trades) / Number(listData?.total_trades)) * 100) <= 45 && <li style={{ lineHeight: '48px' }}>
                  <strong>✅ Good (≤ 45% tổng số lệnh): </strong>Tỷ lệ lệnh thua thấp.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Giữ nguyên kỷ luật SL.</li>
                    <li style={{ lineHeight: '48px' }}>Duy trì risk ≤ 1% mỗi lệnh.</li>
                    <li style={{ lineHeight: '48px' }}>Nhật ký lệnh để học cách tránh sai lầm.</li>
                  </ul>
                </li>}
                {(Number(Number(listData?.performance_summary?.losing_trades) / Number(listData?.total_trades)) * 100) > 45 && (Number(Number(listData?.performance_summary?.losing_trades) / Number(listData?.total_trades)) * 100) < 55 && <li style={{ lineHeight: '48px' }}>
                  <strong>⚠ Warning (45-55%): </strong>Lệnh thua tăng.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Kiểm tra lại quy trình vào lệnh.</li>
                    <li style={{ lineHeight: '48px' }}>Giảm tần suất giao dịch.</li>
                    <li style={{ lineHeight: '48px' }}>Loại bỏ setup kém hiệu quả.</li>
                  </ul>
                </li>}
                {(Number(Number(listData?.performance_summary?.losing_trades) / Number(listData?.total_trades)) * 100) >= 55 && <li style={{ lineHeight: '48px' }}>
                  <strong>❌ Danger (&gt; 55%): </strong>Lệnh thua quá nhiều.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Tạm ngừng giao dịch.</li>
                    <li style={{ lineHeight: '48px' }}>Rà soát toàn bộ chiến lược.</li>
                    <li style={{ lineHeight: '48px' }}>Thử nghiệm lại trên demo.</li>
                  </ul>
                </li>}
              </ul>
            </div>
            <div className="pt-[550px] px-20">
              <FooterPart page={23} />
            </div>
          </div>

          <div className="w-full p-12 pt-20">
            <HeaderPart />
            <div className="px-20">
              <p className='pt-10 text-2xl font-semibold' style={{ color: '#00789D' }}>4. Best Trade (Profit)</p>
              <p className='pt-3 text-2xl' style={{ lineHeight: '34px' }}>Lệnh có lợi nhuận cao nhất trong giai đoạn phân tích. Đây là điểm cực trị dương, phản ánh tiềm năng tối đa mà chiến lược có thể đạt được.</p>
              <ul className="list-disc pl-6 space-y-2 mb-6  text-2xl " style={{ lineHeight: '34px' }}>
                <li>
                  <b>Ghi chú:</b> Lợi nhuận cao nhất của một lệnh (so với |Avg Loss|).
                </li>
                <li>
                  <b>Value (ví dụ):</b> +{listData?.performance_summary?.best_trade?.profit} USD (Avg Loss = {listData?.performance_summary?.avg_loss_per_loss} USD → {Number(Number(Number(listData?.performance_summary?.best_trade?.profit) / Number(listData?.performance_summary?.avg_loss_per_loss)) * -1).toFixed(2)}×)
                </li>
                <li>
                  <b>Chiều hướng:</b> Giá trị càng cao càng tốt –{" "}
                  <i>Higher better</i>
                </li>
                <li>
                  <b className="block pb-2">Ngưỡng:</b>
                  <ul className="pl-6 space-y-3 list-[circle]">
                    <li>
                      <span className="text-cts-green-600 text-lg">✅</span>
                      <span className="font-bold"> Good</span>: ≤ 45% tổng số lệnh
                    </li>
                    <li>
                      <span className="text-cts-yellow-600 text-lg">⚠</span>
                      <span className="font-bold"> Warning</span>: 45–55%
                    </li>
                    <li>
                      <span className="text-cts-red-600 text-lg">❌</span>
                      <span className="font-bold"> Danger</span>: &gt; 55%
                    </li>
                  </ul>

                </li>
              </ul>
              <p className='pt-3 text-2xl font-bold'>Insight gợi ý</p>
              <div className="p-4">
                <ul className="list-disc pl-6  mb-6  text-2xl" style={{ lineHeight: '34px' }}>
                  {Number(Number(Number(listData?.performance_summary?.best_trade?.profit) / Number(listData?.performance_summary?.avg_loss_per_loss)) * -1) >= 2 && <li>
                    <span className="font-bold">
                      ✅ Good (≥ 2 × Avg Loss):
                    </span>{" "}
                    <span>Lệnh tốt tạo biên lợi nhuận cao.</span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Nhân rộng mẫu setup đã đem lại lãi lớn.</li>
                      <li>Giữ RR tối thiểu 1.5.</li>
                      <li>Lưu lại chiến lược vào playbook.</li>
                    </ol>
                  </li>}
                  {Number(Number(Number(listData?.performance_summary?.best_trade?.profit) / Number(listData?.performance_summary?.avg_loss_per_loss)) * -1) > 1 && Number(Number(Number(listData?.performance_summary?.best_trade?.profit) / Number(listData?.performance_summary?.avg_loss_per_loss)) * -1) < 2 && <li>
                    <span className="font-bold">
                      ⚠ Warning (1 – &lt; 2 × Avg Loss):
                    </span>{" "}
                    <span>
                      Lãi tối đa chỉ ngang lỗ <i>trung bình</i>.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Nâng TP với setup có xác suất cao.</li>
                      <li>Tránh chốt lời quá sớm.</li>
                      <li>Chọn khung thời gian có biên dao động lớn.</li>
                    </ol>
                  </li>}
                  {Number(Number(Number(listData?.performance_summary?.best_trade?.profit) / Number(listData?.performance_summary?.avg_loss_per_loss)) * -1) <= 1 && <li>
                    <span className="font-bold">
                      ❌ Danger (&lt; 1 × Avg Loss):
                    </span>{" "}
                    <span>
                      Không có lệnh vượt quá lỗ <i>trung bình</i>.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Ngừng chiến lược hiện tại.</li>
                      <li>Xem lại cách chọn TP.</li>
                      <li>Ưu tiên setup RR ≥ 2.</li>
                    </ol>
                  </li>}
                </ul>
              </div>
              <div className="mt-[640px]">
                <FooterPart page={24} />
              </div>
            </div>
          </div>
          <div className="w-full p-12 pt-12">
            <HeaderPart />
            <div className="px-20">
              <p className='pt-10 text-2xl font-semibold' style={{ color: '#00789D' }}>5. Worst Trade (Loss)</p>
              <p className='pt-3 text-2xl' style={{ lineHeight: '34px' }}>Lệnh thua lỗ nặng nhất trong giai đoạn phân tích. Đây là điểm cực trị âm, cảnh báo mức rủi ro tối đa mà trader đã phải chịu.</p>
              <ul className="list-disc pl-6 space-y-2 mb-6 text-2xl " style={{ lineHeight: '34px' }}>
                <li>
                  <b>Ghi chú:</b> Mức lỗ lớn nhất của một lệnh (so với |Avg Loss|).
                </li>
                <li>
                  <b>Value (ví dụ):</b> {listData?.performance_summary?.worst_trade.loss} USD (Avg Loss = {listData?.performance_summary?.avg_loss_per_loss} USD → {Number(Number(Number(listData?.performance_summary?.worst_trade.loss) / Number(listData?.performance_summary?.avg_loss_per_loss)) * -1).toFixed(2)}×)
                </li>
                <li>
                  <b>Chiều hướng:</b> Giá trị càng thấp càng tốt - Lower better
                  <i>Higher better</i>
                </li>
                <li>
                  <b className="block pb-2">Ngưỡng:</b>
                  <ul className="pl-6 space-y-3 list-[circle]">
                    <li>
                      <span className="text-cts-green-600 text-lg">✅</span>
                      <span className="font-bold"> Good</span>: ≥ -1.5 × Avg Loss
                    </li>
                    <li>
                      <span className="text-cts-yellow-600 text-lg">⚠</span>
                      <span className="font-bold"> Warning</span>: -2.5 đến -1.5 × Avg Loss
                    </li>
                    <li>
                      <span className="text-cts-red-600 text-lg">❌</span>
                      <span className="font-bold"> Danger</span>: &lt; -2.5 × Avg Loss
                    </li>
                  </ul>
                </li>
              </ul>
              <p className='pt-3 text-2xl font-bold'>Insight gợi ý</p>
              <div className="p-4">
                <ul className="list-disc pl-6  mb-6  text-2xl" style={{ lineHeight: '34px' }}>
                  {Number(Number(Number(listData?.performance_summary?.worst_trade.loss) / Number(listData?.performance_summary?.avg_loss_per_loss)) * -1) >= -1.5 && <li>
                    <span className="font-bold">
                      ✅Good (≥ -1.5 × Avg Loss):
                    </span>{" "}
                    <span>Thua lỗ lớn được kiểm soát.</span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Tiếp tục duy trì discipline SL.</li>
                      <li>Giữ risk ≤ 1%.</li>
                      <li>Nhật ký cách xử lý lệnh lỗ ít.</li>
                    </ol>
                  </li>}
                  {Number(Number(Number(listData?.performance_summary?.worst_trade.loss) / Number(listData?.performance_summary?.avg_loss_per_loss)) * -1) > -2.5 && Number(Number(Number(listData?.performance_summary?.worst_trade.loss) / Number(listData?.performance_summary?.avg_loss_per_loss)) * -1) < -1.5 && <li>
                    <span className="font-bold">
                      ⚠ Warning (-2.5 đến -1.5 × Avg Loss):
                    </span>{" "}
                    <span>
                      Lỗ tối đa hơi lớn.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Kiểm tra nguyên nhân: không đặt SL hoặc kéo SL sai.</li>
                      <li>Giảm khối lượng lệnh rủi ro cao.</li>
                      <li>Loại bỏ setup dễ tạo lỗ sâu.</li>
                    </ol>
                  </li>}
                  {Number(Number(Number(listData?.performance_summary?.worst_trade.loss) / Number(listData?.performance_summary?.avg_loss_per_loss)) * -1) <= -2.5 && <li>
                    <span className="font-bold">
                      ❌ Danger (&lt; -2.5 × Avg Loss):
                    </span>{" "}
                    <span>
                      Lỗ cực lớn ngoài kiểm soát.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Ngưng trading ngay.</li>
                      <li>Rà soát hệ thống SL.</li>
                      <li>Reset chiến lược quản trị vốn.</li>
                    </ol>
                  </li>}
                </ul>
              </div>
              <div className="pt-[610px]">
                <FooterPart page={25} />
              </div>
            </div>
          </div>
        </div>

        <div className="w-full" id="part2">
          <div className="w-full p-12 pt-14">
            <HeaderPart />
            <div className="px-20">
              <p className='pt-10 text-2xl font-semibold' style={{ color: '#00789D' }}>6. Max Consecutive Wins</p>
              <p className='pt-3 text-2xl' style={{ lineHeight: '34px' }}>Số lệnh thắng liên tiếp nhiều nhất. Chỉ số này giúp đánh giá tính ổn định của hệ thống, đồng thời cảnh báo nguy cơ chủ quan sau chuỗi thắng dài.</p>
              <ul className="list-disc pl-6 space-y-2 mb-6  text-2xl " style={{ lineHeight: '34px' }}>
                <li>
                  <b>Ghi chú:</b> Số lệnh thắng liên tiếp nhiều nhất.
                </li>
                <li>
                  <b>Value (ví dụ):</b> {listData?.behavioral_analysis.max_consecutive_wins} lệnh
                </li>
                <li>
                  <b>Chiều hướng:</b> Giá trị càng cao càng tốt - Higher better
                </li>
                <li>
                  <b className="block pb-2">Ngưỡng:</b>
                  <ul className="pl-6 space-y-3 list-[circle]">
                    <li>
                      <span className="text-cts-green-600 text-lg">✅</span>
                      <span className="font-bold"> Good</span>: ≥ 4
                    </li>
                    <li>
                      <span className="text-cts-yellow-600 text-lg">⚠</span>
                      <span className="font-bold"> Warning</span>:  2–3
                    </li>
                    <li>
                      <span className="text-cts-red-600 text-lg">❌</span>
                      <span className="font-bold"> Danger</span>:  ≤ 1
                    </li>
                  </ul>
                </li>
              </ul>
              <p className='pt-3 text-2xl font-bold'>Insight gợi ý</p>
              <div className="p-4">
                <ul className="list-disc pl-6  mb-6  text-2xl" style={{ lineHeight: '34px' }}>
                  {Number(listData?.behavioral_analysis.max_consecutive_wins) >= 4 && <li>
                    <span className="font-bold">
                      ✅ Good (≥ 4):
                    </span>{" "}
                    <span>Chuỗi thắng ổn định.</span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Giữ nguyên chiến lược entry.</li>
                      <li>Tập trung vào các setup đem lại chuỗi chiến thắng.</li>
                      <li>Nâng dần lot size cho lệnh chất lượng cao.</li>
                    </ol>
                  </li>}
                  {Number(listData?.behavioral_analysis.max_consecutive_wins) === 3 && Number(listData?.behavioral_analysis.max_consecutive_wins) === 2 && <li>
                    <span className="font-bold">
                      ⚠ Warning (2–3):
                    </span>{" "}
                    <span>
                      Chuỗi thắng ngắn.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Xem lại xác suất từng setup.</li>
                      <li>Giảm số lệnh không đạt tiêu chuẩn.</li>
                      <li>Ưu tiên setup có Win Rate cao.</li>
                    </ol>
                  </li>}
                  {Number(listData?.behavioral_analysis.max_consecutive_wins) <= 1 && <li>
                    <span className="font-bold">
                      ❌ Danger (≤ 1):
                    </span>{" "}
                    <span>
                      Không duy trì được chuỗi thắng.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Ngưng trading thật</li>
                      <li>Backtest để tìm setup mạnh.</li>
                      <li>Chỉ giữ các mô hình đã chứng minh hiệu quả.</li>
                    </ol>
                  </li>}
                </ul>
              </div>
              <div className="pt-[620px]">
                <FooterPart page={26} />
              </div>
            </div>
          </div>
          <div className="w-full p-12 pt-12">
            <HeaderPart />
            <div className="px-20">
              <p className='pt-10 text-2xl font-semibold' style={{ color: '#00789D' }}>7. Max Consecutive Losses</p>
              <p className='pt-3 text-2xl' style={{ lineHeight: '34px' }}>Số lệnh thua liên tiếp nhiều nhất. Đây là chỉ số quan trọng để kiểm tra khả năng chịu đựng rủi ro và đánh giá xem vốn có đủ để vượt qua giai đoạn drawdown hay không.</p>
              <ul className="list-disc pl-6 space-y-2 mb-6  text-2xl " style={{ lineHeight: '34px' }}>
                <li>
                  <b>Ghi chú:</b> Chuỗi lệnh thua liên tiếp nhiều nhất.
                </li>
                <li>
                  <b>Value (ví dụ):</b> {listData?.behavioral_analysis.max_consecutive_losses} lệnh
                </li>
                <li>
                  <b>Chiều hướng:</b> Giá trị càng thấp càng tốt - Lower better
                </li>
                <li>
                  <b className="block pb-2">Ngưỡng:</b>
                  <ul className="pl-6 space-y-3 list-[circle]">
                    <li>
                      <span className="text-cts-green-600 text-lg">✅</span>
                      <span className="font-bold"> Good</span>: ≤ 3
                    </li>
                    <li>
                      <span className="text-cts-yellow-600 text-lg">⚠</span>
                      <span className="font-bold"> Warning</span>:  4–5
                    </li>
                    <li>
                      <span className="text-cts-red-600 text-lg">❌</span>
                      <span className="font-bold"> Danger</span>: ≥ 6
                    </li>
                  </ul>
                </li>
              </ul>
              <p className='pt-3 text-2xl font-bold'>Insight gợi ý</p>
              <div className="p-4">
                <ul className="list-disc pl-6  mb-6  text-2xl" style={{ lineHeight: '34px' }}>
                  {Number(listData?.behavioral_analysis.max_consecutive_losses) <= 3 && <li>
                    <span className="font-bold">
                      ✅ Good (≤ 3):
                    </span>{" "}
                    <span>Chuỗi thua ngắn, kiểm soát tốt.</span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Tiếp tục giữ discipline SL.</li>
                      <li>Nhật ký nguyên nhân lỗ để học.</li>
                      <li>Giữ rủi ro nhỏ mỗi lệnh.</li>
                    </ol>
                  </li>}
                  {Number(listData?.behavioral_analysis.max_consecutive_losses) === 4 && Number(listData?.behavioral_analysis.max_consecutive_losses) === 5 && <li>
                    <span className="font-bold">
                      ⚠ Warning (4–5):
                    </span>{" "}
                    <span>
                      Chuỗi thua dài.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Giảm tần suất giao dịch.</li>
                      <li>Tạm dừng khi thua 3 lệnh liên tiếp.</li>
                      <li>Review setup gây drawdown.</li>
                    </ol>
                  </li>}
                  {Number(listData?.behavioral_analysis.max_consecutive_losses) >= 6 && <li>
                    <span className="font-bold">
                      ❌ Danger (≥ 6):
                    </span>{" "}
                    <span>
                      Chuỗi thua kéo dài.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Ngưng giao dịch ngay.</li>
                      <li>Rà soát toàn bộ chiến lược.</li>
                      <li>Quay lại demo để phục hồi kỷ luật.</li>
                    </ol>
                  </li>}
                </ul>
              </div>
              <div className="pt-[615px]">
                <FooterPart page={27} />
              </div>
            </div>
          </div>
          <div className="w-full p-12 pt-12">
            <HeaderPart />
            <div className="px-20">
              <div>
                <div className="flex justify-center mt-20 mb-4">
                  <img
                    src="/downPdf/ftmo.png"
                    alt="Group 4"
                    className="w-40 h-40"
                  />
                </div>
                <h1 className="text-4xl font-bold text-center mb-16">Financial Group</h1>
                <p className="font-semibold text-cts-cyan-700 mb-2 mt-4 text-2xl">
                  Nhóm 4: Volume – Quy mô và nhất quán vốn giao dịch
                </p>
                <p className=" mb-4 text-2xl" style={{ lineHeight: '34px' }}>
                  Nhóm Volume phản ánh quy mô giao dịch và cách trader quản lý khối lượng vốn cho từng lệnh.
                  Đây là nhóm chỉ số quan trọng để đánh giá mức độ cam kết vốn, sự nhất quán trong việc quản
                  lý vị thế, cũng như nguy cơ tiềm ẩn từ việc sử dụng lot size quá lớn hoặc quá nhỏ. Quản lý
                  khối lượng hiệu quả là nền tảng của quản trị rủi ro, giúp trader duy trì sự ổn định và tránh
                  tình trạng over-leverage.
                </p>

                <p className="font-semibold text-cts-cyan-700 mb-2 text-2xl">Ý nghĩa đối với trader</p>
                <ul className="list-disc pl-6 space-y-3 mb-4 text-2xl ">
                  <li>Đo lường tổng quy mô vốn được sử dụng trong giai đoạn phân tích.</li>
                  <li>Kiểm tra sự nhất quán trong quản lý vị thế giữa các lệnh.</li>
                  <li>
                    Xác định điểm cực trị khối lượng (lớn nhất/nhỏ nhất) để nhận diện rủi ro tiềm ẩn.
                  </li>
                  <li>Giúp cân đối khối lượng nhằm đảm bảo tính bền vững của hệ thống giao dịch.</li>
                </ul>

                <p className="font-semibold text-cts-cyan-700 mb-2 text-2xl" >Danh mục chỉ số chính</p>
                <ol className="list-decimal pl-6 space-y-3 text-2xl mb-6">
                  <li>
                    <span className="font-bold">Lots Traded</span> – Tổng số lot đã giao dịch trong giai đoạn
                    phân tích.
                  </li>
                  <li>
                    <span className="font-bold">Average Volume</span> – Khối lượng trung bình của mỗi lệnh.
                  </li>
                  <li>
                    <span className="font-bold">Max Volume</span> – Khối lượng lớn nhất được sử dụng trong một
                    lệnh.
                  </li>
                  <li>
                    <span className="font-bold">Min Volume</span> – Khối lượng nhỏ nhất được sử dụng trong một
                    lệnh.
                  </li>
                </ol>
                <p className="text-2xl " style={{ lineHeight: '34px' }}>
                  Nhóm Volume giúp trader có cái nhìn toàn diện về cách sử dụng vốn trong từng giao dịch. Khi
                  kết hợp với nhóm Financial, trader có khả năng đánh giá được bức tranh tài chính tổng thể và
                  mức độ cam kết vốn để vận hành từng lệnh, từ đó tối ưu hóa việc quản lý rủi ro và gia tăng sự
                  ổn định trong giao dịch dài hạn.
                </p>
              </div>
            </div>
            <div className="mt-72">
              <FooterPart page={28} />
            </div>
          </div>
          <div className="w-full p-12">
            <HeaderPart />
            <div className="px-20">
              <p className='pt-10 text-2xl font-semibold' style={{ color: '#00789D' }}>1. Lots Traded vs Plan</p>
              <p className='pt-3 text-2xl' style={{ lineHeight: '34px' }}>Tổng số lot đã giao dịch trong giai đoạn phân tích. Con số này cho thấy quy mô tổng thể của hoạt động giao dịch và mức độ sử dụng vốn.</p>
              <ul className="list-disc pl-6 space-y-2 mb-6  text-2xl " style={{ lineHeight: '34px' }}>
                <li>
                  <b>Ghi chú:</b> Tổng khối lượng lot giao dịch so với kế hoạch đề ra.
                </li>
                <li>
                  <b>Value (ví dụ):</b> 52 lots (plan = 50 lots → +4%)
                </li>
                <li>
                  <b>Chiều hướng:</b> Trung tính - Neutral - không đánh giá theo hướng cao/thấp.
                </li>
                <li>
                  <b className="block pb-2">Ngưỡng:</b>
                  <ul className="pl-6 space-y-3 list-[circle]">
                    <li>
                      <span className="text-cts-green-600 text-lg">✅</span>
                      <span className="font-bold"> Good</span>: Trong ±20% kế hoạch
                    </li>
                    <li>
                      <span className="text-cts-yellow-600 text-lg">⚠</span>
                      <span className="font-bold"> Warning</span>: Lệch 20–50%
                    </li>
                    <li>
                      <span className="text-cts-red-600 text-lg">❌</span>
                      <span className="font-bold"> Danger</span>: Lệch &gt; 50%
                    </li>
                  </ul>
                </li>
              </ul>
              <p className='pt-3 text-2xl font-bold'>Insight gợi ý</p>
              <div className="p-4">
                <ul className="list-disc pl-6  mb-6  text-2xl" style={{ lineHeight: '34px' }}>
                  <li>
                    <span className="font-bold">
                      ✅ Good  (Trong ±20% kế hoạch):
                    </span>{" "}
                    <span>Khối lượng phù hợp với kế hoạch.</span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }} >
                      <li>Tiếp tục giữ nhịp độ khối lượng giao dịch.</li>
                      <li>Điều chỉnh nhẹ theo vốn tăng/giảm.</li>
                      <li>Duy trì quản trị vốn ổn định.</li>
                    </ol>
                  </li>
                  <li>
                    <span className="font-bold">
                      ⚠ Warning (Lệch 20–50%):
                    </span>{" "}
                    <span>
                      Khối lượng lệch nhẹ.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Kiểm tra nguyên nhân (overtrade hoặc bỏ lỡ cơ hội).</li>
                      <li>Giới hạn lots/ngày theo khung quản trị vốn.</li>
                      <li>Cập nhật lại kế hoạch sát với thực tế thị trường.</li>
                    </ol>
                  </li>
                  <li>
                    <span className="font-bold">
                      ❌ Danger (Lệch &gt; 50%):
                    </span>{" "}
                    <span>
                      Khối lượng lệch xa kế hoạch.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Ngừng trading để tránh rủi ro.</li>
                      <li>Reset kế hoạch lot phù hợp equity.</li>
                      <li>Rà soát lại tâm lý gây over/under trade</li>
                    </ol>
                  </li>
                </ul>
              </div>
              <div className="mt-80">
                <FooterPart page={29} />
              </div>
            </div>
          </div>
          <div className="w-full p-10">
            <HeaderPart />
            <div className="px-20">
              <p className='pt-10 text-2xl font-semibold' style={{ color: '#00789D' }}>2. Average Volume</p>
              <p className='pt-3 text-2xl' style={{ lineHeight: '34px' }}>Khối lượng trung bình mỗi lệnh. Chỉ số này phản ánh tính nhất quán trong quản lý vị thế; dao động quá lớn giữa các lệnh có thể là dấu hiệu thiếu kỷ luật.</p>
              <ul className="list-disc pl-6 space-y-2 mb-6  text-2xl " style={{ lineHeight: '34px' }}>
                <li>
                  <b>Ghi chú:</b> Độ ổn định kích thước lệnh (CV = sd/mean).
                </li>
                <li>
                  <b>Value (ví dụ):</b> CV = 120%
                </li>
                <li>
                  <b>Chiều hướng:</b> Trung tính - Neutral - không đánh giá theo hướng cao/thấp.
                </li>
                <li>
                  <b className="block pb-2">Ngưỡng:</b>
                  <ul className="pl-6 space-y-3 list-[circle]">
                    <li>
                      <span className="text-cts-green-600 text-lg">✅</span>
                      <span className="font-bold"> Good</span>:  CV ≤ 100%
                    </li>
                    <li>
                      <span className="text-cts-yellow-600 text-lg">⚠</span>
                      <span className="font-bold"> Warning</span>: 100% &lt; CV ≤ 300%
                    </li>
                    <li>
                      <span className="text-cts-red-600 text-lg">❌</span>
                      <span className="font-bold"> Danger</span>: &gt; 300%
                    </li>
                  </ul>
                </li>
              </ul>
              <p className='pt-3 text-2xl font-bold'>Insight gợi ý</p>
              <div className="p-4">
                <ul className="list-disc pl-6  mb-6  text-2xl" style={{ lineHeight: '34px' }}>
                  <li>
                    <span className="font-bold">
                      ✅ Good  (CV ≤ 100%):
                    </span>{" "}
                    <span>Volume ổn định.</span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Giữ lot size nhất quán</li>
                      <li>Duy trì risk cố định ≤ 1%/lệnh.</li>
                      <li>Nhật ký volume cho từng setup.</li>
                    </ol>
                  </li>
                  <li>
                    <span className="font-bold">
                      ⚠ Warning (100% &lt; CV ≤ 300%):
                    </span>{" "}
                    <span>
                      Volume biến động trung bình.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Kiểm tra việc tăng hoặc giảm khối lượng giao dịch dựa trên cảm nhận của bạn.</li>
                      <li>Chuẩn hóa quy tắc chọn LOT cho từng chiến lược.</li>
                      <li>Tránh mở rộng khối lượng giao dịch khi giao dịch trả thù.</li>
                    </ol>
                  </li>
                  <li>
                    <span className="font-bold">
                      ❌ Danger (&gt; 300%):
                    </span>{" "}
                    <span>
                      Volume quá biến động.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Ngưng trading để tránh rủi ro vốn.</li>
                      <li>Đặt cố định max lot/ trade</li>
                      <li>Reset chiến lược quản trị vốn.</li>
                    </ol>
                  </li>
                </ul>
              </div>
              <div className="mt-80">
                <FooterPart page={30} />
              </div>
            </div>
          </div>

          <div className="w-full px-12 pt-14">
            <HeaderPart />
            <div className="pt-10 px-20">
              <p className="small-blue-title">3. Max Volume</p>
              <p className="normal-text" style={{ lineHeight: '48px' }}>
                Khối lượng lớn nhất được sử dụng trong một lệnh. Đây là thước đo mức cam kết rủi ro cao nhất,
                giúp trader nhận diện điểm cực trị và kiểm soát over-leverage.
              </p>
              <ul className="text-2xl list-disc ml-8">
                <li style={{ lineHeight: '48px' }}>
                  <strong>Ghi chú: </strong>Kích thước lệnh lớn nhất trong kỳ (lots).
                </li>
                <li style={{ lineHeight: '48px' }}>
                  <strong>Value (ví dụ): </strong>{Number(listData?.risk_management.max_volume).toFixed(2)} lots
                </li>
                <li style={{ lineHeight: '48px' }}>
                  <strong>Chiều hướng: </strong>Giá trị càng thấp càng tốt - Lower better
                </li>
                <li style={{ lineHeight: '48px' }}>
                  <strong>Ngưỡng:</strong>
                </li>
                <ul className="text-2xl list-decimal mt-3 ml-14">
                  <li style={{ lineHeight: '48px' }}>✅ Good: ≤ 2 lots</li>
                  <li style={{ lineHeight: '48px' }}>⚠ Warning: &gt; 2 đến 5 lots</li>
                  <li style={{ lineHeight: '48px' }}>❌ Danger: &gt; 5 lots</li>
                </ul>
              </ul>
              <p className="normal-text font-bold mt-8" style={{ lineHeight: '48px' }}>
                Insight gợi ý
              </p>
              <ul className="text-2xl list-disc ml-8">
                {Number(listData?.risk_management.max_volume) <= 2 && <li style={{ lineHeight: '48px' }}>
                  <strong>✅ Good (≤ 2 lots): </strong>Lệnh lớn trong kiểm soát.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Tiếp tục giữ risk ≤ 1%/lệnh.</li>
                    <li style={{ lineHeight: '48px' }}>Tăng lot theo vốn, không vượt giới hạn.</li>
                    <li style={{ lineHeight: '48px' }}>Duy trì nhất quán khối lượng giao dịch (consistency size)</li>
                  </ul>
                </li>}
                {Number(listData?.risk_management.max_volume) > 2 && Number(listData?.risk_management.max_volume) < 5 && <li style={{ lineHeight: '48px' }}>
                  <strong>⚠ Warning (&gt; 2 đến 5 lots): </strong>Lot tối đa hơi cao.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Giới hạn max lot = 2% vốn.</li>
                    <li style={{ lineHeight: '48px' }}>Tránh all-in khi có tín hiệu mạnh.</li>
                    <li style={{ lineHeight: '48px' }}>Chuẩn hóa quy tắc scale-in.</li>
                  </ul>
                </li>}
                {Number(listData?.risk_management.max_volume) >= 5 && <li style={{ lineHeight: '48px' }}>
                  <strong>❌ Danger (&gt; 5 lots): </strong>Lot cực lớn ngoài chuẩn.
                  <ul className="text-2xl list-decimal mt-3 ml-14">
                    <li style={{ lineHeight: '48px' }}>Ngừng ngay hành vi phóng lot.</li>
                    <li style={{ lineHeight: '48px' }}>Rà soát lại kỷ luật quản trị vốn.</li>
                    <li style={{ lineHeight: '48px' }}>Giảm max lot xuống mức an toàn.</li>
                  </ul>
                </li>}
              </ul>
            </div>
            <div className="pt-[550px] px-20">
              <FooterPart page={31} />
            </div>
          </div>

          <div className="w-full p-12 pt-24">
            <HeaderPart />
            <div className="px-20">
              <p className='pt-6 text-2xl font-semibold' style={{ color: '#00789D' }}>4. Min Volume</p>
              <p className='pt-3 text-2xl' style={{ lineHeight: '34px' }}>Khối lượng nhỏ nhất được sử dụng trong một lệnh. Chỉ số này phản ánh mức tối thiểu
                mà trader chấp nhận vào lệnh; khoảng cách quá xa so với Max Volume có thể cho thấy
                sự thiếu đồng nhất trong quản lý vốn.</p>
              <ul className="list-disc pl-6 space-y-2 mb-6  text-2xl " style={{ lineHeight: '34px' }}>
                <li>
                  <b>Ghi chú:</b>  Kích thước lệnh nhỏ nhất trong kỳ (lots).
                </li>
                <li>
                  <b>Value (ví dụ):</b> {Number(listData?.risk_management.min_volume).toFixed(2)} lots
                </li>
                <li>
                  <b>Chiều hướng:</b> Trung tính - Neutral - không đánh giá theo hướng cao/thấp. (quá
                  nhỏ → phí cao, quá lớn → risk cao)
                </li>
                <li>
                  <b className="block pb-2">Ngưỡng:</b>
                  <ul className="pl-6 space-y-3 list-[circle]">
                    <li>
                      <span className="text-cts-green-600 text-lg">✅</span>
                      <span className="font-bold"> Good</span>: ≥ 0.1 lots và phù hợp kế hoạch vốn
                    </li>
                    <li>
                      <span className="text-cts-yellow-600 text-lg">⚠</span>
                      <span className="font-bold"> Warning</span>: &lt; 0.1 lots hoặc lệch khỏi chuẩn risk
                    </li>
                    <li>
                      <span className="text-cts-red-600 text-lg">❌</span>
                      <span className="font-bold"> Danger</span>: hông nhất quán, min volume chênh quá xa max volume (&gt;10×)
                    </li>
                  </ul>
                </li>
              </ul>
              <p className='pt-3 text-2xl font-bold'>Insight gợi ý</p>
              <div className="p-4">
                <ul className="list-disc pl-6  mb-6  text-2xl" style={{ lineHeight: '34px' }}>
                  {Number(listData?.risk_management.min_volume) >= 0.1 && <li>
                    <span className="font-bold">
                      ✅ Good  (≥ 0.1 lots và phù hợp kế hoạch vốn):
                    </span>{" "}
                    <span>Min lot hợp lý.</span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Giữ nhất quán min lot với quản trị vốn.</li>
                      <li>Sử dụng min lot khi thử nghiệm setup mới.</li>
                      <li>Tiếp tục tối ưu phí/lot.</li>
                    </ol>
                  </li>}
                  {Number(listData?.risk_management.min_volume) <= 0.1 && <li>
                    <span className="font-bold">
                      ⚠ Warning (&lt; 0.1 lots hoặc lệch khỏi chuẩn risk):
                    </span>{" "}
                    <span>
                      Min lot quá nhỏ hoặc bất thường.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Tránh chia nhỏ lệnh quá mức gây phí cao.</li>
                      <li>Cân đối min lot ≥ 0.1 cho tài khoản tiêu chuẩn.</li>
                      <li>Chuẩn hóa min lot trong kế hoạch rủi ro</li>
                    </ol>
                  </li>}
                  <li>
                    <span className="font-bold">
                      ❌ Danger (Không nhất quán, min volume chênh quá xa max volume (&gt; 10×):
                    </span>{" "}
                    <span>
                      Min lot cực thấp, không nhất quán với max lot.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Ngừng việc mở lệnh micro không cần thiết.</li>
                      <li>Reset lại size chuẩn theo vốn.</li>
                      <li>Giữ nhất quán để tính toán rủi ro chính xác.</li>
                    </ol>
                  </li>
                </ul>
              </div>
              <div className="pt-[340px]">
                <FooterPart page={32} />
              </div>
            </div>
          </div>

          <div className="w-full p-12 pt-12">
            <HeaderPart />
            <div className="px-20 mt-12">
              <div>
                <div className="flex justify-center mt-10 mb-4">
                  <img
                    src="/downPdf/ftmo5.png"
                    alt="Group 4"
                    className="w-40 h-40"
                  />
                </div>
                <h1 className="text-4xl font-bold text-center mb-16">Behavioral Group</h1>
                <p className="font-semibold text-cts-cyan-700 mb-2 mt-4 text-2xl">
                  Nhóm 5: Behavioral – Hành vi và tâm lý giao dịch
                </p>
                <p className=" mb-4 text-2xl" style={{ lineHeight: '34px' }}>
                  Nhóm Behavioral phản ánh các thói quen và mẫu hành vi của trader trong quá trình giao
                  dịch, đặc biệt là những hành vi tiêu cực có thể phá hỏng hiệu quả của chiến lược. Đây là
                  nhóm chỉ số quan trọng để phát hiện các tình huống như giao dịch bốc đồng, trả thù thị
                  trường (revenge trade), tần suất quá cao bất thường, hay rơi vào chuỗi thua kéo dài. Việc
                  kiểm soát nhóm Behavioral giúp trader nâng cao tính kỷ luật, giữ tâm lý vững vàng và
                  tránh được các sai lầm thường gặp.
                </p>

                <p className="font-semibold text-cts-cyan-700 mb-2 text-2xl">Ý nghĩa đối với trader</p>
                <ul className="list-disc pl-6 space-y-3 mb-4 text-2xl ">
                  <li>Phát hiện sớm các hành vi rủi ro cao như overtrading hay revenge trading.</li>
                  <li>Giúp trader tự nhận diện và điều chỉnh thói quen giao dịch thiếu kỷ luật.</li>
                  <li>
                    Cảnh báo những giai đoạn tâm lý bất ổn dễ dẫn đến thua lỗ liên tục.
                  </li>
                  <li>Tạo nền tảng để phát triển phong cách giao dịch ổn định, bền vững hơn.</li>
                </ul>

                <p className="font-semibold text-cts-cyan-700 mb-2 text-2xl" >Danh mục chỉ số chính</p>
                <ol className="list-decimal pl-6 space-y-3 text-2xl mb-6" style={{ lineHeight: '34px' }}>
                  <li>
                    <span className="font-bold">Rapid Fire Trades</span> – Số lượng lệnh được mở/đóng liên tục trong thời gian ngắn.
                  </li>
                  <li>
                    <span className="font-bold">Revenge Trades</span> – Các lệnh mở ngay sau thua lỗ với mục đích “gỡ lại”.
                  </li>
                  <li>
                    <span className="font-bold">High Frequency Trading </span>–Giao dịch với tần suất cực cao trong khoảng thời gian ngắn.
                  </li>
                  <li>
                    <span className="font-bold">Revenge Trading Detected</span> – Cảnh báo khi phát hiện hành vi trả thù thị trường lặp lại.

                  </li>
                  <li>
                    <span className="font-bold">Long Losing Streaks</span> – Chuỗi thua kéo dài bất thường.

                  </li>
                </ol>
                <p className="text-2xl " style={{ lineHeight: '34px' }}>
                  Nhóm Behavioral giúp trader hiểu rõ hơn về mặt tâm lý và hành vi trong giao dịch, yếu tố vốn thường gây ra thua lỗ nặng nề hơn cả bản thân chiến lược. Khi kết hợp với nhóm Risk, trader có thể xây dựng một hệ thống không chỉ mạnh về vốn và chiến lược, mà cònvững chắc về kỷ luật và tâm lý.
                </p>
              </div>
            </div>
            <div className="mt-48 px-20">
              <FooterPart page={33} />
            </div>
          </div>

          <div className="w-full p-12 pt-10">
            <HeaderPart />
            <div className="px-20">
              <p className='pt-10 text-2xl font-semibold' style={{ color: '#00789D' }}>1. Rapid Fire Trades</p>
              <p className='pt-3 text-2xl' style={{ lineHeight: '34px' }}>Số lượng lệnh được mở/đóng liên tục trong thời gian ngắn, thường mang tính bốc đồng.Đây là dấu hiệu cảnh báo overtrading và mất kiểm soát cảm xúc.</p>
              <ul className="list-disc pl-6 space-y-2 mb-6  text-2xl " style={{ lineHeight: '34px' }}>
                <li>
                  <b>Ghi chú:</b>  Chuỗi lệnh mở liên tiếp trong thời gian ngắn sau thua lỗ.
                </li>
                <li>
                  <b>Value (ví dụ):</b> {listData?.behavioral_analysis.rapid_fire_trades} lệnh liên tục trong 30 phút
                </li>
                <li>
                  <b>Chiều hướng:</b> Giá trị càng thấp càng tốt - Lower better
                </li>
                <li>
                  <b className="block pb-2">Ngưỡng:</b>
                  <ul className="pl-6 space-y-3 list-[circle]">
                    <li>
                      <span className="text-cts-green-600 text-lg">✅</span>
                      <span className="font-bold"> Good</span>: 0
                    </li>
                    <li>
                      <span className="text-cts-yellow-600 text-lg">⚠</span>
                      <span className="font-bold"> Warning</span>:  1 – 5risk
                    </li>
                    <li>
                      <span className="text-cts-red-600 text-lg">❌</span>
                      <span className="font-bold"> Danger</span>: &gt; 5
                    </li>
                  </ul>
                </li>
              </ul>
              <p className='pt-3 text-2xl font-bold'>Insight gợi ý</p>
              <div className="p-4">
                <ul className="list-disc pl-6  mb-6  text-2xl" style={{ lineHeight: '34px' }}>
                  {Number(listData?.behavioral_analysis.rapid_fire_trades) === 0 && <li>
                    <span className="font-bold">
                      ✅ Good  (0):
                    </span>{" "}
                    <span> Không có hành vi vào lệnh bốc đồng.</span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Duy trì kỷ luật vào lệnh theo kế hoạch.</li>
                      <li>Tiếp tục kiểm soát tâm lý sau lệnh thua.</li>
                      <li>Giữ quy định tối thiểu 15 phút giữa các lệnh.</li>
                    </ol>
                  </li>}
                  {Number(listData?.behavioral_analysis.rapid_fire_trades) >= 1 && Number(listData?.behavioral_analysis.rapid_fire_trades) <= 5 && <li>
                    <span className="font-bold">
                      ⚠ Warning (1 – 5)
                    </span>{" "}
                    <span>
                      Có vài lệnh nhanh sau thua.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Đặt quy định “cooldown” sau lệnh lỗ.</li>
                      <li>Giới hạn max 2 lệnh/phiên.</li>
                      <li>Ghi lại nhật ký cảm xúc khi giao dịch.</li>
                    </ol>
                  </li>}
                  {Number(listData?.behavioral_analysis.rapid_fire_trades) >= 6 && <li>
                    <span className="font-bold">
                      ❌ Danger (&gt; 5):
                    </span>{" "}
                    <span>
                      Chuỗi lệnh liên tục vượt kiểm soát.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li> Ngưng giao dịch ngay.</li>
                      <li>Đặt cơ chế khoá tài khoản sau X lệnh.</li>
                      <li>Tìm huấn luyện tâm lý để kiểm soát bốc đồng</li>
                    </ol>
                  </li>}
                </ul>
              </div>
              <div className="pt-[600px]">
                <FooterPart page={34} />
              </div>
            </div>
          </div>
          <div className="w-full p-12">
            <HeaderPart />
            <div className="px-20">
              <p className='pt-10 text-2xl font-semibold' style={{ color: '#00789D' }}>2. Revenge Trades</p>
              <p className='pt-3 text-2xl' style={{ lineHeight: '34px' }}>Những lệnh được thực hiện ngay sau khi thua lỗ với mục đích “gỡ lại”. Đây là hành vi nguy hiểm vì thường dẫn đến tăng rủi ro không hợp lý.</p>
              <ul className="list-disc pl-6 space-y-2 mb-6  text-2xl " style={{ lineHeight: '34px' }}>
                <li>
                  <b>Ghi chú:</b>  Lệnh mở ngay sau thua với khối lượng lớn hơn.
                </li>
                <li>
                  <b>Value (ví dụ):</b> {listData?.behavioral_analysis.revenge_trades} lần/tuần
                </li>
                <li>
                  <b>Chiều hướng:</b> Giá trị càng thấp càng tốt - Lower better
                </li>
                <li>
                  <b className="block pb-2">Ngưỡng:</b>
                  <ul className="pl-6 space-y-3 list-[circle]">
                    <li>
                      <span className="text-cts-green-600 text-lg">✅</span>
                      <span className="font-bold"> Good</span>: 0
                    </li>
                    <li>
                      <span className="text-cts-yellow-600 text-lg">⚠</span>
                      <span className="font-bold"> Warning</span>: 1
                    </li>
                    <li>
                      <span className="text-cts-red-600 text-lg">❌</span>
                      <span className="font-bold"> Danger</span>: ≥ 2
                    </li>
                  </ul>
                </li>
              </ul>
              <p className='pt-3 text-2xl font-bold'>Insight gợi ý</p>
              <div className="p-4">
                <ul className="list-disc pl-6  mb-6  text-2xl" style={{ lineHeight: '34px' }}>
                  {Number(listData?.behavioral_analysis.revenge_trades) === 0 && <li>
                    <span className="font-bold">
                      ✅ Good  (0):
                    </span>{" "}
                    <span> Không có giao dịch trả thù.</span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Duy trì kỷ luật quản trị vốn.</li>
                      <li>Tiếp tục viết nhật ký giao dịch để kiểm soát tâm lý.</li>
                      <li>Giữ nguyên khối lượng giao dịch nhất quán.</li>
                    </ol>
                  </li>}
                  {Number(listData?.behavioral_analysis.revenge_trades) === 1 && <li>
                    <span className="font-bold">
                      ⚠ Warning (1)
                    </span>{" "}
                    <span>
                      Xuất hiện giao dịch trả thù.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Đặt nguyên tắc cứng (hard rule) không tăng lot sau lỗ.</li>
                      <li>Ghi chú nguyên nhân tâm lý.</li>
                      <li>Tạm dừng giao dịch khi bực tức</li>
                    </ol>
                  </li>}
                  {Number(listData?.behavioral_analysis.revenge_trades) >= 2 && <li>
                    <span className="font-bold">
                      ❌ Danger (≥ 2):
                    </span>{" "}
                    <span>
                      Giao dịch trả thù nhiều lần.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li> Dừng trading ngay.</li>
                      <li>Giới hạn max lot cố định.</li>
                      <li>Thực hiện kiểm soát tâm lý bắt buộc.</li>
                    </ol>
                  </li>}
                </ul>
              </div>
              <div className="pt-[620px]">
                <FooterPart page={35} />
              </div>
            </div>
          </div>
          <div className="w-full p-12 pt-14">
            <HeaderPart />
            <div className="px-20">
              <p className='pt-10 text-2xl font-semibold' style={{ color: '#00789D' }}>3. High Frequency Trading</p>
              <p className='pt-3 text-2xl' style={{ lineHeight: '34px' }}>Giao dịch với tần suất cực cao trong khoảng thời gian ngắn, vượt quá mức bình thường của chiến lược. Nếu không nằm trong kế hoạch, đây có thể là dấu hiệu mất kỷ luật.</p>
              <ul className="list-disc pl-6 space-y-2 mb-6  text-2xl " style={{ lineHeight: '34px' }}>
                <li>
                  <b>Ghi chú:</b> Số lệnh quá nhiều trong ngày (không theo chiến lược).
                </li>
                <li>
                  <b>Value (ví dụ):</b> 120 lệnh/ngày
                </li>
                <li>
                  <b>Chiều hướng:</b> Giá trị càng thấp càng tốt - Lower better
                </li>
                <li>
                  <b className="block pb-2">Ngưỡng:</b>
                  <ul className="pl-6 space-y-3 list-[circle]">
                    <li>
                      <span className="text-cts-green-600 text-lg">✅</span>
                      <span className="font-bold"> Good</span>: ≤ 50 lệnh/ngày (tùy plan)
                    </li>
                    <li>
                      <span className="text-cts-yellow-600 text-lg">⚠</span>
                      <span className="font-bold"> Warning</span>: 51 – 100
                    </li>
                    <li>
                      <span className="text-cts-red-600 text-lg">❌</span>
                      <span className="font-bold"> Danger</span>: &gt; 100
                    </li>
                  </ul>
                </li>
              </ul>
              <p className='pt-3 text-2xl font-bold'>Insight gợi ý</p>
              <div className="p-4">
                <ul className="list-disc pl-6  mb-6  text-2xl" style={{ lineHeight: '34px' }}>
                  <li>
                    <span className="font-bold">
                      ✅ Good  (≤ 50 lệnh/ngày - tùy kế hoạch):
                    </span>{" "}
                    <span> Tần suất giao dịch hợp lý.</span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Giữ khối lượng lệnh trong plan.</li>
                      <li>Duy trì setup ít nhưng chất lượng.</li>
                      <li>Tập trung vào phiên có thanh khoản.</li>
                    </ol>
                  </li>
                  <li>
                    <span className="font-bold">
                      ⚠ Warning (51 – 100)
                    </span>{" "}
                    <span>
                      Số lệnh tăng cao.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Giới hạn max lệnh/ngày.</li>
                      <li>Lọc bỏ setup không đủ tiêu chuẩn.</li>
                      <li>Theo dõi phí/lot để tránh ăn mòn lãi.</li>
                    </ol>
                  </li>
                  <li>
                    <span className="font-bold">
                      ❌ Danger (&gt; 100):
                    </span>{" "}
                    <span>
                      Over-trading nghiêm trọng.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li> Ngưng trading ngay.</li>
                      <li>Reset lại kế hoạch giao dịch theo tần suất.</li>
                      <li>Sử dụng cài đặt quy định giới hạn (max trade/day).</li>
                    </ol>
                  </li>
                </ul>
              </div>
              <div className="mt-80">
                <FooterPart page={36} />
              </div>
            </div>
          </div>
          <div className="w-full p-12">
            <HeaderPart />
            <div className="px-20">
              <p className='pt-10 text-2xl font-semibold' style={{ color: '#00789D' }}>4. Revenge Trading Detected</p>
              <p className='pt-3 text-2xl' style={{ lineHeight: '34px' }}>Chỉ số cảnh báo khi hệ thống phát hiện mẫu hành vi lặp lại của revenge trading. Đây là tín hiệu cho thấy trader cần dừng giao dịch và đánh giá lại tâm lý.</p>
              <ul className="list-disc pl-6 space-y-2 mb-6  text-2xl " style={{ lineHeight: '34px' }}>
                <li>
                  <b>Ghi chú:</b>  Hành vi trả thù sau chuỗi lỗ (pattern AI detect).
                </li>
                <li>
                  <b>Value (ví dụ):</b> 2 lần trong tháng
                </li>
                <li>
                  <b>Chiều hướng:</b> Giá trị càng thấp càng tốt - Lower better
                </li>
                <li>
                  <b className="block pb-2">Ngưỡng:</b>
                  <ul className="pl-6 space-y-3 list-[circle]">
                    <li>
                      <span className="text-cts-green-600 text-lg">✅</span>
                      <span className="font-bold"> Good</span>: 0
                    </li>
                    <li>
                      <span className="text-cts-yellow-600 text-lg">⚠</span>
                      <span className="font-bold"> Warning</span>: 1
                    </li>
                    <li>
                      <span className="text-cts-red-600 text-lg">❌</span>
                      <span className="font-bold"> Danger</span>: ≥ 2
                    </li>
                  </ul>
                </li>
              </ul>
              <p className='pt-3 text-2xl font-bold'>Insight gợi ý</p>
              <div className="p-4">
                <ul className="list-disc pl-6  mb-6  text-2xl" style={{ lineHeight: '34px' }}>
                  <li>
                    <span className="font-bold">
                      ✅ Good   (0):
                    </span>{" "}
                    <span> Tần suất giao dịch hợp lý.Không phát hiện giao dịch trả thù.</span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Tiếp tục tuân thủ quản lý rủi ro.</li>
                      <li>Giữ việc viết nhật ký chi tiết.</li>
                      <li>Duy trì tâm lý bình ổn.</li>
                    </ol>
                  </li>
                  <li>
                    <span className="font-bold">
                      ⚠ Warning (1)
                    </span>{" "}
                    <span>
                      Có dấu hiệu trả thù thị trường.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Tạm dừng giao dịch 1–2 ngày.</li>
                      <li>Rà soát chuỗi lệnh lỗ để rút kinh nghiệm</li>
                      <li>Áp dụng giới hạn max lot cố định.</li>
                    </ol>
                  </li>
                  <li>
                    <span className="font-bold">
                      ❌ Danger (≥ 2):
                    </span>{" "}
                    <span>
                      Trả thù thị trường lặp lại nhiều lần.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li> Ngưng toàn bộ hoạt động giao dịch.</li>
                      <li>Tìm coaching tâm lý trading.</li>
                      <li>Chỉ quay lại khi kỷ luật được phục hồi.</li>
                    </ol>
                  </li>
                </ul>
              </div>
              <div className="mt-80">
                <FooterPart page={37} />
              </div>
            </div>
          </div>
          <div className="w-full p-12">
            <HeaderPart />
            <div className="px-20">
              <p className='pt-10 text-2xl font-semibold' style={{ color: '#00789D' }}>5. Long Losing Streaks</p>
              <p className='pt-3 text-2xl' style={{ lineHeight: '34px' }}>Chuỗi thua kéo dài bất thường. Đây là tín hiệu tâm lý nguy hiểm vì dễ dẫn đến tuyệt vọng, tăng gấp khối lượng, hoặc bỏ kỷ luật.</p>
              <ul className="list-disc pl-6 space-y-2 mb-6  text-2xl " style={{ lineHeight: '34px' }}>
                <li>
                  <b>Ghi chú:</b> Chuỗi thua kéo dài, gây tâm lý tiêu cực.
                </li>
                <li>
                  <b>Value (ví dụ):</b> 8 lệnh thua liên tiếp
                </li>
                <li>
                  <b>Chiều hướng:</b>  Giá trị càng thấp càng tốt - Lower better
                </li>
                <li>
                  <b className="block pb-2">Ngưỡng:</b>
                  <ul className="pl-6 space-y-3 list-[circle]">
                    <li>
                      <span className="text-cts-green-600 text-lg">✅</span>
                      <span className="font-bold"> Good</span>: ≤ 3
                    </li>
                    <li>
                      <span className="text-cts-yellow-600 text-lg">⚠</span>
                      <span className="font-bold"> Warning</span>: 4 – 5
                    </li>
                    <li>
                      <span className="text-cts-red-600 text-lg">❌</span>
                      <span className="font-bold"> Danger</span>: ≥ 6
                    </li>
                  </ul>
                </li>
              </ul>
              <p className='pt-3 text-2xl font-bold'>Insight gợi ý</p>
              <div className="p-4">
                <ul className="list-disc pl-6  mb-6  text-2xl" style={{ lineHeight: '34px' }}>
                  <li>
                    <span className="font-bold">
                      ✅ Good (≤ 3):
                    </span>{" "}
                    <span> Chuỗi thua ngắn, kiểm soát tốt.</span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Giữ kỷ luật SL/TP</li>
                      <li>Tiếp tục quản trị vốn ≤ 1%</li>
                      <li>Viết nhật ký để phân tích nguyên nhân lỗ.</li>
                    </ol>
                  </li>
                  <li>
                    <span className="font-bold">
                      ⚠ Warning (4 – 5)
                    </span>{" "}
                    <span>
                      Chuỗi thua bắt đầu kéo dài.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Giảm khối lượng xuống 50%.</li>
                      <li>Tạm dừng sau 3 lệnh thua liên tiếp.</li>
                      <li>Đánh giá setup và thị trường hiện tại.</li>
                    </ol>
                  </li>
                  <li>
                    <span className="font-bold">
                      ❌ Danger (≥ 6):
                    </span>{" "}
                    <span>
                      Chuỗi thua quá dài.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li> Ngưng trading ngay</li>
                      <li>Đánh giá lại toàn bộ hệ thống.</li>
                      <li>Chỉ quay lại khi có bằng chứng setup ổn định (demo/backtest).</li>
                    </ol>
                  </li>
                </ul>
              </div>
              <div className="mt-80">
                <FooterPart page={38} />
              </div>
            </div>
          </div>
          <div className="w-full p-10">
            <HeaderPart />
            <div className="px-20">
              <div>
                <div className="flex justify-center mt-10 mb-4">
                  <img
                    src="/downPdf/ftmo6.png"
                    alt="Group 4"
                    className="w-40 h-40"
                  />
                </div>
                <h1 className="text-4xl font-bold text-center mb-10">Risk Management & DisciplineGroup</h1>
                <p className="font-semibold text-cts-cyan-700 mb-2 mt-4 text-2xl">
                  Nhóm 6: Risk – Quản trị rủi ro và kỷ luật
                </p>
                <p className=" mb-4 text-2xl" style={{ lineHeight: '34px' }}>
                  Nhóm Risk phản ánh khả năng quản trị rủi ro và mức độ kỷ luật của trader trong quá
                  trình giao dịch. Đây là nhóm chỉ số đóng vai trò như hệ thống cảnh báo sớm, giúp trader
                  không vượt quá ngưỡng chịu đựng vốn và duy trì sự an toàn dài hạn. Nếu như các nhóm
                  Financial, Performance, Trades và Volume cho thấy kết quả tài chính và cách vận hành
                  chiến lược, nhóm Behavioral cho thấy mặt tâm lý, thì nhóm Risk chính là “hàng rào bảo
                  vệ cuối cùng” để ngăn ngừa rủi ro vượt kiểm soát.
                </p>

                <p className="font-semibold text-cts-cyan-700 mb-2 text-2xl">Ý nghĩa đối với trader</p>
                <ul className="list-disc pl-6 space-y-3 mb-4 text-2xl ">
                  <li>Theo dõi mức sụt giảm vốn cực đại để kiểm soát khả năng chịu đựng drawdown.</li>
                  <li>Quản lý việc sử dụng đòn bẩy và margin để tránh margin call</li>
                  <li>
                    Đảm bảo tính kỷ luật trong việc sử dụng stop-loss nhằm bảo vệ vốn.
                  </li>
                  <li>Đánh giá sự tuân thủ hệ thống giao dịch thông qua điểm kỷ luật tổng hợp.</li>
                </ul>

                <p className="font-semibold text-cts-cyan-700 mb-2 text-2xl" >Danh mục chỉ số chính</p>
                <ol className="list-decimal pl-6 space-y-3 text-2xl mb-6">
                  <li>
                    <span className="font-bold">Max Drawdown</span> – Số lượng lệnh được mở/đóng liên tục trong thời gian ngắn.
                  </li>
                  <li>
                    <span className="font-bold">Revenge Trades</span> – Mức sụt giảm vốn lớn nhất so với đỉnh trong giai đoạn phân tích.
                  </li>
                  <li>
                    <span className="font-bold">Leverage Ratio / Margin Usage </span> – Tỷ lệ đòn bẩy hoặc phần trăm margin sử dụng so với vốn.
                  </li>
                  <li>
                    <span className="font-bold">Stop-loss Compliance</span> – Tỷ lệ lệnh có stop-loss hợp lệ (server-side).
                  </li>
                  <li>
                    <span className="font-bold">Discipline Score</span> – CĐiểm tổng hợp kỷ luật dựa trên checklist, nhật ký và hành vi giao dịch.
                  </li>
                </ol>
                <p className="text-2xl " style={{ lineHeight: '30px' }}>
                  Nhóm Risk cho trader cái nhìn rõ ràng về mức độ an toàn và tính bền vững của hệ thống
                  giao dịch. Khi kết hợp với 5 nhóm trước, trader không chỉ thấy hiệu quả tài chính, chất
                  lượng chiến lược, hành vi và quy mô vốn, mà còn nắm trong tay công cụ quan trọng để
                  bảo vệ tài khoản và duy trì sự ổn định lâu dài.
                </p>
              </div>
            </div>
            <div className="mt-44 px-20">
              <FooterPart page={39} />
            </div>
          </div>
          <div className="w-full p-12 pt-20">
            <HeaderPart />
            <div className="px-20">
              <p className='pt-10 text-2xl font-semibold' style={{ color: '#00789D' }}>1. Max Drawdown</p>
              <p className='pt-3 text-2xl' style={{ lineHeight: '34px' }}>Mức sụt giảm vốn lớn nhất so với đỉnh trong giai đoạn phân tích. Đây là thước đo quan trọng để trader biết vốn có thể chịu được mức lỗ sâu đến đâu.</p>
              <ul className="list-disc pl-6 space-y-2 mb-6  text-2xl " style={{ lineHeight: '34px' }}>
                <li>
                  <b>Ghi chú:</b>  Mức sụt giảm vốn lớn nhất so với đỉnh.
                </li>
                <li>
                  <b>Value (ví dụ):</b> {listData?.risk_management.max_drawdown_percent}%
                </li>
                <li>
                  <b>Chiều hướng:</b> Giá trị càng thấp càng tốt - Lower better
                </li>
                <li>
                  <b className="block pb-2">Ngưỡng:</b>
                  <ul className="pl-6 space-y-3 list-[circle]">
                    <li>
                      <span className="text-cts-green-600 text-lg">✅</span>
                      <span className="font-bold"> Good</span>: ≤ 10%
                    </li>
                    <li>
                      <span className="text-cts-yellow-600 text-lg">⚠</span>
                      <span className="font-bold"> Warning</span>: 10–20%
                    </li>
                    <li>
                      <span className="text-cts-red-600 text-lg">❌</span>
                      <span className="font-bold"> Danger</span>: &gt; 20%
                    </li>
                  </ul>
                </li>
              </ul>
              <p className='pt-3 text-2xl font-bold'>Insight gợi ý</p>
              <div className="p-4">
                <ul className="list-disc pl-6  mb-6  text-2xl" style={{ lineHeight: '34px' }}>
                  {Number(listData?.risk_management.max_drawdown_percent) <= 10 && <li>
                    <span className="font-bold">
                      ✅ Good (≤ 10%):
                    </span>{" "}
                    <span>  Drawdown nhỏ, vốn an toàn.</span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Giữ risk/lệnh ≤ 1%.</li>
                      <li>Duy trì giới hạn lỗ/ngày.</li>
                      <li>Ghi nhận chuỗi drawdown ngắn để học kinh nghiệm.</li>
                    </ol>
                  </li>}
                  {Number(listData?.risk_management.max_drawdown_percent) > 10 && Number(listData?.risk_management.max_drawdown_percent) < 20 && <li>
                    <span className="font-bold">
                      ⚠ Warning (10–20%)
                    </span>{" "}
                    <span>
                      Drawdown bắt đầu cao.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Giảm khối lượng xuống 50–70%.</li>
                      <li>Tạm dừng khi lỗ ≥ 3R/ngày.</li>
                      <li>Review chiến lược gây drawdown.</li>
                    </ol>
                  </li>}
                  {Number(listData?.risk_management.max_drawdown_percent) >= 20 && <li>
                    <span className="font-bold">
                      ❌ Danger (&gt; 20%):
                    </span>{" "}
                    <span>
                      Drawdown quá sâu.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Ngưng trading ngay</li>
                      <li>Đánh giá lại toàn bộ hệ thống.</li>
                      <li>Quay lại demo/backtest trước khi giao dịch thật.</li>
                    </ol>
                  </li>}
                </ul>
              </div>
              <div className="pt-[620px]">
                <FooterPart page={40} />
              </div>
            </div>
          </div>
          <div className="w-full p-12 pt-14">
            <HeaderPart />
            <div className="px-20">
              <p className='pt-10 text-2xl font-semibold' style={{ color: '#00789D' }}>2. Leverage Ratio / Margin Usage</p>
              <p className='pt-3 text-2xl' style={{ lineHeight: '34px' }}>Tỷ lệ đòn bẩy hoặc phần trăm margin sử dụng trên vốn. Đây là chỉ số đánh giá mức độ rủi ro tài chính mỗi khi vào lệnh; sử dụng quá mức có thể dẫn đến margin call.</p>
              <ul className="list-disc pl-6 space-y-2 mb-6  text-2xl " style={{ lineHeight: '34px' }}>
                <li>
                  <b>Ghi chú:</b> Mức sử dụng đòn bẩy hoặc margin so với vốn.
                </li>
                <li>
                  <b>Value (ví dụ):</b> 1:35 (Margin Used = 30%)
                </li>
                <li>
                  <b>Chiều hướng:</b> Giá trị càng thấp càng tốt - Lower better
                </li>
                <li>
                  <b className="block pb-2">Ngưỡng:</b>
                  <ul className="pl-6 space-y-3 list-[circle]">
                    <li>
                      <span className="text-cts-green-600 text-lg">✅</span>
                      <span className="font-bold"> Good</span>: Leverage ≤ 1:20 hoặc Margin ≤ 20%
                    </li>
                    <li>
                      <span className="text-cts-yellow-600 text-lg">⚠</span>
                      <span className="font-bold"> Warning</span>: 1:20 – 1:50 hoặc 20–50% margin
                    </li>
                    <li>
                      <span className="text-cts-red-600 text-lg">❌</span>
                      <span className="font-bold"> Danger</span>: &gt; 1:50 hoặc Margin &gt; 50%

                    </li>
                  </ul>
                </li>
              </ul>
              <p className='pt-3 text-2xl font-bold'>Insight gợi ý</p>
              <div className="p-4">
                <ul className="list-disc pl-6  mb-6  text-2xl" style={{ lineHeight: '34px' }}>
                  <li>
                    <span className="font-bold">
                      ✅ Good (Leverage ≤ 1:20 hoặc Margin ≤ 20%):
                    </span>{" "}
                    <span> Đòn bẩy ở mức an toàn.</span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Duy trì risk/lệnh ≤ 1%.</li>
                      <li>Giữ margin free ≥ 80%.</li>
                      <li> Chỉ tăng lot khi vốn tăng.</li>
                    </ol>
                  </li>
                  <li>
                    <span className="font-bold">
                      ⚠ Warning (1:20 – 1:50 hoặc 20–50% margin)
                    </span>{" "}
                    <span>
                      Đòn bẩy trung bình cao.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Giảm số lệnh mở cùng lúc.</li>
                      <li>Tăng vốn hoặc giảm lot size.</li>
                      <li>Tránh trade khi tin tức biến động mạnh.</li>
                    </ol>
                  </li>
                  <li>
                    <span className="font-bold">
                      ❌ Danger (&gt; 1:50 hoặc Margin &gt; 50%):
                    </span>{" "}
                    <span>
                      Đòn bẩy cực cao.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Đóng ngay các lệnh dư thừa.</li>
                      <li>Reset kế hoạch quản trị vốn.</li>
                      <li>Giữ leverage ≤ 1:20 để tránh margin call.</li>
                    </ol>
                  </li>
                </ul>
              </div>
              <div className="mt-80">
                <FooterPart page={41} />
              </div>
            </div>
          </div>
          <div className="w-full p-12">
            <HeaderPart />
            <div className="px-20">
              <p className='pt-10 text-2xl font-semibold' style={{ color: '#00789D' }}>3. Stop-loss Compliance</p>
              <p className='pt-3 text-2xl' style={{ lineHeight: '34px' }}>Tỷ lệ lệnh có đặt stop-loss hợp lệ (server-side). Đây là chỉ số then chốt phản ánh mức độ tuân thủ kỷ luật cắt lỗ để bảo vệ vốn.</p>
              <ul className="list-disc pl-6 space-y-2 mb-6  text-2xl " style={{ lineHeight: '34px' }}>
                <li>
                  <b>Ghi chú:</b>Tỷ lệ lệnh có SL hợp lệ (server-side).
                </li>
                <li>
                  <b>Value (ví dụ):</b>85% lệnh có SL
                </li>
                <li>
                  <b>Chiều hướng:</b> Giá trị càng cao càng tốt - Higher better
                </li>
                <li>
                  <b className="block pb-2">Ngưỡng:</b>
                  <ul className="pl-6 space-y-3 list-[circle]">
                    <li>
                      <span className="text-cts-green-600 text-lg">✅</span>
                      <span className="font-bold"> Good</span>: ≥ 95%
                    </li>
                    <li>
                      <span className="text-cts-yellow-600 text-lg">⚠</span>
                      <span className="font-bold"> Warning</span>:  80–95%
                    </li>
                    <li>
                      <span className="text-cts-red-600 text-lg">❌</span>
                      <span className="font-bold"> Danger</span>: &lt; 80%

                    </li>
                  </ul>
                </li>
              </ul>
              <p className='pt-3 text-2xl font-bold'>Insight gợi ý</p>
              <div className="p-4">
                <ul className="list-disc pl-6  mb-6  text-2xl" style={{ lineHeight: '34px' }}>
                  <li>
                    <span className="font-bold">
                      ✅ Good (≥ 95%):
                    </span>{" "}
                    <span>SL đặt đầy đủ.</span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Tiếp tục tuân thủ OCO (SL/TP cùng lúc)</li>
                      <li>Giữ RR ≥ 1.5 khi đặt SL/TP.</li>
                      <li> Nhật ký cách SL bảo vệ vốn</li>
                    </ol>
                  </li>
                  <li>
                    <span className="font-bold">
                      ⚠ Warning (80–95%)
                    </span>{" "}
                    <span>
                      Một số lệnh không có SL.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Bắt buộc check-list SL trước khi vào lệnh.</li>
                      <li>Tự động hóa SL qua EA/Script.</li>
                      <li>Review lệnh thiếu SL và lý do.</li>
                    </ol>
                  </li>
                  <li>
                    <span className="font-bold">
                      ❌ Danger (&lt; 80%):
                    </span>{" "}
                    <span>
                      Phần lớn lệnh không có SL.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Ngưng trading ngay.</li>
                      <li>Bật rule bắt buộc SL server-side.</li>
                      <li>Reset toàn bộ quy trình vào lệnh.</li>
                    </ol>
                  </li>
                </ul>
              </div>
              <div className="mt-80">
                <FooterPart page={42} />
              </div>
            </div>
          </div>
          <div className="w-full p-12">
            <HeaderPart />
            <div className="px-20">
              <p className='pt-10 text-2xl font-semibold' style={{ color: '#00789D' }}>4. Discipline Score</p>
              <p className='pt-3 text-2xl' style={{ lineHeight: '34px' }}>Điểm tổng hợp kỷ luật, được xây dựng dựa trên checklist, journaling và hành vi vào/ra lệnh. Đây là chỉ số mang tính tổng quát, đánh giá trader có tuân thủ hệ thống của chính mình hay không.</p>
              <ul className="list-disc pl-6 space-y-2 mb-6  text-2xl " style={{ lineHeight: '34px' }}>
                <li>
                  <b>Ghi chú:</b> Điểm tổng hợp kỷ luật (dựa trên checklist, journaling, hành vi).
                </li>
                <li>
                  <b>Value (ví dụ):</b>72/100
                </li>
                <li>
                  <b>Chiều hướng:</b> Giá trị càng cao càng tốt - Higher better
                </li>
                <li>
                  <b className="block pb-2">Ngưỡng:</b>
                  <ul className="pl-6 space-y-3 list-[circle]">
                    <li>
                      <span className="text-cts-green-600 text-lg">✅</span>
                      <span className="font-bold"> Good</span>: ≥ 80
                    </li>
                    <li>
                      <span className="text-cts-yellow-600 text-lg">⚠</span>
                      <span className="font-bold"> Warning</span>: 60–79
                    </li>
                    <li>
                      <span className="text-cts-red-600 text-lg">❌</span>
                      <span className="font-bold"> Danger</span>: &lt; 60

                    </li>
                  </ul>
                </li>
              </ul>
              <p className='pt-3 text-2xl font-bold'>Insight gợi ý</p>
              <div className="p-4">
                <ul className="list-disc pl-6  mb-6  text-2xl" style={{ lineHeight: '34px' }}>
                  <li>
                    <span className="font-bold">
                      ✅ Good (≥ 80):
                    </span>{" "}
                    <span>Kỷ luật tốt.</span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Duy trì checklist sáng/tối.</li>
                      <li>Tiếp tục journaling mỗi lệnh.</li>
                      <li>Giữ 3 mục tiêu kỷ luật/ngày.</li>
                    </ol>
                  </li>
                  <li>
                    <span className="font-bold">
                      ⚠ Warning (60–79)
                    </span>{" "}
                    <span>
                      Kỷ luật giảm.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Rà soát lý do bỏ checklist.</li>
                      <li>Tham gia coaching/kỷ luật nhóm.</li>
                      <li>Tăng cường ghi chú cảm xúc khi trade.</li>
                    </ol>
                  </li>
                  <li>
                    <span className="font-bold">
                      ❌ Danger (&lt; 60):
                    </span>{" "}
                    <span>
                      Điểm kỷ luật thấp.
                    </span>
                    <ol className="list-decimal pl-6 mt-2 space-y-1" style={{ lineHeight: '34px' }}>
                      <li>Ngưng giao dịch thật.</li>
                      <li>Tham gia thử thách 13 tuần hoặc huấn luyện 1–1.</li>
                      <li>Chỉ trở lại khi Discipline Score ≥ 80.</li>
                    </ol>
                  </li>
                </ul>
              </div>
              <div className="mt-72">
                <FooterPart page={43} />
              </div>
            </div>
          </div>
          <div className="w-full p-12">
            <HeaderPart />
            <div className="px-20">
              <div className="text-center mb-8 mt-10">
                <h1 className="text-3xl font-bold text-cts-blue-900">TỔNG KẾT</h1>
              </div>
              <div className="space-y-6 text-2xl leading-[34px]">
                <p className="pt-3 text-2xl" style={{ lineHeight: '34px' }}>
                  Trong thế giới trading, kẻ sống sót không phải là người nhanh nhất, mà là người kiểm
                  soát tốt nhất. <strong>Metrix Rule Report</strong> của LUMIR không hứa hẹn một “chiếc đũa thần”,
                  nhưng mang đến một hệ thống: đo lường rõ ràng, cảnh báo kịp thời, và hành động có kỷ
                  luật.
                </p>
                <p className="pt-3 text-2xl" style={{ lineHeight: '34px' }}>
                  Toàn bộ hệ thống 6 nhóm chỉ số đã tạo nên một <strong>bức tranh toàn diện</strong> về hoạt động giao
                  dịch, từ sức khỏe tài chính, chất lượng chiến lược, hành vi thực thi, quy mô vốn, tâm lý
                  đến kỷ luật và quản trị rủi ro. Mỗi nhóm có vai trò riêng, nhưng khi kết hợp lại, chúng tạo
                  thành một khung tham chiếu đầy đủ để trader vừa có thể<strong> đo lường, vừa điều chỉnh,
                    vừa tối ưu</strong>  phong cách giao dịch của mình.
                </p>
                <ul className="list-disc pl-6 space-y-2 leading-[34px]">
                  <li><strong>Financial:</strong> Cho thấy sức khỏe tài chính cốt lõi và mức “ăn mòn” từ chi phí.</li>
                  <li><strong>Performance:</strong> Đo lường hiệu quả, độ ổn định và lợi thế thống kê của chiến lược.</li>
                  <li><strong>Trades:</strong>Phản ánh thói quen triển khai và các điểm cực trị trong thực tế giao dịch.</li>
                  <li><strong>Volume:</strong>  Kiểm soát quy mô vốn, sự nhất quán trong khối lượng và rủi ro overleverage.</li>
                  <li><strong>Behavioral:</strong> Phát hiện hành vi và tâm lý tiêu cực, từ overtrading đến revengetrading.</li>
                  <li><strong>Risk:</strong> Hệ thống cảnh báo sớm về rủi ro, kỷ luật và khả năng bảo vệ tài khoản.</li>
                </ul>

                <div className="space-y-4">
                  <h2 className="text-2xl font-bold mb-3" style={{ color: '#00789D' }}>Cách sử dụng</h2>
                  <p className="pt-3 text-2xl" style={{ lineHeight: '34px' }}>
                    Bộ khung <strong>6 nhóm chỉ số Matrix Rule Report</strong> không chỉ là báo cáo số liệu, , mà là bản đồ
                    định hướng để mỗi trader xây dựng sự nghiệp giao dịch bền vững, kỷ luật và hiệu quả.
                  </p>
                  <ul className="list-disc pl-6 space-y-2 leading-[34px]">
                    <li><strong style={{ color: '#00789D' }}>Đối với trader mới:</strong> bắt đầu từ nhóm <strong>Financial</strong> và <strong>Risk</strong> để đảm bảo an toàn vốn.</li>
                    <li><strong style={{ color: '#00789D' }}>Trader có kinh nghiệm:</strong> tập trung vào <strong>Performance</strong> và <strong>Behavioral</strong>, dùng Risk như "hàng rào cuối cùng".</li>
                    <li><strong style={{ color: '#00789D' }}>Tổ chức/quỹ giao dịch:</strong> dùng toàn bộ khung 6 nhóm như dashboard chuẩn hóa.</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="mt-80">
              <FooterPart page={44} />
            </div>
          </div>

          <div className="w-full p-12 pt-20">
            <HeaderPart />
            <div className="px-20">
              <div className="space-y-6 text-2xl  leading-[34px]">
                <p className="pt-3 text-2xl" style={{ lineHeight: '34px' }}>
                  Đây là cuốn cẩm nang để bạn biến thống kê thành <strong>lợi thế</strong> biến thua lỗ thành <strong>bài học</strong>  và
                  biến sự kiên định thành <strong> lợi nhuận bền vững.</strong> Tương lai giao dịch của bạn bắt đầu từ
                  những quy tắc kỷ luật bạn thực hiện hôm nay.
                </p>
                <p className='w-full h-0.5 mt-2 mb-8 bg-black-cts' />
                <ol className="text-3xl leading-[32px] font-medium text-cts-gray-800 space-y-3 list-decimal pl-5">
                  <li className="text-cts-blue-600">
                    Mỗi cuối ngày/tuần: cập nhật{" "}
                    <span className="text-cts-orange-500 font-bold">33 chỉ số</span>, tick trạng thái (
                    <span className="text-cts-green-600">✅</span>{" "}
                    <span className="text-cts-yellow-500">⚠️</span>{" "}
                    <span className="text-cts-red-600">❌</span>).
                  </li>

                  <li className="text-cts-blue-600">
                    Khi có hệ thống cảnh báo khuyến nghị{" "}
                    <span className="text-cts-yellow-500">⚠️</span> hoặc{" "}
                    <span className="text-cts-blue-600">❌</span>: thực thi{" "}
                    <span className="text-cts-orange-500 font-bold">3 insight</span> ngay trong{" "}
                    <span className="text-cts-blue-600 font-bold">phiên kế tiếp</span>.
                  </li>

                  <li className="text-cts-blue-600">
                    Kích hoạt{" "}
                    <span className="text-cts-orange-500 font-bold">Rules R1–R14</span> để bật cảnh báo
                    tự động trên <span className="text-cts-blue-600 font-bold">dashboard</span>.
                  </li>
                </ol>
              </div>
              <p className='w-full h-0.5 mt-2 mb-8 bg-black-cts' />
              <p className="pt-3 text-2xl" style={{ lineHeight: '34px' }}>
                Giao dịch không chỉ là cuộc chơi của chiến lược, mà là bài kiểm tra của kỷ luật và quản trị rủi ro.
              </p>
              <p className="pt-3 text-2xl" style={{ lineHeight: '34px' }}>
                Với <strong> 33 chỉ số LIVE METRIX</strong> và <strong> 14 rule cảnh báo trên nền tảng BeQ Ops LUMIR,</strong> , bạn đã
                có trong tay một <strong> playbook</strong> hoàn chỉnh – nơi dữ liệu dẫn đường, và hành động tạo ra kết
                quả.
              </p>
              <p className="pt-3 text-2xl" style={{ lineHeight: '34px' }}>
                Hãy cập nhật tại <a href="#" className="text-cts-blue-600 underline">www.lumir.finance</a> để theo dõi và thực thi từng rule.Từng bước nhỏ kỷ
                luật hôm nay sẽ tạo nên thành quả lớn ngày mai.
              </p>
              {listData?.behavioral_analysis && (
                <div className="grid grid-cols-1 md:grid-cols-2 mt-6 gap-6">
                  {/* Behavioral Analysis Section */}
                  <div className="bg-background-secondary rounded-1 p-6 border border-cts-gray-200 no-boder">
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-headings-h6 text-content-primary"><Tooltip title="Analysis of trading behaviors and patterns that may impact results."><span>{t('BehavioralAnalysis')}</span></Tooltip></h3>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                        <Tooltip title="High number of quick, back-to-back trades in a short period."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('RapidFireTrades')}</span></Tooltip>
                        <span className="text-cts-blue-600 font-semibold">{listData?.behavioral_analysis.rapid_fire_trades || 0}</span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                        <Tooltip title="Trades taken impulsively to recover recent losses."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('RevengeTrades')}</span></Tooltip>
                        <span className="text-cts-red-600 font-semibold">{listData?.behavioral_analysis.revenge_trades || 0}</span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                        <Tooltip title="Longest streak of winning trades in a row."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('MaxConsecutiveWins')}</span></Tooltip>
                        <span className="text-cts-green-600 font-semibold">{listData?.behavioral_analysis.max_consecutive_wins || 0}</span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                        <Tooltip title="Longest streak of losing trades in a row."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('MaxConsecutiveLosses')}</span></Tooltip>
                        <span className="text-cts-red-600 font-semibold">{listData?.behavioral_analysis.max_consecutive_losses || 0}</span>
                      </div>
                    </div>

                    {/* Behavioral Flags */}
                    {listData && listData?.behavioral_analysis.behavioral_flags && (
                      <div className="mt-4">
                        <h4 className="text-lg font-semibold text-cts-gray-800 mb-3"><Tooltip title="Indicators that highlight potential risk-prone behaviors."><span>{t('BehavioralFlags')}</span></Tooltip></h4>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${listData?.behavioral_analysis.behavioral_flags.high_frequency_trading ? 'bg-cts-red-500' : 'bg-cts-green-500'}`}></div>
                            <Tooltip title="Very frequent trading activity, which may increase risk."><span className="text-sm text-cts-gray-700 whitespace-nowrap">{t('HighFrequencyTrading')}</span></Tooltip>
                            <span className={`ml-auto text-xs px-2 py-1 rounded-full ${listData?.behavioral_analysis.behavioral_flags.high_frequency_trading ? 'bg-cts-red-100 text-cts-red-800' : 'bg-cts-green-100 text-cts-green-800'}`}>
                              {listData?.behavioral_analysis.behavioral_flags.high_frequency_trading ? 'Yes' : 'No'}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${listData?.behavioral_analysis.behavioral_flags.revenge_trading_detected ? 'bg-cts-red-500' : 'bg-cts-green-500'}`}></div>
                            <Tooltip title="Signals taking trades driven by emotions after losses."><span className="text-sm text-cts-gray-700 whitespace-nowrap">{t('RevengeTradingDetected')}</span></Tooltip>
                            <span className={`ml-auto text-xs px-2 py-1 rounded-full ${listData?.behavioral_analysis.behavioral_flags.revenge_trading_detected ? 'bg-cts-red-100 text-cts-red-800' : 'bg-cts-green-100 text-cts-green-800'}`}>
                              {listData?.behavioral_analysis.behavioral_flags.revenge_trading_detected ? 'Yes' : 'No'}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${listData?.behavioral_analysis.behavioral_flags.long_losing_streaks ? 'bg-cts-red-500' : 'bg-cts-green-500'}`}></div>
                            <Tooltip title="Extended sequences of losses that may require risk adjustments."><span className="text-sm text-cts-gray-700 whitespace-nowrap">{t('LongLosingStreaks')}</span></Tooltip>
                            <span className={`ml-auto text-xs px-2 py-1 rounded-full ${listData?.behavioral_analysis.behavioral_flags.long_losing_streaks ? 'bg-cts-red-100 text-cts-red-800' : 'bg-cts-green-100 text-cts-green-800'}`}>
                              {listData?.behavioral_analysis.behavioral_flags.long_losing_streaks ? 'Yes' : 'No'}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    {/* Risk Management Section */}
                    <div className="bg-background-secondary rounded-1 p-6 border border-cts-gray-200 no-boder">
                      <div className="flex items-center gap-3 mb-4">
                        <h3 className="text-headings-h6 text-content-primary"><Tooltip title="Key measures that quantify and monitor trading risk."><span>{t('RiskManagement')}</span></Tooltip></h3>
                      </div>

                      {listData && <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                          <Tooltip title="Ratio of gross profit to gross loss (values > 1 indicate profitability)."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('profitfactor')}</span></Tooltip>
                          <span className="text-cts-green-600 font-semibold">
                            {listData?.risk_management ? Number(listData?.risk_management.profit_factor).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                          </span>
                        </div>

                        <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                          <Tooltip title="Average expected profit per trade (win/loss adjusted)."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('Expectancy')}</span></Tooltip>
                          <span className={`font-semibold ${listData?.risk_management && Number(listData?.risk_management.expectancy) >= 0 ? 'text-cts-green-600' : 'text-cts-red-600'}`}>
                            {listData?.risk_management ? Number(listData?.risk_management.expectancy).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                          </span>
                        </div>

                        <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                          <Tooltip title="Largest peak-to-trough equity decline."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('MaxDrawdown')}</span></Tooltip>
                          <span className="text-cts-red-600 font-semibold">
                            {listData?.risk_management ? Number(listData?.risk_management.max_drawdown).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                          </span>
                        </div>

                        <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                          <Tooltip title="Max drawdown expressed as a percentage of equity."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('MaxDrawdown')} %</span></Tooltip>
                          <span className="text-cts-red-600 font-semibold">
                            {listData?.risk_management ? Number(listData?.risk_management.max_drawdown_percent).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}%
                          </span>
                        </div>

                        <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                          <Tooltip title="Average trade size (lots) over the evaluated period."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('AverageVolume')}</span></Tooltip>
                          <span className="text-cts-blue-600 font-semibold">
                            {listData?.risk_management ? Number(listData?.risk_management.average_volume).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                          </span>
                        </div>

                        <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                          <Tooltip title="Largest trade size (lots) recorded."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('MaxVolume')}</span></Tooltip>
                          <span className="text-cts-blue-600 font-semibold">
                            {listData?.risk_management?.max_volume ? Number(listData?.risk_management.max_volume).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                          </span>
                        </div>

                        <div className="flex justify-between items-center p-3 bg-trang rounded-lg shadow-cts-sm">
                          <Tooltip title="Smallest trade size (lots) recorded."><span className="text-cts-gray-700 font-medium whitespace-nowrap">{t('MinVolume')}</span></Tooltip>
                          <span className="text-cts-blue-600 font-semibold">
                            {listData?.risk_management?.min_volume ? Number(listData?.risk_management.min_volume).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                          </span>
                        </div>
                      </div>}
                      {/* Risk Sub-metrics */}
                      {listData?.risk_management?.rick_metrics && (
                        <div className="mt-4">
                          <h4 className="text-lg font-semibold text-cts-gray-800 mb-3">{t('RiskSubmetrics')}</h4>
                          <div className="space-y-2">
                            <div className="flex justify-between items-center p-2 bg-trang rounded-lg shadow-cts-sm">
                              <span className="text-sm text-cts-gray-700 whitespace-nowrap">{t('LargestLoss')}</span>
                              <span className="text-cts-red-600 font-semibold text-sm">
                                ${Number(listData?.risk_management.rick_metrics.largest_loss).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                              </span>
                            </div>

                            <div className="flex justify-between items-center p-2 bg-trang rounded-lg shadow-cts-sm">
                              <span className="text-sm text-cts-gray-700 whitespace-nowrap">{t('LargestWin')}</span>
                              <span className="text-cts-green-600 font-semibold text-sm">
                                ${Number(listData?.risk_management.rick_metrics.largest_win).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                              </span>
                            </div>

                            <div className="flex justify-between items-center p-2 bg-trang rounded-lg shadow-cts-sm">
                              <span className="text-sm text-cts-gray-700 whitespace-nowrap">{t('Win/LossRatio')}</span>
                              <span className="text-cts-blue-600 font-semibold text-sm">
                                {Number(listData?.risk_management.rick_metrics.win_loss_ratio).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                              </span>
                            </div>

                            <div className="flex justify-between items-center p-2 bg-trang rounded-lg shadow-cts-sm">
                              <span className="text-sm text-cts-gray-700 whitespace-nowrap">{t('DrawdownPeriods')}</span>
                              <span className="text-cts-orange-600 font-semibold text-sm">
                                {listData?.risk_management.rick_metrics.drawdown_periods}
                              </span>
                            </div>

                            <div className="flex justify-between items-center p-2 bg-trang rounded-lg shadow-cts-sm">
                              <span className="text-sm text-cts-gray-700 whitespace-nowrap">{t('AvgDrawdownDuration')}</span>
                              <span className="text-cts-orange-600 font-semibold text-sm">
                                {Number(listData?.risk_management.rick_metrics.avg_drawdown_duration).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} {t('Days')}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>)}
            </div>
            <div className="mt-40">
              <FooterPart page={45} />
            </div>
          </div>
          <div className="w-full p-12">
            <HeaderPart />
            <div className="px-20">
              <p className="text-2xl mt-30" style={{ color: '#00789D' }}>
                Khuyến cáo & Miễn trừ trách nhiệm
              </p>
              <p className="text-2xl  mb-4" style={{ color: '#00789D', lineHeight: '34px' }}>
                Tài liệu này chỉ mang tính chất <strong> hướng dẫn tham khảo</strong>cho trader trong việc quản lý rủi ro
                và tối ưu giao dịch. Các ngưỡng, chỉ số, và rule cảnh báo được xây dựng dựa trên dữ liệu
                thống kê và thực tiễn nhưng <strong> không đảm bảo lợi nhuận </strong> hay loại trừ hoàn toàn rủi ro.
              </p>
              <p className="text-2xl mb-2" style={{ color: '#00789D' }}>Người sử dụng cần:</p>
              <ul className="list-disc list-inside text-2xl space-y-2 mb-4" style={{ color: '#00789D' }}>
                <li>Tự chịu trách nhiệm với quyết định giao dịch của mình.</li>
                <li>
                  Điều chỉnh chỉ số/ngưỡng phù hợp với tài khoản, chiến lược, và khẩu vị
                  rủi ro riêng.
                </li>
                <li>
                  Hiểu rằng giao dịch ký quỹ/CFD/forex luôn tiềm ẩn nguy cơ mất mát vốn
                  cao, có thể thua lỗ toàn bộ.
                </li>
              </ul>
              <p className="text-2xl leading-relaxed" style={{ color: '#00789D', lineHeight: '34px' }}>
                <span className="font-semibold text-cts-cyan-700" style={{ color: '#00789D' }}>
                  Nhà phát triển và LUMIR không chịu trách nhiệm
                </span>{" "}
                với bất kỳ thiệt hại trực tiếp, gián tiếp, hay hệ quả nào phát sinh từ
                việc sử dụng tài liệu hoặc hệ thống rule tự động.
              </p>
              <div className=" mt-10 mb-4">
                <img
                  src="/downPdf/ftmo8.png"
                  alt="Group 4"
                  className="w-100 h-100"
                />
              </div>
              <div className="text-center my-8">
                <p className="font-bold text-2xl mb-2">
                  Cảm ơn bạn đã dành thời gian đọc báo cáo.
                </p>
                <p className="font-bold text-2xl">
                  Chúc bạn luôn giữ vững bản lĩnh và tiến xa trên con đường trở thành Elite Trader. 🚀
                </p>
              </div>
              <div className="flex justify-center mt-10 mb-4">
                <img
                  src="/downPdf/logo.png"
                  alt="Group 4"
                  className="w-40 h-40"
                />
              </div>
            </div>
            <div className="mt-24">
              <FooterPart page={46} />
            </div>
          </div>
        </div>
      </div>}
    </>
  )
}

const HeaderPart = () => {
  return (
    <>
      <div className="flex justify-end w-full">
        <img src="/downPdf/logo.png" loading='lazy' className='w-24 h-24' alt="" />
      </div>
      <div className="px-20">
        <p className='text-center yellow-color text-xl'>www.LUMIR.finance</p>
        <p className='w-full h-0.5 mt-2 mb-8 bg-black-cts' />
      </div>
    </>
  )
}

const FooterPart = (props: any) => {

  const { page } = props

  return (
    <>
      <p className='w-full h-0.5 mt-2 mb-8 bg-black-cts' />
      <div className="flex justify-between items-center w-full">
        <div className="flex gap-3 items-center">
          <img src="/downPdf/genIcon.svg" className='w-10 h-10' alt="" />
          <div className="flex gap-6 items-center">
            <p className='m-0 whitespace-nowrap font-bold text-2xl'>BEQ OPS LUMIR</p>
            <p className='m-0 w-0.5 h-8 bg-yellow-color' />
            <p className='m-0 whitespace-nowrap font-bold text-2xl yellow-color'>Metrix Rules Report</p>
          </div>
        </div>
        <div className="flex gap-1 items-center text-xl">
          Page <span className='font-bold yellow-color'>{page}</span>
        </div>
      </div>
    </>
  )
}

export default AccountLiveMetriX