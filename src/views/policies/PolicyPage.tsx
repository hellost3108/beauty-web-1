'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';

import InformationLayout from '@/components/InformationLayout';
import { useSection } from '@/components/cms/SectionsProvider';
import { COMPANY } from '@/lib/company';

/*
 * Các trang chính sách phục vụ thông báo website với Bộ Công Thương.
 * Nội dung được viết trong mã nguồn (không lấy từ CMS) để luôn đầy đủ và khớp
 * với cách website thực sự vận hành (giỏ hàng → giao nhận → thanh toán COD /
 * chuyển khoản, miễn phí vận chuyển, tài khoản có sổ địa chỉ và lịch sử đơn).
 */

export type PolicyKey = 'privacy' | 'payment' | 'shipping' | 'returns' | 'guide' | 'terms';

type PolicySection = { heading: string; body: ReactNode };

type Policy = {
  path: string;
  eyebrow: string;
  title: string;
  intro: string;
  sections: PolicySection[];
};

const UPDATED = 'Cập nhật: 09/12/2026';

const Seller = () => (
  <>
    <strong>{COMPANY.legalName}</strong> (thương hiệu {COMPANY.brandName})
  </>
);

const CompanyCallout = () => (
  <div data-info-callout>
    <p>
      <strong>{COMPANY.legalName}</strong>
      <br />
      Mã số thuế / Số GCN ĐKDN: {COMPANY.taxCode}. Nơi cấp: {COMPANY.registration.issuedBy}.{' '}
      {COMPANY.registration.issueNote}.
      <br />
      <strong>Địa chỉ:</strong> {COMPANY.address}
      <br />
      <strong>Điện thoại:</strong> <a href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a> ({COMPANY.hours})
      <br />
      <strong>Email:</strong> <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
    </p>
  </div>
);

const contactSection = (heading = 'Thông tin liên hệ'): PolicySection => ({
  heading,
  body: (
    <>
      <p>
        Mọi câu hỏi, yêu cầu hoặc khiếu nại liên quan đến chính sách này, vui lòng liên hệ đơn vị bán hàng:
      </p>
      <CompanyCallout />
    </>
  ),
});

const BankDetails = () => {
  const bank = useSection('global.bank');
  return (
    <div data-info-callout>
      <p>
        <strong>Ngân hàng:</strong> {bank.bankName}
        {bank.branch ? ` – ${bank.branch}` : ''}
        <br />
        <strong>Chủ tài khoản:</strong> {bank.accountName}
        <br />
        <strong>Số tài khoản:</strong> {bank.accountNumber}
        <br />
        <strong>Nội dung chuyển khoản:</strong> Mã đơn hàng (hiển thị ngay sau khi đặt hàng) + số điện thoại đặt hàng
      </p>
    </div>
  );
};

