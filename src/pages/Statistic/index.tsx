import React from 'react'
import Layout from 'Layout'
import './statistic-index.scss'
import StatisticsOverview from './Overview/statistic-overview';

interface SliderChild {
    name: string;
    children: React.ReactNode;
}
const StatisticIndex: React.FC = () => {

    const sliderChildren: SliderChild[] = [
        { name: 'Tổng quan', children: <StatisticsOverview onClick={(e) => handleOptionClick(e)} /> },
        { name: 'Sản phẩm', children: <span>Option 2 Content</span> },
        { name: 'Doanh số', children: <span>Option 3 Content</span> },
        { name: 'Dịch vụ', children: <span>Option 4 Content</span> },
        { name: 'Truy cập', children: <span>Option 5 Content</span> },
        { name: 'Marketing', children: <span>Option 6 Content</span> },
        { name: 'Quân sư bán hàng', children: <span>Option 7 Content</span> },
    ];
    const [selectedOption, setSelectedOption] = React.useState<number>(0);
    const [children, setChildren] = React.useState<React.ReactNode>(sliderChildren[0].children);
    const handleOptionClick = (index: number) => {
        setSelectedOption(index);
        setChildren(sliderChildren[index].children);
        const sliderItems = document.querySelectorAll('.slider-item');

    };
    return (
        <Layout>
            <div style={{ padding: '20px', margin: '0 auto', textAlign: 'center' , height: '100%' }}>
                <div className='statistic-index-slider-container'>
                    {
                        sliderChildren.map((item, index) => (
                            <div
                                key={index}
                                onClick={e => handleOptionClick(index)}
                                className={`statistic-index-slider-item${selectedOption === index ? ' active' : ''}`}
                                ref={el => {
                                    if (selectedOption === index && el) {
                                        const container = el.parentElement as HTMLElement;
                                        if (container) {
                                            container.style.setProperty('--active-line-width', `${el.offsetWidth}px`);
                                            container.style.setProperty('--active-line-left', `${el.offsetLeft}px`);
                                        }
                                    }
                                }}
                            >
                                <h3>{item.name}</h3>
                            </div>
                        ))
                    }
                    <div className="statistic-index-slider-active-line" />
                </div>

                <div className='statistic-index-slider-content'>
                    {children}
                </div>
            </div>
        </Layout>
    )
}
export default StatisticIndex


