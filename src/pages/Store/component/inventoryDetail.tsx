import { ConfigProvider } from "antd";
import Layout from "Layout";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

const InventoryDetail = () => {
    const { t } = useTranslation();
    return (
        <Layout>
            <Helmet>
                <title>Product Detail</title>
                <meta name="description" content="User inventory of purchased products from the store." />
                <link rel="canonical" href="/stores/inventory" />
                <meta name="keywords" content="Store Inventory, Purchased Products, User Store, Trading Bots Inventory" />
                <meta property="og:title" content="Store - Inventory" />
                <meta property="og:description" content="User inventory of purchased products from the store." />
                <meta property="og:url" content="/stores/inventory" />
                <meta property="og:type" content="website" />
            </Helmet>
            <ConfigProvider
                theme={{
                    token: {
                        colorPrimaryActive: '#E9B460',
                        colorPrimaryHover: '#E9B460',
                        colorPrimary: '#E9B460',
                        borderRadius: 6,
                    },
                    components: {
                        Radio: {
                            buttonSolidCheckedActiveBg: '#E9B460',
                            buttonSolidCheckedBg: '#E9B460',
                            buttonSolidCheckedColor: '#fff',
                            buttonSolidCheckedHoverBg: '#E9B460',
                        },
                    },
                }}
            >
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
                            <div className="section-title--main">{t('Profile')}</div>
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
                                <a href="/profile/account" className="nav-link ">
                                    <span className="nav-link__label">{t('AccountInformation')}</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="/profile/security" className="nav-link ">
                                    <span className="nav-link__label">{t('Security')}</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="/profile/teams" className="nav-link ">
                                    <span className="nav-link__label">{t('Teams')}</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="/profile/affiliate" className="nav-link ">
                                    <span className="nav-link__label">{t('Affiliates')}</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="/profile/inventory" className="nav-link active">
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
                <div className="max-w-6xl">
                    <div className="bg-white rounded-[3px] shadow-sm border mb-6">
                        <div className="p-6">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-4">
                                    <img
                                        src="https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg"
                                        alt="ScalperPro EA"
                                        className="w-16 h-16 rounded-lg object-cover"
                                    />
                                    <div>
                                        <h2 className="!text-xl font-semibold text-gray-900 mb-1">ScalperPro EA</h2>
                                        <div className="flex items-center gap-3">
                                            <div className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-500 text-white">
                                                <span className="mr-1">💹</span>MetaTrader 4
                                            </div>
                                            <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border bg-green-50 text-green-700 border-green-200">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-circle h-5 w-5 text-green-500"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><path d="m9 11 3 3L22 4"></path></svg>
                                                <span className="ml-1 capitalize">completed</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="!text-2xl font-bold text-gray-900">$299</div>
                                    <div className="!text-sm text-gray-500 line-through">$399</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-white rounded-[3px] shadow-sm border">
                                <div className="p-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div>
                                            <h3 className="!text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-hash h-5 w-5 text-gray-500"><line x1="4" x2="20" y1="9" y2="9"></line><line x1="4" x2="20" y1="15" y2="15"></line><line x1="10" x2="8" y1="3" y2="21"></line><line x1="16" x2="14" y1="3" y2="21"></line></svg>
                                                Transaction Details
                                            </h3>
                                            <div className="space-y-3">
                                                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                                    <span className="text-sm text-gray-600">Transaction ID:</span>
                                                    <span className="text-sm font-mono bg-gray-100 px-2 py-1 rounded text-gray-800">TXN-ABC123456</span>
                                                </div>
                                                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                                    <span className="text-sm text-gray-600">Date:</span>
                                                    <span className="text-sm font-medium text-gray-900">December 15, 2024 at 05:30 PM</span>
                                                </div>
                                                <div className="flex justify-between items-center py-2">
                                                    <span className="text-sm text-gray-600">Method:</span>
                                                    <div className="flex items-center gap-2">
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-credit-card h-4 w-4 text-blue-600"><rect width="20" height="14" x="2" y="5" rx="2"></rect><line x1="2" x2="22" y1="10" y2="10"></line></svg>
                                                        <span className="text-sm font-medium text-gray-900 capitalize">paypal</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="!text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user h-5 w-5 text-gray-500"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                                                Customer Info
                                            </h3>
                                            <div className="space-y-3">
                                                <div className="flex justify-between items-start py-2 border-b border-gray-100">
                                                    <span className="text-sm text-gray-600">Email:</span>
                                                    <span className="text-sm font-medium text-gray-900 text-right max-w-48 break-all">john.doe@email.com</span>
                                                </div>
                                                <div className="flex justify-between items-center py-2">
                                                    <span className="text-sm text-gray-600">Downloads:</span>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-sm font-medium text-gray-900">2/5</span>
                                                        <div className="w-16 bg-gray-200 rounded-full h-2">
                                                            <div className="bg-blue-600 h-2 rounded-full" style={{ width: "40%" }}></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white rounded-[3px] shadow-sm border">
                                <div className="p-6">
                                    <h3 className="!text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-package h-5 w-5 text-gray-500"><path d="m7.5 4.27 9 5.15"></path><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path><path d="m3.3 7 8.7 5 8.7-5"></path><path d="M12 22V12"></path></svg>
                                        Available Downloads
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <a href="/downloads/scalperpro-ea.ex4" className="group flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition duration-200">
                                            <div className="p-2 bg-blue-100 rounded-[3px] group-hover:bg-blue-200 transition duration-200">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-download h-5 w-5 text-blue-600"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" x2="12" y1="15" y2="3"></line></svg>
                                            </div>
                                            <div>
                                                <div className="font-medium text-gray-900">Bot File</div>
                                                <div className="text-xs text-gray-500">.ex4/.ex5/.cbot</div>
                                            </div>
                                        </a>
                                        <a href="/guides/scalperpro-manual.pdf" className="group flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition duration-200">
                                            <div className="p-2 bg-green-100 rounded-[3px] group-hover:bg-green-200 transition duration-200">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-file-text h-5 w-5 text-green-600"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg>
                                            </div>
                                            <div>
                                                <div className="font-medium text-gray-900">User Manual</div>
                                                <div className="text-xs text-gray-500">PDF Guide</div>
                                            </div>
                                        </a>
                                        <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-red-300 hover:bg-red-50 transition duration-200">
                                            <div className="p-2 bg-red-100 rounded-[3px] group-hover:bg-red-200 transition duration-200">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-play h-5 w-5 text-red-600"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                                            </div>
                                            <div>
                                                <div className="font-medium text-gray-900">Video Tutorial</div>
                                                <div className="text-xs text-gray-500">YouTube</div>
                                            </div>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="lg:col-span-1">
                            <div className="sticky top-8 space-y-6">
                                <div className="bg-white rounded-[3px] shadow-sm border">
                                    <div className="p-6">
                                        <h3 className="!text-lg font-semibold text-gray-900 mb-4">Payment Summary</h3>
                                        <div className="space-y-3">
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-600">Product Price:</span>
                                                <span className="font-semibold text-gray-900">$299</span>
                                            </div>
                                            <div className="flex justify-between items-center text-green-600">
                                                <span>Discount:</span>
                                                <span className="font-semibold">-$100</span>
                                            </div>
                                            <div className="flex justify-between items-center text-sm text-gray-500">
                                                <span>Original Price:</span>
                                                <span className="line-through">$399</span>
                                            </div>
                                            <div className="border-t pt-3">
                                                <div className="flex justify-between items-center text-lg font-bold">
                                                    <span>Total Paid:</span>
                                                    <span className="text-blue-600">$299</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-[3px] border border-blue-200">
                                    <div className="p-6">
                                        <div className="flex items-center gap-2 mb-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield h-5 w-5 text-blue-600"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg>
                                            <h3 className="font-semibold text-blue-900 !mb-0 !text-lg">Secure &amp; Supported</h3>
                                        </div>
                                        <div className="space-y-2 text-sm text-blue-800">
                                            <div className="flex items-center gap-2">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-circle h-4 w-4 text-green-600"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><path d="m9 11 3 3L22 4"></path></svg>
                                                <span>30-day money back guarantee</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-circle h-4 w-4 text-green-600"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><path d="m9 11 3 3L22 4"></path></svg>
                                                <span>Lifetime technical support</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-circle h-4 w-4 text-green-600"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><path d="m9 11 3 3L22 4"></path></svg>
                                                <span>Free updates included</span>
                                            </div>
                                        </div>
                                        <div className="mt-4 pt-4 border-t border-blue-200">
                                            <h4 className="font-medium text-blue-900 mb-2">Need Help?</h4>
                                            <div className="space-y-1 text-sm text-blue-700">
                                                <div className="flex items-center gap-2">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail h-4 w-4"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
                                                    <span>support@lumir.finance</span>
                                                </div>
                                                <div>📱 +84 123 456 789</div>
                                                <div>💬 24/7 Live Chat</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </ConfigProvider>
        </Layout>

    );
};

export default InventoryDetail;