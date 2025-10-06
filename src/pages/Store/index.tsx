import Layout from "Layout";
import { StoreProductCardtype } from "./type";
import StoreProductCard from "./component/productsCard";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import { toast } from "react-toastify";
import { API_URL } from "env";
import { Pagination } from "antd";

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
        image: "images/bot-store/mt5_auto_pips.png",
        platform: "MT5",
        indicator: "New",
        name: "Auto SL TP pips",
        star: 4.5,
        review: 120,
        description: "Expert Advisor (EA) for MetaTrader 5 helps you automatically set Stop Loss (SL) and Take Profit (TP) in preset pips as soon as you open a new order.",
        price: "$199",
        discount: "$299",
        finalPrice: "$199",
    },
    {
        id: 2,
        image: "images/bot-store/mt5_bull_bear.png",
        platform: "MT5",
        indicator: "Bestseller",
        name: "Bull Bear Splitter",
        star: 4.8,
        review: 250,
        description: "Bull Bear Splitter is an Expert Advisor for MT5 that helps you automatically open additional tracks on the chart based on the symbol you are trading.",
        price: "$249",
        finalPrice: "$249",
    },
    {
        id: 3,
        image: "images/bot-store/ct_bar_explosion.png",
        platform: "cTrader",
        indicator: "New",
        name: "Bar Explosion",
        star: 4.2,
        review: 80,
        description: "Unleash the power of Bars Explosion, a top-tier cTrader indicator designed to dominate your trading game.",
        price: "$149",
        discount: "$199",
        finalPrice: "$149",
    },
    {
        id: 4,
        image: "images/bot-store/ct_high_tf_plotter.png",
        platform: "cTrader",
        indicator: "New",
        name: "High TF Plotter",
        star: 4.9,
        review: 320,
        description: "Plots high TF price action on lower TF charts. Shows open/close, wicks, and key zones with bull/bear colors. Customizable.",
        price: "$299",
        finalPrice: "$299",
    },
    {
        id: 5,
        image: "images/bot-store/ct_pivot_classic.png",
        platform: "cTrader",
        indicator: "Popular",
        name: "Pivot Classic",
        star: 4.3,
        review: 95,
        description: "Pivot Points (also known as pivot points) is a technical analysis tool used to identify support (Support) and resistance (Resistance) forces on a price chart.",
        price: "$179",
        discount: "$249",
        finalPrice: "$179",
    },
    {
        id: 6,
        image: "images/bot-store/ct_risk_flow_bands.png",
        platform: "cTrader",
        indicator: "Popular",
        name: "Risk Flow Bands",
        star: 4.3,
        review: 95,
        description: "RISK BANDS is a technical indicator that displays two main bands (bands) around price to measure volatility and identify dynamic support/resistance zones.",
        price: "$179",
        discount: "$249",
        finalPrice: "$179",
    },
    {
        id: 7,
        image: "images/bot-store/ct_swing_point.png",
        platform: "cTrader",
        indicator: "Popular",
        name: "Swing Point",
        star: 4.3,
        review: 95,
        description: "Do you want to quickly identify Swing High – Swing Low on the chart without having to strain your eyes to scan each candle?",
        price: "$179",
        discount: "$249",
        finalPrice: "$179",
    },
    {
        id: 8,
        image: "images/bot-store/ct_time_marker.png",
        platform: "cTrader",
        indicator: "Popular",
        name: "Time Marker",
        star: 4.3,
        review: 95,
        description: "Time Marker is an indicator that helps you mark time right on the cTrader chart, extremely intuitive and easy to use.",
        price: "$179",
        discount: "$249",
        finalPrice: "$179",
    },
    {
        id: 9,
        image: "images/bot-store/ct_zigzag.png",
        platform: "cTrader",
        indicator: "Popular",
        name: "ZigZag",
        star: 4.3,
        review: 95,
        description: "ZigZag is a technical analysis tool used to filter out “noise” (market noise) on price charts.",
        price: "$179",
        discount: "$249",
        finalPrice: "$179",
    },
]

