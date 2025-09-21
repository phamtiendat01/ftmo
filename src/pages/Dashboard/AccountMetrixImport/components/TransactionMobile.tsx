import { useEffect, useState } from "react";
import { TransactionItemProps } from "./TransactionItem";

const TransactionItemMobile = (props: TransactionItemProps) => {
    const { data, platform } = props;
    const [isOpen, setIsOpen] = useState(false);

    const toggleDetails = () => {
        setIsOpen(!isOpen);
    };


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


    useEffect(() => {
        formatFullDate(data.EntryTime)
    }, [data])

    function formatDurationFromNow(isoStart: string): string {
        const start = new Date(isoStart);
        const now = new Date();

        if (isNaN(start.getTime())) return "";

        const diffInSeconds = Math.floor((now.getTime() - start.getTime()) / 1000);

        if (diffInSeconds < 0) return "00:00:00"; // Tương lai

        const days = Math.floor(diffInSeconds / (60 * 60 * 24));
        const hours = Math.floor((diffInSeconds % (60 * 60 * 24)) / 3600);
        const minutes = Math.floor((diffInSeconds % 3600) / 60);
        const seconds = diffInSeconds % 60;

        const pad = (n: number) => n.toString().padStart(2, "0");
        const timePart = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;

        return days > 0 ? `${days}d ${timePart}` : timePart;
    }
    return (
        <div className="w-full">
            <div className="item">
                <div className="_card_1w24f_3" data-testid="open-trade-260227789" data-sentry-component="MobileCard" data-sentry-source-file="MobileCard.tsx">
                    <div className="_titleRow_1w24f_13">
                        <div className="w-full text-headings-headline text-content-primary">
                            <div className="flex w-full items-center justify-between">
                                <div>Transaction code
                                    <button type="button" className="max-w-[100px] truncate border-none bg-transparent p-0 text-content-primary text-headings-headline">
                                        {data.Id}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                            <div className="_mobileLabelValueWrapper_16bu2_16">
                                <span className="text-labels-tiny text-content-tertiary">Command:</span>
                                {
                                    platform === 'mt5' ? (
                                        data.type === 1 ? (
                                            <span className="text-labels-tiny" data-testid="open-trade-type">
                                                <div className="flex items-center capitalize _buyIcon_1le52_53" data-sentry-component="TradeTypeCell" data-sentry-source-file="TradeTypeCell.tsx">
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-[12px] lg:size-[16px]" data-testid="sell-icon">
                                                        <path d="M7.02833 22.0002L7.02833 19.1654L17.1558 19.1654L2 3.99883L4.01133 2.00024L19.1671 17.1668L19.1671 7.01796L22 7.01796L22 22.0002L7.02833 22.0002Z" fill="currentColor"></path>
                                                    </svg>

                                                    <span className="_buyIcon_1le52_53 ml-2 text-labels-tiny md:text-labels-medium">Buy</span>
                                                </div>
                                            </span>
                                        ) :
                                            (
                                                <span className="text-labels-tiny" data-testid="open-trade-type">
                                                    <div className="flex items-center capitalize _sellIcon_1le52_57" data-sentry-component="TradeTypeCell" data-sentry-source-file="TradeTypeCell.tsx">
                                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-[12px] lg:size-[16px]" data-testid="buy-icon">
                                                            <path d="M7.02833 2L7.02833 4.83487L17.1558 4.83487L2 20.0014L4.01134 22L19.1671 6.83345L19.1671 16.9823L22 16.9823L22 2L7.02833 2Z" fill="currentColor"></path>
                                                        </svg>
                                                        <span className="_sellIcon_1le52_57 ml-2 text-labels-tiny md:text-labels-medium">Sell</span>
                                                    </div>
                                                </span>
                                            )
                                    )
                                        :
                                        (
                                            data.TradeType === 0 ? (
                                                <span className="text-labels-tiny" data-testid="open-trade-type">
                                                    <div className="flex items-center capitalize _buyIcon_1le52_53" data-sentry-component="TradeTypeCell" data-sentry-source-file="TradeTypeCell.tsx">
                                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-[12px] lg:size-[16px]" data-testid="sell-icon">
                                                            <path d="M7.02833 22.0002L7.02833 19.1654L17.1558 19.1654L2 3.99883L4.01133 2.00024L19.1671 17.1668L19.1671 7.01796L22 7.01796L22 22.0002L7.02833 22.0002Z" fill="currentColor"></path>
                                                        </svg>
                                                        <span className="_buyIcon_1le52_53 ml-2 text-labels-tiny md:text-labels-medium">Buy</span>
                                                    </div>
                                                </span>
                                            ) :
                                                (
                                                    <span className="text-labels-tiny" data-testid="open-trade-type">
                                                        <div className="flex items-center capitalize _sellIcon_1le52_57" data-sentry-component="TradeTypeCell" data-sentry-source-file="TradeTypeCell.tsx">
                                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-[12px] lg:size-[16px]" data-testid="buy-icon">
                                                                <path d="M7.02833 2L7.02833 4.83487L17.1558 4.83487L2 20.0014L4.01134 22L19.1671 6.83345L19.1671 16.9823L22 16.9823L22 2L7.02833 2Z" fill="currentColor"></path>
                                                            </svg>

                                                            <span className="_sellIcon_1le52_57 ml-2 text-labels-tiny md:text-labels-medium">Sell</span>
                                                        </div>
                                                    </span>
                                                )
                                        )
                                }

                            </div>
                        </div>
                    </div>
                    <div></div>
                    <div>
                        <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                            <div className="_mobileLabelValueWrapper_16bu2_16">
                                <span className="text-labels-tiny text-content-tertiary">
                                    Volume:
                                </span>
                                <span className="text-labels-tiny" data-testid="open-trade-volume">
                                    {data.Volume}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                            <div className="_mobileLabelValueWrapper_16bu2_16"><span className="text-labels-tiny text-content-tertiary">Code:</span><span className="text-labels-tiny" data-testid="open-trade-symbol">{data.SymbolCode}</span></div>
                        </div>
                    </div>
                    <div>
                        <div className="grip gap-1 border-0 border-b-[1px] border-solid border-separators-primary p-3">
                            <span className="text-labels-medium text-content-secondary">PnL</span>
                            <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                <span>
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">
                                        <span>
                                            {
                                                props.platform === 'mt5' ? (
                                                    <span>
                                                        {typeof data.profit === 'number' && data.profit < 0 && '-'}
                                                        {typeof data.profit === 'number' ? data.profit.toFixed(2) : '-'}
                                                    </span>
                                                ) : (
                                                    <span className={`${data.TradeType == 1 ? "text-functional-danger" : "text-functional-success"} `}>{data.NetProfit < 0 && '-'}${data.NetProfit < 0 ? (Number(data.NetProfit) * -1).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : Number(data.NetProfit).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                                                )
                                            }
                                        </span>
                                    </span>
                                </span>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="flex gap-2 p-3">
                            <div className="w-full">
                                <span className="text-labels-medium text-content-secondary">Pips</span>
                                <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                    <span className={`${data.TradeType == 1 ? "text-functional-danger" : "text-functional-success"} `}>
                                        {Number(data.Pips).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </span>
                                </div>
                            </div>
                            <div className="w-full">
                                <span className="text-labels-medium text-content-secondary">Duration</span>
                                <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                    <span><span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">
                                        {formatDurationFromNow(data.EntryTime)}
                                    </span></span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {isOpen && (
                        <div className="m-3 mt-0">
                            <div className="mb-3 rounded-[4px] bg-background-primary px-4 py-3 xl:py-6">
                                <div className="_tradeSections_1jkqp_16">
                                    <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                        <div className="flex items-center gap-1 pb-[10px]">
                                            <span className="text-content-primary">
                                                <svg width="14" height="18" viewBox="0 0 14 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                    <path
                                                        d="M10.2991 7.9704H8.0574V4.89698H12.9426V2.84804H8.0574V0H5.9426V2.85828H3.70091C1.66012 2.85828 0 4.4667 0 6.44394C0 8.42117 1.66012 10.0296 3.70091 10.0296H5.9426V13.103H1.0574V15.152H5.9426V18H8.0574V15.152H10.2991C12.3399 15.152 14 13.5435 14 11.5663C14 9.58907 12.3399 7.9704 10.2991 7.9704ZM3.70091 7.9704C2.82326 7.9704 2.1148 7.28401 2.1148 6.43369C2.1148 5.58338 2.82326 4.89698 3.70091 4.89698H5.9426V7.9704H3.70091ZM10.2991 13.0928H8.0574V10.0194H10.2991C11.1767 10.0194 11.8852 10.7057 11.8852 11.5561C11.8852 12.4064 11.1767 13.0928 10.2991 13.0928Z"
                                                        fill="currentColor"
                                                    ></path>
                                                </svg>
                                            </span>
                                            <span className="text-headings-headline text-content-primary">Order closing price</span>
                                        </div>
                                        <div className="flex pb-2">
                                            <span className="flex-1 text-labels-small text-content-tertiary">Command</span><span className="flex-1 text-labels-small text-content-primary"><span className="text-content-primary">
                                                {
                                                    platform === 'mt5' ? (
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
                                            <span className="flex-1 text-labels-small text-content-tertiary">Open</span>
                                            <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">
                                                    {getDate} - {getTime}
                                                </span></span>
                                            </span>
                                        </div>
                                        <div className="flex pb-2">
                                            <span className="flex-1 text-labels-small text-content-tertiary">Close</span><span className="flex-1 text-labels-small text-content-primary"><span>-</span></span>
                                        </div>
                                        <div className="_currentSubSection_1jkqp_42">
                                            <div className="mb-2"><span> Show at</span></div>
                                            <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Bid</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">
                                                        {Number(data.Symbol?.Bid || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                    </span></span>
                                                </span>
                                            </div>
                                            <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Ask</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">
                                                        {Number(data.Symbol?.Ask || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                    </span></span>
                                                </span>
                                            </div>
                                            <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Spread</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">
                                                        {data.Symbol?.Spread || 0}
                                                    </span></span>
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
                                            <span className="text-headings-headline text-content-primary">Transaction management</span>
                                        </div>
                                        <div className="flex pb-2">
                                            <span className="flex-1 text-labels-small text-content-tertiary">Stop Loss</span>
                                            <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">
                                                    <span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">
                                                        {data.StopLoss ? data.StopLoss.toLocaleString('en-US', { minimumFractionDigits: 5, maximumFractionDigits: 5 }) : '-'}
                                                    </span>
                                                </span>
                                            </span>
                                        </div>
                                        <div className="flex pb-2">
                                            <span className="flex-1 text-labels-small text-content-tertiary">SL Pips</span>
                                            <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">
                                                    {
                                                        '-'
                                                    }
                                                </span></span>
                                            </span>
                                        </div>
                                        <div className="flex pb-2">
                                            <span className="flex-1 text-labels-small text-content-tertiary">Take Profit</span>
                                            <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">
                                                    {
                                                        data.TakeProfit ? data.TakeProfit.toLocaleString('en-US', { minimumFractionDigits: 5, maximumFractionDigits: 5 }) : '-'
                                                    }
                                                </span></span>
                                            </span>
                                        </div>
                                        <div className="flex pb-2">
                                            <span className="flex-1 text-labels-small text-content-tertiary">TP Pips</span>
                                            <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">24.4</span></span>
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
                                            <span className="text-headings-headline text-content-primary">Result</span>
                                        </div>
                                        <div className="flex pb-2">
                                            <span className="flex-1 text-labels-small text-content-tertiary">Gross profit</span>
                                            <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>-${Number(data.GrossProfit) < 0 ? (Number(data.GrossProfit) * -1).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : Number(data.GrossProfit).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></span>
                                            </span>
                                        </div>
                                        <div className="flex pb-2">
                                            <span className="flex-1 text-labels-small text-content-tertiary">Overnight fees</span>
                                            <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>${Number(data.Swap).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></span>
                                            </span>
                                        </div>
                                        <div className="flex pb-2">
                                            <span className="flex-1 text-labels-small text-content-tertiary">Commission fee</span>
                                            <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>${Number(data.Commissions).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></span>
                                            </span>
                                        </div>
                                        <div className="flex pb-2">
                                            <span className="flex-1 text-labels-small text-content-tertiary">Net profit</span>
                                            <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>${Number(data.NetProfit) < 0 ? (Number(data.NetProfit) * -1).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : Number(data.NetProfit).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></span>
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
                                            <span className="text-headings-headline text-content-primary">Time</span>
                                        </div>
                                        <div className="flex pb-2">
                                            <span className="flex-1 text-labels-small text-content-tertiary">Open</span>
                                            <span className="flex-1 text-labels-small text-content-primary">
                                                <span>
                                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 03:43:48</span></span>
                                                </span>
                                            </span>
                                        </div>
                                        <div className="flex pb-2">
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
                                            <span className="text-headings-headline text-content-primary">Transaction statistics</span>
                                            <span data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <g clipPath="url(#clip0_17_307)">
                                                        <path d="M13.2271 10.4172H10.7731V16.6748H13.2271V10.4172Z" fill="currentColor"></path>
                                                        <path
                                                            d="M12.0001 8.55216C12.3191 8.55216 12.6381 8.41719 12.8712 8.19633C13.1044 7.9632 13.2271 7.65645 13.2271 7.32516C13.2271 7.00614 13.0921 6.68713 12.8712 6.454C12.4172 6.00001 11.5952 6.00001 11.1412 6.454C10.908 6.68713 10.7731 7.00614 10.7731 7.32516C10.7731 7.64418 10.908 7.9632 11.1289 8.19633C11.362 8.41719 11.681 8.55216 12.0001 8.55216Z"
                                                            fill="currentColor"
                                                        ></path>
                                                        <path
                                                            d="M12 0C5.3865 0 0 5.3865 0 12C0 18.6135 5.3865 24 12 24C18.6135 24 24 18.6135 24 12C24 5.3865 18.6258 0 12 0ZM12 21.546C6.7362 21.546 2.45399 17.2638 2.45399 12C2.45399 6.7362 6.7362 2.45399 12 2.45399C17.2638 2.45399 21.546 6.7362 21.546 12C21.546 17.2638 17.2638 21.546 12 21.546Z"
                                                            fill="currentColor"
                                                        ></path>
                                                    </g>
                                                    <defs>
                                                        <clipPath id="clip0_17_307"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                                                    </defs>
                                                </svg>
                                            </span>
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
                                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,07865</span></span>
                                                </span>
                                            </div>
                                            <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Time MAE</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                    <span>
                                                        <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 09:50:01</span></span>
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
                                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08085</span></span>
                                                </span>
                                            </div>
                                            <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Time MFE</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                    <span>
                                                        <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 04:26:33</span></span>
                                                    </span>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    <div>
                        <div className="border-0 border-t-[1px] border-solid border-separators-primary">
                            <button type="button" className="flex w-full justify-center border-none bg-transparent py-2">
                                <div className="_showMoreWrapper_1v83m_3" data-testid="show-more-wrapper" data-sentry-component="ShowMore" data-sentry-source-file="ShowMore.tsx">
                                    <span className="text-labels-small" onClick={toggleDetails}> {isOpen ? "Hide" : "Show more"}</span>
                                    <span>
                                        <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={isOpen ? "_rotatedIcon_1v83m_14" : ""} data-sentry-element="ChevronDownIcon" data-sentry-source-file="ShowMore.tsx">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M6.00005 4.53851L1.60976 0.5L0 1.98077L4.3903 6.01929L6 7.5L6.00005 7.50006L12.0001 1.98082L10.3903 0.500053L6.00005 4.53851Z" fill="currentColor"></path>
                                        </svg>
                                    </span>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

}

export default TransactionItemMobile;