import React, { useState } from 'react'
import Layout from 'Layout'
import './styles.scss'
import TradingChart from './TradingChart'
import { useNavigate } from 'react-router-dom'
import { Tooltip } from 'antd'
import { mixGetV2 } from 'services/mixin'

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

const Dashboard: React.FC = () => {
    const navigate = useNavigate()
    const [numberAccount, getNumberAccount] = useState('')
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

    const saveLocal = () => {
        localStorage.setItem('account_number', numberAccount)
        navigate('/account-live-metrix')
    }
    // State cho từng input
    const [capital, setCapital] = useState(50000)
    const [win, setWin] = useState(50)
    const [rrr, setRRR] = useState(1)
    const [iterations, setIterations] = useState(100)
    const [lines, setLines] = useState(10)
    const [rick, setRick] = useState(10)

    // Hàm tăng/giảm
    const handleChange = (setter: React.Dispatch<React.SetStateAction<number>>, value: number, min: number, max: number, step = 1) => {
        setter((prev) => {
            let next = prev + value * step
            if (next < min) next = min
            if (next > max) next = max
            return Number(next.toFixed(8))
        })
    }

    const sendData = async() => {
        const res = await mixGetV2(`/tool/simulator-matrix-rr-risk?matrix_balance_size=10&matrix_number_trades=10&matrix_rr=10&matrix_list_winrate=0.4%2C%200.5%2C%200.6%2C%200.7&matrix_list_risk_percent=0.002%2C%200.0025%2C%200.003%2C%200.0035%2C%200.004&chart_balance_size=${capital}&chart_lines=${lines}&chart_number_trades=${iterations}&chart_winrate=${win / 100}&chart_rr=${rrr}&chart_risk_percent=${rick / 100}`)

        if (res) {
            setIsShowRun(true)
            setAvgDataTable(res.analyze_equity_curves.avg_equity)
            setEquityCurves(res.equity_curves)
        }
    }

    return (
        <Layout>
            <nav className="breadcrumb__container mb-3">
                <div className="breadcrumb__gradient breadcrumb__gradient--left" data-gradient="left" style={{ display: 'none' }}></div>
                <ul className="breadcrumb" data-breadcrumb-scroll-container="">
                    <li className="breadcrumb-item"><a href="/accounts-overview">Trader</a></li>
                    <li className="breadcrumb-item active">
                        Equity Simulator
                    </li>
                </ul>
                <div className="breadcrumb__gradient breadcrumb__gradient--right" data-gradient="right" style={{ display: 'none' }}></div>
            </nav>

            <div className="section-header mb-4">
                <div className="section-title">
                    <div className="section-title__title-wrap">
                        <div className="section-title--main">Equity Simulator</div>
                    </div>
                    <p className='!text-sm !font-medium !mb-0'>Equity Simulator is your trading flight simulator – test different scenarios of capital, risk, and reward before you step into the real market.</p>
                </div>
            </div>

            <div className="portlet">
                <div className="portlet__body pt-0">
                    <form id="equity_simulator_form" action="#" method="post">
                        <div className="row">
                            {/* Capital */}
                            <div className="col-12 col-md-4">
                                <Tooltip title="Your starting capital for the simulation. Choose a realistic amount to see how your account could evolve. 👉 Example: $50,000.">
                                    <label htmlFor="capital" className="col-form-label">
                                        <span>Capital</span>
                                        <i className="bi bi-info-circle ms-1"></i>
                                    </label>
                                </Tooltip>
                                <div className="number-input__parent">
                                    <span
                                        className="number-input__arrow number-input__before"
                                        onClick={() => handleChange(setCapital, -1, 1, 100000000, 1000)}
                                        style={{ cursor: 'pointer' }}
                                    ></span>
                                    <input
                                        className="form-control text-success number-input__input"
                                        value={capital.toLocaleString(undefined, { minimumFractionDigits: 2 })}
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
                                    <span
                                        className="number-input__arrow number-input__after"
                                        onClick={() => handleChange(setCapital, 1, 1, 100000000, 1000)}
                                        style={{ cursor: 'pointer' }}
                                    ></span>
                                </div>
                                <div className="invalid-feedback">min. 1</div>
                            </div>
                            {/* Win rate */}
                            <div className="col-12 col-md-4 mt-2 mt-md-0">
                                <Tooltip title="The percentage of winning trades you expect on average. Even a modest win rate can be profitable with a good RRR. 👉 Try 50% to start.">
                                    <label htmlFor="win" className="col-form-label">
                                        <span>Win rate</span>
                                        <i className="bi bi-info-circle ms-1"></i>
                                    </label>
                                </Tooltip>
                                <div className="number-input__parent">
                                    <span
                                        className="number-input__arrow number-input__before"
                                        onClick={() => handleChange(setWin, -1, 0, 100)}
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
                                        onClick={() => handleChange(setWin, 1, 0, 100)}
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
                                        value={rrr.toFixed(2)}
                                        data-decimals="2"
                                        onChange={e => setRRR(Number(e.target.value))}
                                    />
                                    <input
                                        name="rrr"
                                        className="number-input__hidden"
                                        value={rrr.toFixed(2)}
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
                                <div className="invalid-feedback">is required</div>
                            </div>
                        </div>
                        <div className="row mt-2">
                            {/* Iterations */}
                            <div className="col-12 col-md-4">
                                <Tooltip title="Number of trades in this simulation. More trades give you a clearer and more realistic account journey. 👉 Try 100 trades to see long-term growth.">
                                    <label htmlFor="iterations" className="col-form-label">
                                        <span>Iterations</span>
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
                                <div className="invalid-feedback">min. 1</div>
                            </div>
                            {/* Lines */}
                            <div className="col-12 col-md-4 mt-2 mt-md-0">
                                <Tooltip title="Number of equity curves to display at once. More lines = more possible scenarios to compare. 👉 Try 10 lines to explore different outcomes.">
                                    <label htmlFor="lines" className="col-form-label">
                                        <span>Lines</span>
                                        <i className="bi bi-info-circle ms-1"></i>
                                    </label>
                                </Tooltip>
                                <div className="number-input__parent">
                                    <span
                                        className="number-input__arrow number-input__before"
                                        onClick={() => handleChange(setLines, -1, 1, 100)}
                                        style={{ cursor: 'pointer' }}
                                    ></span>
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
                                    <span
                                        className="number-input__arrow number-input__after"
                                        onClick={() => handleChange(setLines, 1, 1, 100)}
                                        style={{ cursor: 'pointer' }}
                                    ></span>
                                </div>
                                <div className="invalid-feedback">0 - 100</div>
                            </div>
                            {/* Risk percent */}
                            <div className="col-12 col-md-4 mt-2 mt-md-0">
                                <Tooltip title="The percentage of capital you risk per trade. A balanced level keeps you safe and growing. 👉 Try 2% for stability and growth.">
                                    <label htmlFor="lines" className="col-form-label">
                                        <span>Risk Percent</span>
                                        <i className="bi bi-info-circle ms-1"></i>
                                    </label>
                                </Tooltip>
                                <div className="number-input__parent">
                                    <span
                                        className="number-input__arrow number-input__before"
                                        onClick={() => handleChange(setRick, -1, 1, 100)}
                                        style={{ cursor: 'pointer' }}
                                    ></span>
                                    <input
                                        className="form-control text-success number-input__input"
                                        value={rick}
                                        data-decimals="0"
                                        onChange={e => setRick(Number(e.target.value))}
                                    />
                                    <input
                                        name="rick"
                                        className="number-input__hidden"
                                        value={rick}
                                        type="number"
                                        min="1"
                                        max="100"
                                    />
                                    <span
                                        className="number-input__arrow number-input__after"
                                        onClick={() => handleChange(setRick, 1, 1, 100)}
                                        style={{ cursor: 'pointer' }}
                                    ></span>
                                </div>
                                <div className="invalid-feedback">0 - 100</div>
                            </div>
                        </div>
                        <hr className="my-4 my-lg-5" />
                        <div className="row mb-lg-3">
                            <div className="col-12 col-md-4"></div>
                            <div className="col-12 col-md-4">
                                <button type="button" className="btn btn-primary btn--fluid" id="btn_run_equity_simulation" data-is-initialized="true" onClick={sendData}>
                                    <span className="equity-simulation__btn--compute">Run</span>
                                    <span className="equity-simulation__btn--loading d-none"> Running <div style={{ color: "white", backgroundColor: "#0781fe" }}></div> </span>
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>

            {isShowRun && avgDataTable && equityCurves && (<>
                <div className="row mt-4" id="equity_simulation_header" style={{ display: 'block' }}>
                    <div className="col-12">
                        <h6>Trading Account</h6>
                    </div>
                </div>

                <div id="equity_simulation_div" style={{ display: 'block' }}>
                    <div className="portlet equity-simulation__chart">
                        <div className="portlet__body" style={{ padding: '0' }}>
                            <div className="row">
                                <div className="col-12">
                                    <div className="text-center">
                                        <TradingChart equityCurves={equityCurves} avgDataTable={avgDataTable} />
                                    </div>
                                </div>
                                <div className="col-12">
                                    <div className="text-center">
                                        The black line resembles the average of result curves.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="portlet mt-4 p-0">
                    <div className="portlet__body pt-0">
                        <div id="equity_simulation_table">
                            <div className="equity-simulation__table">
                                <div className="">
                                    <div className="equity-simulation__row">
                                        <div className="equity-simulation__col">
                                            <Tooltip title="Minimum Equity out of all simulations.">
                                                <div className="text-primary">
                                                    <span>Min equity</span>
                                                    <i className="bi bi-info-circle ms-1"></i>
                                                </div>
                                            </Tooltip>
                                        </div>
                                        <div className="equity-simulation__col bg--mild">{Number(avgDataTable.min_equity).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                                    </div>
                                    <div className="equity-simulation__row">
                                        <div className="equity-simulation__col">
                                            <Tooltip title="Maximum Equity out of all simulations.">
                                                <div className="text-primary">
                                                    <span>Max equity</span>
                                                    <i className="bi bi-info-circle ms-1"></i>
                                                </div>
                                            </Tooltip>
                                        </div>
                                        <div className="equity-simulation__col bg--mild">{Number(avgDataTable.max_equity).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                                    </div>
                                    <div className="equity-simulation__row">
                                        <div className="equity-simulation__col">
                                            <Tooltip title="Most winners in a row.">
                                                <div className="text-primary">
                                                    <span>Max consecutive winners</span>
                                                    <i className="bi bi-info-circle ms-1"></i>
                                                </div>
                                            </Tooltip>
                                        </div>
                                        <div className="equity-simulation__col bg--mild">{avgDataTable.max_consecutive_winners}</div>
                                    </div>
                                    <div className="equity-simulation__row">
                                        <div className="equity-simulation__col">
                                            <Tooltip title="Most losers in a row.">
                                                <div className="text-primary">
                                                    <span>Max consecutive losers</span>
                                                    <i className="bi bi-info-circle ms-1"></i>
                                                </div>
                                            </Tooltip>
                                        </div>
                                        <div className="equity-simulation__col bg--mild">{avgDataTable.max_consecutive_losers}</div>
                                    </div>
                                </div>
                                <div className="">
                                    <div className="equity-simulation__row">
                                        <div className="equity-simulation__col">
                                            <Tooltip title="Maximum drawdown out of all simulations.">
                                                <div className="text-primary">
                                                    <span>Max drawdown</span>
                                                    <i className="bi bi-info-circle ms-1"></i>
                                                </div>
                                            </Tooltip>
                                        </div>
                                        <div className="equity-simulation__col bg--mild">{avgDataTable.max_drawdown_percent}%</div>
                                    </div>
                                    <div className="equity-simulation__row">
                                        <div className="equity-simulation__col">
                                            <Tooltip title="Average drawdown out of all simulations.">
                                                <div className="text-primary">
                                                    <span>Avg drawdown</span>
                                                    <i className="bi bi-info-circle ms-1"></i>
                                                </div>
                                            </Tooltip>
                                        </div>
                                        <div className="equity-simulation__col bg--mild">{avgDataTable.avg_drawdown_percent}%</div>
                                    </div>
                                    <div className="equity-simulation__row">
                                        <div className="equity-simulation__col">
                                            <Tooltip title="Average maximum drawdown of all lines.">
                                                <div className="text-primary">
                                                    <span>Avg max drawdown.</span>
                                                    <i className="bi bi-info-circle ms-1"></i>
                                                </div>
                                            </Tooltip>
                                        </div>
                                        <div className="equity-simulation__col bg--mild">10.12%</div>
                                    </div>
                                    <div className="equity-simulation__row d-none d-xl-grid">
                                        <div className="equity-simulation__col">&nbsp;</div>
                                        <div className="equity-simulation__col bg--mild">&nbsp;</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </>)}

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
                            opportunity analysis or similar general recommendation regarding the trading of investment instruments. LUMIR only provides services of simulated trading and educational tools for traders. The information on this site is not directed
                            at residents in any country or jurisdiction where such distribution or use would be contrary to local laws or regulations. LUMIR companies do not act as a broker and do not accept any deposits. The offered technical solution for the
                            LUMIR platforms and data feed is powered by liquidity providers.
                        </p>
                    </div>
                </div>
            </div>
        </Layout>
    )
}
export default Dashboard