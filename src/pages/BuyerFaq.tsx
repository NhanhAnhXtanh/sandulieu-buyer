import { useState } from "react";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, X, ChevronDown } from "lucide-react";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";

interface FaqCategory {
  name: string;
  questions: { q: string; a: string }[];
}

const faqCategories: FaqCategory[] = [
  {
    name: "Tài khoản & Đăng ký",
    questions: [
      { q: "Làm thế nào để đăng ký tài khoản trên Sàn dữ liệu?", a: "Bạn có thể đăng ký tài khoản qua 2 cách: nhập form trực tiếp hoặc sử dụng tài khoản VNeID. Truy cập trang Đăng ký, chọn loại tài khoản (cá nhân/tổ chức), điền đầy đủ thông tin và xác thực qua captcha hoặc mã OTP." },
      { q: "Tôi quên mật khẩu, làm thế nào để lấy lại?", a: "Truy cập trang Quên mật khẩu, nhập email đã đăng ký. Hệ thống sẽ gửi liên kết đặt lại mật khẩu qua email. Liên kết có hiệu lực trong 24 giờ." },
      { q: "Làm thế nào để thay đổi thông tin tài khoản?", a: "Vào Cài đặt tài khoản > tab Tổ chức hoặc thông tin cá nhân. Chỉnh sửa thông tin cần thiết và nhấn Lưu thay đổi." },
      { q: "Tài khoản tổ chức khác gì tài khoản cá nhân?", a: "Tài khoản tổ chức cho phép quản lý nhiều thành viên, phân quyền vai trò, xuất hóa đơn VAT cho tổ chức. Tài khoản cá nhân phù hợp cho việc khai thác dữ liệu quy mô nhỏ." },
    ],
  },
  {
    name: "Khai thác dữ liệu & API",
    questions: [
      { q: "Làm thế nào để đăng ký sử dụng dịch vụ dữ liệu?", a: "Truy cập Catalog dịch vụ, chọn dịch vụ muốn sử dụng, nhấn Đăng ký sử dụng. Chọn gói phù hợp, đồng ý điều khoản và thanh toán để kích hoạt." },
      { q: "API Key là gì và cách tạo?", a: "API Key là mã xác thực để gọi các dịch vụ API. Vào API Keys & Token > Tạo API Key mới, đặt tên và chọn quyền truy cập. Lưu ý: bảo mật API Key, không chia sẻ công khai." },
      { q: "Tôi có thể xem trước dữ liệu trước khi mua không?", a: "Có, mỗi dịch vụ đều có dữ liệu mẫu để xem trước. Truy cập chi tiết dịch vụ trong Catalog và chọn tab Dữ liệu mẫu để xem trước miễn phí." },
      { q: "Hạn mức sử dụng (quota) tính như thế nào?", a: "Hạn mức được tính theo số lượt gọi API hoặc dung lượng dữ liệu tải xuống trong 1 tháng. Khi gần hết quota, hệ thống sẽ gửi cảnh báo qua email và thông báo." },
    ],
  },
  {
    name: "Thanh toán & Hóa đơn",
    questions: [
      { q: "Hệ thống hỗ trợ những phương thức thanh toán nào?", a: "Hệ thống hỗ trợ: Thẻ tín dụng/ghi nợ (Visa, Mastercard), Chuyển khoản ngân hàng, Ví điện tử trên sàn, và Thanh toán qua Hệ thống thanh toán tập trung." },
      { q: "Làm thế nào để xuất hóa đơn VAT?", a: "Vào Cài đặt > tab Hóa đơn, điền đầy đủ thông tin xuất hóa đơn. Sau mỗi giao dịch thành công, hóa đơn sẽ được tự động gửi qua email đã đăng ký." },
      { q: "Tôi muốn hoàn tiền, quy trình như thế nào?", a: "Gửi yêu cầu qua Hỗ trợ & Khiếu nại, chọn loại Hoàn tiền. Đội ngũ sẽ xử lý trong 5-7 ngày làm việc. Hoàn tiền về ví hoặc phương thức thanh toán gốc." },
    ],
  },
  {
    name: "Sandbox & Thử nghiệm",
    questions: [
      { q: "Sandbox là gì?", a: "Sandbox là môi trường thử nghiệm có kiểm soát, cho phép bạn thử nghiệm và khai thác dữ liệu mẫu mà không ảnh hưởng đến dữ liệu thực. Phù hợp để phát triển và kiểm thử tích hợp." },
      { q: "Làm thế nào để đăng ký sử dụng sandbox?", a: "Vào Sandbox > Khám phá Sandbox, chọn sandbox phù hợp và nhấn Đăng ký. Yêu cầu sẽ được gửi để phê duyệt. Sau khi được duyệt, bạn có thể bắt đầu sử dụng." },
      { q: "Dữ liệu trong sandbox có phải dữ liệu thực không?", a: "Không. Dữ liệu trong sandbox là dữ liệu mẫu hoặc dữ liệu đã được ẩn danh hóa, đảm bảo tuân thủ quy định bảo mật và quyền riêng tư." },
    ],
  },
  {
    name: "Đấu giá dữ liệu",
    questions: [
      { q: "Tôi cần chuẩn bị gì để tham gia đấu giá?", a: "Bạn cần: tài khoản đã xác minh, ví có đủ số dư để đặt cọc (nếu phiên yêu cầu), và đăng ký tham gia phiên đấu giá trước khi bắt đầu." },
      { q: "Đặt cọc đấu giá có được hoàn lại không?", a: "Có. Nếu bạn không chiến thắng, số tiền đặt cọc sẽ tự động hoàn vào ví. Nếu chiến thắng, đặt cọc được khấu trừ vào tổng thanh toán." },
      { q: "Sau khi thắng đấu giá, tôi cần làm gì?", a: "Hệ thống sẽ tự động tạo đơn hàng. Bạn cần thanh toán trong 48 giờ và có 7 ngày kiểm tra chất lượng dữ liệu sau bàn giao." },
    ],
  },
  {
    name: "Nhu cầu mua (RFQ)",
    questions: [
      { q: "RFQ là gì?", a: "RFQ (Request for Quotation) là yêu cầu chào giá - bạn đăng nhu cầu mua dữ liệu, các bên bán sẽ gửi chào giá. Bạn có thể so sánh và chọn chào giá phù hợp nhất." },
      { q: "Tôi có thể chỉnh sửa RFQ đã đăng không?", a: "Có thể chỉnh sửa nếu chưa có chào giá nào, hoặc tất cả chào giá đã bị từ chối. Nếu đã có chào giá đang xử lý, không thể chỉnh sửa." },
      { q: "RFQ hết hạn thì sao?", a: "Bạn có thể gia hạn RFQ bằng cách nhấn nút Gia hạn trên danh sách nhu cầu mua. Chọn thời hạn mới và xác nhận." },
    ],
  },
];

const BuyerFaq = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = faqCategories.map((cat) => ({
    ...cat,
    questions: cat.questions.filter((faq) =>
      !searchQuery || faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || faq.a.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((cat) => cat.questions.length > 0);

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">Câu hỏi thường gặp</h1>
            <p className="text-muted-foreground mt-1">Tìm câu trả lời nhanh cho các thắc mắc phổ biến</p>
          </div>

          <div className="relative max-w-xl mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Tìm kiếm câu hỏi..." className="pl-9 pr-9" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            {searchQuery && <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>}
          </div>

          <div className="space-y-6">
            {filteredCategories.map((cat) => (
              <Card key={cat.name} className="p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">{cat.name}</h2>
                <Accordion type="multiple" className="space-y-2">
                  {cat.questions.map((faq, i) => (
                    <AccordionItem key={i} value={`${cat.name}-${i}`} className="border rounded-lg px-4">
                      <AccordionTrigger className="text-sm font-medium text-foreground hover:no-underline">{faq.q}</AccordionTrigger>
                      <AccordionContent className="text-sm text-muted-foreground">{faq.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Card>
            ))}
            {filteredCategories.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">Không tìm thấy câu hỏi phù hợp</div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerFaq;
