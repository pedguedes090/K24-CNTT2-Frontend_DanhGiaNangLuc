// Bố cục và khai báo route (Mục 4.1.1, 4.2.2, 4.2.4).
import { Navigate, Route, Routes } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext.jsx';
import ProductNewPage from './pages/ProductNewPage.jsx';
import ProductEditPage from './pages/ProductEditPage.jsx';
import ProductPageList from './pages/ProductPageList.jsx';

export default function App() {
  return (
    <ToastProvider>
      <header className="app-header">
        <span className="app-header__brand">TechZone Admin</span>
      </header>

      <Routes>
        <Route path="/" element={<Navigate to="/products" replace />} />
        <Route path="/products" element={<ProductPageList />} />
        <Route path="/products/new" element={<ProductNewPage />} />
        <Route path="/products/:id/edit" element={<ProductEditPage />} />
        <Route path="*" element={<Navigate to="/products" replace />} />
      </Routes>
    </ToastProvider>
  );
}
