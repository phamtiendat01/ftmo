import { useEffect, useState } from "react"

interface ClosedTradeItemProps {
  data: {
    type: string
    opentime: string
    volume: number
    symbol: string
    PnL: number
    pips: number
    duration: number
    history_id: string
  }
}

const ClosedTradeItem = (props: ClosedTradeItemProps) => {

  const {data} = props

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

  function secondsToHHMMSS(totalSeconds: number): string {
    if (isNaN(totalSeconds) || totalSeconds < 0) return "00:00:00";

    const total = Math.floor(totalSeconds);

    const days = Math.floor(total / 86400);
    const hours = Math.floor((total % 86400) / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;

    const pad = (n: number) => n.toString().padStart(2, "0");
    const timePart = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;

    return days > 0 ? `${days}d ${timePart}` : timePart;
  }

  useEffect(() => {
    formatFullDate(data.opentime)
  }, [data])

  return (
    <tr>
      <td style={{ width: '100px', minWidth: '100px', maxWidth: '104px' }}>
        <div>
          <div className="flex"><button type="button" className="max-w-[100px] truncate border-none bg-transparent p-0 text-labels-medium text-content-primary">{data.history_id}</button></div>
          <div className="flex items-center capitalize _buyIcon_1le52_53" data-sentry-component="TradeTypeCell" data-sentry-source-file="TradeTypeCell.tsx">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-[12px] lg:size-[16px]" data-testid="buy-icon" style={{ transform: data.type === 'Sell' ? 'rotate(90deg)' : '', color: data.type === 'Buy' ? '#03C7B4' : '#FF3648' }}>
              <path d="M7.02833 2L7.02833 4.83487L17.1558 4.83487L2 20.0014L4.01134 22L19.1671 6.83345L19.1671 16.9823L22 16.9823L22 2L7.02833 2Z" fill="currentColor"></path>
            </svg>
            <span className="_buyIcon_1le52_53 ml-2 text-labels-tiny md:text-labels-medium" style={{ color: data.type === 'Buy' ? '#03C7B4' : '#FF3648' }}>{data.type}</span>
          </div>
        </div>
      </td>
      <td style={{ width: '112px', minWidth: '112px', maxWidth: '112px' }}><div className="text-labels-medium text-content-primary">{getDate} {getTime}</div></td>
      <td style={{ width: '80px', minWidth: '80px', maxWidth: '80px' }}><div className="text-labels-medium text-content-primary">{Number(data.volume).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div></td>
      <td style={{ width: '120px', minWidth: '110px', maxWidth: '120px' }}><div className="text-labels-medium text-content-primary">{data.symbol}</div></td>
      <td style={{ width: '216px', minWidth: '200px', maxWidth: '216px' }}>
        <div
          className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium"
          data-sentry-component="BoxValueCell"
          data-sentry-source-file="BoxValueCell.tsx"
        >
          <span className={`${data.PnL < 0 ? 'text-functional-danger' : 'text-functional-success'}`}>
            <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>{data.PnL < 0 && '-'}${data.PnL < 0 ? (Number(data.PnL)*-1).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : Number(data.PnL).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></span>
          </span>
        </div>
      </td>
      <td style={{ width: '100px', minWidth: '100px', maxWidth: '100px' }}>
        <div
          className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium"
          data-sentry-component="BoxValueCell"
          data-sentry-source-file="BoxValueCell.tsx"
        >
          <span className={`${data.pips < 0 ? 'text-functional-danger' : 'text-functional-success'}`}>{Number(data.pips).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>
      </td>
      <td style={{ width: '132px', minWidth: '132px', maxWidth: '132px' }}>
        <div
          className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium"
          data-sentry-component="BoxValueCell"
          data-sentry-source-file="BoxValueCell.tsx"
        >
          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">{secondsToHHMMSS(data.duration)}</span>
        </div>
      </td>
      <td style={{ width: '112px', minWidth: '112px', maxWidth: '112px' }}>
        <div className="flex w-full items-center justify-end gap-[10px] xl:grid 2xl:flex" data-sentry-component="ActionCell" data-sentry-source-file="ActionCell.tsx">
          <a
            href="/live-metrix/1510971109/trade-chart/258937104"
            target="_blank"
            className="_iconButton_1le52_72"
            rel="noreferrer"
            aria-label="open-closed-trader-in-new-tab"
            data-sentry-component="TradeChartTabIcon"
            data-sentry-source-file="ActionCell.tsx"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-sentry-element="NewTabIcon" data-sentry-source-file="ActionCell.tsx">
              <g clipPath="url(#clip0_119_13)">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M21.5536 4.12064L9.6132 15.7303L7.90162 13.9749L19.7599 2.44506H13.9568V0H24.0038V9.7972H21.5536V4.12064ZM10.6097 3.64755V6.14965H2.5029V21.4979H17.849V14.7043H20.3519V22.7519C20.3519 23.4415 19.7892 24 19.1034 24H1.24848C0.562659 24 0 23.4415 0 22.7519V4.90152C0 4.2062 0.562659 3.64755 1.24848 3.64755H10.6097Z"
                  fill="currentColor"
                ></path>
              </g>
              <defs>
                <clipPath id="clip0_119_13"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
              </defs>
            </svg>
          </a>
          <button type="button" aria-label="open-trade-detail" className="_iconButton_1ljpm_11 _buttonSizeLarge_1ljpm_43 text-content-primary" data-sentry-component="Expander" data-sentry-source-file="Expander.tsx">
            <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="_transition_1ljpm_7" data-sentry-element="ChevronDownIcon" data-sentry-source-file="Expander.tsx">
              <path fillRule="evenodd" clipRule="evenodd" d="M6.00005 4.53851L1.60976 0.5L0 1.98077L4.3903 6.01929L6 7.5L6.00005 7.50006L12.0001 1.98082L10.3903 0.500053L6.00005 4.53851Z" fill="currentColor"></path>
            </svg>
          </button>
        </div>
      </td>
    </tr>
  )
}

export default ClosedTradeItem