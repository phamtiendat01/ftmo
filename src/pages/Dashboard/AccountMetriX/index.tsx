import React, { useState, useEffect, useRef } from 'react'
import Layout from 'Layout'
import './styles.scss'
import ChartLine from './ChartLine'
import { Tooltip, Input, Tag, Select, Space } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import type { InputRef } from 'antd';
import type { SelectProps } from 'antd';
import ContactUsModal from './ContactUsModal';

const options: SelectProps['options'] = [];

const handleChange = (value: string[]) => {
  console.log(`selected ${value}`);
};

const AccountMetriX: React.FC = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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
  const [isShowModalShare, setShowModalShare] = useState(false);
  const [isShowModalCredentials, setIsShowModalCredentials] = useState(false);
  const [isShowPassword, setIsShowPassword] = useState(true);
  const [isShowModalPasswordChange, setIsShowModalPasswordChange] = useState(false);
  const [isShowModalReadOnlyPasswordChange, setIsShowModalReadOnlyPasswordChange] = useState(false);
  const [open, setOpen] = useState(false);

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

  const handleModalAllClose = () => {
    setIsShowModalCredentials(false);
    setIsShowModalPasswordChange(false)
    setIsShowModalReadOnlyPasswordChange(false);
  };

  const handleShowModalChangePassword = () => {
    setIsShowModalCredentials(false);
    setIsShowModalPasswordChange(true);
  };

  const handleShowModalReadOnlyPasswordChange = () => {
    setIsShowModalCredentials(false);
    setIsShowModalReadOnlyPasswordChange(true);
  };

  const handleShowModalCredentials = () => {
    setIsShowModalReadOnlyPasswordChange(false);
    setIsShowModalPasswordChange(false);
    setIsShowModalCredentials(true);
  };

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
          <a className="actions-bar__link" href="#" onClick={() => setIsShowModalCredentials(true)}>
            <i className="fi fi--credentials fi--themed actions-bar__icon"></i>
            <span className="actions-bar__label"> Credentials </span>
          </a>

          <a className="actions-bar__link" href="#" onClick={() => setOpen(true)}>
            <i className="fi fi--contact actions-bar__icon"></i>
            <span className="actions-bar__label">
              Contact us
            </span>
          </a>

          <a className="actions-bar__link metrix-refresh-button" href="#">
            <i className="fi fi--refresh actions-bar__icon"></i>
            <span className="actions-bar__label"> Refresh </span>
          </a>

          <a id="btnOpenShareModal" className="btn_open_share_modal actions-bar__link" href="#" onClick={() => setShowModalShare(true)}>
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
            <span data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="The trades are in the platform time which might differ from CE(S)T">
              Trading Journal
              <Tooltip title="To utilize our Mentor App, it is necessary to have an active FTMO Challenge, Verification, or an FTMO Account.">
                <i className="bi bi-info-circle journal__tooltip-icon"></i>
              </Tooltip>
            </span>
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
                    >
                      Search tickets or tags
                      <Tooltip
                        title={<span>To display specific position(s), you can either enter individual trade ID (Ticket) or multiple trade IDs separated by a comma and space.<br /><br />example1: 24056453<br />example2: 24056453, 24056454, 24056455</span>}
                        placement="top"
                        overlayInnerStyle={{ whiteSpace: 'pre-line' }}
                      >
                        <i className="bi bi-info-circle ml-1"></i>
                      </Tooltip>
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

        <div className="_tw">
          {/* modal ctrl top */}
          {isShowModalCredentials && (
            <>
              <div onClick={() => handleModalAllClose()} data-state="open" className="fixed inset-0 cursor-pointer _overlay_aboc3_8 _blur_aboc3_13" style={{ pointerEvents: 'auto' }}></div>
            </>
          )}
          {isShowModalPasswordChange && (
            <>
              <div onClick={() => handleModalAllClose()} data-state="open" className="fixed inset-0 cursor-pointer _overlay_aboc3_8 _blur_aboc3_13" style={{ pointerEvents: 'auto' }}></div>
            </>
          )}
          {isShowModalReadOnlyPasswordChange && (
            <>
              <div onClick={() => handleModalAllClose()} data-state="open" className="fixed inset-0 cursor-pointer _overlay_aboc3_8 _blur_aboc3_13" style={{ pointerEvents: 'auto' }}></div>
            </>
          )}
          {isShowModalCredentials && (
            <div
              data-sentry-element="ContentElement"
              data-sentry-source-file="Modal.tsx"
              role="dialog"
              id="radix-«ra»"
              aria-describedby="radix-«rc»"
              aria-labelledby="radix-«rb»"
              data-state="open"
              className="flex cursor-default flex-col rounded-[4px] bg-background-secondary data-[state=open]:animate-contentShow center-x center-y fixed max-h-[85vh] w-[100vw] max-w-[352px] focus:outline-none sm:w-[90vw] sm:max-w-[688px] _content_aboc3_3"
              style={{ pointerEvents: 'auto' }}
            >
              <div className="flex items-baseline justify-between px-4 pt-3">
                <h2 id="radix-«rb»" className="m-0 break-words text-headings-h5 text-content-primary">Login Credentials</h2>
                <div className="flex-grow"></div>
                <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                  <button type="button" className="_button_4x09j_27 _size-large_4x09j_57 _kind-without-border_4x09j_75 text-content-tertiary" onClick={() => setIsShowModalCredentials(false)}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2.72477 1L1.05505 2.66972L10.3578 11.9725L1 21.3486L2.65138 23L12.0275 13.6422L21.3853 23L23.055 21.3303L13.6972 11.9725L23 2.66972L21.3303 1L12.0275 10.3028L2.72477 1Z" fill="currentColor"></path>
                    </svg>
                  </button>
                </div>
              </div>
              <div className="h-px bg-separators-primary mt-3" data-sentry-component="Separator" data-sentry-source-file="Separator.tsx"></div>
              <div className="px-4 sm:px-[24px] md:px-[32px] flex-basis-0 flex h-min min-h-0 flex-shrink flex-grow flex-col overflow-auto pb-4 pt-3">
                <span
                  style={{
                    position: 'absolute',
                    border: 0,
                    width: '1px',
                    height: '1px',
                    padding: 0,
                    margin: '-1px',
                    overflow: 'hidden',
                    clip: 'rect(0px, 0px, 0px, 0px)',
                    whiteSpace: 'nowrap',
                    overflowWrap: 'normal'
                  }}
                >
                  <p id="radix-«rc»">Default modal description placeholder for accessibility</p>
                </span>
                <div className="grid gap-4">
                  <div className="grid grid-cols-[1.5fr_1.5fr_1fr] items-center gap-4 md:grid-cols-[1.5fr_1fr_1fr]" data-testid="credentials-container">
                    <div className="inline items-center text-body-small text-content-tertiary md:text-body-large">Login:</div>
                    <div className="items-center justify-end text-right text-body-small text-content-primary md:justify-start md:text-start md:text-body-large grid"><span className="_passwordText_193hu_3">1510971109</span></div>
                    <div className="grid min-h-[68px] items-center gap-1">
                      <div className="flex items-center justify-end gap-[8px]">
                        <span className="text-labels-small text-content-tertiary">Copy</span>
                        <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                          <button type="button" aria-label="copy-password" className="_button_4x09j_27 _size-large_4x09j_57 _kind-with-border_4x09j_71">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_6_2803)">
                                <path
                                  d="M15.0061 24H1.22699C0.552147 24 0 23.4479 0 22.773V9.00614C0 8.33129 0.552147 7.77914 1.22699 7.77914H7.77914V1.22699C7.77914 0.552147 8.33129 0 9.00614 0H22.7853C23.4601 0 24.0123 0.552147 24.0123 1.22699V15.0061C24.0123 15.681 23.4601 16.2331 22.7853 16.2331H16.2331V22.7853C16.2331 23.4601 15.681 24 15.0061 24ZM2.45399 21.546H13.7791V14.9939C13.7791 14.319 14.3313 13.7669 15.0061 13.7669H21.5583V2.45399H10.2331V9.00614C10.2331 9.68098 9.68098 10.2331 9.00614 10.2331H2.45399V21.546Z"
                                  fill="currentColor"
                                ></path>
                                <path
                                  d="M15.0061 15.9264H9.0061C8.50303 15.9264 8.08585 15.5092 8.08585 15.0061V9.00613C8.08585 8.50307 8.50303 8.08589 9.0061 8.08589H15.0061C15.5092 8.08589 15.9263 8.50307 15.9263 9.00613V15.0061C15.9263 15.5092 15.5092 15.9264 15.0061 15.9264ZM9.92635 14.0859H14.0859V9.92638H9.92635V14.0859Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_6_2803"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="md:flex inline items-center text-body-small text-content-tertiary md:text-body-large">
                      Master password:
                    </div>
                    <div className="flex items-center justify-end text-right text-body-small text-content-primary md:justify-start md:text-start md:text-body-large">
                      <div className="contents text-right md:text-start">
                        <div className="flex justify-end md:justify-start">
                          {!isShowPassword ? 'NkJl5*f7Rq@g1l' : '●●●●●●●●●●'}
                          <span className="ml-1 hover:cursor-pointer" style={{ display: 'flex', alignItems: 'center' }} onClick={() => setIsShowPassword(!isShowPassword)}>
                            {isShowPassword
                              ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                  d="M20.0435 16.6742C21.1317 15.6037 22.144 14.1818 22.9285 12.3023C23.0129 12.1062 23.0129 11.8856 22.9285 11.6895C19.8073 4.21246 13.084 4 12.3248 4C11.8186 4 8.59617 4.10623 5.59304 6.45965L2.34527 4.16343C1.96566 3.90194 1.44264 3.97549 1.16426 4.34321C0.885883 4.71093 0.970242 5.21757 1.34985 5.48723L4.34455 7.60368C3.35756 8.64147 2.43806 9.96527 1.71259 11.6977C1.62823 11.8938 1.62823 12.1144 1.71259 12.3105C4.83382 19.7794 11.5656 20 12.3248 20C12.814 20 15.8256 19.8938 18.736 17.7773L21.6547 19.8366C21.8066 19.9428 21.9753 19.9918 22.1524 19.9918C22.4139 19.9918 22.667 19.8774 22.8357 19.6568C23.1141 19.2891 23.0298 18.7824 22.6502 18.5128L20.0435 16.6742ZM12.3248 5.63432C12.9575 5.63432 18.4829 5.8141 21.2329 11.9918C20.5159 13.5935 19.6133 14.7947 18.6516 15.6854L15.7244 13.618C15.9775 13.1113 16.1293 12.5557 16.1293 11.9918C16.1293 9.9571 14.4168 8.29826 12.3163 8.29826C11.3125 8.29826 10.3677 8.68233 9.66751 9.33606L7.01025 7.45659C9.44818 5.72421 11.9114 5.63432 12.3248 5.63432ZM14.3409 12.6374L11.0847 10.333C11.439 10.0797 11.8692 9.92441 12.3248 9.92441C13.4973 9.92441 14.4506 10.8478 14.4506 11.9837C14.4506 12.2125 14.4084 12.4331 14.3409 12.6374ZM12.3248 18.3493C11.6921 18.3493 6.16667 18.1696 3.41661 11.9918C4.06617 10.5373 4.86756 9.42595 5.71958 8.56793L17.3103 16.764C14.982 18.284 12.7128 18.3493 12.3248 18.3493Z"
                                  fill="currentColor"
                                ></path>
                              </svg>
                              : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_22_199)">
                                  <path
                                    d="M12.0011 7.99408C9.6303 7.99408 7.71472 9.92145 7.71472 12.2856C7.71472 14.6497 9.63978 16.5771 12.0011 16.5771C14.3623 16.5771 16.2874 14.6497 16.2874 12.2856C16.2874 9.92145 14.3623 7.99408 12.0011 7.99408ZM12.0011 14.6877C10.6829 14.6877 9.61133 13.6148 9.61133 12.2951C9.61133 10.9753 10.6829 9.90246 12.0011 9.90246C13.3192 9.90246 14.3908 10.9753 14.3908 12.2951C14.3908 13.6148 13.3192 14.6877 12.0011 14.6877Z"
                                    fill="currentColor"
                                  ></path>
                                  <path
                                    d="M21.721 16.5106C22.546 15.4567 23.2952 14.1845 23.921 12.6464C24.0159 12.4185 24.0159 12.1621 23.921 11.9343C23.2952 10.3867 22.5365 9.12392 21.721 8.07004L23.7409 5.86732C24.0917 5.47805 24.0728 4.8799 23.684 4.52861C23.2952 4.17731 22.6977 4.1963 22.3468 4.58557L20.4502 6.64587C16.8561 3.15191 12.6267 3 12.0008 3C11.3749 3 7.14549 3.15191 3.54193 6.64587L1.64531 4.58557C1.29444 4.1963 0.697005 4.16782 0.3082 4.51911C-0.0806061 4.87041 -0.0995722 5.47805 0.251301 5.85783L2.27119 8.06054C1.45565 9.12392 0.697005 10.3867 0.071123 11.9343C-0.0237077 12.1621 -0.0237077 12.4185 0.071123 12.6464C0.697005 14.194 1.45565 15.4567 2.27119 16.5106L0.251301 18.7133C-0.0995722 19.1026 -0.0806061 19.7007 0.3082 20.052C0.488378 20.2229 0.715972 20.2989 0.953048 20.2989C1.20909 20.2989 1.46513 20.1945 1.6548 19.9951L3.55141 17.9348C7.14549 21.4287 11.3844 21.5806 12.0008 21.5806C12.6172 21.5806 16.8561 21.4287 20.4502 17.9348L22.3468 19.9951C22.5365 20.1945 22.7925 20.2989 23.0486 20.2989C23.2762 20.2989 23.5038 20.2134 23.6934 20.052C24.0822 19.7007 24.1012 19.0931 23.7503 18.7133L21.721 16.5106ZM12.0008 19.6723C11.2896 19.6723 5.07818 19.4634 1.9867 12.2856C5.07818 5.10777 11.2896 4.89889 12.0008 4.89889C12.7121 4.89889 18.9235 5.10777 22.0149 12.2856C18.914 19.4634 12.7121 19.6723 12.0008 19.6723Z"
                                    fill="currentColor"
                                  ></path>
                                </g>
                                <defs>
                                  <clipPath id="clip0_22_199"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                                </defs>
                              </svg>
                            }
                          </span>
                        </div>
                        <div></div>
                      </div>
                    </div>
                    <div className="grid min-h-[68px] items-center gap-1">
                      <div className="flex items-center justify-end gap-[8px]">
                        <span className="text-labels-small text-content-tertiary">Copy</span>
                        <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                          <button type="button" className="_button_4x09j_27 _size-large_4x09j_57 _kind-with-border_4x09j_71">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_6_2803)">
                                <path
                                  d="M15.0061 24H1.22699C0.552147 24 0 23.4479 0 22.773V9.00614C0 8.33129 0.552147 7.77914 1.22699 7.77914H7.77914V1.22699C7.77914 0.552147 8.33129 0 9.00614 0H22.7853C23.4601 0 24.0123 0.552147 24.0123 1.22699V15.0061C24.0123 15.681 23.4601 16.2331 22.7853 16.2331H16.2331V22.7853C16.2331 23.4601 15.681 24 15.0061 24ZM2.45399 21.546H13.7791V14.9939C13.7791 14.319 14.3313 13.7669 15.0061 13.7669H21.5583V2.45399H10.2331V9.00614C10.2331 9.68098 9.68098 10.2331 9.00614 10.2331H2.45399V21.546Z"
                                  fill="currentColor"
                                ></path>
                                <path
                                  d="M15.0061 15.9264H9.0061C8.50303 15.9264 8.08585 15.5092 8.08585 15.0061V9.00613C8.08585 8.50307 8.50303 8.08589 9.0061 8.08589H15.0061C15.5092 8.08589 15.9263 8.50307 15.9263 9.00613V15.0061C15.9263 15.5092 15.5092 15.9264 15.0061 15.9264ZM9.92635 14.0859H14.0859V9.92638H9.92635V14.0859Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_6_2803"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </button>
                        </div>
                      </div>
                      <div className="flex items-baseline justify-end gap-[8px]">
                        <span className="text-labels-small text-content-tertiary">Change</span>
                        <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary" onClick={() => handleShowModalChangePassword()}>
                          <button type="button" className="_button_4x09j_27 _size-large_4x09j_57 _kind-with-border_4x09j_71">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_17_334)">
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
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="md:flex inline items-center text-body-small text-content-tertiary md:text-body-large">
                      Read-only password:
                    </div>
                    <div className="items-center justify-end text-right text-body-small text-content-primary md:justify-start md:text-start md:text-body-large grid"><span className="_passwordText_193hu_3">s73frD8R!c*22$</span></div>
                    <div className="grid min-h-[68px] items-center gap-1">
                      <div className="flex items-center justify-end gap-[8px]">
                        <span className="text-labels-small text-content-tertiary">Copy</span>
                        <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                          <button type="button" aria-label="copy-password" className="_button_4x09j_27 _size-large_4x09j_57 _kind-with-border_4x09j_71">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_6_2803)">
                                <path
                                  d="M15.0061 24H1.22699C0.552147 24 0 23.4479 0 22.773V9.00614C0 8.33129 0.552147 7.77914 1.22699 7.77914H7.77914V1.22699C7.77914 0.552147 8.33129 0 9.00614 0H22.7853C23.4601 0 24.0123 0.552147 24.0123 1.22699V15.0061C24.0123 15.681 23.4601 16.2331 22.7853 16.2331H16.2331V22.7853C16.2331 23.4601 15.681 24 15.0061 24ZM2.45399 21.546H13.7791V14.9939C13.7791 14.319 14.3313 13.7669 15.0061 13.7669H21.5583V2.45399H10.2331V9.00614C10.2331 9.68098 9.68098 10.2331 9.00614 10.2331H2.45399V21.546Z"
                                  fill="currentColor"
                                ></path>
                                <path
                                  d="M15.0061 15.9264H9.0061C8.50303 15.9264 8.08585 15.5092 8.08585 15.0061V9.00613C8.08585 8.50307 8.50303 8.08589 9.0061 8.08589H15.0061C15.5092 8.08589 15.9263 8.50307 15.9263 9.00613V15.0061C15.9263 15.5092 15.5092 15.9264 15.0061 15.9264ZM9.92635 14.0859H14.0859V9.92638H9.92635V14.0859Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_6_2803"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </button>
                        </div>
                      </div>
                      <div className="flex items-baseline justify-end gap-[8px]">
                        <span className="text-labels-small text-content-tertiary">Change</span>
                        <div
                          className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary"
                          onClick={() => handleShowModalReadOnlyPasswordChange()}
                        >
                          <button type="button" className="_button_4x09j_27 _size-large_4x09j_57 _kind-with-border_4x09j_71">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_17_334)">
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
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="inline items-center text-body-small text-content-tertiary md:text-body-large">Server:</div>
                    <div className="items-center justify-end text-right text-body-small text-content-primary md:justify-start md:text-start md:text-body-large grid"><span className="_passwordText_193hu_3">FTMO-Demo</span></div>
                    <div className="grid min-h-[68px] items-center gap-1">
                      <div className="flex items-center justify-end gap-[8px]">
                        <span className="text-labels-small text-content-tertiary">Copy</span>
                        <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                          <button type="button" aria-label="copy-password" className="_button_4x09j_27 _size-large_4x09j_57 _kind-with-border_4x09j_71">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_6_2803)">
                                <path
                                  d="M15.0061 24H1.22699C0.552147 24 0 23.4479 0 22.773V9.00614C0 8.33129 0.552147 7.77914 1.22699 7.77914H7.77914V1.22699C7.77914 0.552147 8.33129 0 9.00614 0H22.7853C23.4601 0 24.0123 0.552147 24.0123 1.22699V15.0061C24.0123 15.681 23.4601 16.2331 22.7853 16.2331H16.2331V22.7853C16.2331 23.4601 15.681 24 15.0061 24ZM2.45399 21.546H13.7791V14.9939C13.7791 14.319 14.3313 13.7669 15.0061 13.7669H21.5583V2.45399H10.2331V9.00614C10.2331 9.68098 9.68098 10.2331 9.00614 10.2331H2.45399V21.546Z"
                                  fill="currentColor"
                                ></path>
                                <path
                                  d="M15.0061 15.9264H9.0061C8.50303 15.9264 8.08585 15.5092 8.08585 15.0061V9.00613C8.08585 8.50307 8.50303 8.08589 9.0061 8.08589H15.0061C15.5092 8.08589 15.9263 8.50307 15.9263 9.00613V15.0061C15.9263 15.5092 15.5092 15.9264 15.0061 15.9264ZM9.92635 14.0859H14.0859V9.92638H9.92635V14.0859Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_6_2803"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="h-px bg-separators-primary" data-sentry-component="Separator" data-sentry-source-file="Separator.tsx"></div>
                  <h6 className="m-0 text-headings-h6 text-content-primary">Platform: MT5</h6>
                  <div>
                    <div className="mb-4 text-headings-headline text-content-tertiary md:mb-2">Web</div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <span className="mr-[8px] text-content-tertiary">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_22_200)">
                              <path
                                d="M19.589 18.5H4.40902C3.07902 18.5 1.99904 17.34 1.99904 15.93V4.58C1.99904 3.16 3.07902 2 4.40902 2H19.589C20.919 2 21.999 3.16 21.999 4.58V15.92C21.999 17.34 20.919 18.5 19.589 18.5ZM4.40902 4C4.21902 4 3.99905 4.24 3.99905 4.58V15.92C3.99905 16.26 4.21902 16.49 4.40902 16.49H19.589C19.779 16.49 19.999 16.25 19.999 15.92V4.58C19.999 4.24 19.779 4 19.589 4H4.40902Z"
                                fill="currentColor"
                              ></path>
                              <path d="M23 21.57H1C0.45 21.57 0 21.12 0 20.57C0 20.02 0.45 19.57 1 19.57H23C23.55 19.57 24 20.02 24 20.57C24 21.12 23.55 21.57 23 21.57Z" fill="currentColor"></path>
                              <path
                                d="M6.36902 13.96C6.11902 13.96 5.87901 13.84 5.73901 13.61C5.51901 13.26 5.61899 12.8 5.96899 12.58C6.20899 12.43 6.90903 11.92 7.18903 11.45L7.24902 11.35C7.56902 10.8 8.09901 9.88995 9.04901 9.87995H9.05902C10.069 9.87995 10.729 10.98 10.949 11.35C11.349 12.01 11.599 12.25 11.719 12.33C11.819 12.2 12.059 11.82 12.299 10.72C12.699 8.89995 13.689 6.71995 15.149 6.56995C15.749 6.50995 16.619 6.75995 17.329 8.32996C17.559 8.82996 17.819 9.19996 18.109 9.42996C18.429 9.68996 18.489 10.16 18.229 10.48C17.969 10.8 17.499 10.86 17.179 10.6C16.699 10.22 16.289 9.65995 15.969 8.93995C15.629 8.18995 15.359 8.04995 15.309 8.04995C14.999 8.07995 14.189 9.13995 13.769 11.03C13.499 12.24 13.049 13.66 11.969 13.83C10.939 14 10.169 12.93 9.66901 12.11C9.26901 11.44 9.04901 11.37 9.04901 11.37C8.94901 11.43 8.66902 11.91 8.55902 12.1L8.48901 12.21C7.97901 13.08 6.909 13.77 6.789 13.85C6.649 13.92 6.50902 13.96 6.36902 13.96Z"
                                fill="currentColor"
                              ></path>
                            </g>
                            <defs>
                              <clipPath id="clip0_22_200"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                            </defs>
                          </svg>
                        </span>
                        <a className="text-body-small text-content-primary" href="https://mt5demo.ftmo.com/" target="_blank" rel="noopener noreferrer">Open Web</a>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="mb-4 text-headings-headline text-content-tertiary md:mb-2">Desktop</div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <span className="mr-[8px] text-content-tertiary">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_373_59)">
                              <path
                                fill-rule="evenodd"
                                clip-rule="evenodd"
                                d="M0.00749972 11.1989L0 3.39716L9.5999 2.09371V11.1989H0.00753722H0.00749972ZM11.1993 1.86118L23.9955 -0.0012207V11.1989H11.1992L11.1993 1.86118ZM23.9991 12.7987L23.9964 23.9988L11.1997 22.1984V12.7987H23.9991L23.9991 12.7987ZM9.599 21.9938L0.00708723 20.6783V12.7969H9.599V21.9938Z"
                                fill="currentColor"
                              ></path>
                            </g>
                            <defs>
                              <clipPath id="clip0_373_59"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                            </defs>
                          </svg>
                        </span>
                        <a className="text-body-small text-content-primary" href="https://download.mql5.com/cdn/web/ftmo.global.markets/mt5/ftmo5setup.exe" target="_blank" rel="noopener noreferrer">Download for Windows</a>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <span className="mr-[8px] text-content-tertiary">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                              d="M12.0547 5.53846C13.138 5.53846 14.4959 4.8061 15.3045 3.82962C16.0369 2.94469 16.5709 1.70884 16.5709 0.472982C16.5709 0.30515 16.5556 0.137317 16.5251 0C15.3198 0.0457724 13.8703 0.808646 13.0006 1.8309C12.3141 2.60903 11.6885 3.82963 11.6885 5.08074C11.6885 5.26383 11.719 5.44692 11.7343 5.50795C11.8106 5.5232 11.9326 5.53846 12.0547 5.53846ZM8.2403 24C9.72028 24 10.3764 23.0083 12.2225 23.0083C14.0992 23.0083 14.5111 23.9695 16.1589 23.9695C17.7762 23.9695 18.8595 22.4743 19.8818 21.0095C21.0261 19.3312 21.499 17.6834 21.5296 17.6071C21.4228 17.5766 18.3255 16.3102 18.3255 12.7552C18.3255 9.67324 20.7667 8.28481 20.904 8.178C19.2867 5.85887 16.8303 5.79784 16.1589 5.79784C14.3433 5.79784 12.8633 6.89638 11.9326 6.89638C10.9256 6.89638 9.59822 5.85887 8.0267 5.85887C5.03624 5.85887 2 8.33058 2 12.9994C2 15.8983 3.12905 18.965 4.51748 20.9485C5.70756 22.6268 6.74507 24 8.2403 24Z"
                              fill="currentColor"
                            ></path>
                          </svg>
                        </span>
                        <a className="text-body-small text-content-primary" href="https://download.mql5.com/cdn/web/metaquotes.software.corp/mt5/MetaTrader5.pkg.zip" target="_blank" rel="noopener noreferrer">Download for MacOS</a>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="mb-4 text-headings-headline text-content-tertiary md:mb-2">Mobile</div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <span className="mr-[8px] text-content-tertiary">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                              d="M4.94425 8.6032V18.8943H7.51219V22.1345C7.51219 22.9564 8.17793 23.6222 8.99993 23.6222C9.82193 23.6222 10.4877 22.9564 10.4877 22.1345V18.8943H12.5122V22.1345C12.5122 22.9564 13.1779 23.6222 14 23.6222C14.8219 23.6222 15.4877 22.9564 15.4877 22.1345V18.8943H18.0557V8.6032H4.94425Z"
                              fill="currentColor"
                            ></path>
                            <path
                              d="M2.98777 7.61133C2.16576 7.61133 1.5 8.277 1.5 9.09893V15.1683C1.5 15.9903 2.16576 16.6559 2.98777 16.6559C3.80979 16.6559 4.47554 15.9903 4.47554 15.1683V9.09893C4.47554 8.277 3.80979 7.61133 2.98777 7.61133Z"
                              fill="currentColor"
                            ></path>
                            <path
                              d="M20.0123 7.61133C19.1903 7.61133 18.5245 8.277 18.5245 9.09893V15.1683C18.5245 15.9903 19.1903 16.6559 20.0123 16.6559C20.8343 16.6559 21.5 15.9903 21.5 15.1683V9.09893C21.5 8.277 20.8343 7.61133 20.0123 7.61133Z"
                              fill="currentColor"
                            ></path>
                            <path
                              d="M15.104 2.28239L16.1094 0.540031L15.1753 0L14.1495 1.77293C13.3377 1.4231 12.4443 1.22951 11.5001 1.22951C10.5557 1.22951 9.659 1.42649 8.85053 1.77293L7.82475 0L6.88725 0.540031L7.89269 2.28239C6.11619 3.42359 4.94092 5.38332 4.94092 7.6114H18.0523C18.0557 5.38332 16.8839 3.42359 15.104 2.28239ZM8.56187 5.11841C8.195 5.11841 7.89948 4.82291 7.89948 4.4561C7.89948 4.08929 8.195 3.7938 8.56187 3.7938C8.92867 3.7938 9.2242 4.08929 9.2242 4.4561C9.2242 4.82291 8.92867 5.11841 8.56187 5.11841ZM14.4382 5.11841C14.0714 5.11841 13.7759 4.82291 13.7759 4.4561C13.7759 4.08929 14.0714 3.7938 14.4382 3.7938C14.8051 3.7938 15.1006 4.08929 15.1006 4.4561C15.1006 4.82291 14.8017 5.11841 14.4382 5.11841Z"
                              fill="currentColor"
                            ></path>
                          </svg>
                        </span>
                        <a
                          className="text-body-small text-content-primary"
                          href="https://download.mql5.com/cdn/mobile/mt5/android?server=FTMO-Demo,FTMO-Demo2,FTMO-Server,FTMO-Server2,FTMO-Server3,FTMO-Server4,FTMO-Server5"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Download for Android
                        </a>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <span className="mr-[8px] text-content-tertiary">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                              d="M12.0547 5.53846C13.138 5.53846 14.4959 4.8061 15.3045 3.82962C16.0369 2.94469 16.5709 1.70884 16.5709 0.472982C16.5709 0.30515 16.5556 0.137317 16.5251 0C15.3198 0.0457724 13.8703 0.808646 13.0006 1.8309C12.3141 2.60903 11.6885 3.82963 11.6885 5.08074C11.6885 5.26383 11.719 5.44692 11.7343 5.50795C11.8106 5.5232 11.9326 5.53846 12.0547 5.53846ZM8.2403 24C9.72028 24 10.3764 23.0083 12.2225 23.0083C14.0992 23.0083 14.5111 23.9695 16.1589 23.9695C17.7762 23.9695 18.8595 22.4743 19.8818 21.0095C21.0261 19.3312 21.499 17.6834 21.5296 17.6071C21.4228 17.5766 18.3255 16.3102 18.3255 12.7552C18.3255 9.67324 20.7667 8.28481 20.904 8.178C19.2867 5.85887 16.8303 5.79784 16.1589 5.79784C14.3433 5.79784 12.8633 6.89638 11.9326 6.89638C10.9256 6.89638 9.59822 5.85887 8.0267 5.85887C5.03624 5.85887 2 8.33058 2 12.9994C2 15.8983 3.12905 18.965 4.51748 20.9485C5.70756 22.6268 6.74507 24 8.2403 24Z"
                              fill="currentColor"
                            ></path>
                          </svg>
                        </span>
                        <a
                          className="text-body-small text-content-primary"
                          href="https://download.mql5.com/cdn/mobile/mt5/ios?server=FTMO-Demo,FTMO-Demo2,FTMO-Server,FTMO-Server2,FTMO-Server3,FTMO-Server4,FTMO-Server5"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Download for iOS
                        </a>
                      </div>
                    </div>
                  </div>
                  <div role="alert" className="_alertBox_1mkfq_44 _infoAlert_1mkfq_21 mt-4" data-sentry-component="Alert" data-sentry-source-file="Alert.tsx">
                    <div className="flex flex-col items-start gap-[8px] md:flex-row md:items-center md:justify-between md:gap-4">
                      <div className="flex items-start gap-[8px]">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-4 flex-shrink-0">
                          <g clip-path="url(#clip0_17_311)">
                            <path d="M12.6308 4.98669H10.2249V11.2508H12.6308V4.98669Z" fill="currentColor"></path>
                            <path
                              d="M10.5738 13.4862C10.3452 13.7073 10.2249 14.0266 10.2249 14.3582C10.2249 14.6776 10.3572 14.9969 10.5738 15.2303C10.8023 15.4637 11.103 15.5865 11.4278 15.5865C11.7406 15.5865 12.0534 15.4514 12.2819 15.2303C12.5105 14.9969 12.6308 14.6899 12.6308 14.3582C12.6308 14.0389 12.4984 13.7195 12.2819 13.4862C11.8368 13.0194 11.0309 13.0194 10.5738 13.4862Z"
                              fill="currentColor"
                            ></path>
                            <path
                              d="M22.8556 3.68475C22.8556 1.65814 21.2317 0 19.2469 0H3.60879C1.62395 0 0 1.65814 0 3.68475V22.7717C0 23.2631 0.288703 23.7175 0.745816 23.9017C0.890167 23.9632 1.04655 24 1.20293 24C1.51569 24 1.81642 23.8772 2.04498 23.6438L5.49738 20.1556H19.3912C21.376 20.1556 23 18.4974 23 16.4585L22.8556 3.68475ZM19.3912 17.6991H5.00418C4.69142 17.6991 4.37866 17.8219 4.16213 18.0553L2.40586 19.8239V3.68475C2.40586 3.00921 2.94718 2.4565 3.60879 2.4565H19.2469C19.9085 2.4565 20.4498 3.00921 20.4498 3.69703L20.5941 16.4708C20.5941 17.1464 20.0528 17.6991 19.3912 17.6991Z"
                              fill="currentColor"
                            ></path>
                          </g>
                          <defs>
                            <clipPath id="clip0_17_311"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                          </defs>
                        </svg>
                        <span className="text-headings-headline">We recommend using the desktop platform as the webtrader does not store history.</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isShowModalPasswordChange && (
            <form
              id="radix-«rc»"
              aria-describedby="radix-«re»"
              aria-labelledby="radix-«rd»"
              data-state="open"
              className="flex cursor-default flex-col rounded-[4px] bg-background-secondary data-[state=open]:animate-contentShow center-x center-y fixed max-h-[85vh] w-[100vw] max-w-[352px] focus:outline-none sm:w-[90vw] sm:max-w-[768px] _content_aboc3_3"
              data-test-id="passwordChangeModal"
              style={{ pointerEvents: 'auto' }}
            >
              <div className="flex items-baseline justify-between px-4 pt-3">
                <h2 id="radix-«rd»" className="m-0 break-words text-headings-h5 text-content-primary">Master password change</h2>
                <div className="flex-grow"></div>
                <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                  <button type="button" className="_button_4x09j_27 _size-large_4x09j_57 _kind-without-border_4x09j_75 text-content-tertiary">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2.72477 1L1.05505 2.66972L10.3578 11.9725L1 21.3486L2.65138 23L12.0275 13.6422L21.3853 23L23.055 21.3303L13.6972 11.9725L23 2.66972L21.3303 1L12.0275 10.3028L2.72477 1Z" fill="currentColor"></path>
                    </svg>
                  </button>
                </div>
              </div>
              <div className="h-px bg-separators-primary mt-3" data-sentry-component="Separator" data-sentry-source-file="Separator.tsx"></div>
              <div className="px-4 sm:px-[24px] md:px-[32px] lg:px-[40px] flex-basis-0 flex h-min min-h-0 flex-shrink flex-grow flex-col overflow-auto pb-4 pt-3">
                <span style={{
                  position: 'absolute',
                  border: 0,
                  width: '1px',
                  height: '1px',
                  padding: 0,
                  margin: '-1px',
                  overflow: 'hidden',
                  clip: 'rect(0px, 0px, 0px, 0px)',
                  whiteSpace: 'nowrap',
                  overflowWrap: 'normal'
                }}>
                  <p id="radix-«re»">Default modal description placeholder for accessibility</p>
                </span>
                <div className="grid gap-2">
                  <div className="flex flex-col gap-[8px]" data-sentry-component="FieldContainer" data-sentry-source-file="FieldContainer.tsx">
                    <div className="_sectionLabelContainer_8d9j0_14" data-sentry-component="SectionLabel" data-sentry-source-file="SectionLabel.tsx"><span className="_sectionLabel_8d9j0_7">Master password</span></div>
                    <div className="group transition-all duration-150 rounded focus-within:bg-transparent group relative flex w-full border border-solid border-border-secondary bg-background-tertiary focus-within:border-functional-active">
                      <input
                        type="password"
                        name="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="_small_fzuuo_13 max-h-[300px] w-full rounded border-none bg-transparent text-labels-medium text-content-primary caret-content-active placeholder:text-content-primary focus:text-content-secondary !overflow-x-hidden"
                        autoComplete="new-password"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-[8px]" data-sentry-component="FieldContainer" data-sentry-source-file="FieldContainer.tsx">
                    <div className="_sectionLabelContainer_8d9j0_14" data-sentry-component="SectionLabel" data-sentry-source-file="SectionLabel.tsx"><span className="_sectionLabel_8d9j0_7">Verify password</span></div>
                    <div className="group transition-all duration-150 rounded focus-within:bg-transparent group relative flex w-full border border-solid border-border-secondary bg-background-tertiary focus-within:border-functional-active">
                      <input
                        type="password"
                        name="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="_small_fzuuo_13 max-h-[300px] w-full rounded border-none bg-transparent text-labels-medium text-content-primary caret-content-active placeholder:text-content-primary focus:text-content-secondary !overflow-x-hidden"
                        autoComplete="new-password"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-px bg-separators-primary" data-sentry-component="Separator" data-sentry-source-file="Separator.tsx"></div>
              <div className="px-4 sm:px-[24px] md:px-[32px] lg:px-[40px] flex flex-col items-stretch justify-end gap-2 pb-4 pt-3 sm:flex-row">
                <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:justify-end">
                  <button type="button" className="_button_rcmwj_3 _size-large_rcmwj_242 _type-secondary_rcmwj_71 _kind-filled_rcmwj_31 w-full md:w-auto" onClick={() => handleShowModalCredentials()}>Back</button>
                  <button type="submit" className="_button_rcmwj_3 _size-large_rcmwj_242 _type-primary_rcmwj_31 _kind-filled_rcmwj_31 w-full md:w-auto" onClick={() => handleShowModalCredentials()}>Save</button>
                </div>
              </div>
            </form>
          )}

          {isShowModalReadOnlyPasswordChange && (
            <form
              id="radix-«rc»"
              aria-describedby="radix-«re»"
              aria-labelledby="radix-«rd»"
              data-state="open"
              className="flex cursor-default flex-col rounded-[4px] bg-background-secondary data-[state=open]:animate-contentShow center-x center-y fixed max-h-[85vh] w-[100vw] max-w-[352px] focus:outline-none sm:w-[90vw] sm:max-w-[768px] _content_aboc3_3"
              data-test-id="passwordChangeModal"
              style={{ pointerEvents: 'auto' }}
            >
              <div className="flex items-baseline justify-between px-4 pt-3">
                <h2 id="radix-«rd»" className="m-0 break-words text-headings-h5 text-content-primary">Investor password change</h2>
                <div className="flex-grow"></div>
                <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                  <button type="button" className="_button_4x09j_27 _size-large_4x09j_57 _kind-without-border_4x09j_75 text-content-tertiary">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2.72477 1L1.05505 2.66972L10.3578 11.9725L1 21.3486L2.65138 23L12.0275 13.6422L21.3853 23L23.055 21.3303L13.6972 11.9725L23 2.66972L21.3303 1L12.0275 10.3028L2.72477 1Z" fill="currentColor"></path>
                    </svg>
                  </button>
                </div>
              </div>
              <div className="h-px bg-separators-primary mt-3" data-sentry-component="Separator" data-sentry-source-file="Separator.tsx"></div>
              <div className="px-4 sm:px-[24px] md:px-[32px] lg:px-[40px] flex-basis-0 flex h-min min-h-0 flex-shrink flex-grow flex-col overflow-auto pb-4 pt-3">
                <span style={{
                  position: 'absolute',
                  border: 0,
                  width: '1px',
                  height: '1px',
                  padding: 0,
                  margin: '-1px',
                  overflow: 'hidden',
                  clip: 'rect(0px, 0px, 0px, 0px)',
                  whiteSpace: 'nowrap',
                  overflowWrap: 'normal'
                }}>
                  <p id="radix-«re»">Default modal description placeholder for accessibility</p>
                </span>
                <div className="grid gap-2">
                  <div className="flex flex-col gap-[8px]" data-sentry-component="FieldContainer" data-sentry-source-file="FieldContainer.tsx">
                    <div className="_sectionLabelContainer_8d9j0_14" data-sentry-component="SectionLabel" data-sentry-source-file="SectionLabel.tsx"><span className="_sectionLabel_8d9j0_7">New investor password</span></div>
                    <div className="group transition-all duration-150 rounded focus-within:bg-transparent group relative flex w-full border border-solid border-border-secondary bg-background-tertiary focus-within:border-functional-active">
                      <input
                        type="password"
                        name="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="_small_fzuuo_13 max-h-[300px] w-full rounded border-none bg-transparent text-labels-medium text-content-primary caret-content-active placeholder:text-content-primary focus:text-content-secondary !overflow-x-hidden"
                        autoComplete="new-password"
                      />
                    </div>
                  </div>
                  {/* <div className="flex flex-col gap-[8px]" data-sentry-component="FieldContainer" data-sentry-source-file="FieldContainer.tsx">
                    <div className="_sectionLabelContainer_8d9j0_14" data-sentry-component="SectionLabel" data-sentry-source-file="SectionLabel.tsx"><span className="_sectionLabel_8d9j0_7">Verify password</span></div>
                    <div className="group transition-all duration-150 rounded focus-within:bg-transparent group relative flex w-full border border-solid border-border-secondary bg-background-tertiary focus-within:border-functional-active">
                      <input
                        type="password"
                        name="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="_small_fzuuo_13 max-h-[300px] w-full rounded border-none bg-transparent text-labels-medium text-content-primary caret-content-active placeholder:text-content-primary focus:text-content-secondary !overflow-x-hidden"
                        autoComplete="new-password"
                      />
                    </div>
                  </div> */}
                </div>
              </div>
              <div className="h-px bg-separators-primary" data-sentry-component="Separator" data-sentry-source-file="Separator.tsx"></div>
              <div className="px-4 sm:px-[24px] md:px-[32px] lg:px-[40px] flex flex-col items-stretch justify-end gap-2 pb-4 pt-3 sm:flex-row">
                <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:justify-end">
                  <button type="button" className="_button_rcmwj_3 _size-large_rcmwj_242 _type-secondary_rcmwj_71 _kind-filled_rcmwj_31 w-full md:w-auto" onClick={() => handleShowModalCredentials()}>Back</button>
                  <button type="submit" className="_button_rcmwj_3 _size-large_rcmwj_242 _type-primary_rcmwj_31 _kind-filled_rcmwj_31 w-full md:w-auto" onClick={() => handleShowModalCredentials()}>Save</button>
                </div>
              </div>
            </form>
          )}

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
                        <input className="form-control" id="modal_share_input" />

                        <div className="d-flex gap-2 mt-3">
                          <button
                            type="button"
                            id="modal_share_clipboard"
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
                      <a
                        href="#"
                        target="_blank"
                        id="modal_share_facebook"
                        className="badge badge--circle"
                      >
                        <img src="/images/sharing-facebook.svg" alt="facebook" />
                      </a>
                      <a
                        target="_blank"
                        href="#"
                        id="modal_share_twitter"
                        className="badge badge--circle"
                      >
                        <img src="/images/sharing-x.svg" alt="X" />
                      </a>
                      <a
                        target="_blank"
                        href="#"
                        className="badge badge--circle"
                      >
                        <img src="/images/sharing-pinterest.svg" alt="pinterest" />
                      </a>
                      <a
                        target="_blank"
                        href="#"
                        id="modal_share_linkedin"
                        className="badge badge--circle"
                      >
                        <img src="/images/sharing-linkedin.svg" alt="linkedin" />
                      </a>
                      <a
                        target="_blank"
                        href="#"
                        id="modal_share_whatsapp"
                        className="badge badge--circle"
                      >
                        <img src="/images/sharing-whatsapp.svg" alt="whatsapp" />
                      </a>
                      <a
                        target="_blank"
                        href="#"
                        id="modal_share_telegram"
                        className="badge badge--circle"
                      >
                        <img src="/images/sharing-telegram.svg" alt="telegram" />
                      </a>
                      <a
                        target="_blank"
                        href="#"
                        id="modal_share_line"
                        className="badge badge--circle"
                      >
                        <img src="/images/sharing-line.svg" alt="line" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ContactUsModal open={open} onClose={() => setOpen(false)} />

        </div>
      </div>
      <div className={`modal-backdrop fade ${isShowModalLink ? 'show' : ''}`} onClick={() => setShowModalLink(false)}></div>
    </Layout >
  )
}
export default AccountMetriX