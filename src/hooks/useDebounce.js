// Hook debounce tự viết (Mục 4.3.1).
// Trả về { value, token }:
//   value  – giá trị sau khi người dùng ngừng thay đổi `delay` ms
//   token  – tăng thêm 1 mỗi lần chốt, để nơi dùng biết "vừa chốt xong"
//            kể cả khi giá trị chốt trùng với giá trị trước đó (ví dụ gõ lại đúng
//            từ khoá cũ ngay sau khi bấm Back, state không đổi nên effect không chạy).
import { useEffect, useState } from 'react';

export default function useDebounce(value, delay = 300) {
  const [state, setState] = useState({ value, token: 0 });

  useEffect(() => {
    const id = setTimeout(() => {
      // Luôn tăng token, kể cả khi value không đổi.
      setState((prev) => ({ value, token: prev.token + 1 }));
    }, delay);

    // Người dùng còn gõ tiếp thì huỷ hẹn giờ cũ, chỉ lần gõ cuối mới chạy.
    return () => clearTimeout(id);
  }, [value, delay]);

  return state;
}
