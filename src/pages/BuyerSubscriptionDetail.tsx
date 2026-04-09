import { useParams, useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft, Database, CheckCircle2, Clock, Zap, DollarSign, Copy,
  ExternalLink, Settings, RotateCcw, FileText, Shield, Activity, Star,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { getServiceById } from "@/data/services";

const subscriptionMeta: Record<string, any> = {
  "DV-DC-001": {
    status: "Hoạt động", plan: "Doanh nghiệp", autoRenew: true,
    quota: { used: 82400, total: 100000 }, calls30d: "248.512", callsTrend: "+12%",
    price: "18.000.000 đ", pricePeriod: "12 tháng",
    startDate: "15/08/2025", expiry: "15/08/2026",
    endpoint: "https://api.sandulieu.vn/v1/vneid/verify", version: "v2.1.4",
    sla: "99.9%", avgLatency: "120ms", errorRate: "0.02%",
    contractId: "HD-2025-DV-DC-001",
  },
};

const defaultMeta = {
  status: "Hoạt động", plan: "Tiêu chuẩn", autoRenew: true,
  quota: { used: 5000, total: 50000 }, calls30d: "12.500", callsTrend: "+8%",
  price: "9.500.000 đ", pricePeriod: "12 tháng",
  startDate: "01/01/2026", expiry: "01/01/2027",
  endpoint: "https://api.sandulieu.vn/v1/service", version: "v1.0.0",
  sla: "99.5%", avgLatency: "200ms", errorRate: "0.05%",
  contractId: "HD-2026-DEFAULT",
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
  const meta = subscriptionMeta[id || ""] || { ...defaultMeta, contractId: `HD-2026-${id}` };
  const svc = getServiceById(id || "");
  const hasApi = svc.formats.includes("API");
  const hasFileOrDb = svc.formats.includes("File") || svc.formats.includes("DB");

  return (
    <div className="flex min-h-screen bg-muted/30">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6">
            <Button variant="ghost" size="sm" onClick={() => navigate("/buyer/subscriptions")}>
              <ArrowLeft className="h-4 w-4 mr-1" /> Dịch vụ đã đăng ký
            </Button>
            <span className="text-muted-foreground">/</span>
            <span className="text-sm text-muted-foreground">{svc.id}</span>
          </div>

          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Database className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-xl font-bold text-foreground">{svc.name}</h1>
                  <Badge className="bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-[hsl(var(--success))]/30">{meta.status}</Badge>
                  <Badge variant="default">{meta.plan}</Badge>
                  {meta.autoRenew && (
                    <Badge variant="outline" className="bg-[hsl(var(--info))]/10 text-[hsl(var(--info))] border-[hsl(var(--info))]/30">Tự động gia hạn</Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{svc.provider}</p>
                <p className="text-sm text-muted-foreground mt-1">{svc.description}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => navigate(`/buyer/subscriptions/${svc.id}/settings`)}>
                <Settings className="h-4 w-4 mr-1" /> Cài đặt
              </Button>
              <Button variant="outline" size="sm">
                <ExternalLink className="h-4 w-4 mr-1" /> API Docs
              </Button>
            </div>
          </div>

          {/* Subscription Stat Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">Hạn mức tháng</p>
                <Zap className="h-4 w-4 text-[hsl(var(--info))]" />
              </div>
              <p className="text-lg font-bold text-foreground mt-1">
                {meta.quota.used.toLocaleString("vi-VN")} <span className="text-sm text-muted-foreground font-normal">/ {meta.quota.total.toLocaleString("vi-VN")}</span>
              </p>
              <Progress value={(meta.quota.used / meta.quota.total) * 100} className="h-1.5 mt-2" />
            </Card>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">Lượt gọi 30 ngày</p>
                <Activity className="h-4 w-4 text-[hsl(var(--success))]" />
              </div>
              <p className="text-lg font-bold text-foreground mt-1">{meta.calls30d}</p>
              <p className="text-xs text-[hsl(var(--success))] mt-1">↑ {meta.callsTrend} so với tháng trước</p>
            </Card>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">Bắt đầu</p>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-lg font-bold text-foreground mt-1">{meta.startDate}</p>
            </Card>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">Hết hạn</p>
                <Clock className="h-4 w-4 text-[hsl(var(--warning))]" />
              </div>
              <p className="text-lg font-bold text-foreground mt-1">{meta.expiry}</p>
            </Card>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">Phí dịch vụ</p>
                <DollarSign className="h-4 w-4 text-foreground" />
              </div>
              <p className="text-lg font-bold text-foreground mt-1">{meta.price}</p>
              <p className="text-xs text-muted-foreground mt-1">{meta.pricePeriod}</p>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList>
              <TabsTrigger value="overview">Tổng quan</TabsTrigger>
              <TabsTrigger value="product">Thông tin sản phẩm</TabsTrigger>
              {hasApi && <TabsTrigger value="logs">Nhật ký gọi API</TabsTrigger>}
              <TabsTrigger value="billing">Thanh toán</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-4">
              {/* Trạng thái sản phẩm */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Trạng thái sản phẩm</h3>
                <div className="space-y-3">
                  {[
                    { label: "Trạng thái", value: svc.status, highlight: true },
                    { label: "Ngày đăng", value: svc.ngayDang },
                    { label: "Cập nhật lần cuối", value: svc.capNhatLanCuoi },
                    { label: "Tần suất cập nhật", value: svc.tanSuatCapNhat },
                    { label: "Số bản ghi", value: svc.soBanGhi },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between py-1 border-b border-border last:border-0">
                      <span className="text-sm text-muted-foreground">{row.label}</span>
                      <span className={`text-sm font-medium ${row.highlight ? "text-success" : "text-foreground"}`}>
                        {row.highlight && "● "}{row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Thông tin chung */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Thông tin sản phẩm</h3>
                <div className="grid grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Lĩnh vực</p>
                    <p className="text-sm font-semibold text-foreground">{svc.linhVuc}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Danh mục</p>
                    <p className="text-sm font-semibold text-foreground">{svc.danhMuc}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Tag</p>
                    <div className="flex gap-1 mt-0.5 flex-wrap">
                      {svc.tags.map((t) => (
                        <Badge key={t} variant="outline" className="text-xs">{t}</Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Giá</p>
                    <p className="text-sm font-bold text-primary">
                      {svc.price}
                      {svc.priceUnit && <span className="text-xs font-normal text-muted-foreground ml-1">({svc.priceUnit})</span>}
                    </p>
                  </div>
                </div>
                <Separator className="my-4" />
                <div className="mb-4">
                  <p className="text-sm font-semibold text-foreground mb-1">Tổng quan</p>
                  <p className="text-sm text-muted-foreground">{svc.description}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">Nội dung bộ dữ liệu</p>
                  <div className="grid grid-cols-2 gap-2">
                    {svc.noiDung.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Chất lượng */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-1">Chất lượng dữ liệu</h3>
                <p className="text-sm text-muted-foreground mb-4">Điểm tổng: {svc.qualityScore}/100</p>
                <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                  {svc.qualityDetails.map((q) => (
                    <div key={q.label} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">{q.label}</span>
                        <span className="text-sm font-bold text-foreground">{q.score}/100</span>
                      </div>
                      <Progress value={q.score} className="h-2" />
                    </div>
                  ))}
                </div>
              </Card>

              {/* Đánh giá */}
              {svc.reviews.length > 0 && (
                <Card className="p-5">
                  <h3 className="font-semibold text-foreground mb-1">Đánh giá sản phẩm</h3>
                  <p className="text-sm text-muted-foreground mb-4">{svc.reviews.length} đánh giá · Trung bình {svc.rating}/5</p>
                  <div className="space-y-4">
                    {svc.reviews.map((review, i) => (
                      <div key={i} className="flex items-start gap-3 py-3 border-b border-border last:border-0">
                        <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center shrink-0">
                          <span className="text-sm font-bold text-foreground">{review.name.charAt(0)}</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-semibold text-foreground">{review.name}</p>
                              <p className="text-xs text-muted-foreground">{review.org}</p>
                            </div>
                            <span className="text-xs text-muted-foreground">{review.date}</span>
                          </div>
                          <div className="flex gap-0.5 my-1">
                            {Array.from({ length: 5 }, (_, j) => (
                              <Star key={j} className={`w-3.5 h-3.5 ${j < review.rating ? "text-warning fill-warning" : "text-muted"}`} />
                            ))}
                          </div>
                          <p className="text-sm text-muted-foreground">{review.comment}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {/* Hợp đồng */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Thông tin hợp đồng</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Mã hợp đồng</p>
                    <p className="text-sm font-semibold text-foreground mt-1">{meta.contractId}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Ngày ký</p>
                    <p className="text-sm font-semibold text-foreground mt-1">{meta.startDate}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Ngày hết hạn</p>
                    <p className="text-sm font-semibold text-foreground mt-1">{meta.expiry}</p>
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
                        <FileText className="h-4 w-4 mr-1" /> Xem hợp đồng
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Hợp đồng dịch vụ dữ liệu</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 text-sm text-foreground">
                        <div className="grid grid-cols-2 gap-3 p-4 bg-muted/50 rounded-lg">
                          <div><span className="text-muted-foreground">Mã hợp đồng:</span> <span className="font-semibold">{meta.contractId}</span></div>
                          <div><span className="text-muted-foreground">Ngày ký:</span> <span className="font-semibold">{meta.startDate}</span></div>
                          <div><span className="text-muted-foreground">Ngày hết hạn:</span> <span className="font-semibold">{meta.expiry}</span></div>
                          <div><span className="text-muted-foreground">Bên cung cấp:</span> <span className="font-semibold">{svc.provider}</span></div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Điều 1: Phạm vi dịch vụ</h4>
                          <p className="text-muted-foreground">Bên cung cấp cam kết cung cấp dịch vụ "{svc.name}" với đầy đủ các tính năng theo gói {meta.plan}.</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Điều 2: Hạn mức sử dụng</h4>
                          <p className="text-muted-foreground">Hạn mức sử dụng tối đa: {meta.quota.total.toLocaleString("vi-VN")} lượt gọi/tháng.</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Điều 3: Chi phí và thanh toán</h4>
                          <p className="text-muted-foreground">Phí dịch vụ: {meta.price} / {meta.pricePeriod}.</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Điều 4: Cam kết chất lượng dịch vụ (SLA)</h4>
                          <p className="text-muted-foreground">Bên cung cấp cam kết uptime tối thiểu {meta.sla}, độ trễ trung bình không vượt quá {meta.avgLatency}.</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Điều 5: Chấm dứt hợp đồng</h4>
                          <p className="text-muted-foreground">Hai bên có quyền chấm dứt hợp đồng trước thời hạn với thông báo trước 30 ngày.</p>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Shield className="h-4 w-4 mr-1" /> Chính sách bảo mật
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
                            <p className="text-xs text-muted-foreground">Chính sách tuân thủ Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân.</p>
                          </div>
                        </Card>
                        <div><h4 className="font-semibold mb-2">1. Thu thập dữ liệu</h4><p className="text-muted-foreground">Chỉ thu thập dữ liệu cần thiết cho việc xác thực và xử lý yêu cầu API.</p></div>
                        <div><h4 className="font-semibold mb-2">2. Mã hóa và bảo vệ</h4><p className="text-muted-foreground">Dữ liệu mã hóa end-to-end (AES-256), đạt chuẩn ISO 27001.</p></div>
                        <div><h4 className="font-semibold mb-2">3. Quyền truy cập</h4><p className="text-muted-foreground">Chỉ nhân sự được ủy quyền có quyền truy cập dữ liệu.</p></div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </Card>
            </TabsContent>

            {/* Product Info Tab */}
            <TabsContent value="product" className="space-y-4">
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Thông tin sản phẩm</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-1 border-b border-border">
                    <span className="text-sm text-muted-foreground">Định dạng</span>
                    <div className="flex gap-1">
                      {svc.formats.map(f => <Badge key={f} variant="outline" className="text-xs">{f}</Badge>)}
                    </div>
                  </div>
                  <div className="flex items-center justify-between py-1 border-b border-border">
                    <span className="text-sm text-muted-foreground">Tổng bản ghi</span>
                    <span className="text-sm font-medium text-foreground">{svc.soBanGhi}</span>
                  </div>
                  {hasApi && (
                    <div className="flex items-center justify-between py-1 border-b border-border">
                      <span className="text-sm text-muted-foreground">API Endpoint</span>
                      <div className="flex items-center gap-2">
                        <code className="text-xs bg-muted px-2 py-1 rounded font-mono">{meta.endpoint}</code>
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => navigator.clipboard.writeText(meta.endpoint)}>
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center justify-between py-1 border-b border-border">
                    <span className="text-sm text-muted-foreground">Data Dictionary</span>
                    <Button variant="link" size="sm" className="text-xs h-auto p-0">Tải về</Button>
                  </div>
                  <div className="flex items-center justify-between py-1 border-b border-border">
                    <span className="text-sm text-muted-foreground">Format bàn giao</span>
                    <span className="text-sm font-medium text-foreground">{hasApi ? "JSON / REST API" : "CSV / Excel"}</span>
                  </div>
                  {hasFileOrDb && (
                    <>
                      <div className="flex items-center justify-between py-1 border-b border-border">
                        <span className="text-sm text-muted-foreground">Schema định nghĩa</span>
                        <Button variant="link" size="sm" className="text-xs h-auto p-0">Xem schema</Button>
                      </div>
                      <div className="flex items-center justify-between py-1 border-b border-border">
                        <span className="text-sm text-muted-foreground">File dữ liệu mẫu</span>
                        <Button variant="link" size="sm" className="text-xs h-auto p-0">Tải mẫu</Button>
                      </div>
                    </>
                  )}
                </div>
              </Card>

              {/* Performance */}
              {hasApi && (
                <Card className="p-5">
                  <h3 className="font-semibold text-foreground mb-4">Hiệu suất API</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">SLA cam kết</span>
                      <span className="text-sm font-semibold text-[hsl(var(--success))]">{meta.sla}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Độ trễ trung bình</span>
                      <span className="text-sm font-semibold text-foreground">{meta.avgLatency}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Tỷ lệ lỗi</span>
                      <span className="text-sm font-semibold text-foreground">{meta.errorRate}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Phiên bản</span>
                      <Badge variant="secondary">{meta.version}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Uptime 30 ngày</span>
                      <span className="text-sm font-semibold text-[hsl(var(--success))]">99.97%</span>
                    </div>
                  </div>
                </Card>
              )}
            </TabsContent>

            {/* API Logs Tab */}
            {hasApi && (
              <TabsContent value="logs">
                <Card className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-foreground">Nhật ký gọi API gần đây</h3>
                    <Button variant="outline" size="sm">
                      <RotateCcw className="h-4 w-4 mr-1" /> Làm mới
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
                            <td className="py-2"><Badge variant="outline" className="text-xs">{log.method}</Badge></td>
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
            )}

            {/* Billing Tab */}
            <TabsContent value="billing">
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Lịch sử thanh toán</h3>
                <div className="space-y-3">
                  {[
                    { date: "15/08/2025", amount: meta.price, status: "Đã thanh toán", method: "Chuyển khoản" },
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
