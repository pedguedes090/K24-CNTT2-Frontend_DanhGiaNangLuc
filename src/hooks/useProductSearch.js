// Hook đã sửa cho Mục 4.3.4c.
// Khác hook AI ở chỗ: mỗi lần tham số đổi thì request cũ bị huỷ bằng AbortController
// và kết quả của request cũ không bao giờ được ghi vào state, nên danh sách luôn khớp
// với từ khoá / bộ lọc / trang mới nhất kể cả khi mạng chậm.
import { useCallback, useEffect, useState } from 'react';
import api from '../api/axiosClient.js';
import { PAGE_SIZE } from '../utils/format.js';

export default function useProductSearch({
  q = '',
  category = '',
  status = '',
  page = 1,
  limit = PAGE_SIZE,
} = {}) {
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  const tuKhoa = String(q ?? '').trim();

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    api
      .get('/products', {
        params: { q: tuKhoa, category, status, page, limit },
        signal: controller.signal,
      })
      .then((res) => {
        if (controller.signal.aborted) return;
        setData(res.data?.data ?? []);
        setTotal(res.data?.total ?? 0);
        setLoading(false);
      })
      .catch((err) => {
        // Request bị huỷ vì tham số đã đổi: im lặng bỏ qua, không báo lỗi.
        if (controller.signal.aborted || err?.code === 'ERR_CANCELED') return;
        setData([]);
        setTotal(0);
        setError(err?.response?.data?.message || err?.message || 'Không tải được danh sách sản phẩm.');
        setLoading(false);
      });

    return () => controller.abort();
  }, [tuKhoa, category, status, page, limit, reloadKey]);

  // Dùng cho nút "Thử lại" ở Mục 4.2.1.
  const refetch = useCallback(() => setReloadKey((key) => key + 1), []);

  return { data, total, loading, error, refetch };
}
