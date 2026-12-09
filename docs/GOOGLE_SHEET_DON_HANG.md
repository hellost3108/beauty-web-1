# Lưu đơn hàng COD vào Google Sheet

Mỗi khi khách đặt hàng **thanh toán khi nhận hàng (COD)** thành công, website tự thêm một dòng vào Google Sheet của bạn.

- Đơn vẫn được lưu trên Supabase như cũ. Google Sheet chỉ là bản sao để tiện theo dõi.
- Website gửi sang Sheet **sau khi** đã báo đặt hàng thành công cho khách. Nếu Google Sheet bị lỗi, đơn của khách vẫn được đặt bình thường, lỗi chỉ ghi vào log trên Vercel.
- Không cần tạo dự án Google Cloud: dùng Google Apps Script gắn với Sheet.

## Các cột trong Sheet

Thời gian đặt · Mã đơn · Họ tên · Số điện thoại · Email · Địa chỉ · Sản phẩm · Tổng số lượng · Tạm tính · Phí vận chuyển · Tổng tiền · Thanh toán · Ghi chú · Trạng thái

Dòng tiêu đề được tạo tự động ở lần ghi đầu tiên.

## Bước 1. Tạo Google Sheet và dán mã Apps Script

1. Vào https://sheets.google.com, tạo bảng tính mới, ví dụ đặt tên **"Đơn hàng Melalogy"**.
2. Trên menu: **Tiện ích mở rộng → Apps Script**.
3. Xoá hết mã có sẵn trong `Code.gs`, dán toàn bộ đoạn mã dưới đây, bấm biểu tượng **Lưu**. Thay `DAN_ID_SHEET_VAO_DAY` bằng ID của Sheet (phần giữa `/d/` và `/edit` trong link).

```javascript
/**
 * Nhận đơn hàng từ website Melalogy và ghi vào trang tính "Đơn hàng".
 * Mã bí mật đặt trong Cài đặt dự án → Thuộc tính tập lệnh: SECRET
 */
// ID của Google Sheet (phần giữa /d/ và /edit trong link).
const SPREADSHEET_ID = 'DAN_ID_SHEET_VAO_DAY';
const SHEET_NAME = 'Đơn hàng';
const HEADERS = [
  'Thời gian đặt', 'Mã đơn', 'Họ tên', 'Số điện thoại', 'Email', 'Địa chỉ',
  'Sản phẩm', 'Tổng số lượng', 'Tạm tính', 'Phí vận chuyển', 'Tổng tiền',
  'Thanh toán', 'Ghi chú', 'Trạng thái',
];
// Các cột giữ nguyên dạng chữ (để không mất số 0 đầu số điện thoại).
const TEXT_COLUMNS = ['Thời gian đặt', 'Mã đơn', 'Số điện thoại'];
const MONEY_COLUMNS = ['Tạm tính', 'Phí vận chuyển', 'Tổng tiền'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const secret = PropertiesService.getScriptProperties().getProperty('SECRET');
    if (!secret || body.secret !== secret) {
      return json({ ok: false, error: 'unauthorized' });
    }
    const order = body.order || {};
    if (!order['Mã đơn']) {
      return json({ ok: false, error: 'missing order' });
    }

    lock.waitLock(10000);
    const sheet = getSheet();

    // Bỏ qua nếu mã đơn đã có (tránh ghi trùng khi gửi lại).
    const codeCol = HEADERS.indexOf('Mã đơn') + 1;
    if (sheet.getLastRow() > 1) {
      const found = sheet.getRange(2, codeCol, sheet.getLastRow() - 1, 1)
        .createTextFinder(String(order['Mã đơn'])).matchEntireCell(true).findNext();
      if (found) return json({ ok: true, duplicate: true });
    }

    const row = HEADERS.map(function (h) {
      const v = order[h];
      if (v === undefined || v === null) return '';
      return TEXT_COLUMNS.indexOf(h) >= 0 ? String(v) : v;
    });
    const rowIndex = sheet.getLastRow() + 1;
    TEXT_COLUMNS.forEach(function (h) {
      sheet.getRange(rowIndex, HEADERS.indexOf(h) + 1).setNumberFormat('@');
    });
    sheet.getRange(rowIndex, 1, 1, HEADERS.length).setValues([row]);
    MONEY_COLUMNS.forEach(function (h) {
      sheet.getRange(rowIndex, HEADERS.indexOf(h) + 1).setNumberFormat('#,##0" ₫"');
    });

    return json({ ok: true, row: rowIndex });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (ignored) {}
  }
}

function getSheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  // Dùng trang tính tên "Đơn hàng" nếu có, nếu không thì dùng trang tính đầu tiên.
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#f3e6e7');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function json(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Chạy thử trong trình soạn Apps Script: chọn hàm testGhiDon → Chạy. */
function testGhiDon() {
  const secret = PropertiesService.getScriptProperties().getProperty('SECRET');
  const res = doPost({ postData: { contents: JSON.stringify({ secret: secret, order: {
    'Thời gian đặt': '09/12/2026 10:00:00', 'Mã đơn': 'MEL-THU' + Date.now(),
    'Họ tên': 'Khách thử', 'Số điện thoại': '0901234567', 'Email': 'test@example.com',
    'Địa chỉ': '12 Lê Lợi, P. Bến Nghé, TP. Hồ Chí Minh', 'Sản phẩm': 'Energy Shot Cấp Ẩm x2',
    'Tổng số lượng': 2, 'Tạm tính': 158000, 'Phí vận chuyển': 0, 'Tổng tiền': 158000,
    'Thanh toán': 'Thanh toán khi nhận hàng (COD)', 'Ghi chú': 'Đơn thử', 'Trạng thái': 'Chờ xác nhận',
  } }) } });
  Logger.log(res.getContent());
}
```

