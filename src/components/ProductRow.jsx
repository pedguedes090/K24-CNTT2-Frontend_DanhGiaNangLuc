// Một dòng sản phẩm trong bảng (Mục 4.1.2, 4.1.3).
import { formatPrice, getCategoryName, getStatusLabel } from '../utils/format.js';

export default function ProductRow({ product, categories = [], onEdit, onDelete }) {
  return (
    <tr data-testid="product-row">
      <td data-label="Tên">{product.name}</td>
      <td data-label="SKU">{product.sku}</td>
      <td data-label="Danh mục">{getCategoryName(product.category, categories)}</td>
      <td data-label="Giá">{formatPrice(product.price)}</td>
      <td data-label="Tồn kho">
        {Number(product.stock) === 0 ? (
          <span className="out-of-stock">Tạm hết</span>
        ) : (
          product.stock
        )}
      </td>
      <td data-label="Trạng thái">
        <span className={`badge ${product.status}`} data-testid="product-status">
          {getStatusLabel(product.status)}
        </span>
      </td>
      <td data-label="Thao tác">
        <div className="row-actions">
          <button
            type="button"
            className="btn btn-ghost"
            data-testid="edit-button"
            onClick={() => onEdit?.(product)}
          >
            Sửa
          </button>
          <button
            type="button"
            className="btn btn-danger"
            data-testid="delete-button"
            onClick={() => onDelete?.(product)}
          >
            Xoá
          </button>
        </div>
      </td>
    </tr>
  );
}
