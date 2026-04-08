import { useParams, useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  ArrowRight,
  Database,
  Star,
  BarChart3,
  Shield,
  Clock,
  Zap,
  FileText,
  Copy,
  CheckCircle2,
  Users,
  Globe,
  Lock,
  Activity,
} from "lucide-react";

const serviceDetails: Record<string, any> = {
  "DV-DC-001": {
    id: "DV-DC-001",
    name: "Xác thực định danh công dân qua VNeID",
    provider: "Cục Cảnh sát QLHC về TTXH",
    category: "Dân cư",
    description: "Dịch vụ xác thực định danh công dân thông qua hệ thống VNeID, hỗ trợ eKYC, xác minh CCCD và đối chiếu khuôn mặt theo chuẩn quốc gia. Phù hợp cho ngân hàng, fintech, bảo hiểm và các doanh nghiệp cần xác thực danh tính khách hàng.",
    formats: ["API"],
    tags: ["Chính thống", "FAPI 2.0", "Real-time", "Yêu cầu consent"],
    rating: 4.9,
    reviewCount: 328,
    calls: "12.4K/ngày",
    totalCalls: "4.5M",
    price: "200 đ",
    priceUnit: "/call",
    sla: "99.9%",
    avgLatency: "95ms",
    uptime: "99.97%",
    version: "v2.1.4",
    lastUpdate: "01/04/2026",
    endpoint: "https://api.sandulieu.vn/v1/vneid/verify",
    methods: ["POST /verify", "POST /face-match", "GET /status"],
    dataFields: ["Họ tên", "Ngày sinh", "Số CCCD", "Địa chỉ", "Ảnh chân dung", "Kết quả đối chiếu"],
    plans: [
      { name: "Tiêu chuẩn", price: "5.000.000 đ/tháng", quota: "25.000 lượt", features: ["API access", "Email support", "SLA 99.5%"] },
      { name: "Doanh nghiệp", price: "18.000.000 đ/năm", quota: "100.000 lượt/tháng", features: ["API access", "Priority support 24/7", "SLA 99.9%", "IP whitelist", "Webhook"] },
      { name: "Premium", price: "45.000.000 đ/năm", quota: "Không giới hạn", features: ["Tất cả tính năng DN", "Dedicated support", "SLA 99.99%", "Custom integration"] },
    ],
    compliance: ["Nghị định 13/2023/NĐ-CP", "ISO 27001", "FAPI 2.0", "GDPR tương đương"],
    subscribers: 1240,
  },
};

const defaultDetail = serviceDetails["DV-DC-001"];

const BuyerCatalogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const svc = serviceDetails[id || ""] || { ...defaultDetail, id: id || "DV-DC-001" };

  return (
    <div className="flex min-h-screen bg-muted/30">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6">
            <Button variant="ghost" size="sm" onClick={() => navigate("/buyer/catalog")}>
              <ArrowLeft className="h-4 w-4 mr-1" />
              Catalog dịch vụ
            </Button>
            <span className="text-muted-foreground">/</span>
            <span className="text-sm text-muted-foreground">{svc.id}</span>
          </div>

          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start gap-4">
              <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center">
                <Database className="h-7 w-7 text-primary" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono text-muted-foreground">{svc.id}</span>
                  <Badge className="bg-info text-white text-xs">{svc.category}</Badge>
                  {svc.formats.map((f: string) => (
                    <Badge key={f} variant="outline" className="text-xs">{f}</Badge>
                  ))}
                </div>
                <h1 className="text-xl font-bold text-foreground">{svc.name}</h1>
                <p className="text-sm text-muted-foreground mt-1">{svc.provider}</p>
              </div>
            </div>
            <Button onClick={() => navigate(`/buyer/catalog/${svc.id}/register`)} className="gap-1.5">
              Đăng ký sử dụng <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Description */}
          <Card className="p-5 mb-6">
            <p className="text-sm text-muted-foreground">{svc.description}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {svc.tags.map((tag: string) => (
                <Badge key={tag} variant="outline" className="text-xs text-info border-info/30 bg-info/5">
                  ⓘ {tag}
                </Badge>
              ))}
            </div>
          </Card>

          {/* Stat Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            {[
              { label: "Đánh giá", value: `${svc.rating} ★`, sub: `${svc.reviewCount} đánh giá`, icon: Star, color: "text-[hsl(var(--warning))]" },
              { label: "Lượt gọi", value: svc.calls, sub: `Tổng: ${svc.totalCalls}`, icon: BarChart3, color: "text-primary" },
              { label: "SLA", value: svc.sla, sub: `Uptime: ${svc.uptime}`, icon: Shield, color: "text-[hsl(var(--success))]" },
              { label: "Độ trễ TB", value: svc.avgLatency, sub: `Phiên bản: ${svc.version}`, icon: Zap, color: "text-[hsl(var(--info))]" },
              { label: "Đơn vị sử dụng", value: svc.subscribers.toLocaleString(), sub: "doanh nghiệp", icon: Users, color: "text-foreground" },
            ].map((stat) => (
              <Card key={stat.label} className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
                <p className="text-lg font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.sub}</p>
              </Card>
            ))}
          </div>

          {/* Tabs */}
          <Tabs defaultValue="api" className="space-y-4">
            <TabsList>
              <TabsTrigger value="api">Thông tin API</TabsTrigger>
              <TabsTrigger value="pricing">Bảng giá</TabsTrigger>
              <TabsTrigger value="compliance">Tuân thủ & Bảo mật</TabsTrigger>
            </TabsList>

            <TabsContent value="api" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="p-5">
                  <h3 className="font-semibold text-foreground mb-4">Endpoint & Phiên bản</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Base URL</p>
                      <div className="flex items-center gap-2">
                        <code className="text-xs bg-muted px-2 py-1.5 rounded font-mono flex-1">{svc.endpoint}</code>
                        <Button variant="ghost" size="icon" className="h-7 w-7"><Copy className="h-3.5 w-3.5" /></Button>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Phiên bản</p>
                      <Badge variant="secondary">{svc.version}</Badge>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Cập nhật lần cuối</p>
                      <p className="text-sm text-foreground">{svc.lastUpdate}</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-5">
                  <h3 className="font-semibold text-foreground mb-4">Các phương thức</h3>
                  <div className="space-y-2">
                    {svc.methods.map((m: string) => (
                      <div key={m} className="flex items-center gap-2 py-1.5 px-3 bg-muted/50 rounded">
                        <Badge variant="outline" className="text-xs font-mono">{m.split(" ")[0]}</Badge>
                        <code className="text-xs font-mono text-foreground">{m.split(" ")[1]}</code>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Trường dữ liệu trả về</h3>
                <div className="flex flex-wrap gap-2">
                  {svc.dataFields.map((field: string) => (
                    <Badge key={field} variant="secondary" className="text-xs">{field}</Badge>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="pricing">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {svc.plans.map((plan: any, i: number) => (
                  <Card key={i} className={`p-5 ${i === 1 ? "ring-2 ring-primary" : ""}`}>
                    {i === 1 && <Badge className="mb-3 bg-primary text-primary-foreground">Phổ biến nhất</Badge>}
                    <h4 className="font-semibold text-foreground text-lg">{plan.name}</h4>
                    <p className="text-2xl font-bold text-primary mt-2">{plan.price}</p>
                    <p className="text-xs text-muted-foreground mb-4">Hạn mức: {plan.quota}</p>
                    <ul className="space-y-2 mb-4">
                      {plan.features.map((f: string) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="h-4 w-4 text-[hsl(var(--success))]" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Button
                      className="w-full"
                      variant={i === 1 ? "default" : "outline"}
                      onClick={() => navigate(`/buyer/catalog/${svc.id}/register?plan=${i}`)}
                    >
                      Chọn gói này
                    </Button>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="compliance">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="p-5">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    Chứng nhận & Tuân thủ
                  </h3>
                  <div className="space-y-3">
                    {svc.compliance.map((c: string) => (
                      <div key={c} className="flex items-center gap-3 py-2 px-3 bg-muted/50 rounded">
                        <CheckCircle2 className="h-4 w-4 text-[hsl(var(--success))]" />
                        <span className="text-sm text-foreground">{c}</span>
                      </div>
                    ))}
                  </div>
                </Card>
                <Card className="p-5">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Lock className="h-5 w-5 text-[hsl(var(--warning))]" />
                    Bảo mật dữ liệu
                  </h3>
                  <div className="space-y-3 text-sm text-muted-foreground">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[hsl(var(--success))] mt-0.5 flex-shrink-0" />
                      <p>Mã hóa end-to-end (AES-256) cho toàn bộ dữ liệu truyền tải</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[hsl(var(--success))] mt-0.5 flex-shrink-0" />
                      <p>Xác thực API Key + OAuth 2.0 / mTLS</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[hsl(var(--success))] mt-0.5 flex-shrink-0" />
                      <p>Audit log toàn bộ truy cập, lưu trữ tối thiểu 12 tháng</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[hsl(var(--success))] mt-0.5 flex-shrink-0" />
                      <p>Consent management theo Nghị định 13/2023/NĐ-CP</p>
                    </div>
                  </div>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
};

export default BuyerCatalogDetail;
