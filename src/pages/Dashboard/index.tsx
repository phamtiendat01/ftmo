import React from 'react'
import Layout from 'Layout'
import './styles.scss'
import StatisticsOverview from './Overview/statistic-overview';

interface SliderChild {
    name: string;
    children: React.ReactNode;
}
const Dashboard: React.FC = () => {

    const sliderChildren: SliderChild[] = [
        { name: 'Tổng Quan', children: <StatisticsOverview onClick={(e) => handleOptionClick(e)} /> },
        // { name: 'Chi tiết doanh số', children: <span>Nội dung Chi tiết doanh số</span> },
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
            <div style={{ padding: '20px', margin: '0 auto', textAlign: 'center', height: '100%' }}>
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
export default Dashboard