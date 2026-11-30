// Kiểm tra dữ liệu form sản phẩm ở phía trình duyệt (Mục 4.2.2).
// Trả về object { tenTruong: thongBaoLoi }; rỗng nghĩa là hợp lệ.

const SKU_RE = /^[A-Z]{4}-\d{3}$/;

export function validateProduct(values) {
  const errors = {};

  const name = String(values.name ?? '').trim();
  if (!name) {
    errors.name = 'Vui lòng nhập tên sản phẩm.';
  } else if (name.length < 3) {
    errors.name = 'Tên sản phẩm phải có ít nhất 3 ký tự.';
  } else if (name.length > 100) {
    errors.name = 'Tên sản phẩm không được dài quá 100 ký tự.';
  }

  const sku = String(values.sku ?? '').trim();
  if (!sku) {
    errors.sku = 'Vui lòng nhập SKU.';
  } else if (!SKU_RE.test(sku)) {
    errors.sku = 'SKU phải có dạng ABCD-123: 4 chữ in hoa, dấu gạch ngang, 3 chữ số.';
  }

  if (!values.category) {
    errors.category = 'Vui lòng chọn danh mục.';
  }

  const priceRaw = String(values.price ?? '').trim();
  if (priceRaw === '') {
    errors.price = 'Vui lòng nhập giá.';
  } else if (!Number.isFinite(Number(priceRaw)) || Number(priceRaw) <= 0) {
    errors.price = 'Giá phải là số lớn hơn 0.';
  }

  const stockRaw = String(values.stock ?? '').trim();
  if (stockRaw === '') {
    errors.stock = 'Vui lòng nhập số lượng tồn kho.';
  } else if (!/^\d+$/.test(stockRaw)) {
    errors.stock = 'Tồn kho phải là số nguyên không âm.';
  }

  return errors;
}

// Dữ liệu gửi lên API: bỏ khoảng trắng thừa, ép giá và tồn kho về số.
export function toProductPayload(values) {
  return {
    name: String(values.name ?? '').trim(),
    sku: String(values.sku ?? '').trim(),
    category: values.category,
    price: Number(values.price),
    stock: Number(values.stock),
    status: values.status || 'active',
  };
}
