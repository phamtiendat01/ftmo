import React, { useEffect, useRef, useState, useMemo } from 'react'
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
import { DownOutlined } from '@ant-design/icons';
import { Helmet } from 'react-helmet-async';
import TransactionItemMobile from './components/TransactionMobile';
import { API_URL } from 'env';
import PerformanceChart from './PerformanceChart';
import DashboardCharts from './ChartBar';
import DashboardCharts2 from './ChartBar2';
import DashboardCharts3 from './ChartBar3';
import EquityCurve from './TradeData';
import TradingChart from '../AccountMetrixImport/TradingChart';
import domToPdf from 'dom-to-pdf';
import { Download } from 'lucide-react';
import { toCanvas } from "html-to-image"
import jsPDF from "jspdf";
import OptimizedTable from './components/PaginatedJournalClosedTradesTable';
import PaginatedDailySummaryTable from './components/PaginatedDailySummaryTable';
import { useTranslation } from 'react-i18next';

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

interface EquityCurveProps {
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
}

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
  const [capital, setCapital] = useState(0)
  const [win, setWin] = useState<number>(50);
  const [rrr, setRRR] = useState<number>(1);
  const [iterations, setIterations] = useState(100)
  const [lines, setLines] = useState(10)
  const [risk, setRisk] = useState(1)
  const hasInitializedListData = useRef(false);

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

  const handleChange = (setter: React.Dispatch<React.SetStateAction<number>>, value: number, min: number, max: number, step = 1) => {
    setter((prev) => {
      let next = prev + value * step
      if (next < min) next = min
      if (next > max) next = max
      return Number(next?.toFixed(8))
    })
  }

  const sendData = async () => {
    const res = await mixGetV2(`/tool/simulator-matrix-rr-risk?matrix_balance_size=10&matrix_number_trades=10&matrix_rr=10&matrix_list_winrate=0.4%2C%200.5%2C%200.6%2C%200.7&matrix_list_risk_percent=0.002%2C%200.0025%2C%200.003%2C%200.0035%2C%200.004&chart_balance_size=${capital}&chart_lines=${lines}&chart_number_trades=${iterations}&chart_winrate=${win / 100}&chart_rr=${rrr}&chart_risk_percent=${risk / 100}`);

    if (res) {
      // Transform equity_curves to match expected key names
      const transformedCurves = res.equity_curves.map((curve: any) => ({
        trade: curve.trade,
        line1: curve.line_1,
        line2: curve.line_2,
        line3: curve.line_3,
        line4: curve.line_4,
        line5: curve.line_5,
        line6: curve.line_6,
        line7: curve.line_7,
        line8: curve.line_8,
        line9: curve.line_9,
        line10: curve.line_10,
        avg_equity: curve.avg_equity
      }));

      setIsShowRun(true);
      setAvgDataTable(res.analyze_equity_curves.avg_equity);
      setEquityCurves(transformedCurves); // Set transformed data
    }
  };

  useEffect(() => {
    // Chỉ chạy nếu listData tồn tại và chưa khởi tạo
    if (listData && !hasInitializedListData.current) {
      const newWin = parseFloat((listData?.win_rate * 100)?.toFixed(1));
      const newRRR = parseFloat((listData?.mean_RRR)?.toFixed(2));
      const newCapital = parseFloat((listData?.today_balance)?.toFixed(2));

      // Kiểm tra giá trị hợp lệ trước khi set
      if (!isNaN(newWin) && !isNaN(newRRR) && !isNaN(newCapital)) {
        setWin(newWin);
        setRRR(newRRR);
        setCapital(newCapital);
        hasInitializedListData.current = true;
      }
    }
  }, [listData]);

  useEffect(() => {
    if (hasInitializedListData.current) {
      sendData();
    }
  }, [win, rrr, capital]);

  useEffect(() => {
    getMetaImg();
  }, [shareId]);

  const getData = async () => {

    // const res = await mixGetV2(`/${tradePlatform?.toLocaleLowerCase().replace('4', '5')}/page/live-metrix?account_number=${id}&close_time_from=${closeTimeFrom}&close_time_to=${closeTimeTo}`)
    // const res2 = await mixGetV2(`/${tradePlatform?.toLocaleLowerCase().replace('4', '5')}/live-trading?account_number=${id}`)
    const res2 = await mixGetV1(`/api/v1/live-trading?account_number=${id}`)

    if (res2.status) {
      setListData2(res2.data)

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
    let apiUrl = `/api/v1/be/trade-history-import/reports?account_number=${id}&date_to=${closeTimeTo}`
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

  const generateEquitySimulationFromData = () => {
    if (!listData) return;

    // Extract real trading data from API response
    const winRate = listData.win_rate; // Win rate percentage
    const avgRR = listData.mean_RRR; // Average Risk/Reward ratio
    const capital = listData.balance_init; // Initial capital
    const rawTrades = listData.raw_trades || []; // Actual trade data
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
      (listData.max_daily_loss) * 1.2, // 20% higher than max daily loss
      ((capital - minEquity) / capital) * 100 // Actual drawdown from simulation
    );

    const simulationData = {
      equity_curves: equityCurves,
      analyze_equity_curves: {
        avg_drawdown_percent: listData.max_daily_loss,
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
    const percentage = Number((Number(listData?.consistency_score) * 100).toFixed(0));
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
  const tabChart: TabsProps['items'] = [
    {
      key: '1',
      label: 'Cash',
      children: <TradingChartLive
        setNumberMonth={setNumberMonth}
        listDataChart={listDataChart!}
        chartType='cash' />,
    },
    {
      key: '2',
      label: 'Percent',
      children: <TradingChartLive
        setNumberMonth={setNumberMonth}
        listDataChart={listDataChart!}
        chartType='percent' />,
    },]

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
            <div className="flex justify-between items-center rounded-lg bg-white px-3 py-3 shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 font-medium">{t("Balance")}</div>
              <div className="text-sm font-semibold text-green-600">
                {listDataChart ? `$${Number(listDataChart.params.balance_size).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : 'N/A'}
              </div>
            </div>
          </div>
          <div className="px-2 pb-2 md:px-3 w-full">
            <div className="flex justify-between items-center rounded-lg bg-white px-3 py-3 shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 font-medium">{t('AvgTrades')}</div>
              <div className="text-sm font-semibold text-blue-600">
                {listDataChart ? Number(listDataChart.params.avg_trades) : 'N/A'}
              </div>
            </div>
          </div>
          <div className="px-2 pb-2 md:px-3 w-full">
            <div className="flex justify-between items-center rounded-lg bg-white px-3 py-3 shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 font-medium">{t('winrate')}</div>
              <div className="text-sm font-semibold text-green-600">
                {listDataChart ? `${(Number(listDataChart.params.winrate) * 100).toFixed(2)}%` : 'N/A'}
              </div>
            </div>
          </div>
          <div className="px-2 pb-2 md:px-3 w-full">
            <div className="flex justify-between items-center rounded-lg bg-white px-3 py-3 shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 font-medium">{t('AvgProfitable')}</div>
              <div className="text-sm font-semibold text-green-600">
                {listDataChart ? `$${Number(listDataChart.params.avg_profitable).toFixed(2)}` : 'N/A'}
              </div>
            </div>
          </div>
          <div className="px-2 pb-2 md:px-3 w-full">
            <div className="flex justify-between items-center rounded-lg bg-white px-3 py-3 shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 font-medium">{t('AvgLoss')}</div>
              <div className="text-sm font-semibold text-red-600">
                {listDataChart ? `$${Number(listDataChart.params.avg_loss).toFixed(2)}` : 'N/A'}
              </div>
            </div>
          </div>
          <div className="px-2 pb-2 md:px-3 w-full">
            <div className="flex justify-between items-center rounded-lg bg-white px-3 py-3 shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 font-medium">{t('AvgRRR')}</div>
              <div className="text-sm font-semibold text-green-600">
                {listDataChart ? Number(listDataChart.params.avg_rr).toFixed(2) : 'N/A'}
              </div>
            </div>
          </div>
          <div className="px-2 pb-2 md:px-3 w-full">
            <div className="flex justify-between items-center rounded-lg bg-white px-3 py-3 shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 font-medium">{t('AvgRisk')} %</div>
              <div className="text-sm font-semibold text-blue-600">
                {listDataChart ? `${(Number(listDataChart.params.avg_risk_percent) * 100).toFixed(2)}%` : 'N/A'}
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ]

  const [isDown, setIsDown] = useState<boolean>(false)

  // const handleDownloadPdf = () => {
  //   setIsDown(true)
  //   const element = printRef.current;
  //   const options = {
  //     filename: 'report.pdf',
  //     overrideWidth: 1200,
  //     jsPDF: {
  //       unit: "px",
  //       format: [element.offsetWidth, element.offsetHeight],
  //       orientation: "portrait",
  //     },
  //   };

  //   domToPdf(element, options, () => {
  //     setIsDown(false)
  //   });
  // };

  const handleDownloadPdf = async () => {
    setIsDown(true);

    await new Promise(r => setTimeout(r, 50))

    try {
      const element = document.getElementById("chart-pdf");
      if (!element) return;

      // render ra canvas
      const canvas = await toCanvas(element, { cacheBust: true, useCORS: true } as any);

      const imgWidth = 595.28; // chiều ngang A4 px (nếu unit = "pt")
      const pageHeight = 841.89; // chiều cao A4 px
      const pdf = new jsPDF("p", "pt", "a4");

      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      // vẽ khúc đầu tiên
      pdf.addImage(
        canvas.toDataURL("image/png"),
        "PNG",
        0,
        position,
        imgWidth,
        imgHeight
      );

      heightLeft -= pageHeight;

      // cắt tiếp cho tới khi hết canvas
      while (heightLeft > 0) {
        position -= pageHeight;
        pdf.addPage();
        pdf.addImage(
          canvas.toDataURL("image/png"),
          "PNG",
          0,
          position,
          imgWidth,
          imgHeight
        );
        heightLeft -= pageHeight;
      }

      pdf.save("report.pdf");
    } catch (err) {
      console.error("❌ Error generating PDF:", err);
    } finally {
      setIsDown(false);
    }
  };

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
        <div className={`_tw ${isDown ? 'is-download-page' : ''}`} ref={printRef}>
          <div id="chart-pdf">
            <div className="_breadcrumbContainer_x7nfb_3 mb-6 mr-0 sm:mx-0 flex flex-row justify-between items-center pdf-section hide-mod">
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

              {listData && <Button onClick={handleDownloadPdf} style={{ opacity: isDown ? '0.3' : '1', pointerEvents: isDown ? 'none' : 'all', cursor: isDown ? 'not-allowed' : 'pointer' }}><Download className="w-4 h-4" />{t('ExportPDF')}</Button>}


            </div>
            <div className='pdf-section'>
              <div className="rounded-1 bg-background-secondary border border-gray-200 fix-boder-head">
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

            {/* Utilities Buttons - Enhanced for better UX */}
            <div className="mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-4xl">
                <Link
                  to={`/behavioral-performance/${id}`}
                  className="group flex items-center justify-start bg-white hover:bg-gray-50 border border-gray-200 rounded-lg p-4 transition-all duration-200 hover:shadow-md hover:border-blue-300 no-underline max-h-[60px]"
                >
                  <div className="flex items-center justify-center w-8 h-8 transition-colors duration-200 flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-blue-600">
                      <g clipPath="url(#clip0_17_334)">
                        <path
                          d="M9.23676 12.6854L7.70405 7.23988C7.57944 6.80374 7.70405 6.34268 8.02804 6.0187L13.6978 0.348915C14.1713 -0.124606 14.9938 -0.124606 15.4548 0.348915L23.3302 8.2243C23.567 8.46106 23.6916 8.77259 23.6916 9.10904C23.6916 9.43303 23.5545 9.75702 23.3302 9.99378L17.6604 15.6636C17.4237 15.9003 17.0997 16.0249 16.7757 16.0249C16.6636 16.0249 16.5514 16.0125 16.4393 15.9751L11.0062 14.4424L7.00623 18.4424L8.3271 19.7632L6.57009 21.5203L5.23676 20.1994L4.52648 20.9097L5.84735 22.2305L4.09034 23.9875L1 20.9221L9.23676 12.6854ZM16.4143 13.3832L20.6885 9.10904L14.5826 2.99066L10.2959 7.2648L11.6417 12.0249L16.4143 13.3832Z"
                          fill="currentColor"
                        />
                        <path
                          d="M15.3551 4.99689L18.6822 8.32399C19.0435 8.68536 19.0435 9.28349 18.6822 9.64486C18.4952 9.83178 18.2585 9.91901 18.0217 9.91901C17.785 9.91901 17.5482 9.83178 17.3613 9.64486L14.0342 6.31776C13.6728 5.95639 13.6728 5.35826 14.0342 4.99689C14.3956 4.63552 14.9937 4.62306 15.3551 4.99689Z"
                          fill="currentColor"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_17_334"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                      </defs>
                    </svg>
                  </div>
                  <span className="ml-2 text-sm md:!text-[15px] font-medium text-gray-700 group-hover:text-blue-600 transition-colors duration-200">
                    {t('BehavioralPerformance')}
                  </span>
                </Link>

                <a
                  href={"/" + tradePlatform + "/account-metrix/" + id}
                  className="group flex items-center justify-start bg-white hover:bg-gray-50 border border-gray-200 rounded-lg p-4 transition-all duration-200 hover:shadow-md hover:border-green-300 no-underline max-h-[60px]"
                >
                  <div className="flex items-center justify-center w-8 h-8 transition-colors duration-200 flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-green-600">
                      <g clipPath="url(#clip0_6_2798)">
                        <path d="M2.59566 21.4054V0H0V24H24V21.4054H2.59566Z" fill="currentColor" />
                        <path
                          d="M4.94773 11.8576H6.86175C7.22307 11.8576 7.56485 11.6526 7.73087 11.3305L10.4945 6.01051C10.5628 5.88361 10.7484 5.89337 10.7679 5.89337C10.7972 5.89337 10.9534 5.91289 10.9925 6.01051L14.8596 15.8988C15.1721 16.709 15.9631 17.2361 16.881 17.2556C16.9006 17.2556 16.9103 17.2556 16.9299 17.2556C17.8283 17.2556 18.6193 16.7578 18.9611 15.9769L21.2852 10.7057H23.0235C23.5606 10.7057 24 10.2665 24 9.72959C24 9.19272 23.5606 8.75345 23.0235 8.75345H20.6505C20.2599 8.75345 19.9083 8.97796 19.7521 9.33914L17.174 15.1862C17.1252 15.3033 16.9592 15.3131 16.9201 15.3131C16.8615 15.3131 16.7248 15.3033 16.676 15.196L12.8089 5.29792C12.4964 4.50725 11.7542 3.9899 10.8656 3.94109C9.96714 3.89229 9.16638 4.34131 8.766 5.1027L6.27582 9.9053H4.94773C4.41063 9.9053 3.97119 10.3446 3.97119 10.8814C3.97119 11.4183 4.41063 11.8576 4.94773 11.8576Z"
                          fill="currentColor"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_6_2798"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                      </defs>
                    </svg>
                  </div>
                  <span className="ml-4 text-sm md:!text-[15px] font-medium text-gray-700 group-hover:text-green-600 transition-colors duration-200">
                    {t("MetriX")}
                  </span>
                </a>

                <a
                  href={"/" + tradePlatform + "/account-live-metrix/" + id}
                  className="group flex items-center justify-start bg-white hover:bg-gray-50 border border-gray-200 rounded-lg p-4 transition-all duration-200 hover:shadow-md hover:border-purple-300 no-underline max-h-[60px]"
                >
                  <div className="flex items-center justify-center w-8 h-8 transition-colors duration-200 flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-purple-600">
                      <g clipPath="url(#clip0_17_335)">
                        <path
                          d="M20.2205 2.31902H15.1056L14.1985 0.650307C13.9843 0.257669 13.5559 0 13.0898 0H10.9103C10.4441 0 10.0158 0.257669 9.78901 0.650307L8.89451 2.31902H3.77954C1.70079 2.31902 0 3.97546 0 6V20.319C0 22.3436 1.70079 24 3.77954 24H20.2205C22.2993 24 24.0001 22.3436 24.0001 20.319V6C24.0001 3.97546 22.2993 2.31902 20.2205 2.31902ZM21.4804 20.3313C21.4804 21.0061 20.9134 21.5583 20.2205 21.5583H3.77954C3.08662 21.5583 2.51969 21.0061 2.51969 20.3313V6C2.51969 5.32515 3.08662 4.77301 3.77954 4.77301H20.2205C20.9134 4.77301 21.4804 5.32515 21.4804 6V20.3313Z"
                          fill="currentColor"
                        />
                        <path d="M6.62686 10.1596H7.59695V15.313H9.19695V16.1719H6.62686V10.1596Z" fill="currentColor" />
                        <path d="M9.66309 10.1596H10.6332V16.1719H9.66309V10.1596Z" fill="currentColor" />
                        <path d="M12.7254 14.8222H12.7128L12.0829 10.1596H11.1002L12.0325 16.1719H13.3176L14.2624 10.1596H13.368L12.7254 14.8222Z" fill="currentColor" />
                        <path d="M17.3734 16.1719H14.7277V10.1596H17.3734V11.0185H15.6978V12.6014H17.0206V13.4603H15.6978V15.313H17.3734V16.1719Z" fill="currentColor" />
                      </g>
                      <defs>
                        <clipPath id="clip0_17_335"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                      </defs>
                    </svg>
                  </div>
                  <span className="ml-4 text-sm md:!text-[15px] font-medium text-gray-700 group-hover:text-purple-600 transition-colors duration-200">
                    {t("LiveMetrix")}
                  </span>
                </a>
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

                  <div className="relative rounded-1 bg-background-secondary p-[12px] lg:p-[0px] border border-gray-200">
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
                          {listData?.start_time ? dayjs(listData.start_time).format('DD MMM YYYY HH:mm') : 'N/A'}
                          <Tooltip
                            title={
                              <span>
                                {t('Inyourtimezone')}:<br />
                                GMT {dayjs().format('Z')}<br />
                                {listData?.start_time
                                  ? dayjs(listData.start_time).add(dayjs().utcOffset(), 'minute').format('DD MMM YYYY HH:mm')
                                  : 'N/A'}
                              </span>
                            }
                            placement="top"
                            overlayInnerStyle={{ whiteSpace: 'pre-line' }}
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
                        <div className="_infoValue_1fok4_18 flex justify-center text-buttons-large text-content-primary lg:justify-end lg:text-body-medium">Ecmarkets</div>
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
                  <div className="_chartContainer_1fqjh_3 bg-background-secondary border border-gray-200 xl:flex-grow" data-testid="final-lightweight-chart" data-sentry-component="CurrentResultsChartViewBase" data-sentry-source-file="CurrentResultsChartViewBase.tsx">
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
                          {listData && !isNaN(listData.today_balance) ? (
                            <span>${listData ? Number(listData.today_balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}</span>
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
                            ${listData2?.equity ? Number(listData2.equity).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : listData ? Number(listData.today_balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}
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
                          <span className="text-buttons-large text-functional-success" style={{ color: listData?.equity_analysis?.final_balance && listData?.balance_init && (Number(listData.equity_analysis.final_balance) - Number(listData.balance_init)) < 0 ? '#FD3647' : '' }}>
                            {listData?.equity_analysis?.final_balance && listData?.balance_init ? (
                              <span>
                                ${Number(listData.equity_analysis.final_balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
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
                    {listData && listData2 && liveMetrix && <ChartLine data={listData.timeseries_by_trades} balance={listData2.balance} equity={listData2.equity} balance_init={liveMetrix?.balance_init} />}
                  </div>
                </div> */}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Trading Statistics Section */}
            {listData && (
              <div className="bg-background-secondary rounded-1 mt-6 p-6 border border-gray-200 no-boder">
                <div className="flex items-center gap-3 mb-6">
                  <h3 className="text-headings-h6 text-content-primary">{t('TradingStatisticsOverview')}</h3>
                </div>

                {/* Primary Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Real-time account value including open PnL." className="flex items-center gap-1">
                          <span className="text-sm text-gray-600 whitespace-nowrap">{t("Equity")}</span>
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
                        <p className="text-lg font-semibold text-gray-900">
                          ${listData2?.equity ? Number(listData2.equity).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : listData ? Number(listData.today_balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-cyan-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Account cash balance after closed trades only (no open PnL)." className="flex items-center gap-1">
                          <span className="text-sm text-gray-600 whitespace-nowrap">{t("Balance")}</span>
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
                        <p className="text-lg font-semibold text-gray-900">
                          ${listData ? Number(listData.today_balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Total number of executed trades (closed orders)." className="flex items-center gap-1">
                          <span className="text-sm text-gray-600 whitespace-nowrap">{t('TotalTrades')}</span>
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
                        <p className="text-lg font-semibold text-gray-900">{listData.total_trades || 0}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Percentage of trades that closed with profit." className="flex items-center gap-1">
                          <span className="text-sm text-gray-600 whitespace-nowrap">{t('winrate')}</span>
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
                        <p className="text-lg font-semibold text-green-600">{(listData.win_rate * 100).toFixed(1)}%</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Extended Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Ratio of gross profit to gross loss (values > 1 indicate profitability)." className="flex items-center gap-1">
                          <span className="text-sm text-gray-600 whitespace-nowrap">{t('profitfactor')}</span>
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
                        <p className="text-lg font-semibold text-blue-600">
                          {Number(listData.profit_factor).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-cyan-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Total profit after subtracting losses and fees." className="flex items-center gap-1">
                          <span className="text-sm text-gray-600 whitespace-nowrap">{t('NetProfit')}</span>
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
                        <p className="text-lg font-semibold text-cyan-600">
                          ${Number(listData.performance_summary?.net_profit || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Total profit from winning trades before subtracting losses and fees." className="flex items-center gap-1">
                          <span className="text-sm text-gray-600 whitespace-nowrap">{t('GrossProfit')}</span>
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
                        <p className="text-lg font-semibold text-green-600">
                          ${Number(listData.performance_summary?.gross_profit || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Sum of trading costs such as commissions and swaps." className="flex items-center gap-1">
                          <span className="text-sm text-gray-600 whitespace-nowrap">{t('TotalFees')}</span>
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
                        <p className="text-lg font-semibold text-red-600">
                          ${Number(listData.performance_summary?.total_fees || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Number of trades that ended with profit." className="flex items-center gap-1">
                          <span className="text-sm text-gray-600 whitespace-nowrap">{t('ProfitableTrades')}</span>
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
                        <p className="text-lg font-semibold text-green-600">{listData.performance_summary?.profitable_trades || 0}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Number of trades that ended with a loss." className="flex items-center gap-1">
                          <span className="text-sm text-gray-600 whitespace-nowrap">{t('LosingTrades')}</span>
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
                        <p className="text-lg font-semibold text-red-600">{listData.performance_summary?.losing_trades || 0}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Total traded volume measured in standard lots (1 lot = 100,000 units FX)." className="flex items-center gap-1">
                          <span className="text-sm text-gray-600 whitespace-nowrap">{t("Lots")}</span>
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
                        <p className="text-lg font-semibold text-yellow-600">
                          {Number(listData.sum_volume || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                      <div>
                        <Tooltip title="Risk-adjusted return: average excess return divided by its volatility." className="flex items-center gap-1">
                          <span className="text-sm text-gray-600 whitespace-nowrap">{t("Sharpe Ratio")}</span>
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
                        <p className="text-lg font-semibold text-violet-600">
                          {Number(listData.sharpe_ratio || 0).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">
                      <Tooltip title="Measures stability of your trading performance over time. Higher is more consistent." className="flex items-center gap-1">
                        <span>{t('consistency_score')}</span>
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
                    </h4>
                    <div className="flex items-center justify-between">
                      <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
                        <span className="text-lg font-bold text-emerald-800">
                          {((listData.consistency_score || 0) * 100).toFixed(0)}%
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500">{t('Performance')}</p>
                        <p className={`text-sm font-medium ${(listData.consistency_score || 0) >= 0.8 ? 'text-green-600' :
                          (listData.consistency_score || 0) >= 0.5 ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                          {(listData.consistency_score || 0) >= 0.8 ? 'Excellent' :
                            (listData.consistency_score || 0) >= 0.5 ? 'Good' : 'Needs Improvement'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3"><Tooltip title="Key measures of trading risk such as drawdowns and losses."><span>{t('RiskMetrics')}</span></Tooltip></h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Largest single loss across all trades."><span className="text-gray-600 whitespace-nowrap">{t('max_loss')}:</span></Tooltip>
                        <span className="font-medium text-red-600">
                          ${Math.abs(Number(listData.max_loss || 0)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Largest loss incurred in a single day."><span className="text-gray-600 whitespace-nowrap">{t('max_daily_loss')}:</span></Tooltip>
                        <span className="font-medium text-red-600">
                          ${Math.abs(Number(listData.max_daily_loss || 0)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Average expected profit per trade (win/loss adjusted)."><span className="text-gray-600 whitespace-nowrap">{t("Expectancy")}:</span></Tooltip>
                        <span className={`font-medium ${Number(listData.expectancy || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          ${Number(listData.expectancy || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3"><Tooltip title="Overview of trading activity, counts, and averages."><span>{t('TradingSummary')}</span></Tooltip></h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Number of distinct days with at least one trade."><span className="text-gray-600 whitespace-nowrap">{t('trading_days')}:</span></Tooltip>
                        <span className="font-medium text-gray-900">{listData.count_trading_days || 0}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Average profit/loss per trade across all trades."><span className="text-gray-600 whitespace-nowrap">{t('AvgProfitPerTrade')}:</span></Tooltip>
                        <span className="font-medium text-green-600">
                          ${Number(listData.performance_summary?.avg_profit_per_trade || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Average profit of winning trades."><span className="text-gray-600 whitespace-nowrap">{t('AvgProfit')}:</span></Tooltip>
                        <span className="font-medium text-green-600">
                          ${Number(listData.mean_profitable || listData.performance_summary?.avg_profit_per_win || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Average loss of losing trades."><span className="text-gray-600 whitespace-nowrap">{t('AvgLoss')}:</span></Tooltip>
                        <span className="font-medium text-red-600">
                          ${Math.abs(Number(listData.mean_loss || listData.performance_summary?.avg_loss_per_loss || 0)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3"><Tooltip title="Performance breakdown including best/worst trades and RRR."><span>{t('TradePerformance')}</span></Tooltip></h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Highest profit from a single trade."><span className="text-gray-600 whitespace-nowrap">{t('BestTrade')}:</span></Tooltip>
                        <span className="font-medium text-green-600">
                          ${Number(listData.performance_summary?.best_trade?.profit || listData.performance_summary?.best_trade?.profit || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Largest loss from a single trade."><span className="text-gray-600 whitespace-nowrap">{t('WorstTrade')}:</span></Tooltip>
                        <span className="font-medium text-red-600">
                          ${Math.abs(Number(listData.performance_summary?.worst_trade.loss || listData.performance_summary?.worst_trade?.loss || 0)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Average risk-reward ratio across trades."><span className="text-gray-600 whitespace-nowrap">{t('AvgRRR')}:</span></Tooltip>
                        <span className="font-medium text-blue-600">
                          {Number(listData.mean_RRR || 0).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">
                      <Tooltip title="Additional indicators providing deeper analytical insight." className="flex items-center gap-1">
                        <span>{t('AdvancedMetrics')}</span>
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
                    </h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Risk-adjusted return: average excess return divided by its volatility."><span className="text-gray-600 whitespace-nowrap">{t('Sharpe Ratio')}:</span></Tooltip>
                        <span className="font-medium text-violet-600">
                          {Number(listData.sharpe_ratio || 0).toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Ratio of gross profit to gross loss (values > 1 indicate profitability)."><span className="text-gray-600 whitespace-nowrap">{t('profitfactor')}:</span></Tooltip>
                        <span className="font-medium text-blue-600">
                          {Number(listData.profit_factor || 0).toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Total traded volume measured in standard lots (1 lot = 100,000 units FX)."><span className="text-gray-600 whitespace-nowrap">{t('TotalLots')}:</span></Tooltip>
                        <span className="font-medium text-yellow-600">
                          {Number(listData.sum_volume || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3"><Tooltip title="Aggregated profit and loss breakdown across your trades."><span>{t('FinancialSummary')}</span></Tooltip></h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Total profit from winning trades before subtracting losses and fees."><span className="text-gray-600 whitespace-nowrap">{t('GrossProfit')}:</span></Tooltip>
                        <span className="font-medium text-green-600">
                          ${Number(listData.performance_summary?.gross_profit || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Sum of trading costs such as commissions and swaps."><span className="text-gray-600 whitespace-nowrap">{t('TotalFees')}:</span></Tooltip>
                        <span className="font-medium text-red-600">
                          ${Number(listData.performance_summary?.total_fees || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <Tooltip title="Total profit after subtracting losses and fees."><span className="text-gray-600 whitespace-nowrap">{t('NetProfit')}:</span></Tooltip>
                        <span className={`font-medium ${Number(listData.sum_net_profit || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          ${Number(listData.sum_net_profit || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="d-flex column-767 p-6 bg-background-secondary rounded-1 border border-gray-200 no-boder" style={{ marginTop: '20px' }}>
              <div className="_consistencyScore_1l4jq_3 _consistency_1na7g_38 mt-4 md:mr-4 lg:mt-0 border border-gray-200" data-sentry-component="ConsistencyScore" data-sentry-source-file="ConsistencyScore.tsx">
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
                              >{listData && (Number(listData.consistency_score) * 100).toFixed(2)}%</text>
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
                      <div className="_scoreLevelLabel_1l4jq_65 _scoreLevelLabelPoor_1l4jq_87" style={{ color: Number((Number(listData?.consistency_score) * 100).toFixed(2)) > 50 ? '#03C7B4' : '#FF3648' }}>{listData && Number((Number(listData.consistency_score) * 100).toFixed(2)) > 50 ? 'Good' : 'Poor'}</div>
                    </div>
                  </div>
                </div>
                <div className="_gradientWrapper_vdvau_18 _large_vdvau_3 bg-functional-danger _consistencyScoreGradient_1l4jq_110" data-sentry-component="Gradient" data-sentry-source-file="Gradient.tsx"></div>
              </div>
              <div className="_objectives_1na7g_42 mt-3 rounded-1 border border-gray-200 flex-grow-1 bg-background-secondary md:mt-0 xl:mt-0" data-testid="objectives-container" data-sentry-component="TradingObjectivesWrapper" data-sentry-source-file="TradingObjectivesWrapper.tsx">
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
                      <td tabIndex={0} style={{ width: 280, minWidth: 20, maxWidth: 9.0072e15 }}>
                        <div className="text-body-small text-content-active md:text-body-medium">
                          <Tooltip title="Maximum loss allowed for today based on account rules." className='flex items-center gap-1'>
                            <span>{t('Todayspermittedloss')}</span>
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
                      </td>
                      <td tabIndex={1} style={{ width: 150, minWidth: 20, maxWidth: 9.0072e15 }}><div className="text-body-small text-content-secondary md:text-body-medium md:text-content-primary">
                        {listData && <span>${Number(listData.today_permitted_loss).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>}
                      </div>
                      </td>

                    </tr>
                    <tr className="cursor-pointer" data-testid="trading-objectives-maxDailyLoss">
                      <td tabIndex={0} style={{ width: '280px', minWidth: '20px', maxWidth: '9.0072e15px' }}>
                        <div className="text-body-small text-content-active md:text-body-medium">
                          <Tooltip title="Total maximum drawdown allowed from the initial balance." className='flex items-center gap-1'>
                            <span>{t('Maxpermittedloss')}</span>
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
                      </td>
                      <td tabIndex={1} style={{ width: '200px', minWidth: 20, maxWidth: 9.0072e15 }}>
                        {listData &&
                          <div className="text-body-small text-content-secondary md:text-body-medium md:text-content-primary">
                            <span>
                              ${Math.abs(Number(listData?.max_permitted_loss)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> ({((Number(listData.max_permitted_loss) / Number(listData.balance_init)) * 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%)</div>}
                      </td>
                    </tr>
                    <tr className="cursor-pointer" data-testid="trading-objectives-profitTarget">
                      <td tabIndex={0} style={{ width: '280px', minWidth: 20, maxWidth: 9.0072e15 }}>
                        <div className="text-body-small text-content-active md:text-body-medium">
                          <Tooltip title="Net profit (or loss) realized today." className='flex items-center gap-1'>
                            <span>{t('Todayprofit')}</span>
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
                      </td>
                      <td tabIndex={1} style={{ width: '150px', minWidth: 20, maxWidth: 9.0072e15 }}>
                        {listData && <div className="text-body-small text-content-secondary md:text-body-medium md:text-content-primary">
                          <span>{(Number(listData.net_profit_today)) < 0 ? "-" : ""}${Math.abs(Number(listData.net_profit_today)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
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
                <div className="bg-background-secondary rounded-1 p-6 border border-gray-200 no-boder">
                  <div className="flex items-center gap-3 mb-4">
                    <h3 className="text-headings-h6 text-content-primary"><Tooltip title="Analysis of trading behaviors and patterns that may impact results."><span>{t('BehavioralAnalysis')}</span></Tooltip></h3>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                      <Tooltip title="High number of quick, back-to-back trades in a short period."><span className="text-gray-700 font-medium whitespace-nowrap">{t('RapidFireTrades')}</span></Tooltip>
                      <span className="text-blue-600 font-semibold">{listData.behavioral_analysis.rapid_fire_trades || 0}</span>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                      <Tooltip title="Trades taken impulsively to recover recent losses."><span className="text-gray-700 font-medium whitespace-nowrap">{t('RevengeTrades')}</span></Tooltip>
                      <span className="text-red-600 font-semibold">{listData.behavioral_analysis.revenge_trades || 0}</span>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                      <Tooltip title="Longest streak of winning trades in a row."><span className="text-gray-700 font-medium whitespace-nowrap">{t('MaxConsecutiveWins')}</span></Tooltip>
                      <span className="text-green-600 font-semibold">{listData.behavioral_analysis.max_consecutive_wins || 0}</span>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                      <Tooltip title="Longest streak of losing trades in a row."><span className="text-gray-700 font-medium whitespace-nowrap">{t('MaxConsecutiveLosses')}</span></Tooltip>
                      <span className="text-red-600 font-semibold">{listData.behavioral_analysis.max_consecutive_losses || 0}</span>
                    </div>
                  </div>

                  {/* Behavioral Flags */}
                  {listData && listData.behavioral_analysis.behavioral_flags && (
                    <div className="mt-4">
                      <h4 className="text-lg font-semibold text-gray-800 mb-3"><Tooltip title="Indicators that highlight potential risk-prone behaviors."><span>{t('BehavioralFlags')}</span></Tooltip></h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${listData.behavioral_analysis.behavioral_flags.high_frequency_trading ? 'bg-red-500' : 'bg-green-500'}`}></div>
                          <Tooltip title="Very frequent trading activity, which may increase risk."><span className="text-sm text-gray-700 whitespace-nowrap">{t('HighFrequencyTrading')}</span></Tooltip>
                          <span className={`ml-auto text-xs px-2 py-1 rounded-full ${listData.behavioral_analysis.behavioral_flags.high_frequency_trading ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                            {listData.behavioral_analysis.behavioral_flags.high_frequency_trading ? 'Yes' : 'No'}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${listData.behavioral_analysis.behavioral_flags.revenge_trading_detected ? 'bg-red-500' : 'bg-green-500'}`}></div>
                          <Tooltip title="Signals taking trades driven by emotions after losses."><span className="text-sm text-gray-700 whitespace-nowrap">{t('RevengeTradingDetected')}</span></Tooltip>
                          <span className={`ml-auto text-xs px-2 py-1 rounded-full ${listData.behavioral_analysis.behavioral_flags.revenge_trading_detected ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                            {listData.behavioral_analysis.behavioral_flags.revenge_trading_detected ? 'Yes' : 'No'}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${listData.behavioral_analysis.behavioral_flags.long_losing_streaks ? 'bg-red-500' : 'bg-green-500'}`}></div>
                          <Tooltip title="Extended sequences of losses that may require risk adjustments."><span className="text-sm text-gray-700 whitespace-nowrap">{t('LongLosingStreaks')}</span></Tooltip>
                          <span className={`ml-auto text-xs px-2 py-1 rounded-full ${listData.behavioral_analysis.behavioral_flags.long_losing_streaks ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                            {listData.behavioral_analysis.behavioral_flags.long_losing_streaks ? 'Yes' : 'No'}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  {/* Risk Management Section */}
                  <div className="bg-background-secondary rounded-1 p-6 border border-gray-200 no-boder">
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-headings-h6 text-content-primary"><Tooltip title="Key measures that quantify and monitor trading risk."><span>{t('RiskManagement')}</span></Tooltip></h3>
                    </div>

                    {listData && <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                        <Tooltip title="Ratio of gross profit to gross loss (values > 1 indicate profitability)."><span className="text-gray-700 font-medium whitespace-nowrap">{t('profitfactor')}</span></Tooltip>
                        <span className="text-green-600 font-semibold">
                          {listData.risk_management ? Number(listData.risk_management.profit_factor).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                        <Tooltip title="Average expected profit per trade (win/loss adjusted)."><span className="text-gray-700 font-medium whitespace-nowrap">{t('Expectancy')}</span></Tooltip>
                        <span className={`font-semibold ${listData.risk_management && Number(listData.risk_management.expectancy) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {listData.risk_management ? Number(listData.risk_management.expectancy).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                        <Tooltip title="Largest peak-to-trough equity decline."><span className="text-gray-700 font-medium whitespace-nowrap">{t('MaxDrawdown')}</span></Tooltip>
                        <span className="text-red-600 font-semibold">
                          {listData.risk_management ? Number(listData.risk_management.max_drawdown).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                        <Tooltip title="Max drawdown expressed as a percentage of equity."><span className="text-gray-700 font-medium whitespace-nowrap">{t('MaxDrawdown')} %</span></Tooltip>
                        <span className="text-red-600 font-semibold">
                          {listData.risk_management ? Number(listData.risk_management.max_drawdown_percent).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}%
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                        <Tooltip title="Average trade size (lots) over the evaluated period."><span className="text-gray-700 font-medium whitespace-nowrap">{t('AverageVolume')}</span></Tooltip>
                        <span className="text-blue-600 font-semibold">
                          {listData.risk_management ? Number(listData.risk_management.average_volume).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                        <Tooltip title="Largest trade size (lots) recorded."><span className="text-gray-700 font-medium whitespace-nowrap">{t('MaxVolume')}</span></Tooltip>
                        <span className="text-blue-600 font-semibold">
                          {listData.risk_management?.max_volume ? Number(listData.risk_management.max_volume).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                        <Tooltip title="Smallest trade size (lots) recorded."><span className="text-gray-700 font-medium whitespace-nowrap">{t('MinVolume')}</span></Tooltip>
                        <span className="text-blue-600 font-semibold">
                          {listData.risk_management?.min_volume ? Number(listData.risk_management.min_volume).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                        </span>
                      </div>
                    </div>}
                    {/* Risk Sub-metrics */}
                    {listData?.risk_management?.rick_metrics && (
                      <div className="mt-4">
                        <h4 className="text-lg font-semibold text-gray-800 mb-3">{t('RiskSubmetrics')}</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center p-2 bg-white rounded-lg shadow-sm">
                            <span className="text-sm text-gray-700 whitespace-nowrap">{t('LargestLoss')}</span>
                            <span className="text-red-600 font-semibold text-sm">
                              ${Number(listData.risk_management.rick_metrics.largest_loss).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                          </div>

                          <div className="flex justify-between items-center p-2 bg-white rounded-lg shadow-sm">
                            <span className="text-sm text-gray-700 whitespace-nowrap">{t('LargestWin')}</span>
                            <span className="text-green-600 font-semibold text-sm">
                              ${Number(listData.risk_management.rick_metrics.largest_win).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                          </div>

                          <div className="flex justify-between items-center p-2 bg-white rounded-lg shadow-sm">
                            <span className="text-sm text-gray-700 whitespace-nowrap">{t('Win/LossRatio')}</span>
                            <span className="text-blue-600 font-semibold text-sm">
                              {Number(listData.risk_management.rick_metrics.win_loss_ratio).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                          </div>

                          <div className="flex justify-between items-center p-2 bg-white rounded-lg shadow-sm">
                            <span className="text-sm text-gray-700 whitespace-nowrap">{t('DrawdownPeriods')}</span>
                            <span className="text-orange-600 font-semibold text-sm">
                              {listData.risk_management.rick_metrics.drawdown_periods}
                            </span>
                          </div>

                          <div className="flex justify-between items-center p-2 bg-white rounded-lg shadow-sm">
                            <span className="text-sm text-gray-700 whitespace-nowrap">{t('AvgDrawdownDuration')}</span>
                            <span className="text-orange-600 font-semibold text-sm">
                              {Number(listData.risk_management.rick_metrics.avg_drawdown_duration).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} {t('Days')}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

              </div>)}

            {listData?.intradays_strategy_performance && showChart2 && (
              <div className="bg-background-secondary rounded-1 mt-6 p-6 border border-gray-200 w-full pdf-section no-boder">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-headings-h6 text-content-primary"><Tooltip title="Performance of your strategies within the trading day, by intraday intervals."><span>{t('IntradayStrategyPerformance')}</span></Tooltip></h3>
                </div>
                <PerformanceChart data={listData.intradays_strategy_performance} />
              </div>
            )}

            {isDown && <div className="h-[310px]" />}

            {/* Time Analysis Charts */}
            {listData?.time_analysis && showChart3 && (
              <div className="bg-background-secondary rounded-1 mt-6 p-6 border border-gray-200 w-full pdf-section no-boder">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-headings-h6 text-content-primary"><Tooltip title="Analysis of results grouped by time (months, days, hours)."><span>{t('TimebasedAnalysis')}</span></Tooltip></h3>
                </div>
                <DashboardCharts
                  monthlyAnalysis={listData.time_analysis.monthly_analysis}
                />
              </div>
            )}
            {listData?.time_analysis && showChart3 && (
              <div className="bg-background-secondary rounded-1 mt-6 p-6 border border-gray-200 pdf-section no-boder">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-headings-h6 text-content-primary"><Tooltip title="Analysis of results grouped by time (months, days, hours)."><span>{t('TimebasedAnalysis')}</span></Tooltip></h3>
                </div>
                <DashboardCharts2
                  dailyAnalysis={listData.time_analysis.daily_analysis}
                />
              </div>
            )}
            {listData?.time_analysis && showChart3 && (
              <div className="bg-background-secondary rounded-1 mt-6 p-6 border border-gray-200 pdf-section no-boder">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-headings-h6 text-content-primary"><Tooltip title="Analysis of results grouped by time (months, days, hours)."><span>{t('TimebasedAnalysis')}</span></Tooltip></h3>
                </div>
                <DashboardCharts3
                  hourlyAnalysis={listData.time_analysis.hourly_analysis}
                />
              </div>
            )}

            {/* Equity Simulation Section */}
            <div className="mt-6 pdf-section">
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                  <div>
                    <div className="text-xl font-bold text-gray-900 mb-1">
                      Equity Simulation
                    </div>
                    <p className="text-sm text-gray-600">Simulate your trading performance with different scenarios</p>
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
                      <div className="bg-white rounded-lg p-8 border border-gray-100 text-center">
                        <div className="text-4xl mb-4">⏳</div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">{t('LoadingSimulation')}</h4>
                        <p className="text-gray-600 mb-4">
                          {t('EquitySimulationDesc2')}

                        </p>
                        <div className="text-sm text-gray-500">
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
                  <div className='list-tb1-fix box-border flex max-h-[380px] min-h-[380px] w-full min-w-0 flex-col overflow-y-hidden rounded-1 border border-gray-200'>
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
                    <div className={`bg-white-500 ${isDown ? 'h-max overflow-visible' : 'overflow-y-auto'}`}>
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
                    <div className="flex flex-col border border-gray-200 rounded-1 no-boder" data-testid="closed-trades-container">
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
          <div className="absolute bg-black w-screen h-screen top-0 left-0 z-50 opacity-35"></div>
          <svg className="w-16 h-16 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-51" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><radialGradient id="a11" cx=".66" fx=".66" cy=".3125" fy=".3125" gradientTransform="scale(1.5)"><stop offset="0" stop-color="#FFFFFF"></stop><stop offset=".3" stop-color="#FFFFFF" stop-opacity=".9"></stop><stop offset=".6" stop-color="#FFFFFF" stop-opacity=".6"></stop><stop offset=".8" stop-color="#FFFFFF" stop-opacity=".3"></stop><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"></stop></radialGradient><circle transform-origin="center" fill="none" stroke="url(#a11)" stroke-width="15" stroke-linecap="round" stroke-dasharray="200 1000" stroke-dashoffset="0" cx="100" cy="100" r="70"><animateTransform type="rotate" attributeName="transform" calcMode="spline" dur="2" values="360;0" keyTimes="0;1" keySplines="0 0 1 1" repeatCount="indefinite"></animateTransform></circle><circle transform-origin="center" fill="none" opacity=".2" stroke="#FFFFFF" stroke-width="15" stroke-linecap="round" cx="100" cy="100" r="70"></circle></svg>
        </div>
      )}
    </>
  )
}
export default AccountLiveMetriX