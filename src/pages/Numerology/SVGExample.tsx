import { useEffect, useState } from "react";
import { mixGetV1 } from "services/mixin";

interface SvgExampleProp {
  dataList: any
}

export default function SvgExample(props: SvgExampleProp) {

  const { dataList } = props

  const [isShowPopup, setIsShowPopup] = useState<number>(0)
  const [maturityContent, setMaturityContent] = useState<{ title: string; content: string }>({ title: "", content: "" })
  const [lifepathContent, setLifepathContent] = useState<{ title: string; content: string }>({ title: "", content: "" })
  const [linkConnectionContent, setLinkConnectionContent] = useState<{ title: string; content: string }>({ title: "", content: "" })
  const [lifePurposeContent, setlifePurposeContent] = useState<{ title: string; content: string }>({ title: "", content: "" })
  const [birthdayContent, setBirthdayContent] = useState<{ title: string; content: string }>({ title: "", content: "" })
  const [soulContent, setSoulContent] = useState<{ title: string; content: string }>({ title: "", content: "" })
  const [personalityContent, setPersonalityContent] = useState<{ title: string; content: string }>({ title: "", content: "" })
  const [passionContent, setPassionContent] = useState<{ title: string; content: string }>({ title: "", content: "" })
  const [soulPersonalityLinkContent, setSoulPersonalityLinkContent] = useState<{ title: string; content: string }>({ title: "", content: "" })
  const [subconsciousStrengthContent, setSubconsciousStrengthContent] = useState<{ title: string; content: string }>({ title: "", content: "" })
  const [alignmentSignalsContent, setAlignmentSignalsContent] = useState<{ title: string; content: string }>({ title: "", content: "" })

  const [countEnter, setCountEnter] = useState<number>(0)

  const convertDateFormat = (date: string): string => {
    return date.replace(/\//g, '-');
  };

  const getData = async (
    keyword: string,
    setMethod: React.Dispatch<React.SetStateAction<{ title: string; content: string }>>,
    nummer: string,
  ) => {
    try {
      const res = await mixGetV1(
        `/api/v1/be/numerology_indices?key=${keyword}&number=${nummer}&locale=en&page=1&limit=1`
      )
      if (res.status) {
        setMethod({
          title: res.data.items[0].title ?? "",
          content: res.data.items[0].description ?? ""
        })
      }
    } catch (err) {
      console.error("Lỗi khi lấy dữ liệu:", err)
    }
  }

  useEffect(() => {
    if (dataList && countEnter > 0) {
      getData('maturity', setMaturityContent, dataList.numerology_indices.maturity.number)
      getData('life_path', setLifepathContent, dataList.numerology_indices.life_path.number)
      getData('link_connection', setLinkConnectionContent, dataList.numerology_indices.link_connection.number)
      getData('life_purpose', setlifePurposeContent, dataList.numerology_indices.life_purpose.number)
      getData('birth_day', setBirthdayContent, dataList.numerology_indices.birth_day.number)
      getData('soul', setSoulContent, dataList.numerology_indices.soul.number)
      getData('personality', setPersonalityContent, dataList.numerology_indices.personality.number)
      getData('passion', setPassionContent, dataList.numerology_indices.passion.number)
      getData('soul_personality_link', setSoulPersonalityLinkContent, dataList.numerology_indices.soul_personality_link.number)
      getData('subconscious_strength', setSubconsciousStrengthContent, dataList.numerology_indices.subconscious_strength.number)
      getData('alignment_signals', setAlignmentSignalsContent, dataList.numerology_indices.alignment_signals.personal_year.number)
    }

    setCountEnter(countEnter + 1)
  }, [dataList])

  return (
    <>
      <div className="wrap-chart">
        <div className="first-circle">
          <div className="wrap-first-circle">
            <svg viewBox="0 0 150 150" style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(1)}>
              <circle
                cx={75}
                cy={75}
                r={74}
                stroke="black"
                fill="none"
                strokeWidth={2}
              />
            </svg>
            <p style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(1)}>{dataList.numerology_indices.maturity.number}</p>
          </div>
          <p className="first-title">Trưởng thành</p>
          <div className="slit-first-circlee">
            <div className="block-item">
              <p>CB</p>
              <p>{dataList.numerology_indices.balance.number}</p>
            </div>
            <div className="block-item">
              <p>TDLT</p>
              <p>{dataList.numerology_indices.rational_thinking.number}</p>
            </div>
          </div>
        </div>
        <div className="first-connect-line">
          <p />
          <p />
        </div>
        <div className="second-circle">
          <div className="circle-items">
            <div className="avg-item">
              <svg viewBox="0 0 150 150" style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(2)}>
                <circle
                  cx={75}
                  cy={75}
                  r={74}
                  stroke="black"
                  fill="none"
                  strokeWidth={2}
                />
              </svg>
              <p>ĐĐ</p>
              <span style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(2)}>{dataList.numerology_indices.life_path.number}</span>
            </div>
            <div className="special-item">
              <svg viewBox="0 0 150 150" style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(3)}>
                <circle
                  cx={75}
                  cy={75}
                  r={74}
                  stroke="black"
                  fill="none"
                  strokeWidth={2}
                />
              </svg>
              <p>LK</p>
              <span style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(3)}>{dataList.numerology_indices.link_connection.number}</span>
            </div>
            <div className="avg-item">
              <svg viewBox="0 0 150 150" style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(4)}>
                <circle
                  cx={75}
                  cy={75}
                  r={74}
                  stroke="black"
                  fill="none"
                  strokeWidth={2}
                />
              </svg>
              <p>Sứ mệnh</p>
              <span style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(4)}>{dataList.numerology_indices.life_purpose.number}</span>
            </div>
          </div>
          <div className="curve-item">
            <svg width="90%" height="200" viewBox="0 0 600 200">
              <path d="M 0 150 A 500 500 0 0 1 600 150"
                stroke="black" strokeWidth="1" fill="none" />
            </svg>
          </div>
          <div className="wave-item">
            <svg width="100%" height="94" viewBox="0 0 400 100" xmlns="http://www.w3.org/2000/svg">
              <path d="
                M0,50 
                Q20,70 40,50
                Q65,25 90,50
                Q115,75 140,50
                Q165,25 190,50
                Q215,75 240,50
                Q265,25 290,50
                Q315,75 340,50
                Q365,25 390,50
              " stroke="black" strokeWidth="1" fill="transparent" />
            </svg>
            <div className="infor-wave">
              <div className="text-info">
                <p>C:</p>
                <p>TT:</p>
              </div>
              <div className="wrap-number-info">
                <div className="text-info">
                  <p>{dataList.numerology_indices.challenge.challenge_1.number}</p>
                  <p>{dataList.numerology_indices.milestone_phase.milestone_1.number}</p>
                </div>
                <div className="text-info">
                  <p>{dataList.numerology_indices.challenge.challenge_2.number}</p>
                  <p>{dataList.numerology_indices.milestone_phase.milestone_2.number}</p>
                </div>
                <div className="text-info">
                  <p>{dataList.numerology_indices.challenge.challenge_3.number}</p>
                  <p>{dataList.numerology_indices.milestone_phase.milestone_3.number}</p>
                </div>
                <div className="text-info">
                  <p>{dataList.numerology_indices.challenge.challenge_4.number}</p>
                  <p>{dataList.numerology_indices.milestone_phase.milestone_4.number}</p>
                </div>
              </div>
            </div>
            <div className="info-wave-bottom">
              {dataList.numerology_indices.age_milestones.ages.map((item: number) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
        </div>
        <div className="second-connect-line">
          <p className="first-line" />
          <p className="second-line" />
          <p className="third-line" />
          <p className="last-line" />
        </div>
        <div className="third-circle">
          <div className="wrap-circle">
            <svg viewBox="0 0 150 150" style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(5)}>
              <circle
                cx={75}
                cy={75}
                r={74}
                stroke="black"
                fill="none"
                strokeWidth={2}
              />
            </svg>
            <p style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(5)}>{dataList.numerology_indices.birth_day.number}</p>
            <span>Ngày sinh</span>
          </div>
          <div className="wrap-circle">
            <svg viewBox="0 0 150 150" style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(6)}>
              <circle
                cx={75}
                cy={75}
                r={74}
                stroke="black"
                fill="none"
                strokeWidth={2}
              />
            </svg>
            <p style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(6)}>{dataList.numerology_indices.soul.number}</p>
            <span className="span-nth-second">Linh hồn</span>
          </div>
          <div className="wrap-circle">
            <svg viewBox="0 0 150 150" style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(7)}>
              <circle
                cx={75}
                cy={75}
                r={74}
                stroke="black"
                fill="none"
                strokeWidth={2}
              />
            </svg>
            <p style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(7)}>{dataList.numerology_indices.personality.number}</p>
            <span>Nhân cách</span>
          </div>
        </div>
        <div className="name-birth-info">
          <p>{dataList.input.full_name}</p>
          <p>{convertDateFormat(dataList.input.date_of_birth)}</p>
        </div>
        <div className="wrap-half-circle">
          <svg width="200" height="180" viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg">
            <path d="M10,160 A90,90 0 0,1 190,160 L140,160 A40,40 0 0,0 60,160 Z" fill="none" stroke="black" strokeWidth="3" />
          </svg>
          <p>Thiếu</p>
          <div className="wrap-numbers">
            {dataList.numerology_indices.missing_aspects.map((item: any) => (
              <span key={item.number}>{item.number}</span>
            ))}
          </div>
        </div>
        <div className="third-connect-line">
          <p />
          <svg width="180" height="120" xmlns="http://www.w3.org/2000/svg">
            <path d="M 10 120 Q 90 50, 180 120" stroke="black" fill="none" strokeWidth="1" />
          </svg>
        </div>
        <div className="fourth-circle">
          <div className="wrap-rectangle-img" style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(9)}>
            <div className="rectangle">Đam Mê</div>
            <p>{dataList.numerology_indices.passion.number}</p>
          </div>
          <div className="wrap-circle-img">
            <svg viewBox="0 0 150 150" style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(10)}>
              <circle
                cx={75}
                cy={75}
                r={74}
                stroke="black"
                fill="none"
                strokeWidth={2}
              />
            </svg>
            <p style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(10)}>{dataList.numerology_indices.soul_personality_link.number}</p>
            <span>LK LH - NC</span>
          </div>
        </div>
        <div className="fifth-circle">
          <p className="line" />
          <div className="wrap-circle-img">
            <svg viewBox="0 0 150 150" style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(11)}>
              <circle
                cx={75}
                cy={75}
                r={74}
                stroke="black"
                fill="none"
                strokeWidth={2}
              />
            </svg>
            <p style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(11)}>{dataList.numerology_indices.subconscious_strength.number}</p>
            <span>SMTT</span>
          </div>
        </div>
        <div className="last-part">
          <div className="first-col">
            <p />
            <p />
            <p />
          </div>
          <div className="wrap-wave">
            <svg viewBox="0 0 500 150">
              <path d="
                M0,55
                C0,60 40,20 100,75
                S155,100 200,75
                S250,60 300,100
                S375,100 400,75
                S475,20 500,35
              "
                fill="none"
                stroke="black"
                strokeWidth="1"
              />
            </svg>
            <div className="wrap-nuts">
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 0 && <span style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(12)}>0</span>}
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 1 && <span style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(12)}>1</span>}
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 2 && <span style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(12)}>2</span>}
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 3 && <span style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(12)}>3</span>}
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 4 && <span style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(12)}>4</span>}
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 5 && <span style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(12)}>5</span>}
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 6 && <span style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(12)}>6</span>}
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 7 && <span style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(12)}>7</span>}
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 8 && <span style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(12)}>8</span>}
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 9 && <span style={{ cursor: 'pointer' }} onClick={() => setIsShowPopup(12)}>9</span>}
              </div>
            </div>
          </div>
          <div className="first-col">
            <p />
            <p />
            <p />
          </div>
        </div>
      </div >
      {isShowPopup !== 0 && <div className="wrap-popup">
        <div className="content">
          {isShowPopup === 1 && <h3>{maturityContent.title}</h3>}
          {isShowPopup === 1 && <div dangerouslySetInnerHTML={{ __html: maturityContent.content }} />}
          {isShowPopup === 2 && <h3>{lifepathContent.title}</h3>}
          {isShowPopup === 2 && <div dangerouslySetInnerHTML={{ __html: lifepathContent.content }} />}
          {isShowPopup === 3 && <h3>{linkConnectionContent.title}</h3>}
          {isShowPopup === 3 && <div dangerouslySetInnerHTML={{ __html: linkConnectionContent.content }} />}
          {isShowPopup === 4 && <h3>{lifePurposeContent.title}</h3>}
          {isShowPopup === 4 && <div dangerouslySetInnerHTML={{ __html: lifePurposeContent.content }} />}
          {isShowPopup === 5 && <h3>{birthdayContent.title}</h3>}
          {isShowPopup === 5 && <div dangerouslySetInnerHTML={{ __html: birthdayContent.content }} />}
          {isShowPopup === 6 && <h3>{soulContent.title}</h3>}
          {isShowPopup === 6 && <div dangerouslySetInnerHTML={{ __html: soulContent.content }} />}
          {isShowPopup === 7 && <h3>{personalityContent.title}</h3>}
          {isShowPopup === 7 && <div dangerouslySetInnerHTML={{ __html: personalityContent.content }} />}
          {isShowPopup === 9 && <h3>{passionContent.title}</h3>}
          {isShowPopup === 9 && <div dangerouslySetInnerHTML={{ __html: passionContent.content }} />}
          {isShowPopup === 10 && <h3>{soulPersonalityLinkContent.title}</h3>}
          {isShowPopup === 10 && <div dangerouslySetInnerHTML={{ __html: soulPersonalityLinkContent.content }} />}
          {isShowPopup === 11 && <h3>{subconsciousStrengthContent.title}</h3>}
          {isShowPopup === 11 && <div dangerouslySetInnerHTML={{ __html: subconsciousStrengthContent.content }} />}
          {isShowPopup === 12 && <h3>{alignmentSignalsContent.title}</h3>}
          {isShowPopup === 12 && <div dangerouslySetInnerHTML={{ __html: alignmentSignalsContent.content }} />}

          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6" onClick={() => setIsShowPopup(0)}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </div>

        <div className="bg-content" onClick={() => setIsShowPopup(0)} />
      </div>}
    </>
  );
}
