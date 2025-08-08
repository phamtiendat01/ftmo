
import React from "react";
import SliderLayout from "../components/SliderLayout";
import SliderOrig from "react-slick";

const Slider = SliderOrig as unknown as React.ComponentType<any>;

const TabMain = () => {
	const nav = [
		{ id: 1, img: "/images/angel_icon.png", title: "Angel Reading" },
		{ id: 2, img: "/images/color_icon.png", title: "Color Reading" },
		{ id: 3, img: "/images/daily_icon.png", title: "Daily Reading" },
		{ id: 4, img: "/images/crystal_icon.png", title: "Crystal Reading" },
		{ id: 5, img: "/images/planet_icon.png", title: "Planet Reading" },
		// { id: 6, img: "/images/planet_icon.png", title: "Planet Reading" },
		// { id: 7, img: "/images/planet_icon.png", title: "Planet Reading" },
		// { id: 8, img: "/images/planet_icon.png", title: "Planet Reading" },
		// { id: 9, img: "/images/planet_icon.png", title: "Planet Reading" },
		// { id: 10, img: "/images/planet_icon.png", title: "Planet Reading" },


	];
	
	const listTitle = [
		"  YOUR DAILY ANGEL ",
		"  YOUR DAILY COLOR ",
		"  YOUR DAILY NUMBER ",
		"  YOUR DAILY CRYSTAL  ",
		"  YOUR DAILY PLANET  ",
	];

	const content = `<div class="body-text__wrap"><div class="body-text__content"><p>Your Daily Number is 6, making Blue your personal color for the day. Blue is the color of emotions, love and security. Blue is also known to represent trust, peace and loyalty, all while reducing stress and promoting a sense of responsibility.</p><p><br>To experience the benefits of this color, wear a blue piece of clothing today or surround yourself with blue items.  If you have important meetings today (or a romantic date), consider making gray or purple the dominant color you wear, then use blue as an accent. <br><br>Your personal Birth Day Number is 8 making Gray, Dark Blue and Purple your personal primary colors. You can never go wrong if you incorporate these colors into your daily life. Gray is a very a neutral color that signifies stability, dignity, wisdom and intelligence. Dark blue is known as the color of love, responsibility and power while purple is known to be a very mystical, creative and spirit-connecting color. Carrying a gray, dark blue or purple scarf or handkerchief will uplift and refresh your energy, no matter what your Daily Color might be.  </p></div></div>`;
	return (
		<SliderLayout nav={nav} listTitle={listTitle}>
			{
				({ currentIndex, listTitle, sliderSingleRef, settingsSingle, nav }) => (
					<div className="numerlogy-tab">
						<div className="date-box">
							<div className="btn1 btn-prev">
								<div className="text-box">
									<p>PREVIOUS</p>
									<div className="date">6 Aug</div>
								</div>
							</div>
							<div className="date-content">
								<p className="date">August 7th</p>
								{listTitle?.map((item,index)=>(
									<div key={index} className={`sub-title ${index===currentIndex? 'active':''}`}>{item}</div>			
								))

								}
								{/* <div className="sub-title">{listTitle?.[currentIndex]}</div> */}
							</div>
							<div className="btn1 btn-next">
								<div className="text-box">
									<p>NEXT</p>
									<div className="date">8 Aug</div>
								</div>
							</div>
						</div>

						<div className="slider slider-single">
							<Slider 
								ref={sliderSingleRef} 
								{...settingsSingle}
								// beforeChange={() => {
								// 	if (document.activeElement instanceof HTMLElement) {
								// 	document.activeElement.blur();
								// 	}
								// }}
							>
								{/* { nav.map((item, index) => (
									<div key={index}>
										<h1>{item}</h1>
										<h1>index: {index}</h1>
										<h1>currentIndex: {currentIndex}</h1>
										<div className="body-top">
											<h3 className="title">YOUR RULING PLANET TODAY IS MERCURY.</h3>
											<div className="desktop-only">
												<div className="btn-green">
													UNLOCK THE <span>NEXT 30 DAYS</span>
												</div>
											</div>
										</div>
										<div className='body-content' dangerouslySetInnerHTML={{ __html: content }}/>
									</div>
								))} */}
								{nav.map((item,index) => (	
									<div key={index} className={`content-of-nav-${index}`}>
										<div className="body-top">
												<h3 className="title">YOUR RULING PLANET TODAY IS MERCURY.</h3>
												<div className="desktop-only">
													<div className="btn-green">
														UNLOCK THE <span>NEXT 30 DAYS</span>
													</div>
												</div>
											</div>
										<div className='body-content' dangerouslySetInnerHTML={{ __html: content }}/>
									</div>
								))}
							</Slider>
						</div>
						<div className="mobile-only">
							<div className="btn-box-mobile">
								<div className="btn-next">
									<span>Next Reading</span>
									<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="icon-btn">
										<path d="M12.9039 12.0001L5.5 3.95122L8.21474 1L18.3334 12.0001L8.21484 23.0001L5.5001 20.0488L12.9039 12.0001Z" fill="currentColor"></path>
									</svg>
								</div>
								<div className="report-button"> Access My Full Report </div>
							</div>
						</div>
					</div>
				)
			}
		</SliderLayout>
	);
};

export default TabMain;
