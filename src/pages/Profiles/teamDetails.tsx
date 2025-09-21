import Layout from "Layout";
import { CircleX, Eye, Mail, Send, Share2, Users } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const TeamDetails: React.FC = () => {
    const {t} = useTranslation();
    const stats = [
        { title: 'Total Members', value: 3, icon: <Users color="#2563eb" />, textColor: '#2563eb' },
        { title: 'Pending Invites', value: 1, icon: <Mail color="#ca8a04" />, textColor: '#ca8a04' },
        { title: 'Trading Accounts', value: 2, icon: <Share2 color="#16a361" />, textColor: '#16a361' },
        { title: 'Total Balance', value: '$75,000', icon: <Share2 color="#9333ea" />, textColor: '#9333ea' },
    ];

    const teamMembers = [
        { name: 'John Doe', email: 'john@example.com', role: 'Leader', status: 'accepted' },
        { name: 'Sarah Wilson', email: 'sarah@example.com', role: 'Member', status: 'accepted' },
        { name: 'Mike Chen', email: 'mike@example.com', role: 'Member', status: 'pending' },
    ];

    const invitations = [
        { name: 'Jane Smith', email: 'jane@example.com', status: 'pending' },
    ];

    const tradingAccounts = [
        {
            accountName: 'MT4 Main Account',
            platform: 'MetaTrader 4',
            status: 'live',
            balance: '****',
            sharedBy: 'John Doe',
            date: '2025-01-01',
            eyeIcon: true
        },
        {
            accountName: 'Demo Practice',
            platform: 'MetaTrader 5',
            status: 'demo',
            balance: '****',
            sharedBy: 'Sarah Wilson',
            date: '2025-01-02',
            eyeIcon: true
        },
    ];

    const [activeTab, setActiveTab] = useState('Members');
    const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);
    const [formData, setFormData] = useState({ accountName: '', platform: '', account_type: '', balance: 0, currency: 'USD' });

    const handleTabClick = (tab: string) => {
        setActiveTab(tab);
    };

    const handleShareClick = () => {
        setIsShareDialogOpen(true);
    };

    const handleCloseDialog = () => {
        setIsShareDialogOpen(false);
        setFormData({ accountName: '', platform: '', account_type: '', balance: 0, currency: 'USD' });
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        console.log('submit')
        handleCloseDialog();
    };

    return (
        <Layout>
            <>
                <div className="grid lg:!grid-cols-4 md:!grid-cols-3 grid-cols-1 gap-2 w-full">
                    {stats.map((stat, index) => (
                        <div key={index} className={`flex flex-col p-4 bg-white rounded-lg cursor-pointer shadow-lg justify-between transition-all duration-300 hover:!shadow-2xl hover:!-translate-y-2`}>
                            <div className="flex flex-row items-center justify-between">
                                <p className={`text-sm text-gray-600`}>{stat.title}</p>
                                <div className={`bg-white w-12 h-12 rounded-[8px] flex items-center justify-center`}>
                                    {stat.icon}
                                </div>
                            </div>
                            <div>
                                <p className={`xl:text-2xl lg:text-[24px] md:text-[18px] font-bold line-clamp-2 !m-0 text-[${stat.textColor}]`}>{stat.value}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-4 bg-white p-4 rounded-lg shadow-lg">
                    <div className="flex justify-between items-center mb-4">
                        <div className="flex gap-4">
                            <button
                                className={`pb-1 ${activeTab === 'Members' ? '!text-[#e9b460] border-b-2 border-[#e9b460]' : 'text-gray-600 hover:text-gray-900'}`}
                                onClick={() => handleTabClick('Members')}
                            >
                                {t('Members')} (3)
                            </button>
                            <button
                                className={`pb-1 ${activeTab === 'Invitations' ? '!text-[#e9b460] border-b-2 border-[#e9b460]' : 'text-gray-600 hover:text-gray-900'}`}
                                onClick={() => handleTabClick('Invitations')}
                            >
                                {t("Invitations")} (1)
                            </button>
                            <button
                                className={`pb-1 ${activeTab === 'Trading Accounts' ? '!text-[#e9b460] border-b-2 border-[#e9b460]' : 'text-gray-600 hover:text-gray-900'}`}
                                onClick={() => handleTabClick('Trading Accounts')}
                            >
                                {t('TradingAccounts')} (2)
                            </button>
                        </div>

                    </div>

                    {activeTab === 'Members' && (
                        <>
                            <div className="flex justify-between mb-2">
                                <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('TeamMembers')}</h3><button
                                    className="bg-[#e9b460] text-white px-4 py-2 rounded-md hover:[opacity:0.85] transition duration-300"
                                    onClick={() => alert('Invite Member functionality to be implemented')}
                                >
                                    + {t('InviteMember')}
                                </button>
                            </div>
                            {teamMembers.map((member, index) => (
                                <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-md transition duration-300">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                                            <span className="text-gray-500">{member.name.split(' ')[0][0]}{member.name.split(' ')[1][0]}</span>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-900 m-0">{member.name}</p>
                                            <p className="text-xs text-gray-500 m-0">{member.email}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span
                                            className={`px-2 py-1 text-xs rounded-full ${member.status === 'accepted' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-600'
                                                }`}
                                        >
                                            {member.status}
                                        </span>
                                        <span className="text-xs text-gray-500">{member.role}</span>
                                    </div>
                                </div>
                            ))}
                        </>
                    )}

                    {activeTab === 'Invitations' && (
                        <>
                            <div className="flex justify-between mb-2 items-center">
                                <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('PendingInvitations')}</h3>
                                <button
                                    className="bg-[#e9b460] text-white px-4 py-2 rounded-md hover:[opacity:0.85] transition duration-300 flex gap-2"
                                    onClick={() => alert('Invite Member functionality to be implemented')}
                                >
                                    <Send />
                                    {t('Sendinvitation')}
                                </button>
                            </div>
                            {invitations.map((invitation, index) => (
                                <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-md transition duration-300">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                                            <span className="text-gray-500">{invitation.name.split(' ')[0][0]}{invitation.name.split(' ')[1][0]}</span>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-900 m-0">{invitation.name}</p>
                                            <p className="text-xs text-gray-500 m-0">{invitation.email}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2 gap-3">
                                        <span className="px-2 py-1 bg-yellow-100 text-yellow-600 text-sm rounded-full">{t('pending')}</span>
                                        <button className="text-white bg-[#16a34a] px-3 py-1 !rounded-sm !text-sm transition-all duration-300 hover:!-translate-y-0.5">{t("Accept")}</button>
                                        <button className="text-white bg-red-600 px-3 py-1 !rounded-sm !text-sm transition-all duration-300 hover:!-translate-y-0.5">{t("Reject")}</button>
                                    </div>
                                </div>
                            ))}
                        </>
                    )}

                    {activeTab === 'Trading Accounts' && (
                        <>
                            <div className="flex justify-between mb-2 items-center">
                                <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('TradingAccounts')}</h3>
                                <button
                                    className="bg-[#e9b460] text-white px-4 py-2 rounded-md hover:[opacity:0.85] transition duration-300"
                                    onClick={handleShareClick}
                                >
                                    + {t('ShareAccount')}
                                </button>
                            </div>
                            <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
                                {tradingAccounts.map((account, index) => (
                                    <div key={index} className="p-4 bg-[#f9fafb] rounded-lg shadow-lg border border-gray-200">
                                        <div className="flex items-start justify-between mb-2">
                                            <div className="!text-base font-semibold text-gray-900">{account.accountName}</div>
                                            <span className={`px-2 py-1 text-xs rounded-full ${account.status === 'live' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                                                }`}>
                                                {account.status}
                                            </span>
                                        </div>
                                        <p className="text-sm font-normal text-gray-600 mb-2">{account.platform}</p>
                                        <div className="flex items-center justify-between mb-2 relative">
                                            <span className="text-xs text-gray-500 font-normal">{t('Balance')}:</span>
                                            <div className="flex items-center space-x-1 gap-1 ">
                                                <span className="text-xs text-gray-500 ">{account.balance}</span>
                                                {account.eyeIcon && (
                                                    <Eye size={18} />
                                                )}
                                                <div className="absolute top-7 max-md:top-1 left-0 w-full h-[1px] max-md:h-2 bg-[#e5e7eb] z-10"></div>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between mt-4 mb-1">
                                            <span className="text-xs text-gray-500 font-normal">{t('Sharedby')}:</span>
                                            <span className="text-xs text-gray-500 font-normal">{account.sharedBy}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs text-gray-500 font-normal">{t("Date")}:</span>
                                            <span className="text-xs text-gray-500 font-normal">{account.date}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
                {isShareDialogOpen && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
                            <div className="flex justify-between items-center mb-4"><h3 className="text-lg font-semibold text-gray-900">{t('ShareAccount')}</h3>
                                <button
                                    className="text-gray-500 hover:text-gray-700"
                                    onClick={handleCloseDialog}
                                >
                                    <CircleX size={18} />
                                </button>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-normal text-gray-700 mb-1">{t('AccountName')} *</label>
                                    <input
                                        type="text"
                                        name="text"
                                        value={formData.accountName}
                                        onChange={handleInputChange}
                                        className="w-full p-2 border border-gray-300 rounded-md text-sm font-normal"
                                        placeholder="e.g., MT4 Main Account"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-normal text-gray-700 mb-1">{t("Platform")} *</label>
                                    <select
                                        name="accountName"
                                        value={formData.platform}
                                        onChange={handleInputChange}
                                        className="w-full p-2 border border-gray-300 rounded-md text-sm font-normal"
                                    >
                                        <option value="" disabled>{t('Selectphatform')}...</option>
                                        <option key={formData.platform} value={formData.platform}>
                                            {formData.platform}
                                        </option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-normal text-gray-700 mb-1">{t('AccountType')} *</label>
                                    <select
                                        name="accountName"
                                        value={formData.account_type}
                                        onChange={handleInputChange}
                                        className="w-full p-2 border border-gray-300 rounded-md text-sm font-normal"
                                    >
                                        <option value="Demo">Demo</option>
                                    </select>
                                </div>
                                <div className="flex justify-between">
                                    <div>
                                        <label className="block text-sm font-normal text-gray-700 mb-1">{t('Balance')} *</label>
                                        <input
                                            type="text"
                                            name="text"
                                            value={formData.balance}
                                            onChange={handleInputChange}
                                            className="w-full p-2 border border-gray-300 rounded-md text-sm font-normal"
                                            placeholder="10000"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-normal text-gray-700 mb-1">{t("Currency")}</label>
                                        <select
                                            name="role"
                                            value={formData.currency}
                                            onChange={handleInputChange}
                                            className="w-full p-2 border border-gray-300 rounded-md text-sm font-normal"
                                        >
                                            <option value="Member">USD</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-6 flex justify-between w-full">
                                <button
                                    className="flex w-[49%] justify-center px-4 py-2 text-gray-600 hover:text-gray-900 border-1 border-gray-300 !rounded-md"
                                    onClick={handleCloseDialog}
                                >
                                    {t('Cancel')}
                                </button>
                                <button
                                    className="flex w-[49%] justify-center px-4 py-2 text-white hover:text-gray-900 border-1 border-gray-300 !rounded-md bg-[#9ca3af]"
                                    onClick={handleCloseDialog}
                                >
                                    {t('ShareAccount')}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </>
        </Layout >
    );
};

export default TeamDetails;