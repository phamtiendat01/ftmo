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
    ArcElement,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import HelperHover from './Helper';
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

const BuyerSource = () => {
    function isInLastRow(index: number, totalLength: number, itemsPerRow: number = 3): boolean {
        const totalRows = Math.ceil(totalLength / itemsPerRow);
        const rowOfItem = Math.floor(index / itemsPerRow) + 1;
        return rowOfItem === totalRows;
    }

    const chart_data = {
        labels: ['Người mua mới', 'Người mua hiện tại'],
        datasets: [
            {
                label: 'Dữ liệu',
                data: [800, 600],
                backgroundColor: [
                    'rgb(255, 63, 29)',
                    'rgb(46, 77, 252)',
                ],
            }
        ]
    }

    const dataItem = [
        {
            label: 'Tổng số người mua',
            value: '1000',
            compareValue: '200',
            helperMessage: 'Tổng số khách đã đặt hàng trong khoảng thời gian đã chọn.',
            tab: 0
        },
        {
            label: 'Người mua mới',
            value: '800',
            compareValue: '150',
            helperMessage: 'Tổng số người mua hàng từ mạng xã hội trong tháng này.',
            tab: 1
        },
        {
            label: 'Người mua hiện tại',
            value: '600',
            compareValue: '100',
            helperMessage: 'Tổng số người mua hàng từ email marketing trong tháng này.',
            tab: 2
        },
        {
            label: 'Người mua tiềm năng',
            value: '5%',
            compareValue: '1%',
            helperMessage: 'Tỷ lệ chuyển đổi từ người xem thành người mua trong tháng này.',
            tab: 3
        },
        {
            label: 'Tỉ lệ quay lại của người mua',
            value: '80%',
            compareValue: '5%',
            helperMessage: 'Tỷ lệ khách hàng quay lại mua hàng trong tháng này.',
            tab: 4
        },

    ]
    return (
        <div className='statistics-overview-buyer-source'>
            <h3> Người mua</h3>
            <div className='statistics-overview-buyer-source-terminal'>
                <div className='statistics-overview-buyer-source-chart'>
                    <Doughnut
                        data={chart_data}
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
                <div className='statistics-overview-buyer-source-items'>
                    {
                        dataItem.map((item, index) => (
                            <div
                                key={index}
                                className='statistics-overview-buyer-source-item'
                                style={isInLastRow(index, dataItem.length) ? undefined : { borderBottom: '1px solid #ccc' }}
                            >
                                <h4 className='statistics-overview-buyer-source-item-label'>{item.label} <HelperHover message={item.helperMessage} /></h4>
                                <div className='statistics-overview-buyer-source-item-value'>
                                    {item.value}
                                </div>
                                <div className='statistics-overview-buyer-source-item-compare'>
                                    <p>
                                        So với hôm qua:
                                    </p>
                                    <p>
                                        {item.compareValue}
                                    </p>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    );
}

export default BuyerSource;