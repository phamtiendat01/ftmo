import { Tooltip } from "antd";
import React, { useEffect, useState } from 'react';
import MiniLineChart from "./../../pages/Dashboard/AccountsOverview/MiniLineChart"
import "./styles.scss";
import { mixDelV2, mixGetV2 } from "services/mixin";
import { ToastContainer, toast } from 'react-toastify';
interface AccountInfoProps {
    idAccount: number
    accountId: string;
    accountBalance: number;
    index: number;
    status: "active" | "inactive" | "suspended";
    accountType: "admin" | "user" | "guest";
    accountLevel: "basic" | "premium" | "enterprise";
    endDate: Date;
    loginCredentials: {
        loginID: string;
        masterPassword: string;
        readOnlyPassword: string;
    };
    perfomance: {
        profit: number;
        Equity: number;
        PnL: number;
    };
    platform?: string;
    user?: {
        userId: string;
        userName: string;
    }
    currency?: string;
    setIsShowModalCredentials: (value: boolean, accountId: string) => void;
    deleteAccount: (id: number) => void
}

interface listDataProp {
    login_id: string
    extra_id: string
    equity: string
    balance: string
    profit: string
    time: string
    orders: any
    positions: any
}
interface listData2Prop{
    net_profit_today: string
}

const AccountDetail: React.FC<AccountInfoProps> = ({
    idAccount,
    accountId,
    accountBalance,
    status,
    index,
    accountType,
    accountLevel,
    currency,
    endDate,
    perfomance,
    loginCredentials,
    platform,
    user,
    setIsShowModalCredentials,
    deleteAccount,
}) => {

    const [showDetail, setShowDetail] = useState(true);
    const [listData, setListData] = useState<listDataProp>()
    const [listData2, setListData2] = useState<listData2Prop>()
    const [countSecond, setCountSecond] = useState<number>(11)

    function formatDateTime(input: string): string {
        const date = new Date(input);

        const day = date.getDate().toString().padStart(2, '0');
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const month = monthNames[date.getMonth()];
        const year = date.getFullYear();

        return `${day} ${month} ${year}`;
    }

    const getData = async () => {
        const res = await mixGetV2(`/ctrader/live-trading?account_number=${accountId}`)
        const res2 = await mixGetV2(`/ctrader/page/metrix?account_number=${accountId}`)

        if (res.status) {
            setListData(res.data)
            setListData2(res2.metrics)
        }
    }

    useEffect(() => {
        getData()
    }, [accountId])

    useEffect(() => {
    if (countSecond === 10) {
        getData()
    }

    if (countSecond === 0) {
        setCountSecond(10)
        return
    }

    const timer = setTimeout(() => {
        setCountSecond(prev => prev - 1)
    }, 1000)

    return () => clearTimeout(timer)
    }, [countSecond])

    return (
            <div className="flex flex-col gap-3">
                <div className="rounded-1 relative overflow-hidden bg-background-secondary p-3 sm:p-6" data-testid="account-info-card-1510971109">
                    <div className="relative">
                        <div className="flex justify-between">
                            <div className="">
                                <div className="flex gap-2">
                                    <div className="_badge_n9yea_3 _size-small_n9yea_12 _type-success_n9yea_70 _kind-filled_n9yea_37" data-sentry-component="Badge" data-sentry-source-file="Badge.tsx">Ongoing</div>
                                    <div className="_badge_n9yea_3 _size-small_n9yea_12 _type-secondary_n9yea_51 _kind-outlined_n9yea_42" data-sentry-component="Badge" data-sentry-source-file="Badge.tsx">Free trial</div>
                                </div>
                                <div className="mt-3 flex">
                                    <span className="text-body-large text-content-secondary">Login:</span>
                                    <h6 className="mb-0 ml-2.5 text-headings-h6 text-content-primary">{accountId}</h6>
                                </div>
                            </div>
                            <label>
                                <div className="flex" onClick={() => setShowDetail(!showDetail)}>
                                    <span className="mr-3 text-body-large text-content-tertiary max-sm:hidden">Visible</span>
                                    <button
                                        type="button"
                                        role="switch"
                                        aria-checked={showDetail}
                                        data-state={showDetail ? 'checked' : 'unchecked'}
                                        value="on"
                                        className="w-[48px] h-[24px] group relative m-0 flex rounded-full border border-solid border-border-secondary bg-background-primary px-[6px] py-[1px] data-[disabled]:pointer-events-none data-[disabled]:opacity-25"
                                    >
                                        <span
                                            data-state={showDetail ? 'checked' : 'unchecked'}
                                            className="flex translate-x-[-7px] translate-y-[-2px] items-center justify-center rounded-full border-2 border-solid border-symbol-button-danger-base bg-background-secondary transition-[transform,border-color,background-color] duration-200 group-hover:border-symbol-button-danger-hover data-[state=checked]:border-symbol-button-primary-base data-[state=checked]:bg-symbol-button-primary-base group-hover:data-[state=checked]:border-symbol-button-primary-hover group-hover:data-[state=checked]:bg-symbol-button-primary-hover size-[24px] shadow-[0px_2px_3px_rgba(0,0,0,0.16)] data-[state=checked]:translate-x-[17px]"
                                            data-sentry-element="Switch.Thumb"
                                            data-sentry-source-file="Toggle.tsx"
                                        >
                                            <div>
                                                <div className="sm:hidden">
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-3 text-content-white">
                                                        <path
                                                            fill-rule="evenodd"
                                                            clip-rule="evenodd"
                                                            d="M0.545887 11.7513C1.93691 7.65645 6.55343 4 11.5002 4C16.4471 4 21.0636 7.65645 22.4546 11.7513C22.5155 11.9133 22.5155 12.0867 22.4546 12.2487C21.0636 16.3436 16.4471 20 11.5002 20C6.55343 20 1.93691 16.3436 0.545887 12.2487C0.48503 12.0867 0.48503 11.9133 0.545887 11.7513ZM2.29336 11.9992V12.0008C3.57136 15.3816 7.39674 18.364 11.5002 18.364C15.6037 18.364 19.4291 15.3816 20.7071 11.9992C19.4291 8.6184 15.6037 5.63599 11.5002 5.63599C7.39674 5.63599 3.57136 8.6184 2.29336 11.9992ZM11.5002 8.30267C13.665 8.30267 15.4299 9.95913 15.4299 12C15.4299 14.0409 13.665 15.6973 11.5002 15.6973C9.33547 15.6973 7.5706 14.0409 7.5706 12C7.5706 9.95913 9.33547 8.30267 11.5002 8.30267ZM11.5002 9.93866C10.2918 9.93866 9.30937 10.8622 9.30937 12C9.30937 13.1379 10.2918 14.0613 11.5002 14.0613C12.7087 14.0613 13.6911 13.1379 13.6911 12C13.6911 10.8622 12.7087 9.93866 11.5002 9.93866Z"
                                                            fill="currentColor"
                                                        ></path>
                                                    </svg>
                                                </div>
                                            </div>
                                        </span>
                                    </button>
                                </div>
                                <button className="px-5 py-2 border rounded mt-3 text-sm ml-3 border-red-500 text-red-500" onClick={() => deleteAccount(idAccount)}>Delete</button>
                            </label>
                        </div>
                    </div>
                    {showDetail && (
                        <div className="relative mt-3">
                            <div className="h-px bg-separators-primary" data-sentry-component="Separator" data-sentry-source-file="Separator.tsx"></div>
                            <div className="mt-3">
                                <div className="flex flex-wrap items-center gap-3 text-body-medium sm:gap-8">
                                    <div className="flex">
                                        <span className="text-content-tertiary">Balance:</span><span className="ml-1 text-content-primary"><span>${Number(listData?.balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ' + currency}</span></span>
                                    </div>
                                    <div className="flex"><span className="text-content-tertiary">End:</span>{listData && <span className="ml-1 text-content-primary">{formatDateTime(listData.time)}</span>}</div>
                                    <div className="flex"><span className="text-content-tertiary">Status:</span><span className="ml-1 text-content-primary">{status.charAt(0).toUpperCase() + status.slice(1)}</span></div>
                                </div>
                                <div className="mt-3 flex flex-col xl:flex-row xl:flex-wrap 2xl:flex-nowrap">
                                    <div className="grid grid-cols-2 gap-3 xl:flex xl:gap-10 2xl:mr-7 2xl:flex-grow 2xl:justify-between 2xl:gap-4">
                                        <div>
                                            <div
                                                className="tv-lightweight-charts"
                                                style={{
                                                    overflow: 'hidden',
                                                    direction: 'ltr',
                                                    width: '88px',
                                                    height: '48px',
                                                    userSelect: 'none',
                                                    WebkitTapHighlightColor: 'transparent'
                                                }}
                                            >
                                                <MiniLineChart />
                                            </div>
                                        </div>
                                        <button className="group flex items-center border-none bg-transparent p-0 no-underline" type="button" data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
                                            <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                                                <div className="_button_4x09j_27 _size-extra-large_4x09j_62 _kind-with-border_4x09j_71" onClick={() => setIsShowModalCredentials(true, accountId)}>
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <g clip-path="url(#clip0_17_334)">
                                                            <path
                                                                d="M9.23676 12.6854L7.70405 7.23988C7.57944 6.80374 7.70405 6.34268 8.02804 6.0187L13.6978 0.348915C14.1713 -0.124606 14.9938 -0.124606 15.4548 0.348915L23.3302 8.2243C23.567 8.46106 23.6916 8.77259 23.6916 9.10904C23.6916 9.43303 23.5545 9.75702 23.3302 9.99378L17.6604 15.6636C17.4237 15.9003 17.0997 16.0249 16.7757 16.0249C16.6636 16.0249 16.5514 16.0125 16.4393 15.9751L11.0062 14.4424L7.00623 18.4424L8.3271 19.7632L6.57009 21.5203L5.23676 20.1994L4.52648 20.9097L5.84735 22.2305L4.09034 23.9875L1 20.9221L9.23676 12.6854ZM16.4143 13.3832L20.6885 9.10904L14.5826 2.99066L10.2959 7.2648L11.6417 12.0249L16.4143 13.3832Z"
                                                                fill="currentColor"
                                                            ></path>
                                                            <path
                                                                d="M15.3551 4.99689L18.6822 8.32399C19.0435 8.68536 19.0435 9.28349 18.6822 9.64486C18.4952 9.83178 18.2585 9.91901 18.0217 9.91901C17.785 9.91901 17.5482 9.83178 17.3613 9.64486L14.0342 6.31776C13.6728 5.95639 13.6728 5.35826 14.0342 4.99689C14.3956 4.63552 14.9937 4.62306 15.3551 4.99689Z"
                                                                fill="currentColor"
                                                            ></path>
                                                        </g>
                                                        <defs>
                                                            <clipPath id="clip0_17_334"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                                                        </defs>
                                                    </svg>
                                                </div>
                                            </div>
                                            <span className="ml-[15px] text-left text-body-medium text-content-primary">Credentials</span>
                                        </button>
                                        <a className="group flex items-center border-none bg-transparent p-0 no-underline" href={"/account-metrix/" + accountId} data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
                                            <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                                                <div className="_button_4x09j_27 _size-extra-large_4x09j_62 _kind-with-border_4x09j_71">
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <g clip-path="url(#clip0_6_2798)">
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
                                                </div>
                                            </div>
                                            <span className="ml-[15px] text-left text-body-medium text-content-primary">MetriX</span>
                                        </a>
                                        <a className="group flex items-center border-none bg-transparent p-0 no-underline" href={"/account-live-metrix/" + accountId} data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
                                            <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                                                <div className="_button_4x09j_27 _size-extra-large_4x09j_62 _kind-with-border_4x09j_71">
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <g clip-path="url(#clip0_17_335)">
                                                            <path
                                                                d="M20.2205 2.31902H15.1056L14.1985 0.650307C13.9843 0.257669 13.5559 0 13.0898 0H10.9103C10.4441 0 10.0158 0.257669 9.78901 0.650307L8.89451 2.31902H3.77954C1.70079 2.31902 0 3.97546 0 6V20.319C0 22.3436 1.70079 24 3.77954 24H20.2205C22.2993 24 24.0001 22.3436 24.0001 20.319V6C24.0001 3.97546 22.2993 2.31902 20.2205 2.31902ZM21.4804 20.3313C21.4804 21.0061 20.9134 21.5583 20.2205 21.5583H3.77954C3.08662 21.5583 2.51969 21.0061 2.51969 20.3313V6C2.51969 5.32515 3.08662 4.77301 3.77954 4.77301H20.2205C20.9134 4.77301 21.4804 5.32515 21.4804 6V20.3313Z"
                                                                fill="currentColor"
                                                            ></path>
                                                            <path d="M6.62686 10.1596H7.59695V15.313H9.19695V16.1719H6.62686V10.1596Z" fill="currentColor"></path>
                                                            <path d="M9.66309 10.1596H10.6332V16.1719H9.66309V10.1596Z" fill="currentColor"></path>
                                                            <path d="M12.7254 14.8222H12.7128L12.0829 10.1596H11.1002L12.0325 16.1719H13.3176L14.2624 10.1596H13.368L12.7254 14.8222Z" fill="currentColor"></path>
                                                            <path d="M17.3734 16.1719H14.7277V10.1596H17.3734V11.0185H15.6978V12.6014H17.0206V13.4603H15.6978V15.313H17.3734V16.1719Z" fill="currentColor"></path>
                                                        </g>
                                                        <defs>
                                                            <clipPath id="clip0_17_335"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                                                        </defs>
                                                    </svg>
                                                </div>
                                            </div>
                                            <span className="ml-[15px] text-left text-body-medium text-content-primary">Live MetriX</span>
                                        </a>
                                        <div className="pointer-events-none invisible">
                                            <button className="group flex items-center border-none bg-transparent p-0 no-underline" type="button" data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
                                                <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                                                    <div className="_button_4x09j_27 _size-extra-large_4x09j_62 _kind-with-border_4x09j_71">
                                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <g clip-path="url(#clip0_17_329)">
                                                                <path d="M8.52154 9.87731L7.22093 11.1779L11.0123 14.9693L17.7363 8.24541L16.4357 6.94479L11.0123 12.3681L8.52154 9.87731Z" fill="currentColor"></path>
                                                                <path
                                                                    d="M22.7423 2.07362H13.7117V1.22699C13.7117 0.552147 13.1595 0 12.4847 0C11.8098 0 11.2577 0.552147 11.2577 1.22699V2.07362H2.22699C1.55215 2.07362 1 2.62577 1 3.30061V17.9632C1 18.638 1.55215 19.1902 2.22699 19.1902H7.44172L4.12883 21.816C3.60123 22.2331 3.50307 23.0061 3.93252 23.5337C4.17791 23.8405 4.53374 24 4.90184 24C5.17178 24 5.44172 23.9141 5.66258 23.7301L11.2699 19.3006V22.773C11.2699 23.4479 11.8221 24 12.4969 24C13.1718 24 13.7239 23.4479 13.7239 22.773V19.3006L19.3313 23.7301C19.5521 23.9141 19.8221 24 20.092 24C20.4479 24 20.816 23.8405 21.0613 23.5337C21.4785 23.0061 21.3926 22.2331 20.865 21.816L17.5521 19.1902H22.7669C23.4417 19.1902 23.9939 18.638 23.9939 17.9632V3.30061C23.9693 2.62577 23.4172 2.07362 22.7423 2.07362ZM21.5153 16.7362H3.45399V4.52761H21.5153V16.7362Z"
                                                                    fill="currentColor"
                                                                ></path>
                                                            </g>
                                                            <defs>
                                                                <clipPath id="clip0_17_329"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                                                            </defs>
                                                        </svg>
                                                    </div>
                                                </div>
                                                <span className="ml-[15px] text-left text-body-medium text-content-primary">Analysis</span>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="mt-3 xl:ml-auto xl:w-full 2xl:mt-0 2xl:w-auto">
                                        <a href={"/account-live-metrix/" + accountId} className="_button_rcmwj_3 _size-large_rcmwj_242 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 whitespace-nowrap _fullWidth_rcmwj_278">
                                            Detail
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-3">
                                                <path d="M12.9039 12.0001L5.5 3.95122L8.21474 1L18.3334 12.0001L8.21484 23.0001L5.5001 20.0488L12.9039 12.0001Z" fill="currentColor"></path>
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                                <div className="mt-3 flex flex-wrap gap-3 md:grid md:grid-cols-3">
                                    <div data-testid="today-profit-card" className="flex-grow max-md:order-2 max-md:w-full">
                                        <div className="align-center mb-2 flex items-center gap-2" data-testid="label">
                                            <span className="truncate text-labels-medium text-content-secondary">Today's profit</span>
                                            <Tooltip title="Today's profit is calculated based on the current balance and the previous day's balance.">
                                                <span className="text-content-secondary" data-state="closed">
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <g clip-path="url(#clip0_17_307)">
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
                                            </Tooltip>
                                        </div>
                                        <div
                                            className={`rounded-1 flex items-center justify-center overflow-hidden px-4 py-3 text-center text-labels-medium min-h-14
                                                ${Number(listData?.profit) > 0
                                                    ? 'text-functional-success bg-symbol-badge-success-opacity'
                                                    : Number(listData?.profit) < 0
                                                        ? 'text-functional-danger bg-symbol-badge-danger-opacity'
                                                        : 'text-functional-warning bg-symbol-badge-warning-opacity'
                                                }`}
                                            data-sentry-component="BalanceNumber"
                                            data-sentry-source-file="BalanceNumber.tsx"
                                        >
                                            
                                            <span>{Number(listData?.profit).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " " + currency}</span>
                                        </div>
                                    </div>
                                    <div data-testid="equity-card" className="flex-grow max-md:max-w-1/2 max-md:flex-1">
                                        <div className="align-center mb-2 flex items-center gap-2" data-testid="label">
                                            <span className="truncate text-labels-medium text-content-secondary">Equity</span>
                                            <Tooltip title="Equity is the total value of your account, including both realized and unrealized profits and losses.">
                                                <span className="text-content-secondary">
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <g clip-path="url(#clip0_17_307)">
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
                                            </Tooltip>
                                        </div>
                                        <div
                                            className={`rounded-1 flex items-center justify-center overflow-hidden px-4 py-3 text-center text-labels-medium min-h-14
                                                ${Number(listData?.equity) > 0
                                                    ? 'text-functional-success bg-symbol-badge-success-opacity'
                                                    : Number(listData?.equity) < 0
                                                        ? 'text-functional-danger bg-symbol-badge-danger-opacity'
                                                        : 'text-functional-warning bg-symbol-badge-warning-opacity'
                                                }`}
                                            data-sentry-component="BalanceNumber"
                                            data-sentry-source-file="BalanceNumber.tsx"
                                        >
                                            {listData && <span>{Number(listData.equity).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " " + currency}</span>}
                                        </div>
                                    </div>
                                    <div data-testid="unrealized-pnl-card" className="flex-grow max-md:max-w-1/2 max-md:flex-1">
                                        <div className="align-center mb-2 flex items-center gap-2" data-testid="label">
                                            <span className="truncate text-labels-medium text-content-secondary">Unrealized PnL</span>
                                            <Tooltip title="Unrealized PnL (Profit and Loss) represents the potential profit or loss of your open positions. It is calculated based on the current market price of your assets compared to their purchase price.">
                                                <span className="text-content-secondary">
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <g clip-path="url(#clip0_17_307)">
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
                                            </Tooltip>
                                        </div>
                                        <div
                                            className={`rounded-1 flex items-center justify-center overflow-hidden px-4 py-3 text-center text-labels-medium min-h-14
                                                ${Number(listData?.profit) > 0
                                                    ? 'text-functional-success bg-symbol-badge-success-opacity'
                                                    : Number(listData?.profit) < 0
                                                        ? 'text-functional-danger bg-symbol-badge-danger-opacity'
                                                        : 'text-functional-warning bg-symbol-badge-warning-opacity'
                                                }`}
                                            data-sentry-component="BalanceNumber"
                                            data-sentry-source-file="BalanceNumber.tsx"
                                        >
                                            {listData?.positions.length > 0 && <span>{Number(listData?.profit).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })  + " " + currency}</span>}
                                            {!listData?.positions.length && <span>No result</span>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
    )

}

export default AccountDetail;