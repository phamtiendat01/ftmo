import React, { useState } from 'react';
import Layout from "Layout";

const Dashboard: React.FC = () => {
    const [rr, setrr] = useState('')
    const [listRiskPrecent, setListRiskPrecent] = useState('')
    const [numberTrades, setNumberTrades] = useState('')
    const [listWinRate, setListWinRate] = useState('')

    return(
        <Layout>
            <div style={{display: 'flex', gap:10}}>
                <input
                    value={rr}
                    onChange={(e)=> setrr(e.target.value)}
                    style={{background: '#ffffff',  border: '1px solid #ccc'}}
                />
                <input
                    value={listRiskPrecent}
                    onChange={(e)=> setListRiskPrecent(e.target.value)}
                    style={{background: '#ffffff',  border: '1px solid #ccc',}}
                />
                <input
                    value={numberTrades}
                    onChange={(e)=> setNumberTrades(e.target.value)}
                    style={{background: '#ffffff',  border: '1px solid #ccc',}}
                />
                <input
                    value={listWinRate}
                    onChange={(e)=> setListWinRate(e.target.value)}
                    style={{background: '#ffffff',  border: '1px solid #ccc',}}
                />

            </div>
        </Layout>
    )
}
export default Dashboard