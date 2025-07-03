import React, { useState } from 'react'
import Layout from 'Layout'
import './styles.scss'
import TradingChart from './TradingChart'
import { useNavigate } from 'react-router-dom'
import { Tooltip } from 'antd'

const Dashboard: React.FC = () => {
    const navigate = useNavigate()
    const [numberAccount, getNumberAccount] = useState('')
    const [isShowRun, setIsShowRun] = useState(false)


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

    // Hàm tăng/giảm
    const handleChange = (setter: React.Dispatch<React.SetStateAction<number>>, value: number, min: number, max: number, step = 1) => {
        setter((prev) => {
            let next = prev + value * step
            if (next < min) next = min
            if (next > max) next = max
            return Number(next.toFixed(8))
        })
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
                </div>
            </div>

            <div className="portlet">
                <div className="portlet__body pt-0">
                    <form id="equity_simulator_form" action="#" method="post">
                        <div className="row">
                            {/* Capital */}
                            <div className="col-12 col-md-4">
                                <Tooltip title="Your starting capital.">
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
                                <Tooltip title="Your average win rate.">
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
                                <Tooltip title="Reward to Risk Ratio">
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
                                <Tooltip title="Number of trades within one simulation.">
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
                                <Tooltip title="Number of simulations.">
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
                        </div>
                        <hr className="my-4 my-lg-5" />
                        <div className="row mb-lg-3">
                            <div className="col-12 col-md-4"></div>
                            <div className="col-12 col-md-4">
                                <button onClick={() => setIsShowRun(true)} type="button" className="btn btn-primary btn--fluid" id="btn_run_equity_simulation" data-is-initialized="true">
                                    <span className="equity-simulation__btn--compute">Run</span>
                                    <span className="equity-simulation__btn--loading d-none"> Running <div style={{ color: "white", backgroundColor: "#0781fe" }}></div> </span>
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>

            {isShowRun && (<>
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
                                        <TradingChart />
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
                                        <div className="equity-simulation__col bg--mild">41,500.00</div>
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
                                        <div className="equity-simulation__col bg--mild">58,000.00</div>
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
                                        <div className="equity-simulation__col bg--mild">7</div>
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
                                        <div className="equity-simulation__col bg--mild">8</div>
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
                                        <div className="equity-simulation__col bg--mild">17.82%</div>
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
                                        <div className="equity-simulation__col bg--mild">2.51%</div>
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
                            opportunity analysis or similar general recommendation regarding the trading of investment instruments. FTMO only provides services of simulated trading and educational tools for traders. The information on this site is not directed
                            at residents in any country or jurisdiction where such distribution or use would be contrary to local laws or regulations. FTMO companies do not act as a broker and do not accept any deposits. The offered technical solution for the
                            FTMO platforms and data feed is powered by liquidity providers.
                        </p>
                    </div>
                </div>
            </div>
        </Layout>
    )
}
export default Dashboard