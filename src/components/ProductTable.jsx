// Bảng sản phẩm 7 cột (Mục 4.1.2). Nhận prop products và render ProductRow cho mỗi dòng.
import ProductRow from './ProductRow.jsx';

export default function ProductTable({ products = [], categories = [], onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table className="product-table" data-testid="product-table">
        <thead>
          <tr>
            <th>Tên</th>
            <th>SKU</th>
            <th>Danh mục</th>
            <th>Giá</th>
            <th>Tồn kho</th>
            <th>Trạng thái</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <ProductRow
              key={product.id}
              product={product}
              categories={categories}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
