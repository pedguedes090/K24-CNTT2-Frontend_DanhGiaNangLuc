// HOAN_THIEN: dựng bố cục trang và khai báo các route theo đề (Mục 4.1, 4.2, 4.3).
// Xoá đoạn return bên dưới khi bắt đầu làm bài.
import ProductPageList from "./pages/ProductPageList";
import { Navigate, Route, Routes } from 'react-router-dom';


export default function App() {
  return (
    <Routes >
        <Route path="/" element={<Navigate to="/products" replace />} />
        <Route path="/products" element={<ProductPageList />} />
    </Routes>
  );
}
