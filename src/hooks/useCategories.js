// Danh mục lấy từ GET /api/categories (dùng cho ô lọc và form sản phẩm).
import { useEffect, useState } from 'react';
import api from '../api/axiosClient.js';

export default function useCategories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    let conHieuLuc = true;
    api
      .get('/categories')
      .then((res) => {
        if (conHieuLuc) setCategories(Array.isArray(res.data) ? res.data : []);
      })
      .catch(() => {
        // Không có danh mục thì ô lọc/form vẫn chạy với lựa chọn rỗng.
        if (conHieuLuc) setCategories([]);
      });
    return () => {
      conHieuLuc = false;
    };
  }, []);

  return categories;
}
