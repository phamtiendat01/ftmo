import React from "react";
import DownNarrowIcon from "components/Icon/DownNarrowIcon";
import DataTable from "./DataTable";

interface CategoryTierListProps {
    onClick?: (index: number) => void;
}

const CategoryTierList: React.FC<CategoryTierListProps> = ({ onClick }) => {
    const testData = [
        { rank: 1, productInfo: 'Sản phẩm A', productLink: '#', detail: 100 },
        { rank: 2, productInfo: 'Sản phẩm B', productLink: '#', detail: 80 },
        { rank: 3, productInfo: 'Sản phẩm C', productLink: '#', detail: 60 },
        { rank: 4, productInfo: 'Sản phẩm D', productLink: '#', detail: 40 },
        { rank: 5, productInfo: 'Sản phẩm E', productLink: '#', detail: 20 },
        { rank: 6, productInfo: 'Sản phẩm F', productLink: '#', detail: 10 },
        { rank: 7, productInfo: 'Sản phẩm G', productLink: '#', detail: 5 },
        { rank: 8, productInfo: 'Sản phẩm H', productLink: '#', detail: 3 },
        { rank: 9, productInfo: 'Sản phẩm I', productLink: '#', detail: 2 },
        { rank: 10, productInfo: 'Sản phẩm J', productLink: '#', detail: 1 },
    ]
    return (
        <div className="category-tier-list">
            <div className="category-tier-list-header">
                <h3>Thứ hạng ngành hàng</h3>
                <div className="category-tier-list-link" onClick={() => onClick && onClick(1)}>
                    Xem thêm
                    <div style={{ rotate: '270deg', marginLeft: '5px' }}>
                        <DownNarrowIcon color='rgb(46, 112, 255)' />
                    </div>
                </div>
            </div>
            <div className="category-tier-items">
                <DataTable data={testData} leftColumnName='Ngành hàng' righColumnName='Theo doanh số' />
            </div>
        </div>
    );
}


export default CategoryTierList;