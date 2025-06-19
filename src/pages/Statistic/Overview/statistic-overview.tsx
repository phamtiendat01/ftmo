import React from 'react';
import './statistic-overview.scss';
import DownloadIcon from 'components/Icon/DowloadIcon';
import DropDownSelectOption from './dropdownSelect';
import RightNarrow from 'components/Icon/RightNarrow';
import SellSource from './SellSource';
import BuyerSource from './BuySource';
import DownNarrowIcon from 'components/Icon/DownNarrowIcon';
import type { ConfigProviderProps, RadioChangeEvent } from 'antd';
import { Button, DatePicker, Radio, Space } from 'antd';
import { Tooltip } from 'antd';
import dayjs from 'dayjs';
import StatisticsOverviewTerminal from './OverViewTerminal';
import ProductTierList from './ProductTierList';
import CategoryTierList from './CategoryTierList';
import CalanderIcon from 'components/Icon/Calaneder';
import HelperHover from './Helper';

const { RangePicker } = DatePicker;

const typeOption = [
    { value: '1', label: 'Đơn hàng đã đặt' },
    { value: '2', label: 'Đơn đã xác nhận' },
    { value: '3', label: 'Đơn đã thanh toán ' }
]

interface StatisticsOverviewProps {
    onClick: (index: number) => void;
}

const StatisticsOverview: React.FC<StatisticsOverviewProps> = ({ onClick }) => {
    return (
        <div className='statistics-overview'>
            <div style={{
                position: 'sticky',
                top: '0',
                left: '0',
                zIndex: 1000,
                width: '100%',
            }}>
                <StatisticsDowloadBar />
            </div>
            <div>
                <div className='statistics-overview-content' >
                    <StatisticsOverviewTerminal />
                </div>
                <div className='statistics-overview-content' >
                    <SellSource />
                </div>
                <div className='statistics-overview-content' >
                    <BuyerSource />
                </div>
                <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: '20px', marginTop: '20px' }}>
                    <div className="product-tier">
                        <ProductTierList onClick={(e) => onClick(e)} />
                    </div>
                    <div className="category-tier">
                        <CategoryTierList onClick={(e) => onClick(e)} />
                    </div>
                </div>
            </div>

        </div>
    );
}

