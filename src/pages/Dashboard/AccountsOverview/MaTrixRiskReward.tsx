import React, { useState } from 'react';
import Layout from "Layout";
import { mixGetV2 } from 'services/mixin';
import { Input, Select, Button } from 'antd';

const Dashboard: React.FC = () => {
    const [rr, setrr] = useState(1)
    const [listRiskPrecent, setListRiskPrecent] = useState([0.002, 0.0025, 0.003, 0.0035, 0.004])
    const [numberTrades, setNumberTrades] = useState(50)
    const [listWinRate, setListWinRate] = useState([0.4, 0.5, 0.6, 0.7, 0.8, 0.9])
    const [listData, setListData] = useState([])

    const calculate = async () => {
        const res = await mixGetV2('/tool/simulator-matrix-rr-risk', {
            matrix_rr: rr,
            matrix_list_risk_percent: listRiskPrecent.toString(),
            matrix_number_trades: numberTrades,
            matrix_list_winrate: listWinRate.toString()
        });
        setListData(res.result_matrix);
    };

    const find1 = (risk: any) => {
        const findData = listData.find((x: any) => x.risk_percent === Number(risk)) as any
        return findData ? findData.reward_percent : 0;
    }

    const find2 = (risk: any, winrate: any) => {
        const findData = listData.find((x: any) => x.risk_percent === Number(risk) && x.winrate === Number(winrate)) as any
        return findData ? findData.profit_percent : 0;
    }

    const find0 = (winrate: any) => {
        const findData = listData.find((x: any) => x.winrate === Number(winrate)) as any
        return findData ? findData.count_win_trades : 0;
    }

    return (
        <Layout>
            <div style={{ display: 'flex', gap: 10 }}>
                <Input
                    value={rr}
                    onChange={(e: any) => {
                        setrr(e.target.value)
                        setListData([])
                    }}
                    placeholder='matrix_rr'
                />
                <Select
                    value={listRiskPrecent}
                    mode="tags"
                    style={{ width: '100%' }}
                    placeholder="matrix_list_risk_percent"
                    onChange={(e) => {
                        setListRiskPrecent(e)
                        setListData([])
                    }}
                    options={[]}
                />
                <Input
                    value={numberTrades}
                    onChange={(e: any) => {
                        setNumberTrades(e.target.value)
                        setListData([])
                    }}
                    placeholder='matrix_number_trades'
                />
                <Select
                    value={listWinRate}
                    mode="tags"
                    style={{ width: '100%' }}
                    placeholder="matrix_list_winrate"
                    onChange={(e) => {
                        setListWinRate(e)
                        setListData([])
                    }}
                    options={[]}
                />
            </div>
            <Button type="primary" onClick={calculate}>Run </Button>

            <div className='table-responsive'>
                {listData.length > 0 &&
                    <table className='table-custom'>
                        <thead>
                            <tr>
                                <th rowSpan={3}>% Lãi</th>
                                <th rowSpan={3}>% Lỗ</th>
                                <th rowSpan={3}>Tỷ lệ lãi / lỗ</th>
                                <th colSpan={listWinRate.length}>Tỷ lệ chiến thắng / Số lệnh thắng (Win rate)</th>
                            </tr>
                            <tr>
                                {Array.isArray(listWinRate) && listWinRate.map((rate, idx) => (
                                    <th key={idx}>{(Number(rate) * 100).toFixed(0)}%</th>
                                ))}
                            </tr>
                            <tr>
                                {Array.isArray(listWinRate) && listWinRate.map((rate, idx) => (
                                    <th key={idx}>{find0(rate)}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {Array.isArray(listRiskPrecent) && listRiskPrecent.map((risk, idx) => (
                                <tr key={idx}>
                                    <td>{(Number(find1(risk)) * 100).toFixed(2)}%</td>
                                    <td>{(Number(risk) * 100).toFixed(2)}%</td>
                                    <td>{rr}</td>
                                    {Array.isArray(listWinRate) && listWinRate.map((rate, idx) => (
                                        <th key={`${rate}-${idx}`}>{(Number(find2(risk, rate)) * 100).toFixed(2)}%</th>
                                    ))}

                                </tr>
                            ))}
                        </tbody>
                    </table>
                }
            </div>
        </Layout>
    )
}
export default Dashboard