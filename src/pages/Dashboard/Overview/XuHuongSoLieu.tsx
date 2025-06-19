import React, { useState } from 'react';
import { Checkbox, Row, Col, Typography, Tooltip } from 'antd';
import { Line } from 'react-chartjs-2';
import { InfoCircleOutlined } from '@ant-design/icons';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip as ChartTooltip,
  Legend,
  Filler,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  ChartTooltip,
  Legend,
  Filler
);

const { Title: AntTitle } = Typography;

const chartLabels = [
  '12', '14', '16', '18', '20', '22', '24', '26', '28', '30', '1 Tháng 6', '3', '5', '7', '10'
];

const chartDataSets = {
  views: {
    label: 'Số lượt truy cập',
    data: [120, 140, 135, 150, 145, 160, 155, 138, 132, 148, 152, 136, 141, 147, 153],
    borderColor: '#1890ff',
    backgroundColor: 'rgba(24, 144, 255, 0.1)',
    tension: 0.3,
    pointRadius: 3,
  },
  buyers: {
    label: 'Người mua',
    data: [30, 40, 35, 50, 45, 60, 55, 38, 32, 48, 52, 36, 41, 47, 53],
    borderColor: '#52c41a',
    backgroundColor: '#52c41a',
    tension: 0.3,
    pointRadius: 3,
  },
  orders: {
    label: 'Đơn hàng',
    data: [25, 38, 32, 45, 41, 55, 50, 35, 30, 44, 48, 33, 39, 43, 49],
    borderColor: '#cf1322',
    backgroundColor: '#cf1322',
    tension: 0.3,
    pointRadius: 3,
  },
  products: {
    label: 'Sản phẩm',
    data: [40, 55, 50, 65, 60, 75, 70, 52, 47, 62, 66, 51, 57, 63, 68],
    borderColor: '#faad14',
    backgroundColor: '#faad14',
    tension: 0.3,
    pointRadius: 3,
  },
  revenue: {
    label: 'Doanh số',
    data: [200, 250, 220, 300, 270, 350, 320, 210, 190, 280, 310, 230, 260, 295, 330],
    borderColor: '#722ed1',
    backgroundColor: '#722ed1',
    tension: 0.3,
    pointRadius: 3,
  },
  conv1: {
    label: 'Tỷ lệ truy cập thành đơn',
    data: [12, 14, 13, 15, 14, 16, 15, 13, 12, 14, 15, 13, 14, 15, 16],
    borderColor: '#13c2c2',
    backgroundColor: '#13c2c2',
    tension: 0.3,
    pointRadius: 3,
    yAxisID: 'y2',
  },
  buyers_confirm: {
    label: 'Người mua có đơn đã xác nhận',
    data: [28, 38, 33, 48, 43, 58, 53, 36, 31, 46, 50, 34, 39, 45, 51],
    borderColor: '#1976d2',
    backgroundColor: '#1976d2',
    tension: 0.3,
    pointRadius: 3,
  },
  orders_confirm: {
    label: 'Đơn hàng (xác nhận)',
    data: [22, 35, 30, 42, 38, 52, 48, 32, 28, 41, 45, 31, 36, 41, 46],
    borderColor: '#fa541c',
    backgroundColor: '#fa541c',
    tension: 0.3,
    pointRadius: 3,
  },
  products_confirm: {
    label: 'Sản phẩm (xác nhận)',
    data: [38, 52, 48, 62, 58, 72, 68, 50, 45, 60, 64, 49, 55, 61, 66],
    borderColor: '#b37feb',
    backgroundColor: '#b37feb',
    tension: 0.3,
    pointRadius: 3,
  },
  revenue_confirm: {
    label: 'Doanh số (xác nhận)',
    data: [180, 230, 200, 280, 250, 320, 290, 180, 170, 260, 290, 210, 240, 275, 310],
    borderColor: '#e53935',
    backgroundColor: '#e53935',
    tension: 0.3,
    pointRadius: 3,
  },
  revenue_per_buyer: {
    label: 'Doanh số/người mua',
    data: [6, 6.5, 6.2, 7, 6.8, 7.5, 7.2, 6.1, 6, 7, 7.1, 6.3, 6.7, 7.2, 7.4],
    borderColor: '#2f54eb',
    backgroundColor: '#2f54eb',
    tension: 0.3,
    pointRadius: 3,
    yAxisID: 'y2',
  },
  conv2: {
    label: 'Tỷ lệ chuyển đổi',
    data: [9, 10, 9.5, 11, 10.5, 12, 11.5, 10, 9.2, 11, 11.2, 10, 10.7, 11.1, 12],
    borderColor: '#d4380d',
    backgroundColor: '#d4380d',
    tension: 0.3,
    pointRadius: 3,
    yAxisID: 'y2',
  },
  conv3: {
    label: 'Tỷ lệ chuyển đổi (từ đơn đã đặt thành đơn đã xác nhận)',
    data: [80, 85, 83, 88, 86, 90, 89, 84, 82, 87, 89, 85, 87, 88, 90],
    borderColor: '#fa8c16',
    backgroundColor: '#fa8c16',
    tension: 0.3,
    pointRadius: 3,
    yAxisID: 'y2',
  },
};

