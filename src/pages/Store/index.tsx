import Layout from "Layout";
import { StoreProductCardtype } from "./type";
import StoreProductCard from "./component/productsCard";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const indicatorColorTemplate = [
    { indicator: "New", color: "bg-green-500" },
    { indicator: "Bestseller", color: "bg-yellow-500" },
    { indicator: "Hot", color: "bg-red-500" },
    { indicator: "Popular", color: "bg-blue-500" },
]

const platformColorTemplate = [
    { platform: "MT4", color: "bg-blue-500" },
    { platform: "MT5", color: "bg-green-500" },
    { platform: "cTrader", color: "bg-purple-500" },
]

const tempPointInfo: StoreProductCardtype[] = [
    {
        id: 1,
        image: "https://placehold.co/600x400",
        platform: "MT4",
        indicator: "New",
        name: "Super Bot Pro",
        star: 4.5,
        review: 120,
        description: "A high-performance trading bot for Forex markets.",
        leftInfo: { name: "Version", value: "1.2.3" },
        rightInfo: { name: "Last Update", value: "2023-10-01" },
        price: "$199",
        discount: "$299",
        finalPrice: "$199",
        category: "One-time purchase",
    },
    {
        id: 2,
        image: "https://placehold.co/600x400",
        platform: "MT5",
        indicator: "Bestseller",
        name: "Crypto Trader X",
        star: 4.8,
        review: 250,
        description: "Automated trading bot optimized for cryptocurrency markets.",
        leftInfo: { name: "Version", value: "2.0.1" },
        rightInfo: { name: "Last Update", value: "2023-09-15" },
        price: "$249",
        finalPrice: "$249",
        category: "One-time purchase",
    },
    {
        id: 3,
        image: "https://placehold.co/600x400",
        platform: "cTrader",
        indicator: "",
        name: "Scalper Elite",
        star: 4.2,
        review: 80,
        description: "A fast and efficient scalping bot for short-term trades.",
        leftInfo: { name: "Version", value: "3.1.0" },
        rightInfo: { name: "Last Update", value: "2023-08-20" },
        price: "$149",
        discount: "$199",
        finalPrice: "$149",
        category: "One-time purchase",
    },
    {
        id: 4,
        image: "https://placehold.co/600x400",
        platform: "MT4",
        indicator: "Hot",
        name: "Trend Master Pro",
        star: 4.7,
        review: 180,
        description: "An advanced trend-following bot for Forex and commodities trading.",
        leftInfo: { name: "Version", value: "1.5.0" },
        rightInfo: { name: "Last Update", value: "2024-01-10" },
        price: "$229",
        discount: "$299",
        finalPrice: "$229",
        category: "One-time purchase",
    },
    {
        id: 5,
        image: "https://placehold.co/600x400",
        platform: "MT5",
        indicator: "New",
        name: "Quantum Crypto Bot",
        star: 4.9,
        review: 320,
        description: "AI-powered trading bot specialized in high-volatility crypto markets.",
        leftInfo: { name: "Version", value: "4.0.2" },
        rightInfo: { name: "Last Update", value: "2024-02-25" },
        price: "$299",
        finalPrice: "$299",
        category: "One-time purchase",
    },
    {
        id: 6,
        image: "https://placehold.co/600x400",
        platform: "cTrader",
        indicator: "Popular",
        name: "Scalper Ultra",
        star: 4.3,
        review: 95,
        description: "Next-generation scalping bot with improved risk management.",
        leftInfo: { name: "Version", value: "3.5.1" },
        rightInfo: { name: "Last Update", value: "2024-03-12" },
        price: "$179",
        discount: "$249",
        finalPrice: "$179",
        category: "One-time purchase",
    }
]

const MainStorePage = () => {
    const { t } = useTranslation();
    const [products, setProducts] = useState(tempPointInfo);
    const [fillterPlatform, setFillterPlatform] = useState("all");
    const [sortBy, setSortBy] = useState("popularity");
    return (
        <Layout>
            <div className="flex flex-col gap-4 p-4 items-center bg-white min-h-[90vh] rounded-[6px]">
                <div className="text-center mb-6 px-4">
                    <h2 className="text-3xl font-bold mb-8 text-gray-900">{t('store_title')}</h2>
                    <p className="text-gray-600 max-w-3xl text-center">
                        {t('store_desc')}
                    </p>
                </div>
                <div className="w-full max-w-7xl">
                    <div className="mb-2 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="text-gray-700">
                            {t('store_filter')}
                        </div>
                        <div className="flex items-center gap-4">
                            <select
                                onChange={(e) => setFillterPlatform(
                                    e.target.value
                                )}
                                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option value="all">{t('store_all')}</option>
                                <option value="mt4">MetaTrader 4 (MT4)</option>
                                <option value="mt5">MetaTrader 5 (MT5)</option>
                                <option value="ctrader">cTrader</option>
                            </select>
                            <select
                                onChange={(e) => setSortBy(
                                    e.target.value
                                )}
                                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option value="popularity">{t('store_filter_popular')}</option>
                                <option value="rating">{t('store_filter_rating')}</option>
                                <option value="newest">{t('store_filter_newest')}</option>
                                <option value="price_low_high">{t('store_filter_price_low')}</option>
                                <option value="price_high_low">{t('store_filter_price_high')}</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                    {
                        products.map((product) => (
                            (fillterPlatform === "all" || product.platform.toLowerCase() === fillterPlatform) && (
                                <StoreProductCard
                                    key={product.id}
                                    {...product}
                                />
                            )
                        ))
                    }
                </div>
            </div >
        </Layout >
    );
};

export default MainStorePage;