import React from 'react';
import { Tooltip } from 'antd';

type Props = { title?: string; children: React.ReactNode };

export default function LegacyCard({ title, children }: Props) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <h4 className="text-base font-semibold text-gray-900 mb-3 flex items-center">
        {title ?  <span>{title}</span> : null }
        {title === 'Pre‑Trade Plan' && (
          <Tooltip
            className="ml-2 w-4 h-4 text-gray-600"
            title="Plan your day before the first trade: set mood, expected trades, trading windows, minimum R/R target, and notes to maintain discipline."
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_17_307)">
                <path d="M13.2271 10.4172H10.7731V16.6748H13.2271V10.4172Z" fill="currentColor"></path>
                <path d="M12.0001 8.55216C12.3191 8.55216 12.6381 8.41719 12.8712 8.19633C13.1044 7.9632 13.2271 7.65645 13.2271 7.32516C13.2271 7.00614 13.0921 6.68713 12.8712 6.454C12.4172 6.00001 11.5952 6.00001 11.1412 6.454C10.908 6.68713 10.7731 7.00614 10.7731 7.32516C10.7731 7.64418 10.908 7.9632 11.1289 8.19633C11.362 8.41719 11.681 8.55216 12.0001 8.55216Z" fill="currentColor"></path>
                <path d="M12 0C5.3865 0 0 5.3865 0 12C0 18.6135 5.3865 24 12 24C18.6135 24 24 18.6135 24 12C24 5.3865 18.6258 0 12 0ZM12 21.546C6.7362 21.546 2.45399 17.2638 2.45399 12C2.45399 6.7362 6.7362 2.45399 12 2.45399C17.2638 2.45399 21.546 6.7362 21.546 12C21.546 17.2638 17.2638 21.546 12 21.546Z" fill="currentColor"></path>
              </g>
              <defs>
                <clipPath id="clip0_17_307"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
              </defs>
            </svg>
          </Tooltip>
        )}
        {title === 'Pre‑Entry Journal' && (
          <Tooltip
            className="ml-2 w-4 h-4 text-gray-600"
            title="Write a pre-entry journal for each trade before placing it: capture mood, setup rationale, entry, stop loss, position size, and expected R/R to maintain discipline."
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_17_308)">
                <path d="M13.2271 10.4172H10.7731V16.6748H13.2271V10.4172Z" fill="currentColor"></path>
                <path d="M12.0001 8.55216C12.3191 8.55216 12.6381 8.41719 12.8712 8.19633C13.1044 7.9632 13.2271 7.65645 13.2271 7.32516C13.2271 7.00614 13.0921 6.68713 12.8712 6.454C12.4172 6.00001 11.5952 6.00001 11.1412 6.454C10.908 6.68713 10.7731 7.00614 10.7731 7.32516C10.7731 7.64418 10.908 7.9632 11.1289 8.19633C11.362 8.41719 11.681 8.55216 12.0001 8.55216Z" fill="currentColor"></path>
                <path d="M12 0C5.3865 0 0 5.3865 0 12C0 18.6135 5.3865 24 12 24C18.6135 24 24 18.6135 24 12C24 5.3865 18.6258 0 12 0ZM12 21.546C6.7362 21.546 2.45399 17.2638 2.45399 12C2.45399 6.7362 6.7362 2.45399 12 2.45399C17.2638 2.45399 21.546 6.7362 21.546 12C21.546 17.2638 17.2638 21.546 12 21.546Z" fill="currentColor"></path>
              </g>
              <defs>
                <clipPath id="clip0_17_308"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
              </defs>
            </svg>
          </Tooltip>
        )}
      </h4>
      {children}
    </section>
  );
}


