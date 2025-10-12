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
                                <div className="grid md:grid-cols-1 grid-cols-2 lg:grid-cols-3 gap-6 w-full">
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

                <div className="grid md:grid-cols-1 grid-cols-2 lg:grid-cols-3  gap-6 w-full">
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