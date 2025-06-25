import React, { useState, useEffect, useRef } from 'react'
import Layout from 'Layout'
import './styles.scss'
import ChartLine from './ChartLine'
import { Tooltip, Input, Tag, Select, Space } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import type { InputRef } from 'antd';
import type { SelectProps } from 'antd';

const options: SelectProps['options'] = [];

const handleChange = (value: string[]) => {
  console.log(`selected ${value}`);
};

const AccountMetriX: React.FC = () => {
  const [isShowObjectives, setShowObjectives] = useState(false);
  const [isShowObjectives1, setShowObjectives1] = useState(false);
  const [isShowObjectives2, setShowObjectives2] = useState(false);
  const [isShowObjectives3, setShowObjectives3] = useState(false);
  const [isShowModalCalendar, setShowModalCalendar] = useState(false);
  const [isShowType, setShowType] = useState(false);
  const [isShowVolume, setShowVolume] = useState(false);
  const [isShowSymbol, setShowSymbol] = useState(false);
  const [isShowOneTrading, setShowOneTrading] = useState(false);
  const [isShowModalLink, setShowModalLink] = useState(false);

  const [tags, setTags] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef<InputRef>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleInputConfirm = () => {
    const newTag = inputValue.trim();
    if (newTag && !tags.includes(newTag)) {
      setTags([...tags, newTag]);
    }
    setInputValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleInputConfirm();
    }
  };

  const handleClose = (removedTag: string) => {
    setTags(tags.filter(tag => tag !== removedTag));
  };

  const handleShowModalCalendar = () => {
    setShowModalCalendar(!isShowModalCalendar);
  };

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const numBars = 5;
    const barWidth = 2;
    const spacing = 1;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Vẽ trục trái và dưới
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(1, 0);
      ctx.lineTo(1, height - 1);
      ctx.lineTo(width, height - 1);
      ctx.stroke();

      // Vẽ cột động
      for (let i = 0; i < numBars; i++) {
        const barHeight = Math.random() * (height - 3); // trừ 3 để không chạm trục
        const x = 2 + i * (barWidth + spacing);
        const y = height - 1 - barHeight;

        ctx.fillStyle = '#0781ef'; // màu xanh biểu thị tăng
        ctx.fillRect(x, y, barWidth, barHeight);
      }
    };

    const interval = setInterval(drawFrame, 300);

    return () => clearInterval(interval);
  }, []);

  const typeRef = useRef<HTMLDivElement>(null);
  const volumeRef = useRef<HTMLDivElement>(null);
  const symbolRef = useRef<HTMLDivElement>(null);

  const [checkedMap, setCheckedMap] = useState({
    buy: true,
    sell: false,
    AUDJPY: false,
    AUDUSD: false,
    EURUSD: false,
    GBPUSD: false,
    USDJPY: false,
  });

  const handleChange = (type: 'buy' | 'sell' | 'AUDJPY' | 'AUDUSD' | 'EURUSD' | 'GBPUSD' | 'USDJPY') => {
    setCheckedMap(prev => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  // ✅ Click outside to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        typeRef.current &&
        !typeRef.current.contains(e.target as Node)
        && volumeRef.current &&
        !volumeRef.current.contains(e.target as Node)
        && symbolRef.current &&
        !symbolRef.current.contains(e.target as Node)
      ) {
        setShowType(false);
        setShowVolume(false);
        setShowSymbol(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <Layout>
      <div className="account-metrix">
        <nav className="breadcrumb__container mb-3">
          <div className="breadcrumb__gradient breadcrumb__gradient--left" data-gradient="left" style={{ display: 'none' }}></div>
          <ul className="breadcrumb" data-breadcrumb-scroll-container="">
            <li className="breadcrumb-item"><a href="/accounts-overview">Trader</a></li>
            <li className="breadcrumb-item">
              <a href="/accounts-overview"> Accounts Overview </a>
            </li>
            <li className="breadcrumb-item active">
              Account MetriX 1510971109
            </li>
          </ul>
          <div className="breadcrumb__gradient breadcrumb__gradient--right" data-gradient="right" style={{ display: 'none' }}></div>
        </nav>

        <div className="portlet portlet--section-header">
          <i className="fi fi--line-chart fi--themed"></i>
          <h5 className="mb-0">Account MetriX 1510971109</h5>
        </div>

        <div className="actions-bar">
          <a className="actions-bar__link" href="#">
            <i className="fi fi--credentials fi--themed actions-bar__icon"></i>
            <span className="actions-bar__label"> Credentials </span>
          </a>

          <a className="actions-bar__link" href="#">
            <i className="fi fi--contact actions-bar__icon"></i>
            <span className="actions-bar__label">
              Contact us
            </span>
          </a>

          <a className="actions-bar__link metrix-refresh-button" href="#">
            <i className="fi fi--refresh actions-bar__icon"></i>
            <span className="actions-bar__label"> Refresh </span>
          </a>

          <a id="btnOpenShareModal" className="btn_open_share_modal actions-bar__link" href="#">
            <i className="fi fi--share actions-bar__icon"></i>
            <span className="actions-bar__label"> Share </span>
          </a>

          <a href="/account-live-metrics" id="liveMetrixButton" className="actions-bar__link">
            <canvas
              id="liveMetrixChartAnim"
              ref={canvasRef}
              width={16}
              height={16}
              style={{ backgroundColor: 'transparent' }}
              className="live-metrix-chart-animation actions-bar__icon"
            />
            <span className="actions-bar__label">Live MetriX</span>
          </a>

          <a className="actions-bar__link" href="#">
            <i className="fi fi--dashed-x-square actions-bar__icon"></i>
            <span className="actions-bar__label"> Close account </span>
          </a>
        </div>

        <div className="row">
          <div id="current-results" className="col-12 col-xl-8">
            <h6>Current Results</h6>
            <div className="portlet portlet--no-gutter" style={{ height: 'calc(100% - 60px)' }}>
              <div className="portlet__body p-4" style={{ position: 'relative' }}>
                <ChartLine />
              </div>
            </div>
          </div>

          <div className="col-lg-12 col-xl-4 d-flex align-items-stretch flex-column">
            <h6 id="metrix-summary-heading">Free Trial 1510971109</h6>
            <div className="portlet portlet--no-gutter pb-0 pt-0 w-100">
              <div className="portlet__body pt-0 h-100">
                <table className="ftmo-table w-100 table--stretched metrix__table-account">
                  <tbody>
                    <tr>
                      <td>Status</td>
                      <td className="text-end">
                        Active
                      </td>
                    </tr>
                    <tr>
                      <td>Start</td>
                      <td className="text-end">
                        20 Jun 2025
                        <Tooltip
                          title={<span>In your timezone:<br />GMT +07:00<br />20 Jun 2025 05:00:01</span>}
                          placement="top"
                          overlayInnerStyle={{ whiteSpace: 'pre-line' }}
                        >
                          <i
                            className="fi fi--timer fi--tooltip date__tooltip ms-1 cursor-pointer"
                            data-bs-toggle="tooltip"
                            data-bs-html="true"
                            data-bs-placement="top"
                            data-date-format="en_US"
                            data-prefix="In your timezone:"
                            data-original-time="2025-06-20 00:00:01"
                            data-bs-original-title="In your timezone:&lt;br&gt;GMT +07:00&lt;br /&gt;20 Jun 2025 05:00:01"
                          ></i>
                        </Tooltip>
                      </td>
                    </tr>
                    <tr>
                      <td>End</td>
                      <td className="text-end">
                        3 Jul 2025
                        <Tooltip
                          title={<span>In your timezone:<br />GMT +07:00<br />3 Jul 2025 04:59:59</span>}
                          placement="top"
                          overlayInnerStyle={{ whiteSpace: 'pre-line' }}
                        >
                          <i
                            className="fi fi--timer fi--tooltip date__tooltip ms-1 cursor-pointer"
                            data-bs-toggle="tooltip"
                            data-bs-html="true"
                            data-bs-placement="top"
                            data-date-format="en_US"
                            data-prefix="In your timezone:"
                            data-original-time="2025-07-03 23:59:59"
                            data-bs-original-title="In your timezone:&lt;br&gt;GMT +07:00&lt;br /&gt;4 Jul 2025 04:59:59"
                          ></i>
                        </Tooltip>
                      </td>
                    </tr>

                    <tr>
                      <td>Account Size</td>
                      <td className="text-end text-nowrap">
                        $10,000.00
                      </td>
                    </tr>
                    <tr>
                      <td>Account Type</td>
                      <td className="text-end">
                        FTMO
                      </td>
                    </tr>

                    <tr>
                      <td>Platform (MT5)</td>
                      <td className="text-end platform">
                        <a href="#platformsModal" className="choose-platform" role="button" data-bs-toggle="modal" data-bs-target="#platformsModal"> Download </a>
                      </td>
                    </tr>

                    <tr>
                      <td>Last updated</td>
                      <td className="text-end">
                        25 Jun 2025 05:23:55
                        <Tooltip
                          title={<span>In your timezone:<br />GMT +07:00<br />25 Jul 2025 04:59:59</span>}
                          placement="top"
                          overlayInnerStyle={{ whiteSpace: 'pre-line' }}
                        >
                          <i
                            className="fi fi--timer fi--tooltip date__tooltip ms-1 cursor-pointer"
                            data-bs-toggle="tooltip"
                            data-bs-html="true"
                            data-bs-placement="top"
                            data-date-format="en_US"
                            data-prefix="In your timezone:"
                            data-original-time="2025-06-25 05:23:55"
                            data-bs-original-title="In your timezone:&lt;br&gt;GMT +07:00&lt;br /&gt;25 Jun 2025 10:23:55"
                          ></i>
                        </Tooltip>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="portlet p-0 mt-3">
          <div className="portlet__body p-0">
            <table className="ftmo-table w-100 table--stretched d-none d-md-table" id="ticket">
              <thead>
                <tr>
                  <th colSpan={4} className="pb-2">
                    <h6 className="text-primary">
                      Current Results
                    </h6>
                  </th>
                </tr>

                <tr>
                  <th
                    className="cursor-pointer countdown__tooltip"
                    data-bs-html="true"
                    data-bs-placement="top"
                    data-date-format="en_US"
                    data-server-date="2025-06-25 05:24:00"
                    data-ticker-id="1"
                    data-bs-original-title="This value indicates the amount of permitted loss buffer you have on any given day, relative to the current equity of your account.&lt;br&gt;&lt;br&gt;Today's permitted loss will reset in &lt;span id='ticker-1'&gt;&lt;span&gt;"
                    data-reminder="64741"
                  >
                    <div className="d-flex align-items-center">Today's permitted loss
                      <Tooltip
                        title={<span>This value indicates the amount of permitted loss buffer you have on any given day, relative to the current equity of your account.</span>}
                        placement="top"
                        overlayInnerStyle={{ whiteSpace: 'pre-line' }}
                      >
                        <i className="bi bi-info-circle tooltip-icon"></i>
                      </Tooltip>
                    </div>
                  </th>
                  <th className="cursor-pointer" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="This value indicates the amount of permitted loss buffer you have in total, relative to the current equity of your account.">
                    <div className="d-flex align-items-center">Max permitted loss
                      <Tooltip
                        title={<span>This value indicates the amount of permitted loss buffer you have in total, relative to the current equity of your account.</span>}
                        placement="top"
                        overlayInnerStyle={{ whiteSpace: 'pre-line' }}
                      >
                        <i className="bi bi-info-circle tooltip-icon"></i>
                      </Tooltip>
                    </div>
                  </th>
                  <th className="cursor-pointer" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="This value shows your closed and floating P/L, as measured from the midnight CE(S)T.">
                    <div className="d-flex align-items-center">Today's profit
                      <Tooltip
                        title={<span>This value shows your closed and floating P/L, as measured from the midnight CE(S)T.</span>}
                        placement="top"
                        overlayInnerStyle={{ whiteSpace: 'pre-line' }}
                      >
                        <i className="bi bi-info-circle tooltip-icon"></i>
                      </Tooltip>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    $491.88
                  </td>
                  <td>
                    $982.72
                  </td>
                  <td>
                    -$8.12
                  </td>
                </tr>
              </tbody>
            </table>

            <table className="ftmo-table w-100 table--stretched d-md-none">
              <tbody>
                <tr>
                  <td colSpan={2} className="text-primary">
                    Current Results
                  </td>
                </tr>
                <tr>
                  <td>Today's permitted loss</td>
                  <td className="text-end">
                    $491.88
                  </td>
                </tr>
                <tr>
                  <td>Max permitted loss</td>
                  <td className="text-end">
                    $982.72
                  </td>
                </tr>

                <tr>
                  <td>Today's profit</td>
                  <td className="text-end">
                    -$8.12
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div id="consistency-block" className="mt-4">
          <div className="row">
            <div className="col-12" id="consistency_heading">
              <h6>
                <a href="#" target="_blank" rel="noreferrer">
                  <span data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="This value calculates the consistency of your trading based on the result of each trading day. A high value indicates more consistent trading.">
                    Consistency Score
                    <Tooltip
                      title={<span>This value calculates the consistency of your trading based on the result of each trading day. A high value indicates more consistent trading.</span>}
                      placement="top"
                      overlayInnerStyle={{ whiteSpace: 'pre-line' }}
                    >
                      <i className="bi bi-info-circle journal__tooltip-icon"></i>
                    </Tooltip>
                  </span>
                </a>
              </h6>
            </div>
          </div>
          <div className="portlet px-2">
            <div className="portlet__body pt-0">
              <div className="row">
                <div className="col-12">
                  <div id="consistencySlider" className="zone-slider mt-4">
                    <div className="zone-slider__zone-wrap">
                      <div className="zone-slider__zone zone-slider__zone--red">0 - 30 %</div>
                      <div className="zone-slider__zone zone-slider__zone--yellow">30 - 80 %</div>
                      <div className="zone-slider__zone zone-slider__zone--green">80 - 100 %</div>
                      <div id="sliderOverlay" className="zone-slider__overlay" style={{ left: '56.27%' }}></div>
                    </div>
                    <div
                      id="consistencyIndicator"
                      className="zone-slider__zone-indicator"
                      data-score-indicator-position="46.27"
                      style={{ left: '56.27%' }}
                    >
                      <div className="zone-slider__score">56&nbsp;%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="my-4">
          <div className="row">
            <div className="col-12" id="objectives_heading">
              <h6>Objectives</h6>
            </div>
          </div>
          <div className="trading-objectives portlet portlet--no-gutter py-0 w-100">
            <div className="portlet__body pt-0 h-100">
              <table className="ftmo-table w-100 table--stretched" id="table-trading-objectives">
                <thead>
                  <tr>
                    <td className="text--semi-bold">
                      Trading Objectives
                    </td>
                    <td className="text--semi-bold">
                      <span> Results </span>
                    </td>
                    <td className="text--semi-bold">
                      <span> Summary </span>
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr className={`row_toggle cursor-pointer ${isShowObjectives ? 'open' : ''}`} onClick={() => setShowObjectives(!isShowObjectives)}>
                    <td className="text-primary">
                      <strong>
                        <span className="plus-sign">{isShowObjectives ? '-' : '+'}</span>
                      </strong>
                      <span> Minimum 2 Trading Days </span>
                    </td>
                    <td>
                      <span className="text-nowrap"> 2 </span>
                    </td>
                    <td>
                      <span className="result-visual d-flex align-items-center">
                        <i className="fi fi--tick-success"></i>
                        <span className="ms-3">Passed</span>
                      </span>
                    </td>
                  </tr>
                  {isShowObjectives && (
                    <tr style={{}}>
                      <td colSpan={3} style={{ textAlign: 'center' }}>
                        <p>This value represents the number of your active trading days as measured in the CE(S)T timezone. <a href="https://www.ftmo.com/en/welcome/#minimum-trading-days" target="_blank" rel="noreferrer">Read more</a></p>
                        <div className="embed-responsive embed-responsive-16by9" style={{ display: 'flex', justifyContent: 'center' }}>
                          <iframe
                            className="embed-responsive-item"
                            src="https://www.youtube.com/embed/7QfRGZJbVc8/?wmode=opaque&amp;rel=0&amp;wmode=opaque&amp;rel=0"
                            title="Minimum Trading Days Explanation Video"
                            frameBorder="0"
                            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          ></iframe>
                        </div>
                      </td>
                    </tr>
                  )}
                  <tr className={`row_toggle cursor-pointer ${isShowObjectives1 ? 'open' : ''}`} onClick={() => setShowObjectives1(!isShowObjectives1)}>
                    <td className="text-primary">
                      <strong>
                        <span className="plus-sign">{isShowObjectives1 ? '-' : '+'}</span>
                      </strong>
                      <span> Max Daily Loss -$500 </span>
                    </td>
                    <td>
                      <span className="text-nowrap"> -$14.05 </span>
                      <span className="text-nowrap"> (-0.14%) </span>
                    </td>
                    <td>
                      <span className="result-visual d-flex align-items-center">
                        <i className="fi fi--tick-success"></i>
                        <span className="ms-3">Passing</span>
                      </span>
                    </td>
                  </tr>
                  {isShowObjectives1 && (
                    <tr style={{}}>
                      <td colSpan={3} style={{ textAlign: 'center' }}>
                        <p>This value represents the number of your active trading days as measured in the CE(S)T timezone. <a href="https://www.ftmo.com/en/welcome/#minimum-trading-days" target="_blank" rel="noreferrer">Read more</a></p>
                        <div className="embed-responsive embed-responsive-16by9" style={{ display: 'flex', justifyContent: 'center' }}>
                          <iframe
                            className="embed-responsive-item"
                            src="https://www.youtube.com/embed/7QfRGZJbVc8/?wmode=opaque&amp;rel=0&amp;wmode=opaque&amp;rel=0"
                            title="Minimum Trading Days Explanation Video"
                            frameBorder="0"
                            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          ></iframe>
                        </div>
                      </td>
                    </tr>
                  )}
                  <tr className={`row_toggle cursor-pointer ${isShowObjectives2 ? 'open' : ''}`} onClick={() => setShowObjectives2(!isShowObjectives2)}>
                    <td className="text-primary">
                      <strong>
                        <span className="plus-sign">{isShowObjectives2 ? '-' : '+'}</span>
                      </strong>
                      <span> Max Daily Loss -$500 </span>
                    </td>
                    <td>
                      <span className="text-nowrap"> -$18.95 </span>
                      <span className="text-nowrap"> (-0.18%) </span>
                    </td>
                    <td>
                      <span className="result-visual d-flex align-items-center">
                        <i className="fi fi--tick-success"></i>
                        <span className="ms-3">Passing</span>
                      </span>
                    </td>
                  </tr>
                  {isShowObjectives2 && (
                    <tr>
                      <td colSpan={3} style={{ textAlign: 'center' }}>
                        <p>This value represents the lowest recorded equity of your account from the time it is traded. <a href="https://www.ftmo.com/en/welcome/#maximum-loss" target="_blank" rel="noreferrer">Read more</a></p>
                        <div className="embed-responsive embed-responsive-16by9" style={{ display: 'flex', justifyContent: 'center' }}>
                          <iframe
                            className="embed-responsive-item"
                            src="https://www.youtube.com/embed/us7VGklUmnU/?wmode=opaque&amp;rel=0&amp;wmode=opaque&amp;rel=0"
                            title="Max Loss Explanation Video"
                            frameBorder="0"
                            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          ></iframe>
                        </div>
                      </td>
                    </tr>
                  )}

                  <tr className={`row_toggle cursor-pointer ${isShowObjectives3 ? 'open' : ''}`} onClick={() => setShowObjectives3(!isShowObjectives3)}>
                    <td className="text-primary">
                      <strong>
                        <span className="plus-sign">{isShowObjectives3 ? '-' : '+'}</span>
                      </strong>
                      <span> Max Daily Loss -$500 </span>
                    </td>
                    <td>
                      <span className="text-nowrap"> -$17.28 </span>

                      <span className="text-nowrap"> (-0.17%) </span>
                    </td>
                    <td>
                      <span className="result-visual d-flex align-items-center"> <i className="fi fi--modal-close"></i> <span className="ms-3">Not passing</span> </span>
                    </td>
                  </tr>
                  {isShowObjectives3 && (
                    <tr>
                      <td colSpan={3} style={{ textAlign: 'center' }}>
                        <p>This value represents your profit in equity. <a href="https://www.ftmo.com/en/welcome/#profit-target" target="_blank" rel="noreferrer">Read more</a></p>
                        <div className="embed-responsive embed-responsive-16by9" style={{ display: 'flex', justifyContent: 'center' }}>
                          <iframe
                            className="embed-responsive-item"
                            src="https://www.youtube.com/embed/ZP37xXV58i0/?wmode=opaque&amp;rel=0&amp;wmode=opaque&amp;rel=0"
                            title="Profit Target Explanation Video"
                            frameBorder="0"
                            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          ></iframe>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div id="metrix-tools" className="row my-4">
          <div className="col-6 col-md-3 mt-2 mt-md-auto">
            <a href="#trading_journal" className="btn btn--fluid btn--metrix"> Trading Journal </a>
          </div>
          <div className="col-6 col-md-3 mt-2 mt-md-auto">
            <Tooltip title="To utilize our Mentor App, it is necessary to have an active FTMO Challenge, Verification, or an FTMO Account.">
              <span data-bs-toggle="tooltip" data-bs-placement="right" >
                <a className="btn btn--fluid btn--metrix disabled">
                  <span> Mentor App <i className="bi bi-info-circle ms-2"></i> </span>
                </a>
              </span>
            </Tooltip>
          </div>
          <div className="col-6 col-md-3 mt-2 mt-md-auto">
            <a onClick={handleShowModalCalendar} id="economicCalendarModalToggleButton" href="#economic-calendar-modal" data-original-title="Economic Calendar" data-bs-toggle="modal" className="btn btn--fluid btn--metrix"> Economic Calendar </a>
          </div>
          <div className="col-6 col-md-3 mt-2 mt-md-auto">
            <div onClick={() => setShowModalLink(true)} id="kt_useful_links_modal_toggle" data-bs-toggle="modal" title="" className="btn btn--fluid btn--metrix" data-bs-target="#kt_useful_links_modal" data-original-title="Useful links"> Useful Links </div>
          </div>
        </div>

        <div id="metrix_statistics" className="row pt-4">
          <div className="col-12 col-md-6">
            <div className="row">
              <div className="col-12">
                <h6 id="statistics_title">Statistics</h6>
              </div>
            </div>
            <div className="portlet p-0">
              <div className="portlet__body p-0">
                <div className="statistic-summary-table">
                  <div className="statistic-summary-table__row">
                    <div className="statistic-summary-table__cell">
                      <div className="fw-bold text-muted">Equity</div>
                      $9,984.24
                    </div>
                    <div className="statistic-summary-table__cell">
                      <div className="fw-bold text-muted">Average profit</div>
                      <div className="text-success">$0.57</div>
                    </div>
                  </div>
                  <div className="statistic-summary-table__row">
                    <div className="statistic-summary-table__cell">
                      <div className="fw-bold text-muted">Balance</div>
                      <div>$9,990.84</div>
                    </div>
                    <div className="statistic-summary-table__cell">
                      <div className="fw-bold text-muted">Average loss</div>
                      <div className="text-danger">
                        -$1.55
                      </div>
                    </div>
                  </div>
                  <div id="row_no_of_trades" className="statistic-summary-table__row">
                    <div className="statistic-summary-table__cell">
                      <div className="fw-bold text-muted">No. of trades</div>
                      <div>10</div>
                    </div>
                    <div className="statistic-summary-table__cell">
                      <div
                        className="d-flex align-items-center"
                      >
                        <div className="fw-bold text-muted">Average RRR</div>
                        <Tooltip title="RRR (Reward-Risk-Ratio) is the ratio between the average profit and average loss of your account positions. RRR alone does not necessarily signify a profitable trading system if not considered together with Win rate. ">
                          <i className="bi bi-info-circle tooltip-icon text-muted"></i>
                        </Tooltip>
                      </div>
                      <div>0.37</div>
                    </div>
                  </div>
                  <div className="statistic-summary-table__row">
                    <div className="statistic-summary-table__cell">
                      <div className="fw-bold text-muted">Lots</div>
                      <div>0.13</div>
                    </div>
                    <div className="statistic-summary-table__cell">
                      <div
                        className="d-flex align-items-center"
                      >
                        <span className="fw-bold text-muted">Expectancy</span>
                        <Tooltip title="Expectancy projects the hypothetical value of any future single trade, based on the ratio of your account win ratio, loss ratio and RRR. ">
                          <i className="bi bi-info-circle tooltip-icon text-muted"></i>
                        </Tooltip>
                      </div>
                      <div>-$0.91</div>
                    </div>
                  </div>
                  <div className="statistic-summary-table__row">
                    <div className="statistic-summary-table__cell">
                      <div className="fw-bold text-muted">Win rate</div>
                      <div>30.00%</div>
                    </div>
                    <div className="statistic-summary-table__cell">
                      <div
                        className="d-flex align-items-center"
                      >
                        <span className="fw-bold text-muted">Profit factor </span>
                        <Tooltip title="Profit factor is the ratio of gross profits divided by gross losses. If the Profit factor is above 1, the trading system indicates profitability. The higher the Profit factor, the better.">
                          <i className="bi bi-info-circle tooltip-icon text-muted"></i>
                        </Tooltip>
                      </div>
                      <div>0.16</div>
                    </div>
                  </div>

                  <div className="statistic-summary-table__row">
                    <div className="statistic-summary-table__cell">
                      <div className="d-flex align-items-center">
                        <span className="fw-bold text-muted">Sharpe Ratio </span>
                        <Tooltip title="Risk-adjusted returns based on daily results.">
                          <i className="bi bi-info-circle tooltip-icon text-muted"></i>
                        </Tooltip>
                      </div>
                      <div>-13.41</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6 mt-4 mt-md-0">
            <div className="row">
              <div className="col-12">
                <h6>
                  <span data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="Summary of daily results is calculated in CE(S)T time"> Daily Summary
                    <Tooltip title="Summary of daily results is calculated in CE(S)T time"><i className="bi bi-info-circle journal__tooltip-icon"></i></Tooltip>
                  </span>

                  <span data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="Show" className="cursor-pointer">
                    <i className="ms-2 bi bi-bar-chart-line" data-bs-toggle="modal" data-bs-target="#daily_sum_chart_modal"></i>
                  </span>
                </h6>
              </div>
            </div>
            <div className="portlet p-0 overflow-hidden">
              <div className="portlet__body p-0">
                <div className="statistic-summary">
                  <table className="ftmo-table w-100">
                    <tbody>
                      <tr>
                        <th className="text-primary">Date</th>
                        <th className="text-primary">Trades</th>
                        <th className="text-primary">Lots</th>
                        <th className="text-primary text-end">Result</th>
                      </tr>
                      <tr className="danger">
                        <td>
                          24 Jun
                        </td>
                        <td>3</td>
                        <td>0.03</td>
                        <td className="text-end text-danger">
                          -$4.22
                        </td>
                      </tr>

                      <tr className="danger">
                        <td>
                          20 Jun
                        </td>
                        <td>7</td>
                        <td>0.10</td>
                        <td className="text-end text-danger">
                          -$4.90
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="journal_wrap" className="mt-4">
          <h6 className="">
            <span data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="The trades are in the platform time which might differ from CE(S)T">Trading Journal<i className="bi bi-info-circle journal__tooltip-icon"></i></span>
          </h6>

          <div className="portlet trading-journal" id="trading_journal">
            <div className="portlet__body">
              <div className="row trading-journal__top-filters" id="journal_controls">
                <div className="col-12 col-sm-6 col-md-4 mb-2 mb-md-0">
                  <div className="form-group">
                    <label htmlFor="journal_order" id="journal_order_label" className="form-label trading-journal__top-filters--label"> Order </label>
                    <select id="journal_order" className="form-control form-select">
                      <option value="open_datetime" data-order="ASC">Open Time ↑</option>
                      <option value="open_datetime" data-order="DESC">Open Time ↓</option>
                      <option value="order_type" data-order="ASC">Order Type ↑</option>
                      <option value="order_type" data-order="DESC">Order Type ↓</option>
                      <option value="symbol" data-order="ASC">Symbol ↑</option>
                      <option value="symbol" data-order="DESC">Symbol ↓</option>
                      <option value="volume" data-order="ASC">Volume ↑</option>
                      <option value="volume" data-order="DESC">Volume ↓</option>
                      <option value="close_datetime" data-order="ASC">Close Time ↑</option>
                      <option value="close_datetime" data-order="DESC" selected={true}>Close Time ↓</option>
                      <option value="ticket" data-order="ASC">Ticket ↑</option>
                      <option value="ticket" data-order="DESC">Ticket ↓</option>
                      <option value="profit_target" data-order="ASC">Profit Target ↑</option>
                      <option value="profit_target" data-order="DESC">Profit Target ↓</option>
                      <option value="profit" data-order="ASC">Profit ↑</option>
                      <option value="profit" data-order="DESC">Profit ↓</option>
                      <option value="duration" data-order="ASC">Duration ↑</option>
                      <option value="duration" data-order="DESC">Duration ↓</option>
                    </select>
                  </div>
                </div>
                <div className="col-12 col-sm-6 col-md-4 mb-2 mb-md-0">
                  <div className="tagit_wrapper">
                    <label
                      htmlFor="journal_search"
                      id="journal_search_label"
                      className="form-label trading-journal__top-filters--label"
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      data-bs-original-title="To display specific position(s), you can either enter individual trade ID (Ticket) or multiple trade IDs separated by a comma and space.

example1: 24056453
example2: 24056453, 24056454, 24056455"
                    >
                      Search tickets or tags <i className="bi bi-info-circle"></i>
                    </label>
                    <div id="journal_search_input_group" className='t-ctrl-select-tag'>
                      <Select
                        mode="tags"
                        style={{ width: '100%' }}
                        placeholder="Insert tag here"
                        defaultValue={undefined}
                        onChange={handleChange}
                        options={options}
                        suffixIcon={
                          <SearchOutlined style={{ fontSize: 20, color: '#262729' }} />
                        }
                      />
                    </div>
                  </div>
                </div>
                <div className="col-12 col-sm-6 col-md-4 mt-3 d-flex justify-content-end align-items-end">
                  <div className="dropdown trading-journal__export-btn">
                    <a href="#" role="button" id="csv-export-button" className="btn btn-primary btn-sm dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false"> Export </a>
                    <ul className="dropdown-menu" aria-labelledby="csv-export-button">
                      <li><a className="dropdown-item" href="/journal/generate_csv/1510971109">CSV</a></li>
                      <li className="has-tooltip">
                        <a id="journal_export_xls" className="dropdown-item" href="/journal/generate_xlsx/1510971109">Excel </a>
                        <span id="journal_export_xls_span" className="d-none tooltip-wrap" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="Export to excel is not available for more than 8000 records">
                          <i className="bi bi-info-circle journal__tooltip-icon"></i>
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="scroll-indicator mt-4">
                <div className="scroll-indicator__wrap">
                  <div id="scrollbarBtnLeft" className="scroll-indicator__button scroll-indicator__button--start disabled"></div>
                  <div id="scrollbarBtnRight" className="scroll-indicator__button scroll-indicator__button--end disabled"></div>
                </div>
              </div>

              <div className="journal-wrapper">
                <table data-page_number="1" className="table trading-journal__table" id="journal">
                  <thead id="journal_th">
                    <tr id="column_names">
                      <th>Ticket</th>
                      <th>Open</th>
                      <th className="text-nowrap" title="Type">
                        &nbsp;
                        <span onClick={() => setShowType(!isShowType)} className="btn--filter"> Type &nbsp;<i className="bi bi-caret-down-fill"></i> </span>
                        <div className={`filter-menu ${isShowType ? 'd-block' : ''}`} ref={typeRef}>
                          <div className="filter-menu__scroll" data-range_column="orderType">
                            <div className="form-check">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="filter_orderType_buy"
                                checked={checkedMap.buy}
                                onChange={() => handleChange('buy')}
                              />
                              <label htmlFor="filter_orderType_buy" className="form-check-label">
                                Buy
                              </label>
                            </div>

                            <div className="form-check">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="filter_orderType_sell"
                                checked={checkedMap.sell}
                                onChange={() => handleChange('sell')}
                              />
                              <label htmlFor="filter_orderType_sell" className="form-check-label">
                                Sell
                              </label>
                            </div>
                          </div>
                          <div className="filter-menu__btn-group">
                            <button className="w-100 check_all btn btn-sm btn-secondary">Check all</button><button className="w-100 uncheck_all btn btn-sm btn-secondary my-2">Uncheck all</button>
                            <button type="button" className="w-100 confirm_filter btn btn-sm btn-primary" onClick={() => setShowType(false)}>OK</button>
                          </div>
                        </div>
                      </th>
                      <th className="text-nowrap" title="Volume">
                        &nbsp;
                        <span onClick={() => setShowVolume(!isShowVolume)} className="btn--filter"> Volume &nbsp;<i className="bi bi-caret-down-fill"></i> </span>
                        <div className={`filter-menu ${isShowVolume ? 'd-block' : ''}`} ref={volumeRef}>
                          <div className="filter-menu__scroll" data-range_column="orderType">
                            <div className="form-check">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="filter_orderType_buy"
                                checked={checkedMap.buy}
                                onChange={() => handleChange('buy')}
                              />
                              <label htmlFor="filter_orderType_buy" className="form-check-label">
                                0.01
                              </label>
                            </div>

                            <div className="form-check">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="filter_orderType_sell"
                                checked={checkedMap.sell}
                                onChange={() => handleChange('sell')}
                              />
                              <label htmlFor="filter_orderType_sell" className="form-check-label">
                                0.02
                              </label>
                            </div>
                          </div>
                          <div className="filter-menu__btn-group">
                            <button className="w-100 check_all btn btn-sm btn-secondary">Check all</button><button className="w-100 uncheck_all btn btn-sm btn-secondary my-2">Uncheck all</button>
                            <button type="button" className="w-100 confirm_filter btn btn-sm btn-primary" onClick={() => setShowVolume(false)}>OK</button>
                          </div>
                        </div>
                      </th>
                      <th className="text-nowrap" title="Symbol">
                        &nbsp;
                        <span onClick={() => setShowSymbol(!isShowSymbol)} className="btn--filter"> Symbol &nbsp;<i className="bi bi-caret-down-fill"></i> </span>
                        <div className={`filter-menu ${isShowSymbol ? 'd-block' : ''}`} ref={symbolRef}>
                          <div className="filter-menu__scroll" data-range_column="orderType">
                            <div className="form-check">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="filter_orderType_buy"
                                checked={checkedMap.AUDJPY}
                                onChange={() => handleChange('AUDJPY')}
                              />
                              <label htmlFor="filter_orderType_buy" className="form-check-label">
                                AUDJPY
                              </label>
                            </div>

                            <div className="form-check">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="filter_orderType_sell"
                                checked={checkedMap.AUDUSD}
                                onChange={() => handleChange('AUDUSD')}
                              />
                              <label htmlFor="filter_orderType_sell" className="form-check-label">
                                AUDUSD
                              </label>
                            </div>

                            <div className="form-check">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="filter_orderType_sell"
                                checked={checkedMap.EURUSD}
                                onChange={() => handleChange('EURUSD')}
                              />
                              <label htmlFor="filter_orderType_sell" className="form-check-label">
                                EURUSD
                              </label>
                            </div>

                            <div className="form-check">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="filter_orderType_sell"
                                checked={checkedMap.EURUSD}
                                onChange={() => handleChange('EURUSD')}
                              />
                              <label htmlFor="filter_orderType_sell" className="form-check-label">
                                EURUSD
                              </label>
                            </div>

                            <div className="form-check">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="filter_orderType_sell"
                                checked={checkedMap.GBPUSD}
                                onChange={() => handleChange('GBPUSD')}
                              />
                              <label htmlFor="filter_orderType_sell" className="form-check-label">
                                GBPUSD
                              </label>
                            </div>
                          </div>
                          <div className="filter-menu__btn-group">
                            <button className="w-100 check_all btn btn-sm btn-secondary">Check all</button><button className="w-100 uncheck_all btn btn-sm btn-secondary my-2">Uncheck all</button>
                            <button type="button" className="w-100 confirm_filter btn btn-sm btn-primary" onClick={() => setShowSymbol(false)}>OK</button>
                          </div>
                        </div>
                      </th>
                      <th>Price</th>
                      <th>SL</th>
                      <th>TP</th>
                      <th>Close</th>
                      <th>Price</th>
                      <th>Swap</th>
                      <th title="Commissions">Comm.</th>
                      <th>Profit</th>
                      <th
                      >
                        <Tooltip title="Pips are displayed for FX pairs. For non-FX symbols, the value shows the change in price in its default denotation. For example, if the price of Gold changed from 1800.00 to 1801.50 and the position was a buy, the value will display 1.50. More on the link.">
                          <a href="#" className="text-primary text-nowrap" target="_blank" rel="noopener">Pips <i className="bi bi-info-circle tooltip-icon"></i></a>
                        </Tooltip>
                      </th>
                      <th className="text-center">Duration</th>
                      <th>Log</th>
                    </tr>
                  </thead>
                  <tbody id="journal_tbody">
                    <tr className="paggination">
                      <th colSpan={16} className="text-right border-bottom-0"><span style={{ float: 'left' }}>Page 1 of 1</span></th>
                    </tr>
                    <tr>
                      <td className="text-break">260227518</td>
                      <td title="2025-06-24 06:42:17">
                        <div className="journal__date">
                          24 Jun 2025
                        </div>
                        <span className="journal__time">06:42:17</span>
                      </td>
                      <td className="text-bold text-success">buy</td>
                      <td>0.01</td>
                      <td>USDCAD</td>
                      <td>1.37218</td>

                      <td>
                        <span title="1.37057"> 1.37… </span>
                      </td>
                      <td>
                        <span title="1.37444"> 1.37… </span>
                      </td>
                      <td title="2025-06-24 16:00:55">
                        <div className="journal__date">
                          24 Jun 2025
                        </div>
                        <span className="journal__time">16:00:55</span>
                      </td>
                      <td>1.37053</td>
                      <td>0.00</td>
                      <td>-0.04</td>
                      <td className="text-bold text-danger">-1.20</td>
                      <td className="text-bold">-16.5</td>
                      <td className="text-bold text-center">
                        9h <br />
                        18m 38s
                      </td>
                      <td>
                        <i onClick={() => setShowOneTrading(!isShowOneTrading)} className={`fi fi--inside fi--themed open-detail ${isShowOneTrading ? 'fi--primary' : ''}`}></i>
                      </td>
                    </tr>
                    {isShowOneTrading && (
                      <tr>
                        <td colSpan={16}>
                          <div className="trading-journal__trade-detail my-3">
                            <div className="row">
                              <div className="col-sm-6 col-12 upload_wrapper">
                                <span className="trading-journal__trade-detail--label">
                                  Graph on opening the trade
                                  <span className="trading-journal__trade-detail--delete-image-icon delete-image" data-login="1510971109" data-ticket="260227518" data-type="open-image" style={{ display: 'none' }}>
                                    <i className="bi bi-x-square"></i>
                                  </span>
                                </span>
                                <div className="existing_image" id="close_img_wrapper_260227518"></div>
                                <div className="d-none"></div>
                                <form action="/journal/ajax_upload_image/" className="dropzone dz-clickable" id="dropzone260227518" encType="multipart/form-data">
                                  <input type="hidden" name="login" value="1510971109" />
                                  <input type="hidden" name="ticket" value="260227518" />
                                  <input type="hidden" name="type" value="open-image" />
                                  <div className="dz-message" data-dz-message="">
                                    <span className="d-flex align-items-center">
                                      <i className="fi fi--plus-in-circle fi--themed"></i>
                                      &nbsp; Drag and drop file here or click
                                    </span>
                                  </div>
                                </form>
                                <br />
                              </div>

                              <div className="col-sm-6 col-12 upload_wrapper">
                                <span className="trading-journal__trade-detail--label">
                                  Graph on closing the trade
                                  <span className="trading-journal__trade-detail--delete-image-icon delete-image" data-login="1510971109" data-ticket="260227518" data-type="close-image" style={{ display: 'none' }}>
                                    <i className="bi bi-x-square"></i>
                                  </span>
                                </span>
                                <div className="existing_image" id="close_img_wrapper_b_260227518"></div>
                                <div className="d-none"></div>
                                <form action="/journal/ajax_upload_image/" className="dropzone dz-clickable" id="dropzone_b_260227518" encType="multipart/form-data">
                                  <div className="dz-message" data-dz-message="">
                                    <span className="d-flex align-items-center">
                                      <i className="fi fi--plus-in-circle fi--themed"></i>
                                      &nbsp; Drag and drop file here or click
                                    </span>
                                  </div>
                                  <input type="hidden" name="login" value="1510971109" />
                                  <input type="hidden" name="ticket" value="260227518" />
                                  <input type="hidden" name="type" value="close-image" />
                                </form>
                                <br />
                              </div>
                            </div>

                            <div className="row my-3">
                              <div className="col-sm-6 col-12 upload_wrapper">
                                <label className="trading-journal__trade-detail--label d-flex align-items-center" htmlFor="entry-strategy-260227518"> Entry strategy </label>
                                <textarea onKeyUp={(e) => { /* auto_grow(e.target) */ }} data-target="comment_open" data-login="1510971109" data-ticket="260227518" className="form-control" placeholder="Write a record" rows={1} id="entry-strategy-260227518"></textarea>
                                <br />
                              </div>
                              <div className="col-sm-6 col-12 upload_wrapper">
                                <label className="trading-journal__trade-detail--label d-flex align-items-center" htmlFor="exit-strategy-260227518"> Exit strategy </label>
                                <textarea onKeyUp={() => { /* auto_grow(this) */ }} data-target="comment_close" data-login="1510971109" data-ticket="260227518" className="form-control" placeholder="Write a record" rows={1} id="exit-strategy-260227518"></textarea>
                                <br />
                              </div>
                            </div>

                            <div className="row my-3">
                              <div className="col-sm-6 col-12 upload_wrapper">
                                <label className="trading-journal__trade-detail--label d-flex align-items-center" htmlFor="comments-on-trade-260227518"> Comments on trade </label>
                                <textarea onKeyUp={() => { /* auto_grow(this) */ }} data-target="comment_notes" data-login="1510971109" data-ticket="260227518" className="form-control" placeholder="Write a record" rows={1} id="comments-on-trade-260227518"></textarea>
                                <br />
                              </div>

                              <div className="col-sm-6 col-12 upload_wrapper">
                                <span className="trading-journal__trade-detail--label d-flex align-items-center align-middle"> Tags </span>
                                <div className='t-ctrl-select-tag'>
                                  <Select
                                    mode="tags"
                                    style={{ width: '100%' }}
                                    placeholder="Insert tag here"
                                    onChange={handleChange}
                                    options={options}
                                    suffixIcon={
                                      <SearchOutlined style={{ display: 'none' }} />
                                    }
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                    <tr>
                      <td className="text-break">260227440</td>
                      <td title="2025-06-24 06:41:57">
                        <div className="journal__date">
                          24 Jun 2025
                        </div>
                        <span className="journal__time">06:41:57</span>
                      </td>
                      <td className="text-bold text-success">buy</td>
                      <td>0.01</td>
                      <td>USDJPY</td>
                      <td>145.372</td>

                      <td>
                        <span title="145.033"> 145.03… </span>
                      </td>
                      <td>
                        <span title="145.900"> 145.9 </span>
                      </td>
                      <td title="2025-06-24 10:11:35">
                        <div className="journal__date">
                          24 Jun 2025
                        </div>
                        <span className="journal__time">10:11:35</span>
                      </td>
                      <td>145.031</td>
                      <td>0.00</td>
                      <td>-0.04</td>
                      <td className="text-bold text-danger">-2.35</td>
                      <td className="text-bold">-34.1</td>
                      <td className="text-bold text-center">
                        3h <br />
                        29m 38s
                      </td>
                      <td>
                        <i className="fi fi--inside fi--themed closed open-detail" data-ticket="260227440"></i>
                      </td>
                    </tr>
                    <tr>
                      <td className="text-break">260230978</td>
                      <td title="2025-06-24 06:58:46">
                        <div className="journal__date">
                          24 Jun 2025
                        </div>
                        <span className="journal__time">06:58:46</span>
                      </td>
                      <td className="text-bold text-success">buy</td>
                      <td>0.01</td>
                      <td>AUDNZD</td>
                      <td>1.08076</td>

                      <td>
                        <span title="1.07986"> 1.07… </span>
                      </td>
                      <td>
                        <span title="1.08125"> 1.08… </span>
                      </td>
                      <td title="2025-06-24 07:49:35">
                        <div className="journal__date">
                          24 Jun 2025
                        </div>
                        <span className="journal__time">07:49:35</span>
                      </td>
                      <td>1.07984</td>
                      <td>0.00</td>
                      <td>-0.04</td>
                      <td className="text-bold text-danger">-0.55</td>
                      <td className="text-bold">-9.2</td>
                      <td className="text-bold text-center">50m 49s</td>
                      <td>
                        <i className="fi fi--inside fi--themed closed open-detail" data-ticket="260230978"></i>
                      </td>
                    </tr>
                    <tr>
                      <td className="text-break">258937104</td>
                      <td title="2025-06-20 19:29:55">
                        <div className="journal__date">
                          20 Jun 2025
                        </div>
                        <span className="journal__time">19:29:55</span>
                      </td>
                      <td className="text-bold text-success">buy</td>
                      <td>0.01</td>
                      <td>AUDJPY</td>
                      <td>94.218</td>

                      <td>
                        <span title="94.114"> 94.11… </span>
                      </td>
                      <td>
                        <span title="94.347"> 94.34… </span>
                      </td>
                      <td title="2025-06-20 20:29:58">
                        <div className="journal__date">
                          20 Jun 2025
                        </div>
                        <span className="journal__time">20:29:58</span>
                      </td>
                      <td>94.114</td>
                      <td>0.00</td>
                      <td>-0.04</td>
                      <td className="text-bold text-danger">-0.71</td>
                      <td className="text-bold">-10.4</td>
                      <td className="text-bold text-center">
                        1h <br />
                        0m 3s
                      </td>
                      <td>
                        <i className="fi fi--inside fi--themed closed open-detail" data-ticket="258937104"></i>
                      </td>
                    </tr>
                    <tr>
                      <td className="text-break">258624084247693634</td>
                      <td title="2025-06-20 13:07:52">
                        <div className="journal__date">
                          20 Jun 2025
                        </div>
                        <span className="journal__time">13:07:52</span>
                      </td>
                      <td className="text-bold text-danger">sell</td>
                      <td>0.02</td>
                      <td>USDCAD</td>
                      <td>1.36971</td>

                      <td>
                        <span title="1.37342"> 1.37… </span>
                      </td>
                      <td>
                        <span title="1.37278"> 1.37… </span>
                      </td>
                      <td title="2025-06-20 20:09:41">
                        <div className="journal__date">
                          20 Jun 2025
                        </div>
                        <span className="journal__time">20:09:41</span>
                      </td>
                      <td>1.37326</td>
                      <td>0.00</td>
                      <td>-0.06</td>
                      <td className="text-bold text-danger">-5.17</td>
                      <td className="text-bold">-35.5</td>
                      <td className="text-bold text-center">
                        7h <br />
                        1m 49s
                      </td>
                      <td>
                        <i className="fi fi--inside fi--themed closed open-detail" data-ticket="258624084247693634"></i>
                      </td>
                    </tr>
                    <tr>
                      <td className="text-break">258624084</td>
                      <td title="2025-06-20 13:07:52">
                        <div className="journal__date">
                          20 Jun 2025
                        </div>
                        <span className="journal__time">13:07:52</span>
                      </td>
                      <td className="text-bold text-danger">sell</td>
                      <td>0.01</td>
                      <td>USDCAD</td>
                      <td>1.36971</td>

                      <td>
                        <span title="1.37453"> 1.37… </span>
                      </td>
                      <td>
                        <span title="1.36897"> 1.36… </span>
                      </td>
                      <td title="2025-06-20 20:00:34">
                        <div className="journal__date">
                          20 Jun 2025
                        </div>
                        <span className="journal__time">20:00:34</span>
                      </td>
                      <td>1.36966</td>
                      <td>0.00</td>
                      <td>-0.02</td>
                      <td className="">0.00</td>
                      <td className="text-bold">0.5</td>
                      <td className="text-bold text-center">
                        6h <br />
                        52m 42s
                      </td>
                      <td>
                        <i className="fi fi--inside fi--themed closed open-detail" data-ticket="258624084"></i>
                      </td>
                    </tr>
                    <tr>
                      <td className="text-break">258622717</td>
                      <td title="2025-06-20 13:04:01">
                        <div className="journal__date">
                          20 Jun 2025
                        </div>
                        <span className="journal__time">13:04:01</span>
                      </td>
                      <td className="text-bold text-success">buy</td>
                      <td>0.01</td>
                      <td>USDCAD</td>
                      <td>1.36966</td>

                      <td>
                        <span title="0.00000"> 0 </span>
                      </td>
                      <td>
                        <span title="0.00000"> 0 </span>
                      </td>
                      <td title="2025-06-20 20:00:34">
                        <div className="journal__date">
                          20 Jun 2025
                        </div>
                        <span className="journal__time">20:00:34</span>
                      </td>
                      <td>1.36971</td>
                      <td>0.00</td>
                      <td>-0.02</td>
                      <td className="text-bold text-success">0.04</td>
                      <td className="text-bold">0.5</td>
                      <td className="text-bold text-center">
                        6h <br />
                        56m 33s
                      </td>
                      <td>
                        <i className="fi fi--inside fi--themed closed open-detail" data-ticket="258622717"></i>
                      </td>
                    </tr>
                    <tr>
                      <td className="text-break">258936982</td>
                      <td title="2025-06-20 19:29:23">
                        <div className="journal__date">
                          20 Jun 2025
                        </div>
                        <span className="journal__time">19:29:23</span>
                      </td>
                      <td className="text-bold text-success">buy</td>
                      <td>0.01</td>
                      <td>EURUSD</td>
                      <td>1.15294</td>

                      <td>
                        <span title="1.15192"> 1.15… </span>
                      </td>
                      <td>
                        <span title="1.15399"> 1.15… </span>
                      </td>
                      <td title="2025-06-20 19:53:34">
                        <div className="journal__date">
                          20 Jun 2025
                        </div>
                        <span className="journal__time">19:53:34</span>
                      </td>
                      <td>1.15348</td>
                      <td>0.00</td>
                      <td>-0.04</td>
                      <td className="text-bold text-success">0.54</td>
                      <td className="text-bold">5.4</td>
                      <td className="text-bold text-center">24m 11s</td>
                      <td>
                        <i className="fi fi--inside fi--themed closed open-detail" data-ticket="258936982"></i>
                      </td>
                    </tr>
                    <tr>
                      <td className="text-break">258936510</td>
                      <td title="2025-06-20 19:28:12">
                        <div className="journal__date">
                          20 Jun 2025
                        </div>
                        <span className="journal__time">19:28:12</span>
                      </td>
                      <td className="text-bold text-success">buy</td>
                      <td>0.02</td>
                      <td>AUDNZD</td>
                      <td>1.08139</td>

                      <td>
                        <span title="1.08067"> 1.08… </span>
                      </td>
                      <td>
                        <span title="1.08200"> 1.08… </span>
                      </td>
                      <td title="2025-06-20 19:53:16">
                        <div className="journal__date">
                          20 Jun 2025
                        </div>
                        <span className="journal__time">19:53:16</span>
                      </td>
                      <td>1.08094</td>
                      <td>0.00</td>
                      <td>-0.06</td>
                      <td className="text-bold text-danger">-0.54</td>
                      <td className="text-bold">-4.5</td>
                      <td className="text-bold text-center">25m 4s</td>
                      <td>
                        <i className="fi fi--inside fi--themed closed open-detail" data-ticket="258936510"></i>
                      </td>
                    </tr>
                    <tr>
                      <td className="text-break">258631341</td>
                      <td title="2025-06-20 13:25:16">
                        <div className="journal__date">
                          20 Jun 2025
                        </div>
                        <span className="journal__time">13:25:16</span>
                      </td>
                      <td className="text-bold text-success">buy</td>
                      <td>0.02</td>
                      <td>USDCAD</td>
                      <td>1.36965</td>

                      <td>
                        <span title="1.36787"> 1.36… </span>
                      </td>
                      <td>
                        <span title="1.37050"> 1.37… </span>
                      </td>
                      <td title="2025-06-20 14:02:59">
                        <div className="journal__date">
                          20 Jun 2025
                        </div>
                        <span className="journal__time">14:02:59</span>
                      </td>
                      <td>1.37050</td>
                      <td>0.00</td>
                      <td>-0.06</td>
                      <td className="text-bold text-success">1.24</td>
                      <td className="text-bold">8.5</td>
                      <td className="text-bold text-center">37m 43s</td>
                      <td>
                        <i className="fi fi--inside fi--themed closed open-detail" data-ticket="258631341"></i>
                      </td>
                    </tr>
                    <tr className="paggination">
                      <th colSpan={16} className="text-right border-bottom-0"><span style={{ float: 'left' }}>Page 1 of 1</span></th>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="portlet bg-primary text-light mt-3">
          <div className="portlet__body pt-0">
            THE DISPLAYED RESULTS ARE AUTOMATICALLY UPDATED EVERY 10 MINUTES WHENEVER YOU HAVE ACTIVE TRADE(S). IN CASE OF ANY ERRORS, PLEASE CONTACT US AT SUPPORT@FTMO.COM. TRADING RESULTS IN THIS METRIX ARE INFORMATIVE ONLY. REAL-TIME TRADING
            VALUES CAN BE SEEN IN THE TRADING PLATFORM. <br />
            YOU CAN ALSO REFRESH THE ACCOUNT METRIX VALUES BY <a className="metrix-refresh-button cursor-pointer text-light">CLICKING THIS LINK</a>.
          </div>
        </div>

        <div className="footer mb-5 mb-md-auto">
          <div className="row my-4 small">
            <div className="col-12 small text-center text-md-end mb-md-1 mb-2 fw-bold">
              <a href="#" id="ftmo-cookie-settings" className=""> Cookie settings </a>
              &nbsp;
              <a href="#" data-bs-toggle="modal" data-bs-target="#modal_privacy_policy"> Privacy policy </a>
              &nbsp;
              <a href="#" id="footer__link-terms-conditions"> Terms &amp; Conditions </a>
            </div>

            <div className="col-12 small">
              <p>
                All information provided on this site is intended solely for educational purposes related to trading on financial markets and does not serve in any way as a specific investment recommendation, business recommendation, investment
                opportunity analysis or similar general recommendation regarding the trading of investment instruments. FTMO only provides services of simulated trading and educational tools for traders. The information on this site is not directed
                at residents in any country or jurisdiction where such distribution or use would be contrary to local laws or regulations. FTMO companies do not act as a broker and do not accept any deposits. The offered technical solution for the
                FTMO platforms and data feed is powered by liquidity providers.
              </p>
            </div>
            <div className="col-12 small text-left">2025 © Copyright - FTMO.com Made with <span className="text-danger">❤</span> for trading.</div>
            <div className="col-12">
              <small>Version: fba1627c </small>
            </div>
          </div>
        </div>

        <div id="economic-calendar-modal" className={`modal economic-calendar__modal ${isShowModalCalendar ? 'show d-block' : ''}`}>
          <div className="modal-dialog modal-dialog-centered modal-lg" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Economic Calendar</h5>
                <button onClick={handleShowModalCalendar} type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div className="modal-body">
                <div id="calendar_ajax">
                  <div className="economic-calendar--desktop economic-calendar__table">
                    <div className="economic-calendar__body">
                      <div className="economic-calendar__row calender_event Wednesday Low notFundament upcoming" data-desktop-row-key="0">
                        <div className="economic-calendar__description">
                          <div className="impact-circle" style={{ borderColor: '#ffc700' }}></div>
                          <div className="description-column-container">
                            <span>UBS Economic Expectations</span>
                            <div className="description-column-video-restricted"></div>
                          </div>
                        </div>
                        <div className="economic-calendar--instrument"><img src="/images/CHF.svg" alt="IMG" className="instrument-image" /><span>CHF</span></div>
                        <div className="date-and-count-column">
                          <div className="">25 Jun 2025 10:00</div>
                          <span className="calender-time-till-event" data-timestamp="1750820400000">0:22:05</span>
                        </div>
                        <div className="add-to-calendar notFundament">
                          <i
                            className="fi fi--calendar-empty fi--themed"
                          >
                          </i>
                        </div>
                      </div>
                      <div className="economic-calendar__row calender_event Wednesday Low notFundament upcoming" data-desktop-row-key="1">
                        <div className="economic-calendar__description">
                          <div className="impact-circle" style={{ borderColor: '#ffc700' }}></div>
                          <div className="description-column-container">
                            <span>MPC Member Lombardelli Speaks</span>
                            <div className="description-column-video-restricted"></div>
                          </div>
                        </div>
                        <div className="economic-calendar--instrument"><img src="/images/GBP.svg" alt="IMG" className="instrument-image" /><span>GBP</span></div>
                        <div className="date-and-count-column">
                          <div className="">25 Jun 2025 10:45</div>
                          <span className="calender-time-till-event" data-timestamp="1750823100000">1:07:05</span>
                        </div>
                        <div className="add-to-calendar notFundament">
                          <i
                            className="fi fi--calendar-empty fi--themed"
                          >
                          </i>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="economic-calendar--mobile">
                    <div className="economic-calendar__body">
                      <div className="portlet my-3 economic-calendar-card calender_event Wednesday Low notFundament upcoming">
                        <div className="">
                          <div className="economic-calendar-card__head">
                            <div className="row"><span className="calender-time-till-event col-12 badge" data-timestamp="1750820400000">0:22:05</span></div>
                            <div className="row">
                              <div className="col-9 economic-calendar-card__head--date" data-bs-toggle="tooltip" data-bs-placement="bottom" data-bs-original-title="UTC+02:00">
                                25 Jun 2025 10:00<i className="bi bi-info-circle mobile-info-icon" style={{ marginLeft: '4px' }}></i>
                              </div>
                              <div className="col-3">
                                <div className="economic-calendar--instrument"><img src="/public/trader/images/icons-png/instrument_icons/CHF.svg" alt="IMG" className="instrument-image" /><span>CHF</span></div>
                              </div>
                            </div>
                          </div>
                          <div className="economic-calendar-card__body">
                            <div className="row">
                              <div className="col-10">
                                <div className="description-column-container">
                                  <span>UBS Economic Expectations</span>
                                  <div className="description-column-video-restricted"></div>
                                </div>
                              </div>
                              <div className="add-to-calendar notFundament col-2">
                                <i
                                  className="fi fi--calendar-empty fi--themed"
                                >
                                </i>
                              </div>
                            </div>
                          </div>
                          <div className="economic-calendar-card__footer"><div className="row"></div></div>
                        </div>
                      </div>
                      <div className="portlet my-3 economic-calendar-card calender_event Wednesday Low notFundament upcoming">
                        <div className="">
                          <div className="economic-calendar-card__head">
                            <div className="row"><span className="calender-time-till-event col-12 badge" data-timestamp="1750823100000">1:07:05</span></div>
                            <div className="row">
                              <div className="col-9 economic-calendar-card__head--date" data-bs-toggle="tooltip" data-bs-placement="bottom" data-bs-original-title="UTC+02:00">
                                25 Jun 2025 10:45<i className="bi bi-info-circle mobile-info-icon" style={{ marginLeft: '4px' }}></i>
                              </div>
                              <div className="col-3">
                                <div className="economic-calendar--instrument"><img src="/public/trader/images/icons-png/instrument_icons/GBP.svg" alt="IMG" className="instrument-image" /><span>GBP</span></div>
                              </div>
                            </div>
                          </div>
                          <div className="economic-calendar-card__body">
                            <div className="row">
                              <div className="col-10">
                                <div className="description-column-container">
                                  <span>MPC Member Lombardelli Speaks</span>
                                  <div className="description-column-video-restricted"></div>
                                </div>
                              </div>
                              <div className="add-to-calendar notFundament col-2">
                                <i
                                  className="fi fi--calendar-empty fi--themed"
                                >
                                </i>
                              </div>
                            </div>
                          </div>
                          <div className="economic-calendar-card__footer"><div className="row"></div></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div id="calendar_ajax_no_events" className="alert alert--primary mt-4 d-none">
                  <div className="alert__content">
                    <div className="alert__content-header">
                      <div className="alert__icon">
                        <i className="fi fi--challenge-exclamation"></i>
                      </div>
                    </div>
                    <div className="alert__content-body">
                      <div>No upcoming events in the next 5 hours.</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <a href="/economic-calendar" className="btn btn-secondary modal-footer__button"> Show this week economic calendar </a>
              </div>
            </div>
          </div>
        </div>

        <div className={`modal fade ${isShowModalLink ? 'show d-block' : ''}`} id="kt_useful_links_modal" aria-labelledby="usefulLinksModalLabel" aria-modal="true" role="dialog">
          <div className="modal-dialog modal-sm" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="usefulLinksModalLabel">Useful Links</h5>
                <button onClick={() => setShowModalLink(false)} type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div className="modal-body align-self-center my-3">
                <div className="row">
                  <div className="col-12 my-3 py-2 text-center text-primary">
                    <a href="#" title="Open Losses" target="_blank">Open Losses</a>
                  </div>
                </div>
                <div className="row">
                  <div className="col-12 my-3 py-2 text-center text-primary">
                    <a href="#" title="Scaling Plan" target="_blank">Scaling Plan</a>
                  </div>
                </div>
                <div className="row">
                  <div className="col-12 my-3 py-2 text-center text-primary">
                    <a href="#" title="Real Market Conditions" target="_blank">Real Market Conditions</a>
                  </div>
                </div>
                <div className="row">
                  <div className="col-12 my-3 py-2 text-center text-primary">
                    <a href="#" title="Trading Objectives" target="_blank">Trading Objectives</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`modal-backdrop fade ${isShowModalCalendar ? 'show' : ''}`} onClick={handleShowModalCalendar}></div>
      </div>
      <div className={`modal-backdrop fade ${isShowModalLink ? 'show' : ''}`} onClick={() => setShowModalLink(false)}></div>
    </Layout >
  )
}
export default AccountMetriX