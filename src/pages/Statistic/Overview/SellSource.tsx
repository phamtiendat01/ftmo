
import React from 'react';
import HelperHover from './Helper';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import RightNarrowIcon from 'components/Icon/RightNarrowIcon';
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);
interface SliderChild {
    name: string;
    helpMessages: string;
    children: React.ReactNode;
}

const SellSource = () => {
    const sliderChildren: SliderChild[] = [
        { name: 'Theo kênh', helpMessages: 'Phân loại doanh số bán hàng của bạn theo các kênh mà bạn sử dụng để quảng cáo sản phẩm và cách bạn quảng cáo chúng trên mỗi kênh', children: <SellSourceBaseonChannel /> },
        { name: 'Tiếp thị liên kết', helpMessages: 'Phân loại doanh số bán hàng theo các phương pháp được bạn sử dụng để quảng cáo và cách bạn quảng cáo chúng trên mỗi kênh', children: <SellSourceBaseonAutomation /> },
    ];

    const [selectedOption, setSelectedOption] = React.useState<number>(0);
    const [children, setChildren] = React.useState<React.ReactNode>(sliderChildren[0].children);
    const handleOptionClick = (index: number) => {
        setSelectedOption(index);
        setChildren(sliderChildren[index].children);
        const sliderItems = document.querySelectorAll('.slider-item');

    };
    return (
        <div className='statistics-overview-sell-source'>
            <h2>Nguồn bán hàng</h2>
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
                            <h3
                                style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px' }}
                            >{item.name} <HelperHover message={item.helpMessages} /></h3>
                        </div>
                    ))
                }
                <div className="statistic-index-slider-active-line" />
            </div>

            <div className='statistic-index-slider-content'>
                {children}
            </div>
        </div>
    );
}

interface SellSourceBaseonChannelDisplayData {
    label: string;
    value: string | null;
    compareValue: string | null;
    helpMessage: string;
    datasets: {
        label?: string[];
        data?: number[];
    } | React.ReactNode;
    tab: number;
}

