import React from 'react';
interface DataTableProps {
    data: {
        rank: number;
        productInfo: string;
        productLink: string;
        detail: number;
    }[];
    leftColumnName?: string;
    righColumnName?: string;
    style?: React.CSSProperties;
}
const DataTable: React.FC<DataTableProps> = ({ data, leftColumnName, righColumnName, style }) => {
    return (
        <div className="table" style={{ height: '100%' }}>
            <div className="table__header">
                <div className="left">
                    <p>Thứ hạng</p>
                    <p>{leftColumnName}</p>
                </div>
                <span className="right">{righColumnName}</span>
            </div>

            <div className="table__body">
                {data.map((item, index) => (
                    <div className="table__row" key={index}>
                        <div className="left">
                            <p className="rank">{item.rank}</p>
                            <p className="product-info"
                                onClick={() => window.open(item.productLink, '_blank')}
                            >{item.productInfo}</p>
                        </div>
                        <span className="right">
                            {item.detail}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );

};
export default DataTable;