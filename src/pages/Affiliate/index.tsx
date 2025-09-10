import { Button } from "antd";
import Layout from "Layout";
import { ArrowDown, ArrowDownToLine, Search } from "lucide-react";
import { useState } from "react";

const Affiliate: React.FC = () => {
    const invitedCount = 98;
    const milestones = [0, 5, 25, 50, 100];
    const progress = Math.max(0, invitedCount);
    const totalWidth = 75;

    const calculateProgressWidth = () => {
        if (progress >= milestones[milestones.length - 1]) {
            return `${totalWidth}%`;
        }

        const milestoneIndices = milestones.map((m, i) => ({ value: m, index: i }));
        const currentMilestone =
            milestoneIndices.find((m) => m.value >= progress) ||
            milestoneIndices[milestones.length - 1];
        const prevMilestone =
            milestoneIndices[currentMilestone.index - 1] || { value: 0, index: 0 };

        const segmentCount = milestones.length - 1;
        const baseWidthPerSegment = totalWidth / segmentCount;
        const progressInSegment =
            (progress - prevMilestone.value) /
            (currentMilestone.value - prevMilestone.value);
        const widthOffset = (prevMilestone.index / segmentCount) * totalWidth;
        const segmentProgressWidth = progressInSegment * baseWidthPerSegment;

        return `${widthOffset + segmentProgressWidth}%`;
    };

    const progressWidth = calculateProgressWidth();

    // Dữ liệu bảng
    const tableData = [
        { id: "#4827", user: "Binh Do", status: "Monthly", daysLeft: "1" },
        { id: "#4826", user: "Nguyen Van A", status: "Yearly", daysLeft: "2" },
        { id: "#4825", user: "Tran Thi B", status: "Monthly", daysLeft: "2" },
        { id: "#4824", user: "Duong Van C", status: "Yearly", daysLeft: "15" },
        { id: "#4823", user: "Dao Cong D", status: "Free", daysLeft: "N/A" },
    ];

    // Quản lý state isOpen cho từng hàng
    const [openDropdownIndex, setOpenDropdownIndex] = useState<number | null>(null);

    return (
        <Layout>
            <div className="text-white min-h-screen p-4 max-md:p-2">
                <div className="flex max-md:flex-col justify-between items-center mb-4 max-md:mb-2">
                    <h1 className="text-2xl max-md:text-xl font-bold mb-4 max-md:mb-2 whitespace-nowrap">Invite, Earn and Grow</h1>
                    <div className="flex gap-1">
                        <button type="button" className="btn-primary btn">
                            Marketing Assets
                        </button>
                        <button type="button" className="btn-primary btn">
                            Affiliate Policies
                        </button>
                    </div>
                </div>
                <div className="grid grid-cols-1 max-md:grid-cols-1 gap-4 max-md:gap-2">
                    <div className="portlet">
                        <h2 className="text-lg max-md:text-base font-semibold mb-2 max-md:mb-1">Referral Code</h2>
                        <p className="text-gray-500 mb-2 max-md:mb-1 text-sm max-md:text-xs">
                            Invites others through this referral code and start earning commissions.
                        </p>
                        <div className="flex items-center gap-2">
                            <input
                                type="text"
                                value="A271648"
                                readOnly
                                className="bg-[#f4f4f4] text-black py-2 max-md:py-1 px-3 max-md:px-2 rounded-l-lg w-full max-md:w-auto flex-1"
                            />
                            <button className="btn-primary btn">Copy</button>
                        </div>
                    </div>
                    <div className="portlet">
                        <h2 className="text-lg max-md:text-base font-semibold mb-2 max-md:mb-1">Share The Referral Link</h2>
                        <p className="text-gray-400 mb-2 max-md:mb-1 text-sm max-md:text-xs">
                            You can also share your referral link by copying and sending it to your
                            friends or sharing it on social media.
                        </p>
                        <div className="flex items-center gap-2">
                            <input
                                type="text"
                                value="A271648"
                                readOnly
                                className="bg-[#f4f4f4] text-black py-2 max-md:py-1 px-3 max-md:px-2 rounded-l-lg w-full max-md:w-auto flex-1"
                            />
                            <button className="btn-primary btn">Copy</button>
                        </div>
                    </div>
                </div>
                <div className="portlet mt-6 max-md:mt-4">
                    <h2 className="text-xl font-semibold mb-2 max-md:text-lg max-md:mb-1">
                        Earn more by inviting more people
                    </h2>
                    <p className="text-gray-400 mb-2 max-md:text-sm max-md:mb-1">
                        The more people you bring on board, the greater your earnings. It’s that
                        simple!
                    </p>
                    <div className="w-full h-6 max-md:h-4 relative">
                        <span className="flex text-white text-sm font-semibold ml-2 max-md:ml-1 max-md:text-xs z-20">
                            Invited ({invitedCount})
                        </span>
                        <div className="absolute top-0 left-0 w-[80%] h-6 max-md:h-4 flex justify-between items-center z-10 px-1 max-md:px-0.5">
                            <span className="w-8 max-md:w-5 h-8 max-md:h-5 bg-[#efefef] rounded-full"></span>
                            <span className="w-8 max-md:w-5 h-8 max-md:h-5 bg-[#efefef] rounded-full"></span>
                            <span className="w-8 max-md:w-5 h-8 max-md:h-5 bg-[#efefef] rounded-full"></span>
                            <span className="w-8 max-md:w-5 h-8 max-md:h-5 bg-[#efefef] rounded-full"></span>
                            <span className="w-8 max-md:w-5 h-8 max-md:h-5 bg-[#efefef] rounded-full"></span>
                        </div>
                        <div className="absolute top-0 left-0 w-[80%] h-6 max-md:h-4 flex justify-between items-center z-20 px-1 max-md:px-0.5">
                            <div className="flex items-center justify-center w-8 max-md:w-5 h-8 max-md:h-5">
                                <span
                                    className={`w-6 max-md:w-3 h-6 max-md:h-3 rounded-full ${progress >= milestones[0] ? "bg-[#E9B460]" : "bg-transparent"
                                        }`}
                                ></span>
                            </div>
                            <div className="flex items-center justify-center w-8 max-md:w-5 h-8 max-md:h-5">
                                <span
                                    className={`w-6 max-md:w-3 h-6 max-md:h-3 rounded-full ${progress >= milestones[1] ? "bg-[#E9B460]" : "bg-transparent"
                                        }`}
                                ></span>
                            </div>
                            <div className="flex items-center justify-center w-8 max-md:w-5 h-8 max-md:h-5">
                                <span
                                    className={`w-6 max-md:w-3 h-6 max-md:h-3 rounded-full ${progress >= milestones[2] ? "bg-[#E9B460]" : "bg-transparent"
                                        }`}
                                ></span>
                            </div>
                            <div className="flex items-center justify-center w-8 max-md:w-5 h-8 max-md:h-5">
                                <span
                                    className={`w-6 max-md:w-3 h-6 max-md:h-3 rounded-full ${progress >= milestones[3] ? "bg-[#E9B460]" : "bg-transparent"
                                        }`}
                                ></span>
                            </div>
                            <div className="flex items-center justify-center w-8 max-md:w-5 h-8 max-md:h-5">
                                <span
                                    className={`w-6 max-md:w-3 h-6 max-md:h-3 rounded-full ${progress >= milestones[4] ? "bg-[#E9B460]" : "bg-transparent"
                                        }`}
                                ></span>
                            </div>
                        </div>
                        <div className="absolute top-1.5 max-md:top-1 left-4 w-[calc(100%-8px)] h-3.5 max-md:h-2 bg-[#efefef] z-10 rounded-r-lg"></div>
                        <div
                            className="absolute top-2.5 max-md:top-1.5 left-4 h-1.5 max-md:h-1 bg-[#E9B460] z-15 rounded-r-lg"
                            style={{
                                width:
                                    window.innerWidth <= 767
                                        ? `calc(${progressWidth} - 5%)`
                                        : window.innerWidth <= 1024
                                            ? `calc(${progressWidth} - 2%)`
                                            : progressWidth,
                            }}
                        ></div>
                    </div>
                    <div className="flex w-[80%] justify-between text-gray-400 text-sm max-md:text-xs mt-2 max-md:mt-1 px-1 max-md:px-0.5">
                        <span>0</span>
                        <span>5</span>
                        <span>25</span>
                        <span>50</span>
                        <span>100</span>
                    </div>
                </div>
                <div className="portlet mt-6">
                    <div className="flex justify-between">
                        <div className="relative max-md:w-[50%] w-[80%]">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-2 text-gray-400">
                                <Search className="h-5 w-5" />
                            </span>
                            <input
                                type="text"
                                placeholder="Search..."
                                className="text-black placeholder-gray-500 w-full pl-8 pr-2 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                            />
                        </div>
                        <button
                            type="button"
                            className="btn-secondary btn !flex items-center gap-1 px-4 py-2"
                        >
                            <span>Export</span>
                            <ArrowDownToLine className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Table Section */}
                    <table className="ftmo-table w-100 table--stretched metrix__table-account mt-4">
                        <thead>
                            <tr className="text-black">
                                <th className="p-2 cursor-pointer">ID ↓</th>
                                <th className="p-2 cursor-pointer">User ↓</th>
                                <th className="p-2 cursor-pointer">Status ↓</th>
                                <th className="p-2 cursor-pointer">Days Left ↓</th>
                                <th className="p-2">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tableData.map((item, index) => (
                                <tr key={index} className="border-b border-gray-700 text-black">
                                    <td className="p-2">{item.id}</td>
                                    <td className="p-2">{item.user}</td>
                                    <td className="p-2">{item.status}</td>
                                    <td className="p-2">{item.daysLeft}</td>
                                    <td className="p-2 relative">
                                        <button
                                            className="btn-primary btn px-2 py-1 text-white"
                                            onClick={() =>
                                                setOpenDropdownIndex(
                                                    openDropdownIndex === index ? null : index
                                                )
                                            }
                                        >
                                            Contact
                                        </button>
                                        {openDropdownIndex === index && (
                                            <div className="absolute text-center left-1 mt-2 w-20 bg-gray-700 text-white rounded shadow-lg z-10">
                                                <div
                                                    className="p-2 hover:bg-gray-600 cursor-pointer"
                                                    onClick={() => {
                                                        setOpenDropdownIndex(null);
                                                        // Handle Email action
                                                    }}
                                                >
                                                    Email
                                                </div>
                                                <div
                                                    className="p-2 hover:bg-gray-600 cursor-pointer"
                                                    onClick={() => {
                                                        setOpenDropdownIndex(null);
                                                        // Handle Phone action
                                                    }}
                                                >
                                                    Phone
                                                </div>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
};

export default Affiliate;