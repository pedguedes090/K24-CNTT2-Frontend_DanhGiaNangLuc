// Các hàm định dạng dùng chung cho trang quản trị TechZone.
import { categoryNames } from '../data/sample.js';

// Số sản phẩm trên một trang (Mục 4.3.2).
export const PAGE_SIZE = 12;

// Nhãn tiếng Việt cho trạng thái sản phẩm (Mục 4.1.3).
export const STATUS_LABELS = {
  active: 'Đang kinh doanh',
  inactive: 'Ngừng kinh doanh',
};

// 7490000 -> "7.490.000 ₫"
export function formatPrice(price) {
  const so = Number(price);
  if (!Number.isFinite(so)) return '—';
  return `${so.toLocaleString('vi-VN')} ₫`;
}

// Tên danh mục: ưu tiên danh sách lấy từ API, sau đó tới categoryNames của sample.js.
export function getCategoryName(categoryId, categories = []) {
  const timThay = categories.find((c) => c.id === categoryId);
  if (timThay) return timThay.name;
  return categoryNames[categoryId] ?? categoryId;
}

// Nhãn trạng thái, dự phòng chính giá trị gốc nếu API trả giá trị lạ.
export function getStatusLabel(status) {
  return STATUS_LABELS[status] ?? status;
}
