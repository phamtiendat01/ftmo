import { Alert, Button, Flex, Modal, Popconfirm, Tooltip } from "antd";
import React, { useEffect, useState } from 'react';
import MiniLineChart from "./../../pages/Dashboard/AccountsOverview/MiniLineChart"
import "./styles.scss";
import { mixDelV2, mixGetV1, mixGetV2, mixPostV1 } from "services/mixin";
import { CloudUploadOutlined, DeleteOutlined, DownloadOutlined, FileExcelOutlined, InboxOutlined } from '@ant-design/icons';
import type { UploadProps } from 'antd';
import { message, Upload, Select } from 'antd';
import { EditAccount } from "./credentialsModal";
import { toast } from "react-toastify";
import { API_URL, API_URL_v2 } from "env";
import Marquee from 'react-fast-marquee';
import axios from 'axios'
import TelegramButton from "./TelegramButton";
import { Link } from "react-router-dom";
const { Dragger } = Upload;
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
        broker: string;
    }
    currency?: string;
    visible: boolean;
    setVisible: (value: boolean) => void;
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
    alarm: {
        positions: {
            position_id: string
            msg: string
            volume: string
            reason: string
        }[],
        orders: {
            order_id: string
            msg: string
            volume: string
            reason: string
        }[]
    }
    net_profit_today?: string
}
interface listData2Prop {
    net_profit_today: string
    start_time: string
    equity_analysis: any
    today_balance: number
    sum_net_profit: number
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
    visible,
    setVisible,
    setIsShowModalCredentials,
    deleteAccount,
}) => {
    const [listData, setListData] = useState<listDataProp>({
        login_id: "",
        extra_id: "",
        equity: "",
        balance: "",
        profit: "",
        time: "",
        orders: [],
        positions: [],
        alarm: { positions: [], orders: [] },
    })
    const [listData2, setListData2] = useState<any>({
        start_time: "",
        net_profit_today: "",
    })
    const [countSecond, setCountSecond] = useState<number>(11)
    const [openModal, setOpenModal] = useState(false);
    const [selectModalOption, setSelectModalOption] = useState<string>('MT5');
    const [editModal, setEditModal] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [isImport, setIsImport] = useState<boolean>(false)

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
        const res = await mixGetV1(`/api/v1/live-trading?account_number=${accountId}`)
        const res3 = await mixGetV1(`/api/v1/be/trade-history/reports?account_number=${accountId}`)
        // const res2 = await mixGetV2(`/${platform?.toLocaleLowerCase().replace('4', '5')}/page/metrix?account_number=${accountId}`)

        if (res.status && res3.success) {
            setListData({
                login_id: res.data.login_id,
                extra_id: res.data.extra_id,
                equity: res.data.equity,
                balance: res.data.balance,
                profit: res.data.profit,
                time: formatDateTime(res.data.time),
                orders: res.data.orders || [],
                positions: res.data.positions || [],
                alarm: res.alarm || []
            })

            setListData2(res3.data)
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


    const props: UploadProps = {
        name: 'file',
        multiple: false,
        action: '',
        onChange(info) {
            const { status } = info.file;
            if (status !== 'uploading') {
                console.log(info.file, info.fileList);
            }
            if (status === 'done') {
                message.success(`${info.file.name} file uploaded successfully.`);
            } else if (status === 'error') {
                message.error(`${info.file.name} file upload failed.`);
            }
        },
        onDrop(e) {
            console.log('Dropped files', e.dataTransfer.files);
        },
    };

    async function onEditAccount({ accountId, nickName, balanceSize, platform, broker }: { accountId: string, nickName: string, balanceSize: number, platform: string, broker: string }) {
        try {
            if (!accountId || !nickName || !balanceSize || !platform || !broker) {
                toast.error('Please fill all fields', {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                });
                return;
            }
            // if (isNaN(balanceSize) || balanceSize <= 0) {
            //     toast.error('Balance size must be a positive number', {
            //         position: "top-right",
            //         autoClose: 5000,
            //         hideProgressBar: false,
            //         closeOnClick: false,
            //         pauseOnHover: true,
            //         draggable: true,
            //         progress: undefined,
            //         theme: "light",
            //     });
            //     return;
            // }
            const updateInfo = await fetch(API_URL + `/api/v1/be/trade_account/${accountId}?nickname=${nickName}&balance_size=${balanceSize}&broker=${broker}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem('token')}`,
                    },
                }
            )
            const updateBotPlatform = await fetch(API_URL_v2 + `/terminal-accounts`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    account_number: accountId,
                    broker: broker,
                    balance_size: balanceSize,
                    nickname: nickName
                })
            })
            if (updateInfo.status) {
                toast.success('Updated account information successfully. Wait 10s for new data', {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                });

            } else {
                toast.error('There is an error at lumir service !', {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                });
            }
        } catch (error) {
            console.error('Error updating account:', error);
            toast.error('There was an error updating the account', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
        }

    }

    const tradeHistoryImport = async (): Promise<void> => {
        setIsImport(true)
        if (!file || accountId === null) {
            message.error('Vui lòng chọn file và nhập mã tài khoản.');
            return;
        }

        const authToken = localStorage.getItem('token');

        if (!authToken) {
            message.error('Không tìm thấy token xác thực. Vui lòng đăng nhập lại.');
            return;
        }

        const formData = new FormData();
        formData.append('excel_file', file);
        formData.append('account_number', accountId);

        try {
            const response = await axios.post(
                'https://ftmo-api-dev.buso.asia/api/v1/be/trade-history/import',
                formData,
                {
                    headers: {
                        'Authorization': `Bearer ${authToken}`,
                    },
                }
            );

            setOpenModal(false);
            message.success('File đã được upload thành công.');
            setIsImport(false)
        } catch (error: unknown) {
            console.error('Lỗi khi upload file:', error);

            if (axios.isAxiosError(error)) {
                if (error.response) {
                    if (error.response.status === 401 || error.response.status === 403) {
                        message.error('Token không hợp lệ hoặc đã hết hạn. Vui lòng đăng nhập lại.');
                    } else {
                        const errorMessage = (error.response.data as { message?: string })?.message || 'Có lỗi xảy ra từ server.';
                        message.error(errorMessage);
                    }
                } else if (error.request) {
                    message.error('Không thể kết nối đến server. Vui lòng kiểm tra lại kết nối mạng.');
                } else {
                    message.error('Lỗi khi gửi request.');
                }
            } else {
                message.error('Đã xảy ra lỗi không xác định.');
            }

            setIsImport(false)
        }
    }

    return (
        <div className="flex flex-col">
            {
                listData?.alarm && listData?.alarm?.positions?.length > 0 ? (
                    <>
                        <Alert
                            message={
                                <Marquee
                                    speed={20}
                                    pauseOnHover gradient={false}>
                                    {listData.alarm.positions.map((item, index) => (
                                        <span key={index} className="text-content-secondary text-body-medium">
                                            <span key={index} className="text-content-primary px-1">
                                                {item.msg} - Volume: {item.volume}
                                            </span>
                                        </span>
                                    ))}
                                </Marquee>
                            }
                            type="warning"
                            showIcon
                            className="w-full text-content-secondary text-body-medium !m-0 border-none !rounded-b-none"
                            style={{ marginBottom: '10px' }}
                        />
                    </>
                ) : (
                    null
                )
            }
            <Modal
                style={{
                    top: '5vh',
                    maxHeight: '90vh',
                }}
                title={
                    <div className="flex items-center justify-between">
                        <span className="text-lg font-semibold">
                            Import Trade History - {accountId}
                        </span>
                    </div>
                }
                width={600}
                open={openModal}
                onOk={() => {
                    if (!isImport) setOpenModal(false); // chỉ cho đóng khi chưa import
                }}
                confirmLoading={false}
                onCancel={() => {
                    if (!isImport) setOpenModal(false); // chặn đóng khi isImport = true
                }}
                closable={!isImport} // ẩn nút X nếu đang import
                maskClosable={!isImport} // chặn click ra ngoài để đóng modal
                keyboard={!isImport} // chặn phím ESC
                footer={[
                    <Button
                        size="large"
                        className="!bg-transparent !text-content-secondary hover:!bg-transparent hover:!text-content-primary"
                        key="cancel"
                        onClick={() => {
                            if (!isImport) setOpenModal(false); // chặn nút Cancel
                        }}
                    >
                        Cancel
                    </Button>,
                    <Button
                        className="relative"
                        key="submit"
                        size="large"
                        type="primary"
                        style={{
                            cursor: isImport ? 'not-allowed' : 'pointer',
                            pointerEvents: isImport ? 'none' : 'all',
                            opacity: isImport ? '0.3' : '1',
                        }}
                        icon={<CloudUploadOutlined />}
                        disabled={!file || !selectModalOption}
                        onClick={() => {
                            tradeHistoryImport();
                        }}
                    >
                        <span>Import Data</span>
                        {isImport && <svg className="w-7 h-7 absolute" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><linearGradient id="a11"><stop offset="0" stop-color="#000000" stop-opacity="0"></stop><stop offset="1" stop-color="#000000"></stop></linearGradient><circle fill="none" stroke="url(#a11)" stroke-width="15" stroke-linecap="round" stroke-dasharray="0 44 0 44 0 44 0 44 0 360" cx="100" cy="100" r="70" transform-origin="center"><animateTransform type="rotate" attributeName="transform" calcMode="discrete" dur="1" values="360;324;288;252;216;180;144;108;72;36" repeatCount="indefinite"></animateTransform></circle></svg>}
                    </Button>,
                ]}
            >
                <div className="flex flex-col overflow-y-auto max-h-[620px]">

                    <p className="text-sm font-semibold mb-1">
                        Select Trading Platform
                    </p>
                    <Select
                        className="w-full mb-3 custom-select-2"
                        size="large"
                        placeholder="Select platform"
                        optionFilterProp="label"
                        value={selectModalOption}
                        onChange={(value) => {
                            setSelectModalOption(value);
                        }}
                        options={[
                            {
                                value: 'MT5',
                                label: 'MT5',
                            },
                            {
                                value: 'MT4',
                                label: 'MT4',
                            },
                            {
                                value: 'cTrader',
                                label: 'cTrader',
                            },
                            {
                                value: 'TradingView',
                                label: 'TradingView',
                            }
                        ]}
                    />
                    <div className="mb-3 border rounded-[8px] border-dashed border-border-secondary p-3">

                        <span className="flex flex-row gap-2 items-center mb-3">
                            <DownloadOutlined size={18} />
                            <p className="font-medium m-0 ">
                                Tải Template Excel
                            </p>
                        </span>

                        <p className="text-sm font-light mb-2">
                            Tải template Excel phù hợp với sàn trading để đảm bảo định dạng đúng
                        </p>
                        <div className="flex flex-row flex-wrap gap-3 items-center">
                            <Button
                                onClick={() => {
                                    window.open('/file/template_excel.xlsx', '_blank');
                                }}
                                icon={<FileExcelOutlined />} color="blue" variant="outlined">
                                MT4 Template
                            </Button>
                            <Button
                                onClick={() => {
                                    window.open('/file/template_excel.xlsx5', '_blank');
                                }}
                                icon={<FileExcelOutlined />} color="green" variant="outlined">
                                MT5 Template
                            </Button>
                            <Button
                                onClick={() => {
                                    window.open('/file/template_excel.xlsx', '_blank');
                                }}
                                icon={<FileExcelOutlined />} color="purple" variant="outlined">
                                cTrader Template
                            </Button>
                        </div>
                    </div>

                    <p className="text-sm  mb-1">
                        Select the Excel file
                    </p>
                    <Dragger {...props}
                        maxCount={1}
                        accept=".xlsx, .xls, .csv"
                        beforeUpload={(file) => {
                            setFile(file);
                            return false; // Prevent automatic upload
                        }}
                        customRequest={({ file, onSuccess }) => {
                            // Handle the file upload here
                            console.log('File ready for upload:', file);
                            // Simulate a successful upload
                            setTimeout(() => {

                                message.success(`${file.toString()} file uploaded successfully.`);
                            }, 1000);
                        }}
                        data-testid="upload-dragger">
                        <p className="ant-upload-drag-icon">
                            <CloudUploadOutlined />
                        </p>
                        <p className="ant-upload-text font-normal">Click or drag file to this area to upload</p>
                    </Dragger>
                    <div className="mt-[20px] bg-orange-50 border border-orange-200 rounded-md p-4 text-sm text-orange-900">
                        <div className="flex items-center gap-2 font-semibold mb-2">
                            <svg
                                className="w-4 h-4 text-orange-500"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M18 10c0 4.418-3.582 8-8 8s-8-3.582-8-8 3.582-8 8-8 8 3.582 8 8zm-8-3a1 1 0 011 1v2a1 1 0 11-2 0V8a1 1 0 011-1zm0 6a1 1 0 100 2 1 1 0 000-2z"
                                    clipRule="evenodd"
                                />
                            </svg>
                            <span>Import Guide</span>
                        </div>
                        <ol className="list-decimal pl-5 space-y-1">
                            <li>Select the trading platform that matches your Excel file</li>
                            <li>Download the corresponding Excel template for format reference</li>
                            <li>
                                Make sure the Excel file includes the required columns:{" "}
                                <span className="font-medium text-orange-700">
                                    Ticket, Symbol, Type, Lots, Open Time, Close Time, Open Price, Close Price, Profit
                                </span>
                            </li>
                            <li>Select the Excel file and click "Import Data"</li>
                            <li>The system will automatically read and import the trade orders into your account</li>
                        </ol>
                    </div>
                </div>
            </Modal>
            <div className="relative overflow-hidden bg-background-secondary p-3 sm:p-6">
                <div className="relative">
                    <div className="flex justify-between w-full">
                        <div className="w-[80%]">
                            <div className="flex gap-2">
                                <div className="flex flex-row gap-2 w-full">
                                    <div className="flex w-fit items-center gap-2">
                                        <p className="m-0 p-2 bg-background-primary rounded-full text-content-secondary w-8 h-8 flex items-center justify-center cts-p-theme-dark">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256"><path d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z"></path></svg>
                                        </p>
                                        {user && user.userName ? (
                                            <span className="text-content-primary text-headings-h6">
                                                {user.userName}
                                            </span>
                                        ) : (
                                            <span className="text-content-primary text-headings-h6">Unknown User</span>
                                        )}
                                        <span className="text-content-secondary text-body-medium"> | </span>
                                        <span className="text-content-secondary text-body-medium">#{platform?.toUpperCase()}</span>
                                    </div>



                                </div>
                            </div>
                            <div className="mt-1 flex">
                                <span className="text-body-large text-content-secondary">Login:</span>
                                <h6 className="mb-0 ml-2.5 text-headings-h6 text-content-primary cursor-pointer" onClick={() => setIsShowModalCredentials(true, accountId)}>{accountId}</h6>
                            </div>
                        </div>
                        <div className=" flex flex-col pr-2 justify-start items-center">
                            <div className="flex" onClick={() => setVisible(!visible)}>
                                <span className="mr-3 text-body-large text-content-tertiary max-sm:hidden">Visible</span>
                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked={visible}
                                    data-state={visible ? 'checked' : 'unchecked'}
                                    value="on"
                                    className="w-[48px] h-[24px] group relative m-0 flex rounded-full border border-solid border-border-secondary bg-background-primary px-[6px] py-[1px] data-[disabled]:pointer-events-none data-[disabled]:opacity-25"
                                >
                                    <span
                                        data-state={visible ? 'checked' : 'unchecked'}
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
                            <div className="flex flex-row items-center">
                                <Modal
                                    title={`Edit Account ${accountId}`}
                                    open={editModal}
                                    onOk={() => setEditModal(false)}
                                    onCancel={() => setEditModal(false)}
                                    width={600}
                                    footer={null}
                                    zIndex={1000}

                                >
                                    <EditAccount
                                        onClose={() => setEditModal(false)}
                                        onSave={(value) => {
                                            const { accountId, nickName, balanceSize, platform, broker } = value;
                                            onEditAccount({ accountId, nickName, balanceSize, platform, broker });
                                            setEditModal(false);
                                        }}
                                        account={{
                                            accountId: accountId,
                                            nickName: user?.userName || "Unknown User",
                                            balanceSize: Number(listData?.balance) || 0,
                                            platform: platform || "Unknown Platform",
                                            broker: user?.broker || "Unknown Broker"
                                        }}
                                    />
                                </Modal>
                                <Tooltip title={`Edit Account: ${accountId}`}>
                                    <button className="px-4 py-2 border rounded mt-3 text-sm ml-3 border-blue-500 text-blue-500" type="button" onClick={() => setEditModal(true)}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#002aff" viewBox="0 0 256 256"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"></path></svg>
                                    </button>
                                </Tooltip>

                                <Popconfirm
                                    title="Delete Account"
                                    description="Are you sure to delete this account?"
                                    onConfirm={() => deleteAccount(idAccount)}
                                    onCancel={() => { }}
                                    okText="Yes"
                                    cancelText="No"
                                >
                                    <Tooltip title={`Delete Account: ${accountId}`}>
                                        <button className="px-4 py-2 border rounded mt-3 text-sm ml-3 border-red-500 text-red-500" type="button">
                                            <DeleteOutlined size={32} />
                                        </button>
                                    </Tooltip>
                                </Popconfirm>
                            </div>
                        </div>
                    </div>
                </div>
                {visible && (
                    <div className="relative mt-3">
                        <div className="h-px bg-separators-primary" data-sentry-component="Separator" data-sentry-source-file="Separator.tsx"></div>
                        <div className="mt-3">
                            <div className="flex flex-wrap items-center gap-3 text-body-medium sm:gap-8">
                                <div className="flex">
                                    <span className="text-content-tertiary">Balance:</span><span className="ml-1 text-content-primary"><span>${Number(listData2?.today_balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ' + currency}</span></span>
                                </div>
                                <div className="flex"><span className="text-content-tertiary">Start:</span>
                                    {listData2 && (
                                        <span className="ml-1 text-content-primary">
                                            {listData2?.start_time
                                                ? (() => {
                                                    const date = new Date(listData2.start_time);
                                                    const day = date.getDate().toString().padStart(2, '0');
                                                    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                                                        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
                                                    const month = monthNames[date.getMonth()];
                                                    const year = date.getFullYear();

                                                    return `${day} ${month} ${year}`;
                                                })()
                                                : 'N/A'}
                                        </span>
                                    )}
                                </div><div className="flex"><span className="text-content-tertiary">Status:</span><span className="ml-1 text-content-primary">{status.charAt(0).toUpperCase() + status.slice(1)}</span></div>
                            </div>
                            <div className="mt-3 flex flex-col xl:flex-row xl:flex-wrap 2xl:flex-nowrap">
                                <div className="grid grid-cols-2 gap-3 xl:flex xl:gap-10 2xl:mr-7 2xl:flex-grow 2xl:justify-between 2xl:gap-4">
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center'
                                    }}>
                                        <div
                                            className="tv-lightweight-charts"
                                            style={{
                                                overflow: 'hidden',
                                                direction: 'ltr',
                                                width: '88px',
                                                height: '48px',
                                                userSelect: 'none',
                                                WebkitTapHighlightColor: 'transparent',
                                                display: 'flex',
                                                alignItems: 'center'
                                            }}
                                        >
                                            <MiniLineChart />
                                        </div>
                                    </div>
                                    <Link to={`/behavioral-performance/${accountId}`} className="group flex items-center border-none bg-transparent p-0 no-underline" type="button" data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
                                        <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                                            <div className="_button_4x09j_27 _size-extra-large_4x09j_62 _kind-with-border_4x09j_71">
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
                                        <span className="ml-[15px] text-left text-body-medium text-content-primary">Behavioral Performance</span>
                                    </Link>
                                    <a className="group flex items-center border-none bg-transparent p-0 no-underline" href={platform + "/account-metrix/" + accountId} data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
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
                                    <a className="group flex items-center border-none bg-transparent p-0 no-underline" href={platform + "/account-live-metrix/" + accountId} data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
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
                                    <a className="group flex items-center border-none bg-transparent p-0 no-underline cursor-pointer" onClick={() => setOpenModal(true)} data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
                                        <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                                            <div className="_button_4x09j_27 _size-extra-large_4x09j_62 _kind-with-border_4x09j_71">
                                                +
                                            </div>
                                        </div>
                                        <span className="ml-[15px] text-left text-body-medium text-content-primary">Import Data</span>
                                    </a>
                                </div>
                            </div>
                            <div className="flex flex-col mt-3">
                                <div className="mt-3 xl:ml-auto xl:w-full 2xl:mt-0 2xl:w-full">
                                    <a href={platform + "/account-live-metrix/" + accountId} className="_button_rcmwj_3 _size-large_rcmwj_242 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 whitespace-nowrap _fullWidth_rcmwj_278">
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
                                                ${(() => {
                                                    if (!listData2?.daily_summary || listData2.daily_summary.length < 2) {
                                                        return Number(listData2?.sum_net_profit) > 0
                                                            ? 'text-functional-success bg-symbol-badge-success-opacity'
                                                            : Number(listData2?.sum_net_profit) < 0
                                                                ? 'text-functional-danger bg-symbol-badge-danger-opacity'
                                                                : 'text-functional-warning bg-symbol-badge-warning-opacity';
                                                    }
                                                    
                                                    const today = new Date().toISOString().split('T')[0];
                                                    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
                                                    
                                                    const todayData = listData2.daily_summary.find((item: any) => item.date === today);
                                                    const yesterdayData = listData2.daily_summary.find((item: any) => item.date === yesterday);
                                                    
                                                    if (!todayData || !yesterdayData) {
                                                        return Number(listData2?.sum_net_profit) > 0
                                                            ? 'text-functional-success bg-symbol-badge-success-opacity'
                                                            : Number(listData2?.sum_net_profit) < 0
                                                                ? 'text-functional-danger bg-symbol-badge-danger-opacity'
                                                                : 'text-functional-warning bg-symbol-badge-warning-opacity';
                                                    }
                                                    
                                                    const todayResult = Number(todayData.result);
                                                    const yesterdayResult = Number(yesterdayData.result);
                                                    const difference = todayResult - yesterdayResult;
                                                    
                                                    return difference > 0
                                                        ? 'text-functional-success bg-symbol-badge-success-opacity'
                                                        : difference < 0
                                                            ? 'text-functional-danger bg-symbol-badge-danger-opacity'
                                                            : 'text-functional-warning bg-symbol-badge-warning-opacity';
                                                })()}`}
                                        data-sentry-component="BalanceNumber"
                                        data-sentry-source-file="BalanceNumber.tsx"
                                    >

                                        {(() => {
                                            if (!listData2?.daily_summary || listData2.daily_summary.length < 2) {
                                                return listData2.sum_net_profit ? 
                                                    <span>{Number(listData2?.sum_net_profit).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " " + currency}</span> :
                                                    <span>No result</span>;
                                            }
                                            
                                            const today = new Date().toISOString().split('T')[0];
                                            const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
                                            
                                            const todayData = listData2.daily_summary.find((item: any) => item.date === today);
                                            const yesterdayData = listData2.daily_summary.find((item: any) => item.date === yesterday);
                                            
                                            if (!todayData || !yesterdayData) {
                                                    return <span>0 {currency}</span>;
                                            }
                                            
                                            const todayResult = Number(todayData.result);
                                            const yesterdayResult = Number(yesterdayData.result);
                                            const difference = todayResult - yesterdayResult;
                                            
                                            return <span>{difference.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " " + currency}</span>;
                                        })()}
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
                                    {listData2 && listData2?.today_balance && <div
                                        className={`rounded-1 flex items-center justify-center overflow-hidden px-4 py-3 text-center text-labels-medium min-h-14
                                                ${listData2?.today_balance ? Number(listData2?.today_balance) > 0
                                                ? 'text-functional-success bg-symbol-badge-success-opacity'
                                                : Number(listData2?.today_balance) < 0 ? 'text-functional-danger bg-symbol-badge-danger-opacity' : 'text-functional-warning bg-symbol-badge-warning-opacity'
                                                : 'text-functional-success bg-symbol-badge-success-opacity'
                                            }`}
                                        data-sentry-component="BalanceNumber"
                                        data-sentry-source-file="BalanceNumber.tsx"
                                    >
                                        {listData2 && <span>{listData2.today_balance ? Number(listData2.today_balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " " + currency : 0}</span>}
                                    </div>}

                                    {listData2 && !listData2?.today_balance && <div
                                        className={`rounded-1 flex items-center justify-center overflow-hidden px-4 py-3 text-center text-labels-medium min-h-14 text-functional-success bg-symbol-badge-success-opacity`}
                                        data-sentry-component="BalanceNumber"
                                        data-sentry-source-file="BalanceNumber.tsx"
                                    >
                                        {listData2 && <span>No result</span>}
                                    </div>}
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
                                    {listData2 && <div
                                        className={`rounded-1 flex items-center justify-center overflow-hidden px-4 py-3 text-center text-labels-medium min-h-14
                                                ${Number(listData2?.equity_analysis?.final_balance) > 0
                                                ? 'text-functional-success bg-symbol-badge-success-opacity'
                                                : Number(listData2?.equity_analysis?.final_balance) < 0
                                                    ? 'text-functional-danger bg-symbol-badge-danger-opacity'
                                                    : 'text-functional-warning bg-symbol-badge-warning-opacity'
                                            }`}
                                        data-sentry-component="BalanceNumber"
                                        data-sentry-source-file="BalanceNumber.tsx"
                                    >
                                        {listData2?.equity_analysis?.final_balance && (
                                            <span>
                                                {Number(listData2?.equity_analysis?.final_balance).toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2,
                                                }) + " " + currency}
                                            </span>
                                        )}

                                        {!listData2?.equity_analysis?.final_balance && <span>No result</span>}
                                    </div>}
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