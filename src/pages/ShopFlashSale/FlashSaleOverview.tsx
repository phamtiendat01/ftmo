// FlashSaleOverview.tsx
import React from 'react';
import { Card, Row, Col, Tooltip } from 'antd';
import { InfoCircleOutlined, RightOutlined } from '@ant-design/icons';

const metrics = [
  { label: 'Doanh Số', value: '₫ 0', note: 'so với 7 ngày trước', percent: '0.00%' },
  { label: 'Đơn hàng', value: '0', note: 'so với 7 ngày trước', percent: '0.00%' },
  { label: 'Người mua', value: '0', note: 'so với 7 ngày trước', percent: '0.00%' },
  { label: 'Tỷ lệ truy cập', value: '0.00 %', note: 'so với 7 ngày trước', percent: '-%' },
];

export default function FlashSaleOverview() {
  return (
    <Card style={{ marginBottom: 16 }}>
      <Row justify="space-between" align="middle">
        <Col>
          <div style={{ fontSize: 16, fontWeight: 600 }}>
            Tổng quan Flash Sale của Shop{' '}
            <span style={{ fontWeight: 400, fontSize: 13, color: '#999' }}>
              (Từ 28-05-2025 đến 04-06-2025GMT+7)
            </span>
          </div>
        </Col>
        <Col>
          <a href="#" style={{ fontSize: 13 }}>
            Xem thêm <RightOutlined style={{ fontSize: 12 }} />
          </a>
        </Col>
      </Row>

      <Row gutter={16} style={{ marginTop: 24 }}>
        {metrics.map((item, index) => (
          <Col key={index} span={6}>
            <div style={{ fontSize: 13, marginBottom: 4 }}>
              {item.label}{' '}
              <Tooltip title={`Thông tin về ${item.label}`}>
                <InfoCircleOutlined />
              </Tooltip>
            </div>
            <div style={{ fontSize: 24 }}>
              <span style={{ fontSize: 14 }}>{item.value.includes('₫') && '₫ '}</span>
              {item.value.replace('₫ ', '')}
            </div>
            <div style={{ fontSize: 12, color: '#999' }}>
              {item.note} <span>{item.percent}</span>
            </div>
          </Col>
        ))}
      </Row>
    </Card>
  );
}
