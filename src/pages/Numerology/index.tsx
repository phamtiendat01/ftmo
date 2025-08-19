import React, { Suspense, useEffect, useState } from 'react'
import './style.scss'
// import SvgExample from './SVGExample'
import { mixPostV1 } from 'services/mixin'
import Layout from 'Layout'
import ScrollUnlocker from 'components/FixScroll/ScrollUnlocker'

const Numerology = () => {

  const [getName, setGetName] = useState<string>('Nguyễn văn An')
  const [getBirth, setGetBirth] = useState<string>('')
  const [dataList, getDataList] = useState<any>()

  const SvgExample = React.lazy(() => import("./SVGExample"));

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

  const getData = async () => {
    const getToday = (): string => {
      const today = new Date();
      const dd = String(today.getDate()).padStart(2, '0');
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const yyyy = today.getFullYear();
      return `${dd}/${mm}/${yyyy}`;
    };

    // const res = await mixPostV1('/api/v1/pwi/calculate', {
    //   full_name: getName,
    //   date_of_birth: getBirth,
    //   current_date: getToday
    // })

    const res = await mixPostV1('/api/v1/numerology/calculate', {
      full_name: getName,
      date_of_birth: getBirth,
      current_date: getToday,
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

  useEffect(() => {
    const localeData = localStorage.getItem('user')

    if (localeData) {
      const handleData = JSON.parse(localeData)

      setGetName(`${handleData.first_name} ${handleData.last_name}`)
      const handleDate = handleData.birthday ? formatDate(handleData.birthday) : ''
      setGetBirth(handleDate)

      if (getBirth) {
        getData()
      }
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
                Explore <br />
                <span>Personal Number</span> <br />
                Secrets of Name and Date of Birth
              </h1>
              <div className="form-getdata">
                <div className="title-form">Online Numerology Lookup</div>
                <div className="wrap-inputs">
                  <div className="name-input">
                    <label htmlFor="">Full Name</label>
                    <input type="text" value={getName} onChange={(e) => setGetName(e.target.value)} />
                  </div>
                  <div className="birth-input">
                    <label htmlFor="">Birthday</label>
                    <input type="text" value={getBirth} onChange={handleBirthChange} />
                  </div>
                </div>
                <div className="wrap-btn-search">
                  <button onClick={getData}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                    </svg>
                    Check Now
                  </button>
                </div>
              </div>
            </div>

            <div className="right-block">
              {dataList && getBirth ? (
                <Suspense fallback={<div>Loading chart...</div>}>
                  <SvgExample dataList={dataList} />
                </Suspense>
              ) : (
                <p className="text-please-enter">
                  Please enter your birthday to show your star chart
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Numerology