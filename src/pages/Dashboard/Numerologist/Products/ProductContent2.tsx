
import { useRef, useState } from "react";
import type SliderType from "react-slick";
import SliderOrig from "react-slick";
import { CloseOutlined } from '@ant-design/icons';
import { Link } from "react-router-dom";

import './styles.scss'

const Slider = SliderOrig as unknown as React.ComponentType<any>;

const ProductContent = ({ data, typeC }: any) => {
	const sliderRef = useRef<SliderType | null>(null);
	const [currentIndex, setCurrentIndex] = useState<number>(-1)
	const [detailData, setDetailData] = useState<any>()

	const handleShow = (index: number, dataSelect: any) => {
		if (dataSelect) {
			setDetailData(JSON.parse(dataSelect))
		}
		setCurrentIndex(index)
	}

	const settingSlider = {
		slidesToScroll: 1,
		centerMode: false,  
		slidesToShow: 4,
		dots: false,
		arrows: true,
		fade: false,
		adaptiveHeight: true,
		infinite: false,
		speed: 400,
		swipe: true,
		draggable: true,
		slideClass: "custom",
		cssEase: "cubic-bezier(0.77, 0, 0.18, 1)",
		responsive: [
			{
				breakpoint: 1400,
				settings: {
					slidesToShow: 3,
					slidesToScroll: 1,
				}
			},
			{
				breakpoint: 767,
				settings: {
					slidesToShow: 2,
					slidesToScroll: 2,
				}
			},
			// {
			// 	breakpoint: 376,
			// 	settings: {
			// 		slidesToShow: 1,
			// 		slidesToScroll: 1,
			// 	}
			// },
		]
		// beforeChange: (current: number, next: number) => {
		// 	console.log("beforeChange → next:", next);
		// 	sliderRef.current?.slickGoTo(next);
		// 	setCurrentIndex(next)
		// },
	}

	return (
		<div className="product-content">
			<div className="main-slider">
				{data.length > 0 && <Slider ref={sliderRef} {...settingSlider} className="force-left">
					{data.map((item: any) => (
						<div key={item.id}>
							<div
								onClick={() => handleShow(item.id, item.introduction)}
								className={`slider-container ${currentIndex === item.id ? 'selected' : ''} ${currentIndex !== -1 ? 'height-154' : ''}`}
								style={{
									backgroundImage: `url(${item.image_url})`,
								}}
							>
								<div className={`bg-content ${currentIndex === item.id ? 'selected' : ''}`}>
									<div className="content">
										<span className="title">{item.title}</span>
										<span className="sub-title">{item.subtitle}</span>
										<div className="btn-arrow">
											<img src="./images/icon_arrow.png" alt="icon" />
										</div>
									</div>
								</div>
							</div>
						</div>
					))}
				</Slider>}
				{data.length === 0 && typeC === 1 && <p>No product you choice</p>}
				{data.length === 0 && typeC === 2 && <p>Please provide your birthday</p>}
			</div>
			<div className="main-container">
				{data.map((item: any) => (
					<div
						key={item.id}
						className={`main-content ${currentIndex === item.id ? 'selected' : ''}`}
					>
						<div
							className="bg-main"
							style={{ backgroundImage: `url(${item.banner_image})` }}
						>
							<CloseOutlined
								className="icon-close"
								onClick={() => setCurrentIndex(-1)}
							/>
							{/* <div className="product-content-header">
								<span>Over View</span>
								<CloseOutlined />
							</div> */}
							<div className="content">
								<h1 className="titlev1">{item.title}</h1>
								{/* {item.introduction && <div className='contentv1' dangerouslySetInnerHTML={{ __html: JSON.parse(item.introduction.description).description }} />} */}
								{detailData?.map((item2: any) => (
									<div>
										{/* <h3>{item2.title}</h3> */}
										<div dangerouslySetInnerHTML={{ __html: item2.subtitle}} />
									</div>
								))}
								{/* <div className='contentv1'>{item.subtitle}</div> */}
								<button>
									<Link to={`/numerologist-products/${item.id}`}>View Free Reading</Link>
								</button>
							</div>

							<div className="wrap-img">
								<img src={`${item.image_url}`} loading="lazy" alt="avatar" />
							</div>
						</div>
					</div>

				))}
			</div>
		</div>
	)
}
export default ProductContent;