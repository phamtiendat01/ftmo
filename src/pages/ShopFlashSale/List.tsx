import React from 'react';
import FlashSaleOverview from './FlashSaleOverview';
import FlashSaleProgramList from './FlashSaleProgramList';
import Layout from 'Layout';
import './styles.scss';

export default function FlashSaleDashboard() {
  return (
    <Layout>
        <div className="mt-16px"></div>
        <FlashSaleOverview />
        <FlashSaleProgramList />
    </Layout>
  );
}