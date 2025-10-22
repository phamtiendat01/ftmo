import { Tooltip } from "antd";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface SvgExampleProp {
  dataList: any
}

export default function SvgExample(props: SvgExampleProp) {

  const navigate = useNavigate()

  const { dataList } = props

  const [checkWeakness, setCheckWeakness] = useState<boolean>(false)
  const [isGeneration, setIsGeneration] = useState<boolean>(false)
  const [strengthArrows, setStrengthArrows] = useState<boolean>(false)
  const [karmicDebt, setKarmicDebt] = useState<boolean>(false)
  const [attitude, setAttitude] = useState<boolean>(false)
  const [subconsciousSelf, setSubconsciousSelf] = useState<boolean>(false)
  const [getName, setGetName] = useState<string>('')

  const [langSetting, setLangSetting] = useState<string>('')

  const handleKey = (data: any) => {
    setCheckWeakness(!!data.numerology_indices.weakness_arrows)
    setIsGeneration(!!data.numerology_indices.generation)
    setStrengthArrows(!!data.numerology_indices.strength_arrows)
    setKarmicDebt(!!data.numerology_indices.karmic_debt)
    setAttitude(!!data.numerology_indices.attitude)
    setSubconsciousSelf(!!data.numerology_indices.subconscious_self)
  }

  useEffect(() => {
    handleKey(dataList)
  }, dataList)

  const handleDataDate = () => {
    const localeData = localStorage.getItem('user')

    if (localeData) {
      const handleData = JSON.parse(localeData)

      const lang = localStorage.getItem('i18nextLng')

      if (lang === 'en') setGetName(`${handleData.first_name} ${handleData.last_name}`)
      if (lang === 'vi') setGetName(`${handleData.last_name} ${handleData.first_name}`)
    }
  }

  useEffect(() => {
    const data = localStorage.getItem('i18nextLng')
    handleDataDate()

    if (data) setLangSetting(data)
  }, [])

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
            {dataList &&
              <svg
                viewBox="0 0 150 150"
                style={{ cursor: 'pointer' }}
                onClick={() => detailPage('maturity', dataList.numerology_indices.maturity.number)}
                className="cts-svg-hover"
              >
                <circle
                  cx={75}
                  cy={75}
                  r={74}
                  stroke="currentColor"
                  fill="transparent"
                  strokeWidth={2}
                />
                <text
                  x="50%"
                  y="54%"
                  textAnchor="middle"
                  dy=".3em"
                  className="cts-svg-text"
                  fontSize={32}
                >
                  {dataList.numerology_indices.maturity.number}
                </text>
              </svg>
            }
            {/* {dataList && <p className="cts-text-hover" style={{ cursor: 'pointer' }} onClick={() => detailPage('maturity', dataList.numerology_indices.maturity.number)} onMouseEnter={() => setIsHovered(1)} onMouseLeave={() => setIsHovered(0)}>{dataList.numerology_indices.maturity.number}</p>} */}
          </div>
          <Tooltip title="The ability to stay strong and adapt throughout trading years.">
            <p className="first-title">RI</p>
          </Tooltip>
          <div className="slit-first-circlee">
            <div className="block-item">
              <Tooltip title="The ability to handle drawdowns and crises.">
                <p className="first-title">CMI</p>
              </Tooltip>
              <p className="cts-text-hover-link" style={{ cursor: 'pointer' }} onClick={() => detailPage('balance', dataList.numerology_indices.balance.number)}>{dataList.numerology_indices.balance.number}</p>
            </div>
            <div className="block-item">
              <Tooltip title="Rational bandwidth in decision-making: the extent to which one relies on reasoning rather than emotions or the crowd.">
                <p className="first-title">ARI</p>
              </Tooltip>
              <p className="cts-text-hover-link" style={{ cursor: 'pointer' }} onClick={() => detailPage('rational_thinking', dataList.numerology_indices.rational_thinking.number)}>{dataList.numerology_indices.rational_thinking.number}</p>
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
              {dataList &&
                <svg
                  viewBox="0 0 150 150"
                  style={{ cursor: 'pointer' }}
                  onClick={() => detailPage('life_path', dataList.numerology_indices.life_path.number)}
                  className="cts-svg-hover"
                >
                  <circle
                    cx={75}
                    cy={75}
                    r={74}
                    stroke="currentColor"
                    fill="transparent"
                    strokeWidth={2}
                  />
                  <text
                    x="50%"
                    y="54%"
                    textAnchor="middle"
                    dy=".3em"
                    className="cts-svg-text"
                    fontSize={32}
                  >
                    {dataList.numerology_indices.life_path.number}
                  </text>
                </svg>
              }
              {/* check */}
              <Tooltip title="Orientation, trading line limits → help traders determine suitable style & strategy.">
                <p>PPA</p>
              </Tooltip>
            </div>
            <div className="special-item">
              {dataList &&
                <svg
                  viewBox="0 0 150 150"
                  style={{ cursor: 'pointer' }}
                  onClick={() => detailPage('link_connection', dataList.numerology_indices.link_connection.number)}
                  className="cts-svg-hover"
                >
                  <circle
                    cx={75}
                    cy={75}
                    r={74}
                    stroke="currentColor"
                    fill="transparent"
                    strokeWidth={2}
                  />
                  <text
                    x="50%"
                    y="54%"
                    textAnchor="middle"
                    dy=".3em"
                    className="cts-svg-text"
                    fontSize={32}
                  >
                    {dataList.numerology_indices.link_connection.number}
                  </text>
                </svg>
              }
              <Tooltip title="How well the long-term path matches current core strengths → showing how sustainable the chosen trading style is.">
                <p className="first-title">PPAI</p>
              </Tooltip>
            </div>
            <div className="avg-item">
              {dataList &&
                <svg
                  viewBox="0 0 150 150"
                  style={{ cursor: 'pointer' }}
                  onClick={() => detailPage('life_purpose', dataList.numerology_indices.life_purpose.number)}
                  className="cts-svg-hover"
                >
                  <circle
                    cx={75}
                    cy={75}
                    r={74}
                    stroke="currentColor"
                    fill="transparent"
                    strokeWidth={2}
                  />
                  <text
                    x="50%"
                    y="54%"
                    textAnchor="middle"
                    dy=".3em"
                    className="cts-svg-text"
                    fontSize={32}
                  >
                    {dataList.numerology_indices.life_purpose.number}
                  </text>
                </svg>
              }
              <Tooltip title="Core trading abilities and style → showing where the trader has the strongest edge.">
                <p className="first-title">SPI</p>
              </Tooltip>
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
                <Tooltip title="Cycles of growth and challenges in a trading career.">
                  <p className="first-title">TCI:</p>
                </Tooltip>
                <Tooltip title="Measuring how hard it is to stay disciplined and behave correctly when markets change → spotting the bottlenecks to design proper challenges and coaching.">
                  <p className="first-title">BCI:</p>
                </Tooltip>
              </div>
              <div className="wrap-number-info">
                <div className="text-info">
                  <p className="cts-text-hover-link" onClick={() => detailPage('milestone_1', dataList.numerology_indices.milestone_phase.milestone_1.number)} style={{ cursor: 'pointer' }}>{dataList.numerology_indices.milestone_phase.milestone_1.number}</p>
                  <p className="cts-text-hover-link" onClick={() => detailPage('challenge_1', dataList.numerology_indices.challenge.challenge_1.number)} style={{ cursor: 'pointer' }}>{dataList.numerology_indices.challenge.challenge_1.number}</p>
                </div>
                <div className="text-info">
                  <p className="cts-text-hover-link" onClick={() => detailPage('milestone_2', dataList.numerology_indices.milestone_phase.milestone_2.number)} style={{ cursor: 'pointer' }}>{dataList.numerology_indices.milestone_phase.milestone_2.number}</p>
                  <p className="cts-text-hover-link" onClick={() => detailPage('challenge_2', dataList.numerology_indices.challenge.challenge_2.number)} style={{ cursor: 'pointer' }}>{dataList.numerology_indices.challenge.challenge_2.number}</p>
                </div>
                <div className="text-info">
                  <p className="cts-text-hover-link" onClick={() => detailPage('milestone_3', dataList.numerology_indices.milestone_phase.milestone_3.number)} style={{ cursor: 'pointer' }}>{dataList.numerology_indices.milestone_phase.milestone_3.number}</p>
                  <p className="cts-text-hover-link" onClick={() => detailPage('challenge_3', dataList.numerology_indices.challenge.challenge_3.number)} style={{ cursor: 'pointer' }}>{dataList.numerology_indices.challenge.challenge_3.number}</p>
                </div>
                <div className="text-info">
                  <p className="cts-text-hover-link" onClick={() => detailPage('milestone_4', dataList.numerology_indices.milestone_phase.milestone_4.number)} style={{ cursor: 'pointer' }}>{dataList.numerology_indices.milestone_phase.milestone_4.number}</p>
                  <p className="cts-text-hover-link" onClick={() => detailPage('challenge_4', dataList.numerology_indices.challenge.challenge_4.number)} style={{ cursor: 'pointer' }}>{dataList.numerology_indices.challenge.challenge_4.number}</p>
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
            {dataList &&
              <svg
                viewBox="0 0 150 150"
                style={{ cursor: 'pointer' }}
                onClick={() => detailPage('birth_day', dataList.numerology_indices.birth_day.number)}
                className="cts-svg-hover"
              >
                <circle
                  cx={75}
                  cy={75}
                  r={74}
                  stroke="currentColor"
                  fill="transparent"
                  strokeWidth={2}
                />
                <text
                  x="50%"
                  y="54%"
                  textAnchor="middle"
                  dy=".3em"
                  className="cts-svg-text"
                  fontSize={32}
                >
                  {dataList.numerology_indices.birth_day.number}
                </text>
              </svg>
            }
            <Tooltip title="Natural trading edge (sharpness, intuition, reaction speed)">
              <span className="first-title">NEI</span>
            </Tooltip>
          </div>
          <div className="wrap-circle">
            {dataList &&
              <svg
                viewBox="0 0 150 150"
                style={{ cursor: 'pointer' }}
                onClick={() => detailPage('soul', dataList.numerology_indices.soul.number)}
                className="cts-svg-hover"
              >
                <circle
                  cx={75}
                  cy={75}
                  r={74}
                  stroke="currentColor"
                  fill="transparent"
                  strokeWidth={2}
                />
                <text
                  x="50%"
                  y="54%"
                  textAnchor="middle"
                  dy=".3em"
                  className="cts-svg-text"
                  fontSize={32}
                >
                  {dataList.numerology_indices.soul.number}
                </text>
              </svg>
            }
            <Tooltip title="Sources of motivation and the level of emotional discipline in trading.">
              <span className="span-nth-second">EDI</span>
            </Tooltip>
          </div>
          <div className="wrap-circle">
            {dataList &&
              <svg
                viewBox="0 0 150 150"
                style={{ cursor: 'pointer' }}
                onClick={() => detailPage('personality', dataList.numerology_indices.personality.number)}
                className="cts-svg-hover"
              >
                <circle
                  cx={75}
                  cy={75}
                  r={74}
                  stroke="currentColor"
                  fill="transparent"
                  strokeWidth={2}
                />
                <text
                  x="50%"
                  y="54%"
                  textAnchor="middle"
                  dy=".3em"
                  className="cts-svg-text"
                  fontSize={32}
                >
                  {dataList.numerology_indices.personality.number}
                </text>
              </svg>
            }
            <Tooltip title="How a trader is recognized in the market → their style and unique mark.">
              <span className="first-title">MPI</span>
            </Tooltip>
          </div>
        </div>
        <div className="name-birth-info">
          {/* <p>{dataList.input.full_name}</p> */}
          <p>{getName}</p>
          <p>{convertDateFormat(dataList.input.date_of_birth)}</p>
        </div>
        <div className="wrap-half-circle">
          <svg width="200" className="cts-svg-hover" height="180" viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg">
            <path d="M10,160 A90,90 0 0,1 190,160 L140,160 A40,40 0 0,0 60,160 Z" fill="none" stroke="currentColor" strokeWidth="3" />
          </svg>
          <Tooltip title="The burden of repeated bad habits → if not addressed, they eat away at profit expectations.">
            <p>WMI</p>
          </Tooltip>
          <div className="wrap-numbers">
            {dataList.numerology_indices.missing_aspects.map((item: any) => (
              <span className="cts-text-hover-link" onClick={() => detailPage('missing_aspects', item.number)} style={{ cursor: 'pointer' }} key={item.number}>{item.number}</span>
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
          {dataList && <div className="wrap-rectangle-img" style={{ cursor: 'pointer' }}>
            <Tooltip title="The special strength area that helps a trader break through.">
              <div className="rectangle">SAI</div>
              <div className="wrap-p">
              {dataList && dataList.numerology_indices.passion.map((item: any) => (
                <p onClick={() => detailPage('passion', item.number)}>{item.number}</p>
              ))}
            </div>
            </Tooltip>
          </div>}
          <div className="wrap-circle-img">
            {dataList &&
              <svg
                viewBox="0 0 150 150"
                style={{ cursor: 'pointer' }}
                onClick={() => detailPage('soul_personality_link', dataList.numerology_indices.soul_personality_link.number)}
                className="cts-svg-hover"
              >
                <circle
                  cx={75}
                  cy={75}
                  r={74}
                  stroke="currentColor"
                  fill="transparent"
                  strokeWidth={2}
                />
                <text
                  x="50%"
                  y="54%"
                  textAnchor="middle"
                  dy=".3em"
                  className="cts-svg-text"
                  fontSize={32}
                >
                  {dataList.numerology_indices.soul_personality_link.number}
                </text>
              </svg>
            }
            <Tooltip title="The consistency between what one wants inside and what is shown outside in trading decisions → reducing inner conflict and increasing coherence.">
              <span className="first-title">IOCI</span>
            </Tooltip>
          </div>
        </div>
        <div className="fifth-circle">
          <p className="line" />
          <div className="wrap-circle-img">
            {dataList &&
              <svg
                viewBox="0 0 150 150"
                style={{ cursor: 'pointer' }}
                onClick={() => detailPage('subconscious_strength', dataList.numerology_indices.subconscious_strength.number)}
                className="cts-svg-hover"
              >
                <circle
                  cx={75}
                  cy={75}
                  r={74}
                  stroke="currentColor"
                  fill="transparent"
                  strokeWidth={2}
                />
                <text
                  x="50%"
                  y="54%"
                  textAnchor="middle"
                  dy=".3em"
                  className="cts-svg-text"
                  fontSize={32}
                >
                  {dataList.numerology_indices.subconscious_strength.number}
                </text>
              </svg>
            }
            <Tooltip title="The stability of unconscious reactions under market reversals or high pressure (the ability not to break discipline in a sudden reflex).">
              <span className="first-title">SSI</span>
            </Tooltip>
          </div>
        </div>
        {/* <div className="show-text" style={{ zIndex: 100 }}>
          <div className="part-1">
            {strengthArrows && <p onClick={() => detailPage('strength_arrows', dataList.numerology_indices.strength_arrows[0].number)} style={{ cursor: 'pointer' }}>TA</p>}
            {checkWeakness && <p onClick={() => detailPage('weakness_arrows', dataList.numerology_indices.weakness_arrows.number)} style={{ cursor: 'pointer' }}>MA</p>}
          </div>
          <div className="part-2">
            {isGeneration && <p onClick={() => detailPage('generation', dataList.numerology_indices.generation.number)} style={{ cursor: 'pointer' }}>CII</p>}
            {karmicDebt && <p onClick={() => detailPage('karmic_debt', dataList.numerology_indices.karmic_debt.number)} style={{ cursor: 'pointer' }}>BLI</p>}
            {attitude && <p onClick={() => detailPage('attitude', dataList.numerology_indices.attitude.number)} style={{ cursor: 'pointer' }}>TAI</p>}
            {subconsciousSelf && <p onClick={() => detailPage('subconscious_self', dataList.numerology_indices.subconscious_self.number)} style={{ cursor: 'pointer' }}>MRI</p>}
          </div>
        </div> */}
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
                {dataList.numerology_indices.alignment_signals.personal_year.number === 0 && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('alignment_signals', dataList.numerology_indices.alignment_signals.personal_year.number)} className="cts-span-hover">0</span>}
                {dataList.numerology_indices.alignment_signals.personal_year.number === 0 && 
                <label> 
                  <Tooltip className="!border-0" title="Big Yearly Trends & Pace – tells traders whether they are likely to “go with the flow” or have resistance over the next 12 months.">
                    AMI
                  </Tooltip>
                </label>
                }
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 1 && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('alignment_signals', dataList.numerology_indices.alignment_signals.personal_year.number)} className="cts-span-hover">1</span>}
                {dataList.numerology_indices.alignment_signals.personal_year.number === 1 && 
                <label> 
                  <Tooltip className="!border-0" title="Big Yearly Trends & Pace – tells traders whether they are likely to “go with the flow” or have resistance over the next 12 months.">
                    AMI
                  </Tooltip>
                </label>
                }
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 2 && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('alignment_signals', dataList.numerology_indices.alignment_signals.personal_year.number)} className="cts-span-hover">2</span>}
                {dataList.numerology_indices.alignment_signals.personal_year.number === 2 && 
                <label> 
                  <Tooltip className="!border-0" title="Big Yearly Trends & Pace – tells traders whether they are likely to “go with the flow” or have resistance over the next 12 months.">
                    AMI
                  </Tooltip>
                </label>
                }
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 3 && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('alignment_signals', dataList.numerology_indices.alignment_signals.personal_year.number)} className="cts-span-hover">3</span>}
                {dataList.numerology_indices.alignment_signals.personal_year.number === 3 && 
                <label> 
                  <Tooltip className="!border-0" title="Big Yearly Trends & Pace – tells traders whether they are likely to “go with the flow” or have resistance over the next 12 months.">
                    AMI
                  </Tooltip>
                </label>
                }
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 4 && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('alignment_signals', dataList.numerology_indices.alignment_signals.personal_year.number)} className="cts-span-hover">4</span>}
                {dataList.numerology_indices.alignment_signals.personal_year.number === 4 && 
                <label> 
                  <Tooltip className="!border-0" title="Big Yearly Trends & Pace – tells traders whether they are likely to “go with the flow” or have resistance over the next 12 months.">
                    AMI
                  </Tooltip>
                </label>
                }
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 5 && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('alignment_signals', dataList.numerology_indices.alignment_signals.personal_year.number)} className="cts-span-hover">5</span>}
                {dataList.numerology_indices.alignment_signals.personal_year.number === 5 && 
                <label> 
                  <Tooltip className="!border-0" title="Big Yearly Trends & Pace – tells traders whether they are likely to “go with the flow” or have resistance over the next 12 months.">
                    AMI
                  </Tooltip>
                </label>
                }
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 6 && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('alignment_signals', dataList.numerology_indices.alignment_signals.personal_year.number)} className="cts-span-hover">6</span>}
                {dataList.numerology_indices.alignment_signals.personal_year.number === 6 && 
                <label> 
                  <Tooltip className="!border-0" title="Big Yearly Trends & Pace – tells traders whether they are likely to “go with the flow” or have resistance over the next 12 months.">
                    AMI
                  </Tooltip>
                </label>
                }
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 7 && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('alignment_signals', dataList.numerology_indices.alignment_signals.personal_year.number)} className="cts-span-hover">7</span>}
                {dataList.numerology_indices.alignment_signals.personal_year.number === 7 && 
                <label> 
                  <Tooltip className="!border-0" title="Big Yearly Trends & Pace – tells traders whether they are likely to “go with the flow” or have resistance over the next 12 months.">
                    AMI
                  </Tooltip>
                </label>
                }
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 8 && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('alignment_signals', dataList.numerology_indices.alignment_signals.personal_year.number)} className="cts-span-hover">8</span>}
                {dataList.numerology_indices.alignment_signals.personal_year.number === 8 && 
                <label> 
                  <Tooltip className="!border-0" title="Big Yearly Trends & Pace – tells traders whether they are likely to “go with the flow” or have resistance over the next 12 months.">
                    AMI
                  </Tooltip>
                </label>
                }
              </div>
              <div className="nut">
                <p />
                {dataList.numerology_indices.alignment_signals.personal_year.number === 9 && <span style={{ cursor: 'pointer' }} onClick={() => detailPage('alignment_signals', dataList.numerology_indices.alignment_signals.personal_year.number)} className="cts-span-hover">9</span>}
                {dataList.numerology_indices.alignment_signals.personal_year.number === 9 && 
                <label> 
                  <Tooltip className="!border-0" title="Big Yearly Trends & Pace – tells traders whether they are likely to “go with the flow” or have resistance over the next 12 months.">
                    AMI
                  </Tooltip>
                </label>
                }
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
