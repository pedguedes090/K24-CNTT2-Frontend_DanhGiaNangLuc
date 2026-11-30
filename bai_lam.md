# BÀI LÀM – ĐÁNH GIÁ NĂNG LỰC FRONTEND (K24)

- **Mã đề:** 03
- **Họ tên:** Nguyễn Đăng Dương
- **Lớp:** CNTT2
- **Link repository:** https://github.com/pedguedes090/K24-CNTT2-Frontend_DanhGiaNangLuc.git
- **Hệ điều hành (Windows/macOS):** Windows
- **Mã commit P2 đã nộp trước phút 90 (gõ `git log --oneline -1`):**
- **Phiên bản Node.js (gõ `node -v`):** v24.15.0

## 4.1. Giao diện danh sách sản phẩm

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục techzone_admin. Đánh dấu `[x]` vào các mục đã làm để tự kiểm tra.

- [x] 4.1.1. Bố cục trang
- [x] 4.1.2. Bảng sản phẩm
- [x] 4.1.3. Định dạng dữ liệu
- [x] 4.1.4. Hiển thị trên điện thoại

## 4.2. Thêm, sửa, xoá sản phẩm qua API

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục techzone_admin.

- [x] 4.2.1. Tải danh sách
- [x] 4.2.2. Form thêm sản phẩm
- [x] 4.2.3. Gửi form
- [x] 4.2.4. Sửa sản phẩm
- [x] 4.2.5. Xoá sản phẩm

## 4.3. Tìm kiếm, lọc và phân trang

> Pha 2 – mức AI-2 (được dùng AI, ghi nhật ký ở Mục 4.3.5).

> Mục 4.3.1 đến 4.3.3 và ý c của Mục 4.3.4 chấm trực tiếp trên mã nguồn.

- [x] 4.3.1. Tìm kiếm và lọc
- [x] 4.3.2. Phân trang
- [x] 4.3.3. Đồng bộ URL

### 4.3.4. Phản biện mã do AI sinh

#### a) Thao tác làm danh sách hiển thị sai

Các bước thao tác:

```text
1. Chạy API ở chế độ chậm: npm run api:cham
2. Chạy giao diện: npm run dev, mở http://localhost:5173/products
   (tạm thời cho trang danh sách dùng hook AI: src/ai/useProductSearch_ai.js)
3. Gõ "dien" vào ô tìm kiếm, chờ khoảng 0,5 giây rồi sửa thành "laptop"
4. Chờ thêm khoảng 2,5 giây (đủ để request "dien" trả về) và quan sát danh sách
```

Kết quả hiển thị:

```text
Khoảng 1 giây sau khi gõ "laptop": danh sách hiện đúng 12 laptop, ô tìm kiếm ghi "laptop".
Khoảng 2,5 giây sau: danh sách TỰ ĐỔI thành "Điện thoại Orbit Max Pro, Điện thoại Orbit S Pro,
Điện thoại Lumi A7 Pro, …" (12 dòng điện thoại) trong khi ô tìm kiếm vẫn ghi "laptop"
và URL vẫn là /products?q=laptop.
```

Kết quả đúng:

```text
Sau khi người dùng gõ "laptop" và danh sách đã hiện laptop thì danh sách phải giữ nguyên
12 laptop (kèm phân trang "1 / 2"), đúng với từ khoá mới nhất trên ô tìm kiếm và trên URL.
```

#### b) Vì sao hook hiển thị sai

Hook `useProductSearch_ai.js` tạo request mới mỗi khi tham số đổi nhưng không có cơ chế loại bỏ request cũ: mọi response (kể cả response của từ khoá đã bị bỏ) đều gọi `setData`/`setTotal`, và `finally` của request cũ còn gọi `setLoading(false)`. Vì vậy với mạng chậm, response của từ khoá cũ về sau và ghi đè kết quả mới, nên danh sách hiển thị không khớp với từ khoá đang có trên ô tìm kiếm. Nó cũng không dùng `AbortController` nên không huỷ được request đã lỗi thời.

#### c) Hook đã sửa

> Chấm trực tiếp trên file src/hooks/useProductSearch.js và trang danh sách.

Hook mới tạo `AbortController` trong `useEffect` và `controller.abort()` ở hàm dọn dẹp, truyền `signal` cho `api.get`, đồng thời kiểm tra `controller.signal.aborted` trước khi ghi state nên kết quả của request cũ không bao giờ đè lên kết quả mới. Lỗi `ERR_CANCELED` được bỏ qua (không hiện error-message khi người dùng đổi bộ lọc), có thêm `refetch()` cho nút "Thử lại".

