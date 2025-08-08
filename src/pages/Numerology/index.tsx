import { useEffect, useState } from 'react'
import './style.scss'
import SvgExample from './SVGExample'
import { mixPostV1 } from 'services/mixin'

const Numerology = () => {

  const [getName, setGetName] = useState<string>('Nguyễn văn An')
  const [getBirth, setGetBirth] = useState<string>('12/12/2000')
  const [dataList, getDataList] = useState<any>()

  const getData = async () => {
    const getToday = (): string => {
      const today = new Date();
      const dd = String(today.getDate()).padStart(2, '0');
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const yyyy = today.getFullYear();
      return `${dd}/${mm}/${yyyy}`;
    };

    const res = await mixPostV1('/api/v1/pwi/calculate', {
      full_name: getName,
      date_of_birth: getBirth,
      current_date: getToday
    })

    if (res.success) {
      getDataList(res.data)
    }
  }

  useEffect(() => {
    getData()
  }, [])

  return (
    <div className="wrap-page">
      <div className="container">
        <div className="slit-page">
          <div className="left-block">
            <h6>BEQ FAMILY SỐ HỌC</h6>
            <h1>
              Khám Phá <br />
              <span>Con Số Cá Nhân</span> <br />
              Bí Mật Tên Và Ngày Sinh
            </h1>
            <div className="form-getdata">
              <div className="title-form">Tra Cứu Số Học Online</div>
              <div className="wrap-inputs">
                <div className="name-input">
                  <label htmlFor="">Họ Tên</label>
                  <input type="text" value={getName} onChange={(e) => setGetName(e.target.value)} />
                </div>
                <div className="birth-input">
                  <label htmlFor="">Sinh nhật</label>
                  <input type="text" value={getBirth} onChange={(e) => setGetBirth(e.target.value)} />
                </div>
              </div>
              <div className="wrap-btn-search">
                <button onClick={getData}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                  </svg>
                  Tra cứu ngay
                </button>
              </div>
            </div>
          </div>

          <div className="right-block">
            {dataList && <SvgExample dataList={dataList} />}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Numerology