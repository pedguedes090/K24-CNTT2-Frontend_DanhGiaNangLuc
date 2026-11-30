// Thông báo nổi (toast) dùng chung cho thêm / sửa / xoá sản phẩm.
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToast({ message, key: Date.now() });
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToast(null), 3000);
  }, []);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {toast && (
        <div className="toast" role="status" data-testid="toast">
          {toast.message}
        </div>
      )}
    </ToastContext.Provider>
  );
}

// Ngoài Provider (ví dụ khi render riêng một trang trong test) thì bỏ qua thông báo.
export function useToast() {
  return useContext(ToastContext) ?? (() => {});
}
