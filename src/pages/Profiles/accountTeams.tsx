import Layout from "Layout";
import { Activity, DollarSign, TrendingUp, Users, Plus, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { use } from "i18next";
import { useTranslation } from "react-i18next";

const AccountTeams: React.FC = () => {
    const stats = [
        { title: 'Total Teams', value: 5, icon: <Users color="#2563eb" />, bgColor: '#dbeafe' },
        { title: 'Team Members', value: 17, icon: <Activity color="#16a34a" />, bgColor: '#dcfce7' },
        { title: 'Trading Accounts', value: 8, icon: <TrendingUp color="#9333ea" />, bgColor: '#f3e8ff' },
        { title: 'Total Balance', value: '$370,000', icon: <DollarSign color="#ea580c" />, bgColor: '#ffedd5' },
    ];

    const recentTeams = [
        { name: 'Alpha Trading Team', members: 3, status: 'Active' },
        { name: 'Beta Scalping Group', members: 3, status: 'Active' },
        { name: 'Gamma Swing Traders', members: 4, status: 'Active' },
    ];

    const pendingActions = [
        { title: 'Pending Invitations', detail: '1 invitation(s) waiting for response' },
    ];

    const teamsList = [
        {
            name: 'Alpha Trading Team',
            description: 'Professional forex trading group',
            members: '2 accepted, 1 pending',
            createdDate: '01/01/2025',
            isLeader: true
        },
        {
            name: 'Beta Scalping Group',
            description: 'High-frequency scalping strategies',
            members: '3 members',
            createdDate: '15/12/2024',
            isLeader: false
        },
        {
            name: 'Gamma Swing Traders',
            description: 'Long-term swing trading strategies',
            members: '3 accepted, 1 pending',
            createdDate: '10/12/2024',
            isLeader: true
        },
        {
            name: 'Delta Crypto Team',
            description: 'Cryptocurrency trading specialists',
            members: '2 members',
            createdDate: '10/10/2024',
            isLeader: false
        },
        {
            name: 'Epsilon Day Traders',
            description: 'Active day trading community',
            members: '4 accepted, 1 pending',
            createdDate: '05/09/2024',
            isLeader: false
        },
    ];
    const {t} = useTranslation();
    const navigate = useNavigate();
    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
    const [formData, setFormData] = useState({ teamName: '', description: '' });

    const handleCreateClick = () => {
        setIsCreateDialogOpen(true);
    };

    const handleCloseDialog = () => {
        setIsCreateDialogOpen(false);
        setFormData({ teamName: '', description: '' });
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        alert(`Creating new team: ${formData.teamName} with description: ${formData.description}`);
        handleCloseDialog();
    };

    return (
        <Layout>
            <>
                <nav className="breadcrumb__container mb-3">
                    <div className="breadcrumb__gradient breadcrumb__gradient--left" data-gradient="left" style={{ display: 'none' }}></div>
                    <ul className="breadcrumb" data-breadcrumb-scroll-container="">
                        <li className="breadcrumb-item"><a href="/accounts-overview">{t('Trader')}</a></li>
                        <li className="breadcrumb-item ">
                            <a href="/profile">
                                {t('Profile')}
                            </a>
                        </li>
                        <li className="breadcrumb-item active">{t('PersonalInformation')}</li>
                    </ul>
                    <div className="breadcrumb__gradient breadcrumb__gradient--right" data-gradient="right" style={{ display: 'none' }}></div>
                </nav>

                <div className="section-header mb-4">
                    <div className="section-title">
                        <div className="section-title__title-wrap">
                            <div className="section-title__icon">
                                <i className="fi fi--user fi--themed"></i>
                            </div>
                            <div className="section-title--main">{t("Profile")}</div>
                        </div>
                    </div>
                    <div className="section-header__tabs">
                        <ul className="nav nav-tabs">
                            <li className="nav-item">
                                <a href="/profile" className="nav-link ">
                                    <span className="nav-link__label">{t('PersonalInformation')}</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="/profile/account" className="nav-link">
                                    <span className="nav-link__label">{t('AccountInformation')}</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="/profile/security" className="nav-link ">
                                    <span className="nav-link__label">{t('Security')}</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="/profile/teams" className="nav-link active">
                                    <span className="nav-link__label">{t("Teams")}</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="/profile/affiliate" className="nav-link ">
                                    <span className="nav-link__label">{t('Affiliates')}</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="/profile/inventory" className="nav-link ">
                                    <span className="nav-link__label">{t('Inventory')}</span>
                                </a>
                            </li>
                            <li className="nav-item" style={{ pointerEvents: 'none', cursor: 'default', color: 'gray', opacity: '0.6' }}>
                                <a href="#" data-notification-target="nav-profile-identity" className="nav-link disabled" tabIndex={-1} aria-disabled="true">
                                    <span className="nav-link__label">{t('LUMIRIdentity')}</span>
                                </a>
                            </li>
                            <li className="nav-item" style={{ pointerEvents: 'none', cursor: 'default', color: 'gray', opacity: '0.6' }}>
                                <a href="#" className="nav-link disabled" tabIndex={-1} aria-disabled="true">
                                    <span className="nav-link__label">{t('EmailNewsletters')}</span>
                                </a>
                            </li>
                            <li className="nav-item" style={{ pointerEvents: 'none', cursor: 'default', color: 'gray', opacity: '0.6' }}>
                                <a href="#" className="nav-link disabled" tabIndex={-1} aria-disabled="true">
                                    <span className="nav-link__label">{t('LUMIRPoints')}</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="grid lg:!grid-cols-4 md:!grid-cols-3 grid-cols-1 gap-2 w-full">
                    {stats.map((stat, index) => (
                        <div key={index} className={`flex flex-col p-4 bg-white rounded-lg cursor-pointer shadow-lg justify-between transition-all duration-300 hover:!shadow-2xl hover:!-translate-y-2`}>
                            <div className="flex flex-row items-center justify-between">
                                <p className={`text-sm text-gray-600`}>{stat.title}</p>
                                <div className={`bg-[${stat.bgColor}] w-12 h-12 rounded-[8px] flex items-center justify-center`}>
                                    {stat.icon}
                                </div>
                            </div>
                            <div>
                                <p className="xl:text-2xl lg:text-[24px] md:text-[18px] font-bold line-clamp-2 !m-0">{stat.value}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid lg:grid-cols-2 grid-cols-1 gap-4 mt-4 w-full">
                    <div className="bg-white p-4 rounded-lg shadow-lg">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('RecentTeams')}</h3>
                        {recentTeams.map((team, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between mb-2 p-2 bg-gray-50 rounded-md hover:cursor-pointer transition-all duration-300 hover:!shadow-2xl hover:!-translate-y-2"
                                onClick={() => navigate(`/profile/teams/${encodeURIComponent(team.name)}`)}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`bg-[#dbeafe] w-12 h-12 rounded-[8px] flex items-center justify-center`}>
                                        <Users color="#2563eb" />
                                    </div>
                                    <div className="flex flex-col">
                                        <p className="text-sm text-gray-900 m-0">{team.name}</p>
                                        <p className="text-xs text-gray-500 m-0">{team.members} {t('members')}</p>
                                    </div>
                                </div>
                                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">{team.status}</span>
                            </div>
                        ))}
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-lg">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('PendingActions')}</h3>
                        {pendingActions.map((action, index) => (
                            <div key={index} className="flex items-center justify-between mb-2 p-2 bg-yellow-50 rounded-md transition-all duration-300 hover:!shadow-2xl hover:!-translate-y-2">
                                <div className="flex items-center gap-3">
                                    <div className={`bg-[#fef9c3] w-12 h-12 rounded-[8px] flex items-center justify-center`}>
                                        <Users color="#d09619" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-900 m-0">{action.title}</p>
                                        <p className="text-xs text-gray-500 m-0">{action.detail}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-6 bg-white rounded-lg shadow-lg">
                    <div className="flex justify-between items-center p-4 border-b border-gray-200">
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">{t('TeamsList')}</h2>
                            <p className="text-sm text-gray-500">{t('ManageYourTeams')}</p>
                        </div>
                        <button
                            className="bg-[#e9b460] text-white px-4 py-2 rounded-md hover:opacity-[0.85] transition duration-300 flex items-center gap-2"
                            onClick={handleCreateClick}
                        >
                            <Plus size={16} />
                            {t('CreateNewTeam')}
                        </button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('TeamName')}</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('Members')}</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('CreatedDate')}</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {teamsList.map((team, index) => (
                                    <tr key={index} className="hover:bg-gray-50 cursor-pointer" onClick={() => navigate(`/profile/teams/${encodeURIComponent(team.name)}`)}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                                                    <Users size={16} className="text-blue-600" />
                                                </div>
                                                <div>
                                                    <div className="text-sm font-medium text-gray-900 flex items-center gap-1">
                                                        {team.name}
                                                        {team.isLeader && <span className="text-yellow-500">👑</span>}
                                                    </div>
                                                    <div className="text-sm text-gray-500">{team.description}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{team.members}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {team.createdDate}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                {
                    isCreateDialogOpen && (
                        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-2xl">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-lg font-semibold text-gray-900">{t('CreateNewTeam')}</h3>
                                    <button
                                        className="text-gray-500 hover:text-gray-700"
                                        onClick={handleCloseDialog}
                                    >
                                        <X size={18} />
                                    </button>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">{t('TeamName')}</label>
                                        <input
                                            type="text"
                                            name="teamName"
                                            value={formData.teamName}
                                            onChange={handleInputChange}
                                            className="w-full p-2 border border-gray-300 rounded-md text-sm font-normal"
                                            placeholder="e.g., Alpha Trading Team"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">{t('TeamDescription')}</label>
                                        <textarea
                                            name="description"
                                            value={formData.description}
                                            onChange={handleInputChange}
                                            className="w-full p-2 border border-gray-300 rounded-md text-sm h-24 resize-none font-normal"
                                            placeholder="Describe your team's trading goals and strategies..."
                                        />
                                    </div>
                                </div>
                                <div className="flex gap-3 bg-yellow-50 border !border-[#d09619] rounded-md p-4">
                                    <div>
                                        <div className={`bg-[#fef9c3] w-12 h-12 rounded-[8px] flex items-center justify-center`}>
                                            <Users color="#d09619" />
                                        </div>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm text-black font-medium">{t('TeamLeaderInformation')}</span>
                                        <span className="text-sm text-[#1d4edf] font-normal">{t('TeamLeaderDesc')}</span>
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
                                        {t('CreateTeam')}
                                    </button>
                                </div>
                            </div>
                        </div>
                    )
                }
            </>
        </Layout>
    );
};

export default AccountTeams;

