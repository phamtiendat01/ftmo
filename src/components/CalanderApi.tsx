import React, { useEffect, useState } from "react";

const EconomicCalendar = () => {
  const [economicCalendar, setEconomicCalendar] = useState<any[]>([]);
  const formatDateTime = (isoString: any) => {
    if (!isoString) return "";
    const d = new Date(isoString);
    const date = d.toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit" });
    const time = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false });
    return `${time} ${date}`;
  }
  const getCountdown = (isoString: any) => {
    if (!isoString) return "";
    const now = new Date();
    const target = new Date(isoString);
    const diff = (target.getTime() - now.getTime()) / 1000;
    if (diff <= 0) return "Expired";
    const h = String(Math.floor(diff / 3600)).padStart(2, "0");
    const m = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
    const s = String(Math.floor(diff % 60)).padStart(2, "0");
    return `${h}:${m}:${s}`;
  }
  useEffect(() => {
    const fetchEconomicCalendar = async () => {
      try {
        const res = await fetch(
          'https://api.tradingeconomics.com/calendar?c=614fa1763abb4b5:kxqawt6zv785z0v&start=0&end=100'
        );
        const data = await res.json();
        if (Array.isArray(data)) {
          const formattedData = data.map((item: any) => ({
            ...item,
            Date: formatDateTime(item.Date),
            Countdown: getCountdown(item.Date),
            CountryFlag: item.Country ? `https://www.tradingeconomics.com/images/countries/${item.Country.toLowerCase()}.png` : ''
          }));
          setEconomicCalendar(formattedData);
        } else {
          console.error('Unexpected data format:', data);
        }
      } catch (error) {
        // Xử lý lỗi nếu cần
        // console.error(error);
      }
    };
    fetchEconomicCalendar();
  }, []);

  return (
    <div>
      <div id="economicalCalendarEventsList" data-sentry-component="DayCardLite" data-sentry-source-file="DayCardLite.tsx">
        <div id="2025-06-24" className="relative flex flex-col border border-solid !border-border-secondary bg-background-secondary rounded-1 border border-gray-200 md:rounded _dayCardLite_1hlel_3">
          <div className="z-[1] flex max-h-[544px] flex-col overflow-y-auto _dayCardLiteScroll_1hlel_56">
            <table className="_table_11ccc_13 _eventsTableLite_1hlel_23">
              <thead>
                <tr>
                  <th colSpan={1} style={{ width: 219, minWidth: 219, maxWidth: 219 }}>
                    <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx"><div className="flex flex-col justify-end h-[88px] pb-[12px]">Description:</div></div>
                  </th>
                  <th colSpan={1} style={{ width: 108, minWidth: 100, maxWidth: 108 }}>
                    <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx"><div className="flex flex-col justify-end h-[88px] pb-[12px]">Instrument:</div></div>
                  </th>
                  <th colSpan={1} style={{ width: 108, minWidth: 108, maxWidth: 108 }}>
                    <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx"><div className="flex flex-col justify-end h-[88px] pb-[12px]">Date:</div></div>
                  </th>
                  <th colSpan={1} style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}>
                    <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">
                      <div className="flex flex-col justify-end text-right h-[88px] pb-[12px]">Show at:</div>
                    </div>
                  </th>
                  <th colSpan={1} style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}>
                    <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">
                      <div className="flex flex-col justify-end text-right h-[88px] pb-[12px]">Forecast:</div>
                    </div>
                  </th>
                  <th colSpan={1} style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}>
                    <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">
                      <div className="flex flex-col justify-end text-right h-[88px] pb-[12px]">Before:</div>
                    </div>
                  </th>
                  <th colSpan={1} style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}>
                    <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">
                      <div className="flex flex-col justify-end text-right h-[88px] pb-[12px]">Work:</div>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {economicCalendar.map((event, idx) => (
                  <tr key={idx} className="hover:bg-background-hover">
                    <td style={{ width: 219, minWidth: 219, maxWidth: 219 }}>
                      <div className="flex items-center gap-2">
                        {/* <div>
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect y="12" width="4.66667" height="4" rx="1" fill="#0EB8CF"></rect>
                            <rect x="5.66406" y="6" width="4.66667" height="10" rx="1" fill="#EAEAEA"></rect>
                            <rect x="11.3359" width="4.66667" height="16" rx="1" fill="#EAEAEA"></rect>
                          </svg>
                        </div> */}
                        <div className="flex flex-col">
                          <div className="max-w-[240px] text-body-small text-content-secondary">{event.Event}</div>
                          <div className="flex gap-3"></div>
                        </div>
                      </div>
                    </td>
                    <td style={{ width: 108, minWidth: 100, maxWidth: 108 }}>
                      <div className="flex items-center gap-[10px]">
                        {/* {event.CountryFlag && (
                          <div className="_tabActionDefaultFlag_1581y_16 relative flex">
                            <img alt={`${event.Country} flag`} loading="lazy" src={event.CountryFlag} />
                          </div>
                        )} */}
                        <div className="text-labels-medium text-functional-success">{event.Country}</div>
                      </div>
                    </td>
                    <td style={{ width: 108, minWidth: 108, maxWidth: 108 }}>
                      <div className="w-[100px] text-content-active">
                        <div className="flex flex-col">
                          <div className="text-labels-small text-content-secondary">
                            <span className="font-bold">{event.Date?.split(' ')[0]}</span> {event.Date?.split(' ').slice(1).join(' ')}
                          </div>
                          <div>
                            <div className="text-labels-small text-content-tertiary">{event.Countdown === "Expired" ? "Expired" : event.Countdown}</div>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}>
                      <div className="text-right text-labels-medium text-content-primary">{event.Actual || '-'}</div>
                    </td>
                    <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}>
                      <div className="text-right text-labels-small text-content-primary">{event.Forecast || '-'}</div>
                    </td>
                    <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}>
                      <div className="text-right text-labels-small text-content-primary">{event.Previous || '-'}</div>
                    </td>
                    <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}>
                      <div className="flex h-full items-center justify-end">
                        <div role="button" className="h-6 w-6 cursor-pointer border-none p-0 text-content-tertiary hover:bg-transparent">
                          <svg width="16" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#clip0_6_2797)">
                              <path d="M8.31433 12.3436H5.79464V19.3374H8.31433V12.3436Z" fill="currentColor"></path>
                              <path d="M13.2527 14.7975H10.733V19.3374H13.2527V14.7975Z" fill="currentColor"></path>
                              <path d="M18.205 17.2515H15.6853V19.3374H18.205V17.2515Z" fill="currentColor"></path>
                              <path
                                d="M20.2205 2.31902H19.2252V1.22699C19.2252 0.552147 18.6583 0 17.9654 0C17.2724 0 16.7055 0.552147 16.7055 1.22699V2.31902H7.2189V1.22699C7.2189 0.552147 6.65197 0 5.95905 0C5.26614 0 4.69921 0.552147 4.69921 1.22699V2.31902H3.77953C1.70079 2.31902 0 3.97546 0 6V20.319C0 22.3436 1.70079 24 3.77953 24H20.2205C22.2992 24 24 22.3436 24 20.319V6C24 3.97546 22.2992 2.31902 20.2205 2.31902ZM3.77953 4.77301H20.2205C20.9134 4.77301 21.4803 5.32515 21.4803 6V7.98773H2.51969V6C2.51969 5.32515 3.08661 4.77301 3.77953 4.77301ZM20.2205 21.546H3.77953C3.08661 21.546 2.51969 20.9939 2.51969 20.319V9.84049H21.4803V20.3313C21.4803 21.0061 20.9134 21.546 20.2205 21.546Z"
                                fill="currentColor"
                              ></path>
                            </g>
                            <defs>
                              <clipPath id="clip0_6_2797"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                            </defs>
                          </svg>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
                {/* <tr className="hover:bg-background-hover opacity-50">
                  <td style={{ width: 219, minWidth: 219, maxWidth: 219 }}>
                    <div className="flex items-center gap-2" data-sentry-component="EventDetailsCell" data-sentry-source-file="EventDetailsCell.tsx">
                      <div data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect y="12" width="4.66667" height="4" rx="1" fill="#0EB8CF"></rect>
                          <rect x="5.66406" y="6" width="4.66667" height="10" rx="1" fill="#EAEAEA"></rect>
                          <rect x="11.3359" width="4.66667" height="16" rx="1" fill="#EAEAEA"></rect>
                        </svg>
                      </div>
                      <div className="flex flex-col">
                        <div className="max-w-[240px] text-body-small text-content-secondary">MPC Member Greene Speaks</div>
                        <div className="flex gap-3"><div className="flex items-center gap-2"></div></div>
                      </div>
                    </div>
                  </td>
                  <td style={{ width: 108, minWidth: 100, maxWidth: 108 }}>
                    <div className="flex items-center gap-[10px]">
                      <div className="_tabActionDefaultFlag_1581y_16 relative flex"><img alt="GBP flag" loading="lazy" src="https://cdn.ftmo.com/static/react/prod/script/static/3af9/Dc1OSEFs/GBP.svg" /></div>
                      <div className="text-labels-medium text-functional-success">GBP</div>
                    </div>
                  </td>
                  <td style={{ width: 108, minWidth: 108, maxWidth: 108 }}>
                    <div className="w-[100px] text-content-active">
                      <div className="flex flex-col" data-sentry-component="DateCell" data-sentry-source-file="DateCell.tsx">
                        <div className="text-labels-small text-content-secondary"><span className="font-bold">16:30</span> 24 thg 6</div>
                        <div><div className="text-labels-small text-content-tertiary">Đã hết hạn</div></div>
                      </div>
                    </div>
                  </td>
                  <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}><div className="text-right text-labels-medium text-content-primary">-</div></td>
                  <td style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}><div className="text-right text-labels-small text-content-primary">-</div></td>
                  <td style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}><div className="text-right text-labels-small text-content-primary">-</div></td>
                  <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}>
                    <div className="flex h-full items-center justify-end">
                      <div role="button" className="h-6 w-6 cursor-pointer border-none p-0 text-content-tertiary hover:bg-transparent" data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                        <svg width="16" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <g clipPath="url(#clip0_6_2797)">
                            <path d="M8.31433 12.3436H5.79464V19.3374H8.31433V12.3436Z" fill="currentColor"></path>
                            <path d="M13.2527 14.7975H10.733V19.3374H13.2527V14.7975Z" fill="currentColor"></path>
                            <path d="M18.205 17.2515H15.6853V19.3374H18.205V17.2515Z" fill="currentColor"></path>
                            <path
                              d="M20.2205 2.31902H19.2252V1.22699C19.2252 0.552147 18.6583 0 17.9654 0C17.2724 0 16.7055 0.552147 16.7055 1.22699V2.31902H7.2189V1.22699C7.2189 0.552147 6.65197 0 5.95905 0C5.26614 0 4.69921 0.552147 4.69921 1.22699V2.31902H3.77953C1.70079 2.31902 0 3.97546 0 6V20.319C0 22.3436 1.70079 24 3.77953 24H20.2205C22.2992 24 24 22.3436 24 20.319V6C24 3.97546 22.2992 2.31902 20.2205 2.31902ZM3.77953 4.77301H20.2205C20.9134 4.77301 21.4803 5.32515 21.4803 6V7.98773H2.51969V6C2.51969 5.32515 3.08661 4.77301 3.77953 4.77301ZM20.2205 21.546H3.77953C3.08661 21.546 2.51969 20.9939 2.51969 20.319V9.84049H21.4803V20.3313C21.4803 21.0061 20.9134 21.546 20.2205 21.546Z"
                              fill="currentColor"
                            ></path>
                          </g>
                          <defs>
                            <clipPath id="clip0_6_2797"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                          </defs>
                        </svg>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr className="_restrictedRow_ctp7s_3 bg-symbol-badge-danger-opacity opacity-50">
                  <td style={{ width: 219, minWidth: 219, maxWidth: 219 }}>
                    <div className="flex items-center gap-2" data-sentry-component="EventDetailsCell" data-sentry-source-file="EventDetailsCell.tsx">
                      <div data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect y="12" width="4.66667" height="4" rx="1" fill="#FF3648"></rect>
                          <rect x="5.66406" y="6" width="4.66667" height="10" rx="1" fill="#FF3648"></rect>
                          <rect x="11.3359" width="4.66667" height="16" rx="1" fill="#FF3648"></rect>
                        </svg>
                      </div>
                      <div className="flex flex-col">
                        <div className="max-w-[240px] text-body-small text-content-secondary">CPI m/m</div>
                        <div className="flex gap-3">
                          <div className="flex shrink-0 cursor-help items-center gap-1 text-functional-danger" data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                              <g clipPath="url(#clip0_6_2812)">
                                <path
                                  d="M23.3149 15.9188L14.9799 2.65149C14.326 1.6207 13.2176 1 11.9984 1C10.7792 1 9.65969 1.6207 9.01683 2.65149L0.681837 15.9188C-0.182699 17.3043 -0.227035 18.9779 0.559915 20.4077C1.34686 21.8375 2.79883 22.691 4.42815 22.691H19.5908C21.2201 22.691 22.6721 21.8375 23.459 20.4077C24.2238 18.9779 24.1795 17.3043 23.3149 15.9188ZM21.4972 19.3326C21.1093 20.042 20.3888 20.4631 19.5686 20.4631H4.40597C3.59686 20.4631 2.87642 20.042 2.47741 19.3326C2.08947 18.6232 2.11164 17.7919 2.54391 17.0937L10.8789 3.82637C11.1228 3.43844 11.5329 3.21676 11.9873 3.21676C12.4528 3.21676 12.8518 3.43844 13.0957 3.82637L21.4307 17.0937C21.863 17.7919 21.8851 18.6232 21.4972 19.3326Z"
                                  fill="currentColor"
                                ></path>
                                <path d="M13.094 8.89164H10.8773V14.5444H13.094V8.89164Z" fill="currentColor"></path>
                                <path
                                  d="M11.2114 16.5506C11.0008 16.7612 10.89 17.0383 10.89 17.3375C10.89 17.6368 11.0119 17.9139 11.2114 18.1245C11.422 18.3351 11.6991 18.4459 11.9984 18.4459C12.2865 18.4459 12.5747 18.324 12.7853 18.1245C12.9959 17.9139 13.1067 17.6368 13.1067 17.3375C13.1067 17.0493 12.9848 16.7612 12.7853 16.5506C12.3641 16.1405 11.6215 16.1405 11.2114 16.5506Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_6_2812"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                            <div className="text-xs font-semibold underline underline-offset-auto">Sự kiện bị hạn chế</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <a href="https://www.youtube.com/watch?v=9pF1BGhcQAk" className="leading-xs text-functional-danger" target="_blank" rel="noreferrer">
                              <svg width="16" height="12" viewBox="0 0 66 49" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path
                                  d="M64.2491 10.3701C63.4007 3.02807 59.0173 2.17545 55.2467 1.51229C51.4761 0.849142 33 0.612305 33 0.612305C33 0.612305 14.5711 0.801774 10.7534 1.51229C6.9356 2.17545 2.5994 3.02807 1.75101 10.3701C1.09116 16.1964 0.76123 20.5068 0.76123 24.3437C0.76123 28.1805 1.09116 32.4909 1.75101 38.3172C2.5994 45.6592 6.98273 46.5119 10.7534 47.175C14.524 47.8382 33 48.075 33 48.075C33 48.075 51.4289 47.8855 55.2467 47.175C59.0173 46.5119 63.4007 45.6592 64.2491 38.3172C64.9089 32.4909 65.2388 28.1805 65.2388 24.3437C65.2388 20.5068 64.9089 16.1964 64.2491 10.3701ZM25.2703 35.0962V13.5911L42.7094 24.3437L25.2703 35.0962Z"
                                  fill="currentColor"
                                ></path>
                              </svg>
                            </a>
                            <a href="#" className="leading-xs text-content-tertiary" target="_blank" rel="noreferrer">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clipPath="url(#clip0_6_2784)">
                                  <path
                                    d="M22.9021 1H5.70906C5.41262 1 5.13815 1.11997 4.92955 1.31629C4.72095 1.52352 4.61116 1.79618 4.61116 2.09066V10.6524C1.98719 11.1541 0 13.4554 0 16.2147V18.9632C0 20.8282 1.52607 22.3442 3.40348 22.3442C5.28088 22.3442 6.80695 20.8282 6.80695 18.9741V3.18132H21.8042V18.9523C21.8042 19.6176 21.2553 20.1629 20.5855 20.1629H10.1775C9.57365 20.1629 9.0796 20.6537 9.0796 21.2536C9.0796 21.8534 9.57365 22.3442 10.1775 22.3442H20.5855C22.4629 22.3442 24 20.8282 24 18.9523V2.09066C24 1.4908 23.5059 1 22.9021 1ZM4.61116 18.9523C4.61116 19.6176 4.07319 20.152 3.40348 20.152C2.73376 20.152 2.19579 19.6176 2.19579 18.9523V16.2038C2.19579 14.6551 3.20585 13.3463 4.61116 12.8882V18.9523Z"
                                    fill="currentColor"
                                  ></path>
                                  <path
                                    d="M10.1774 16.0402H18.4336C18.8837 16.0402 19.257 15.6694 19.257 15.2222C19.257 14.7751 18.8837 14.4042 18.4336 14.4042H10.1774C9.72726 14.4042 9.35397 14.7751 9.35397 15.2222C9.35397 15.6803 9.71628 16.0402 10.1774 16.0402Z"
                                    fill="currentColor"
                                  ></path>
                                  <path
                                    d="M9.35397 11.514C9.35397 11.9611 9.72726 12.332 10.1774 12.332H18.4336C18.8837 12.332 19.257 11.9611 19.257 11.514C19.257 11.0668 18.8837 10.696 18.4336 10.696H10.1774C9.71628 10.696 9.35397 11.0559 9.35397 11.514Z"
                                    fill="currentColor"
                                  ></path>
                                  <path
                                    d="M18.4335 8.61282C18.8837 8.61282 19.2569 8.24199 19.2569 7.79482C19.2569 7.34765 18.8837 6.97682 18.4335 6.97682H13.7565C13.3063 6.97682 12.9331 7.34765 12.9331 7.79482C12.9331 8.24199 13.3063 8.61282 13.7565 8.61282H18.4335Z"
                                    fill="currentColor"
                                  ></path>
                                </g>
                                <defs>
                                  <clipPath id="clip0_6_2784"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                                </defs>
                              </svg>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ width: 108, minWidth: 100, maxWidth: 108 }}>
                    <div className="flex items-center gap-[10px]">
                      <div className="_tabActionDefaultFlag_1581y_16 relative flex"><img alt="CAD flag" loading="lazy" src="https://cdn.ftmo.com/static/react/prod/script/static/3af9/CWIUrhyI/CAD.svg" /></div>
                      <div className="text-labels-medium text-functional-success">CAD</div>
                    </div>
                  </td>
                  <td style={{ width: 108, minWidth: 108, maxWidth: 108 }}>
                    <div className="w-[100px] text-content-active">
                      <div className="flex flex-col" data-sentry-component="DateCell" data-sentry-source-file="DateCell.tsx">
                        <div className="text-labels-small text-content-secondary"><span className="font-bold">19:30</span> 24 thg 6</div>
                        <div><div className="text-labels-small text-content-tertiary">Đã hết hạn</div></div>
                      </div>
                    </div>
                  </td>
                  <td style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}><div className="text-right text-labels-medium text-functional-success">0.6 %</div></td>
                  <td style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}><div className="text-right text-labels-small text-content-primary">0.5 %</div></td>
                  <td style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}><div className="text-right text-labels-small text-content-primary">-0.1 %</div></td>
                  <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}>
                    <div className="flex h-full items-center justify-end">
                      <div role="button" className="h-6 w-6 cursor-pointer border-none p-0 text-content-tertiary hover:bg-transparent" data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                        <svg width="16" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <g clipPath="url(#clip0_6_2797)">
                            <path d="M8.31433 12.3436H5.79464V19.3374H8.31433V12.3436Z" fill="currentColor"></path>
                            <path d="M13.2527 14.7975H10.733V19.3374H13.2527V14.7975Z" fill="currentColor"></path>
                            <path d="M18.205 17.2515H15.6853V19.3374H18.205V17.2515Z" fill="currentColor"></path>
                            <path
                              d="M20.2205 2.31902H19.2252V1.22699C19.2252 0.552147 18.6583 0 17.9654 0C17.2724 0 16.7055 0.552147 16.7055 1.22699V2.31902H7.2189V1.22699C7.2189 0.552147 6.65197 0 5.95905 0C5.26614 0 4.69921 0.552147 4.69921 1.22699V2.31902H3.77953C1.70079 2.31902 0 3.97546 0 6V20.319C0 22.3436 1.70079 24 3.77953 24H20.2205C22.2992 24 24 22.3436 24 20.319V6C24 3.97546 22.2992 2.31902 20.2205 2.31902ZM3.77953 4.77301H20.2205C20.9134 4.77301 21.4803 5.32515 21.4803 6V7.98773H2.51969V6C2.51969 5.32515 3.08661 4.77301 3.77953 4.77301ZM20.2205 21.546H3.77953C3.08661 21.546 2.51969 20.9939 2.51969 20.319V9.84049H21.4803V20.3313C21.4803 21.0061 20.9134 21.546 20.2205 21.546Z"
                              fill="currentColor"
                            ></path>
                          </g>
                          <defs>
                            <clipPath id="clip0_6_2797"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                          </defs>
                        </svg>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-background-hover opacity-50">
                  <td style={{ width: 219, minWidth: 219, maxWidth: 219 }}>
                    <div className="flex items-center gap-2" data-sentry-component="EventDetailsCell" data-sentry-source-file="EventDetailsCell.tsx">
                      <div data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect y="12" width="4.66667" height="4" rx="1" fill="#FE9B07"></rect>
                          <rect x="5.66406" y="6" width="4.66667" height="10" rx="1" fill="#FE9B07"></rect>
                          <rect x="11.3359" width="4.66667" height="16" rx="1" fill="#EAEAEA"></rect>
                        </svg>
                      </div>
                      <div className="flex flex-col">
                        <div className="max-w-[240px] text-body-small text-content-secondary">Richmond Manufacturing Index</div>
                        <div className="flex gap-3"><div className="flex items-center gap-2"></div></div>
                      </div>
                    </div>
                  </td>
                  <td style={{ width: 108, minWidth: 100, maxWidth: 108 }}>
                    <div className="flex items-center gap-[10px]">
                      <div className="_tabActionDefaultFlag_1581y_16 relative flex"><img alt="USD flag" loading="lazy" src="https://cdn.ftmo.com/static/react/prod/script/static/3af9/Cvs5erLL/USD.svg" /></div>
                      <div className="text-labels-medium text-functional-success">USD</div>
                    </div>
                  </td>
                  <td style={{ width: 108, minWidth: 108, maxWidth: 108 }}>
                    <div className="w-[100px] text-content-active">
                      <div className="flex flex-col" data-sentry-component="DateCell" data-sentry-source-file="DateCell.tsx">
                        <div className="text-labels-small text-content-secondary"><span className="font-bold">20:59</span> 24 thg 6</div>
                        <div><div className="text-labels-small text-content-tertiary">Đã hết hạn</div></div>
                      </div>
                    </div>
                  </td>
                  <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}><div className="text-right text-labels-medium text-functional-success">-7</div></td>
                  <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}><div className="text-right text-labels-small text-content-primary">-10</div></td>
                  <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}><div className="text-right text-labels-small text-content-primary">-9</div></td>
                  <td style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}>
                    <div className="flex h-full items-center justify-end">
                      <div role="button" className="h-6 w-6 cursor-pointer border-none p-0 text-content-tertiary hover:bg-transparent" data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                        <svg width="16" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <g clipPath="url(#clip0_6_2797)">
                            <path d="M8.31433 12.3436H5.79464V19.3374H8.31433V12.3436Z" fill="currentColor"></path>
                            <path d="M13.2527 14.7975H10.733V19.3374H13.2527V14.7975Z" fill="currentColor"></path>
                            <path d="M18.205 17.2515H15.6853V19.3374H18.205V17.2515Z" fill="currentColor"></path>
                            <path
                              d="M20.2205 2.31902H19.2252V1.22699C19.2252 0.552147 18.6583 0 17.9654 0C17.2724 0 16.7055 0.552147 16.7055 1.22699V2.31902H7.2189V1.22699C7.2189 0.552147 6.65197 0 5.95905 0C5.26614 0 4.69921 0.552147 4.69921 1.22699V2.31902H3.77953C1.70079 2.31902 0 3.97546 0 6V20.319C0 22.3436 1.70079 24 3.77953 24H20.2205C22.2992 24 24 22.3436 24 20.319V6C24 3.97546 22.2992 2.31902 20.2205 2.31902ZM3.77953 4.77301H20.2205C20.9134 4.77301 21.4803 5.32515 21.4803 6V7.98773H2.51969V6C2.51969 5.32515 3.08661 4.77301 3.77953 4.77301ZM20.2205 21.546H3.77953C3.08661 21.546 2.51969 20.9939 2.51969 20.319V9.84049H21.4803V20.3313C21.4803 21.0061 20.9134 21.546 20.2205 21.546Z"
                              fill="currentColor"
                            ></path>
                          </g>
                          <defs>
                            <clipPath id="clip0_6_2797"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                          </defs>
                        </svg>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-background-hover">
                  <td style={{ width: 219, minWidth: 219, maxWidth: 219 }}>
                    <div className="flex items-center gap-2" data-sentry-component="EventDetailsCell" data-sentry-source-file="EventDetailsCell.tsx">
                      <div data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect y="12" width="4.66667" height="4" rx="1" fill="#0EB8CF"></rect>
                          <rect x="5.66406" y="6" width="4.66667" height="10" rx="1" fill="#EAEAEA"></rect>
                          <rect x="11.3359" width="4.66667" height="16" rx="1" fill="#EAEAEA"></rect>
                        </svg>
                      </div>
                      <div className="flex flex-col">
                        <div className="max-w-[240px] text-body-small text-content-secondary">FOMC Member Williams Speaks</div>
                        <div className="flex gap-3"><div className="flex items-center gap-2"></div></div>
                      </div>
                    </div>
                  </td>
                  <td style={{ width: '108px', minWidth: '100px', maxWidth: '108px' }}>
                    <div className="flex items-center gap-[10px]">
                      <div className="_tabActionDefaultFlag_1581y_16 relative flex"><img alt="USD flag" loading="lazy" src="https://cdn.ftmo.com/static/react/prod/script/static/3af9/Cvs5erLL/USD.svg" /></div>
                      <div className="text-labels-medium text-functional-success">USD</div>
                    </div>
                  </td>
                  <td style={{ width: '108px', minWidth: '108px', maxWidth: '108px' }}>
                    <div className="w-[100px] text-content-active">
                      <div className="flex flex-col" data-sentry-component="DateCell" data-sentry-source-file="DateCell.tsx">
                        <div className="text-labels-small text-content-secondary"><span className="font-bold">23:30</span> 24 thg 6</div>
                        <div><div className="text-labels-small text-content-tertiary">Đã hết hạn</div></div>
                      </div>
                    </div>
                  </td>
                  <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}><div className="text-right text-labels-medium text-content-primary">-</div></td>
                  <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}><div className="text-right text-labels-small text-content-primary">-</div></td>
                  <td style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}><div className="text-right text-labels-small text-content-primary">-</div></td>
                  <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}>
                    <div className="flex h-full items-center justify-end">
                      <div role="button" className="h-6 w-6 cursor-pointer border-none p-0 text-content-tertiary hover:bg-transparent" data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                        <svg width="16" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <g clipPath="url(#clip0_6_2797)">
                            <path d="M8.31433 12.3436H5.79464V19.3374H8.31433V12.3436Z" fill="currentColor"></path>
                            <path d="M13.2527 14.7975H10.733V19.3374H13.2527V14.7975Z" fill="currentColor"></path>
                            <path d="M18.205 17.2515H15.6853V19.3374H18.205V17.2515Z" fill="currentColor"></path>
                            <path
                              d="M20.2205 2.31902H19.2252V1.22699C19.2252 0.552147 18.6583 0 17.9654 0C17.2724 0 16.7055 0.552147 16.7055 1.22699V2.31902H7.2189V1.22699C7.2189 0.552147 6.65197 0 5.95905 0C5.26614 0 4.69921 0.552147 4.69921 1.22699V2.31902H3.77953C1.70079 2.31902 0 3.97546 0 6V20.319C0 22.3436 1.70079 24 3.77953 24H20.2205C22.2992 24 24 22.3436 24 20.319V6C24 3.97546 22.2992 2.31902 20.2205 2.31902ZM3.77953 4.77301H20.2205C20.9134 4.77301 21.4803 5.32515 21.4803 6V7.98773H2.51969V6C2.51969 5.32515 3.08661 4.77301 3.77953 4.77301ZM20.2205 21.546H3.77953C3.08661 21.546 2.51969 20.9939 2.51969 20.319V9.84049H21.4803V20.3313C21.4803 21.0061 20.9134 21.546 20.2205 21.546Z"
                              fill="currentColor"
                            ></path>
                          </g>
                          <defs>
                            <clipPath id="clip0_6_2797"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                          </defs>
                        </svg>
                      </div>
                    </div>
                  </td>
                </tr> */}
              </tbody>
            </table>
            <div className="absolute left-0 top-0 w-full border-0 border-b border-solid border-separators-primary bg-background-secondary px-3 py-3 text-headings-h6 md:px-6 lg:rounded-t _dayHeaderLite_1hlel_13">
                <span className="mr-1 text-content-primary">
                {new Date().toLocaleDateString("en-US", { weekday: "long" })}
                <span className="text-content-tertiary">
                  {` ${new Date().getDate()}/${new Date().getMonth() + 1}`}
                </span>
                </span>
            </div>
          </div>
          <div className="w-full border-0 !border-t border-solid border-separators-primary px-6 py-3">
            <a
              data-sentry-element="Button"
              data-sentry-source-file="DayCardLite.tsx"
              rel="noopener noreferrer"
              href="/"
              target="_blank"
              className="_button_rcmwj_3 _size-medium_rcmwj_254 _type-secondary_rcmwj_71 _kind-filled_rcmwj_31 text-center _fullWidth_rcmwj_278"
            >
              Show this week economic calendar
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EconomicCalendar;