import { useParams, useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  ArrowLeft,
  Database,
  CheckCircle2,
  Clock,
  Zap,
  DollarSign,
  Copy,
  ExternalLink,
  Settings,
  RotateCcw,
  FileText,
  Shield,
  Activity,
  AlertTriangle,
} from "lucide-react";

const subscriptionData: Record<string, any> = {
  "DV-DC-001": {
    id: "DV-DC-001",
    name: "Xác thực định danh VNeID",
    provider: "Cục Cảnh sát QLHC về TTXH",
    description: "Dịch vụ xác thực định danh công dân qua hệ thống VNeID, hỗ trợ eKYC, xác minh CCCD và đối chiếu khuôn mặt theo chuẩn quốc gia.",
    status: "Hoạt động",
    plan: "Doanh nghiệp",
    autoRenew: true,
    quota: { used: 82400, total: 100000 },
    calls30d: "248.512",
    callsTrend: "+12%",
    price: "18.000.000 đ",
    pricePeriod: "12 tháng",
    startDate: "15/08/2025",
    expiry: "15/08/2026",
    endpoint: "https://api.sandulieu.vn/v1/vneid/verify",
    version: "v2.1.4",
    sla: "99.9%",
    avgLatency: "120ms",
    errorRate: "0.02%",
  },
};

const defaultSub = {
  id: "DV-DC-001",
  name: "Xác thực định danh VNeID",
  provider: "Cục Cảnh sát QLHC về TTXH",
  description: "Dịch vụ xác thực định danh công dân qua hệ thống VNeID.",
  status: "Hoạt động",
  plan: "Doanh nghiệp",
  autoRenew: true,
  quota: { used: 82400, total: 100000 },
  calls30d: "248.512",
  callsTrend: "+12%",
  price: "18.000.000 đ",
  pricePeriod: "12 tháng",
  startDate: "15/08/2025",
  expiry: "15/08/2026",
  endpoint: "https://api.sandulieu.vn/v1/vneid/verify",
  version: "v2.1.4",
  sla: "99.9%",
  avgLatency: "120ms",
  errorRate: "0.02%",
};

const callLogs = [
  { time: "14:32:05", method: "POST", endpoint: "/verify", status: 200, latency: "98ms" },
  { time: "14:31:58", method: "POST", endpoint: "/verify", status: 200, latency: "112ms" },
  { time: "14:31:42", method: "POST", endpoint: "/verify", status: 200, latency: "105ms" },
  { time: "14:31:30", method: "POST", endpoint: "/verify", status: 429, latency: "12ms" },
  { time: "14:31:15", method: "POST", endpoint: "/verify", status: 200, latency: "95ms" },
  { time: "14:30:58", method: "GET", endpoint: "/status", status: 200, latency: "45ms" },
];

const BuyerSubscriptionDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const sub = subscriptionData[id || ""] || defaultSub;

  return (
    <div className="flex min-h-screen bg-muted/30">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6">
            <Button variant="ghost" size="sm" onClick={() => navigate("/buyer/subscriptions")}>
              <ArrowLeft className="h-4 w-4 mr-1" />
              Dịch vụ đã đăng ký
            </Button>
            <span className="text-muted-foreground">/</span>
            <span className="text-sm text-muted-foreground">{sub.id}</span>
          </div>

          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Database className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-xl font-bold text-foreground">{sub.name}</h1>
                  <Badge className="bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-[hsl(var(--success))]/30">
                    {sub.status}
                  </Badge>
                  <Badge variant="default">{sub.plan}</Badge>
                  {sub.autoRenew && (
                    <Badge variant="outline" className="bg-[hsl(var(--info))]/10 text-[hsl(var(--info))] border-[hsl(var(--info))]/30">
                      Tự động gia hạn
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{sub.provider}</p>
                <p className="text-sm text-muted-foreground mt-1">{sub.description}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => navigate(`/buyer/subscriptions/${sub.id}/settings`)}>
                <Settings className="h-4 w-4 mr-1" />
                Cài đặt
              </Button>
              <Button variant="outline" size="sm">
                <ExternalLink className="h-4 w-4 mr-1" />
                API Docs
              </Button>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">Hạn mức tháng</p>
                <Zap className="h-4 w-4 text-[hsl(var(--info))]" />
              </div>
              <p className="text-lg font-bold text-foreground mt-1">
                {sub.quota.used.toLocaleString("vi-VN")} <span className="text-sm text-muted-foreground font-normal">/ {sub.quota.total.toLocaleString("vi-VN")}</span>
              </p>
              <Progress value={(sub.quota.used / sub.quota.total) * 100} className="h-1.5 mt-2" />
            </Card>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">Lượt gọi 30 ngày</p>
                <Activity className="h-4 w-4 text-[hsl(var(--success))]" />
              </div>
              <p className="text-lg font-bold text-foreground mt-1">{sub.calls30d}</p>
              <p className="text-xs text-[hsl(var(--success))] mt-1">↑ {sub.callsTrend} so với tháng trước</p>
            </Card>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">Chi phí gói</p>
                <DollarSign className="h-4 w-4 text-foreground" />
              </div>
              <p className="text-lg font-bold text-foreground mt-1">{sub.price}</p>
              <p className="text-xs text-muted-foreground mt-1">{sub.pricePeriod}</p>
            </Card>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">Hết hạn</p>
                <Clock className="h-4 w-4 text-[hsl(var(--warning))]" />
              </div>
              <p className="text-lg font-bold text-foreground mt-1">{sub.expiry}</p>
              <p className="text-xs text-muted-foreground mt-1">Bắt đầu: {sub.startDate}</p>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList>
              <TabsTrigger value="overview">Tổng quan</TabsTrigger>
              <TabsTrigger value="logs">Nhật ký gọi API</TabsTrigger>
              <TabsTrigger value="billing">Thanh toán</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* API Info */}
                <Card className="p-5">
                  <h3 className="font-semibold text-foreground mb-4">Thông tin API</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Endpoint</span>
                      <div className="flex items-center gap-2">
                        <code className="text-xs bg-muted px-2 py-1 rounded font-mono">{sub.endpoint}</code>
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Phiên bản</span>
                      <Badge variant="secondary">{sub.version}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Mã dịch vụ</span>
                      <code className="text-xs bg-muted px-2 py-1 rounded font-mono">{sub.id}</code>
                    </div>
                  </div>
                </Card>

                {/* Performance */}
                <Card className="p-5">
                  <h3 className="font-semibold text-foreground mb-4">Hiệu suất</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">SLA cam kết</span>
                      <span className="text-sm font-semibold text-[hsl(var(--success))]">{sub.sla}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Độ trễ trung bình</span>
                      <span className="text-sm font-semibold text-foreground">{sub.avgLatency}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Tỷ lệ lỗi</span>
                      <span className="text-sm font-semibold text-foreground">{sub.errorRate}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Uptime 30 ngày</span>
                      <span className="text-sm font-semibold text-[hsl(var(--success))]">99.97%</span>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Contract Info */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Thông tin hợp đồng</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Mã hợp đồng</p>
                    <p className="text-sm font-semibold text-foreground mt-1">HD-2025-{sub.id}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Ngày ký</p>
                    <p className="text-sm font-semibold text-foreground mt-1">{sub.startDate}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Ngày hết hạn</p>
                    <p className="text-sm font-semibold text-foreground mt-1">{sub.expiry}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Trạng thái</p>
                    <Badge className="mt-1 bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]">Có hiệu lực</Badge>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <FileText className="h-4 w-4 mr-1" />
                        Xem hợp đồng
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Hợp đồng dịch vụ dữ liệu</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 text-sm text-foreground">
                        <div className="grid grid-cols-2 gap-3 p-4 bg-muted/50 rounded-lg">
                          <div><span className="text-muted-foreground">Mã hợp đồng:</span> <span className="font-semibold">HD-2025-{sub.id}</span></div>
                          <div><span className="text-muted-foreground">Ngày ký:</span> <span className="font-semibold">{sub.startDate}</span></div>
                          <div><span className="text-muted-foreground">Ngày hết hạn:</span> <span className="font-semibold">{sub.expiry}</span></div>
                          <div><span className="text-muted-foreground">Bên cung cấp:</span> <span className="font-semibold">{sub.provider}</span></div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Điều 1: Phạm vi dịch vụ</h4>
                          <p className="text-muted-foreground">Bên cung cấp cam kết cung cấp dịch vụ "{sub.name}" với đầy đủ các tính năng theo gói {sub.plan} bao gồm: truy cập API, hỗ trợ kỹ thuật, và bảo trì hệ thống theo tiêu chuẩn SLA {sub.sla}.</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Điều 2: Hạn mức sử dụng</h4>
                          <p className="text-muted-foreground">Hạn mức sử dụng tối đa: {sub.quota.total.toLocaleString("vi-VN")} lượt gọi/tháng. Khi vượt quá hạn mức, dịch vụ sẽ bị tạm ngưng cho đến khi bắt đầu chu kỳ mới hoặc bên sử dụng nâng cấp gói dịch vụ.</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Điều 3: Chi phí và thanh toán</h4>
                          <p className="text-muted-foreground">Phí dịch vụ: {sub.price} / {sub.pricePeriod}. Thanh toán được thực hiện trước khi bắt đầu chu kỳ sử dụng. Hỗ trợ các phương thức: chuyển khoản ngân hàng, ví điện tử, và thanh toán theo hợp đồng.</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Điều 4: Cam kết chất lượng dịch vụ (SLA)</h4>
                          <p className="text-muted-foreground">Bên cung cấp cam kết uptime tối thiểu {sub.sla}, độ trễ trung bình không vượt quá {sub.avgLatency}. Trong trường hợp vi phạm SLA, bên sử dụng được bồi thường theo tỷ lệ thời gian gián đoạn.</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Điều 5: Chấm dứt hợp đồng</h4>
                          <p className="text-muted-foreground">Hai bên có quyền chấm dứt hợp đồng trước thời hạn với thông báo trước 30 ngày. Phí dịch vụ không được hoàn trả cho thời gian đã sử dụng.</p>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Shield className="h-4 w-4 mr-1" />
                        Chính sách bảo mật
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Chính sách bảo mật dữ liệu</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 text-sm text-foreground">
                        <Card className="p-4 bg-[hsl(var(--info))]/5 border-[hsl(var(--info))]/20">
                          <div className="flex items-start gap-2">
                            <Shield className="h-4 w-4 text-[hsl(var(--info))] mt-0.5 flex-shrink-0" />
                            <p className="text-xs text-muted-foreground">Chính sách này tuân thủ Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân và các quy định pháp luật hiện hành.</p>
                          </div>
                        </Card>
                        <div>
                          <h4 className="font-semibold mb-2">1. Thu thập dữ liệu</h4>
                          <p className="text-muted-foreground">Dịch vụ chỉ thu thập các dữ liệu cần thiết cho việc xác thực và xử lý yêu cầu API. Không thu thập dữ liệu ngoài phạm vi đã cam kết trong hợp đồng.</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">2. Mã hóa và bảo vệ</h4>
                          <p className="text-muted-foreground">Toàn bộ dữ liệu được mã hóa end-to-end (AES-256) trong quá trình truyền tải và lưu trữ. Hệ thống đạt chuẩn ISO 27001 và tuân thủ quy chuẩn an toàn thông tin quốc gia.</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">3. Quyền truy cập</h4>
                          <p className="text-muted-foreground">Chỉ các nhân sự được ủy quyền mới có quyền truy cập dữ liệu. Mọi truy cập đều được ghi log và kiểm toán định kỳ.</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">4. Lưu trữ và xóa dữ liệu</h4>
                          <p className="text-muted-foreground">Dữ liệu được lưu trữ tối đa 12 tháng kể từ ngày xử lý. Sau khi hết hạn hợp đồng, toàn bộ dữ liệu sẽ được xóa vĩnh viễn trong vòng 30 ngày.</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">5. Quyền của chủ thể dữ liệu</h4>
                          <p className="text-muted-foreground">Chủ thể dữ liệu có quyền: yêu cầu truy cập, chỉnh sửa, xóa dữ liệu cá nhân; rút lại đồng ý; khiếu nại về việc xử lý dữ liệu.</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">6. Báo cáo sự cố</h4>
                          <p className="text-muted-foreground">Trong trường hợp xảy ra sự cố bảo mật, bên cung cấp cam kết thông báo cho bên sử dụng trong vòng 72 giờ và phối hợp xử lý theo quy định pháp luật.</p>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="logs">
              <Card className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground">Nhật ký gọi API gần đây</h3>
                  <Button variant="outline" size="sm">
                    <RotateCcw className="h-4 w-4 mr-1" />
                    Làm mới
                  </Button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 text-muted-foreground font-medium">Thời gian</th>
                        <th className="text-left py-2 text-muted-foreground font-medium">Method</th>
                        <th className="text-left py-2 text-muted-foreground font-medium">Endpoint</th>
                        <th className="text-left py-2 text-muted-foreground font-medium">Status</th>
                        <th className="text-left py-2 text-muted-foreground font-medium">Latency</th>
                      </tr>
                    </thead>
                    <tbody>
                      {callLogs.map((log, i) => (
                        <tr key={i} className="border-b border-border/50">
                          <td className="py-2 font-mono text-xs">{log.time}</td>
                          <td className="py-2">
                            <Badge variant="outline" className="text-xs">{log.method}</Badge>
                          </td>
                          <td className="py-2 font-mono text-xs">{log.endpoint}</td>
                          <td className="py-2">
                            <Badge className={log.status === 200 ? "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]" : "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))]"}>
                              {log.status}
                            </Badge>
                          </td>
                          <td className="py-2 text-xs">{log.latency}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="billing">
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Lịch sử thanh toán</h3>
                <div className="space-y-3">
                  {[
                    { date: "15/08/2025", amount: "18.000.000 đ", status: "Đã thanh toán", method: "Chuyển khoản" },
                    { date: "15/08/2024", amount: "15.000.000 đ", status: "Đã thanh toán", method: "Ví điện tử" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-3 border-b border-border/50">
                      <div>
                        <p className="text-sm font-medium text-foreground">{item.date}</p>
                        <p className="text-xs text-muted-foreground">{item.method}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-foreground">{item.amount}</p>
                        <Badge className="bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]">{item.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
};

export default BuyerSubscriptionDetail;