const metricTooltips: Record<string, string> = {
  views: 'Tổng số lượt truy cập vào shop của bạn.',
  buyers: 'Số lượng người mua đã đặt đơn.',
  orders: 'Tổng số đơn hàng đã đặt.',
  products: 'Tổng số sản phẩm đã bán.',
  revenue: 'Tổng doanh số từ đơn đã đặt.',
  conv1: 'Tỷ lệ chuyển đổi từ lượt truy cập thành đơn hàng đã đặt.',
  buyers_confirm: 'Số lượng người mua có đơn đã xác nhận.',
  orders_confirm: 'Tổng số đơn hàng đã xác nhận.',
  products_confirm: 'Tổng số sản phẩm đã xác nhận.',
  revenue_confirm: 'Doanh số (Đơn đã xác nhận)',
  revenue_per_buyer: 'Doanh số trung bình trên mỗi người mua đã xác nhận.',
  conv2: 'Tỷ lệ chuyển đổi tổng từ truy cập thành đơn xác nhận.',
  conv3: 'Tỷ lệ đơn đã đặt chuyển thành đơn xác nhận.',
};

type ChartDataKey = keyof typeof chartDataSets;

const MAX_SELECT = 4;

const checkboxGroups = [
  {
    label: 'Lượt truy cập',
    options: [
      { label: 'Số lượt truy cập', key: 'views' },
    ],
  },
  {
    label: 'Đơn hàng đã đặt',
    options: [
      { label: 'Người mua', key: 'buyers' },
      { label: 'Đơn hàng', key: 'orders' },
      { label: 'Sản phẩm', key: 'products' },
      { label: 'Doanh số', key: 'revenue' },
      { label: 'Tỷ lệ truy cập thành đơn', key: 'conv1' },
    ],
  },
  {
    label: 'Đơn hàng xác nhận',
    options: [
      { label: 'Người mua có đơn đã xác nhận', key: 'buyers_confirm' },
      { label: 'Đơn hàng (xác nhận)', key: 'orders_confirm' },
      { label: 'Sản phẩm (xác nhận)', key: 'products_confirm' },
      { label: 'Doanh số (Đơn đã xác nhận)', key: 'revenue_confirm' },
      { label: 'Doanh số/người mua', key: 'revenue_per_buyer' },
      { label: 'Tỷ lệ chuyển đổi', key: 'conv2' },
      { label: 'Tỷ lệ chuyển đổi (từ đơn đã đặt thành đơn đã xác nhận)', key: 'conv3' },
    ],
  },
];

