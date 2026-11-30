// Trang danh sách sản phẩm: tải từ API, tìm kiếm / lọc / phân trang đồng bộ URL.
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../api/axiosClient.js';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import ProductTable from '../components/ProductTable.jsx';
import useCategories from '../hooks/useCategories.js';
import useDebounce from '../hooks/useDebounce.js';
import useProductSearch from '../hooks/useProductSearch.js';
import { useToast } from '../context/ToastContext.jsx';
import { PAGE_SIZE } from '../utils/format.js';

// page trên URL không hợp lệ (chữ, 0, số âm) thì coi như trang 1.
function docSoTrang(raw) {
  const so = Number(raw);
  if (!Number.isInteger(so) || so < 1) return 1;
  return so;
}

export default function ProductPageList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const showToast = useToast();
  const categories = useCategories();

  const q = searchParams.get('q') ?? '';
  const category = searchParams.get('category') ?? '';
  const status = searchParams.get('status') ?? '';
  const page = docSoTrang(searchParams.get('page') ?? '1');

  const { data, total, loading, error, refetch } = useProductSearch({
    q,
    category,
    status,
    page,
    limit: PAGE_SIZE,
  });

  // Ô tìm kiếm: hiện ngay khi gõ, chỉ ghi lên URL sau khi ngừng gõ 300 ms (hook debounce tự viết).
  const [qInput, setQInput] = useState(q);
  const { value: qDaCat, token: lanChot } = useDebounce(qInput.trim(), 300);

  // Mở URL trực tiếp hoặc bấm Back/Forward thì ô tìm kiếm chạy theo URL.
  useEffect(() => {
    setQInput(q);
  }, [q]);

  // Mỗi lần debounce chốt (token tăng) mới ghi từ khoá lên URL:
  // - gõ liền "dien" chỉ ghi một lần;
  // - bấm Back/Forward không bị ghi đè, vì URL đã khớp thì bỏ qua;
  // - gõ lại đúng từ khoá cũ ngay sau khi Back vẫn ghi được, vì token vẫn tăng
  //   dù giá trị chốt trùng giá trị trước đó.
  useEffect(() => {
    if (qDaCat === q) return;
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (qDaCat) next.set('q', qDaCat);
      else next.delete('q');
      next.delete('page'); // đổi từ khoá thì quay về trang 1
      return next;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lanChot]);

  function doiBoLoc(field, value) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) next.set(field, value);
      else next.delete(field);
      next.delete('page'); // đổi bộ lọc thì quay về trang 1
      return next;
    });
  }

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  // Bấm nút phân trang là thao tác của người dùng nên ghi thêm mục lịch sử (replace chỉ dùng khi tự sửa URL).
  function veTrang(soTrang, { replace = false } = {}) {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (soTrang <= 1) next.delete('page');
        else next.set('page', String(soTrang));
        return next;
      },
      { replace },
    );
  }

  // page trên URL vượt quá số trang thật (ví dụ page=999) thì kéo về trang cuối.
  useEffect(() => {
    if (loading || error) return;
    if (page > totalPages) veTrang(totalPages, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, error, page, totalPages]);

  // Xoá sản phẩm bằng hộp xác nhận tự làm.
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  async function xacNhanXoa() {
    if (!pendingDelete) return;
    setDeleting(true);
    try {
      await api.delete(`/products/${pendingDelete.id}`);
      setPendingDelete(null);
      showToast('Đã xoá sản phẩm');
      refetch();
    } catch (err) {
      setPendingDelete(null);
      showToast(err?.response?.data?.message || 'Xoá sản phẩm thất bại, vui lòng thử lại.');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <main className="main">
      <div className="page-header">
        <h1>Sản phẩm</h1>
        <button
          type="button"
          className="btn btn-primary"
          data-testid="add-button"
          onClick={() => navigate('/products/new')}
        >
          Thêm sản phẩm
        </button>
      </div>

      <div className="toolbar">
        <input
          type="search"
          className="toolbar__search"
          data-testid="search-input"
          placeholder="Tìm theo tên hoặc SKU…"
          aria-label="Tìm theo tên hoặc SKU"
          value={qInput}
          onChange={(event) => setQInput(event.target.value)}
        />
        <select
          className="toolbar__select"
          data-testid="category-filter"
          aria-label="Lọc theo danh mục"
          value={category}
          onChange={(event) => doiBoLoc('category', event.target.value)}
        >
          <option value="">Tất cả</option>
          {categories.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
        <select
          className="toolbar__select"
          data-testid="status-filter"
          aria-label="Lọc theo trạng thái"
          value={status}
          onChange={(event) => doiBoLoc('status', event.target.value)}
        >
          <option value="">Tất cả</option>
          <option value="active">Đang kinh doanh</option>
          <option value="inactive">Ngừng kinh doanh</option>
        </select>
      </div>

      <section className="content">
        {loading && (
          <p className="state state--loading" data-testid="loading">
            Đang tải danh sách sản phẩm…
          </p>
        )}

        {!loading && error && (
          <div className="error-message" data-testid="error-message">
            <p>{error}</p>
            <button type="button" className="btn btn-primary" data-testid="retry-button" onClick={refetch}>
              Thử lại
            </button>
          </div>
        )}

        {!loading && !error && data.length === 0 && (
          <p className="state state--empty" data-testid="empty-state">
            Không có sản phẩm nào khớp với tìm kiếm.
          </p>
        )}

        {!loading && !error && data.length > 0 && (
          <ProductTable
            products={data}
            categories={categories}
            onEdit={(product) => navigate(`/products/${product.id}/edit`)}
            onDelete={(product) => setPendingDelete(product)}
          />
        )}
      </section>

      {!loading && !error && total > 0 && (
        <nav className="pagination" data-testid="pagination" aria-label="Phân trang">
          <button
            type="button"
            className="btn btn-ghost"
            data-testid="page-prev"
            disabled={page <= 1}
            onClick={() => veTrang(page - 1)}
          >
            Trước
          </button>
          <span className="pagination__current" data-testid="page-current">
            {page} / {totalPages}
          </span>
          <button
            type="button"
            className="btn btn-ghost"
            data-testid="page-next"
            disabled={page >= totalPages}
            onClick={() => veTrang(page + 1)}
          >
            Sau
          </button>
        </nav>
      )}

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        busy={deleting}
        title="Xoá sản phẩm"
        message={`Bạn có chắc muốn xoá "${pendingDelete?.name ?? ''}"? Thao tác này không hoàn tác được.`}
        onCancel={() => setPendingDelete(null)}
        onConfirm={xacNhanXoa}
      />
    </main>
  );
}
