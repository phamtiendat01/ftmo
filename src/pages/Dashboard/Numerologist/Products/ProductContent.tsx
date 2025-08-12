
import { useRef, useState } from "react";
import type SliderType from "react-slick";
import SliderOrig from "react-slick";

import './styles.scss'

const Slider = SliderOrig as unknown as React.ComponentType<any>;

interface ProductContentProps {
  data: {
    img: string;
    bg: string;
    title: string;
    subTitle: string;
    content: string;
    href: string;
  }[];
}

const ProductContent = ({ data }: ProductContentProps) => {
	const sliderRef = useRef<SliderType | null>(null);
	const [currentIndex, setCurrentIndex]=useState<number>(-1)

	const handleShow = (index:number) =>{
		setCurrentIndex(index)
	}

	const settingSlider = {
		slidesToShow: 4,
		slidesToScroll: 4,
		dots:false,
		arrows: true,
		fade: false,
		adaptiveHeight: true,
		infinite: false,
		speed: 400,
		swipe: true,
		draggable: true,
		slideClass: "custom",
		cssEase: "cubic-bezier(0.77, 0, 0.18, 1)",
		// beforeChange: (current: number, next: number) => {
		// 	console.log("beforeChange → next:", next);
		// 	sliderRef.current?.slickGoTo(next);
		// 	setCurrentIndex(next)
		// },
	}

	return(
		<div className="product-content">
			<div className="main-slider">
				<Slider ref={sliderRef} {...settingSlider}>
					{data.map((item,index)=>(
						<div key={index}>
							<div 
								onClick={()=>handleShow(index)}
								className={`slider-container ${currentIndex===index ? 'selected':''} ${currentIndex!==-1 ? 'height-154':''}`}
								style={{
									backgroundImage:`url(${item.img})`,
								}}
							>
								<div className={`bg-content ${currentIndex===index?'selected':''}`}>
									<div className="content">
										<span className="title">{item.title}</span>
										<span className="sub-title">{item.subTitle}</span>
									</div>
								</div>
							</div>
						</div>
					))}
				</Slider>
			</div>
			{data.map((item,index)=>(
				<div className={`main-content ${currentIndex===index ?'selected':''}`}>
					<div
						className="bg-main"
						style={{backgroundImage:`url(${item.bg})`}}
					>
						<div className="product-content-header">
							<span>Over View</span>
						</div>
						<div className="content">
							<h1>{item.title}</h1>
							<div dangerouslySetInnerHTML={{ __html: item.content }}/>
							<button>View Free Reading</button>
						</div>
					</div>
				</div>
				
			))}
		</div>
	)
}
export default ProductContent;