
import { useState } from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Layout from 'LayoutOfNumerologist'
import './styles.scss'
import TabMain from './components/TabMain';
import TabCore from './components/TabCore';

const Dashboard: React.FC = () => {
    const [ activeTab,setActiveTab] = useState<'main' | 'core'>('main')

    const handleClickTab = (tab: 'main' | 'core') => {
        setActiveTab(tab)
    }


    return ( 
        <Layout>
            <div className='page-numerology'>

                {/* <nav className="breadcrumb__container mb-3">
                    <div className="breadcrumb__gradient breadcrumb__gradient--left" data-gradient="left" style={{ display: 'none' }}></div>
                    <ul className="breadcrumb" data-breadcrumb-scroll-container="">
                        <li className="breadcrumb-item"><a href="/accounts-overview">Trader</a></li>
                        <li className="breadcrumb-item active">
                            Numerologist
                        </li>
                    </ul>
                    <div className="breadcrumb__gradient breadcrumb__gradient--right" data-gradient="right" style={{ display: 'none' }}></div>
                </nav> */}
                <div className='space-bg__image'></div>

                <div className='numerologist-container'>
                    <div className='tab-head'>
                        <div 
                            className={`tab ${activeTab==='main'?'active':''}`}
                            onClick={()=>handleClickTab('main')}
                        >My Daily <br/>reading</div>
                        <div 
                            className={`tab ${activeTab==='core'?'active':''}`}
                            onClick={()=>handleClickTab('core')}
                        >My core <br/>numbers</div>
                        {/* <div className='tab-head-border-bottom'>
                            <img src='/images/border-bottom.png' alt='border'/>
                        </div> */}
                    </div>
                    <div className='tab-content-container'>
                        {/* <div id='tab-main' className='tab-content active'>
                            
                        </div>
                        <div id='tab-core' className='tab-content active'>
                            
                        </div> */}
                        {activeTab==='main' && <TabMain/>}
                        {activeTab==='core' && <TabCore/>}
                        {/* <MySlider/> */}
                    </div>
                </div>
            </div>
        </Layout>
     );
}

export default Dashboard;