const SellSourceBaseonChannel = () => {

    const display_data: SellSourceBaseonChannelDisplayData[] = [
        {
            label: 'Trang sản phẩm',
            value: '1000',
            compareValue: '200',
            helpMessage: 'Tổng doanh thu từ các trang sản phẩm.',
            datasets: {
                label: ['Tiếp thị liên kết', 'Tự vận hành'],
                data: [120, 80]
            },
            tab: 0
        },
        {
            label: 'Livestream',
            value: '800',
            compareValue: '150',
            helpMessage: 'Tổng doanh thu từ các buổi livestream.',
            datasets: <div
                style={{ width: '100%', height: '100%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                    <p style={{ maxWidth: '70%' }}>Đăng tải Video của bạn ngay để chia sẻ Shop và sản phẩm của bạn với Người mua, đồng thời thúc đẩy doanh số bán hàng!</p>
                    <button style={{ display: 'flex', flexDirection: 'row', gap: '10px', backgroundColor: '#BF9B30', padding: '8px 20px', borderRadius: '4px', color: '#fff' }}>
                        <p style={{ margin: '0' }}>Mở</p>
                        <RightNarrowIcon size={14} color={'#fff'} />
                    </button>
                </div>

                <img src='/bg1a1.png' alt='bg1' style={{ position: 'absolute', top: 0, left: 0 }} />
                <img src='/bg2a3.png' alt='bg2' style={{ position: 'absolute', bottom: 0, right: 0 }} />
            </div>,
            tab: 1
        },
        {
            label: 'Video',
            value: '600',
            compareValue: '100',
            helpMessage: 'Tổng doanh thu từ các video quảng cáo.',
            datasets: <div
                style={{ width: '100%', height: '100%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <p style={{ maxWidth: '70%' }}>Đăng tải Video của bạn ngay để chia sẻ Shop và sản phẩm của bạn với Người mua, đồng thời thúc đẩy doanh số bán hàng!</p>
                </div>

                <img src='/bg1a1.png' alt='bg1' style={{ position: 'absolute', top: 0, left: 0 }} />
                <img src='/bg2a3.png' alt='bg2' style={{ position: 'absolute', bottom: 0, right: 0 }} />
            </div>,
            tab: 2
        }
    ]

    const [activeTab, setActiveTab] = React.useState(0);

    return (
        <div className="tabs-container">
            <div className="tabs-list">
                {display_data.map((tab, index) => (
                    <div
                        key={index}
                        className={`tab-item${activeTab === tab.tab ? ' active' : ''}`}
                        onClick={() => setActiveTab(tab.tab)}
                        style={{ position: 'relative' }}
                    >
                        {activeTab === tab.tab && (
                            <div className="tab-icon">

                            </div>
                        )}
                        <div className="tab-title">
                            {tab.label}
                            <HelperHover message={tab.helpMessage} />
                            <div style={{ color: '#000', fontSize: '14px' }}>
                                {tab.value ? tab.value : '-'}
                            </div>
                        </div>
                        <div className="tab-subtext">so với hôm qua {tab.compareValue ? tab.compareValue : '-'}</div>
                    </div>
                ))}
            </div>
            <div className="tab-content">
                <div style={{ width: '100%', height: '100%' }}>
                    {
                        display_data[activeTab] &&
                            display_data[activeTab].datasets &&
                            !React.isValidElement(display_data[activeTab].datasets) ? (
                            <div className="tab-chart">
                                <div className="chart-container">
                                    <Doughnut
                                        data={{
                                            labels: (display_data[activeTab].datasets as { label: string[]; data: number[] }).label,
                                            datasets: [{
                                                label: 'Doanh thu',
                                                data: (display_data[activeTab].datasets as { label: string[]; data: number[] }).data,
                                                backgroundColor: [
                                                    '#BF9B30',
                                                    'rgb(32, 110, 255)',
                                                ],
                                            }]
                                        }}
                                        options={{
                                            responsive: true,
                                            maintainAspectRatio: false,
                                            plugins: {
                                                title: {
                                                    display: false,
                                                },
                                                legend: {
                                                    display: true,
                                                    position: 'right',
                                                    labels: {
                                                        color: '#333',
                                                        font: {
                                                            size: 14,
                                                        },
                                                    },
                                                },
                                                tooltip: {
                                                    callbacks: {
                                                        label: (context) => {
                                                            const label = context.label || '';
                                                            const value = context.raw || 0;
                                                            return `${label}: ${value}`;
                                                        },
                                                    },
                                                    bodyColor: '#333',
                                                    titleColor: '#333',
                                                    titleAlign: 'center',
                                                    backgroundColor: 'rgb(255, 255, 255)',
                                                },
                                            },
                                        }}
                                    />
                                </div>
                            </div>
                        ) : (
                            <>
                                {React.isValidElement(display_data[activeTab]?.datasets)
                                    ? display_data[activeTab]?.datasets
                                    : null}
                            </>
                        )
                    }
                </div>
            </div>
        </div>
    );
}

const SellSourceBaseonAutomation = () => {
    const display_data = [
        {
            label: 'Tự vận hành',
            value: '1000',
            compareValue: '200',
            helpMessage: 'Tổng doanh thu từ các nguồn tự động hóa.',
            datasets: {
                labels: ['LiveStream', 'Trang sản phẩm', 'Video'],
                datasets: [
                    {
                        label: "Doanh thu",
                        data: [120, 40, 90],
                        backgroundColor: [
                            '#BF9B30',
                            'rgba(54, 162, 235, 0.6)',
                            'rgba(24, 66, 255, 0.6)'
                        ],
                    }
                ]
            },
            tab: 0
        },
        {
            label: 'Tiếp thị liên kết',
            value: null,
            compareValue: null,
            helpMessage: 'Tổng doanh thu từ các nguồn tự động hóa.',
            datasets: {
                labels: ['LiveStream', 'Trang sản phẩm', 'Video'],
                datasets: [
                    {
                        labels: 'Doanh thu',
                        data: [100, 180, 90],
                        backgroundColor: [
                            '#BF9B30',
                            'rgba(54, 162, 235, 0.6)',
                            'rgba(24, 66, 255, 0.6)'
                        ],
                    }
                ]
            },
            tab: 1
        }
    ]

    const [activeTab, setActiveTab] = React.useState(0);

    return (
        <div className="tabs-container">
            <div className="tabs-list">
                {display_data.map((tab, index) => (
                    <div
                        key={index}
                        className={`tab-item${activeTab === tab.tab ? ' active' : ''}`}
                        onClick={() => setActiveTab(tab.tab)}
                        style={{ position: 'relative' }}
                    >
                        {activeTab === tab.tab && (
                            <div className="tab-icon">

                            </div>
                        )}
                        <div className="tab-title">
                            {tab.label}
                            <HelperHover message={tab.helpMessage} />
                            <div style={{ color: '#888', fontSize: '12px', marginTop: '4px' }}>
                                {tab.value ? tab.value : '-'}
                            </div>
                        </div>
                        <div className="tab-subtext">so với hôm qua {tab.compareValue ? tab.compareValue : '-'}</div>
                    </div>
                ))}
            </div>
            <div className="tab-content">
                {
                    display_data[activeTab] && display_data[activeTab].datasets.datasets[0].data.length > 0 ? (
                        <div className="tab-chart">
                            <div className="chart-container">
                                <Doughnut
                                    data={display_data[activeTab].datasets}
                                    options={{
                                        responsive: true,
                                        maintainAspectRatio: false,
                                        plugins: {
                                            title: {
                                                display: false,
                                            },
                                            legend: {
                                                display: true,
                                                position: 'right',
                                                labels: {
                                                    color: '#333',
                                                    font: {
                                                        size: 14,
                                                    },
                                                },
                                            },
                                            tooltip: {
                                                callbacks: {
                                                    label: (context) => {
                                                        const label = context.label || '';
                                                        const value = context.raw || 0;
                                                        return `${label}: ${value}`;
                                                    },
                                                },
                                                bodyColor: '#333',
                                                titleColor: '#333',
                                                titleAlign: 'center',

                                                backgroundColor: 'rgb(255, 255, 255)',
                                            },
                                        },
                                    }}
                                />
                            </div>
                        </div>
                    ) :
                        <div className="no-data">
                            <img src="/images/empty-logo.png" alt="no data" />
                            <p>Không có dữ liệu</p>
                        </div>
                }
            </div>
        </div>
    );
}
export default SellSource;