
import type SliderType from "react-slick";
import SliderOrig from "react-slick";
import { useRef, useState } from "react";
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
	const [currentIndex, setCurrentIndex]=useState<number>(0)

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
			setCurrentIndex(next)
		},
	}

	return(
		<div className="product-content">
			<div className="main-slider">
				<Slider ref={sliderRef} {...settingSlider}>
					{data.map((item,index)=>(
						<div key={index}>
							
						</div>
					))}
				</Slider>
			</div>
		</div>
	)
}
export default ProductContent;