// components/SliderLayout.tsx
import React, { useEffect, useRef, useState } from "react";
import type SliderType from "react-slick";
import SliderOrig from "react-slick";
import "./Styles.scss";
// import './SliderGallery.css'

const Slider = SliderOrig as unknown as React.ComponentType<any>;

interface NavItem {
	id: number;
	img: string;
	title: string;
	mainTitle?: string
	content?: any
}

interface SliderLayoutProps {
	nav: NavItem[];
	listTitle?: string[];
	children?: (params: {
		currentIndex: number;
		listTitle?: string[];
		sliderSingleRef: React.RefObject<SliderType>;
		settingsSingle: any;
		nav: NavItem[];
	}) => React.ReactNode;
}

const SliderLayout: React.FC<SliderLayoutProps> = ({nav, listTitle = [], children}) => {
	const [currentIndex, setCurrentIndex] = useState(Math.ceil(nav.length / 2) - 1);
	const sliderSingleRef = useRef<SliderType | null>(null);
	const sliderNavRef = useRef<SliderType | null>(null);

	useEffect(() => {
		sliderSingleRef.current?.slickGoTo(currentIndex);
		sliderNavRef.current?.slickGoTo(currentIndex);
	}, []);

	const handleNavClick = (id: number) => {
		const index = nav.findIndex((item) => item.id === id);
		if (index !== -1) {
			sliderSingleRef.current?.slickGoTo(index);
			setCurrentIndex(index);
		}
	};

	const settingsNav = {
		slidesToShow: 7,
		slidesToScroll: 7,
		dots: false,
		// customPaging: function (i) {
		// 	return <div className="custom-dot">{i + 1}</div>;
		// },
		// appendDots: dots => <ul className="custom-dot-list">{dots}</ul>,
		infinite: false,
		arrows: false,
		swipe: true,
		draggable: true,
		// responsive: [
		// 	{ breakpoint: 1024, settings: { slidesToShow: 5, slidesToScroll: 5 } },
		// 	{ breakpoint: 640, settings: { slidesToShow: 4, slidesToScroll: 4 } },
		// 	{ breakpoint: 420, settings: { slidesToShow: 3, slidesToScroll: 3 } },
		// ],
		responsive: [
			{
				breakpoint: 768,
				settings: {
					swipe: true,
					draggable: true,
					slidesToShow: 1, // 👈 mỗi lần chỉ 1 item
					slidesToScroll: 1,
				}
			}
		]
	};

	const settingsSingle = {
		slidesToShow: 1,
		slidesToScroll: 1,
		arrows: false,
		fade: false,
		adaptiveHeight: true,
		infinite: false,
		speed: 1200,
		swipe: false,
		draggable: false,
		rtl: true,
		cssEase: "cubic-bezier(0.77, 0, 0.18, 1)",
		beforeChange: (_: number, next: number) => {
			sliderNavRef.current?.slickGoTo(next);
			setCurrentIndex(next);
		},
	};

	return (
		<div className="slider-layout">
			{/* Nav Slider */}
			<div className="slider slider-nav">
				<Slider ref={sliderNavRef} {...settingsNav}>
					{nav.map((item) => (
						<div key={item.id} onClick={() => handleNavClick(item.id)} className="nav-item">
							<div className='icon'>
								<img src={item.img} alt="img" />
							</div>
							<h3 className="text">
								<span>
									{item.title.split(" ").map((word, idx) => (
									<div key={idx}>{word}</div>
									))}
								</span>
							</h3>
						</div>
					))}
				</Slider>
			</div>

			{/* Children render phần còn lại */}
			{children &&
				children({
					currentIndex,
					listTitle,
					sliderSingleRef,
					settingsSingle,
					nav,
				})}
		</div>
	);
};

export default SliderLayout;
