
import { useEffect, useState } from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Layout from 'LayoutOfNumerologist'
import './styles.scss'
import TabMain from './components/TabMain';
import TabCore from './components/TabCore';
import { mixPostV1 } from 'services/mixin';

const Dashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'main' | 'core'>('main')
    const [isShow, setIsShow] = useState<boolean>(false)
    const [getBirth, setGetBirth] = useState<string>('11/02/2005')
    const [listData, setListData] = useState<any>()
    const [today, setToday] = useState<string>('')

    const handleBirthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let input = e.target.value.replace(/\D/g, '').slice(0, 8);

        let day = '';
        let month = '';
        let year = '';

        if (input.length >= 2) {
            day = input.slice(0, 2);
            let dayNum = parseInt(day);
            if (dayNum > 31) day = '31';
        } else {
            day = input.slice(0, input.length);
        }

        if (input.length >= 4) {
            month = input.slice(2, 4);
            let monthNum = parseInt(month);
            if (monthNum > 12) month = '12';
        } else if (input.length > 2) {
            month = input.slice(2);
        }

        if (input.length > 4) {
            year = input.slice(4);
        }

        // Kiểm tra ngày hợp lệ
        if (day && month && year.length >= 4) {
            const dayNum = parseInt(day);
            const monthNum = parseInt(month);
            const yearNum = parseInt(year);

            const maxDay = getMaxDayOfMonth(monthNum, yearNum);
            if (dayNum > maxDay) {
                day = String(maxDay).padStart(2, '0');
            }
        }

        // Format lại
        let formatted = '';
        if (input.length <= 2) {
            formatted = day;
        } else if (input.length <= 4) {
            formatted = `${day}/${month}`;
        } else {
            formatted = `${day}/${month}/${year}`;
        }

        setGetBirth(formatted);
    };

    const getMaxDayOfMonth = (month: number, year: number): number => {
        if (month === 2) {
            return isLeapYear(year) ? 29 : 28;
        } else if ([4, 6, 9, 11].includes(month)) {
            return 30;
        } else {
            return 31;
        }
    };

    const isLeapYear = (year: number): boolean => {
        return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    };

    const handleClickTab = (tab: 'main' | 'core') => {
        setActiveTab(tab)
    }

    const getToday = (): any => {
        const today = new Date();
        const dd = String(today.getDate()).padStart(2, '0');
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const yyyy = today.getFullYear();
        const data =  `${yyyy}-${mm}-${dd}`;
        setToday(data)
    };

    useEffect(() => {
        getToday()
        getData()
    }, [])

    const getData = async(date?: string) => {

        const day = JSON.parse(localStorage.getItem('user') || '{}').birthday
        console.log(day)
        function formatDate(dateString: string) {
            const date = new Date(dateString);
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0'); // tháng bắt đầu từ 0
            const day = String(date.getDate()).padStart(2, '0');
            return `${year}-${month}-${day}`;
        }

        const getDay = formatDate(day)
        console.log(getDay)

        const res = await mixPostV1('/api/v1/daily-reading', {
            "birth_date": getDay, 
            "current_date": date ? date : today
        })

        if (res.status) {
            setListData(res.data)
            setIsShow(true)
        }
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
                {isShow && <div className='space-bg__image'></div>}

                {isShow && <div className='numerologist-container'>
                    <div className='tab-head'>
                        <div
                            className={`tab ${activeTab === 'main' ? 'active' : ''}`}
                            onClick={() => handleClickTab('main')}
                        >My Daily <br />reading</div>
                        {/* <div
                            className={`tab ${activeTab === 'core' ? 'active' : ''}`}
                            onClick={() => handleClickTab('core')}
                        >My core <br />numbers</div> */}
                        {/* <div className='tab-head-border-bottom'>
                            <img src='/images/border-bottom.png' alt='border'/>
                        </div> */}
                    </div>
                    <div className='tab-content-container'>
                        {/* <div id='tab-main' className='tab-content active'>
                            
                        </div>
                        <div id='tab-core' className='tab-content active'>
                            
                        </div> */}
                        {activeTab === 'main' && <TabMain listData={listData} getData={getData} />}
                        {/* {activeTab === 'core' && <TabCore />} */}
                        {/* <MySlider/> */}
                    </div>
                </div>}

                {/* <div className="left-block-numerlogist">
                    <div className="form-getdata">
                        <div className="title-form">Tra Cứu Số Học Online</div>
                        <div className="wrap-inputs">
                            <div className="birth-input">
                                <label htmlFor="">Sinh nhật</label>
                                <input type="text" value={getBirth} onChange={handleBirthChange} />
                            </div>
                        </div>
                        <div className="wrap-btn-search">
                            <button onClick={() => getData()}>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                                </svg>
                                Tra cứu ngay
                            </button>
                        </div>
                    </div>
                </div> */}
            </div>
        </Layout>
    );
}

export default Dashboard;