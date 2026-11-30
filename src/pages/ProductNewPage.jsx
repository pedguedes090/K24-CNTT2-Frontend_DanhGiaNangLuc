// Trang thêm sản phẩm (Mục 4.2.2, 4.2.3).
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axiosClient.js';
import ProductForm from '../components/ProductForm.jsx';
import useCategories from '../hooks/useCategories.js';
import { useToast } from '../context/ToastContext.jsx';

export default function ProductNewPage() {
  const navigate = useNavigate();
  const showToast = useToast();
  const categories = useCategories();

  async function handleSubmit(payload) {
    // Lỗi (400/409/…) do ProductForm bắt và hiển thị.
    await api.post('/products', payload);
    showToast('Đã thêm sản phẩm');
    navigate('/products');
  }

  return (
    <main className="main">
      <div className="page-header">
        <h1>Thêm sản phẩm</h1>
        <Link to="/products" className="btn btn-ghost">
          Quay lại danh sách
        </Link>
      </div>
      <div className="card">
        <ProductForm
          categories={categories}
          initialValues={{ status: 'active' }}
          onSubmit={handleSubmit}
          submitLabel="Lưu sản phẩm"
        />
      </div>
    </main>
  );
}
