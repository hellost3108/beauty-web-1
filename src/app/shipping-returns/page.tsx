import { permanentRedirect } from 'next/navigation';

// Trang cũ "Vận chuyển & đổi trả" đã tách thành hai chính sách riêng.
export default function Page() {
  permanentRedirect('/chinh-sach-van-chuyen');
}
