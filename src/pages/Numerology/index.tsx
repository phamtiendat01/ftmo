import React, { Suspense, useEffect, useState } from 'react'
import './style.scss'
// import SvgExample from './SVGExample'
import { mixPostV1 } from 'services/mixin'
import Layout from 'Layout'
import dayjs from 'dayjs'
import ScrollUnlocker from 'components/FixScroll/ScrollUnlocker'
import { Form, DatePicker, Tooltip } from 'antd';
import { CalendarOutlined, InfoCircleOutlined, } from '@ant-design/icons';
import { Link } from 'react-router-dom'

const Numerology = () => {

  const [getName, setGetName] = useState<string>('Nguyễn văn An')
  const [getBirth, setGetBirth] = useState<string>('')
  const [dataList, getDataList] = useState<any>()
  const [today, setToday] = useState<string>('')

  const SvgExample = React.lazy(() => import("./SVGExample"));

  const getToday = () => {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    setToday(`${dd}/${mm}/${yyyy}`);
  };

  const getData = async () => {
    // const res = await mixPostV1('/api/v1/pwi/calculate', {
    //   full_name: getName,
    //   date_of_birth: getBirth,
    //   current_date: getToday
    // })

    console.log(getBirth, today)

    const newDate = getBirth.replaceAll("-", "/");

    const res = await mixPostV1('/api/v1/numerology/calculate', {
      full_name: getName,
      date_of_birth: newDate,
      current_date: today,
      locale: 'en'
    })

    if (res.success) {
      getDataList(res.data)
    }
  }

  function formatDate(dateString: string) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // tháng tính từ 0
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
  }

  const handleDataDate = () => {
    const localeData = localStorage.getItem('user')
    getToday()

    if (localeData) {
      const handleData = JSON.parse(localeData)

      setGetName(`${handleData.first_name} ${handleData.last_name}`)
      const handleDate = handleData.birthday ? formatDate(handleData.birthday) : ''
      setGetBirth(handleDate)
    }
  }

  useEffect(() => {
    handleDataDate()
  }, [])

  useEffect(() => {
    if (getBirth) {
      getData()
    }
  }, [getBirth])

  return (
    <Layout>
      <ScrollUnlocker />
      <div className="wrap-page">
        <div className="container">
          <div className="slit-page">
            <div className="left-block">
              <h6>BEQ Family Numerology</h6>
              <h1>
                Discover <br />
                <span>the Trader Behavioral Index</span> <br />
                Decode your Trading DNA.
              </h1>
              <div className="form-getdata">
                <ul>
                  <li>Uncover whether your decisions are driven by logic, emotion, discipline, or intuition.</li>
                  <li>Reveal the hidden patterns shaping your trades.</li>
                  <li>Identify the strengths to amplify & the weaknesses to adjust for sustainable success.</li>
                </ul>
                {/* <div className="title-form">Online Numerology Lookup</div> */}
                {/* <div className="wrap-inputs">
                  <div className="name-input">
                    //<label htmlFor="">Full Name</label>
                    <input type="text" value={getName} onChange={(e) => setGetName(e.target.value)} />
                  </div>
                  <div className="birth-input">
                    <label htmlFor="">Birthday</label> */}
                {/* <input type="text" value={getBirth} onChange={handleBirthChange} /> */}
                {/* <DatePicker
                      style={{ width: '100%' }}
                      format="DD-MM-YYYY"
                      value={getBirth ? dayjs(getBirth, "DD/MM/YYYY") : null}
                      onChange={(_, dateString) => {
                        setGetBirth(dateString as string);
                      }}
                    /> */}
                {/* </div>
                </div> */}
                {/* <div className="wrap-btn-search">
                  <button onClick={getData}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                    </svg>
                    Check Now
                  </button>
                </div> */}
              </div>
            </div>

            <div className="right-block">
              {dataList && getBirth ? (
                <Suspense fallback={<div>Loading chart...</div>}>
                  <SvgExample dataList={dataList} />
                </Suspense>
              ) : (
                <div className='wrap-btn-checknow'>
                  <p>Please update tour birthday to see your star chart</p>
                  <div className="wrap-btn-search">
                    <Link to='/profile'>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                      </svg>
                      Update Now
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Numerology