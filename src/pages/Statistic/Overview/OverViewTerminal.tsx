
import React from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import HelperHover from './Helper';
import externalTooltipHandler from './TerminalChartToolTip.jsx';
// Register Chart.js components
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);




interface terminalOptionDataProps {
    label: string;
    value: string;
    compareValue: string;
    color: string;
    helperMessage: string;
    datasets: {
        label: string;
        data: number[];
        timestamp?: string[];
        borderColor: string;
        backgroundColor: string;
    }
}


const terminalOptionData: terminalOptionDataProps[] = [
    {
        label: 'Doanh số',
        value: '1000',
        compareValue: '200',
        color: '#4CAF50',
        helperMessage: 'Tổng giá trị của các đơn hàng đã xác nhận (bao gồm không thanh toán khi nhận hàng và xác nhận thanh toán khi nhận hàng) trong khoảng thời gian đã chọn, bao gồm cả các đơn hàng đã hủy và trả hàng / hoàn tiền.',
        datasets: {
            label: 'Doanh số',
            data: [1000, 1200, 900, 1100],
            timestamp: ['2023-10-01', '2023-10-02', '2023-10-03', '2023-10-04'],
            borderColor: '#4CAF50',
            backgroundColor: '#4CAF50', // Add transparency
        }
    },
    {
        label: 'Đơn hàng',
        value: '800',
        compareValue: '150',
        color: '#2196F3',
        helperMessage: 'Tổng số đơn đặt hàng đã xác nhận trong khoảng thời gian đã chọn, bao gồm cả đơn đặt hàng đã hủy và trả lại / hoàn tiền.',
        datasets: {
            label: 'Đơn hàng',
            data: [800, 900, 850, 950],
            timestamp: ['2023-10-01', '2023-10-02', '2023-10-03', '2023-10-04'],
            borderColor: '#2196F3',
            backgroundColor: '#2196F3', // Add transparency
        }
    },
    {
        label: 'Đơn đã hủy',
        value: '600',
        compareValue: '100',
        color: '#FF9800',
        helperMessage: 'Tổng số đơn đặt hàng được xác nhận đã bị hủy. Các đơn hàng đã hủy được ghi lại dựa trên ngày xác nhận giao hàng chứ không phải ngày hủy. Tìm hiểu thêm',
        datasets: {
            label: 'Đơn đã hủy',
            data: [600, 700, 650, 750],
            timestamp: ['2023-10-01', '2023-10-02', '2023-10-03', '2023-10-04'],
            borderColor: '#FF9800',
            backgroundColor: '#FF9800', // Add transparency
        }
    },
    {
        label: 'Tỷ lệ chuyển đổi',
        value: '1,200,000 VNĐ',
        compareValue: '300,000 VNĐ',
        color: '#9C27B0',
        helperMessage: 'Tổng số khách truy cập và có đơn đã xác nhận chia tổng số khách truy cập trong khoảng thời gian đã chọn',
        datasets: {
            label: 'Tỷ lệ chuyển đổi',
            data: [1200000, 1300000, 1100000, 1250000],
            timestamp: ['2023-10-01', '2023-10-02', '2023-10-03', '2023-10-04'],
            borderColor: '#9C27B0',
            backgroundColor: '#9C27B0', // Add transparency
        }
    },
    {
        label: 'Lượt truy cập',
        value: '600',
        compareValue: '100',
        color: '#FF9800',
        helperMessage: 'Tổng số khách truy cập duy nhất đã xem trang chủ hoặc trang sản phẩm của Shop trong khoảng thời gian được chọn. Mỗi khách xem một trang sản phẩm nhiều lần được tính là khách truy cập duy nhất.',
        datasets: {
            label: 'Lượt truy cập',
            data: [600, 700, 650, 750],
            timestamp: ['2023-10-01', '2023-10-02', '2023-10-03', '2023-10-04'],
            borderColor: '#FF9800',
            backgroundColor: '#FF9800', // Add transparency
        }
    },
    {
        label: 'Lượt xem trang',
        value: '2',
        compareValue: '0',
        color: '#9C27B0',
        helperMessage: 'Tổng số lượt xem trang chủ hoặc trang sản phẩm của Shop trong khoảng thời gian được chọn (từ Máy tính và Ứng dụng)',
        datasets: {
            label: 'Lượt xem trang',
            data: [1200000, 1300000, 1100000, 1250000],
            timestamp: ['2023-10-01', '2023-10-02', '2023-10-03', '2023-10-04'],
            borderColor: '#9C27B0',
            backgroundColor: '#9C27B0', // Add transparency
        }
    },
    {
        label: 'Doanh số trên mỗi đơn hàng',
        value: '50',
        compareValue: '10',
        color: '#F44336',
        helperMessage: 'Giá trị trung bình của mỗi đơn hàng trong khoảng thời gian đã chọn, được tính bằng tổng doanh số chia tổng đơn hàng.',
        datasets: {
            label: 'Doanh số trên mỗi đơn hàng',
            data: [50, 60, 40, 55],
            timestamp: ['2023-10-01', '2023-10-02', '2023-10-03', '2023-10-04'],
            borderColor: '#F44336',
            backgroundColor: '#F44336', // Add transparency
        }
    },
    {
        label: 'Doanh số đơn hủy',
        value: '1000',
        compareValue: '200',
        color: '#4CAF50',
        helperMessage: 'Tổng giá trị các đơn đặt hàng được xác nhận đã bị hủy. Các đơn hàng đã hủy được ghi lại dựa trên ngày xác nhận giao hàng chứ không phải ngày hủy. Tìm hiểu thêm',
        datasets: {
            label: 'Doanh số đơn hủy',
            data: [1000, 1200, 900, 1100],
            timestamp: ['2023-10-01', '2023-10-02', '2023-10-03', '2023-10-04'],
            borderColor: '#4CAF50',
            backgroundColor: '#4CAF50', // Add transparency
        }
    },
    {
        label: 'Đơn đã hoàn trả / hoàn tiền',
        value: '600',
        compareValue: '100',
        color: '#FF9800',
        helperMessage: 'Tổng số đơn đặt hàng được xác nhận đã bị trả lại / hoàn tiền (R/R), được ghi lại dựa trên ngày xác nhận giao hàng chứ không phải ngày trả lại / hoàn tiền. Một đơn đặt hàng chỉ được tính là R / R nếu tất cả các sản phẩm trong cùng một đơn đặt hàng đã được trả lại / hoàn tiền. Tìm hiểu thêm',
        datasets: {
            label: 'Đơn đã hoàn trả / hoàn tiền',
            data: [600, 700, 650, 750],
            timestamp: ['2023-10-01', '2023-10-02', '2023-10-03', '2023-10-04'],
            borderColor: '#FF9800',
            backgroundColor: '#FF9800', // Add transparency
        }
    },
    {
        label: 'Doanh số các đơn Trả hàng/Hoàn tiền',
        value: '5%',
        compareValue: '1%',
        color: '#9C27B0',
        helperMessage: 'Tổng giá trị đơn đặt hàng được xác nhận có phát sinh Trả hàng/Hoàn tiền, được thống kê dựa trên ngày xác nhận giao hàng, không phải ngày phát sinh yêu cầu Trả hàng/Hoàn tiền. Doanh số từ các đơn Trả hàng/Hoàn tiền một phần cũng được tính vào chỉ số này. Tìm hiểu thêm',
        datasets: {
            label: 'Doanh số các đơn Trả hàng/Hoàn tiền',
            data: [1200000, 1300000, 1100000, 1250000],
            timestamp: ['2023-10-01', '2023-10-02', '2023-10-03', '2023-10-04'],
            borderColor: '#9C27B0',
            backgroundColor: '#9C27B0', // Add transparency
        }
    }
];

