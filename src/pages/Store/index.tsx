import Layout from "Layout";
import { StoreProductCardtype } from "./type";
import StoreProductCard from "./component/productsCard";
import { useEffect, useMemo, useState } from "react";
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
    const [allProducts, setAllProducts] = useState<StoreProductCardtype[]>([]);
    const [purchasedToolIds, setPurchasedToolIds] = useState<Set<number>>(new Set());
    const [purchasedProducts, setPurchasedProducts] = useState<StoreProductCardtype[]>([]);
    const [fillterPlatform, setFillterPlatform] = useState("all");
    const [purchasedPage, setPurchasedPage] = useState(1);
    const [purchasedTotalData, setPurchasedTotalData] = useState(0);
    const [purchasedFilterPlatform, setPurchasedFilterPlatform] = useState("all");
    const lang = 'en';

    const filteredProducts = useMemo(() => {
        let filtered = allProducts;
        if (fillterPlatform !== "all") {
            filtered = filtered.filter(product => product.platform === fillterPlatform);
        }
        setTotalData(filtered.length);
        return filtered;
    }, [allProducts, fillterPlatform]);

    const paginatedProducts = useMemo(() => {
        const startIndex = (page - 1) * 10;
        return filteredProducts.slice(startIndex, startIndex + 10);
    }, [filteredProducts, page]);

    const filteredPurchasedProducts = useMemo(() => {
        let filtered = purchasedProducts;
        if (purchasedFilterPlatform !== "all") {
            filtered = filtered.filter(product => product.platform === purchasedFilterPlatform);
        }
        setPurchasedTotalData(filtered.length);
        return filtered;
    }, [purchasedProducts, purchasedFilterPlatform]);

    const paginatedPurchasedProducts = useMemo(() => {
        const startIndex = (purchasedPage - 1) * 10;
        return filteredPurchasedProducts.slice(startIndex, startIndex + 10);
    }, [filteredPurchasedProducts, purchasedPage]);

    // fetch orders once
    async function fetchOrders() {
        try {
            const userData = localStorage.getItem('user');
            const user = userData ? JSON.parse(userData) : null;
            if (!user?.id) return;

            const responseOrder = await fetch(`${API_URL}/api/v1/be/orders?user_id=${user.id}&status=paid`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
                },
            });

            const dataOrder = await responseOrder.json();
            const purchasedIds = new Set<number>();
            if (dataOrder.status && dataOrder.data && Array.isArray(dataOrder.data.items)) {
                dataOrder.data.items.forEach((order: any) => {
                    if (Array.isArray(order.tool_id)) {
                        order.tool_id.forEach((toolId: any) => {
                            if (typeof toolId === 'number') {
                                purchasedIds.add(toolId);
                            }
                        });
                    } else if (typeof order.tool_id === 'number') {
                        purchasedIds.add(order.tool_id);
                    }
                });
            }
            setPurchasedToolIds(purchasedIds);
        } catch (error) {
            console.error('Failed to fetch orders:', error);
        }
    }

    // get all products from api (no pagination)
    async function fetchProducts() {
        try {
            setStatus('loading');
            const response = await fetch(API_URL + `/api/v1/be/tools`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
                },
            });
            const data = await response.json();

            if (data.status) {
                // map data to StoreProductCardtype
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

                // Filter out purchased products for available list
                const nonPurchased = mappedData.filter(product => !purchasedToolIds.has(product.id));
                setAllProducts(nonPurchased);

                // Filter purchased products
                const purchased = mappedData.filter(product => purchasedToolIds.has(product.id));
                setPurchasedProducts(purchased);

                setStatus('success');
            } else {
                toast.error("Response not ok" + response.statusText);
                setStatus('error');
            }
        } catch (error) {
            toast.error("Failed to fetch products. Please try again later." + error);
            setStatus('error');
        }
    }

    useEffect(() => {
        fetchOrders();
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [purchasedToolIds]);

    useEffect(() => {
        setPage(1);
    }, [fillterPlatform]);

    useEffect(() => {
        setPurchasedPage(1);
    }, [purchasedFilterPlatform]);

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
            {purchasedProducts.length > 0 ? (
                <>
                    <div className='numerologist-product'>
                        <div className="w-full header-content flex justify-between px-3 product-header py-2">
                            <h2 className="text-lg font-semibold title-latest-product text-[var(--primary-color)]">{t('purchasedTools')}</h2>
                        </div>
                    </div>
                    <div className="flex flex-col gap-4 p-4 items-center bg-white min-h-[90vh] rounded-[6px]">
                        {/* Purchased Products Section */}
                        {purchasedProducts.length > 0 && (
                            <div className="w-full max-w-7xl">
                                <div className="mb-2 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                    <div className="text-gray-700">
                                        {t('store_filter') || 'Filter'}
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <select
                                            value={purchasedFilterPlatform}
                                            onChange={(e) => setPurchasedFilterPlatform(e.target.value)}
                                            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                            <option value="all">{t('store_all')}</option>
                                            <option value="MT4">MetaTrader 4 (MT4)</option>
                                            <option value="MT5">MetaTrader 5 (MT5)</option>
                                            <option value="cTrader">cTrader</option>
                                        </select>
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
                                    ) : paginatedPurchasedProducts.length > 0 ? (
                                        paginatedPurchasedProducts.map((product) => (
                                            <StoreProductCard
                                                key={product.id}
                                                {...product}
                                                isPurchased={true}
                                            />
                                        ))
                                    ) : (
                                        <div className="col-span-3 text-center text-gray-500">
                                            No purchased products found.
                                        </div>
                                    )}
                                    <Pagination
                                        className="col-span-3 flex justify-center mt-4"
                                        current={purchasedPage}
                                        pageSize={10}
                                        total={purchasedTotalData}
                                        onChange={(page) => setPurchasedPage(page)}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </>
            ) : (<></>)}

            <div className={`numerologist-product ${purchasedProducts.length > 0 ? 'mt-10' : ''}`}>
                <div className="w-full header-content flex justify-between px-3 product-header !mb-4 py-2">
                    <h2 className="text-lg font-semibold title-latest-product text-[var(--primary-color)]">{t('lastedTools')}</h2>
                </div>
            </div>
            <div className="flex flex-col gap-4 p-4 items-center bg-white min-h-[90vh] rounded-[6px]">

                {/* Available Products Section */}
                <div className="w-full max-w-7xl">

                    <div className="mb-2 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="text-gray-700">
                            {t('store_filter') || 'Filter'}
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
                        (paginatedProducts.length > 0) ? (
                            paginatedProducts.map((product) => (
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
            </div>

        </Layout >
    );
};

export default MainStorePage;