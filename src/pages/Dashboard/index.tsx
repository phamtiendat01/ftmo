import React, { useState } from 'react'
import Layout from 'Layout'
import './styles.scss'
import { useNavigate } from 'react-router-dom'

const Dashboard: React.FC = () => {
    const navigate = useNavigate()
    const [numberAccount, getNumberAccount] = useState('')

    const saveLocal = () => {
        localStorage.setItem('account_number', numberAccount)
        navigate('/account-live-metrix')
    }

    return (
        <Layout>
            <div style={{ padding: '20px', margin: '0 auto', textAlign: 'center', height: '100%' }}>
                <input type="text" onChange={(e) => getNumberAccount(e.target.value)} style={{ border: '1px solid black', marginRight: '16px' }} />
                <button onClick={saveLocal}>Submit</button>
            </div>
        </Layout>
    )
}
export default Dashboard