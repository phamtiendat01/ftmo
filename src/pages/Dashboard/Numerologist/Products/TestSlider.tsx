import React, { useRef } from 'react';
import Slider from 'react-slick';
import type SliderType from "react-slick";

// Đây là hai dòng CSS bạn cần phải có
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Dữ liệu mẫu đơn giản
const simpleData = [
  { id: 1, text: 'Slide 1' },
  { id: 2, text: 'Slide 2' },
  { id: 3, text: 'Slide 3' },
  { id: 4, text: 'Slide 4' },
  { id: 5, text: 'Slide 5' },
];

const simpleSettings = {
  slidesToShow: 3,
  slidesToScroll: 1,
  arrows: true,
  dots: true,
};

const TestSlider = (props: any) => {
  const sliderRef = useRef<SliderType | null>(null);
  const { data, handleShow, currentIndex } = props

  return (
    <Slider ref={sliderRef} {...simpleSettings} className="force-left">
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
    </Slider>
  );
};

export default TestSlider;