const StatisticsDowloadBar = () => {
    const [selectedType, setSelectedType] = React.useState<{ value: string; label: string; }>(typeOption[0]);
    const [selectedDateType, setSelectedDateType] = React.useState<null | 'date' | 'week' | 'month' | 'year'>(null);
    const [openPicker, setOpenPicker] = React.useState<null | 'date' | 'week' | 'month' | 'year'>(null);
    const [stringDate1, setStringDate1] = React.useState<string | string[] | null>(dayjs(new Date()).format('DD/MM/YYYY'));
    const [stringDate2, setStringDate2] = React.useState<string | string[] | null>();
    const handleChange = (date: dayjs.Dayjs, stringDate: string | string[]) => {

        if (openPicker === 'week') {
            setStringDate1(dayjs(date).startOf('week').format('DD/MM/YYYY'))
            setStringDate2(dayjs(date).endOf('week').format('DD/MM/YYYY'));
        }
        if (openPicker === 'month') {
            setStringDate1(dayjs(date).startOf('month').format('MM/YYYY'))
            setStringDate2(null);
        }
        if (openPicker === 'year') {
            setStringDate1(dayjs(date).startOf('year').format('YYYY'))
            setStringDate2(null);
        }
        if (openPicker === 'date') {
            setStringDate1(dayjs(date).format('DD/MM/YYYY'))
            setStringDate2(null);
        }
        setOpenPicker(null);
    };


    return (
        <div className='statistics-download-bar'>
            <div className="download-bar-options">

                <DropDownSelectOption
                    value={selectedType}
                    displaySelect={
                        <div style={
                            {
                                display: 'flex',
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                height: '100%',
                                padding: '0 20px',
                                width: '300px'
                            }
                        }
                        >
                            <p style={{ margin: '0', fontSize: '14px', color: '#888' }}>
                                Khung thời gian
                            </p>
                            <p style={{ margin: '0', fontSize: '14px', color: '#000' }}>
                                {stringDate1} {stringDate2 ? ` - ${stringDate2}` : ''}

                            </p>
                        </div>
                    }
                    icon={
                        <CalanderIcon size={18} color="#000" />
                    }
                    customOptionView={true}
                    customOptionViewComponent={(onClick: () => void) => (
                        <div className="download-bar-option-date-picker">
                            <div className='download-bar-option-date-picker-option'>
                                <div className="download-bar-option-date-picker-item" onClick={
                                    () => {
                                        setStringDate1(dayjs(new Date()).format('DD/MM/YYYY HH:mm:ss'));
                                        setStringDate2(null);
                                        setOpenPicker(null);
                                        onClick();
                                    }
                                }>
                                    <p>Hôm nay</p>
                                </div>
                                <div className="download-bar-option-date-picker-item" onClick={
                                    () => {
                                        setStringDate1(dayjs(new Date()).subtract(1, 'day').format('DD/MM/YYYY'));
                                        setStringDate2(null);
                                        setOpenPicker(null);
                                        onClick();
                                    }
                                }>
                                    <p>Hôm qua</p>
                                </div>
                                <div className="download-bar-option-date-picker-item"
                                    onClick={() => {
                                        setStringDate1(dayjs(new Date()).subtract(7, 'day').format('DD/MM/YYYY'));
                                        setStringDate2(dayjs(new Date()).format('DD/MM/YYYY'));
                                        setOpenPicker(null);
                                        onClick();
                                    }}>
                                    <p>Trong 7 ngày qua</p>
                                </div>
                                <div className="download-bar-option-date-picker-item"
                                    onClick={
                                        () => {
                                            setStringDate1(dayjs(new Date()).subtract(30, 'day').format('DD/MM/YYYY'));
                                            setStringDate2(dayjs(new Date()).format('DD/MM/YYYY'));
                                            setOpenPicker(null);
                                            onClick();
                                        }}>
                                    <p>Trong 30 ngày qua</p>
                                </div>
                                <div style={{ borderBottom: '1px solid #ccc', height: '1px', width: '80%' }}>
                                    <p></p>
                                </div>

                                {/* Ngày */}
                                <div className="download-bar-option-date-picker-item" id="day-picker" onClick={() => setOpenPicker('date')} onPointerEnter={() => setOpenPicker('date')} >
                                    <div style={{ display: 'flex', width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                                        <p>Theo Ngày</p>
                                        <div style={{ rotate: '270deg' }}>
                                            <DownNarrowIcon />
                                        </div>
                                    </div>
                                </div>

                                {/* Tuần */}
                                <div className="download-bar-option-date-picker-item" id="week-picker" onClick={() => setOpenPicker('week')} onPointerEnter={() => setOpenPicker('week')}>
                                    <div style={{ display: 'flex', width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                                        <p>Theo Tuần</p>
                                        <div style={{ rotate: '270deg' }}>
                                            <DownNarrowIcon />
                                        </div>
                                    </div>
                                </div>

                                {/* Tháng */}
                                <div className="download-bar-option-date-picker-item" id="month-picker" onClick={() => setOpenPicker('month')} onPointerEnter={() => setOpenPicker('month')}>
                                    <div style={{ display: 'flex', width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                                        <p>Theo Tháng</p>
                                        <div style={{ rotate: '270deg' }}>
                                            <DownNarrowIcon />
                                        </div>
                                    </div>
                                </div>

                                {/* Năm */}
                                <div className="download-bar-option-date-picker-item" id="year-picker" onClick={() => setOpenPicker('year')} onPointerEnter={() => setOpenPicker('year')}>
                                    <div style={{ display: 'flex', width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                                        <p>Theo Năm</p>
                                        <div style={{ rotate: '270deg' }}>
                                            <DownNarrowIcon />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="calendar-fixed-container" id="calendar-fixed">
                                <DatePicker
                                    open={openPicker !== null}
                                    onOpenChange={(status) => {
                                        if (!status) setOpenPicker(null);
                                    }}
                                    onChange={(date, stringDate) => {
                                        handleChange(date, stringDate)
                                        onClick();
                                    }}
                                    format={openPicker === 'week' ? 'DD/MM/YYYY' : openPicker === 'month' ? 'MM/YYYY' : openPicker === 'year' ? 'YYYY' : 'DD/MM/YYYY'}
                                    picker={openPicker ? openPicker : 'date'}
                                    style={{ visibility: 'hidden', position: 'absolute' }}
                                    maxDate={dayjs(new Date())}
                                    inputReadOnly
                                    getPopupContainer={() => document.getElementById('calendar-fixed') as HTMLElement}
                                />
                            </div>
                        </div>
                    )}
                    option={[]}
                />

                <DropDownSelectOption
                    value={selectedType}
                    displaySelect={
                        <div style={
                            {
                                display: 'flex',
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                height: '100%',
                                padding: '0 20px',
                                width: '300px'
                            }
                        } className='download-bar-option-title'>
                            <div className='download-bar-option-title-text'>Loại đơn hàng <HelperHover message={<p>Các loại đơn hàng là gì? <a> Tìm hiểu thêm </a></p>} /> </div>
                            <div className='download-bar-option-title-type'>{selectedType.label}</div>
                        </div>
                    }
                    option={typeOption}
                    onChange={(value) => {
                        setSelectedType(value);
                    }}
                />
            </div>
            <div className="download-bar-button">

                <DownloadIcon width={18} height={18} color="#000" className="download-icon" />
                <span className='download-button-text'>Tải xuống</span>

            </div>
        </div>
    );
}




export default StatisticsOverview;