
import type SliderType from "react-slick";
import SliderOrig from "react-slick";
import { useRef } from "react";
const Slider = SliderOrig as unknown as React.ComponentType<any>;

interface SlideItem {
  img?: string;
  title: string;
  context: string; // chứa HTML
  button: string;
  href: string;
}

function ProductSlider() {

	const sliderRef = useRef<SliderType | null>(null);

	const settingSlider = {
		slidesToShow: 1,
		slidesToScroll: 1,
		dots:true,
		arrows: false,
		fade: false,
		adaptiveHeight: true,
		infinite: false,
		speed: 400,
		swipe: true,
		draggable: true,
		cssEase: "cubic-bezier(0.77, 0, 0.18, 1)",
		beforeChange: (current: number, next: number) => {
			console.log("beforeChange → next:", next);
			sliderRef.current?.slickGoTo(next);
		},
	}

	const data: SlideItem[] = [
		{
			title:'YOUR FREE NUMEROLOGIST CALCULATOR',
			context: '<p>Discover the 5 most symbolic numbers in your family and friends numerology chart. Click the button below and start playing! Enter anyone’s details for their 5 FREE personalized mini-readings! Save, share and generate unlimited reading for your family and friends!</p>',
			button:'TRY IT OUT',
			href: '/sign-up'
		},
		{
			img: './images/numerlogist/sp-slider-1.png',
			title:'Personality Decoder Report',
			context:'<p>This personalized report illuminates the path you must follow from now on, the challenges that lie ahead and the opportunities you must seize to make the most out of every single moment, starting today.</p>',
			button:'View Free Reading',
			href: '/login'
		},
		{
			img: './images/numerlogist/sp-slider-2.png',
			title:'Daily Numeroscope',
			context: '<p>Your Numeroscope contains personalized daily readings for the month ahead created by our in-house Master Numerologist and team of divinity experts.</p>',
			button:'View Free Reading',
			href: '/accounts-overview',
		},
	]
	return ( 
		<div className="slider">
			<Slider ref={sliderRef} {...settingSlider}>
				{data.map((item, index)=> (
					<div className="slider-container" key={index}>
						<div className="content">
							<p className="title">{item.title}</p>
							<div className="context" dangerouslySetInnerHTML={{ __html: item.context }}></div>
							<a className='btn-link1'href={item.href}>{item.button}</a>
						</div>
						{item.img && (
							<div className="img-box">
								<img src={item.img} alt="img"/>
							</div>
						)}
					</div>
				))}
			</Slider>
		</div>
	 );
}

export default ProductSlider;