const MainStorePage = () => {
    const { t } = useTranslation();
    const [page, setPage] = useState(1);
    const [totalData, setTotalData] = useState(0);
    const [status, setStatus] = useState<'loading' | 'error' | 'success'>('loading');
    const [products, setProducts] = useState<StoreProductCardtype[]>([]);
    const [fillterPlatform, setFillterPlatform] = useState("all");
    const lang = 'en';
    const filteredProducts = products.filter(product => {
        if (fillterPlatform === "all") return true;
        if (product.platform === "all") return true;
        return product.platform === fillterPlatform
    });

    // get product from api
    async function fetchProducts(pageNumber: number = 1) {
        try {
            setStatus('loading');
            const response = await fetch(API_URL + `/api/v1/be/tools${pageNumber ? `?page=${pageNumber}` : ''}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
                },
            });
            const data = await response.json();
            if (data.status) {
                // map data to StoreProductCardtype
                setTotalData(data.data.total || 0);
                const mappedData: StoreProductCardtype[] = data.data.items.map((item: any) => ({
                    id: item.id,
                    image: item.image_url || "images/bot-store/mt5_auto_pips.png",
                    platform: item.platform,
                    indicator: item.indicator,
                    name: item.title && item.title[lang] ? item.title[lang] : 'No Title',
                    star: item.star,
                    review: item.review,
                    description: item.subtitle && item.subtitle[lang] ? item.subtitle[lang] : 'No Description',
                    price: `$${item.price}`,
                    discount: item.price_discount ? `$${item.price_discount}` : undefined,
                    finalPrice: `$${item.price_finalize}`,
                }));
                console.log("mappedData", mappedData);
                setProducts(mappedData);
                setStatus('success');
            } else {
                toast.error("Response not ok" + response.statusText);
            }
        }
        catch (error) {
            toast.error("Failed to fetch products. Please try again later." + error);
        }
    }

    useEffect(() => {
        fetchProducts();
    }, []);
    useEffect(() => {
        fetchProducts(page);
    }, [page]);
    useEffect(() => {
        setPage(1);
    }, [fillterPlatform]);

    return (
        <Layout>
            <Helmet>
                <title>{t('store_seo_title')}</title>
                <meta name="description" content={t('store_seo_desc')} />
                <link rel="canonical" href="/stores" />
                <meta name="keywords" content="Lumir Store, Trading Bots Automated Trading, MT4 Bots, MT5 Bots, cTrader Bots, Algorithmic Trading, Forex Tools, Crypto Trading Bots" />
                <meta property="og:title" content={t('store_seo_title')} />
                <meta property="og:description" content={t('store_seo_desc')} />
                <meta property="og:url" content="/stores" />
                <meta property="og:type" content="website" />
            </Helmet>
            <div className="flex flex-col gap-4 p-4 items-center bg-white min-h-[90vh] rounded-[6px]">
                {/* <div className="text-center mb-6 px-4">
                    <h2 className="text-3xl font-bold mb-8 text-gray-900">{t('store_title')}</h2>
                    <p className="text-gray-600 max-w-3xl text-center">
                        {t('store_desc')}
                    </p>
                </div> */}
                <div className="w-full max-w-7xl">
                    <div className="mb-2 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="text-gray-700">
                            {t('store_filter')}
                        </div>
                        <div className="flex items-center gap-4">
                            <select
                                value={fillterPlatform}
                                onChange={(e) => setFillterPlatform(e.target.value)}
                                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option value="all">{t('store_all')}</option>
                                <option value="MT4">MetaTrader 4 (MT4)</option>
                                <option value="MT5">MetaTrader 5 (MT5)</option>
                                <option value="cTrader">cTrader</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                    {status === 'loading' ? (
                        <div className="col-span-3 text-center text-gray-500">
                            Loading...
                        </div>
                    ) : status === 'error' ? (
                        <div className="col-span-3 text-center text-red-500">
                            Failed to load products. Please try again later.
                        </div>
                    ) :
                        (filteredProducts.length > 0) ? (
                            filteredProducts.map((product) => (
                                <StoreProductCard
                                    key={product.id}
                                    {...product}
                                />
                            ))
                        ) : (
                            <div className="col-span-3 text-center text-gray-500">
                                No products found.
                            </div>
                        )
                    }
                    <Pagination
                        className="col-span-3 flex justify-center mt-4"
                        current={page}
                        pageSize={10}
                        total={totalData}
                        onChange={(page) => setPage(page)}
                    />
                </div>
            </div >
        </Layout >
    );
};

export default MainStorePage;