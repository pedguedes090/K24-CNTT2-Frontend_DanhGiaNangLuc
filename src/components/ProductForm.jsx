// Form thêm/sửa sản phẩm (Mục 4.2.2, 4.2.3, 4.2.4).
// - Kiểm tra dữ liệu trước khi gọi API, lỗi hiện ngay dưới từng trường.
// - Nút lưu bị khoá trong lúc chờ API và bấm nhiều lần cũng chỉ gửi một request.
import { useRef, useState } from 'react';
import { validateProduct, toProductPayload } from '../utils/validateProduct.js';

const EMPTY_VALUES = {
  name: '',
  sku: '',
  category: '',
  price: '',
  stock: '',
  status: 'active',
};

export default function ProductForm({ initialValues, categories = [], onSubmit, submitLabel = 'Lưu' }) {
  const [values, setValues] = useState({ ...EMPTY_VALUES, ...initialValues });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  // Dùng ref để chặn 2 lần bấm trong cùng một nhịp render.
  const inFlight = useRef(false);

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setFormError(null);
  };

  async function handleSubmit(event) {
    event.preventDefault();
    if (inFlight.current) return;

    const found = validateProduct(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return; // dữ liệu sai thì không gọi API

    inFlight.current = true;
    setSubmitting(true);
    setFormError(null);
    try {
      await onSubmit(toProductPayload(values));
    } catch (err) {
      const status = err?.response?.status;
      const data = err?.response?.data;
      if (data?.field && (status === 400 || status === 409)) {
        // Ví dụ 409 khi SKU trùng: hiện message của server ngay dưới ô SKU.
        setErrors({ [data.field]: data.message });
      } else if (status === 404) {
        setFormError('Không tìm thấy sản phẩm');
      } else {
        setFormError(data?.message || 'Có lỗi xảy ra, vui lòng thử lại.');
      }
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  }

  return (
    <form className="product-form" data-testid="product-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="name">Tên sản phẩm</label>
        <input
          id="name"
          name="name"
          type="text"
          data-testid="input-name"
          value={values.name}
          onChange={handleChange('name')}
          placeholder="Ví dụ: Điện thoại Zen X1"
        />
        {errors.name && (
          <p className="field-error" data-testid="field-error-name">
            {errors.name}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="sku">SKU</label>
        <input
          id="sku"
          name="sku"
          type="text"
          data-testid="input-sku"
          value={values.sku}
          onChange={handleChange('sku')}
          placeholder="ABCD-123"
        />
        {errors.sku && (
          <p className="field-error" data-testid="field-error-sku">
            {errors.sku}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="category">Danh mục</label>
        <select
          id="category"
          name="category"
          data-testid="input-category"
          value={values.category}
          onChange={handleChange('category')}
        >
          <option value="">— Chọn danh mục —</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        {errors.category && (
          <p className="field-error" data-testid="field-error-category">
            {errors.category}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="price">Giá (₫)</label>
        <input
          id="price"
          name="price"
          type="number"
          min="0"
          step="1"
          data-testid="input-price"
          value={values.price}
          onChange={handleChange('price')}
          placeholder="7490000"
        />
        {errors.price && (
          <p className="field-error" data-testid="field-error-price">
            {errors.price}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="stock">Tồn kho</label>
        <input
          id="stock"
          name="stock"
          type="number"
          min="0"
          step="1"
          data-testid="input-stock"
          value={values.stock}
          onChange={handleChange('stock')}
          placeholder="0"
        />
        {errors.stock && (
          <p className="field-error" data-testid="field-error-stock">
            {errors.stock}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="status">Trạng thái</label>
        <select
          id="status"
          name="status"
          data-testid="input-status"
          value={values.status}
          onChange={handleChange('status')}
        >
          <option value="active">Đang kinh doanh</option>
          <option value="inactive">Ngừng kinh doanh</option>
        </select>
      </div>

      {formError && (
        <p className="error-message" data-testid="error-message">
          {formError}
        </p>
      )}

      <div className="form-actions">
        <button
          type="submit"
          className="btn btn-primary"
          data-testid="submit-button"
          disabled={submitting}
        >
          {submitting ? 'Đang lưu…' : submitLabel}
        </button>
      </div>
    </form>
  );
}
