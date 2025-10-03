import React from 'react';
import { useAccountNumber } from '../hooks/useAccountNumber';

/**
 * Test component để verify việc lấy account_number từ URL
 * Chỉ dùng để test, có thể xóa sau khi verify xong
 */
const AccountNumberTest: React.FC = () => {
  const accountNumber = useAccountNumber();

  return (
    <div style={{ 
      position: 'fixed', 
      top: '10px', 
      right: '10px', 
      background: 'rgba(0,0,0,0.8)', 
      color: 'white', 
      padding: '10px', 
      borderRadius: '5px',
      zIndex: 9999,
      fontSize: '12px'
    }}>
      <div>Account Number: {accountNumber || 'null'}</div>
      <div>Current URL: {window.location.pathname}</div>
    </div>
  );
};

export default AccountNumberTest;
