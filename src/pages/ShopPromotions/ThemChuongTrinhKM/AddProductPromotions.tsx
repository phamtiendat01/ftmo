import React, { useState } from 'react';
import { Button, Input, Switch, Tooltip, Typography, Checkbox } from 'antd';
import { PlusOutlined, DeleteOutlined, PictureOutlined, DragOutlined } from '@ant-design/icons';
import TiptoolSVG from 'pages/ShopReview/components/TiptoolSVG';

interface Variant {
    id: string;
    name: string;
    originalPrice: number;
    discountedPrice: number;
    promotion: string;
    quantity: number;
    stock: number;
    limit: number;
    visible: boolean;
    selected: boolean;
}

interface Product {
    id: number;
    name: string;
    image: string;
    limit: number;
    selected: boolean;
    variants: Variant[];
}

interface FlashSaleProductTableProps {
    openModal: () => void;
}

const FlashSaleProductManager: React.FC<FlashSaleProductTableProps> = (ChildProps) => {
    const [products, setProducts] = useState<Product[]>([
        {
            id: 1,
            name: 'Sản phẩm A',
            image: 'https://down-bs-vn.img.susercontent.com/sg-11134201-22120-ouccvwi2smlvde_tn.webp',
            limit: 5,
            selected: false,
            variants: [
                {
                    id: 'v1',
                    name: 'Size M',
                    originalPrice: 200000,
                    discountedPrice: 180000,
                    promotion: '10%',
                    quantity: 50,
                    stock: 100,
                    limit: 2,
                    visible: true,
                    selected: false,
                },
                {
                    id: 'v2',
                    name: 'Size L',
                    originalPrice: 200000,
                    discountedPrice: 170000,
                    promotion: '15%',
                    quantity: 30,
                    stock: 80,
                    limit: 1,
                    visible: true,
                    selected: false,
                },
            ],
        },
        {
            id: 2,
            name: 'Sản phẩm A',
            image: 'https://down-bs-vn.img.susercontent.com/sg-11134201-22120-ouccvwi2smlvde_tn.webp',
            limit: 5,
            selected: false,
            variants: [
                {
                    id: 'v12',
                    name: 'Size M',
                    originalPrice: 200000,
                    discountedPrice: 180000,
                    promotion: '10%',
                    quantity: 50,
                    stock: 100,
                    limit: 2,
                    visible: true,
                    selected: false,
                },
                {
                    id: 'v22',
                    name: 'Size L',
                    originalPrice: 200000,
                    discountedPrice: 170000,
                    promotion: '15%',
                    quantity: 30,
                    stock: 80,
                    limit: 1,
                    visible: true,
                    selected: false,
                },
            ],
        },
    ]);

    const [bulkData, setBulkData] = useState({
        promotion: '',
        quantity: '',
        limit: '',
        discountedPrice: '',
    });

    const toggleProductSelection = (productId: number) => {
        setProducts(prev =>
            prev.map(p => {
                if (p.id === productId) {
                    const selected = !p.selected;
                    return {
                        ...p,
                        selected,
                        variants: p.variants.map(v => ({ ...v, selected })),
                    };
                }
                return p;
            }),
        );
    };

    const toggleVariantSelection = (productId: number, variantId: string) => {
        setProducts(prev =>
            prev.map(p => {
                if (p.id === productId) {
                    const updatedVariants = p.variants.map(v =>
                        v.id === variantId ? { ...v, selected: !v.selected } : v,
                    );
                    const allSelected = updatedVariants.every(v => v.selected);
                    return { ...p, selected: allSelected, variants: updatedVariants };
                }
                return p;
            }),
        );
    };

    const handleCheckAll = (checked: boolean) => {
        setProducts(prev =>
            prev.map(p => ({
                ...p,
                selected: checked,
                variants: p.variants.map(v => ({ ...v, selected: checked })),
            })),
        );
    };

    const deleteProduct = (id: number) => {
        setProducts(prev => prev.filter(p => p.id !== id));
    };

    const selectedCount = products.reduce(
        (total, p) => total + p.variants.filter(v => v.selected).length,
        0,
    );

    const handleBulkUpdate = () => {
        const bulk = { ...bulkData };

        const updated = products.map(product => {
            const updatedVariants = product.variants.map(variant =>
                variant.selected
                    ? {
                        ...variant,
                        promotion: bulk.promotion.trim() !== '' ? bulk.promotion : variant.promotion,
                        discountedPrice: bulk.discountedPrice.trim() !== '' ? Number(bulk.discountedPrice) : variant.discountedPrice,
                        quantity: bulk.quantity.trim() !== '' ? Number(bulk.quantity) : variant.quantity,
                        limit: bulk.limit.trim() !== '' ? Number(bulk.limit) : variant.limit,
                    }
                    : variant
            );

            // Nếu có variant được chọn và có giá trị bulk.limit -> cập nhật product.limit
            const hasSelectedVariant = product.variants.some(v => v.selected);
            const newLimit = bulk.limit.trim() !== '' ? Number(bulk.limit) : product.limit;

            return {
                ...product,
                limit: hasSelectedVariant && bulk.limit.trim() !== '' ? newLimit : product.limit,
                variants: updatedVariants,
            };
        });

        setProducts(updated);
        setBulkData({
            promotion: '',
            discountedPrice: '',
            quantity: '',
            limit: '',
        });
    };


    const updateProductLimit = (productId: number, newLimit: number) => {
        setProducts((prevProducts) =>
            prevProducts.map((product) => {
                if (product.id !== productId) return product;

                // Cập nhật product.limit và tất cả variant.limit
                return {
                    ...product,
                    limit: newLimit,
                    variants: product.variants.map((variant) => ({
                        ...variant,
                        limit: newLimit,
                    })),
                };
            })
        );
    };

    const handleBulkDelete = () => {
        const updated = products.map(product => ({
            ...product,
            variants: product.variants.filter(variant => !variant.selected)
        }));
        setProducts(updated);
    };

    const handleBulkToggle = (status: boolean) => {
        const updated = products.map(product => ({
            ...product,
            variants: product.variants.map(variant =>
                variant.selected ? { ...variant, visible: status } : variant
            )
        }));
        setProducts(updated);
    };

    const updateVariantField = (
        productId: number,
        variantId: string,
        key: keyof Variant,
        value: string | number | boolean
    ) => {
        setProducts(prev =>
            prev.map(p =>
                p.id === productId
                    ? {
                        ...p,
                        variants: p.variants.map(v =>
                            v.id === variantId ? { ...v, [key]: value } : v
                        ),
                    }
                    : p
            )
        );
    };

    function openModal(event: React.MouseEvent<HTMLElement, MouseEvent>): void {
        if (typeof ChildProps.openModal === 'function') {
            ChildProps.openModal();
        }
    }

    return (
        <div>
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
                <div className="text-base font-medium">
                    <Typography.Title level={4} style={{ marginBottom: 8 }}>Sản phẩm khuyến mãi</Typography.Title>
                    Tổng cộng {products.length} sản phẩm
                </div>
                <Button
                    color="danger"
                    variant="outlined"
                    style={{ height: 32 }}
                    onClick={openModal}
                    icon={<PlusOutlined />}
                >Chọn sản phẩm</Button>
            </div>

            {/* Bulk Edit Panel */}
            <div className="grid grid-cols-16 gap-3 items-start border border-gray-200 rounded p-4 mb-4 bg-gray-50">
                <div className="col-span-3 font-medium text-gray-700 pt-1">
                    <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 4 }}>Chỉnh sửa hàng loạt</div>
                    <div style={{ fontSize: 14, color: '#666' }}>Đã chọn {selectedCount} phân loại hàng</div>
                </div>

                <div className="col-span-2">
                    <label className="text-xs text-gray-500 block mb-1">Khuyến mãi</label>
                    <Input
                        size="small"
                        placeholder="%"
                        value={bulkData.promotion}
                        onChange={(e) =>
                            setBulkData({ ...bulkData, promotion: e.target.value })
                        }
                    />
                </div>

                <div className="col-span-2">
                    <label className="text-xs text-gray-500 block mb-1">Giá đã giảm</label>
                    <Input
                        size="small"
                        placeholder="Giá"
                        value={bulkData.discountedPrice}
                        onChange={(e) =>
                            setBulkData({ ...bulkData, discountedPrice: e.target.value })
                        }
                    />
                </div>

                <div className="col-span-2">
                    <label className="text-xs text-gray-500 block mb-1">Số lượng KM</label>
                    <Input
                        size="small"
                        placeholder="Số lượng"
                        value={bulkData.quantity}
                        onChange={(e) =>
                            setBulkData({ ...bulkData, quantity: e.target.value })
                        }
                    />
                </div>

                <div className="col-span-2">
                    <label className="text-xs text-gray-500 block mb-1">Giới hạn đặt hàng</label>
                    <Input
                        size="small"
                        placeholder="Giới hạn"
                        value={bulkData.limit}
                        onChange={(e) =>
                            setBulkData({ ...bulkData, limit: e.target.value })
                        }
                    />
                </div>

                <div className="col-span-5 flex justify-end gap-2 items-end">
                    <Button style={{ height: 32 }} type="primary" danger size="small" onClick={handleBulkUpdate}>
                        Cập nhật
                    </Button>
                    <Button style={{ height: 32 }} size="small" onClick={() => handleBulkToggle(true)}>
                        Bật hiển thị
                    </Button>
                    <Button style={{ height: 32 }} size="small" onClick={() => handleBulkToggle(false)}>
                        Tắt hiển thị
                    </Button>
                    <Button style={{ height: 32 }} size="small" danger onClick={handleBulkDelete}>
                        Xoá
                    </Button>
                </div>
            </div>

            {/* Header Row */}
            <div className="grid grid-cols-12 gap-2 text-gray-600 text-xs font-semibold py-2 border-b border-gray-200">
                <div className="col-span-3 flex items-center gap-2">
                    <div className="t-check-customer">
                        <Checkbox checked={products.every(p => p.selected)} onChange={e => handleCheckAll(e.target.checked)} />
                    </div>
                    Phân loại hàng
                </div>
                <div className="col-span-1">Giá gốc</div>
                <div className="col-span-1">Giá đã giảm</div>
                <div className="col-span-1">Khuyến mãi</div>
                <div className="col-span-1" style={{ display: 'flex', gap: 4 }}>Kho<TiptoolSVG prompt='Tổng số sản phẩm khả dụng' /></div>
                <div className="col-span-1" style={{ display: 'flex', gap: 4 }}>SL SP KM <TiptoolSVG prompt='TSố lượng sản phẩm dành riêng cho Chương trình khuyến mãi. Để đảm bảo đủ sản phẩm được dành cho chương trình, số lượng này sẽ được trừ khỏi tổng số lượng của sản phẩm cho đến khi chương trình kết thúc. Nếu số sản phẩm khuyến mãi được cài đặt "Không giới hạn", toàn bộ sản phẩm sẽ bán với giá khuyến mãi trong suốt thời gian diễn ra chương trình.' /></div>
                <div className="col-span-1" style={{ display: 'flex', gap: 4 }}>Giới hạn ĐH<TiptoolSVG prompt='Số lượng sản phẩm tối đa Người mua có thể mua trong Chương trình giảm giá' /></div>
                <div className="col-span-1">Hiển thị</div>
                <div className="col-span-2" style={{ textAlign: 'center' }}>Hành động</div>
            </div>

            {/* Products */}
            {products.map(product => (
                <div key={product.id} className="border border-gray-200 rounded mt-3" style={{ fontSize: 14 }}>
                    {/* Product Box */}
                    <div className="grid grid-cols-12 gap-2 items-center py-2 px-2 bg-gray-50 rounded-t">
                        <div className="col-span-8 flex items-center gap-2">
                            <div className="col-span-3 flex items-center gap-2">
                                <div className="t-check-customer">
                                    <Checkbox checked={product.selected} onChange={() => toggleProductSelection(product.id)} />
                                </div>
                                <div className="col-span-3 flex items-center gap-2">
                                    <img src={product.image} alt={product.name} className="w-10 h-10 object-cover" />
                                    <span className="font-medium">{product.name}</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-span-1">
                            <Input
                                size="small"
                                value={product.limit}
                                onChange={(e) =>
                                    updateProductLimit(product.id, Number(e.target.value))
                                }
                            />
                        </div>
                        <div className="col-span-3 flex gap-2 justify-end">
                            {/* <Tooltip title="Kéo để di chuyển">
                                <Button
                                    icon={<DragOutlined />}
                                    size="small"
                                    style={{
                                        width: 32,
                                        height: 32,
                                        borderRadius: '50%',
                                        backgroundColor: '#fff',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                />
                            </Tooltip>

                            <Tooltip title="Xem hình">
                                <Button
                                    icon={<PictureOutlined />}
                                    size="small"
                                    style={{
                                        width: 32,
                                        height: 32,
                                        borderRadius: '50%',
                                        backgroundColor: '#fff',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                />
                            </Tooltip> */}

                            <Tooltip title="Xoá">
                                <Button
                                    icon={<DeleteOutlined />}
                                    size="small"
                                    danger
                                    onClick={() => deleteProduct(product.id)}
                                    style={{
                                        width: 32,
                                        height: 32,
                                        borderRadius: '50%',
                                        backgroundColor: '#fff',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                />
                            </Tooltip>
                        </div>
                    </div>

                    {/* Variant Rows */}
                    {product.variants.map(variant => (
                        <div
                            key={variant.id}
                            className="grid grid-cols-12 gap-2 items-center px-2 py-2 border-t border-gray-100"
                        >
                            <div className="col-span-3">
                                <div className="col-span-3 flex items-center gap-2">
                                    <div className="t-check-customer">
                                        <Checkbox checked={variant.selected} onChange={() => toggleVariantSelection(product.id, variant.id)} />
                                    </div>
                                    {variant.name}
                                </div>
                            </div>
                            <div className="col-span-1">{variant.originalPrice.toLocaleString()}</div>
                            <div className="col-span-2 flex items-center space-x-2">
                                <Input
                                    size="small"
                                    className="flex-1"
                                    value={variant.discountedPrice}
                                    onChange={(e) => updateVariantField(product.id, variant.id, 'discountedPrice', Number(e.target.value))}
                                />

                                <span style={{ marginLeft: 4, marginRight: 4, fontSize: 10 }}> Hoặc</span> {/* chữ hoặc dấu phân cách */}

                                <Input
                                    size="small"
                                    className="flex-1"
                                    value={variant.promotion}
                                    onChange={(e) => updateVariantField(product.id, variant.id, 'promotion', e.target.value)}
                                />
                            </div>
                            <div className="col-span-1">{variant.stock}</div>
                            <div className="col-span-1">
                                <Input
                                    size="small"
                                    value={variant.quantity}
                                    onChange={(e) => updateVariantField(product.id, variant.id, 'quantity', Number(e.target.value))}
                                />
                            </div>
                            <div className="col-span-1">
                                {/* <Input
                                    size="small"
                                    value={variant.limit}
                                    onChange={(e) => updateVariantField(product.id, variant.id, 'limit', Number(e.target.value))}
                                /> */}
                            </div>
                            <div className="col-span-1">
                                <Switch
                                    className="custom-switch-5c7"
                                    checked={variant.visible}
                                    size="small"
                                    onChange={(checked) => updateVariantField(product.id, variant.id, 'visible', checked)}
                                />
                            </div>
                            <div className="col-span-2" />
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default FlashSaleProductManager;
