import React from 'react';
import { Tooltip, Typography } from 'antd';
import { InfoCircleOutlined, ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import FunnelOverview from './FunnelOverview';

const { Text } = Typography;

function StatCard({
  title,
  value,
  prefix,
  suffix,
  change,
  areaClass,
}: {
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  change: number | null;
  areaClass: string;
}) {
  const isPos = change !== null && change > 0;
  const Icon = change === null ? null : isPos ? ArrowUpOutlined : change < 0 ? ArrowDownOutlined : null;
  const changeText = change === null ? '-' : `${Math.abs(change).toFixed(2)}%`;
  const changeColor = change === 0 ? '#333' : isPos ? 'green' : 'red';

  return (
    <div className={`card ${areaClass}`}>
      <div className="ctr-w">
        <div className="label">
          <Text type="secondary" style={{ color: '#333' }}>{title}</Text>
          <Tooltip title="Tooltip thông tin">
            <InfoCircleOutlined style={{ fontSize: 14, color: '#ccc' }} />
          </Tooltip>
        </div>

        <div className="value">
          {prefix && <span className="prefix">{prefix}</span>}
          <span className="main">{value}</span>
          {suffix && <span className="suffix">{suffix}</span>}
        </div>

        <div className="meta">
          <Text type="secondary">so với 7 ngày trước</Text>
          <Text style={{ color: changeColor }}>
            {Icon && <Icon />} {changeText}
          </Text>
        </div>
      </div>
    </div>
  );
}

export default function SalesOverview() {
  const stats = [
    { title: 'Số lượt truy cập', value: 2, change: null, prefix: '', suffix: '', grid: 'stat-a' },
    { title: 'Người mua', value: 0, change: 0, prefix: '', suffix: '', grid: 'stat-b' },
    { title: 'Doanh số', value: 0, change: 0, prefix: '₫ ', suffix: '', grid: 'stat-c' },
    { title: 'Người mua', value: 0, change: 0, prefix: '', suffix: '', grid: 'stat-d' },
    { title: 'Doanh số', value: 0, change: 0, prefix: '₫ ', suffix: '', grid: 'stat-e' },
    { title: 'Doanh số trên mỗi Người mua', value: 0, change: 0, prefix: '₫ ', suffix: '', grid: 'stat-f' },
  ];

  return (
    <div className="wrap-performance mt-4">
      <div className="title-20-500-16">Tổng Quan về Doanh Số</div>
      <div className="dg-1fr-500">
        <div className="t-grid">
          {stats.map((item) => (
            <StatCard
              key={item.title}
              title={item.title}
              value={item.value}
              prefix={item.prefix}
              suffix={item.suffix}
              change={item.change}
              areaClass={item.grid}
            />
          ))}
        </div>
        <div className="right-content funnel-overview">
          <FunnelOverview />
        </div>
      </div>
    </div>
  );
}
