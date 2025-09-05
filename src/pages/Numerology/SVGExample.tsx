import { useNavigate } from "react-router-dom";

interface SvgExampleProp {
  dataList: any
}

export default function SvgExample(props: SvgExampleProp) {

  const navigate = useNavigate()

  const { dataList } = props

  const convertDateFormat = (date: string): string => {
    return date.replace(/\//g, '-');
  };

  const detailPage = (slug: string, id: number) => {
    navigate(`/detail-numerology/${slug}/${id}`)
  }

  return (
    <>
      <div className="wrap-chart">
        <div className="first-circle">
          <div className="wrap-first-circle">
            {dataList && <svg viewBox="0 0 150 150" style={{ cursor: 'pointer' }} onClick={() => detailPage('maturity', dataList.numerology_indices.maturity.number)}>
              <circle
                cx={75}
                cy={75}
                r={74}
                stroke="currentColor"
                fill="none"
                strokeWidth={2}
              />
            </svg>}
            {dataList && <p style={{ cursor: 'pointer' }} onClick={() => detailPage('maturity', dataList.numerology_indices.maturity.number)}>{dataList.numerology_indices.maturity.number}</p>}
          </div>
          <p className="first-title">Maturity</p>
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
              {dataList && <svg viewBox="0 0 150 150" style={{ cursor: 'pointer' }} onClick={() => detailPage('life_path', dataList.numerology_indices.life_path.number)}>
                <circle
                  cx={75}
                  cy={75}
                  r={74}
                  stroke="currentColor"
                  fill="none"
                  strokeWidth={2}
                />
              </svg>}
              <p>ĐĐ</p>
              {dataList && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('life_path', dataList.numerology_indices.life_path.number)}>{dataList.numerology_indices.life_path.number}</span>}
            </div>
            <div className="special-item">
              {dataList && <svg viewBox="0 0 150 150" style={{ cursor: 'pointer' }} onClick={() => detailPage('link_connection', dataList.numerology_indices.link_connection.number)}>
                <circle
                  cx={75}
                  cy={75}
                  r={74}
                  stroke="currentColor"
                  fill="none"
                  strokeWidth={2}
                />
              </svg>}
              <p>LK</p>
              {dataList && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('link_connection', dataList.numerology_indices.link_connection.number)}>{dataList.numerology_indices.link_connection.number}</span>}
            </div>
            <div className="avg-item">
              {dataList && <svg viewBox="0 0 150 150" style={{ cursor: 'pointer' }} onClick={() => detailPage('life_purpose', dataList.numerology_indices.life_purpose.number)}>
                <circle
                  cx={75}
                  cy={75}
                  r={74}
                  stroke="currentColor"
                  fill="none"
                  strokeWidth={2}
                />
              </svg>}
              <p>Mission</p>
              {dataList && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('life_purpose', dataList.numerology_indices.life_purpose.number)}>{dataList.numerology_indices.life_purpose.number}</span>}
            </div>
          </div>
          <div className="curve-item">
            <svg width="90%" height="200" viewBox="0 0 600 200">
              <path d="M 0 150 A 500 500 0 0 1 600 150"
                stroke="currentColor" strokeWidth="1" fill="none" />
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
              " stroke="currentColor" strokeWidth="1" fill="transparent" />
            </svg>
            <div className="infor-wave">
              <div className="text-info">
                <p>C:</p>
                <p>TT:</p>
              </div>
              <div className="wrap-number-info">
                <div className="text-info">
                  <p onClick={() => detailPage('milestone_1', dataList.numerology_indices.milestone_phase.milestone_1.number)} style={{ cursor: 'pointer' }}>{dataList.numerology_indices.milestone_phase.milestone_1.number}</p>
                  <p>{dataList.numerology_indices.challenge.challenge_1.number}</p>
                </div>
                <div className="text-info">
                  <p onClick={() => detailPage('milestone_2', dataList.numerology_indices.milestone_phase.milestone_2.number)} style={{ cursor: 'pointer' }}>{dataList.numerology_indices.milestone_phase.milestone_2.number}</p>
                  <p>{dataList.numerology_indices.challenge.challenge_2.number}</p>
                </div>
                <div className="text-info">
                  <p onClick={() => detailPage('milestone_3', dataList.numerology_indices.milestone_phase.milestone_3.number)} style={{ cursor: 'pointer' }}>{dataList.numerology_indices.milestone_phase.milestone_3.number}</p>
                  <p>{dataList.numerology_indices.challenge.challenge_3.number}</p>
                </div>
                <div className="text-info">
                  <p onClick={() => detailPage('milestone_4', dataList.numerology_indices.milestone_phase.milestone_4.number)} style={{ cursor: 'pointer' }}>{dataList.numerology_indices.milestone_phase.milestone_4.number}</p>
                  <p>{dataList.numerology_indices.challenge.challenge_4.number}</p>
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
          <div className="wrap-circle !cursor-pointer">
            {dataList && <svg viewBox="0 0 150 150" onClick={() => detailPage('birth_day', dataList.numerology_indices.birth_day.number)}>
              <circle
                cx={75}
                cy={75}
                r={74}
                stroke="currentColor"
                fill="none"
                strokeWidth={2}
              />
            </svg>}
            {dataList && <p onClick={() => detailPage('birth_day', dataList.numerology_indices.birth_day.number)}>{dataList.numerology_indices.birth_day.number}</p>}
            <span>Birthday</span>
          </div>
          <div className="wrap-circle">
            {dataList && <svg viewBox="0 0 150 150" style={{ cursor: 'pointer' }} onClick={() => detailPage('soul', dataList.numerology_indices.soul.number)}>
              <circle
                cx={75}
                cy={75}
                r={74}
                stroke="currentColor"
                fill="none"
                strokeWidth={2}
              />
            </svg>}
            {dataList && <p style={{ cursor: 'pointer' }} onClick={() => detailPage('soul', dataList.numerology_indices.soul.number)}>{dataList.numerology_indices.soul.number}</p>}
            <span className="span-nth-second">Soul</span>
          </div>
          <div className="wrap-circle">
            {dataList && <svg viewBox="0 0 150 150" style={{ cursor: 'pointer' }} onClick={() => detailPage('personality', dataList.numerology_indices.personality.number)}>
              <circle
                cx={75}
                cy={75}
                r={74}
                stroke="currentColor"
                fill="none"
                strokeWidth={2}
              />
            </svg>}
            {dataList && <p style={{ cursor: 'pointer' }} onClick={() => detailPage('personality', dataList.numerology_indices.personality.number)}>{dataList.numerology_indices.personality.number}</p>}
            <span>Nhân cách</span>
          </div>
        </div>
        <div className="name-birth-info">
          <p>{dataList.input.full_name}</p>
          <p>{convertDateFormat(dataList.input.date_of_birth)}</p>
        </div>
        <div className="wrap-half-circle">
          <svg width="200" height="180" viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg">
            <path d="M10,160 A90,90 0 0,1 190,160 L140,160 A40,40 0 0,0 60,160 Z" fill="none" stroke="currentColor" strokeWidth="3" />
          </svg>
          <p>Thiếu</p>
          <div className="wrap-numbers">
            {dataList.numerology_indices.missing_aspects.map((item: any) => (
              <span onClick={() => detailPage('missing_aspects', item.number)} style={{ cursor: 'pointer' }} key={item.number}>{item.number}</span>
            ))}
          </div>
        </div>
        <div className="third-connect-line">
          <p />
          <svg width="180" height="120" xmlns="http://www.w3.org/2000/svg">
            <path d="M 10 120 Q 90 50, 180 120" stroke="currentColor" fill="none" strokeWidth="1" />
          </svg>
        </div>
        <div className="fourth-circle">
          {dataList && <div className="wrap-rectangle-img" style={{ cursor: 'pointer' }} onClick={() => detailPage('passion', dataList.numerology_indices.passion[0].number)}>
            <div className="rectangle">Passion</div>
            <p>{dataList.numerology_indices.passion[0].number}</p>
          </div>}
          <div className="wrap-circle-img">
            {dataList && <svg viewBox="0 0 150 150" style={{ cursor: 'pointer' }} onClick={() => detailPage('soul_personality_link', dataList.numerology_indices.soul_personality_link.number)}>
              <circle
                cx={75}
                cy={75}
                r={74}
                stroke="currentColor"
                fill="none"
                strokeWidth={2}
              />
            </svg>}
            {dataList && <p style={{ cursor: 'pointer' }} onClick={() => detailPage('soul_personality_link', dataList.numerology_indices.soul_personality_link.number)}>{dataList.numerology_indices.soul_personality_link.number}</p>}
            <span>LK LH - NC</span>
          </div>
        </div>
        <div className="fifth-circle">
          <p className="line" />
          <div className="wrap-circle-img">
            {dataList && <svg viewBox="0 0 150 150" style={{ cursor: 'pointer' }} onClick={() => detailPage('subconscious_strength', dataList.numerology_indices.subconscious_strength.number)}>
              <circle
                cx={75}
                cy={75}
                r={74}
                stroke="currentColor"
                fill="none"
                strokeWidth={2}
              />
            </svg>}
            {dataList && <p style={{ cursor: 'pointer' }} onClick={() => detailPage('subconscious_strength', dataList.numerology_indices.subconscious_strength.number)}>{dataList.numerology_indices.subconscious_strength.number}</p>}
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
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
            <div className="wrap-nuts">
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 0 && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('alignment_signals', dataList.numerology_indices.alignment_signals.personal_year.number)}>0</span>}
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 1 && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('alignment_signals', dataList.numerology_indices.alignment_signals.personal_year.number)}>1</span>}
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 2 && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('alignment_signals', dataList.numerology_indices.alignment_signals.personal_year.number)}>2</span>}
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 3 && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('alignment_signals', dataList.numerology_indices.alignment_signals.personal_year.number)}>3</span>}
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 4 && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('alignment_signals', dataList.numerology_indices.alignment_signals.personal_year.number)}>4</span>}
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 5 && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('alignment_signals', dataList.numerology_indices.alignment_signals.personal_year.number)}>5</span>}
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 6 && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('alignment_signals', dataList.numerology_indices.alignment_signals.personal_year.number)}>6</span>}
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 7 && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('alignment_signals', dataList.numerology_indices.alignment_signals.personal_year.number)}>7</span>}
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 8 && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('alignment_signals', dataList.numerology_indices.alignment_signals.personal_year.number)}>8</span>}
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 9 && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('alignment_signals', dataList.numerology_indices.alignment_signals.personal_year.number)}>9</span>}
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
    </>
  );
}
