import { useParams, useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  FileText,
  Download,
  Mail,
  Printer,
  CheckCircle2,
  Circle,
  Key,
  Building2,
  Phone,
  Globe,
  MailIcon,
  Clock,
} from "lucide-react";

const services = [
  {
    code: "DV-DC-001",
    title: "Xác thực định danh công dân qua VNeID",
    plan: "Doanh nghiệp · 100.000 calls/tháng · 12 tháng",
    price: "18.000.000 đ",
    status: "Active",
  },
  {
    code: "DV-DN-042",
    title: "Tra cứu thông tin doanh nghiệp",
    plan: "Tiêu chuẩn · 50.000 calls/tháng · 12 tháng",
    price: "9.500.000 đ",
    status: "Active",
  },
  {
    code: "DV-TC-118",
    title: "Mã số thuế cá nhân & tình trạng",
    plan: "Doanh nghiệp · 80.000 calls/tháng · 12 tháng",
    price: "12.000.000 đ",
    status: "Active",
  },
];

const timeline = [
  { time: "05/04/2026 14:32", title: "Đơn hàng được tạo", actor: "Nguyễn Văn An", color: "text-[hsl(var(--info))]" },
  { time: "05/04/2026 14:35", title: "Thanh toán thành công qua Ví SDL", actor: "Hệ thống", color: "text-[hsl(var(--success))]" },
  { time: "05/04/2026 14:36", title: "Hợp đồng điện tử được tạo", actor: "Hệ thống", color: "text-[hsl(var(--success))]" },
  { time: "05/04/2026 14:42", title: "Ký số bởi bên mua", actor: "Nguyễn Văn An (CCCD 079…)", color: "text-[hsl(var(--success))]" },
  { time: "05/04/2026 15:08", title: "Ký số bởi nhà cung cấp", actor: "Cục Cảnh sát QLHC", color: "text-[hsl(var(--success))]" },
  { time: "05/04/2026 15:12", title: "API keys được cấp phát", actor: "Hệ thống", color: "text-[hsl(var(--success))]" },
  { time: "05/04/2026 15:15", title: "Dịch vụ đã active", actor: "Hệ thống", color: "text-[hsl(var(--success))]" },
  { time: "05/04/2026 15:20", title: "Hóa đơn VAT điện tử được gửi", actor: "Hệ thống", color: "text-[hsl(var(--success))]" },
];

const deliverySteps = [
  { label: "Tiếp nhận", done: true },
  { label: "Thanh toán", done: true },
  { label: "Ký hợp đồng", done: true },
  { label: "Cấp API Keys", done: true },
  { label: "Bàn giao dữ liệu", done: true },
  { label: "Xác nhận nghiệm thu", done: false },
];

const documents = [
  { icon: FileText, title: "Hợp đồng điện tử", desc: "HĐ-2026-0412 · Đã ký 2 bên · PDF", size: "1.2 MB" },
  { icon: FileText, title: "Hóa đơn VAT điện tử", desc: "HĐ-04-00842 · Mẫu 01GTKT · XML + PDF", size: "248 KB" },
  { icon: FileText, title: "Consent Receipt", desc: "CR-2026-04-0124 · JSON", size: "12 KB" },
  { icon: FileText, title: "Điều khoản cấp phép", desc: "License terms · Usage Control · PDF", size: "820 KB" },
  { icon: FileText, title: "Biên bản bàn giao", desc: "API access · Đã xác nhận · PDF", size: "324 KB" },
  { icon: Key, title: "API Keys đã cấp", desc: "3 keys · Encrypted JSON", size: "4 KB" },
];

const supportActions = [
  "Yêu cầu hoàn tiền",
  "Báo cáo sự cố",
  "Liên hệ CS-SDL",
  "Gia hạn dịch vụ",
];

const BuyerOrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Back */}
          <button
            onClick={() => navigate("/buyer/orders")}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại danh sách đơn hàng
          </button>

          {/* Header */}
          <Card className="p-5 bg-[hsl(var(--primary))] text-primary-foreground mb-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs opacity-80 font-mono">ORD-2026-04-12847</span>
                  <Badge className="bg-[hsl(var(--success))] text-white border-0 text-xs">
                    Hoàn tất
                  </Badge>
                </div>
                <h1 className="text-xl font-bold">Đơn hàng #12847</h1>
                <p className="text-sm opacity-70 mt-1">
                  Tạo lúc 05/04/2026 14:32 · 3 dịch vụ · Bàn giao API đầy đủ
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-1 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  <Printer className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" className="gap-1 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  <Download className="w-4 h-4" />
                  Tải PDF
                </Button>
                <Button variant="outline" size="sm" className="gap-1 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  <Mail className="w-4 h-4" />
                  Gửi email
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs opacity-60">Tổng tiền</p>
                <p className="text-lg font-bold text-[hsl(var(--gold))]">42.660.000 đ</p>
              </div>
              <div>
                <p className="text-xs opacity-60">Thanh toán</p>
                <p className="font-bold">Ví SDL</p>
                <p className="text-xs opacity-60">TX-2026-04-04821</p>
              </div>
              <div>
                <p className="text-xs opacity-60">Hợp đồng</p>
                <p className="font-bold">HĐ-2026-0412</p>
                <p className="text-xs opacity-60">✓ Đã ký cả 2 bên</p>
              </div>
              <div>
                <p className="text-xs opacity-60">Hoá đơn VAT</p>
                <p className="font-bold">HĐ-04-00842</p>
                <p className="text-xs opacity-60">Mẫu 01GTKT</p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left */}
            <div className="lg:col-span-2 space-y-6">
              {/* Services */}
              <Card className="p-5">
                <h2 className="font-semibold text-foreground mb-1">Dịch vụ trong đơn hàng</h2>
                <p className="text-xs text-muted-foreground mb-4">
                  3 dịch vụ · Tất cả đã active và bàn giao
                </p>
                <div className="space-y-3">
                  {services.map((svc) => (
                    <div key={svc.code} className="flex items-center gap-4 p-4 border rounded-lg">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-xs text-muted-foreground font-mono">{svc.code}</span>
                          <Badge className="bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-0 text-xs">
                            ● {svc.status}
                          </Badge>
                        </div>
                        <h3 className="font-semibold text-foreground">{svc.title}</h3>
                        <p className="text-xs text-muted-foreground">Gói: {svc.plan}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-semibold text-foreground">{svc.price}</p>
                        <button className="text-xs text-[hsl(var(--info))] hover:underline mt-1 flex items-center gap-1 ml-auto">
                          <Key className="w-3 h-3" />
                          Xem API Key
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="mt-4 pt-4 border-t space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tạm tính</span>
                    <span className="text-foreground">39.500.000 đ</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">VAT (8%)</span>
                    <span className="text-foreground">3.160.000 đ</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Phí nền tảng</span>
                    <span className="text-[hsl(var(--success))]">Miễn phí</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="font-bold text-foreground">Tổng cộng</span>
                    <span className="text-2xl font-bold text-foreground">42.660.000 đ</span>
                  </div>
                </div>
              </Card>

              {/* Timeline */}
              <Card className="p-5">
                <h2 className="font-semibold text-foreground mb-1">Lịch sử xử lý đơn hàng</h2>
                <p className="text-xs text-muted-foreground mb-4">
                  Audit trail đầy đủ theo Nghị định 13/2023
                </p>
                <div className="space-y-4">
                  {timeline.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className={`w-5 h-5 ${item.color} shrink-0 mt-0.5`} />
                      <div>
                        <p className="font-semibold text-foreground text-sm">{item.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.time} · {item.actor}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Documents */}
              <Card className="p-5">
                <h2 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                  <FileText className="w-4 h-4" />
                  Tài liệu & Chứng từ
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {documents.map((doc, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                        <doc.icon className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-foreground text-sm">{doc.title}</p>
                        <p className="text-xs text-muted-foreground">{doc.desc}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-xs text-muted-foreground">{doc.size}</p>
                        <button className="mt-1">
                          <Download className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Customer Info */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Thông tin khách hàng</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">Công ty</p>
                    <p className="font-semibold text-foreground">Công ty TNHH FinTech Việt</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Mã số thuế</p>
                    <p className="font-semibold text-foreground">0108234567</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Địa chỉ</p>
                    <p className="font-semibold text-foreground">Số 88 Láng Hạ, Ba Đình, Hà Nội</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Người đại diện</p>
                    <p className="font-semibold text-foreground">Nguyễn Văn An</p>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MailIcon className="w-3.5 h-3.5" />
                    <span className="text-[hsl(var(--info))]">finance@fintech.vn</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="w-3.5 h-3.5" />
                    <span>024 3636 1234</span>
                  </div>
                </div>
              </Card>

              {/* Provider */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Nhà cung cấp chính</h3>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--primary))] flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Cục Cảnh sát QLHC</p>
                    <p className="text-xs text-muted-foreground">Bộ Công an Việt Nam</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <Globe className="w-3.5 h-3.5" />
                  <span className="text-[hsl(var(--info))]">c06.bocongan.gov.vn</span>
                </div>
                <Badge className="bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))] border-[hsl(var(--warning))]/30 text-xs">
                  CQNN cung cấp DL chính thống
                </Badge>
              </Card>

              {/* Delivery Status */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Trạng thái bàn giao</h3>
                <div className="space-y-2">
                  {deliverySteps.map((step) => (
                    <div key={step.label} className="flex items-center gap-2 text-sm">
                      {step.done ? (
                        <CheckCircle2 className="w-4 h-4 text-[hsl(var(--success))] shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-muted-foreground shrink-0" />
                      )}
                      <span className={step.done ? "text-foreground" : "text-muted-foreground"}>
                        {step.label}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Support */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Hỗ trợ đơn hàng</h3>
                <div className="space-y-2">
                  {supportActions.map((action) => (
                    <Button
                      key={action}
                      variant="outline"
                      className="w-full justify-start text-sm"
                    >
                      {action}
                    </Button>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerOrderDetail;
