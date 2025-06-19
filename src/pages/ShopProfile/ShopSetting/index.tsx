import React from 'react'
import Layout from 'Layout'
import './shop-setting-index.scss'
import TransportSetting from './ShopSettingItem/transportSetting';
import PaymentSetting from './ShopSettingItem/paymentSetting';
import EmailNotificationSettings from './ShopSettingItem/notificationSetting';
interface SliderChild {
    name: string;
    children: React.ReactNode;
}
const sliderChildren: SliderChild[] = [
    { name: 'Cài đặt Vận Chuyển', children: <TransportSetting /> },
    { name: 'Cài đặt Thanh Toán', children: <PaymentSetting /> },
    { name: 'Cài đặt Chat', children: <span>Option 4 Content</span> },
    { name: 'Cài đặt Thông Báo', children: <EmailNotificationSettings /> },
    { name: 'Chế độ Tạm Nghỉ', children: <span>Option 6 Content</span> },
    { name: 'Nền Tảng Đối Tác (Kết Nối API)', children: <span>Option 7 Content</span> },
];
const ShopSetting: React.FC = () => {
    const [selectedOption, setSelectedOption] = React.useState<number>(0);
    const [children, setChildren] = React.useState<React.ReactNode>(sliderChildren[0].children);
    const handleOptionClick = (index: number) => {
        setSelectedOption(index);
        setChildren(sliderChildren[index].children);
        const sliderItems = document.querySelectorAll('.slider-item');

    };
    return (
        <Layout>
            <div style={{ padding: '40px', margin: '0 auto', textAlign: 'center' }}>
                <div className='slider-container'>
                    {
                        sliderChildren.map((item, index) => (
                            <div
                                key={index}
                                onClick={e => handleOptionClick(index)}
                                className={`slider-item${selectedOption === index ? ' active' : ''}`}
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
                    <div className="slider-active-line" />
                </div>

                <div className='slider-content'>
                    {children}
                </div>
            </div>
        </Layout>
    )
}
export default ShopSetting


