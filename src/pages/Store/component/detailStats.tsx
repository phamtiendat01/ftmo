import { useTranslation } from "react-i18next";

interface DetailStatsProps {
    profit: string;
    winrate: string;
    rr: string;
}

const DetailStats = (props: DetailStatsProps) => {
    const { t } = useTranslation();
    return (
        <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="!text-2xl font-bold text-gray-900 mb-6">{t('store_detail_product_stats_title')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-8 w-8 text-green-600 mx-auto mb-2"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
                    <div className="text-green-600 font-bold text-2xl">
                        {props.profit}
                    </div>
                    <div className="text-sm text-gray-600">{t('store_detail_product_stats_profitRate')}</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield h-8 w-8 text-blue-600 mx-auto mb-2"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg>
                    <div className="text-blue-600 font-bold text-2xl">
                        {props.winrate}
                    </div>
                    <div className="text-sm text-gray-600">{t('store_detail_product_stats_winrate')}</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bar-chart3 h-8 w-8 text-purple-600 mx-auto mb-2"><path d="M3 3v18h18"></path><path d="M18 17V9"></path><path d="M13 17V5"></path><path d="M8 17v-3"></path></svg>
                    <div className="text-purple-600 font-bold text-2xl">
                        {props.rr}
                    </div>
                    <div className="text-sm text-gray-600">{t('store_detail_product_stats_rr')}</div>
                </div>
            </div>
        </div>
    );
};

export default DetailStats;