### 4.3.5. Nhật ký dùng AI (giữ – sửa – loại bỏ)

> Ghi ít nhất 2 lần dùng AI có ảnh hưởng đến mã nộp. Không dùng AI trong Pha 2 thì xoá bảng và ghi "Không sử dụng AI trong Pha 2".

| Lần | Câu lệnh chính gửi cho AI | Đoạn mã hoặc ý AI đưa ra (file) | Quyết định (giữ/sửa/loại bỏ) | Lý do | Bằng chứng kiểm chứng (chạy thử gì, kết quả) |
|---|---|---|---|---|---|
| 1 | "Dùng hook useProductSearch_ai.js có sẵn cho trang danh sách để tải danh sách theo từ khoá, danh mục, trạng thái, trang." | Hook `src/ai/useProductSearch_ai.js` + cách gọi trong `src/pages/ProductPageList.jsx` | Loại bỏ (không dùng cho bản nộp) | Khi mạng chậm hook hiển thị sai: response của từ khoá cũ về sau và ghi đè kết quả mới (Mục 4.3.4a) | Chạy `npm run api:cham`, gõ "dien" rồi sửa thành "laptop": danh sách đang đúng 12 laptop tự đổi thành 12 "Điện thoại…" sau ~2,5 giây, trong khi ô tìm kiếm vẫn ghi "laptop" |
| 2 | "Viết hook useProductSearch nhận q, category, status, page; khi tham số đổi thì huỷ request cũ bằng AbortController, danh sách luôn khớp từ khoá mới nhất." | `src/hooks/useProductSearch.js` | Sửa | AI chỉ đưa `AbortController` cơ bản; em thêm: bỏ qua lỗi `ERR_CANCELED` (nếu không, đổi bộ lọc liên tục sẽ hiện error-message đỏ), thêm `refetch()` cho nút "Thử lại" ở Mục 4.2.1, thêm `limit=12` cố định | Chạy `npm run api:cham`, lặp lại thao tác ở lần 1: cuối cùng danh sách vẫn là 12 laptop, URL `?q=laptop`, không có error-message. Log của API (`/__admin/log`) có 2 request GET /api/products (`q=dien`, `q=laptop`). Lưu ý: cờ `aborted` trong log không dùng làm bằng chứng vì đi qua proxy của Vite nên không phản ánh việc huỷ ở phía trình duyệt; bằng chứng là danh sách cuối cùng đúng |
| 3 | "Viết form thêm/sửa sản phẩm, kiểm tra dữ liệu trước khi gọi API, hiện lỗi dưới từng trường, khoá nút lưu khi đang gửi." | `src/components/ProductForm.jsx`, `src/utils/validateProduct.js` | Sửa | AI chặn bấm lặp bằng state `submitting`; em thêm `useRef` `inFlight` vì hai lần bấm trong cùng một nhịp render vẫn đọc được `submitting === false`; đổi toàn bộ thông báo lỗi sang câu tiếng Việt đọc hiểu và tách hàm kiểm tra ra `src/utils/validateProduct.js` | Bấm nút "Lưu sản phẩm" 5 lần liên tiếp: log API chỉ có 1 request POST (body `{"name":"Sản phẩm kiểm thử A1","sku":"TEST-999",…}`). Với API làm chậm 2 giây, sau khi bấm: nút có `disabled = true`, nhãn "Đang lưu…", bấm thêm 3 lần vẫn chỉ 1 POST. Form trống cho 5 lỗi và 0 request; SKU trùng cho 409 → hiện "SKU đã tồn tại" ngay dưới ô SKU, dữ liệu đã nhập còn nguyên |
| 4 | "Làm bảng sản phẩm hiển thị dạng thẻ trên điện thoại, 375px không có thanh cuộn ngang." | CSS trong `src/App.css` (`@media (max-width: 767px)`, `td::before { content: attr(data-label) }`) | Giữ | Cách dùng `data-label` + `display: block/flex` đúng hướng, không cần JavaScript; em chỉ thêm `overflow-wrap: anywhere`, bỏ viền/bo góc của khung bảng trên mobile để mỗi dòng là một thẻ như mobile.png | Đo bằng Chrome (chế độ thiết bị 375×812): `document.documentElement.scrollWidth = 375` bằng `clientWidth` → không cuộn ngang; `thead` có `display: none`, `td` có `display: flex`, mỗi `tr` bo góc 10px; ảnh chụp màn hình khớp mobile.png |
| 5 | "Viết hook debounce 300 ms cho ô tìm kiếm và đồng bộ từ khoá lên URL để Back/Forward hiển thị đúng." | `src/hooks/useDebounce.js` + phần đồng bộ URL trong `src/pages/ProductPageList.jsx` | Sửa | AI gợi ý chỉ đặt `setTimeout` trong `useEffect` và cho effect ghi URL chạy theo *giá trị* debounce. Cách đó sai khi bấm Back rồi gõ lại đúng từ khoá cũ trong vòng 300 ms: giá trị debounce trùng giá trị trước nên React không đổi state, effect không chạy và URL không được ghi (em đã tái hiện: ô nhập có "laptop" nhưng URL vẫn `/products`, danh sách không lọc). Em sửa hook trả về `{ value, token }` với `token` tăng thêm 1 ở mỗi lần chốt (kể cả khi giá trị không đổi), trang chỉ ghi URL khi `token` tăng; thêm `clearTimeout` ở hàm dọn dẹp và bỏ `replace: true` khi người dùng đổi từ khoá/trang để mỗi thay đổi là một mục lịch sử | Test React tạm (Vitest + MemoryRouter, 3 ca): (1) gõ "laptop" → Back → gõ lại "laptop" ngay → URL `?q=laptop`, danh sách 12 laptop; (2) gõ liền 6 ký tự → đúng 1 lần gọi API với `q=laptop`; (3) Back mà không gõ lại → URL vẫn `/products`. Chạy lại đúng 3 ca đó với cách cũ (effect theo giá trị) thì ca (1) fail như lỗi đã báo: `expected '/products' to be '/products?q=laptop'`. Trên Chrome (API thường): Back/Forward lần lượt `?q=dien&page=2` → `?q=dien` → `/products` rồi Forward quay lại đúng từng trạng thái, ô tìm kiếm và số trang khớp theo URL |

