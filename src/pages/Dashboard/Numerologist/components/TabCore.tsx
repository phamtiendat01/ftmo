
import React from "react";
import SliderLayout from "../components/SliderLayout";
import SliderOrig from "react-slick";

const Slider = SliderOrig as unknown as React.ComponentType<any>;

function TabCore() {
	const nav = [
		{ id: 1, img: "/images/planet_icon.png", title: "Soul Urge" },
		{ id: 2, img: "/images/lifepath_icon.png", title: "Life path" },
		{ id: 3, img: "/images/expression_icon.png", title: "Expression" },
	];

	const listTitle = [
		"  Soul Urge Number ",
		"  Lifepath Number ",
		"  Expression Number ",
	];

	const content = `<div class="body-text__wrap"><div class="body-text__content"><p>Your Daily Number is 6, making Blue your personal color for the day. Blue is the color of emotions, love and security. Blue is also known to represent trust, peace and loyalty, all while reducing stress and promoting a sense of responsibility.</p><p><br>To experience the benefits of this color, wear a blue piece of clothing today or surround yourself with blue items.  If you have important meetings today (or a romantic date), consider making gray or purple the dominant color you wear, then use blue as an accent. <br><br>Your personal Birth Day Number is 8 making Gray, Dark Blue and Purple your personal primary colors. You can never go wrong if you incorporate these colors into your daily life. Gray is a very a neutral color that signifies stability, dignity, wisdom and intelligence. Dark blue is known as the color of love, responsibility and power while purple is known to be a very mystical, creative and spirit-connecting color. Carrying a gray, dark blue or purple scarf or handkerchief will uplift and refresh your energy, no matter what your Daily Color might be.  </p></div></div>`;

	return ( 
		<SliderLayout nav={nav} listTitle={listTitle}>
			{
				({currentIndex, listTitle, sliderSingleRef, settingsSingle, nav})=>(
					<div className="numerlogy-tab tab-core">
						<div className="slider slider-single">
							<Slider ref={sliderSingleRef} {...settingsSingle}>
								{nav.map((item,index) => (
									<div key={item.id}>
										<div className="title-main">{listTitle?.[index]}</div>
										<div className='body-content'>
											<div className="desktop-only">
												<div className="btn-box1">
													<div className="btn2 btn-green"> DOWNLOAD FULL REPORT </div>	
													<div className="btn2 btn-green">  Access My Full Report  </div>
												</div>
											</div>
											<div className="content">
												<span className="title-sub">PHUONG, YOUR LIFE PATH IS 3.</span>
												<div dangerouslySetInnerHTML={{ __html: content }}/>
											</div>
										</div>
										{/* <h3>
											<span>{item.title}</span>
										</h3> */}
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
}

export default TabCore;