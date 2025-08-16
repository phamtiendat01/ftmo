
import React, { useEffect, useState } from "react";
import SliderLayout from "../components/SliderLayout";
import SliderOrig from "react-slick";

const Slider = SliderOrig as unknown as React.ComponentType<any>;

interface TabMainProp {
	listData: any
	getData: (date: string) => void
}

const TabMain = (props: TabMainProp) => {

	const { listData, getData } = props
	const [nav, setnav] = useState<any>([])
	const [listTitle, setListTitle] = useState<any>()
	const [currentDay, setCurrentDay] = useState<string>('')
	const [preDay, setPreDay] = useState<string>('')
	const [dayPre, setDayPre] = useState<string>('')
	const [nextDay, setNextDay] = useState<string>('')
	const [daynext, setDayNext] = useState<string>('')

	// utils/formatAndShiftDate.ts

	function formatToLongDate(dateStr: string): string {
		const date = new Date(dateStr);

		const day = date.getDate();
		const month = date.toLocaleString("en-US", { month: "long" });

		const getDaySuffix = (day: number): string => {
			if (day >= 11 && day <= 13) return "th";
			switch (day % 10) {
				case 1: return "st";
				case 2: return "nd";
				case 3: return "rd";
				default: return "th";
			}
		};

		return `${month} ${day}${getDaySuffix(day)}`;
	}

	function getPreviousDate(dateStr: string): string {
		const date = new Date(dateStr);
		date.setDate(date.getDate() - 1);
		return formatToYMD(date);
	}

	function getNextDate(dateStr: string): string {
		const date = new Date(dateStr);
		date.setDate(date.getDate() + 1);
		return formatToYMD(date);
	}

	// Helper: format Date → yyyy-mm-dd
	function formatToYMD(date: Date): string {
		const yyyy = date.getFullYear();
		const mm = `${date.getMonth() + 1}`.padStart(2, "0");
		const dd = `${date.getDate()}`.padStart(2, "0");
		return `${yyyy}-${mm}-${dd}`;
	}


	useEffect(() => {
		let imgLink = `/images/numerlogist/dailynumberreading_${listData.calculated_number}.png`

		const data = [
			{ id: 1, img: "/images/numerlogist/diamond.png", title: `${listData.daily_index[1].type ? listData.daily_index[1].type : '' } Insight`, mainTitle: listData.daily_index[1].title ? listData.daily_index[1].title : '', content: listData.daily_index[1].description ? listData.daily_index[1].description : '' },
			{ id: 2, img: "/images/numerlogist/star.png", title: `${listData.daily_index[2].type ? listData.daily_index[2].type : '' } Insight`, mainTitle: listData.daily_index[2].title ? listData.daily_index[2].title : '', content: listData.daily_index[2].description ? listData.daily_index[2].description : '' },
			{ id: 3, img: imgLink, title: `${listData.daily_index[0].type ? listData.daily_index[0].type : '' } Insight`, mainTitle: listData.daily_index[0].title ? listData.daily_index[0].title : '', content: listData.daily_index[0].description ? listData.daily_index[0].description : '' },
			{ id: 4, img: "/images/numerlogist/crystalreading_6_icon.png", title: `${listData.daily_index[3].type ? listData.daily_index[3].type : '' } Insight`, mainTitle: listData.daily_index[3].title ? listData.daily_index[3].title : '', content: listData.daily_index[3].description ? listData.daily_index[3].description : '' },
			{ id: 5, img: "/images/numerlogist/planetreading_friday_icon.png", title: `${listData.daily_index[4].type ? listData.daily_index[4].type : '' } Insight`, mainTitle: listData.daily_index[4].title ? listData.daily_index[4].title : '', content: listData.daily_index[4].description ? listData.daily_index[4].description : '' },
		];

		setnav(data)

		// const title = listData.daily_index.map((item: any) => `YOUR DAILY ${item.type}`)

		const title = [
			`YOUR DAILY ${listData.daily_index[1].type ? listData.daily_index[1].type : ''}`,
			`YOUR DAILY ${listData.daily_index[2].type ? listData.daily_index[1].type : ''}`,
			`YOUR DAILY ${listData.daily_index[0].type ? listData.daily_index[1].type : ''}`,
			`YOUR DAILY ${listData.daily_index[3].type ? listData.daily_index[1].type : ''}`,
			`YOUR DAILY ${listData.daily_index[4].type ? listData.daily_index[1].type : ''}`,
		]
		
		setListTitle(title)

		console.log(listData.current_date)
		const dayNow = formatToLongDate(listData.current_date ? listData.current_date : '2025-08-15')
		const previous = getPreviousDate(listData.current_date ? listData.current_date : '2025-08-15');
		setDayPre(previous)
  	const next = getNextDate(listData.current_date ? listData.current_date : '2025-08-15');
		setDayNext(next)

		setCurrentDay(dayNow)
		setPreDay(formatToLongDate(previous))
		setNextDay(formatToLongDate(next))
	}, [listData])

	return (
		<>
			{nav.length > 0 && <SliderLayout nav={nav} listTitle={listTitle}>
				{
					({ currentIndex, listTitle, sliderSingleRef, settingsSingle, nav }) => (
						<div className="numerlogy-tab">
							<div className="date-box">
								<div className="btn1 btn-prev" onClick={() => getData(dayPre)}>
									<div className="text-box">
										<p>PREVIOUS</p>
										<div className="date">{preDay}</div>
									</div>
								</div>
								<div className="date-content">
									<p className="date">{currentDay}</p>
									{listTitle?.map((item, index) => (
										<div key={index} className={`sub-title ${index === currentIndex ? 'active' : ''}`}>{item}</div>
									))

									}
									{/* <div className="sub-title">{listTitle?.[currentIndex]}</div> */}
								</div>
								<div className="btn1 btn-next" onClick={() => getData(daynext)}>
									<div className="text-box">
										<p>NEXT</p>
										<div className="date" style={{ whiteSpace: 'nowrap' }}>{nextDay}</div>
									</div>
								</div>
							</div>

							<div className="slider slider-single">
								<Slider ref={sliderSingleRef} {...settingsSingle}>
									{nav.map((item) => (
										<div key={item.id}>
											<div className="body-top">
												<h3 className="title">{item.mainTitle}</h3>
												<div className="desktop-only">
													{/* <div className="btn-green">
														UNLOCK THE <span>NEXT 30 DAYS</span>
													</div> */}
												</div>
											</div>
											<div className='body-content' dangerouslySetInnerHTML={{ __html: item.content }} />
										</div>
									))}
								</Slider>
							</div>
						</div>
					)
				}
			</SliderLayout>}
		</>
	);
};

export default TabMain;
