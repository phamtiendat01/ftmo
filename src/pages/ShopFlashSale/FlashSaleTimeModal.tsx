import React, { useState } from "react";
import { Modal, Calendar, Radio, Row, Col, ConfigProvider } from "antd";
import { CalendarOutlined } from "@ant-design/icons";
import type { Dayjs } from "dayjs";
import dayjs from "dayjs";
import vi_VN from 'antd/locale/vi_VN';
import 'dayjs/locale/vi';
import './styles.scss';

dayjs.locale('vi');

interface FlashSaleTimeResult {
    start: string;
    end: string;
    date: string;
}

interface Props {
    open: boolean;
    onClose: () => void;
    onConfirm: (value: FlashSaleTimeResult) => void;
}

const timeSlots = [
    "00:00:00 ~ 02:00:00",
    "02:00:00 ~ 09:00:00",
    "09:00:00 ~ 12:00:00",
    "12:00:00 ~ 15:00:00",
    "15:00:00 ~ 17:00:00",
    "17:00:00 ~ 19:00:00",
    "19:00:00 ~ 21:00:00",
    "21:00:00 ~ 00:00:00",
];

const timeSlotCountMap: { [key: string]: number } = {
    "2025-06-24": 8,
    "2025-06-11": 8,
    "2025-06-10": 3,
    "2025-06-09": 8,
    "2025-06-08": 4,
    "2025-06-07": 8,
    "2025-06-06": 8,
    "2025-06-05": 8,
    "2025-06-04": 8,
    "2025-06-03": 4,
    "2025-06-02": 8,
    // Thêm các ngày khác nếu có
};

export default function FlashSaleTimePicker({ open, onClose, onConfirm }: Props) {
    const [selectedDate, setSelectedDate] = useState<Dayjs>(dayjs());
    const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");

    const dateCellRender = (value: Dayjs) => {
        const dateStr = value.format("YYYY-MM-DD");
        const count = timeSlotCountMap[dateStr];
        return count ? (
            <div className="text-customer" style={{ fontSize: 8, marginTop: -5 }}>
                {count} khung giờ
            </div>
        ) : null;
    };

    const handleOk = () => {
        if (selectedDate && selectedTimeSlot) {
            const [start, end] = selectedTimeSlot.split("~").map(s => s.trim());
            const result = {
                start,
                end,
                date: selectedDate.format("DD/MM/YYYY")
            };
            onConfirm(result);
            onClose();
        }
    };

    return (
        <Modal
            title="Chọn khung giờ Flash Sale Của Shop"
            open={open}
            onCancel={onClose}
            onOk={handleOk}
            okText="Xác nhận"
            cancelText="Hủy"
            width={800}
            className="t-modal-flash-sale-time"
        >
            {/* 2 tiêu đề phía trên */}
            <Row style={{ fontWeight: 600, fontSize: 16, marginBottom: 12 }}>
                <Col span={12}>Ngày</Col>
                <Col span={12}>Khung giờ</Col>
            </Row>
            <Row>
                <Col span={12} style={{ paddingRight: 8 }}>
                    <ConfigProvider locale={vi_VN}>
                        <Calendar
                            className="t-custom-calendar"
                            fullscreen={false}
                            onSelect={(date) => setSelectedDate(date)}
                            dateCellRender={dateCellRender}
                        />
                    </ConfigProvider>
                </Col>
                <Col span={12}>
                    <Row style={{ fontSize: 16, padding: '8px 16px', backgroundColor: "#f6f6f6", border: '1px solid #e8e8e8' }}>
                        <Col span={12} style={{ paddingLeft: 24 }}>Khung giờ</Col>
                        <Col span={12} style={{ paddingLeft: 10 }}>Sản Phẩm</Col>
                    </Row>
                    {selectedDate && timeSlotCountMap[selectedDate.format("YYYY-MM-DD")] ? (
                        <Radio.Group
                            onChange={(e) => setSelectedTimeSlot(e.target.value)}
                            value={selectedTimeSlot}
                            style={{ display: "flex", flexDirection: "column", border: '1px solid #e8e8e8' }}
                        >
                            {timeSlots.map((slot, index) => (
                                <Radio value={slot} key={index} style={{ width: "100%" }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
                                        <span style={{ flex: 1 }}>{slot}</span>
                                        <span style={{ flex: 1, color: "#999" }}>Số sản phẩm tham gia 10</span>
                                    </div>
                                </Radio>
                            ))}
                        </Radio.Group>
                    ) : selectedDate ? (
                        <div style={{ marginTop: 8, color: "#888" }}>
                            Không có khung giờ nào khả dụng trong ngày đã chọn
                        </div>
                    ) : (
                        <div style={{ marginTop: 8, color: "#aaa" }}>
                            Vui lòng chọn ngày để xem khung giờ
                        </div>
                    )}
                </Col>
            </Row>

            {selectedDate && selectedTimeSlot && (
                <div style={{ marginTop: 16, fontWeight: "bold", color: "#555" }}>
                    <CalendarOutlined style={{ color: "#333", fontSize: 18, marginRight: 8 }} />
                    {selectedTimeSlot.split("~")[0].trim()} {selectedDate.format("DD/MM/YYYY")} ~{" "}
                    {selectedTimeSlot.split("~")[1].trim()}
                </div>
            )}
        </Modal>
    );
}
