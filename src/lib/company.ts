/**
 * Thông tin pháp lý của doanh nghiệp vận hành website (hiển thị ở footer và
 * các trang chính sách — yêu cầu khi thông báo website với Bộ Công Thương).
 *
 * Được viết cứng trong mã nguồn (không lấy từ CMS) để luôn hiển thị đúng,
 * kể cả khi dữ liệu Admin/Supabase còn thông tin cũ.
 *
 * ⚠️ CẦN XÁC NHẬN: `registration.issuedBy` và `registration.issueNote` phải
 * khớp chính xác với Giấy chứng nhận đăng ký doanh nghiệp (GCN ĐKDN).
 */
export const COMPANY = {
  legalName: 'CÔNG TY TNHH MICA BEAUTY',
  brandName: 'Melalogy',
  taxCode: '0318953364',
  registration: {
    /** Nơi cấp GCN ĐKDN — CẦN XÁC NHẬN theo giấy phép. */
    issuedBy: 'Phòng Đăng ký kinh doanh – Sở Tài chính TP. Hồ Chí Minh',
    /** Ngày cấp / đăng ký thay đổi — CẦN XÁC NHẬN (bổ sung ngày cấp lần đầu nếu có). */
    issueNote: 'Đăng ký thay đổi lần thứ 3 ngày 29/09/2026',
  },
  address: 'Số 76/22C, Đường số 59, Phường An Hội Tây, TP. Hồ Chí Minh, Việt Nam',
  addressShort: 'Số 76/22C, Đường số 59, P. An Hội Tây, TP. Hồ Chí Minh',
  phoneDisplay: '0706 678 184',
  phoneHref: 'tel:+84706678184',
  email: 'micabeautyvietnam@gmail.com',
  hours: '09:00 – 22:00 mỗi ngày',
  website: 'melalogy.com',
} as const;

/** Các trang chính sách bắt buộc — luôn có trong footer và menu trang thông tin. */
export const POLICY_LINKS = [
  { label: 'Chính sách bảo mật', href: '/privacy' },
  { label: 'Chính sách thanh toán', href: '/chinh-sach-thanh-toan' },
  { label: 'Chính sách vận chuyển', href: '/chinh-sach-van-chuyen' },
  { label: 'Chính sách đổi trả & hoàn tiền', href: '/chinh-sach-doi-tra' },
  { label: 'Hướng dẫn mua hàng', href: '/huong-dan-mua-hang' },
  { label: 'Quy định chung', href: '/terms' },
] as const;