const XuHuongSoLieu = () => {
  const [selected, setSelected] = useState<ChartDataKey[]>(['buyers_confirm', 'revenue_confirm']);

  const handleChange = (checkedValues: ChartDataKey[]) => {
    if (checkedValues.length <= MAX_SELECT) setSelected(checkedValues);
  };

  const data = {
    labels: chartLabels,
    datasets: selected.map(key => chartDataSets[key]),
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    elements: {
      point: {
        radius: 6,
        hoverRadius: 8,
      },
    },
    plugins: {
      legend: {
        display: true,
        position: 'bottom' as const,
        labels: {
          usePointStyle: true,
          pointStyle: 'circle',
          boxWidth: 5,
          boxHeight: 5,
          padding: 20,
          font: { size: 14 },
        },
      },
      title: { display: false },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
        usePointStyle: true,
        boxPadding: 4,
        callbacks: {
          labelPointStyle: () => ({
            pointStyle: 'circle' as import('chart.js').PointStyle,
            rotation: 0,
          }),
        },
      }
    },
    scales: {
      y: {
        display: true,
        border: {
          display: false,
          dash: [5, 5],
        },
        grid: {
          borderDash: [5, 5],
          color: '#ccc',
        },
        ticks: { display: false },
      },
      y2: {
        display: false,
        grid: { display: false },
      },
      x: {
        grid: { display: false },
        ticks: { font: { size: 13 } },
      },
    },
    interaction: {
      mode: 'index' as const,
      axis: 'x' as const,
      intersect: false,
    },
  };

  return (
    <div style={{ background: '#fff', padding: 24, borderRadius: 8 }}>
      <div className="title-20-500-16">Xu hướng số liệu</div>
      <Checkbox.Group
        value={selected}
        onChange={handleChange}
        style={{ width: '100%' }}
      >
        <div className='t-checkbox-group-chart' style={{ border: '1px solid #eee', borderTop: 'none', borderBottom: 'none', borderRadius: 4, width: '100%' }}>
          {checkboxGroups.map((group) => (
            <div key={group.label} style={{ marginBottom: 8, display: 'flex', gap: 16, padding: '24px 16px 8px', borderTop: '1px solid #eee' }}>
              <div style={{ fontWeight: 400, marginBottom: 4, width: 140, textAlign: 'right', fontSize: 14, color: '#666' }}>{group.label}:</div>
              <Row gutter={[16, 8]} style={{ width: '100%' }}>
                {group.options.map(opt => (
                  <Col key={opt.key} style={{ flex: '0 0 auto', display: 'flex', justifyContent: 'flex-start', maxWidth: '20%', width: '100%' }}>
                    <Checkbox
                      className='t-checkbox-item-chart'
                      value={opt.key}
                      disabled={
                        selected.length >= MAX_SELECT && !selected.includes(opt.key as ChartDataKey)
                      }
                      style={{ minHeight: 28, alignItems: 'flex-start', display: 'inline-flex', position: 'relative' }}
                    >
                      <span style={{ whiteSpace: 'wrap', textAlign: 'left', fontSize: 14, display: 'inline-flex' }}>
                        {opt.label}
                        <Tooltip title={metricTooltips[opt.key]}>
                          <InfoCircleOutlined style={{ marginLeft: 4, color: '#888', height: 14, marginTop: 4 }} />
                        </Tooltip>
                      </span>
                    </Checkbox>
                  </Col>
                ))}
              </Row>
            </div>
          ))}
        </div>
      </Checkbox.Group>
      <div className='t-chart-text-choose'>
        Đã chọn: <span style={{ color: selected.length === MAX_SELECT ? 'red' : 'red' }}>{selected.length}</span> / {MAX_SELECT}
      </div>
      <div style={{ height: 320, width: '100%', padding: '16px', border: '1px solid #eee', borderRadius: 4 }}>
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default XuHuongSoLieu;