## Ghi chú (không tính điểm)

Các trường hợp biên đã xử lý:

- Ô tìm kiếm chỉ có khoảng trắng: khi gõ, từ khoá được cắt khoảng trắng nên `q` không được ghi lên URL; nếu mở thẳng một URL có `q` toàn khoảng trắng thì trang vẫn hiểu là không lọc (không gửi khoảng trắng cho API).
- Đổi từ khoá, đổi bộ lọc và bấm nút phân trang đều ghi thêm một mục lịch sử (không dùng `replace`), nên bấm Back/Forward thì ô tìm kiếm, ô lọc, số trang và danh sách hiển thị đúng theo URL. `replace` chỉ dùng khi trang tự sửa URL (kéo `page` vượt quá số trang về trang cuối) để không tạo mục lịch sử rác.
- Ô tìm kiếm dùng hook debounce tự viết `src/hooks/useDebounce.js` trả về `{ value, token }`; trang chỉ ghi URL khi `token` tăng (debounce vừa chốt) nên bấm Back không bị ghi đè, mà gõ lại đúng từ khoá cũ ngay sau khi Back vẫn ghi được.
- Đã gắn đủ data-testid theo bảng ở Mục 3.3 của đề (gồm `product-table`, `pagination`, `page-prev`, `page-next`, `page-current`, `toast`, `field-error-<trường>`…).
- `page=-3`, `page=abc`: coi là trang 1; `page=999` vượt quá số trang: sau khi tải xong tự kéo về trang cuối (URL được sửa thành `?page=10`, hiện "10 / 10").
- Đổi từ khoá hoặc đổi bộ lọc: luôn xoá `page` trên URL để quay về trang 1.
- Xoá sản phẩm cuối cùng của trang cuối: tải lại danh sách rồi tự lùi về trang còn dữ liệu.
- Xoá: bấm "Huỷ" trong hộp xác nhận thì không có request DELETE nào; chỉ khi bấm "Xoá" mới gọi API. Không dùng `window.confirm`/`alert`.
- Sửa sản phẩm không tồn tại (`/products/99999/edit`): hiện "Không tìm thấy sản phẩm"; nếu PUT trả 404 cũng hiện đúng câu này.
- Tên/SKU có khoảng trắng ở hai đầu: cắt trước khi kiểm tra độ dài và trước khi gửi API.
- Bấm "Lưu" nhiều lần liên tiếp: chỉ một request POST (chặn bằng ref, không chỉ bằng `disabled`).
- Hook `useProductSearch` bỏ qua lỗi huỷ request nên đổi bộ lọc nhanh không làm hiện error-message.
