import "server-only";

/**
 * Gửi đơn hàng sang Google Sheet qua Google Apps Script (Web App).
 * Hướng dẫn cài đặt: docs/GOOGLE_SHEET_DON_HANG.md
 *
 * Biến môi trường (chỉ phía máy chủ, KHÔNG dùng NEXT_PUBLIC):
 * - GOOGLE_SHEET_WEBHOOK_URL      URL Web App của Apps Script. Bỏ trống = tắt tính năng.
 * - GOOGLE_SHEET_WEBHOOK_SECRET   Mã bí mật, phải trùng với SECRET trong Apps Script.
 * - GOOGLE_SHEET_PAYMENT_METHODS  Phương thức cần ghi, cách nhau bởi dấu phẩy. Mặc định: "cod".
 *                                 Ví dụ ghi cả chuyển khoản: "cod,bank_transfer".
 *
 * Lỗi khi gửi sang Sheet KHÔNG BAO GIỜ làm hỏng đơn hàng của khách: hàm không ném lỗi,
 * chỉ ghi log và trả về false.
 */

export type SheetOrderItem = { name: string; quantity: number; unitPrice: number };

export type SheetOrder = {
  orderCode: string;
  createdAt: Date;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  ward: string;
  district: string;
  city: string;
  items: SheetOrderItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  paymentMethod: "cod" | "bank_transfer";
  note: string;
};

const PAYMENT_LABEL: Record<SheetOrder["paymentMethod"], string> = {
  cod: "Thanh toán khi nhận hàng (COD)",
  bank_transfer: "Chuyển khoản ngân hàng",
};

const TIMEOUT_MS = 5000;

export function shouldSendToSheet(paymentMethod: string, env: NodeJS.ProcessEnv = process.env) {
  if (!env.GOOGLE_SHEET_WEBHOOK_URL?.trim()) return false;
  const methods = (env.GOOGLE_SHEET_PAYMENT_METHODS?.trim() || "cod")
    .split(",")
    .map((method) => method.trim())
    .filter(Boolean);
  return methods.includes(paymentMethod);
}

export function buildSheetPayload(order: SheetOrder, secret: string) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Ho_Chi_Minh",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    })
      .formatToParts(order.createdAt)
      .map((part) => [part.type, part.value]),
  );
  const time = `${parts.day}/${parts.month}/${parts.year} ${parts.hour}:${parts.minute}:${parts.second}`;

  return {
    secret,
    order: {
      "Thời gian đặt": time,
      "Mã đơn": order.orderCode,
      "Họ tên": order.fullName,
      "Số điện thoại": order.phone,
      Email: order.email,
      "Địa chỉ": [order.address, order.ward, order.district, order.city].filter(Boolean).join(", "),
      "Sản phẩm": order.items.map((item) => `${item.name} x${item.quantity}`).join("; "),
      "Tổng số lượng": order.items.reduce((sum, item) => sum + item.quantity, 0),
      "Tạm tính": order.subtotal,
      "Phí vận chuyển": order.shippingFee,
      "Tổng tiền": order.total,
      "Thanh toán": PAYMENT_LABEL[order.paymentMethod],
      "Ghi chú": order.note,
      "Trạng thái": "Chờ xác nhận",
    },
  };
}

export async function sendOrderToSheet(order: SheetOrder, env: NodeJS.ProcessEnv = process.env): Promise<boolean> {
  if (!shouldSendToSheet(order.paymentMethod, env)) return false;

  const url = env.GOOGLE_SHEET_WEBHOOK_URL!.trim();
  const payload = buildSheetPayload(order, env.GOOGLE_SHEET_WEBHOOK_SECRET?.trim() ?? "");

  try {
    const response = await fetch(url, {
      method: "POST",
      // text/plain tránh bước preflight; Apps Script đọc qua e.postData.contents.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const text = await response.text();
    let ok = response.ok;
    try {
      ok = ok && JSON.parse(text)?.ok === true;
    } catch {
      ok = false;
    }
    if (!ok) console.error(`[google-sheet] Ghi đơn ${order.orderCode} thất bại: HTTP ${response.status} ${text.slice(0, 200)}`);
    return ok;
  } catch (error) {
    console.error(`[google-sheet] Không gửi được đơn ${order.orderCode}:`, error instanceof Error ? error.message : error);
    return false;
  }
}
