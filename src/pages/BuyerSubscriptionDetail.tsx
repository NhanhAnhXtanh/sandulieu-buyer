import { useParams, useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
                  <Button variant="outline" size="sm">
                    <FileText className="h-4 w-4 mr-1" />
                    Xem hợp đồng
                  </Button>
                  <Button variant="outline" size="sm">
                    <Shield className="h-4 w-4 mr-1" />
                    Chính sách bảo mật
                  </Button>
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
