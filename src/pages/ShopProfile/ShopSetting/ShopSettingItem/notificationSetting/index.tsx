import React, { useState } from 'react';
import './index.scss';
const settingsData = [
    {
        title: 'Cập nhật',
        items: [
            { label: 'Đơn hàng', description: 'Cập nhật về tình trạng vận chuyển của tất cả các đơn hàng' },
            { label: 'Sản phẩm', description: 'Cập nhật về trạng thái của sản phẩm' },
            { label: 'Chính sách', description: 'Stay informed about changes to our guidelines, rules and initiatives' },
        ],
    },
    {
        title: 'Khuyến mãi và hoạt động tương tác',
        items: [
            { label: 'Cập nhật về các ưu đãi và khuyến mãi sắp tới', description: 'Cập nhật về các ưu đãi và khuyến mãi sắp tới' },
            { label: 'Khảo sát', description: 'Đồng ý nhận khảo sát để cho chúng tôi được lắng nghe bạn' },
        ],
    },
];

const EmailNotificationSettings = () => {
    const [settings, setSettings] = useState(() =>
        settingsData.map(section => section.items.map(() => true))
    );

    const toggleSwitch = (sectionIndex: number, itemIndex: number) => {
        const updated = [...settings];
        updated[sectionIndex][itemIndex] = !updated[sectionIndex][itemIndex];
        setSettings(updated);
    };

    return (
        <div className="notification-container">
            <div className="notification-header">
                <h2>Thông Báo Email</h2>
                <button className="email-button">Bỏ Email</button>
            </div>
            <div className='notification-setting'>
                {settingsData.map((section, sectionIndex) => (
                    <div key={section.title} className="section">
                        <h3>{section.title}</h3>
                        {section.items.map((item, itemIndex) => (
                            <div key={item.label} className="item-row">
                                <div className="item-text">
                                    <h3>{item.label}</h3>
                                    <p>{item.description}</p>
                                </div>
                                <label className="switch">
                                    <input
                                        type="checkbox"
                                        checked={settings[sectionIndex][itemIndex]}
                                        onChange={() => toggleSwitch(sectionIndex, itemIndex)}
                                    />
                                    <span className="slider round"></span>
                                </label>
                            </div>
                        ))}
                    </div>
                ))}
            </div>

        </div>
    );
};

export default EmailNotificationSettings;
