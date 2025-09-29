// StoreProductCardtype use for product card in store page
interface StoreProductCardtype {
    id: number;
    image: string;
    platform: string;
    indicator: string;
    //
    name: string;
    star: number;
    review: number;
    //
    description: string;
    //
    leftInfo: {
        name: string;
        value: string;
    }
    rightInfo: {
        name: string;
        value: string;
    }
    //
    price: string;
    discount?: string;
    finalPrice: string;
    category?: string;
    //

}

// DetailProductStatsInfo use for stats info in detail product page
interface DetailProductStatsInfo {
    profit: string;
    winrate: string;
    rr: string;
}

// DetailProductFeaturesInfo use for features info in detail product page
interface DetailProductFeaturesInfo {
    mainFeature: string[];
    detail: string;
}

// DetailProductGuildInfo use for guide info in detail product page
interface DetailProductGuildInfo {
    video: {
        duration: string;
        url: string;
        difficulty: string;
        language: {
            name: string;
            icon: string;
            url: string;
        }[];
    };
    document: {
        totalPages: number;
        url: string;
        option: string[];
        language: {
            name: string;
            icon: string;
            url: string;
        }[];
    };
}

// platformDetail use for platform detail page
interface platformDetail {
    name: string;
    code: string;
    icon: string;
    description: string;
    features: string[];
    downloadLink: string;
}

// StoreProductDetailtype use for detail product page
interface StoreProductDetailtype extends StoreProductCardtype {
    numBuyer: number;
    stats: DetailProductStatsInfo;
    features: DetailProductFeaturesInfo;
    guide: DetailProductGuildInfo;
}


export type {
    StoreProductCardtype,
    StoreProductDetailtype,
    DetailProductStatsInfo,
    DetailProductFeaturesInfo,
    DetailProductGuildInfo,
    platformDetail
};