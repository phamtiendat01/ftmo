import React, { useEffect, useRef, useState } from 'react'
import Layout from 'Layout'
import './AccountLiveMetriX.scss'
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
// import domToPdf from 'dom-to-pdf';
import { Download } from 'lucide-react';
import { toCanvas } from "html-to-image"
import jsPDF from "jspdf";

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
  raw_trades: rawTradesProp[]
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
  const [closeTimeFrom, setCloseTimeFrom] = useState<string>('*')
  const [closeTimeTo, setCloseTimeTo] = useState<string>('*')
  const [isShowModalShare, setShowModalShare] = useState(false);
  const [mobileCurrentPage, setMobileCurrentPage] = useState(1);
  const [metaImg, setMetaImg] = useState<string | null>(null);
  const [shareIDImage, setShareIDImage] = useState<number | null>(null);
  const [showChart1, setShowChart1] = useState<boolean>(false)
  const [showChart2, setShowChart2] = useState<boolean>(false)
  const [showChart3, setShowChart3] = useState<boolean>(false)
  const [showChart4, setShowChart4] = useState<boolean>(false)
  const chartRef = useRef<BaselineChartHandle>(null);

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
      console.log('Image uploaded successfully:', uploadImageData);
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
    getMetaImg();
  }, [shareId]);

  const getData = async () => {

    // const res = await mixGetV2(`/${tradePlatform?.toLocaleLowerCase().replace('4', '5')}/page/live-metrix?account_number=${id}&close_time_from=${closeTimeFrom}&close_time_to=${closeTimeTo}`)
    // const res2 = await mixGetV2(`/${tradePlatform?.toLocaleLowerCase().replace('4', '5')}/live-trading?account_number=${id}`)
    const res2 = await mixGetV1(`/api/v1/live-trading?account_number=${id}`)

    if (res2.status) {
      setListData2(res2.data)

      const data1 = {
        "status": true,
          "data": {
          "current_page": 1,
            "data": [
              {
                "id": 75,
                "account_number": 9259692,
                "position_id": 527968807,
                "order_id": null,
                "equity": "123332.58000",
                "balance": "122887.33000",
                "profit": "330.00000",
                "time": "2025-09-07T20:35:05.000000Z",
                "order": null,
                "position": "{\"id\":527968807,\"symbol\":\"BTCUSD\",\"side\":\"Buy\",\"entry_time\":\"2025-09-07T14:18:30.805Z\",\"entry_price\":111128.38,\"stop_loss\":null,\"take_profit\":null,\"volume_units\":1,\"volume_lots\":1,\"pips\":33000,\"profit\":330}",
                "created_at": "2025-09-07T14:18:34.000000Z",
                "updated_at": "2025-09-08T07:35:05.000000Z"
              },
              {
                "id": 82,
                "account_number": 9259692,
                "position_id": 528064653,
                "order_id": null,
                "equity": "123332.58000",
                "balance": "122887.33000",
                "profit": "154.75000",
                "time": "2025-09-07T20:35:05.000000Z",
                "order": null,
                "position": "{\"id\":528064653,\"symbol\":\"BTCUSD\",\"side\":\"Buy\",\"entry_time\":\"2025-09-08T03:03:26.238Z\",\"entry_price\":111303.63,\"stop_loss\":null,\"take_profit\":null,\"volume_units\":1,\"volume_lots\":1,\"pips\":15475,\"profit\":154.75}",
                "created_at": "2025-09-08T03:03:28.000000Z",
                "updated_at": "2025-09-08T07:35:05.000000Z"
              },
              {
                "id": 84,
                "account_number": 9259692,
                "position_id": 528064783,
                "order_id": null,
                "equity": "123332.58000",
                "balance": "122887.33000",
                "profit": "-298.00000",
                "time": "2025-09-07T20:35:05.000000Z",
                "order": null,
                "position": "{\"id\":528064783,\"symbol\":\"BTCUSD\",\"side\":\"Sell\",\"entry_time\":\"2025-09-08T03:04:10.868Z\",\"entry_price\":111172.38,\"stop_loss\":null,\"take_profit\":null,\"volume_units\":1,\"volume_lots\":1,\"pips\":-29800,\"profit\":-298}",
                "created_at": "2025-09-08T03:04:13.000000Z",
                "updated_at": "2025-09-08T07:35:05.000000Z"
              },
              {
                "id": 85,
                "account_number": 9259692,
                "position_id": 528064851,
                "order_id": null,
                "equity": "123332.58000",
                "balance": "122887.33000",
                "profit": "258.50000",
                "time": "2025-09-07T20:35:05.000000Z",
                "order": null,
                "position": "{\"id\":528064851,\"symbol\":\"BTCUSD\",\"side\":\"Buy\",\"entry_time\":\"2025-09-08T03:04:23.299Z\",\"entry_price\":111199.88,\"stop_loss\":null,\"take_profit\":null,\"volume_units\":1,\"volume_lots\":1,\"pips\":25850,\"profit\":258.5}",
                "created_at": "2025-09-08T03:04:25.000000Z",
                "updated_at": "2025-09-08T07:35:05.000000Z"
              }
            ],
              "first_page_url": "https://ftmo-real-api.buso.asia/api/v1/live-trading?page=1",
                "from": 1,
                  "last_page": 1,
                    "last_page_url": "https://ftmo-real-api.buso.asia/api/v1/live-trading?page=1",
                      "links": [
                        {
                          "url": null,
                          "label": "&laquo; Previous",
                          "active": false
                        },
                        {
                          "url": "https://ftmo-real-api.buso.asia/api/v1/live-trading?page=1",
                          "label": "1",
                          "active": true
                        },
                        {
                          "url": null,
                          "label": "Next &raquo;",
                          "active": false
                        }
                      ],
                        "next_page_url": null,
                          "path": "https://ftmo-real-api.buso.asia/api/v1/live-trading",
                            "per_page": 20,
                              "prev_page_url": null,
                                "to": 4,
                                  "total": 4
        },
        "msg": ""
      }

      const dataHandled = data1?.data?.data?.map((item: any) => ({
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

    const res3 = await mixGetV1(`/api/v1/be/trade-history/reports?account_number=${id}`)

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
            Trading Statistics
          </p>
        </div>
      ),
      children: (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 w-full">
          <div className="px-2 pb-2 md:px-3 w-full">
            <div className="flex justify-between items-center rounded-lg bg-white px-3 py-3 shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 font-medium">Balance</div>
              <div className="text-sm font-semibold text-green-600">
                {listDataChart ? `$${Number(listDataChart.params.balance_size).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : 'N/A'}
              </div>
            </div>
          </div>
          <div className="px-2 pb-2 md:px-3 w-full">
            <div className="flex justify-between items-center rounded-lg bg-white px-3 py-3 shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 font-medium">Avg Trades</div>
              <div className="text-sm font-semibold text-blue-600">
                {listDataChart ? Number(listDataChart.params.avg_trades) : 'N/A'}
              </div>
            </div>
          </div>
          <div className="px-2 pb-2 md:px-3 w-full">
            <div className="flex justify-between items-center rounded-lg bg-white px-3 py-3 shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 font-medium">Win Rate</div>
              <div className="text-sm font-semibold text-green-600">
                {listDataChart ? `${(Number(listDataChart.params.winrate) * 100).toFixed(2)}%` : 'N/A'}
              </div>
            </div>
          </div>
          <div className="px-2 pb-2 md:px-3 w-full">
            <div className="flex justify-between items-center rounded-lg bg-white px-3 py-3 shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 font-medium">Avg Profitable</div>
              <div className="text-sm font-semibold text-green-600">
                {listDataChart ? `$${Number(listDataChart.params.avg_profitable).toFixed(2)}` : 'N/A'}
              </div>
            </div>
          </div>
          <div className="px-2 pb-2 md:px-3 w-full">
            <div className="flex justify-between items-center rounded-lg bg-white px-3 py-3 shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 font-medium">Avg Loss</div>
              <div className="text-sm font-semibold text-red-600">
                {listDataChart ? `$${Number(listDataChart.params.avg_loss).toFixed(2)}` : 'N/A'}
              </div>
            </div>
          </div>
          <div className="px-2 pb-2 md:px-3 w-full">
            <div className="flex justify-between items-center rounded-lg bg-white px-3 py-3 shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 font-medium">Avg RRR</div>
              <div className="text-sm font-semibold text-green-600">
                {listDataChart ? Number(listDataChart.params.avg_rr).toFixed(2) : 'N/A'}
              </div>
            </div>
          </div>
          <div className="px-2 pb-2 md:px-3 w-full">
            <div className="flex justify-between items-center rounded-lg bg-white px-3 py-3 shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 font-medium">Avg Risk %</div>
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

    try {
      const element = document.getElementById("chart-pdf");
      if (!element) return;

      // render ra canvas
      const canvas = await toCanvas(element, { cacheBust: true, useCORS: true });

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
        <div className='_tw' ref={printRef}>
          <div id="chart-pdf">
            <div className="_breadcrumbContainer_x7nfb_3 mb-6 mr-0 sm:mx-0 flex justify-between items-center pdf-section">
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
                  <a href="/accounts-overview" className="text-labels-medium _link_x7nfb_12">Trader</a>
                </div>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <svg width="7" height="17" viewBox="0 0 7 17" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="_divider_x7nfb_87"><path d="M6.348 0.783999L2.54 16.464H0.986L4.794 0.783999H6.348Z" fill="currentColor"></path></svg>
                  <a href="/accounts-overview" className="text-labels-medium _link_x7nfb_12">Overview of accounts</a>
                </div>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <svg width="7" height="17" viewBox="0 0 7 17" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="_divider_x7nfb_87"><path d="M6.348 0.783999L2.54 16.464H0.986L4.794 0.783999H6.348Z" fill="currentColor"></path></svg>
                  <a className="text-labels-medium _link_x7nfb_12 _activeLink_x7nfb_79">Account Live MetriX {id ? id : ''}</a>
                </div>
              </nav>

              {listData && <Button onClick={handleDownloadPdf} style={{ opacity: isDown ? '0.3' : '1', pointerEvents: isDown ? 'none' : 'all', cursor: isDown ? 'not-allowed' : 'pointer' }}><Download className="w-4 h-4" />Export PDF</Button>}
            </div>

            <div className='pdf-section'>
              <div className="rounded-1 bg-background-secondary border border-gray-200">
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
                            <h5 className="mb-0">Account MetriX {id}</h5>
                          </div>

                        </h5>
                      </div>
                      <div className="inline-flex items-center gap-2 w-[40%] float-end">
                        <p className="text-labels-small text-content-secondary m-0">
                          Time Fillter:
                        </p>
                        <DatePicker
                          placeholder='Start date'
                          onChange={
                            (date, dateString) => {
                              if (date) {
                                setCloseTimeFrom(date.format('YYYY-MM-DD'));
                              } else {
                                setCloseTimeFrom('*');
                              }
                              setCountSecond(10);
                            }
                          } />
                        <DatePicker
                          placeholder='End date'
                          onChange={
                            (date, dateString) => {
                              if (date) {
                                setCloseTimeTo(date.format('YYYY-MM-DD'));
                              } else {
                                setCloseTimeTo('*');
                              }
                              setCountSecond(10);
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
                        <h5 className="modal-title">Sharing</h5>
                        <button type="button" className="btn-close" onClick={() => setShowModalShare(false)}></button>
                      </div>
                      <div className="modal-body">
                        <div id="modal_share_loaded_body" className="pb-3">
                          <div>
                            <p>This page is private. You can publicly share it with other traders using link below.</p>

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
                                  Stop sharing
                                </button>
                              </div>
                            </form>
                          </div>

                          <hr className="share-modal__separator" />

                          <div className="share-modal__label mb-3">
                            Or share via:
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
                {/* <div className="relative">
              <div className="_noScrollbar_1hzrj_37 flex w-full snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth">
                <div className="ml-3 mr-3 flex gap-3 sm:ml-0 sm:mr-0">
                  <div className="mb-4 lg:mb-0">
                    <button
                      type="button"
                      className="_button_rcmwj_3 _size-medium_rcmwj_254 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 flex items-center whitespace-nowrap"
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4">
                        <g clipPath="url(#clip0_17_334)">
                          <path
                            d="M9.23676 12.6854L7.70405 7.23988C7.57944 6.80374 7.70405 6.34268 8.02804 6.0187L13.6978 0.348915C14.1713 -0.124606 14.9938 -0.124606 15.4548 0.348915L23.3302 8.2243C23.567 8.46106 23.6916 8.77259 23.6916 9.10904C23.6916 9.43303 23.5545 9.75702 23.3302 9.99378L17.6604 15.6636C17.4237 15.9003 17.0997 16.0249 16.7757 16.0249C16.6636 16.0249 16.5514 16.0125 16.4393 15.9751L11.0062 14.4424L7.00623 18.4424L8.3271 19.7632L6.57009 21.5203L5.23676 20.1994L4.52648 20.9097L5.84735 22.2305L4.09034 23.9875L1 20.9221L9.23676 12.6854ZM16.4143 13.3832L20.6885 9.10904L14.5826 2.99066L10.2959 7.2648L11.6417 12.0249L16.4143 13.3832Z"
                            fill="currentColor"
                          ></path>
                          <path
                            d="M15.3551 4.99689L18.6822 8.32399C19.0435 8.68536 19.0435 9.28349 18.6822 9.64486C18.4952 9.83178 18.2585 9.91901 18.0217 9.91901C17.785 9.91901 17.5482 9.83178 17.3613 9.64486L14.0342 6.31776C13.6728 5.95639 13.6728 5.35826 14.0342 4.99689C14.3956 4.63552 14.9937 4.62306 15.3551 4.99689Z"
                            fill="currentColor"
                          ></path>
                        </g>
                        <defs>
                          <clipPath id="clip0_17_334"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                        </defs>
                      </svg>
                      Credentials
                    </button>
                  </div>
                  <div>
                    <button type="button" className="_button_rcmwj_3 _size-medium_rcmwj_254 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 flex items-center whitespace-nowrap">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="_contactUsIcon_qo7w6_29">
                        <path
                          d="M14.3673 20.0368H10.5759C10.0729 20.0368 9.65567 19.6196 9.65567 19.1166C9.65567 18.6135 10.0729 18.1963 10.5759 18.1963H14.3673C14.8704 18.1963 15.2876 18.6135 15.2876 19.1166C15.2876 19.6196 14.8704 20.0368 14.3673 20.0368Z"
                          fill="currentColor"
                        ></path>
                        <path
                          d="M17.1166 24H7.82822C5.71779 24 4 22.2945 4 20.1841V3.82822C4 1.71779 5.71779 0 7.82822 0H17.1166C19.227 0 20.9448 1.71779 20.9448 3.82822V20.1718C20.9448 22.2945 19.227 24 17.1166 24ZM7.82822 2.45399C7.06748 2.45399 6.45399 3.06748 6.45399 3.82822V20.1718C6.45399 20.9325 7.06748 21.546 7.82822 21.546H17.1166C17.8773 21.546 18.4908 20.9325 18.4908 20.1718V3.82822C18.4908 3.06748 17.865 2.45399 17.1166 2.45399H7.82822Z"
                          fill="currentColor"
                        ></path>
                      </svg>
                      Contact us
                    </button>
                  </div>
                  <div>
                    <button type="button" className="_button_rcmwj_3 _size-medium_rcmwj_254 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 flex items-center whitespace-nowrap" onClick={() => getData()}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_22_216)">
                          <path
                            d="M20.5763 3.51314C16.0094 -1.17104 8.59438 -1.17104 4.02743 3.51314L2.50931 5.07024V0.115819H0V9.45844H9.10881V6.88472H4.27838L5.7965 5.32762C9.38482 1.64719 15.219 1.64719 18.7948 5.32762C22.3705 9.00804 22.3831 14.992 18.7948 18.6595C18.4435 19.0198 18.0671 19.3544 17.6656 19.6375L19.1335 21.7222C19.6354 21.3491 20.1121 20.9244 20.5638 20.474C25.1433 15.8155 25.1433 8.19732 20.5763 3.51314Z"
                            fill="currentColor"
                          ></path>
                          <path d="M3.11258 12.341L0.603264 12.4311C0.665997 14.3614 1.19293 16.2531 2.10883 17.926L4.29195 16.652C3.5768 15.3394 3.16276 13.8466 3.11258 12.341Z" fill="currentColor"></path>
                          <path d="M5.60904 18.4665L3.77726 20.2295L4.02816 20.4869C5.29537 21.7866 6.77586 22.7389 8.4571 23.3308L9.28517 20.8986C7.96779 20.4354 6.80097 19.6761 5.80979 18.6595L5.60904 18.4665Z" fill="currentColor"></path>
                          <path d="M11.4308 21.3877L11.1924 23.9485C11.5562 23.9871 11.9326 24 12.309 24C13.8271 24 15.3076 23.704 16.7003 23.1249L15.7593 20.7442C14.3917 21.3105 12.9113 21.5421 11.4308 21.3877Z" fill="currentColor"></path>
                        </g>
                        <defs>
                          <clipPath id="clip0_22_216"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                        </defs>
                      </svg>
                      Refresh
                    </button>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        setShowModalShare(true);
                        handleShare();
                      }}
                      className="_button_rcmwj_3 _size-medium_rcmwj_254 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 flex items-center whitespace-nowrap"
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-[16px] w-[16px]">
                        <g clipPath="url(#clip0_22_221)">
                          <path
                            d="M16.5691 20.6531H2.27598V9.0797H7.18072V6.80372H1.13799C0.512096 6.80372 0 7.31581 0 7.94171V21.791C0 22.4169 0.512096 22.929 1.13799 22.929H17.7071C18.333 22.929 18.8451 22.4169 18.8451 21.791V15.0883H16.5691V20.6531Z"
                            fill="currentColor"
                          ></path>
                          <path
                            d="M17.7297 7.93036H19.6416L16.6031 10.9688L18.2077 12.5734L24.0001 6.78099L18.2077 1L16.6031 2.60457L19.6416 5.643H17.7297C12.5291 5.643 8.29579 9.87632 8.29579 15.0769H10.5718C10.5604 11.1395 13.7809 7.93036 17.7297 7.93036Z"
                            fill="currentColor"
                          ></path>
                        </g>
                        <defs>
                          <clipPath id="clip0_22_221"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                        </defs>
                      </svg>
                      Share
                    </button>
                  </div>
                  <div>
                    <button type="button" className="_button_rcmwj_3 _size-medium_rcmwj_254 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 flex items-center whitespace-nowrap">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_6_2813)">
                          <path
                            d="M16.5823 9.14314L14.8471 7.4079L11.9926 10.2624L9.13814 7.40791L7.40291 9.14314L10.2574 11.9976L7.39423 14.8607L9.12946 16.596L11.9926 13.7328L14.8557 16.596L16.591 14.8607L13.7278 11.9976L16.5823 9.14314Z"
                            fill="currentColor"
                          ></path>
                          <path d="M2.45399 2.45399H8.04908V0H0V8.04908H2.45399V2.45399Z" fill="currentColor"></path>
                          <path d="M21.546 21.546H15.9509V24H24V15.9509H21.546V21.546Z" fill="currentColor"></path>
                          <path d="M2.45399 15.9509H0V24H8.04908V21.546H2.45399V15.9509Z" fill="currentColor"></path>
                          <path d="M15.9509 0V2.45399H21.546V8.04908H24V0H15.9509Z" fill="currentColor"></path>
                        </g>
                        <defs>
                          <clipPath id="clip0_6_2813"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                        </defs>
                      </svg>
                      Close account
                    </button>
                  </div>

                </div>
                <div className="_shadowRight_1hzrj_59 top-[-8px] bottom-[8px] xl:bottom-[-8px] bg-gradient-to-r from-transparent via-[rgba(244,244,244,0.8)_60%] to-[rgba(244,244,244,0.95)_85%]"></div>
              </div>
            </div> */}
              </div>
              <div className="_generalInfo_1na7g_22" data-testid="general-info-container">
                <div className="_sectionHeaderItem_1aplf_3 _showActionScrollTitle_1fok4_41 px-3 md:px-0">
                  <div className="_mainSectionContainer_1aplf_56">
                    <div className="_itemTitleWrapper_1aplf_32"><h6 className="_itemTitle_1aplf_17 text-headings-h6">Account</h6></div>
                    <div></div>
                  </div>
                </div>

                <div className="relative rounded-1 bg-background-secondary p-[12px] lg:p-[0px] border border-gray-200">
                  <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-lg">
                    <div className="_gradientWrapper_vdvau_18 _large_vdvau_3 bg-functional-success absolute right-[-50px] top-[-100px]"></div>
                  </div>
                  <div className="grid grid-cols-1 gap-[8px] rounded-lg lg:block">
                    <div className="_infoItem_1fok4_3">
                      <div className="_infoValue_1fok4_18 mb-1 text-labels-small text-content-tertiary lg:mb-0 lg:text-left lg:text-body-medium">Status:</div>
                      <div className="_infoValue_1fok4_18 flex justify-center text-buttons-large text-content-primary lg:justify-end lg:text-body-medium">Active</div>
                    </div>
                    <div className="h-px bg-separators-primary"></div>
                    <div className="_infoItem_1fok4_3">
                      <div className="_infoValue_1fok4_18 mb-1 text-labels-small text-content-tertiary lg:mb-0 lg:text-left lg:text-body-medium">Free Trial:</div>
                      <div className="_infoValue_1fok4_18 flex justify-center text-buttons-large text-content-primary lg:justify-end lg:text-body-medium">{id}</div>
                    </div>
                    <div className="h-px bg-separators-primary"></div>
                    <div className="_infoItem_1fok4_3">
                      <div className="_infoValue_1fok4_18 mb-1 text-labels-small text-content-tertiary lg:mb-0 lg:text-left lg:text-body-medium">Start:</div>
                      <div className="_infoValue_1fok4_18 flex justify-center text-buttons-large text-content-primary lg:justify-end lg:text-body-medium">
                        {listData?.start_time ? dayjs(listData.start_time).format('DD MMM YYYY HH:mm') : 'N/A'}
                        <Tooltip
                          title={
                            <span>
                              In your timezone:<br />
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
                      <div className="_infoValue_1fok4_18 mb-1 text-labels-small text-content-tertiary lg:mb-0 lg:text-left lg:text-body-medium">Account size:</div>
                      <div className="_infoValue_1fok4_18 flex justify-center text-buttons-large text-content-primary lg:justify-end lg:text-body-medium"><span>${Number(listData2?.balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></div>
                    </div>
                    <div className="h-px bg-separators-primary"></div>
                    <div className="_infoItem_1fok4_3">
                      <div className="_infoValue_1fok4_18 mb-1 text-labels-small text-content-tertiary lg:mb-0 lg:text-left lg:text-body-medium">Account Type:</div>
                      <div className="_infoValue_1fok4_18 flex justify-center text-buttons-large text-content-primary lg:justify-end lg:text-body-medium">LUMIR</div>
                    </div>
                    <div className="h-px bg-separators-primary"></div>
                    <div className="_infoItem_1fok4_3">
                      <div className="_infoValue_1fok4_18 mb-1 text-labels-small text-content-tertiary lg:mb-0 lg:text-left lg:text-body-medium">Platform ({tradePlatform}):</div>
                      <div className="_infoValue_1fok4_18 flex justify-center text-buttons-large text-content-primary lg:justify-end lg:text-body-medium">
                        <button type="button" className="_infoValue_1fok4_18 appearance-none border-none bg-transparent p-0 text-buttons-large text-content-primary hover:cursor-pointer xl:text-body-medium">Download</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="_currentResults_1na7g_18 lg:mr-3 xl:mr-4 xl:flex xl:flex-col">
                <div className="_sectionHeaderItem_1aplf_3 px-3 sm:px-0">
                  <div className="_mainSectionContainer_1aplf_56">
                    <div className="_itemTitleWrapper_1aplf_32"><h6 className="_itemTitle_1aplf_17 text-headings-h6">Current Results</h6></div>
                    <div></div>
                  </div>
                </div>
                <div className="_contentBoxTransitionWrapper_1aplf_90 _close_1aplf_106">
                  <div className="p-3 md:p-6"><div className="m-0 text-content-secondary"></div></div>
                </div>
                <div className="_chartContainer_1fqjh_3 bg-background-secondary border border-gray-200 xl:flex-grow" data-testid="final-lightweight-chart" data-sentry-component="CurrentResultsChartViewBase" data-sentry-source-file="CurrentResultsChartViewBase.tsx">
                  <div className="grid grid-cols-2 gap-2 md:grid-cols-3" data-testid="current-results-cards">
                    <div data-testid="balance-card" className="flex-grow">
                      <div className="align-center mb-2 flex items-baseline gap-2" data-testid="label">
                        <span className="truncate text-labels-medium text-content-secondary">Balance</span>
                        <Tooltip className="text-content-secondary" title="Số dư tài khoản là số tiền bạn gửi ban đầu và mọi khoản lãi hoặc lỗ từ các giao dich đã đóng.">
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
                        <span className="text-buttons-large text-content-primary"><span>${listData ? Number(listData.today_balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}</span></span>
                      </div>
                    </div>
                    <div data-testid="equity-card" className="flex-grow">
                      <div className="align-center mb-2 flex items-baseline gap-2" data-testid="label">
                        <span className="truncate text-labels-medium text-content-secondary">Equity</span>
                        <Tooltip className="text-content-secondary" title="Vốn chủ sở hữu là giá trị tính theo thời gian thực của chủ sở hữu">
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
                        <span className="text-buttons-large text-functional-success" style={{ color: listData && Number(listData.today_balance) < 0 ? '#FD3647' : '' }}><span>${listData ? Number(listData.today_balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}</span></span>
                      </div>
                    </div>
                    <div data-testid="todays-profit-card" className="flex-grow">
                      <div className="align-center mb-2 flex items-baseline gap-2" data-testid="label">
                        <span className="truncate text-labels-medium text-content-secondary">Unrealized PnL</span>
                        <Tooltip className="text-content-secondary" title="Giá trị thực cho biết lãi hoặc lỗ">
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
                        <span className="text-buttons-large text-functional-success" style={{ color: listData && Number(listData.net_profit_today) < 0 ? '#FD3647' : '' }}><span>{listData && Number(listData.net_profit_today) < 0 && '-'}${listData ? Number(listData.net_profit_today) >= 0 ? Number(listData.net_profit_today).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : Number(-Number(listData.net_profit_today)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}</span></span>
                      </div>
                    </div>
                  </div>
                  <div className="mb-6 mt-3 grid grid-cols-[1fr_1fr] items-end gap-2 md:grid-cols-[2fr_1fr_1fr]">
                    <div>
                      <div className="mb-2 truncate text-labels-medium text-content-secondary">Trading Objective Lines</div>
                      <div className="_switchContainer_1fqjh_76 h-[40px] rounded-lg bg-background-tertiary p-1" data-testid="switchContainer">
                        <div className={`_chip_1fqjh_85 ${!isShowLine ? '_moveRight_1fqjh_93' : ''}`}></div>
                        <div className={`z-1 inline w-[50%] select-none truncate text-center text-labels-medium ${isShowLine ? 'text-content-white' : 'text-content-tertiary'}`} onClick={() => setShowLine(true)}>On</div>
                        <div className={`z-1 inline w-[50%] select-none truncate text-center text-labels-medium ${!isShowLine ? 'text-content-white' : 'text-content-tertiary'}`} onClick={() => setShowLine(false)}>Off</div>
                      </div>
                    </div>
                    <div id="chart-toggle" data-sentry-component="PNLSelectComponent" data-sentry-source-file="PNLSelect.tsx">
                      <div className="mb-2 truncate text-labels-medium text-content-secondary">PnL Values</div>
                      <div className="css-oe4zih-container">
                        <div className="css-1evir0q-control" onClick={() => setShowSelectPnl(!isShowSelectPnl)}>
                          <div className="css-138nhis">
                            <div className="css-nfimb8-singleValue">Absolute</div>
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
                          <div className="one-option" onClick={() => setShowSelectPnl(!isShowSelectPnl)}>Absolute</div>
                          <div className="one-option" onClick={() => setShowSelectPnl(!isShowSelectPnl)}>Percentage</div>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="_button_rcmwj_3 _size-medium_rcmwj_254 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 col-span-2 inline truncate md:col-span-1 _fullWidth_rcmwj_278"
                    >
                      Zoom out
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
            <div className="_openTrades_1na7g_26 h-max pdf-section">
              <div className='h-max'>
                <div className="_sectionHeaderItem_1aplf_3 px-3 sm:px-0 h-max">
                  <div className="_mainSectionContainer_1aplf_56">
                    <div className="_itemTitleWrapper_1aplf_32">
                      <div className="relative flex size-4 items-center justify-center -mr-2">
                        <div className="_animation_unxb2_3 bg-symbol-badge-success-opacity absolute inset-0 rounded-full"></div>
                        <div className="bg-symbol-badge-success-full size-[4px] flex-shrink-0 rounded-full"></div>
                      </div>
                      <h6 className="_itemTitle_1aplf_17 text-headings-h6">Open trades</h6>
                    </div>
                    <div></div>
                  </div>
                </div>
                <div className="_contentBoxTransitionWrapper_1aplf_90 _close_1aplf_106">
                  <div className="p-3 md:p-6"><div className="m-0 text-content-secondary"></div></div>
                </div>
                <div>
                  <div className="rounded-b-none">
                    <table className="_table_11ccc_13 dn-1400">
                      <thead>
                        <tr>
                          <th colSpan={1} style={{ width: '100px', minWidth: '100px', maxWidth: '104px' }}>
                            <div className="select-none text-headings-headline text-content-tertiary">Command</div>
                          </th>
                          <th colSpan={1} style={{ width: '112px', minWidth: '112px', maxWidth: '112px' }}>
                            <div className="select-none text-headings-headline text-content-tertiary">Open</div>
                          </th>
                          <th colSpan={1} style={{ width: '80px', minWidth: '80px', maxWidth: '80px' }}>
                            <div className="select-none text-headings-headline text-content-tertiary">Volume</div>
                          </th>
                          <th colSpan={1} style={{ width: '120px', minWidth: '110px', maxWidth: '120px' }}>
                            <div className="select-none text-headings-headline text-content-tertiary">Code</div>
                          </th>
                          <th colSpan={1} style={{ width: '216px', minWidth: '200px', maxWidth: '216px' }}>
                            <div className="select-none text-headings-headline text-content-tertiary">PnL</div>
                          </th>
                          <th colSpan={1} style={{ width: '100px', minWidth: '100px', maxWidth: '100px' }}>
                            <div className="select-none text-headings-headline text-content-tertiary">Pips</div>
                          </th>
                          <th colSpan={1} style={{ width: '132px', minWidth: '132px', maxWidth: '132px' }}>
                            <div className="select-none text-headings-headline text-content-tertiary">Duration</div>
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
                  <div className="_paginationWrapper_f7gul_3">
                    <div className="_totalTrades_f7gul_42">Total open trades: {listData2?.positions?.length}</div>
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
            <div className="_contentBoxTransitionWrapper_1aplf_90 _close_1aplf_106 pdf-section">
              <div className="p-3 md:p-6"><div className="m-0 text-content-secondary"></div></div>
            </div>
            {/* Trading Statistics Section */}
            {listData && (
              <div className="bg-background-secondary rounded-1 mt-6 p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-6">
                  <h3 className="text-headings-h6 text-content-primary">Trading Statistics Overview</h3>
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
                        <p className="text-sm text-gray-600 whitespace-nowrap">Equity</p>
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
                        <p className="text-sm text-gray-600 whitespace-nowrap">Balance</p>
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
                        <p className="text-sm text-gray-600 whitespace-nowrap">Total Trades</p>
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
                        <p className="text-sm text-gray-600 whitespace-nowrap">Win Rate</p>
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
                        <p className="text-sm text-gray-600 whitespace-nowrap">Profit Factor</p>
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
                        <p className="text-sm text-gray-600 whitespace-nowrap">Net Profit</p>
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
                        <p className="text-sm text-gray-600 whitespace-nowrap">Gross Profit</p>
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
                        <p className="text-sm text-gray-600 whitespace-nowrap">Total Fees</p>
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
                        <p className="text-sm text-gray-600 whitespace-nowrap">Profitable Trades</p>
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
                        <p className="text-sm text-gray-600 whitespace-nowrap">Losing Trades</p>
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
                        <p className="text-sm text-gray-600 whitespace-nowrap">Lots</p>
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
                        <p className="text-sm text-gray-600 whitespace-nowrap">Sharpe Ratio</p>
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
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Consistency Score</h4>
                    <div className="flex items-center justify-between">
                      <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
                        <span className="text-lg font-bold text-emerald-800">
                          {((listData.consistency_score || 0) * 100).toFixed(0)}%
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500">Performance</p>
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
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Risk Metrics</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 whitespace-nowrap">Max Loss:</span>
                        <span className="font-medium text-red-600">
                          ${Math.abs(Number(listData.max_loss || 0)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 whitespace-nowrap">Max Daily Loss:</span>
                        <span className="font-medium text-red-600">
                          ${Math.abs(Number(listData.max_daily_loss || 0)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 whitespace-nowrap">Expectancy:</span>
                        <span className={`font-medium ${Number(listData.expectancy || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          ${Number(listData.expectancy || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Trading Summary</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 whitespace-nowrap">Trading Days:</span>
                        <span className="font-medium text-gray-900">{listData.count_trading_days || 0}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 whitespace-nowrap">Avg Profit Per Trade:</span>
                        <span className="font-medium text-green-600">
                          ${Number(listData.performance_summary?.avg_profit_per_trade || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 whitespace-nowrap">Avg Profit:</span>
                        <span className="font-medium text-green-600">
                          ${Number(listData.mean_profitable || listData.performance_summary?.avg_profit_per_win || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 whitespace-nowrap">Avg Loss:</span>
                        <span className="font-medium text-red-600">
                          ${Math.abs(Number(listData.mean_loss || listData.performance_summary?.avg_loss_per_loss || 0)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Trade Performance</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 whitespace-nowrap">Best Trade:</span>
                        <span className="font-medium text-green-600">
                          ${Number(listData.performance_summary?.best_trade.profit || listData.performance_summary?.best_trade?.profit || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 whitespace-nowrap">Worst Trade:</span>
                        <span className="font-medium text-red-600">
                          ${Math.abs(Number(listData.performance_summary?.worst_trade.loss || listData.performance_summary?.worst_trade?.loss || 0)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 whitespace-nowrap">Avg RRR:</span>
                        <span className="font-medium text-blue-600">
                          {Number(listData.mean_RRR || 0).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Advanced Metrics</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 whitespace-nowrap">Sharpe Ratio:</span>
                        <span className="font-medium text-violet-600">
                          {Number(listData.sharpe_ratio || 0).toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 whitespace-nowrap">Profit Factor:</span>
                        <span className="font-medium text-blue-600">
                          {Number(listData.profit_factor || 0).toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 whitespace-nowrap">Total Lots:</span>
                        <span className="font-medium text-yellow-600">
                          {Number(listData.sum_volume || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-200">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Financial Summary</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 whitespace-nowrap">Gross Profit:</span>
                        <span className="font-medium text-green-600">
                          ${Number(listData.performance_summary?.gross_profit || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 whitespace-nowrap">Total Fees:</span>
                        <span className="font-medium text-red-600">
                          ${Number(listData.performance_summary?.total_fees || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 whitespace-nowrap">Net Profit:</span>
                        <span className={`font-medium ${Number(listData.sum_net_profit || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          ${Number(listData.sum_net_profit || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="d-flex column-767 p-6 bg-background-secondary rounded-1 border border-gray-200" style={{ marginTop: '20px' }}>
              <div className="_consistencyScore_1l4jq_3 _consistency_1na7g_38 mt-4 md:mr-4 lg:mt-0 border border-gray-200" data-sentry-component="ConsistencyScore" data-sentry-source-file="ConsistencyScore.tsx">
                <div className="_consistencyScoreContent_1l4jq_12">
                  <div>
                    <div className="_consistencyScoreHeader_1l4jq_19" data-sentry-component="ScoreHeader" data-sentry-source-file="ScoreHeader.tsx">
                      <h6 className="mb-0 text-headings-h6">Consistency Score</h6>
                      <div className="_consistencyScoreTooltip_1l4jq_100">
                        <Tooltip title="Điểm bền vững là một chỉ số đo lường hiệu suất giao dịch của bạn. Nó phản ánh khả năng của bạn trong việc duy trì lợi nhuận ổn định qua thời gian.">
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
                <h6 className="m-0 rounded-lg p-3 pb-1 text-headings-h6 md:p-4">Objectives</h6>
                <table className="_table_11ccc_13 _tradingObjectivesTable_13r60_4">
                  <thead>
                    <tr>
                      <th colSpan={1} style={{ width: 280, minWidth: 20, maxWidth: Number.MAX_VALUE }}>
                        <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">
                          <div className="text-headings-headline text-content-secondary">Trading Objectives</div>
                        </div>
                      </th>
                      <th colSpan={1} style={{ width: 150, minWidth: 20, maxWidth: Number.MAX_VALUE }}>
                        <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx"><div className="text-headings-headline text-content-secondary">Result</div></div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="cursor-pointer" data-testid="trading-objectives-minTradingDays">
                      <td tabIndex={0} style={{ width: 280, minWidth: 20, maxWidth: 9.0072e15 }}><div className="text-body-small text-content-active md:text-body-medium">Today's permitted loss</div></td>
                      <td tabIndex={1} style={{ width: 150, minWidth: 20, maxWidth: 9.0072e15 }}><div className="text-body-small text-content-secondary md:text-body-medium md:text-content-primary">
                        {listData && <span>${Number(listData.today_permitted_loss).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>}
                      </div>
                      </td>

                    </tr>
                    <tr className="cursor-pointer" data-testid="trading-objectives-maxDailyLoss">
                      <td tabIndex={0} style={{ width: '280px', minWidth: '20px', maxWidth: '9.0072e15px' }}>
                        <div className="text-body-small text-content-active md:text-body-medium">Max permitted loss </div>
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
                        <div className="text-body-small text-content-active md:text-body-medium">Today's profit </div>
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
            {showChart1 && listData?.behavioral_analysis && (
              <div className="grid grid-cols-1 md:grid-cols-2 mt-6 gap-6">
                {/* Behavioral Analysis Section */}
                <div className="bg-background-secondary rounded-1 p-6 border border-gray-200">
                  <div className="flex items-center gap-3 mb-4">
                    <h3 className="text-headings-h6 text-content-primary">Behavioral Analysis</h3>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                      <span className="text-gray-700 font-medium whitespace-nowrap">Rapid Fire Trades</span>
                      <span className="text-blue-600 font-semibold">{listData.behavioral_analysis.rapid_fire_trades || 0}</span>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                      <span className="text-gray-700 font-medium whitespace-nowrap">Revenge Trades</span>
                      <span className="text-red-600 font-semibold">{listData.behavioral_analysis.revenge_trades || 0}</span>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                      <span className="text-gray-700 font-medium whitespace-nowrap">Max Consecutive Wins</span>
                      <span className="text-green-600 font-semibold">{listData.behavioral_analysis.max_consecutive_wins || 0}</span>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                      <span className="text-gray-700 font-medium whitespace-nowrap">Max Consecutive Losses</span>
                      <span className="text-red-600 font-semibold">{listData.behavioral_analysis.max_consecutive_losses || 0}</span>
                    </div>
                  </div>

                  {/* Behavioral Flags */}
                  {listData && listData.behavioral_analysis.behavioral_flags && (
                    <div className="mt-4">
                      <h4 className="text-lg font-semibold text-gray-800 mb-3">Behavioral Flags</h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${listData.behavioral_analysis.behavioral_flags.high_frequency_trading ? 'bg-red-500' : 'bg-green-500'}`}></div>
                          <span className="text-sm text-gray-700 whitespace-nowrap">High Frequency Trading</span>
                          <span className={`ml-auto text-xs px-2 py-1 rounded-full ${listData.behavioral_analysis.behavioral_flags.high_frequency_trading ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                            {listData.behavioral_analysis.behavioral_flags.high_frequency_trading ? 'Yes' : 'No'}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${listData.behavioral_analysis.behavioral_flags.revenge_trading_detected ? 'bg-red-500' : 'bg-green-500'}`}></div>
                          <span className="text-sm text-gray-700 whitespace-nowrap">Revenge Trading Detected</span>
                          <span className={`ml-auto text-xs px-2 py-1 rounded-full ${listData.behavioral_analysis.behavioral_flags.revenge_trading_detected ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                            {listData.behavioral_analysis.behavioral_flags.revenge_trading_detected ? 'Yes' : 'No'}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${listData.behavioral_analysis.behavioral_flags.long_losing_streaks ? 'bg-red-500' : 'bg-green-500'}`}></div>
                          <span className="text-sm text-gray-700 whitespace-nowrap">Long Losing Streaks</span>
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
                  <div className="bg-background-secondary rounded-1 p-6 border border-gray-200">
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-headings-h6 text-content-primary">Risk Management</h3>
                    </div>

                    {listData && <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                        <span className="text-gray-700 font-medium whitespace-nowrap">Profit Factor</span>
                        <span className="text-green-600 font-semibold">
                          {listData.risk_management ? Number(listData.risk_management.profit_factor).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                        <span className="text-gray-700 font-medium whitespace-nowrap">Expectancy</span>
                        <span className={`font-semibold ${listData.risk_management && Number(listData.risk_management.expectancy) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {listData.risk_management ? Number(listData.risk_management.expectancy).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                        <span className="text-gray-700 font-medium whitespace-nowrap">Max Drawdown</span>
                        <span className="text-red-600 font-semibold">
                          {listData.risk_management ? Number(listData.risk_management.max_drawdown).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                        <span className="text-gray-700 font-medium whitespace-nowrap">Max Drawdown %</span>
                        <span className="text-red-600 font-semibold">
                          {listData.risk_management ? Number(listData.risk_management.max_drawdown_percent).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}%
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                        <span className="text-gray-700 font-medium whitespace-nowrap">Average Volume</span>
                        <span className="text-blue-600 font-semibold">
                          {listData.risk_management ? Number(listData.risk_management.average_volume).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                        <span className="text-gray-700 font-medium whitespace-nowrap">Max Volume</span>
                        <span className="text-blue-600 font-semibold">
                          {listData.risk_management?.max_volume ? Number(listData.risk_management.max_volume).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                        <span className="text-gray-700 font-medium whitespace-nowrap">Min Volume</span>
                        <span className="text-blue-600 font-semibold">
                          {listData.risk_management?.min_volume ? Number(listData.risk_management.min_volume).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}
                        </span>
                      </div>
                    </div>}
                    {/* Risk Sub-metrics */}
                    {listData?.risk_management?.rick_metrics && (
                      <div className="mt-4">
                        <h4 className="text-lg font-semibold text-gray-800 mb-3">Risk Sub-metrics</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center p-2 bg-white rounded-lg shadow-sm">
                            <span className="text-sm text-gray-700 whitespace-nowrap">Largest Loss</span>
                            <span className="text-red-600 font-semibold text-sm">
                              ${Number(listData.risk_management.rick_metrics.largest_loss).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                          </div>

                          <div className="flex justify-between items-center p-2 bg-white rounded-lg shadow-sm">
                            <span className="text-sm text-gray-700 whitespace-nowrap">Largest Win</span>
                            <span className="text-green-600 font-semibold text-sm">
                              ${Number(listData.risk_management.rick_metrics.largest_win).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                          </div>

                          <div className="flex justify-between items-center p-2 bg-white rounded-lg shadow-sm">
                            <span className="text-sm text-gray-700 whitespace-nowrap">Win/Loss Ratio</span>
                            <span className="text-blue-600 font-semibold text-sm">
                              {Number(listData.risk_management.rick_metrics.win_loss_ratio).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                          </div>

                          <div className="flex justify-between items-center p-2 bg-white rounded-lg shadow-sm">
                            <span className="text-sm text-gray-700 whitespace-nowrap">Drawdown Periods</span>
                            <span className="text-orange-600 font-semibold text-sm">
                              {listData.risk_management.rick_metrics.drawdown_periods}
                            </span>
                          </div>

                          <div className="flex justify-between items-center p-2 bg-white rounded-lg shadow-sm">
                            <span className="text-sm text-gray-700 whitespace-nowrap">Avg Drawdown Duration</span>
                            <span className="text-orange-600 font-semibold text-sm">
                              {Number(listData.risk_management.rick_metrics.avg_drawdown_duration).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} days
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

              </div>)}

            {listData?.intradays_strategy_performance && showChart2 && (
              <div className="bg-background-secondary rounded-1 mt-6 p-6 border border-gray-200 w-full pdf-section">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-headings-h6 text-content-primary">Intraday Strategy Performance</h3>
                </div>
                <PerformanceChart data={listData.intradays_strategy_performance} />
              </div>
            )}

            {/* Time Analysis Charts */}
            {listData?.time_analysis && showChart3 && (
              <div className="bg-background-secondary rounded-1 mt-6 p-6 border border-gray-200 w-full pdf-section">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-headings-h6 text-content-primary">Time-based Analysis</h3>
                </div>
                <DashboardCharts
                  monthlyAnalysis={listData.time_analysis.monthly_analysis}
                />
              </div>
            )}
            {listData?.time_analysis && showChart3 && (
              <div className="bg-background-secondary rounded-1 mt-6 p-6 border border-gray-200 pdf-section">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-headings-h6 text-content-primary">Time-based Analysis</h3>
                </div>
                <DashboardCharts2
                  dailyAnalysis={listData.time_analysis.daily_analysis}
                />
              </div>
            )}
            {listData?.time_analysis && showChart3 && (
              <div className="bg-background-secondary rounded-1 mt-6 p-6 border border-gray-200 pdf-section">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-headings-h6 text-content-primary">Time-based Analysis</h3>
                </div>
                <DashboardCharts3
                  hourlyAnalysis={listData.time_analysis.hourly_analysis}
                />
              </div>
            )}

            {/* Equity Curve Chart */}
            {listData?.raw_trades && showChart4 && (
              <div className="bg-background-secondary rounded-1 mt-6 p-6 border border-gray-200 pdf-section">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-headings-h6 text-content-primary">Equity Curve</h3>
                </div>
                <EquityCurve data={listData.raw_trades} />
              </div>
            )}

            <div className="bg-background-secondary pdf-section">
              <div className="_summary_1na7g_58 mt-3 md:mt-4 xl:mt-4 p-6">
                <div className="h-full w-full rounded bg-background-secondary" data-testid="daily-summary-container" data-sentry-component="DailySummary" data-sentry-source-file="DailySummary.tsx">
                  <div className="box-border flex max-h-[380px] min-h-[380px] w-full min-w-0 flex-col overflow-y-hidden rounded-1 border border-gray-200">
                    <div className="flex items-center justify-between p-4 pb-1">
                      <div className="flex items-center gap-1">
                        <h6 className="m-0 p-0 text-headings-h6">Daily Summary</h6>
                        <Tooltip className="text-content-secondary" title="Daily Summary shows your trading activity for each day, including the number of trades, total lots, and net result. Use this to track your daily performance and identify trading patterns or consistency.">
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
                      <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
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
                      </div>
                    </div>
                    <div className="overflow-y-auto bg-white-500">
                      <table className="_table_11ccc_13 _dailySummaryTable_v5c2k_3">
                        <thead>
                          <tr>
                            <th colSpan={1} style={{ width: 150, minWidth: 20, maxWidth: Number.MAX_VALUE }}>
                              <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">Date</div>
                            </th>
                            <th colSpan={1} style={{ width: '150px', minWidth: 20, maxWidth: 9.0072e15 }}>
                              <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">Trades</div>
                            </th>
                            <th colSpan={1} style={{ width: '150px', minWidth: '20px', maxWidth: '9.0072e15px' }}>
                              <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">Lots</div>
                            </th>
                            <th colSpan={1} style={{ width: '150px', minWidth: '20px', maxWidth: '9.0072e15px' }}>
                              <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx"><div className="text-right">Result</div></div>
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {dailySummary && dailySummary?.map((item, index: number) => (<tr key={index} className="">
                            <td style={{ width: 150, minWidth: 20, maxWidth: Number.MAX_VALUE }}>
                              <div className="w-[100px] text-content-active"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">{formatDateToDayMonthShort(item.date)}</span></div>
                            </td>
                            <td style={{ width: '150px', minWidth: '20px', maxWidth: 9.0072e15 }}><div className="text-labels-medium text-content-primary">{Number(item.trades).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div></td>
                            <td style={{ width: '150px', minWidth: '20px', maxWidth: 9.0072e15 }}><div className="text-labels-medium text-content-primary">{Number(item.lots).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div></td>
                            <td style={{ width: '150px', minWidth: 20, maxWidth: 9.0072e15 }}>
                              <div className={`text-right text-labels-medium font-semibold ${Number(item.result) < 0 ? 'text-functional-danger' : 'text-functional-success'}`}><span>{Number(item.result) < 0 && '-'}${Number(item.result) < 0 ? (Number(item.result) * -1).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : Number(item.result).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></div>
                            </td>
                          </tr>))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="_closedTrades_1na7g_30 rounded-lg pdf-section" style={{ paddingTop: '20px' }}>
              <div role="radiogroup" aria-required="false" dir="ltr" aria-label="View density" data-sentry-element="RadioGroup.Root" data-sentry-source-file="ComponentsRootProvider.tsx" tabIndex={-1} style={{ outline: 'none' }}>
                <div dir="ltr" data-orientation="horizontal" data-sentry-element="Tabs.Root" data-sentry-source-file="ComponentsRootProvider.tsx">
                  <div role="group" dir="ltr" data-sentry-element="ToggleGroup.Root" data-sentry-source-file="ComponentsRootProvider.tsx" tabIndex={-1} style={{ outline: 'none' }}>
                    <div className="flex flex-col border border-gray-200 rounded-1" data-testid="closed-trades-container">
                      <div className="_contentBoxTransitionWrapper_1aplf_90 _close_1aplf_106">
                        <div className="p-3 md:p-6"><div className="m-0 text-content-secondary"></div></div>
                      </div>
                      <div className="border-0 border-b border-solid border-separators-primary bg-background-secondary">
                        <div className="_tabContainer_1dcxo_29" data-sentry-component="PrimaryItemTabs" data-sentry-source-file="PrimaryItemTabs.tsx">
                          <div className="_mainSectionContainer_1aplf_56">
                            <div className="_itemTitleWrapper_1aplf_32"><h6 className="_itemTitle_1aplf_17 text-headings-h6" style={{ paddingTop: '20px' }}>Trading journal</h6></div>
                            <div></div>
                          </div>
                          <div className="_tabListWrapper_1dcxo_65">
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
                          </div>
                        </div>
                      </div>
                      <div className="mb-3 xl:mb-0">
                        <div className="gap-3 bg-background-secondary px-3 py-3 md:px-6 _grid_15g01_3">
                          <div className="_area_sort_15g01_57 flex flex-col gap-1">
                            <div className="text-labels-small font-semibold text-content-tertiary">Sort by</div>
                            <div className="w-full css-dwi5zf-container" style={{ position: 'relative' }}>
                              <span id="react-select-47-live-region" className="css-7pg0cj-a11yText"></span><span aria-live="polite" aria-atomic="false" aria-relevant="additions text" role="log" className="css-7pg0cj-a11yText"></span>
                              <div className="css-vwm274-control py-4px" onClick={() => setShowSelectGDL(!isShowSelectGDL)}>
                                <div className="css-138nhis">
                                  <div className="css-ca5q89-singleValue">
                                    {
                                      sortBy === 'close_time_desc' ? 'Close Time Oldest to Newest' : sortBy === 'close_time_asc' ? 'Close Time Newest to Oldest' : 'Select Sort By'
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
                                }} style={{ fontSize: '10px' }}>Close Time Oldest to Newest</div>
                                <div className="one-option" onClick={() => {
                                  setShowSelectGDL(!isShowSelectGDL);
                                  setSortBy('close_time_asc');
                                }} style={{ fontSize: '10px' }}>Close Time Newest to Oldest</div>
                              </div>
                            </div>
                          </div>

                          <div className="_area_search_15g01_27 flex flex-col gap-1">
                            <div className="text-labels-small font-semibold text-content-tertiary">Search tickets or tags</div>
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
                                Export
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
                          <div style={{ maxHeight: '750px', overflowY: 'scroll' }}>
                            <table className="_table_11ccc_13">
                              <thead>
                                <tr>
                                  <th colSpan={1} style={{ width: '160px', minWidth: '160px' }}>
                                    <div className="select-none text-headings-headline text-content-tertiary">Close Time</div>
                                  </th>
                                  <th colSpan={1} style={{ width: '140px', minWidth: '120px' }}>
                                    <div className="select-none text-headings-headline text-content-tertiary">Symbol</div>
                                  </th>
                                  <th colSpan={1} style={{ width: '100px', minWidth: '90px' }}>
                                    <div className="select-none text-headings-headline text-content-tertiary">Side</div>
                                  </th>
                                  <th colSpan={1} style={{ width: '100px', minWidth: '90px' }}>
                                    <div className="select-none text-headings-headline text-content-tertiary">Volume</div>
                                  </th>
                                  <th colSpan={1} style={{ width: '140px', minWidth: '120px' }}>
                                    <div className="select-none text-headings-headline text-content-tertiary">Net Profit</div>
                                  </th>
                                  {/* <th colSpan={1} style={{ width: '120px', minWidth: '100px' }}>
                                <div className="select-none text-headings-headline text-content-tertiary">Commission</div>
                              </th>
                              <th colSpan={1} style={{ width: '120px', minWidth: '100px' }}>
                                <div className="select-none text-headings-headline text-content-tertiary">Swap</div>
                              </th> */}
                                  <th colSpan={1} style={{ width: '140px', minWidth: '120px' }}>
                                    <div className="select-none text-headings-headline text-content-tertiary">Gross Profit</div>
                                  </th>
                                  <th colSpan={1} style={{ width: '160px', minWidth: '140px' }}>
                                    <div className="select-none text-headings-headline text-content-tertiary">Balance After</div>
                                  </th>
                                  <th colSpan={1} style={{ width: '100px', minWidth: '90px' }}>
                                    <div className="select-none text-headings-headline text-content-tertiary">Pips</div>
                                  </th>
                                </tr>
                              </thead>
                              <tbody style={{ maxHeight: '1000px', overflowY: 'scroll' }}>
                                {
                                  listData?.journal_closed_trades?.sort(
                                    (a, b) => {
                                      if (sortBy === 'close_time_desc') {
                                        return new Date(b.opentime).getTime() - new Date(a.opentime).getTime();
                                      } else if (sortBy === 'close_time_asc') {
                                        return new Date(a.opentime).getTime() - new Date(b.opentime).getTime();
                                      }
                                      return 0;
                                    }
                                  ).filter((item: any) =>
                                    item.symbol?.toLowerCase().includes(searchTradingJounal.toLowerCase()) ||
                                    (Array.isArray(item.tags) && item.tags.some((tag: string) => tag?.toLowerCase().includes(searchTradingJounal.toLowerCase())) || item.history_id.toLowerCase().includes(searchTradingJounal.toLowerCase()))
                                  )?.map((item, index: number) => (<ClosedTradeItem key={index} data={item} />))
                                }
                              </tbody>
                            </table>
                          </div>
                          {/* <div className="_mobileContainer_nes5f_3" data-sentry-component="MobileList" data-sentry-source-file="MobileList.tsx">
                        <div>
                          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                            <div className="w-full">
                              <div className="item">
                                <div className="_card_1w24f_3" data-testid="open-trade-260227789" data-sentry-component="MobileCard" data-sentry-source-file="MobileCard.tsx">
                                  <div className="_titleRow_1w24f_13">
                                    <div className="w-full text-headings-headline text-content-primary">
                                      <div className="flex w-full items-center justify-between">
                                        <div>Transaction code <button type="button" className="max-w-[100px] truncate border-none bg-transparent p-0 text-content-primary text-headings-headline">260227789</button></div>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                                      <div className="_mobileLabelValueWrapper_16bu2_16">
                                        <span className="text-labels-tiny text-content-tertiary">Command:</span>
                                        <span className="text-labels-tiny" data-testid="open-trade-type">
                                          <div className="flex items-center capitalize _buyIcon_1le52_53" data-sentry-component="TradeTypeCell" data-sentry-source-file="TradeTypeCell.tsx">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-[12px] lg:size-[16px]" data-testid="buy-icon">
                                              <path d="M7.02833 2L7.02833 4.83487L17.1558 4.83487L2 20.0014L4.01134 22L19.1671 6.83345L19.1671 16.9823L22 16.9823L22 2L7.02833 2Z" fill="currentColor"></path>
                                            </svg>
                                            <span className="_buyIcon_1le52_53 ml-2 text-labels-tiny md:text-labels-medium">buy</span>
                                          </div>
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                  <div></div>
                                  <div>
                                    <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                                      <div className="_mobileLabelValueWrapper_16bu2_16"><span className="text-labels-tiny text-content-tertiary">Volume:</span><span className="text-labels-tiny" data-testid="open-trade-volume">0.01</span></div>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                                      <div className="_mobileLabelValueWrapper_16bu2_16"><span className="text-labels-tiny text-content-tertiary">Code:</span><span className="text-labels-tiny" data-testid="open-trade-symbol">AUDNZD</span></div>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="grip gap-1 border-0 border-b-[1px] border-solid border-separators-primary p-3">
                                      <span className="text-labels-medium text-content-secondary">PnL</span>
                                      <div className="flex items-center justify-center rounded-lg bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                        <span className="text-functional-success">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.07</span></span>
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="flex gap-2 p-3">
                                      <div className="w-full">
                                        <span className="text-labels-medium text-content-secondary">Pips</span>
                                        <div className="flex items-center justify-center rounded-lg bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                          <span className="text-functional-success">1.1</span>
                                        </div>
                                      </div>
                                      <div className="w-full">
                                        <span className="text-labels-medium text-content-secondary">Time</span>
                                        <div className="flex items-center justify-center rounded-lg bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                          <span><span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">13:43:06</span></span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  {isShowTrade && (
                                    <div className="m-3 mt-0">
                                      <div className="mb-3 rounded-lg bg-background-primary px-4 py-3 xl:py-6">
                                        <div className="_tradeSections_1jkqp_16">
                                          <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                            <div className="flex items-center gap-1 pb-[10px]">
                                              <span className="text-content-primary">
                                                <svg width="14" height="18" viewBox="0 0 14 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                  <path
                                                    d="M10.2991 7.9704H8.0574V4.89698H12.9426V2.84804H8.0574V0H5.9426V2.85828H3.70091C1.66012 2.85828 0 4.4667 0 6.44394C0 8.42117 1.66012 10.0296 3.70091 10.0296H5.9426V13.103H1.0574V15.152H5.9426V18H8.0574V15.152H10.2991C12.3399 15.152 14 13.5435 14 11.5663C14 9.58907 12.3399 7.9704 10.2991 7.9704ZM3.70091 7.9704C2.82326 7.9704 2.1148 7.28401 2.1148 6.43369C2.1148 5.58338 2.82326 4.89698 3.70091 4.89698H5.9426V7.9704H3.70091ZM10.2991 13.0928H8.0574V10.0194H10.2991C11.1767 10.0194 11.8852 10.7057 11.8852 11.5561C11.8852 12.4064 11.1767 13.0928 10.2991 13.0928Z"
                                                    fill="currentColor"
                                                  ></path>
                                                </svg>
                                              </span>
                                              <span className="text-headings-headline text-content-primary">Order closing price</span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Command</span><span className="flex-1 text-labels-small text-content-primary"><span className="text-content-primary">BUY</span></span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Open</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08045</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Close</span><span className="flex-1 text-labels-small text-content-primary"><span>-</span></span>
                                            </div>
                                            <div className="_currentSubSection_1jkqp_42">
                                              <div className="mb-2"><span>Show at</span></div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Bid</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08062</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Ask</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08072</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Spread</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">0,00010</span></span>
                                                </span>
                                              </div>
                                            </div>
                                          </div>
                                          <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                            <div className="flex items-center gap-1 pb-[10px]">
                                              <span className="text-content-primary">
                                                <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                  <path
                                                    d="M13.157 0H2.84297C1.27509 0 0 1.24233 0 2.76994V13.3067C0 13.6472 0.188902 13.9509 0.491146 14.1166L7.54663 17.8896C7.68831 17.9632 7.84888 18 8 18C8.16056 18 8.31169 17.9632 8.45336 17.8896L15.5089 14.1166C15.8111 13.9509 16 13.6472 16 13.3067V2.76994C16 1.24233 14.7249 0 13.157 0ZM14.111 12.773L8 16.0399L1.88902 12.773V2.76994C1.88902 2.2546 2.31405 1.84049 2.84297 1.84049H13.157C13.686 1.84049 14.111 2.2546 14.111 2.76994V12.773Z"
                                                    fill="currentColor"
                                                  ></path>
                                                </svg>
                                              </span>
                                              <span className="text-headings-headline text-content-primary">Transaction management</span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Cắt Lỗ</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,07575</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">SL Pips</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">-47.0</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Take Profit</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08289</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">TP Pips</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">24.4</span></span>
                                              </span>
                                            </div>
                                          </div>
                                          <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                            <div className="flex items-center gap-1 pb-[10px]">
                                              <span className="text-content-primary">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-check-circle" viewBox="0 0 16 16">
                                                  <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"></path>
                                                  <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05"></path>
                                                </svg>
                                              </span>
                                              <span className="text-headings-headline text-content-primary">Result</span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Gross profit</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.10</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Overnight fees</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.00</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Commission fee</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.00</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Net profit</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.10</span></span>
                                              </span>
                                            </div>
                                          </div>
                                          <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                            <div className="flex items-center gap-1 pb-[10px]">
                                              <span className="text-content-primary">
                                                <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                  <path
                                                    d="M13.2839 4.96012L14.074 3.95706L12.4839 2.86196L11.6444 3.92025C10.8345 3.53374 9.93576 3.26687 8.98762 3.15644V1.84049H11.4567V0H4.54319V1.84049H7.01232V3.15644C3.06172 3.61656 0 6.7454 0 10.546C0 14.6595 3.58517 18 7.99997 18C12.4148 18 15.9999 14.6595 15.9999 10.546C16.0098 8.31902 14.953 6.32209 13.2839 4.96012ZM8.00984 16.1595C4.69134 16.1595 1.98518 13.638 1.98518 10.546C1.98518 7.45399 4.69134 4.93252 8.00984 4.93252C11.3283 4.93252 14.0345 7.45399 14.0345 10.546C14.0345 13.6472 11.3283 16.1595 8.00984 16.1595Z"
                                                    fill="currentColor"
                                                  ></path>
                                                  <path d="M8.75003 9.85586V6.30371H7.26855V10.5552C7.26855 10.9325 7.60436 11.2454 8.00929 11.2454H12.5722V9.86506H8.75003V9.85586Z" fill="currentColor"></path>
                                                </svg>
                                              </span>
                                              <span className="text-headings-headline text-content-primary">Time</span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Open</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span>
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 03:43:48</span></span>
                                                </span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Đã đóng</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span><span>-</span></span>
                                              </span>
                                            </div>
                                          </div>
                                          <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                            <div className="flex items-center gap-1 pb-[10px]">
                                              <span className="text-content-primary">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
                                              <span className="text-headings-headline text-content-primary">Transaction statistics</span>
                                              <span data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
                                            </div>
                                            <div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">MAE pip</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">-18.0</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">MAE</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,07865</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Time MAE</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span>
                                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 09:50:01</span></span>
                                                  </span>
                                                </span>
                                              </div>
                                            </div>
                                            <div className="pt-[10px]">
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">MFE pip</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">4.0</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">MFE</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08085</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Time MFE</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span>
                                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 04:26:33</span></span>
                                                  </span>
                                                </span>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                  <div>
                                    <div className="border-0 border-t-[1px] border-solid border-separators-primary">
                                      <button type="button" className="flex w-full justify-center border-none bg-transparent py-2">
                                        <div className="_showMoreWrapper_1v83m_3" data-testid="show-more-wrapper" data-sentry-component="ShowMore" data-sentry-source-file="ShowMore.tsx">
                                          <span className="text-labels-small" onClick={() => setShowTrade(!isShowTrade)}> {isShowTrade ? "Hide" : "Show more"}</span>
                                          <span>
                                            <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={isShowTrade ? "_rotatedIcon_1v83m_14" : ""} data-sentry-element="ChevronDownIcon" data-sentry-source-file="ShowMore.tsx">
                                              <path fillRule="evenodd" clipRule="evenodd" d="M6.00005 4.53851L1.60976 0.5L0 1.98077L4.3903 6.01929L6 7.5L6.00005 7.50006L12.0001 1.98082L10.3903 0.500053L6.00005 4.53851Z" fill="currentColor"></path>
                                            </svg>
                                          </span>
                                        </div>
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="w-full">
                              <div className="item">
                                <div className="_card_1w24f_3" data-testid="open-trade-260227755" data-sentry-component="MobileCard" data-sentry-source-file="MobileCard.tsx">
                                  <div className="_titleRow_1w24f_13">
                                    <div className="w-full text-headings-headline text-content-primary">
                                      <div className="flex w-full items-center justify-between">
                                        <div>Transaction code <button type="button" className="max-w-[100px] truncate border-none bg-transparent p-0 text-content-primary text-headings-headline">260227755</button></div>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                                      <div className="_mobileLabelValueWrapper_16bu2_16">
                                        <span className="text-labels-tiny text-content-tertiary">Command:</span>
                                        <span className="text-labels-tiny" data-testid="open-trade-type">
                                          <div className="flex items-center capitalize _sellIcon_1le52_57" data-sentry-component="TradeTypeCell" data-sentry-source-file="TradeTypeCell.tsx">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-[12px] lg:size-[16px]" data-testid="sell-icon">
                                              <path d="M7.02833 22.0002L7.02833 19.1654L17.1558 19.1654L2 3.99883L4.01133 2.00024L19.1671 17.1668L19.1671 7.01796L22 7.01796L22 22.0002L7.02833 22.0002Z" fill="currentColor"></path>
                                            </svg>
                                            <span className="_sellIcon_1le52_57 ml-2 text-labels-tiny md:text-labels-medium">sell</span>
                                          </div>
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                  <div></div>
                                  <div>
                                    <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                                      <div className="_mobileLabelValueWrapper_16bu2_16"><span className="text-labels-tiny text-content-tertiary">Volume:</span><span className="text-labels-tiny" data-testid="open-trade-volume">0.01</span></div>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                                      <div className="_mobileLabelValueWrapper_16bu2_16"><span className="text-labels-tiny text-content-tertiary">Code:</span><span className="text-labels-tiny" data-testid="open-trade-symbol">GBPUSD</span></div>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="grip gap-1 border-0 border-b-[1px] border-solid border-separators-primary p-3">
                                      <span className="text-labels-medium text-content-secondary">PnL</span>
                                      <div className="flex items-center justify-center rounded-lg bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                        <span className="text-functional-danger">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>-$7.34</span></span>
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="flex gap-2 p-3">
                                      <div className="w-full">
                                        <span className="text-labels-medium text-content-secondary">Pips</span>
                                        <div className="flex items-center justify-center rounded-lg bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                          <span className="text-functional-danger">-73.4</span>
                                        </div>
                                      </div>
                                      <div className="w-full">
                                        <span className="text-labels-medium text-content-secondary">Time</span>
                                        <div className="flex items-center justify-center rounded-lg bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                          <span><span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">13:43:24</span></span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  {isShowTrade1 && (
                                    <div className="m-3 mt-0">
                                      <div className="mb-3 rounded-lg bg-background-primary px-4 py-3 xl:py-6">
                                        <div className="_tradeSections_1jkqp_16">
                                          <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                            <div className="flex items-center gap-1 pb-[10px]">
                                              <span className="text-content-primary">
                                                <svg width="14" height="18" viewBox="0 0 14 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                  <path
                                                    d="M10.2991 7.9704H8.0574V4.89698H12.9426V2.84804H8.0574V0H5.9426V2.85828H3.70091C1.66012 2.85828 0 4.4667 0 6.44394C0 8.42117 1.66012 10.0296 3.70091 10.0296H5.9426V13.103H1.0574V15.152H5.9426V18H8.0574V15.152H10.2991C12.3399 15.152 14 13.5435 14 11.5663C14 9.58907 12.3399 7.9704 10.2991 7.9704ZM3.70091 7.9704C2.82326 7.9704 2.1148 7.28401 2.1148 6.43369C2.1148 5.58338 2.82326 4.89698 3.70091 4.89698H5.9426V7.9704H3.70091ZM10.2991 13.0928H8.0574V10.0194H10.2991C11.1767 10.0194 11.8852 10.7057 11.8852 11.5561C11.8852 12.4064 11.1767 13.0928 10.2991 13.0928Z"
                                                    fill="currentColor"
                                                  ></path>
                                                </svg>
                                              </span>
                                              <span className="text-headings-headline text-content-primary">Order closing price</span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Command</span><span className="flex-1 text-labels-small text-content-primary"><span className="text-content-primary">BUY</span></span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Open</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08045</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Close</span><span className="flex-1 text-labels-small text-content-primary"><span>-</span></span>
                                            </div>
                                            <div className="_currentSubSection_1jkqp_42">
                                              <div className="mb-2"><span>Show at</span></div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Bid</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08062</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Ask</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08072</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Spread</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">0,00010</span></span>
                                                </span>
                                              </div>
                                            </div>
                                          </div>
                                          <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                            <div className="flex items-center gap-1 pb-[10px]">
                                              <span className="text-content-primary">
                                                <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                  <path
                                                    d="M13.157 0H2.84297C1.27509 0 0 1.24233 0 2.76994V13.3067C0 13.6472 0.188902 13.9509 0.491146 14.1166L7.54663 17.8896C7.68831 17.9632 7.84888 18 8 18C8.16056 18 8.31169 17.9632 8.45336 17.8896L15.5089 14.1166C15.8111 13.9509 16 13.6472 16 13.3067V2.76994C16 1.24233 14.7249 0 13.157 0ZM14.111 12.773L8 16.0399L1.88902 12.773V2.76994C1.88902 2.2546 2.31405 1.84049 2.84297 1.84049H13.157C13.686 1.84049 14.111 2.2546 14.111 2.76994V12.773Z"
                                                    fill="currentColor"
                                                  ></path>
                                                </svg>
                                              </span>
                                              <span className="text-headings-headline text-content-primary">Transaction management</span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Stop Loss</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,07575</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">SL Pips</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">-47.0</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Take Profit</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08289</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">TP Pips</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">24.4</span></span>
                                              </span>
                                            </div>
                                          </div>
                                          <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                            <div className="flex items-center gap-1 pb-[10px]">
                                              <span className="text-content-primary">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-check-circle" viewBox="0 0 16 16">
                                                  <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"></path>
                                                  <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05"></path>
                                                </svg>
                                              </span>
                                              <span className="text-headings-headline text-content-primary">Result</span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Gross profit</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.10</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Overnight fees</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.00</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Commission fee</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.00</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Net profit</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.10</span></span>
                                              </span>
                                            </div>
                                          </div>
                                          <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                            <div className="flex items-center gap-1 pb-[10px]">
                                              <span className="text-content-primary">
                                                <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                  <path
                                                    d="M13.2839 4.96012L14.074 3.95706L12.4839 2.86196L11.6444 3.92025C10.8345 3.53374 9.93576 3.26687 8.98762 3.15644V1.84049H11.4567V0H4.54319V1.84049H7.01232V3.15644C3.06172 3.61656 0 6.7454 0 10.546C0 14.6595 3.58517 18 7.99997 18C12.4148 18 15.9999 14.6595 15.9999 10.546C16.0098 8.31902 14.953 6.32209 13.2839 4.96012ZM8.00984 16.1595C4.69134 16.1595 1.98518 13.638 1.98518 10.546C1.98518 7.45399 4.69134 4.93252 8.00984 4.93252C11.3283 4.93252 14.0345 7.45399 14.0345 10.546C14.0345 13.6472 11.3283 16.1595 8.00984 16.1595Z"
                                                    fill="currentColor"
                                                  ></path>
                                                  <path d="M8.75003 9.85586V6.30371H7.26855V10.5552C7.26855 10.9325 7.60436 11.2454 8.00929 11.2454H12.5722V9.86506H8.75003V9.85586Z" fill="currentColor"></path>
                                                </svg>
                                              </span>
                                              <span className="text-headings-headline text-content-primary">Time</span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Open</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span>
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 03:43:48</span></span>
                                                </span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Đã đóng</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span><span>-</span></span>
                                              </span>
                                            </div>
                                          </div>
                                          <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                            <div className="flex items-center gap-1 pb-[10px]">
                                              <span className="text-content-primary">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
                                              <span className="text-headings-headline text-content-primary">Transaction statistics</span>
                                              <span data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
                                            </div>
                                            <div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">MAE pip</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">-18.0</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">MAE</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,07865</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Time MAE</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span>
                                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 09:50:01</span></span>
                                                  </span>
                                                </span>
                                              </div>
                                            </div>
                                            <div className="pt-[10px]">
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">MFE pip</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">4.0</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">MFE</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08085</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Time MFE</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span>
                                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 04:26:33</span></span>
                                                  </span>
                                                </span>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                  <div>
                                    <div className="border-0 border-t-[1px] border-solid border-separators-primary">
                                      <button type="button" className="flex w-full justify-center border-none bg-transparent py-2">
                                        <div className="_showMoreWrapper_1v83m_3" data-testid="show-more-wrapper" data-sentry-component="ShowMore" data-sentry-source-file="ShowMore.tsx">
                                          <span className="text-labels-small" onClick={() => setShowTrade1(!isShowTrade1)}> {isShowTrade1 ? "Hide" : "Show more"}</span>
                                          <span>
                                            <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={isShowTrade1 ? "_rotatedIcon_1v83m_14" : ""} data-sentry-element="ChevronDownIcon" data-sentry-source-file="ShowMore.tsx">
                                              <path fillRule="evenodd" clipRule="evenodd" d="M6.00005 4.53851L1.60976 0.5L0 1.98077L4.3903 6.01929L6 7.5L6.00005 7.50006L12.0001 1.98082L10.3903 0.500053L6.00005 4.53851Z" fill="currentColor"></path>
                                            </svg>
                                          </span>
                                        </div>
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div> */}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="_sectionHeaderItem_1aplf_3 _statsTitle_12n6c_62 px-6 sm:px-0 bg-background-secondary mt-4 pdf-section">
              <div className="_mainSectionContainer_1aplf_56">
                <div className="_itemTitleWrapper_1aplf_32"><h6 className="_itemTitle_1aplf_17 text-headings-h6 px-6">Economic Calendar</h6></div>
                <div></div>
              </div>
            </div>

            <div className="pdf-section">
              <CalanderApi />
            </div>
          </div>

          <div className="_portlet_pkebm_3 mt-6 p-6 text-center text-labels-medium uppercase text-content-tertiary pdf-section">
            THE VALUES IN THIS METRIX ARE INFORMATIVE ONLY. REAL-TIME TRADING VALUES CAN BE SEEN IN THE TRADING PLATFORM.
          </div>

          <div className="footer mb-5 mb-md-auto">
            <div className="row my-4 small">
              <div className="col-12 small text-center text-md-end mb-md-1 mb-2 fw-bold">
                <a href="#" id="ftmo-cookie-settings" className=""> Cookie settings </a>
                &nbsp;
                <a href="#" data-bs-toggle="modal" data-bs-target="#modal_privacy_policy">  Privacy policy </a>
                &nbsp;
                <a href="#" id="footer__link-terms-conditions">  Terms & Conditions </a>
              </div>

              <div className="col-12 small">
                <div className="col-12 small">
                  <p className="text-justify">
                    Disclaimer<br />

                    All information and features provided on this platform are intended solely for educational, behavioral analysis, and performance optimization purposes in the context of trading. BeQ Ops LUMIR is not a broker, financial advisor, or investment service provider, and does not offer or facilitate real-money trading or financial transactions.<br />

                    The platform delivers AI-powered behavioral tracking, risk monitoring, and discipline coaching tools to help traders and trading teams enhance their decision-making, consistency, and capital management skills in simulated or real-market environments.<br />

                    Nothing on this platform should be interpreted as investment advice, an offer to buy or sell any financial instrument, or a solicitation for capital.<br />

                    Access to this platform may be restricted in certain jurisdictions where its use could be considered contrary to local laws or regulations.<br />

                    BeQ Holdings does not accept deposits or manage funds on behalf of users.<br />

                    © 2025 BeQ Ops LUMIR — Behavioral Intelligence for Disciplined Trading.<br />
                    Built with clarity, integrity, and purpose.<br />
                    Version: LUMIR-1.0<br />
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