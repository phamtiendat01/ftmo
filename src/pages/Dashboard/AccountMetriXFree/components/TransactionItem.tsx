import dayjs from "dayjs"
import { useEffect, useState } from "react"
export interface TransactionItemProps {
  platform: string | undefined
  data: {
    SymbolName: string
    TradeType: number
    VolumeInUnits: number
    Id: number
    GrossProfit: number
    EntryPrice: number
    StopLoss: number
    TakeProfit: number | null
    NetProfit: number
    Swap: number
    Commissions: number
    EntryTime: string
    LastUpdateTime: string
    Pips: number
    Label: string | null
    Comment: string | null
    Quantity: number
    HasTrailingStop: boolean
    StopLossTriggerMethod: number
    Margin: number
    CurrentPrice: number
    Symbol: any
    SymbolCode: string
    Volume: number
    Profit: number
    ticket?: string
    symbol?: string
    type?: number
    volume?: number
    price_open?: number
    open_time?: string
    close_time?: string
    profit?: number
    sl?: number
    tp?: number
  }
}

const TransactionItem = (props: any) => {

  const { data } = props

  console.log(data)

  const [getDate, setGetDate] = useState<string>('')
  const [getTime, setGetTime] = useState<string>('')

  function formatFullDate(input: string) {
    const date = new Date(input);

    if (isNaN(date.getTime())) return "";

    const day = date.getDate();
    const month = date.toLocaleString("en-US", { month: "short" });
    const year = date.getFullYear();

    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    setGetDate(`${day} ${month} ${year}`);
    setGetTime(`${hours}:${minutes}:${seconds}`)
  }

  const [isShowTrade, setShowTrade] = useState<boolean>(false)

  useEffect(() => {
    formatFullDate(data.EntryTime)
  }, [data])

  return (
    <>
      <tr className={`${isShowTrade ? 'border-none' : ''}`} data-testid="trades-row-260230978">
        <td style={{ width: '100px', minWidth: '100px' }}>
          <div>
            <div className="flex"><button type="button" className="max-w-[100px] truncate border-none bg-transparent p-0 text-labels-medium text-content-primary">{data.Id || data.ticket}</button></div>
            <div className="flex items-center capitalize _buyIcon_1le52_53">
              {
                props.platform === 'mt5' ?
                  (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-[12px] lg:size-[16px]" data-testid="buy-icon" style={{ transform: data.position.side === 'Sell' ? 'rotate(90deg)' : '', color: data.position.side === 'Sell' ? '#FF3648' : '#03C7B4' }}>
                      <path d="M7.02833 2L7.02833 4.83487L17.1558 4.83487L2 20.0014L4.01134 22L19.1671 6.83345L19.1671 16.9823L22 16.9823L22 2L7.02833 2Z" fill="currentColor"></path>
                    </svg>
                  )
                  : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-[12px] lg:size-[16px]" data-testid="buy-icon" style={{ transform: data.position.side === 'Sell' ? 'rotate(90deg)' : '', color: data.position.side === 'Sell' ? '#FF3648' : '#03C7B4' }}>
                      <path d="M7.02833 2L7.02833 4.83487L17.1558 4.83487L2 20.0014L4.01134 22L19.1671 6.83345L19.1671 16.9823L22 16.9823L22 2L7.02833 2Z" fill="currentColor"></path>
                    </svg>
                  )
              }
              {
                props.platform === 'mt5' ? (
                  <span className="_buyIcon_1le52_53 ml-2 text-labels-tiny md:text-labels-medium" style={{ color: data.position.side === 'Buy' ? '#03C7B4' : '#FF3648' }}>{data.position.side}</span>
                ) : (
                  <span className="_buyIcon_1le52_53 ml-2 text-labels-tiny md:text-labels-medium" style={{ color: data.position.side === 'Buy' ? '#03C7B4' : '#FF3648' }}>{data.position.side}</span>
                )
              }

            </div>
          </div>
        </td>

        <td style={{ width: '112px', minWidth: '112px', maxWidth: '112px' }}>
          <div className="text-labels-medium text-content-primary">
            {
              props.platform === 'mt5' ? (
                <span>
                  {
                    dayjs(data.time?.replace(/^(\d{4})\.(\d{2})\.(\d{2})/, '$1-$2-$3')).format('DD MMM YYYY HH:mm:ss')
                  }
                </span>
              ) : (
                <span>{
                    dayjs(data.time?.replace(/^(\d{4})\.(\d{2})\.(\d{2})/, '$1-$2-$3')).format('DD MMM YYYY HH:mm:ss')
                  }</span>
              )
            }
          </div>

        </td>
        <td style={{ width: '80px', minWidth: '80px', maxWidth: '80px' }}>
          <div className="text-labels-medium text-content-primary">
            {
              props.platform === 'mt5' ? (
                data.position.volume_units?.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 3 })
              ) : (
                data.position.volume_units?.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 3 })
              )
            }
          </div>
        </td>
        <td style={{ width: '120px', minWidth: '110px', maxWidth: '120px' }}>
          <div className="text-labels-medium text-content-primary">
            {
              props.platform === 'mt5' ? (
                <span className="text-labels-medium text-content-primary">
                  {data.position.symbol?.toUpperCase() || data.SymbolName}
                </span>
              ) : (
                <span className="text-labels-medium text-content-primary">
                  {data.position.symbol?.toUpperCase() || data.SymbolName}
                </span>
              )
            }
          </div>
        </td>
        <td style={{ width: 216, minWidth: 200, maxWidth: 216 }}>
          <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium">
            <span className={`${data.NetProfit || (typeof data.profit === 'number' && data.profit < 0) ? 'text-functional-danger' : 'text-functional-success'}`}>
              {
                props.platform === 'mt5' ? (
                  <span className={`${typeof data.position.profit === 'number' && data.position.profit < 0 ? 'text-functional-danger' : 'text-functional-success'}`}>
                    {`${typeof data.position.profit === 'number' && data.position.profit < 0 ? '-' : ''}`}
                    {typeof data.position.profit === 'number' ? Math.abs(data.position.profit).toFixed(2) : '-'}
                  </span>
                ) : (
                  <span className={`${typeof data.position.profit === 'number' && data.position.profit < 0 ? 'text-functional-danger' : 'text-functional-success'}`}>
                    {`${typeof data.position.profit === 'number' && data.position.profit < 0 ? '-' : ''}`}
                    {typeof data.position.profit === 'number' ? Math.abs(data.position.profit).toFixed(2) : '-'}
                  </span>
                )
              }

            </span>
          </div>
        </td>
        <td style={{ width: '100px', minWidth: '100px', maxWidth: '100px' }}>
          <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium">
            <span className={`${data.position.pips < 0 ? '!text-red-500' : '!text-green-400'}`}>
              {Number(data.position.pips).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        </td>
        <td style={{ width: '132px', minWidth: '132px', maxWidth: '132px' }}>
          <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium">
            <span>
              {
                props.platform === 'mt5' ? (
                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">
                    No Data
                    {/* {dayjs(data.open_time?.replace(/^(\d{4})\.(\d{2})\.(\d{2})/, '$1-$2-$3')).format('DD MMM YYYY HH:mm:ss')} */}
                  </span>
                ) : (
                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">
                    {/* {Math.floor((new Date(data.LastUpdateTime).getTime() - new Date(data.EntryTime).getTime()) / (1000 * 60 * 60 * 24))} */}
                    No data
                  </span>
                )
              }
            </span>
          </div>
        </td>
        <td style={{ width: '112px', minWidth: '112px', maxWidth: '112px' }}>
          <div className="flex w-full items-center justify-end gap-[10px] xl:grid 2xl:flex">
            <button type="button" className={`_iconButton_1ljpm_11 _buttonSizeLarge_1ljpm_43 text-content-primary ${isShowTrade ? '_isActive_1ljpm_39' : ''}`} onClick={() => setShowTrade(!isShowTrade)}>
              <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={`_transition_1ljpm_7 ${isShowTrade ? '_rotatedIcon_1ljpm_3' : ''}`}>
                <path fillRule="evenodd" clipRule="evenodd" d="M6.00005 4.53851L1.60976 0.5L0 1.98077L4.3903 6.01929L6 7.5L6.00005 7.50006L12.0001 1.98082L10.3903 0.500053L6.00005 4.53851Z" fill="currentColor"></path>
              </svg>
            </button>
          </div>
        </td>
      </tr >
      {isShowTrade && <tr>
        <td colSpan={8} className="_detailTableItem_11ccc_3">
          <div className="mb-3 rounded-[4px] bg-background-primary px-4 py-3 xl:py-6">
            <div className="_tradeSections_1jkqp_16">
              <div>
                <div className="flex items-center gap-1 pb-[10px]">
                  <span className="text-content-primary">
                    <svg width="14" height="18" viewBox="0 0 14 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M10.2991 7.9704H8.0574V4.89698H12.9426V2.84804H8.0574V0H5.9426V2.85828H3.70091C1.66012 2.85828 0 4.4667 0 6.44394C0 8.42117 1.66012 10.0296 3.70091 10.0296H5.9426V13.103H1.0574V15.152H5.9426V18H8.0574V15.152H10.2991C12.3399 15.152 14 13.5435 14 11.5663C14 9.58907 12.3399 7.9704 10.2991 7.9704ZM3.70091 7.9704C2.82326 7.9704 2.1148 7.28401 2.1148 6.43369C2.1148 5.58338 2.82326 4.89698 3.70091 4.89698H5.9426V7.9704H3.70091ZM10.2991 13.0928H8.0574V10.0194H10.2991C11.1767 10.0194 11.8852 10.7057 11.8852 11.5561C11.8852 12.4064 11.1767 13.0928 10.2991 13.0928Z"
                        fill="currentColor"
                      ></path>
                    </svg>
                  </span>
                  <span className="text-headings-headline text-content-primary">Giá đóng lệnh</span>
                </div>
                <div className="flex pb-2">
                  <span className="flex-1 text-labels-small text-content-tertiary">Lệnh</span><span className="flex-1 text-labels-small text-content-primary"><span className="text-content-primary">
                    {
                      props.platform === 'mt5' ? (
                        data.type === 0 ? (
                          <span className="text-functional-danger">Sell</span>
                        ) : (
                          <span className="text-functional-success">Buy</span>
                        )

                      ) : (
                        data.TradeType === 1 ? (
                          <span className="text-functional-danger">Sell</span>
                        ) : (
                          <span className="text-functional-success">Buy</span>
                        )

                      )
                    }

                  </span></span>
                </div>
                <div className="flex pb-2">
                  <span className="flex-1 text-labels-small text-content-tertiary">Mở</span>
                  <span className="flex-1 text-labels-small text-content-primary">
                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">{Number(data.position.entry_price).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></span>
                  </span>
                </div>
                <div className="flex pb-2">
                  <span className="flex-1 text-labels-small text-content-tertiary">Đóng</span><span className="flex-1 text-labels-small text-content-primary"><span>-</span></span>
                </div>
                <div className="_currentSubSection_1jkqp_42">
                  <div className="mb-2"><span>Hiện tại</span></div>
                  <div className="flex pb-2">
                    <span className="flex-1 text-labels-small text-content-tertiary">Bid</span>
                    <span className="flex-1 text-labels-small text-content-primary">
                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">
                        <span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">
                          {Number(data.Symbol?.Bid || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </span>
                    </span>
                  </div>
                  <div className="flex pb-2">
                    <span className="flex-1 text-labels-small text-content-tertiary">Ask</span>
                    <span className="flex-1 text-labels-small text-content-primary">
                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">
                        <span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">
                          {Number(data.Symbol?.Ask || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </span>
                    </span>
                  </div>
                  <div className="flex pb-2">
                    <span className="flex-1 text-labels-small text-content-tertiary">Spread</span>
                    <span className="flex-1 text-labels-small text-content-primary">
                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">
                        <span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">
                          {data.Symbol?.Spread || 0}
                        </span>
                      </span>
                    </span>
                  </div>
                </div>
              </div>
              <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                <div className="flex items-center gap-1 pb-[10px]">
                  <span className="text-content-primary">
                    <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M13.157 0H2.84297C1.27509 0 0 1.24233 0 2.76994V13.3067C0 13.6472 0.188902 13.9509 0.491146 14.1166L7.54663 17.8896C7.68831 17.9632 7.84888 18 8 18C8.16056 18 8.31169 17.9632 8.45336 17.8896L15.5089 14.1166C15.8111 13.9509 16 13.6472 16 13.3067V2.76994C16 1.24233 14.7249 0 13.157 0ZM14.111 12.773L8 16.0399L1.88902 12.773V2.76994C1.88902 2.2546 2.31405 1.84049 2.84297 1.84049H13.157C13.686 1.84049 14.111 2.2546 14.111 2.76994V12.773Z"
                        fill="currentColor"
                      ></path>
                    </svg>
                  </span>
                  <span className="text-headings-headline text-content-primary">Quản lý giao dịch</span>
                </div>
                <div className="flex pb-2">
                  <span className="flex-1 text-labels-small text-content-tertiary">Cắt Lỗ</span>
                  <span className="flex-1 text-labels-small text-content-primary">
                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">{Number(data.position.stop_loss).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></span>
                  </span>
                </div>
                <div className="flex pb-2">
                  <span className="flex-1 text-labels-small text-content-tertiary">SL Pips</span>
                  <span className="flex-1 text-labels-small text-content-primary">
                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">
                      {
                        props.platform === 'mt5' ? (
                          data.sl
                        ) : (
                          Number(data.StopLoss).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                        )
                      }
                    </span></span>
                  </span>
                </div>
                <div className="flex pb-2">
                  <span className="flex-1 text-labels-small text-content-tertiary">Chốt Lời</span>
                  <span className="flex-1 text-labels-small text-content-primary">
                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">{Number(data.position.take_profit).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></span>
                  </span>
                </div>
                <div className="flex pb-2">
                  <span className="flex-1 text-labels-small text-content-tertiary">TP Pips</span>
                  <span className="flex-1 text-labels-small text-content-primary">
                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">
                      {
                        props.platform === 'mt5' ? (
                          data.tp
                        ) : (
                          Number(data.TakeProfit).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                        )
                      }
                    </span></span>
                  </span>
                </div>
              </div>
              <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                <div className="flex items-center gap-1 pb-[10px]">
                  <span className="text-content-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-check-circle" viewBox="0 0 16 16">
                      <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"></path>
                      <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05"></path>
                    </svg>
                  </span>
                  <span className="text-headings-headline text-content-primary">Kết quả</span>
                </div>
                <div className="flex pb-2 mb-1 flex-col">
                  <span className="flex-1 text-labels-small text-content-tertiary">Lợi nhuận gộp</span>
                  <span className="flex-1 text-labels-small text-content-primary">
                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>-${Number(data.profit) < 0 ? (Number(data.profit) * -1).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : Number(data.profit).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></span>
                  </span>
                </div>
                <div className="flex pb-2 mb-1 flex-col">
                  <span className="flex-1 text-labels-small text-content-tertiary">Phí qua đêm</span>
                  <span className="flex-1 text-labels-small text-content-primary">
                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>${Number(data.Swap).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></span>
                  </span>
                </div>
                <div className="flex pb-2 mb-1 flex-col">
                  <span className="flex-1 text-labels-small text-content-tertiary">Phí hoa hồng</span>
                  <span className="flex-1 text-labels-small text-content-primary">
                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>${Number(data.Commissions).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></span>
                  </span>
                </div>
                <div className="flex pb-2 mb-1 flex-col">
                  <span className="flex-1 text-labels-small text-content-tertiary">Lợi nhuận ròng</span>
                  <span className="flex-1 text-labels-small text-content-primary">
                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>-${Number(data.NetProfit) < 0 ? (Number(data.NetProfit) * -1).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : Number(data.NetProfit).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></span>
                  </span>
                </div>
              </div>
              <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                <div className="flex items-center gap-1 pb-[10px]">
                  <span className="text-content-primary">
                    <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M13.2839 4.96012L14.074 3.95706L12.4839 2.86196L11.6444 3.92025C10.8345 3.53374 9.93576 3.26687 8.98762 3.15644V1.84049H11.4567V0H4.54319V1.84049H7.01232V3.15644C3.06172 3.61656 0 6.7454 0 10.546C0 14.6595 3.58517 18 7.99997 18C12.4148 18 15.9999 14.6595 15.9999 10.546C16.0098 8.31902 14.953 6.32209 13.2839 4.96012ZM8.00984 16.1595C4.69134 16.1595 1.98518 13.638 1.98518 10.546C1.98518 7.45399 4.69134 4.93252 8.00984 4.93252C11.3283 4.93252 14.0345 7.45399 14.0345 10.546C14.0345 13.6472 11.3283 16.1595 8.00984 16.1595Z"
                        fill="currentColor"
                      ></path>
                      <path d="M8.75003 9.85586V6.30371H7.26855V10.5552C7.26855 10.9325 7.60436 11.2454 8.00929 11.2454H12.5722V9.86506H8.75003V9.85586Z" fill="currentColor"></path>
                    </svg>
                  </span>
                  <span className="text-headings-headline text-content-primary">Thời gian</span>
                </div>
                <div className="flex pb-2 mb-1 flex-col">
                  <span className="flex-1 text-labels-small text-content-tertiary">Mở</span>
                  <span className="flex-1 text-labels-small text-content-primary">
                    <span>
                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">{dayjs(data.open_time?.replace(/^(\d{4})\.(\d{2})\.(\d{2})/, '$1-$2-$3')).format('DD MMM YYYY HH:mm:ss')}</span></span>
                    </span>
                  </span>
                </div>
                <div className="flex pb-2 mb-1 flex-col">
                  <span className="flex-1 text-labels-small text-content-tertiary">Đã đóng</span>
                  <span className="flex-1 text-labels-small text-content-primary">
                    <span><span>-</span></span>
                  </span>
                </div>
              </div>
              <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                <div className="flex items-center gap-1 pb-[10px]">
                  <span className="text-content-primary">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <g clipPath="url(#clip0_6_2798)">
                        <path d="M2.59566 21.4054V0H0V24H24V21.4054H2.59566Z" fill="currentColor"></path>
                        <path
                          d="M4.94773 11.8576H6.86175C7.22307 11.8576 7.56485 11.6526 7.73087 11.3305L10.4945 6.01051C10.5628 5.88361 10.7484 5.89337 10.7679 5.89337C10.7972 5.89337 10.9534 5.91289 10.9925 6.01051L14.8596 15.8988C15.1721 16.709 15.9631 17.2361 16.881 17.2556C16.9006 17.2556 16.9103 17.2556 16.9299 17.2556C17.8283 17.2556 18.6193 16.7578 18.9611 15.9769L21.2852 10.7057H23.0235C23.5606 10.7057 24 10.2665 24 9.72959C24 9.19272 23.5606 8.75345 23.0235 8.75345H20.6505C20.2599 8.75345 19.9083 8.97796 19.7521 9.33914L17.174 15.1862C17.1252 15.3033 16.9592 15.3131 16.9201 15.3131C16.8615 15.3131 16.7248 15.3033 16.676 15.196L12.8089 5.29792C12.4964 4.50725 11.7542 3.9899 10.8656 3.94109C9.96714 3.89229 9.16638 4.34131 8.766 5.1027L6.27582 9.9053H4.94773C4.41063 9.9053 3.97119 10.3446 3.97119 10.8814C3.97119 11.4183 4.41063 11.8576 4.94773 11.8576Z"
                          fill="currentColor"
                        ></path>
                      </g>
                      <defs>
                        <clipPath id="clip0_6_2798"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                      </defs>
                    </svg>
                  </span>
                  <span className="text-headings-headline text-content-primary">Thống kê giao dịch</span>
                </div>
                <div>
                  <div className="flex pb-2">
                    <span className="flex-1 text-labels-small text-content-tertiary">MAE pip</span>
                    <span className="flex-1 text-labels-small text-content-primary">
                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">-18.0</span></span>
                    </span>
                  </div>
                  <div className="flex pb-2">
                    <span className="flex-1 text-labels-small text-content-tertiary">MAE</span>
                    <span className="flex-1 text-labels-small text-content-primary">
                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">
                        <span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,07865</span>
                      </span>
                    </span>
                  </div>
                  <div className="flex pb-2">
                    <span className="flex-1 text-labels-small text-content-tertiary">Thời gian MAE</span>
                    <span className="flex-1 text-labels-small text-content-primary">
                      <span>
                        <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">12:50:01</span></span>
                      </span>
                    </span>
                  </div>
                </div>
                <div className="pt-[10px]">
                  <div className="flex pb-2">
                    <span className="flex-1 text-labels-small text-content-tertiary">MFE pip</span>
                    <span className="flex-1 text-labels-small text-content-primary">
                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">4.0</span></span>
                    </span>
                  </div>
                  <div className="flex pb-2">
                    <span className="flex-1 text-labels-small text-content-tertiary">MFE</span>
                    <span className="flex-1 text-labels-small text-content-primary">
                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">
                        <span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08085</span>
                      </span>
                    </span>
                  </div>
                  <div className="flex pb-2">
                    <span className="flex-1 text-labels-small text-content-tertiary">Thời gian MFE</span>
                    <span className="flex-1 text-labels-small text-content-primary">
                      <span>
                        <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">07:26:33</span></span>
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </td>
      </tr>
      }
    </>
  )
}

export default TransactionItem