const StatisticsOverviewTerminal = () => {
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
            mode: 'index' as const,
            intersect: false,
        },
        scales: {
            y: {
                border: {
                    display: false,
                    dash: [5, 5],
                },
                grid: {
                    borderDash: [5, 5],
                    color: '#ccc'
                }
            }
        },
        plugins: {
            legend: {
                display: true,
                position: 'bottom' as const,
                labels: {
                    usePointStyle: true,
                    pointStyle: 'circle',
                    boxWidth: 5,
                    padding: 20,
                    
                }
            },
            tooltip: {
                enabled: false,
                position: 'nearest' as const,
                external: externalTooltipHandler
            }
        },
    };

    const [selectedOption, setSelectedOption] = React.useState<number[]>([0, 3]);
    const [displayRange, setDisplayRange] = React.useState<number[]>([0, 5]);
    // Prepare chart labels and datasets based on selectedOption

    const data = {
        labels: terminalOptionData[0].datasets.timestamp || [],
        datasets: selectedOption.map(index => ({
            label: terminalOptionData[index].datasets.label,
            data: terminalOptionData[index].datasets.data,
            borderColor: terminalOptionData[index].datasets.borderColor,
            backgroundColor: terminalOptionData[index].datasets.backgroundColor,
            fill: true, // Fill the area under the line
        })),
    };
    return (
        <div className='statistics-overview-terminal'>
            <div className='statistics-overview-terminal-header'>
                <h2>Tổng quan</h2>
            </div>
            <div className='statistics-overview-terminal-content'>
                <div className='statistics-overview-terminal-items'>
                    {
                        terminalOptionData.slice(displayRange[0], displayRange[1]).map((item, index) => {
                            const realIndex = displayRange[0] + index;
                            return (
                                <div
                                    onClick={() => {
                                        if (selectedOption.includes(realIndex)) {
                                            setSelectedOption(selectedOption.filter(i => i !== realIndex));
                                        } else {
                                            if (selectedOption.length < 4) {
                                                setSelectedOption([...selectedOption, realIndex]);
                                            }
                                        }
                                    }}
                                    key={realIndex}
                                    className='statistics-overview-terminal-item'
                                    style={selectedOption.includes(realIndex) ? { borderTop: `4px solid ${item.color}` } : undefined}
                                >
                                    <h3 className='statistics-overview-terminal-item-label'>{item.label} <HelperHover message={item.helperMessage} /></h3>
                                    <div className='statistics-overview-terminal-item-value' >
                                        {item.value}
                                    </div>
                                    <div className='statistics-overview-terminal-item-compare'>
                                        <p>
                                            So với tháng trước:
                                        </p>
                                        <p>
                                            {item.compareValue}
                                        </p>
                                    </div>
                                </div>
                            );
                        })
                    }
                    <div className="statistics-overview-terminal-pagination">
                        {
                            displayRange[0] > 0 &&
                            <div
                                className='statistics-overview-terminal-pagination-button prev'
                                onClick={() => {
                                    if (displayRange[0] > 0) {
                                        setDisplayRange([displayRange[0] - 5, displayRange[1] - 5]);
                                    }
                                }}
                            >
                                <svg viewBox="0 0 32 40" xmlns="http://www.w3.org/2000/svg"><path opacity=".15" d="M0 20C0 8.954 8.954 0 20 0h12v40H20C8.954 40 0 31.046 0 20Z"></path><path fill-rule="evenodd" clip-rule="evenodd" d="m20.784 19.625-5.954 5.954a1.125 1.125 0 0 0 1.59 1.591l6.75-6.75c.44-.439.44-1.151 0-1.59l-6.75-6.75a1.125 1.125 0 0 0-1.59 1.59l5.954 5.955Z"></path></svg>
                            </div>
                        }

                        {
                            displayRange[1] < terminalOptionData.length &&
                            <div
                                className='statistics-overview-terminal-pagination-button next'
                                onClick={() => {
                                    if (displayRange[1] < terminalOptionData.length) {
                                        setDisplayRange([displayRange[0] + 5, displayRange[1] + 5]);
                                    }
                                }}

                            >
                                <svg viewBox="0 0 32 40" xmlns="http://www.w3.org/2000/svg"><path opacity=".15" d="M0 20C0 8.954 8.954 0 20 0h12v40H20C8.954 40 0 31.046 0 20Z"></path><path fill-rule="evenodd" clip-rule="evenodd" d="m20.784 19.625-5.954 5.954a1.125 1.125 0 0 0 1.59 1.591l6.75-6.75c.44-.439.44-1.151 0-1.59l-6.75-6.75a1.125 1.125 0 0 0-1.59 1.59l5.954 5.955Z"></path></svg>
                            </div>
                        }
                    </div>
                </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', alignContent: 'center' }}>
                <h3 style={{ margin: '0', fontSize: '18px', fontWeight: 'bold' }}>
                    Biểu đồ
                </h3>
                <span style={{ fontSize: '14px', color: '#888', margin: '0' }}>
                    Đã chọn <span style={{color: selectedOption.length === 4 ? 'rgb(255, 0, 0)' : '#888' }}>{selectedOption.length} </span>/ 4
                </span>
            </div>

            <div className='statistics-overview-terminal-chart' style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <Line data={data} options={options} />
                
            </div>

        </div>
    );
}


export default StatisticsOverviewTerminal;