## Bước 2. Đặt mã bí mật (SECRET)

1. Trong Apps Script, bấm biểu tượng **bánh răng (Cài đặt dự án)** ở cột bên trái.
2. Kéo xuống **Thuộc tính tập lệnh → Thêm thuộc tính tập lệnh**.
3. Thuộc tính: `SECRET`. Giá trị: một chuỗi khó đoán, ví dụ 32 ký tự ngẫu nhiên. Bấm **Lưu**.
4. (Tuỳ chọn) Quay lại trình soạn thảo, chọn hàm `testGhiDon` → **Chạy**, cấp quyền khi Google hỏi. Mở Sheet sẽ thấy một dòng thử ở trang tính đầu tiên (hoặc trang tính tên **"Đơn hàng"** nếu có). Xoá dòng thử đi.

## Bước 3. Triển khai thành Ứng dụng web

1. Bấm **Triển khai → Tùy chọn triển khai mới**.
2. Bấm biểu tượng bánh răng cạnh "Chọn loại" → **Ứng dụng web**.
3. Thiết lập:
   - **Thực thi với tư cách:** Tôi
   - **Người có quyền truy cập:** Bất kỳ ai
4. Bấm **Triển khai**, cấp quyền nếu được hỏi.
5. Sao chép **URL ứng dụng web** (dạng `https://script.google.com/macros/s/.../exec`).

"Bất kỳ ai" chỉ là quyền gọi URL. Không có mã SECRET thì không ai ghi được dòng nào, và không ai đọc được Sheet qua URL này.

## Bước 4. Khai báo trên Vercel

Vào Vercel → project **melalogy** → **Settings → Environment Variables**, thêm cho môi trường **Production**:

| Tên biến | Giá trị |
|---|---|
| `GOOGLE_SHEET_WEBHOOK_URL` | URL ứng dụng web ở Bước 3 |
| `GOOGLE_SHEET_WEBHOOK_SECRET` | Đúng chuỗi SECRET ở Bước 2 |
| `GOOGLE_SHEET_PAYMENT_METHODS` | `cod` (muốn ghi cả đơn chuyển khoản thì đặt `cod,bank_transfer`) |

Sau đó vào **Deployments**, chọn bản mới nhất → **Redeploy** để biến môi trường có hiệu lực. Nếu chạy trên máy, thêm 3 dòng này vào file `.env.local` rồi khởi động lại `npm run dev`.

Nếu project **melalogy_beauty** trên Vercel cũng phục vụ website thật, thêm các biến tương tự cho project đó.

## Lưu ý

- Sửa mã Apps Script sau này: **Triển khai → Quản lý các bản triển khai → Chỉnh sửa (bút chì) → Phiên bản: Phiên bản mới → Triển khai**. Làm vậy thì URL giữ nguyên, không phải đổi trên Vercel.
- Bạn có thể đổi cột "Trạng thái" trong Sheet bằng tay để theo dõi. Trạng thái thật của đơn vẫn nằm trong Admin.
- Muốn tắt: xoá biến `GOOGLE_SHEET_WEBHOOK_URL` trên Vercel và Redeploy.
- Ghi lỗi: Vercel → project → **Logs**, tìm chữ `[google-sheet]`.
