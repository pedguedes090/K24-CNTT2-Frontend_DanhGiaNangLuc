// Trang sửa sản phẩm: dùng lại form của Mục 4.2.2 với dữ liệu lấy từ GET /api/products/:id.
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/axiosClient.js';
import ProductForm from '../components/ProductForm.jsx';
import useCategories from '../hooks/useCategories.js';
import { useToast } from '../context/ToastContext.jsx';

export default function ProductEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const showToast = useToast();
  const categories = useCategories();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    api
      .get(`/products/${id}`, { signal: controller.signal })
      .then((res) => {
        if (controller.signal.aborted) return;
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        if (controller.signal.aborted || err?.code === 'ERR_CANCELED') return;
        setError(
          err?.response?.status === 404
            ? 'Không tìm thấy sản phẩm'
            : err?.response?.data?.message || 'Không tải được sản phẩm.',
        );
        setLoading(false);
      });

    return () => controller.abort();
  }, [id]);

  async function handleSubmit(payload) {
    await api.put(`/products/${id}`, payload);
    showToast('Đã cập nhật sản phẩm');
    navigate('/products');
  }

  return (
    <main className="main">
      <div className="page-header">
        <h1>Sửa sản phẩm</h1>
        <Link to="/products" className="btn btn-ghost">
          Quay lại danh sách
        </Link>
      </div>

      <div className="card">
        {loading && (
          <p className="state state--loading" data-testid="loading">
            Đang tải sản phẩm…
          </p>
        )}

        {!loading && error && (
          <p className="error-message" data-testid="error-message">
            {error}
          </p>
        )}

        {!loading && !error && product && (
          <ProductForm
            categories={categories}
            initialValues={{
              name: product.name ?? '',
              sku: product.sku ?? '',
              category: product.category ?? '',
              price: String(product.price ?? ''),
              stock: String(product.stock ?? ''),
              status: product.status ?? 'active',
            }}
            onSubmit={handleSubmit}
            submitLabel="Lưu thay đổi"
          />
        )}
      </div>
    </main>
  );
}
