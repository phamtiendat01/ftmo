import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const useAccountNumber = (): string | null => {
  const [accountNumber, setAccountNumber] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const extractAccountNumber = (pathname: string): string | null => {
      const patterns = [
        /^\/ctrader\/account-live-metrix\/(\d+)$/,
        /^\/behavioral-performance\/(\d+)$/,
        /^\/ctrader\/account-metrix\/(\d+)$/,
        /^\/mt5\/account-live-metrix\/(\d+)$/,
        /^\/mt5\/account-metrix\/(\d+)$/,
        /^\/mt4\/account-metrix\/(\d+)$/,
        /^\/mt4\/account-live-metrix\/(\d+)$/
      ];

      for (const pattern of patterns) {
        const match = pathname.match(pattern);
        if (match && match[1]) {
          return match[1];
        }
      }

      return null;
    };

    const accountNum = extractAccountNumber(location.pathname);
    setAccountNumber(accountNum);
  }, [location.pathname]);

  return accountNumber;
};
