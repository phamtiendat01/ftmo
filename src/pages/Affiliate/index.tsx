import { Button } from "antd"
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import Layout from "Layout"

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
        const currentMilestone = milestoneIndices.find(m => m.value >= progress) || milestoneIndices[milestones.length - 1];
        const prevMilestone = milestoneIndices[currentMilestone.index - 1] || { value: 0, index: 0 };

        const segmentCount = milestones.length - 1;
        const baseWidthPerSegment = totalWidth / segmentCount;
        const progressInSegment = (progress - prevMilestone.value) / (currentMilestone.value - prevMilestone.value);
        const widthOffset = (prevMilestone.index / segmentCount) * totalWidth;
        const segmentProgressWidth = progressInSegment * baseWidthPerSegment;

        return `${widthOffset + segmentProgressWidth}%`;
    };

    const progressWidth = calculateProgressWidth();
    return (
        <Layout>
            <div className="text-white min-h-screen p-6">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">Invite, Earn and Grow</h1>
                    <div className="flex space-x-4 gap-2">
                        <button type="button" className="btn-primary btn">Marketing Assets</button>
                        <button className="btn-primary btn">Affiliate Policies</button>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                    <div className="portlet">
                        <h2 className="text-xl font-semibold mb-2">Referral Code</h2>
                        <p className="text-gray-500 mb-2">Invites others through this referral code and start earning commissions.</p>
                        <div className="flex items-center gap-2">
                            <input
                                type="text"
                                value="A271648"
                                readOnly
                                className="bg-[#f4f4f4] text-black py-2.5 px-3 rounded-l-lg w-full"
                            />
                            <button className="btn-primary btn">Copy</button>
                        </div>
                    </div>
                    <div className="portlet">
                        <h2 className="text-xl font-semibold mb-2">Share The Referral Link</h2>
                        <p className="text-gray-400 mb-2">You can also share your referral link by copying and sending it to your friends or sharing it on social media.</p>
                        <div className="flex items-center gap-2">
                            <input
                                type="text"
                                value="A271648"
                                readOnly
                                className="bg-[#f4f4f4] text-black py-2.5 px-3 rounded-l-lg w-full"
                            />
                            <button className="btn-primary btn">Copy</button>
                        </div>
                    </div>
                </div>
                <div className="portlet mt-6">
                    <h2 className="text-xl font-semibold mb-2">Earn more by inviting more people</h2>
                    <p className="text-gray-400 mb-2">The more people you bring on board, the greater your earnings. It’s that simple!</p>
                    <div className="w-full h-6 relative">
                        <span className="flex text-white text-sm font-semibold ml-2 z-20">Invited ({invitedCount})</span>
                        <div className="absolute top-0 left-0 w-[80%] h-6 flex justify-between items-center z-10 px-1">
                            <span className="w-8 h-8 bg-[#efefef] rounded-full"></span>
                            <span className="w-8 h-8 bg-[#efefef] rounded-full"></span>
                            <span className="w-8 h-8 bg-[#efefef] rounded-full"></span>
                            <span className="w-8 h-8 bg-[#efefef] rounded-full"></span>
                            <span className="w-8 h-8 bg-[#efefef] rounded-full"></span>
                        </div>
                        <div className="absolute top-0 left-0 w-[80%] h-6 flex justify-between items-center z-20 px-1">
                            <div className="flex items-center justify-center w-8 h-8">
                                <span
                                    className={`w-6 h-6 rounded-full ${progress >= milestones[0] ? 'bg-[#E9B460]' : 'bg-transparent'}`}
                                ></span>
                            </div>
                            <div className="flex items-center justify-center w-8 h-8">
                                <span
                                    className={`w-6 h-6 rounded-full ${progress >= milestones[1] ? 'bg-[#E9B460]' : 'bg-transparent'}`}
                                ></span>
                            </div>
                            <div className="flex items-center justify-center w-8 h-8">
                                <span
                                    className={`w-6 h-6 rounded-full ${progress >= milestones[2] ? 'bg-[#E9B460]' : 'bg-transparent'}`}
                                ></span>
                            </div>
                            <div className="flex items-center justify-center w-8 h-8">
                                <span
                                    className={`w-6 h-6 rounded-full ${progress >= milestones[3] ? 'bg-[#E9B460]' : 'bg-transparent'}`}
                                ></span>
                            </div>
                            <div className="flex items-center justify-center w-8 h-8">
                                <span
                                    className={`w-6 h-6 rounded-full ${progress >= milestones[4] ? 'bg-[#E9B460]' : 'bg-transparent'}`}
                                ></span>
                            </div>
                        </div>
                        <div className="absolute top-1.5 left-4 w-[calc(100%-8px)] h-3.5 bg-[#efefef] z-10 rounded-r-lg"></div>
                        <div
                            className="absolute top-2.5 left-4 h-1.5 bg-[#E9B460] z-15 rounded-r-lg"
                            style={{ width: progressWidth }}
                        ></div>
                    </div>
                    <div className="flex w-[80%] justify-between text-gray-400 text-sm mt-2 px-1">
                        <span>0</span>
                        <span>5</span>
                        <span>25</span>
                        <span>50</span>
                        <span>100</span>
                    </div>
                </div>
                <div className="porlet mt-6">
                    <div className="relative w-64">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-2 text-gray-400">
                            <MagnifyingGlassIcon className="h-5 w-5" />
                        </span>
                        <input
                            type="text"
                            placeholder="Search..."
                            value={searchText}
                            onChange={handleSearchChange}
                            className="w-full pl-8 pr-2 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                        />
                    </div>
                </div>
            </div>
        </Layout>
    )
}
export default Affiliate