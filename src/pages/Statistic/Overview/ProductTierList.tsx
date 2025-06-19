import React from 'react';
import DataTable from './DataTable';
import DownNarrowIcon from 'components/Icon/DownNarrowIcon';
import DropDownSelectOption from './dropdownSelect';
import HelperHover from './Helper';


interface SliderChild {
    name: string;
    helpMessages?: string;
    children: React.ReactNode;
}

interface ProductTierListProps {
    onClick: (index: number) => void;
}

const ProductTierList: React.FC<ProductTierListProps> = ({ onClick }) => {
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
    const sliderChildren: SliderChild[] = [
        { name: 'Theo doanh số', helpMessages: '5 sản phẩm có tổng doanh số cao nhất (tính trên các đơn hàng đã được xác nhận) trong khoảng thời gian đã chọn.', children: <DataTable data={testData} leftColumnName='Thông tin sản phẩm' righColumnName='Theo doanh số' style={{ height: '170px' }} /> },
        { name: 'Theo số sản phẩm', helpMessages: '5 sản phẩm bán chạy nhất của Shop theo tổng số lượng sản phẩm đã xác nhận trong khoảng thời gian được chọn.', children: <DataTable data={testData} leftColumnName='Thông tin sản phẩm' righColumnName='Theo số sản phẩm' style={{ height: '170px' }} /> },
        { name: 'Theo lượt xem', helpMessages: 'Top 5 sản phẩm của Shop bạn có nhiều lượt xem nhất trong khoảng thời gian đã chọn.', children: <DataTable data={testData} leftColumnName='Thông tin sản phẩm' righColumnName='Theo lượt xem' style={{ height: '170px' }} /> },
        { name: 'Theo tỉ lệ chuyển đổi', helpMessages: 'Top 5 sản phẩm có tỉ lệ đặt hàng và đơn đã xác nhận cao nhất (số khách có đơn đã xác nhận chia cho số lượt truy cập)', children: <DataTable data={testData} leftColumnName='Thông tin sản phẩm' righColumnName='Theo tỉ lệ chuyển đổi' style={{ height: '170px' }} /> },
    ];

    const [selectedOption, setSelectedOption] = React.useState<number>(0);
    const [children, setChildren] = React.useState<React.ReactNode>(sliderChildren[0].children);
    const handleOptionClick = (index: number) => {
        setSelectedOption(index);
        setChildren(sliderChildren[index].children);
        const sliderItems = document.querySelectorAll('.slider-item');
    };

    const [dropdownSelectOptionOpen, setDropdownSelectOptionOpen] = React.useState<boolean>(false);
    const [dropdownSelectOptions, setDropdownSelectOptions] = React.useState<{ value: string; label: string; }>({
        value: '1',
        label: 'Tất cả các ngành hàng'
    })
    const handleDropdownSelectChange = (value: { value: string; label: string; }) => {
        setDropdownSelectOptions(value);
        setDropdownSelectOptionOpen(false);
    };
    return (
        <div className="product-tier-list">
            <div className="product-tier-list-header">
                <h3>Thứ hạng sản phẩm</h3>
                <div className="product-tier-list-link" onClick={() => onClick && onClick(1)}>
                    Xem thêm
                    <div style={{ rotate: '270deg', marginLeft: '5px' }}>
                        <DownNarrowIcon color='rgb(46, 112, 255)' />
                    </div>
                </div>
            </div>
            <div className='product-tier-slider-container'>
                {
                    sliderChildren.map((item, index) => (
                        <div
                            key={index}
                            onClick={e => handleOptionClick(index)}
                            className={`product-tier-slider-item${selectedOption === index ? ' active' : ''}`}
                            ref={el => {
                                if (selectedOption === index && el) {
                                    const container = el.parentElement as HTMLElement;
                                    if (container) {
                                        container.style.setProperty('--active-line-width', `${el.offsetWidth}px`);
                                        container.style.setProperty('--active-line-left', `${el.offsetLeft}px`);
                                    }
                                }
                            }}
                        >
                            <h3 style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px' }}>{item.name}  <HelperHover message={item.helpMessages} /></h3>
                        </div>
                    ))
                }
                <div style={{
                    width: 'fit-content',
                    height: '100%',
                    position: 'absolute',
                    top: '0',
                    right: '0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <DropDownSelectOption
                        displaySelect={
                            <div>{dropdownSelectOptions.label}</div>
                        }
                        option={[]}
                        value={dropdownSelectOptions}
                        customOptionView={true}
                        customOptionViewComponent={(onClick: () => void) => (
                            <div className="product-tier-slider-dropdown-options" style={dropdownSelectOptionOpen ? { width: '400px' } : { width: '200px' }}>
                                <div className="product-tier-slider-dropdown-options-list">
                                    <p
                                        className={dropdownSelectOptions.value === '1' ? 'active' : ''}
                                        onClick={() => {
                                            handleDropdownSelectChange({ value: '1', label: 'Tất cả các ngành hàng' });
                                            onClick();
                                        }}>Tất cả các ngành hàng</p>
                                    <p
                                        className={dropdownSelectOptionOpen ? 'active' : ''}
                                        onClick={() => {
                                            setDropdownSelectOptionOpen(!dropdownSelectOptionOpen);
                                        }}
                                    >

                                        Thời trang nam
                                        <p style={{ rotate: '270deg', width: '20px', padding: 0, margin: 0, height: '20px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <DownNarrowIcon />
                                        </p>
                                    </p>
                                </div>
                                {
                                    dropdownSelectOptionOpen &&
                                    <div className="product-tier-slider-dropdown-options-expand">
                                        <p
                                            className={dropdownSelectOptions.value === '2' ? 'active' : ''}
                                            onClick={() => {
                                                handleDropdownSelectChange({ value: '2', label: 'Áo sơ mi' });
                                                onClick();
                                            }}>Áo sơ mi</p>
                                        <p
                                            className={dropdownSelectOptions.value === '3' ? 'active' : ''}
                                            onClick={() => {
                                                handleDropdownSelectChange({ value: '3', label: 'Quần' });
                                                onClick();
                                            }}>Quần</p>
                                        <p
                                            className={dropdownSelectOptions.value === '4' ? 'active' : ''}
                                            onClick={() => {
                                                handleDropdownSelectChange({ value: '4', label: 'Giày' });
                                                onClick();
                                            }}>Giày</p>
                                        <p
                                            className={dropdownSelectOptions.value === '5' ? 'active' : ''}
                                            onClick={() => {
                                                handleDropdownSelectChange({ value: '5', label: 'Phụ kiện' });
                                                onClick();
                                            }}>Phụ kiện</p>
                                    </div>
                                }
                            </div>
                        )}
                    />
                </div>

                <div className="product-tier-slider-active-line" />
            </div>

            <div className='product-tier-slider-content'>
                {children}
            </div>

        </div>
    );
}

export default ProductTierList;