const policies: Record<PolicyKey, Policy> = {
  privacy: {
    path: '/privacy',
    eyebrow: 'Quyền riêng tư',
    title: 'Chính sách bảo mật thông tin cá nhân',
    intro:
      'Cách CÔNG TY TNHH MICA BEAUTY thu thập, sử dụng, lưu trữ và bảo vệ thông tin cá nhân của khách hàng khi sử dụng website Melalogy.',
    sections: [
      {
        heading: '1. Đơn vị thu thập và xử lý thông tin',
        body: (
          <>
            <p>
              Website {COMPANY.website} do <Seller /> sở hữu và vận hành. Chúng tôi là đơn vị thu thập, quản lý và chịu
              trách nhiệm bảo vệ thông tin cá nhân của khách hàng theo quy định của pháp luật Việt Nam về bảo vệ dữ liệu
              cá nhân, thương mại điện tử và bảo vệ quyền lợi người tiêu dùng.
            </p>
            <p>
              Khi đăng ký tài khoản hoặc đặt hàng, khách hàng xác nhận đã đọc và đồng ý với Chính sách này. Khách hàng
              có thể rút lại sự đồng ý bất cứ lúc nào theo mục 6.
            </p>
          </>
        ),
      },
      {
        heading: '2. Mục đích thu thập thông tin',
        body: (
          <ul>
            <li>Tiếp nhận, xác nhận, xử lý và giao đơn hàng; liên hệ khách hàng khi giao hàng.</li>
            <li>Xác nhận thanh toán (đối chiếu chuyển khoản), xuất hoá đơn, chứng từ khi khách hàng yêu cầu.</li>
            <li>Tạo và quản lý tài khoản: thông tin cá nhân, sổ địa chỉ, lịch sử và trạng thái đơn hàng.</li>
            <li>Giải quyết yêu cầu đổi trả, hoàn tiền, bảo hành, khiếu nại và tư vấn sử dụng sản phẩm.</li>
            <li>Gửi thông tin sản phẩm, ưu đãi, bản tin — chỉ khi khách hàng đăng ký nhận và có thể huỷ bất cứ lúc nào.</li>
            <li>Phòng chống gian lận, bảo đảm an toàn hệ thống và thực hiện nghĩa vụ theo yêu cầu của pháp luật.</li>
          </ul>
        ),
      },
      {
        heading: '3. Phạm vi thông tin thu thập',
        body: (
          <>
            <ul>
              <li>
                <strong>Thông tin tài khoản:</strong> họ và tên, địa chỉ email, mật khẩu (được mã hoá, nhân viên không xem
                được).
              </li>
              <li>
                <strong>Thông tin giao nhận:</strong> họ tên người nhận, số điện thoại, email, địa chỉ (số nhà, đường,
                phường/xã, quận/huyện, tỉnh/thành phố), ghi chú giao hàng; các địa chỉ khách hàng lưu trong sổ địa chỉ.
              </li>
              <li>
                <strong>Thông tin đơn hàng:</strong> sản phẩm, số lượng, giá trị đơn, phương thức thanh toán, trạng thái
                thanh toán và giao hàng.
              </li>
              <li>
                <strong>Thông tin liên hệ:</strong> nội dung khách hàng gửi qua biểu mẫu liên hệ, email, điện thoại; email
                đăng ký bản tin.
              </li>
              <li>
                <strong>Dữ liệu kỹ thuật:</strong> cookie và bộ nhớ trình duyệt dùng để duy trì đăng nhập, giỏ hàng, danh
                sách yêu thích và thông tin giao nhận đang nhập; nhật ký truy cập cơ bản (địa chỉ IP, loại trình duyệt).
              </li>
            </ul>
            <p>
              Website <strong>không thu thập và không lưu trữ</strong> thông tin thẻ ngân hàng, thẻ tín dụng của khách
              hàng. Thanh toán chuyển khoản được khách hàng thực hiện trực tiếp qua ứng dụng ngân hàng của mình.
            </p>
          </>
        ),
      },
      {
        heading: '4. Thời gian lưu trữ thông tin',
        body: (
          <>
            <p>
              Thông tin tài khoản được lưu trữ cho đến khi khách hàng yêu cầu xoá tài khoản hoặc khi tài khoản không phát
              sinh hoạt động trong 05 năm liên tục.
            </p>
            <p>
              Thông tin đơn hàng, chứng từ thanh toán được lưu trữ trong thời hạn theo quy định của pháp luật về kế toán,
              thuế. Hết thời hạn hoặc khi mục đích xử lý đã hoàn thành, thông tin sẽ được xoá hoặc ẩn danh hoá.
            </p>
          </>
        ),
      },
      {
        heading: '5. Những người hoặc tổ chức có thể được tiếp cận thông tin',
        body: (
          <>
            <ul>
              <li>Nhân viên được phân quyền của {COMPANY.legalName} phụ trách xử lý đơn hàng và chăm sóc khách hàng.</li>
              <li>
                Đơn vị vận chuyển đối tác: chỉ nhận họ tên, số điện thoại, địa chỉ người nhận và số tiền thu hộ (với đơn
                COD) để giao hàng.
              </li>
              <li>
                Nhà cung cấp hạ tầng kỹ thuật (máy chủ website, cơ sở dữ liệu, dịch vụ email) theo hợp đồng và có nghĩa vụ
                bảo mật.
              </li>
              <li>Cơ quan nhà nước có thẩm quyền khi có yêu cầu theo quy định của pháp luật.</li>
            </ul>
            <p>
              Chúng tôi <strong>không bán, trao đổi hay cho thuê</strong> thông tin cá nhân của khách hàng cho bên thứ ba
              vì mục đích thương mại.
            </p>
          </>
        ),
      },
      {
        heading: '6. Quyền của khách hàng đối với thông tin cá nhân',
        body: (
          <>
            <p>Theo quy định pháp luật về bảo vệ dữ liệu cá nhân, khách hàng có quyền:</p>
            <ul>
              <li>Được biết về hoạt động xử lý thông tin cá nhân của mình;</li>
              <li>Truy cập, xem và tự chỉnh sửa thông tin tài khoản, sổ địa chỉ tại trang Tài khoản;</li>
              <li>Yêu cầu cung cấp, chỉnh sửa, xoá thông tin cá nhân hoặc xoá tài khoản;</li>
              <li>Rút lại sự đồng ý; yêu cầu hạn chế xử lý hoặc phản đối việc xử lý thông tin;</li>
              <li>Huỷ đăng ký nhận bản tin, thông tin khuyến mãi;</li>
              <li>Khiếu nại, tố cáo, khởi kiện và yêu cầu bồi thường thiệt hại theo quy định của pháp luật.</li>
            </ul>
            <p>
              Để thực hiện các quyền trên, khách hàng gửi yêu cầu qua email {COMPANY.email} hoặc gọi{' '}
              {COMPANY.phoneDisplay}. Chúng tôi xác minh danh tính người yêu cầu và phản hồi trong vòng 72 giờ làm việc,
              hoàn tất xử lý trong thời hạn pháp luật quy định.
            </p>
          </>
        ),
      },
      {
        heading: '7. Cam kết và biện pháp bảo mật',
        body: (
          <ul>
            <li>Toàn bộ dữ liệu truyền giữa trình duyệt và website được mã hoá bằng giao thức HTTPS/SSL.</li>
            <li>Mật khẩu tài khoản được mã hoá một chiều; mỗi khách hàng chỉ truy cập được dữ liệu của chính mình.</li>
            <li>Quyền truy cập trang quản trị được giới hạn theo vai trò, có tài khoản và mật khẩu riêng.</li>
            <li>
              Khi phát hiện sự cố lộ, mất dữ liệu, chúng tôi sẽ thông báo cho khách hàng bị ảnh hưởng và cơ quan chức
              năng theo quy định, đồng thời áp dụng biện pháp khắc phục.
            </li>
            <li>
              Khách hàng có trách nhiệm tự bảo mật mật khẩu tài khoản và thông báo ngay cho chúng tôi khi phát hiện tài
              khoản bị sử dụng trái phép.
            </li>
          </ul>
        ),
      },
      {
        heading: '8. Cơ chế tiếp nhận và giải quyết khiếu nại',
        body: (
          <>
            <p>
              Khi phát hiện thông tin cá nhân bị sử dụng sai mục đích hoặc ngoài phạm vi đã thông báo, khách hàng gửi
              khiếu nại qua email hoặc điện thoại dưới đây. Chúng tôi tiếp nhận, xác minh và phản hồi trong vòng 72 giờ
              làm việc. Trường hợp không thoả thuận được, các bên có quyền yêu cầu cơ quan nhà nước có thẩm quyền giải
              quyết.
            </p>
            <h3>Địa chỉ của đơn vị thu thập và quản lý thông tin</h3>
            <CompanyCallout />
          </>
        ),
      },
    ],
  },

  payment: {
    path: '/chinh-sach-thanh-toan',
    eyebrow: 'Thanh toán',
    title: 'Chính sách thanh toán',
    intro:
      'Các phương thức thanh toán được chấp nhận khi mua hàng trên website Melalogy và quy trình xác nhận thanh toán.',
    sections: [
      {
        heading: '1. Phạm vi áp dụng',
        body: (
          <p>
            Chính sách áp dụng cho mọi đơn hàng đặt trên website {COMPANY.website} do <Seller /> bán. Giá sản phẩm hiển
            thị trên website là giá bán lẻ bằng Việt Nam đồng (VNĐ), đã bao gồm thuế giá trị gia tăng (VAT). Hiện website
            áp dụng miễn phí vận chuyển, vì vậy tổng thanh toán bằng tổng giá trị sản phẩm trong đơn.
          </p>
        ),
      },
      {
        heading: '2. Thanh toán khi nhận hàng (COD)',
        body: (
          <>
            <p>
              Khách hàng chọn <strong>“Thanh toán COD”</strong> ở bước Thanh toán. Khi nhận hàng, khách hàng kiểm tra
              hàng hoá theo Chính sách vận chuyển, sau đó thanh toán toàn bộ giá trị đơn hàng bằng tiền mặt (hoặc hình
              thức đơn vị vận chuyển hỗ trợ) cho nhân viên giao hàng.
            </p>
            <p>Khách hàng không phải trả thêm bất kỳ khoản phí nào ngoài số tiền được ghi trên đơn hàng.</p>
          </>
        ),
      },
      {
        heading: '3. Chuyển khoản ngân hàng',
        body: (
          <>
            <p>
              Khách hàng chọn <strong>“Chuyển khoản”</strong> ở bước Thanh toán. Sau khi bấm “Đặt hàng”, website hiển thị
              mã đơn hàng cùng thông tin tài khoản nhận tiền:
            </p>
            <BankDetails />
            <p>
              Vui lòng chuyển khoản <strong>đúng số tiền</strong> và ghi <strong>mã đơn hàng</strong> trong nội dung
              chuyển khoản. Chúng tôi chỉ nhận chuyển khoản vào tài khoản ngân hàng được công bố trên website; không yêu
              cầu khách hàng chuyển tiền vào tài khoản cá nhân nào khác.
            </p>
          </>
        ),
      },
      {
        heading: '4. Quy trình xác nhận thanh toán',
        body: (
          <ul>
            <li>
              Đơn hàng mới ở trạng thái <strong>“Chờ xác nhận”</strong>. Nhân viên kiểm tra và xác nhận đơn qua điện thoại
              hoặc email trong giờ làm việc ({COMPANY.hours}).
            </li>
            <li>
              Với đơn chuyển khoản: sau khi đối chiếu đúng số tiền và mã đơn, trạng thái thanh toán chuyển sang{' '}
              <strong>“Đã thanh toán”</strong> và đơn được chuẩn bị giao. Thời gian xác nhận thông thường trong vòng 24 giờ
              làm việc.
            </li>
            <li>
              Đơn chuyển khoản chưa nhận được tiền sau 48 giờ kể từ khi đặt có thể bị huỷ; chúng tôi sẽ liên hệ khách hàng
              trước khi huỷ.
            </li>
            <li>Khách hàng theo dõi trạng thái đơn và trạng thái thanh toán tại mục “Đơn hàng của tôi” trong trang Tài khoản.</li>
          </ul>
        ),
      },
      {
        heading: '5. Hoá đơn',
        body: (
          <p>
            Khách hàng có nhu cầu xuất hoá đơn điện tử vui lòng ghi thông tin xuất hoá đơn (tên đơn vị, mã số thuế, địa
            chỉ, email nhận hoá đơn) trong phần ghi chú khi đặt hàng hoặc gửi email cho chúng tôi trong ngày đặt hàng.
          </p>
        ),
      },
      {
        heading: '6. An toàn giao dịch',
        body: (
          <ul>
            <li>Website sử dụng kết nối mã hoá HTTPS/SSL cho toàn bộ quá trình đặt hàng.</li>
            <li>Website không yêu cầu và không lưu trữ số thẻ, mã OTP hay mật khẩu ngân hàng của khách hàng.</li>
            <li>
              Nhân viên {COMPANY.brandName} không bao giờ yêu cầu khách hàng cung cấp mã OTP. Nếu nhận được yêu cầu đáng
              ngờ, vui lòng liên hệ ngay số {COMPANY.phoneDisplay}.
            </li>
            <li>Hoàn tiền (nếu có) được thực hiện theo Chính sách đổi trả và hoàn tiền.</li>
          </ul>
        ),
      },
      contactSection(),
    ],
  },

  shipping: {
    path: '/chinh-sach-van-chuyen',
    eyebrow: 'Vận chuyển & giao nhận',
    title: 'Chính sách vận chuyển và giao nhận',
    intro:
      'Phạm vi giao hàng, thời gian, chi phí và trách nhiệm của các bên khi giao nhận đơn hàng mua trên website Melalogy.',
    sections: [
      {
        heading: '1. Phạm vi giao hàng',
        body: (
          <p>
            <Seller /> giao hàng trên toàn lãnh thổ Việt Nam thông qua các đơn vị vận chuyển đối tác. Hiện chúng tôi
            chưa hỗ trợ giao hàng ra nước ngoài.
          </p>
        ),
      },
      {
        heading: '2. Thời gian xử lý và giao hàng',
        body: (
          <>
            <ul>
              <li>Đơn hàng được xác nhận và đóng gói trong 1–2 ngày làm việc kể từ khi đặt (đơn chuyển khoản: kể từ khi xác nhận thanh toán).</li>
              <li>Khu vực nội thành TP. Hồ Chí Minh: dự kiến 1–2 ngày làm việc sau khi bàn giao cho đơn vị vận chuyển.</li>
              <li>Các tỉnh, thành phố khác: dự kiến 3–5 ngày làm việc; khu vực huyện, xã vùng xa có thể đến 7 ngày làm việc.</li>
            </ul>
            <div data-info-callout>
              <p>
                Thời gian giao có thể kéo dài vào dịp lễ, Tết, chương trình khuyến mãi lớn, thiên tai hoặc dịch bệnh.
                Trường hợp giao trễ, chúng tôi sẽ chủ động thông báo cho khách hàng.
              </p>
            </div>
          </>
        ),
      },
      {
        heading: '3. Chi phí vận chuyển',
        body: (
          <p>
            Hiện tại, <strong>tất cả đơn hàng đặt trên website được miễn phí vận chuyển</strong> trên toàn quốc (hình thức
            giao hàng tiêu chuẩn). Phí vận chuyển luôn được hiển thị rõ ở bước Giao nhận và Thanh toán trước khi khách hàng
            bấm đặt hàng. Nếu chính sách phí thay đổi, chúng tôi sẽ cập nhật trên trang này và hiển thị trước khi khách hàng
            xác nhận đơn.
          </p>
        ),
      },
      {
        heading: '4. Quy trình giao nhận',
        body: (
          <ul>
            <li>Sau khi đơn được bàn giao, trạng thái đơn trong tài khoản chuyển sang “Đang giao”.</li>
            <li>Nhân viên giao hàng liên hệ khách hàng qua số điện thoại đã cung cấp trước khi giao.</li>
            <li>
              Nếu không liên lạc được hoặc khách hàng vắng mặt, đơn vị vận chuyển sẽ giao lại tối đa 3 lần. Sau 3 lần không
              thành công, đơn hàng được hoàn về và chúng tôi sẽ liên hệ để sắp xếp giao lại hoặc huỷ đơn.
            </li>
            <li>Khách hàng có thể nhờ người khác nhận thay; người nhận thay cần cung cấp mã đơn hàng hoặc tên người đặt.</li>
          </ul>
        ),
      },
      {
        heading: '5. Kiểm tra hàng khi nhận',
        body: (
          <>
            <p>
              Khách hàng được <strong>kiểm tra ngoại quan</strong> kiện hàng trước khi thanh toán và nhận hàng: tình trạng
              hộp, băng keo niêm phong, số lượng và đúng sản phẩm đã đặt. Để bảo đảm vệ sinh, không mở seal sản phẩm khi
              kiểm hàng.
            </p>
            <p>
              Nếu kiện hàng bị móp, rách, ướt, có dấu hiệu đã bị mở hoặc không đúng sản phẩm, khách hàng có quyền từ chối
              nhận hàng (không phải thanh toán với đơn COD) và báo ngay cho chúng tôi. Chúng tôi khuyến khích quay video khi
              mở hộp để thuận tiện giải quyết khi có sai sót.
            </p>
          </>
        ),
      },
      {
        heading: '6. Trách nhiệm của các bên',
        body: (
          <ul>
            <li>
              <strong>{COMPANY.legalName}:</strong> đóng gói đúng, đủ sản phẩm; chịu trách nhiệm với hàng hoá cho đến khi
              giao thành công cho khách hàng; xử lý đổi mới hoặc hoàn tiền nếu hàng hư hỏng, thất lạc trong quá trình vận
              chuyển.
            </li>
            <li>
              <strong>Đơn vị vận chuyển:</strong> giao hàng đúng địa chỉ, đúng thời gian dự kiến; thu hộ đúng số tiền ghi
              trên đơn (với đơn COD); cho phép khách hàng kiểm tra ngoại quan trước khi nhận; bồi thường cho người bán khi
              làm hư hỏng, thất lạc hàng hoá theo hợp đồng vận chuyển.
            </li>
            <li>
              <strong>Khách hàng:</strong> cung cấp chính xác họ tên, số điện thoại, địa chỉ nhận hàng; kiểm tra hàng khi
              nhận và thông báo sai sót trong thời hạn quy định tại Chính sách đổi trả.
            </li>
          </ul>
        ),
      },
      {
        heading: '7. Chứng từ giao nhận',
        body: (
          <p>
            Mỗi kiện hàng có phiếu giao hàng ghi mã đơn, thông tin người nhận và số tiền cần thu (nếu có). Khách hàng có thể
            tra cứu lịch sử, trạng thái đơn trong mục “Đơn hàng của tôi” hoặc liên hệ chúng tôi để nhận mã vận đơn.
          </p>
        ),
      },
      contactSection(),
    ],
  },

  returns: {
    path: '/chinh-sach-doi-tra',
    eyebrow: 'Đổi trả & hoàn tiền',
    title: 'Chính sách đổi trả và hoàn tiền',
    intro:
      'Điều kiện, thời hạn, quy trình đổi trả và cách thức hoàn tiền đối với sản phẩm mua trên website Melalogy.',
    sections: [
      {
        heading: '1. Các trường hợp được đổi trả',
        body: (
          <>
            <h3>Lỗi từ người bán hoặc vận chuyển — miễn phí đổi trả</h3>
            <ul>
              <li>Giao sai sản phẩm, sai dung tích, thiếu số lượng so với đơn hàng.</li>
              <li>Sản phẩm bị lỗi do nhà sản xuất: vỡ, rò rỉ, hỏng vòi bơm, biến chất, có mùi hoặc màu bất thường khi mới mở.</li>
              <li>Sản phẩm bị hư hỏng, móp méo trong quá trình vận chuyển.</li>
              <li>Sản phẩm hết hạn sử dụng hoặc còn hạn dưới 6 tháng tại thời điểm nhận mà không được thông báo trước.</li>
            </ul>
            <h3>Khách hàng muốn đổi ý</h3>
            <ul>
              <li>Sản phẩm còn nguyên seal, nguyên hộp, chưa qua sử dụng, còn đầy đủ quà tặng kèm (nếu có).</li>
            </ul>
          </>
        ),
      },
      {
        heading: '2. Thời hạn đổi trả',
        body: (
          <ul>
            <li>
              Lỗi từ người bán hoặc vận chuyển: thông báo trong vòng <strong>07 ngày</strong> kể từ ngày nhận hàng.
            </li>
            <li>
              Đổi ý với sản phẩm còn nguyên seal: trong vòng <strong>30 ngày</strong> kể từ ngày nhận hàng.
            </li>
          </ul>
        ),
      },
      {
        heading: '3. Trường hợp không áp dụng đổi trả',
        body: (
          <ul>
            <li>Sản phẩm đã mở seal, đã qua sử dụng (trừ trường hợp lỗi do nhà sản xuất).</li>
            <li>Sản phẩm hư hỏng do khách hàng bảo quản, sử dụng không đúng hướng dẫn.</li>
            <li>Sản phẩm không mua trên website {COMPANY.website} hoặc không có thông tin đơn hàng.</li>
            <li>Quá thời hạn đổi trả nêu trên.</li>
          </ul>
        ),
      },
      {
        heading: '4. Quy trình đổi trả',
        body: (
          <ul>
            <li>
              <strong>Bước 1:</strong> Liên hệ qua email {COMPANY.email} hoặc điện thoại {COMPANY.phoneDisplay}, cung cấp
              mã đơn hàng, lý do, hình ảnh/video sản phẩm và kiện hàng.
            </li>
            <li>
              <strong>Bước 2:</strong> Trong vòng 24 giờ làm việc, chúng tôi xác nhận yêu cầu có đủ điều kiện và hướng dẫn
              cách gửi trả (địa chỉ nhận hàng trả hoặc đơn vị vận chuyển đến lấy).
            </li>
            <li>
              <strong>Bước 3:</strong> Khách hàng gửi sản phẩm kèm đầy đủ hộp, phụ kiện, quà tặng (nếu có).
            </li>
            <li>
              <strong>Bước 4:</strong> Trong vòng 03 ngày làm việc kể từ khi nhận lại sản phẩm, chúng tôi kiểm tra và gửi
              sản phẩm thay thế hoặc tiến hành hoàn tiền theo lựa chọn của khách hàng.
            </li>
          </ul>
        ),
      },
      {
        heading: '5. Chi phí đổi trả',
        body: (
          <ul>
            <li>Lỗi từ người bán hoặc vận chuyển: {COMPANY.legalName} chịu toàn bộ chi phí gửi trả và gửi lại.</li>
            <li>Đổi ý: khách hàng chịu chi phí gửi trả sản phẩm về cho chúng tôi.</li>
          </ul>
        ),
      },
      {
        heading: '6. Hình thức và thời gian hoàn tiền',
        body: (
          <>
            <ul>
              <li>Đơn thanh toán chuyển khoản: hoàn về tài khoản ngân hàng đã chuyển khoản.</li>
              <li>Đơn thanh toán COD: hoàn bằng chuyển khoản vào tài khoản ngân hàng đứng tên khách hàng cung cấp.</li>
              <li>Đơn đã chuyển khoản nhưng bị huỷ trước khi giao (do khách hàng hoặc do hết hàng): hoàn 100% giá trị đã thanh toán.</li>
            </ul>
            <p>
              Thời gian hoàn tiền: trong vòng <strong>07 ngày làm việc</strong> kể từ khi yêu cầu được chấp nhận. Thời
              gian tiền về tài khoản có thể phụ thuộc vào ngân hàng của khách hàng.
            </p>
          </>
        ),
      },
      {
        heading: '7. Huỷ đơn hàng',
        body: (
          <p>
            Khách hàng có thể huỷ đơn miễn phí khi đơn chưa được bàn giao cho đơn vị vận chuyển bằng cách liên hệ email hoặc
            điện thoại bên dưới, kèm mã đơn hàng.
          </p>
        ),
      },
      contactSection(),
    ],
  },

  guide: {
    path: '/huong-dan-mua-hang',
    eyebrow: 'Mua sắm dễ dàng',
    title: 'Hướng dẫn mua hàng',
    intro: 'Các bước đặt mua sản phẩm Melalogy trên website, từ chọn sản phẩm đến theo dõi đơn hàng.',
    sections: [
      {
        heading: 'Bước 1. Chọn sản phẩm',
        body: (
          <p>
            Vào mục <Link href="/shop">Shop</Link> hoặc dùng ô tìm kiếm trên thanh menu. Tại trang chi tiết, xem thông tin
            thành phần, công dụng, cách dùng, giá bán, chọn số lượng và bấm <strong>“Thêm vào giỏ”</strong>.
          </p>
        ),
      },
      {
        heading: 'Bước 2. Kiểm tra giỏ hàng',
        body: (
          <p>
            Bấm biểu tượng giỏ hàng ở góc trên để mở <Link href="/cart">Giỏ hàng</Link>. Tại đây bạn có thể tăng, giảm số
            lượng hoặc xoá sản phẩm và xem tạm tính. Bấm nút tiếp tục để sang bước Giao nhận.
          </p>
        ),
      },
      {
        heading: 'Bước 3. Nhập thông tin giao nhận',
        body: (
          <p>
            Điền họ tên, số điện thoại, email, địa chỉ (số nhà, đường, phường/xã, quận/huyện, tỉnh/thành phố) và ghi chú nếu
            có. Phí vận chuyển được hiển thị tại bước này (hiện miễn phí toàn quốc).
          </p>
        ),
      },
      {
        heading: 'Bước 4. Đăng nhập hoặc tạo tài khoản',
        body: (
          <p>
            Để hoàn tất thanh toán, bạn cần <Link href="/login">đăng nhập</Link> hoặc{' '}
            <Link href="/signup">tạo tài khoản</Link> bằng email. Tài khoản giúp bạn lưu sổ địa chỉ và theo dõi trạng thái
            đơn hàng.
          </p>
        ),
      },
      {
        heading: 'Bước 5. Chọn phương thức thanh toán và đặt hàng',
        body: (
          <>
            <p>
              Chọn <strong>Thanh toán COD</strong> (trả tiền khi nhận hàng) hoặc <strong>Chuyển khoản</strong>, kiểm tra lại
              sản phẩm, địa chỉ và tổng tiền, sau đó bấm <strong>“Đặt hàng”</strong>. Bằng việc đặt hàng, bạn đồng ý với{' '}
              <Link href="/terms">Quy định chung</Link> và <Link href="/privacy">Chính sách bảo mật</Link>.
            </p>
            <p>
              Màn hình xác nhận sẽ hiển thị <strong>mã đơn hàng</strong>. Với đơn chuyển khoản, thông tin tài khoản nhận và
              nội dung cần ghi được hiển thị ngay tại đây (xem <Link href="/chinh-sach-thanh-toan">Chính sách thanh toán</Link>).
            </p>
          </>
        ),
      },
      {
        heading: 'Bước 6. Xác nhận và theo dõi đơn hàng',
        body: (
          <p>
            Nhân viên {COMPANY.brandName} sẽ liên hệ xác nhận đơn trong giờ làm việc. Bạn theo dõi trạng thái (Chờ xác nhận →
            Đã xác nhận → Đang chuẩn bị → Đang giao → Hoàn tất) tại mục “Đơn hàng của tôi” trong trang{' '}
            <Link href="/account">Tài khoản</Link>.
          </p>
        ),
      },
      {
        heading: 'Bước 7. Nhận hàng',
        body: (
          <p>
            Kiểm tra ngoại quan kiện hàng khi nhận, thanh toán (với đơn COD) và giữ lại hoá đơn, phiếu giao hàng. Xem chi tiết
            tại <Link href="/chinh-sach-van-chuyen">Chính sách vận chuyển</Link> và{' '}
            <Link href="/chinh-sach-doi-tra">Chính sách đổi trả</Link>.
          </p>
        ),
      },
      contactSection('Cần hỗ trợ đặt hàng?'),
    ],
  },

  terms: {
    path: '/terms',
    eyebrow: 'Quy định chung',
    title: 'Quy định chung và điều khoản sử dụng',
    intro:
      'Các quy định áp dụng khi khách hàng truy cập, đăng ký tài khoản và mua hàng trên website thương mại điện tử bán hàng Melalogy.',
    sections: [
      {
        heading: '1. Giới thiệu',
        body: (
          <>
            <p>
              Website {COMPANY.website} là website thương mại điện tử bán hàng do <Seller /> thiết lập để giới thiệu và bán
              các sản phẩm chăm sóc da mang thương hiệu {COMPANY.brandName}.
            </p>
            <CompanyCallout />
            <p>
              Khi truy cập website, đăng ký tài khoản hoặc đặt hàng, khách hàng đồng ý tuân thủ các quy định dưới đây cùng các
              chính sách được công bố trên website.
            </p>
          </>
        ),
      },
      {
        heading: '2. Tài khoản khách hàng',
        body: (
          <ul>
            <li>Khách hàng đăng ký tài khoản bằng email và mật khẩu; cần cung cấp thông tin chính xác, đầy đủ.</li>
            <li>Khách hàng tự chịu trách nhiệm bảo mật mật khẩu và mọi hoạt động phát sinh từ tài khoản của mình.</li>
            <li>
              Chúng tôi có quyền tạm khoá tài khoản có dấu hiệu gian lận, đặt hàng ảo, vi phạm pháp luật hoặc vi phạm quy định
              này.
            </li>
          </ul>
        ),
      },
      {
        heading: '3. Thông tin sản phẩm và giá',
        body: (
          <ul>
            <li>
              Thông tin sản phẩm (tên, thành phần, công dụng, cách dùng, dung tích, xuất xứ) được cung cấp trung thực theo
              thông tin của nhà sản xuất và hồ sơ công bố sản phẩm mỹ phẩm.
            </li>
            <li>Giá niêm yết bằng VNĐ, đã bao gồm VAT. Giá tại thời điểm đặt hàng được áp dụng cho đơn hàng đó.</li>
            <li>
              Trường hợp có sai sót về giá hoặc thông tin do lỗi hệ thống, chúng tôi sẽ liên hệ khách hàng để xác nhận lại
              trước khi giao; khách hàng có quyền huỷ đơn và được hoàn lại toàn bộ số tiền đã thanh toán (nếu có).
            </li>
            <li>
              Sản phẩm là mỹ phẩm, không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh. Hiệu quả có thể khác
              nhau tuỳ cơ địa.
            </li>
          </ul>
        ),
      },
      {
        heading: '4. Quy trình giao dịch',
        body: (
          <p>
            Khách hàng đặt hàng theo <Link href="/huong-dan-mua-hang">Hướng dẫn mua hàng</Link>. Hợp đồng mua bán được xác
            lập khi chúng tôi xác nhận đơn hàng. Việc thanh toán, giao nhận, đổi trả được thực hiện theo{' '}
            <Link href="/chinh-sach-thanh-toan">Chính sách thanh toán</Link>,{' '}
            <Link href="/chinh-sach-van-chuyen">Chính sách vận chuyển</Link> và{' '}
            <Link href="/chinh-sach-doi-tra">Chính sách đổi trả và hoàn tiền</Link>.
          </p>
        ),
      },
      {
        heading: '5. Quyền và nghĩa vụ của người bán',
        body: (
          <ul>
            <li>Cung cấp đầy đủ, chính xác thông tin về doanh nghiệp, sản phẩm, giá, phương thức thanh toán và giao nhận.</li>
            <li>Bảo đảm sản phẩm chính hãng, đúng chất lượng, nguồn gốc, hạn sử dụng như đã công bố.</li>
            <li>Bảo vệ thông tin cá nhân của khách hàng theo <Link href="/privacy">Chính sách bảo mật</Link>.</li>
            <li>Tiếp nhận và giải quyết khiếu nại của khách hàng theo quy định tại mục 7.</li>
            <li>Có quyền từ chối đơn hàng có thông tin không chính xác hoặc có dấu hiệu gian lận.</li>
          </ul>
        ),
      },
      {
        heading: '6. Quyền và nghĩa vụ của khách hàng',
        body: (
          <ul>
            <li>Được cung cấp thông tin trung thực về sản phẩm và được đổi trả, hoàn tiền theo chính sách đã công bố.</li>
            <li>Cung cấp thông tin chính xác khi đặt hàng; thanh toán đầy đủ cho đơn hàng đã xác nhận.</li>
            <li>Không sử dụng website để đặt hàng giả mạo, phát tán mã độc, thu thập trái phép dữ liệu hoặc gây rối hệ thống.</li>
            <li>Không sao chép, sử dụng nội dung, hình ảnh, nhãn hiệu {COMPANY.brandName} khi chưa có sự đồng ý bằng văn bản.</li>
          </ul>
        ),
      },
      {
        heading: '7. Giải quyết khiếu nại, tranh chấp',
        body: (
          <>
            <p>
              Khách hàng gửi khiếu nại qua email {COMPANY.email}, điện thoại {COMPANY.phoneDisplay} hoặc trực tiếp tại địa chỉ
              công ty. Chúng tôi tiếp nhận và phản hồi trong vòng 24 giờ làm việc, giải quyết trong thời hạn tối đa 07 ngày làm
              việc kể từ khi nhận đủ thông tin.
            </p>
            <p>
              Tranh chấp được ưu tiên giải quyết bằng thương lượng, hoà giải. Trường hợp không thoả thuận được, một trong các bên
              có quyền đưa vụ việc ra Toà án nhân dân có thẩm quyền tại TP. Hồ Chí Minh theo quy định của pháp luật Việt Nam.
            </p>
          </>
        ),
      },
      {
        heading: '8. Sở hữu trí tuệ',
        body: (
          <p>
            Toàn bộ nội dung trên website (văn bản, hình ảnh, logo, nhãn hiệu, thiết kế) thuộc quyền sở hữu của{' '}
            {COMPANY.legalName} hoặc đối tác đã cấp phép, được bảo hộ theo pháp luật về sở hữu trí tuệ.
          </p>
        ),
      },
      {
        heading: '9. Luật áp dụng và hiệu lực',
        body: (
          <p>
            Quy định này được điều chỉnh bởi pháp luật Việt Nam và có hiệu lực kể từ ngày đăng tải. Khi có thay đổi, nội dung mới
            được cập nhật trên trang này kèm ngày cập nhật; đơn hàng đã xác nhận trước thời điểm thay đổi áp dụng quy định tại
            thời điểm đặt hàng.
          </p>
        ),
      },
    ],
  },
};

export const POLICY_PATHS = Object.values(policies).map((policy) => policy.path);

const PolicyPage = ({ policy: key }: { policy: PolicyKey }) => {
  const policy = policies[key];

  return (
    <InformationLayout
      currentPath={policy.path}
      eyebrow={policy.eyebrow}
      title={policy.title}
      intro={policy.intro}
      meta={UPDATED}
    >
      {policy.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.body}
        </section>
      ))}
    </InformationLayout>
  );
};

export default PolicyPage;
