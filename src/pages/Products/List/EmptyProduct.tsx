const EmptyProduct: React.FC = () => {
  return (
    <div className="eds-table__empty">
      <div className="product-no-result">
        <span className="sprites-product-list-no-product" />
        <div className="text">Không tìm thấy sản phẩm</div>
      </div>
    </div>
  )
}
export default EmptyProduct
