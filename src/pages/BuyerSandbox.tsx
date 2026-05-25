import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FlaskConical, Activity, Database, Eye, ChevronDown, SlidersHorizontal,
  ArrowUpDown, LayoutGrid, List as ListIcon, Zap, Clock, Table2, BellRing,
} from "lucide-react";
import { useState } from "react";

const statCards = [
  { label: "Sessions đang hoạt động", value: "5", icon: Activity, color: "text-[hsl(var(--info))]" },
  { label: "Queries hôm nay", value: "128", icon: FlaskConical, color: "text-[hsl(var(--warning))]" },
  { label: "Datasets khả dụng", value: "42", icon: Database, color: "text-foreground" },
];

interface SandboxSession {
  id: string;
  title: string;
  dataset: string;
  status: "Hoạt động" | "Kết thúc";
  queries: number;
  expiry: string;
}

const sandboxSessions: SandboxSession[] = [
  { id: "SBX-2026-04-0142", title: "Test KYC workflow với VNeID", dataset: "DV-DC-001 (link bản ghi nhau)", status: "Hoạt động", queries: 248, expiry: "Hết hạn 15/04/2026" },
  { id: "SBX-2026-04-0138", title: "Validate schema Tax Lookup", dataset: "DV-TC-118", status: "Hoạt động", queries: 82, expiry: "Hết hạn 20/04/2026" },
  { id: "SBX-2026-04-0129", title: "Integration test BHXH", dataset: "DV-BHXH-007", status: "Kết thúc", queries: 0, expiry: "Đã kết thúc" },
];

type AccessKind = "instant" | "approval";
type PriceKind = "free" | "trial" | "paid" | "soldout";

interface ProductItem {
  id: string;
  name: string;
  provider: string;
  providerAbbr: string;
  providerColor: string;
  tagline: string;
  description: string;
  schemaTags: string[];
  extraTags?: number;
  access: AccessKind;
  approvalTime?: string;
  validity: string;
  quota: string;
  method: string;
  price: PriceKind;
  reopenDate?: string;
}

const products: ProductItem[] = [
  {
    id: "MKT-SBX-001",
    name: "Sandbox KYC - Xác minh danh tính công dân",
    provider: "Trung tâm Dữ liệu Dân cư - Bộ Công an",
    providerAbbr: "C06",
    providerColor: "bg-[hsl(var(--info))]",
    tagline: "Bộ dữ liệu mẫu ẩn danh cho luồng xác minh CCCD/VNeID",
    description: "Cung cấp 10.000 bản ghi định danh ẩn danh phục vụ kiểm thử KYC, đối soát CCCD và tích hợp VNeID trong môi trường an toàn, không ảnh hưởng dữ liệu thật.",
    schemaTags: ["citizens", "cccd_lookup", "vneid_verify", "kyc_logs"],
    access: "instant",
    validity: "30 ngày",
    quota: "1.000 req/ngày",
    method: "REST API",
    price: "free",
  },
  {
    id: "MKT-SBX-002",
    name: "Sandbox Tài chính - Giao dịch thẻ tín dụng",
    provider: "CTCP Dữ liệu Tài chính Việt",
    providerAbbr: "VFD",
    providerColor: "bg-[hsl(var(--success))]",
    tagline: "50.000 giao dịch thẻ ẩn danh cho mô hình rủi ro",
    description: "Dataset chuẩn hoá phục vụ huấn luyện mô hình phát hiện gian lận, scoring tín dụng; đã loại bỏ toàn bộ thông tin định danh cá nhân.",
    schemaTags: ["transactions", "merchants", "cards", "fraud_labels", "fx_rate"],
    extraTags: 3,
    access: "approval",
    approvalTime: "2-3 ngày",
    validity: "60 ngày",
    quota: "5.000 req/ngày",
    method: "REST + SDK",
    price: "trial",
  },
  {
    id: "MKT-SBX-003",
    name: "Sandbox Y tế - Hồ sơ bệnh án điện tử",
    provider: "Cục CNTT - Bộ Y tế",
    providerAbbr: "MOH",
    providerColor: "bg-[hsl(var(--warning))]",
    tagline: "25.000 hồ sơ bệnh án ẩn danh phục vụ phân tích y tế",
    description: "Dữ liệu khám chữa bệnh ẩn danh từ hệ thống HIS, phù hợp cho nghiên cứu dịch tễ và tối ưu vận hành bệnh viện.",
    schemaTags: ["patients", "encounters", "diagnoses", "prescriptions"],
    access: "approval",
    approvalTime: "5-7 ngày",
    validity: "90 ngày",
    quota: "2.000 req/ngày",
    method: "REST API",
    price: "paid",
  },
  {
    id: "MKT-SBX-004",
    name: "Sandbox Giao thông - Mật độ lưu thông Hà Nội",
    provider: "Sở GTVT Hà Nội",
    providerAbbr: "GTVT",
    providerColor: "bg-[hsl(var(--primary))]",
    tagline: "100.000 bản ghi camera giao thông ẩn danh",
    description: "Dữ liệu mật độ và tốc độ lưu thông tổng hợp từ hệ thống camera, hỗ trợ phân tích ùn tắc và quy hoạch tuyến.",
    schemaTags: ["traffic_flow", "camera_meta", "incidents"],
    access: "instant",
    validity: "30 ngày",
    quota: "10.000 req/ngày",
    method: "REST + WebSocket",
    price: "free",
  },
  {
    id: "MKT-SBX-005",
    name: "Sandbox Thuế - Tra cứu mã số thuế doanh nghiệp",
    provider: "Tổng cục Thuế",
    providerAbbr: "GDT",
    providerColor: "bg-destructive",
    tagline: "API tra cứu MST với dữ liệu mẫu 5.000 doanh nghiệp",
    description: "Endpoint mô phỏng tra cứu MST, trạng thái hoạt động, ngành nghề kinh doanh dùng cho tích hợp e-Invoice.",
    schemaTags: ["taxpayers", "tax_status", "business_lines"],
    access: "instant",
    validity: "15 ngày",
    quota: "500 req/ngày",
    method: "REST API",
    price: "soldout",
    reopenDate: "01/06/2026",
  },
  {
    id: "MKT-SBX-006",
    name: "Sandbox BHXH - Lịch sử đóng bảo hiểm xã hội",
    provider: "BHXH Việt Nam",
    providerAbbr: "BHXH",
    providerColor: "bg-[hsl(var(--info))]",
    tagline: "30.000 bản ghi đóng BHXH ẩn danh cho kiểm thử tích hợp",
    description: "Dữ liệu lịch sử đóng BHXH theo tháng, hỗ trợ phát triển ứng dụng tra cứu quá trình và tính lương hưu.",
    schemaTags: ["participants", "contributions", "benefits", "employers"],
    extraTags: 2,
    access: "approval",
    approvalTime: "3-5 ngày",
    validity: "60 ngày",
    quota: "3.000 req/ngày",
    method: "REST API",
    price: "paid",
  },
];

const filterPills = [
  "Khả năng truy cập",
  "Lĩnh vực",
  "Nhu cầu sử dụng",
  "Phạm vi địa lý",
  "Thời gian cập nhật",
  "Loại giá",
];

const priceBadge: Record<PriceKind, { label: string; cls: string }> = {
  free: { label: "Miễn phí", cls: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-[hsl(var(--success))]/30" },
  trial: { label: "Giới hạn thử", cls: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))] border-[hsl(var(--info))]/30" },
  paid: { label: "Có phí", cls: "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))] border-[hsl(var(--warning))]/30" },
  soldout: { label: "Hết slot", cls: "bg-muted text-muted-foreground border-border" },
};

const BuyerSandbox = () => {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState<"my" | "marketplace">("marketplace");
  const [layout, setLayout] = useState<"grid" | "list">("list");

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Sandbox</h1>
              <p className="text-muted-foreground mt-1">
                Thử nghiệm tích hợp API trên dữ liệu mẫu ẩn danh trong môi trường an toàn
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2" onClick={() => toast.success("Tạo sandbox mới")}>
                <FlaskConical className="w-4 h-4" />
                Sandbox mới
              </Button>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {statCards.map((card) => (
              <Card key={card.label} className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{card.label}</p>
                  <p className="text-2xl font-bold text-foreground mt-1">{card.value}</p>
                </div>
                <div className={`w-10 h-10 rounded-full bg-muted flex items-center justify-center ${card.color}`}>
                  <card.icon className="w-5 h-5" />
                </div>
              </Card>
            ))}
          </div>

          {/* View toggle */}
          <div className="flex items-center gap-1 mb-6 border-b">
            <button onClick={() => setActiveView("my")} className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeView === "my" ? "border-[hsl(var(--primary))] text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
              Sandbox của tôi
              <span className="ml-1.5 text-xs bg-muted px-1.5 py-0.5 rounded-full">{sandboxSessions.length}</span>
            </button>
            <button onClick={() => setActiveView("marketplace")} className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeView === "marketplace" ? "border-[hsl(var(--primary))] text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
              Danh sách sandbox
              <span className="ml-1.5 text-xs bg-muted px-1.5 py-0.5 rounded-full">{products.length}</span>
            </button>
          </div>

          {activeView === "my" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sandboxSessions.map((session) => (
                <Card key={session.id} className="p-5">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${session.status === "Hoạt động" ? "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]" : "bg-muted text-muted-foreground"}`}>
                      <FlaskConical className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-muted-foreground">{session.id}</span>
                        <Badge variant={session.status === "Hoạt động" ? "default" : "secondary"} className={session.status === "Hoạt động" ? "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-0 text-xs" : "text-xs"}>
                          {session.status}
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-foreground">{session.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{session.dataset}</p>
                      <p className="text-xs text-muted-foreground mt-1">{session.queries} queries · {session.expiry}</p>
                    </div>
                    <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground" onClick={() => navigate(`/buyer/sandbox/${session.id}`)}>
                      <Eye className="w-4 h-4" />
                      Mở
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {/* Page title */}
              <div>
                <h2 className="text-2xl font-bold text-foreground">Sản phẩm</h2>
                <p className="text-sm text-muted-foreground mt-0.5">127 sản phẩm đang mở thử nghiệm</p>
              </div>

              {/* Filters bar */}
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center flex-wrap gap-2">
                  {filterPills.map((p) => (
                    <button
                      key={p}
                      onClick={() => toast.info(`Lọc theo: ${p}`)}
                      className="inline-flex items-center gap-1 h-8 px-3 rounded-full border border-border bg-background hover:bg-muted text-xs font-medium text-foreground transition-colors"
                    >
                      {p}
                      <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                    </button>
                  ))}
                  <button
                    onClick={() => toast.info("Bộ lọc thêm")}
                    className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-border bg-background hover:bg-muted text-xs font-medium text-foreground transition-colors"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    Bộ lọc thêm
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toast.info("Sắp xếp")}
                    className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md hover:bg-muted text-xs font-medium text-foreground transition-colors"
                  >
                    <ArrowUpDown className="w-3.5 h-3.5 text-muted-foreground" />
                    Phổ biến nhất
                  </button>
                  <div className="flex items-center border border-border rounded-md overflow-hidden">
                    <button
                      onClick={() => setLayout("grid")}
                      className={`h-8 w-8 inline-flex items-center justify-center ${layout === "grid" ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted/50"}`}
                      aria-label="Lưới"
                    >
                      <LayoutGrid className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setLayout("list")}
                      className={`h-8 w-8 inline-flex items-center justify-center ${layout === "list" ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted/50"}`}
                      aria-label="Danh sách"
                    >
                      <ListIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Product list */}
              <div className="space-y-3">
                {products.map((p) => {
                  const sold = p.price === "soldout";
                  const badge = priceBadge[p.price];
                  return (
                    <Card
                      key={p.id}
                      className={`p-5 transition-all ${sold ? "opacity-60 pointer-events-none" : "hover:shadow-md hover:border-[hsl(var(--primary))]/40 cursor-pointer"}`}
                      onClick={() => !sold && navigate("/buyer/sandbox/registration")}
                    >
                      <div className="flex items-start gap-4">
                        {/* Provider icon */}
                        <div className={`shrink-0 w-14 h-14 rounded-lg ${p.providerColor} text-white flex items-center justify-center font-bold text-sm`}>
                          {p.providerAbbr}
                        </div>

                        {/* Main content */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-foreground text-base leading-snug">{p.name}</h3>
                          <p className="text-xs text-muted-foreground mt-0.5">{p.provider}</p>
                          <p className="text-sm text-foreground/80 mt-2">{p.tagline}</p>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{p.description}</p>

                          {/* Schema tags */}
                          <div className="flex flex-wrap items-center gap-1.5 mt-3">
                            {p.schemaTags.slice(0, 5).map((t) => (
                              <span
                                key={t}
                                className="inline-flex items-center gap-1 h-6 px-2 rounded-md bg-muted text-xs text-foreground/80 font-mono"
                              >
                                <Table2 className="w-3 h-3 text-muted-foreground" />
                                {t}
                              </span>
                            ))}
                            {p.extraTags ? (
                              <span className="text-xs text-muted-foreground">+{p.extraTags} thêm</span>
                            ) : null}
                          </div>

                          {/* Access status */}
                          <div className="mt-3">
                            {sold ? (
                              <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                                <BellRing className="w-4 h-4 text-[hsl(var(--warning))]" />
                                <span className="font-medium text-foreground">Đặt thông báo khi mở lại</span>
                                <span>· dự kiến mở lại {p.reopenDate}</span>
                              </div>
                            ) : p.access === "instant" ? (
                              <div className="inline-flex items-center gap-2 text-xs">
                                <Zap className="w-4 h-4 text-[hsl(var(--success))]" />
                                <span className="font-medium text-[hsl(var(--success))]">Truy cập ngay</span>
                                <span className="text-muted-foreground">· {p.validity} · {p.quota} · {p.method}</span>
                              </div>
                            ) : (
                              <div className="inline-flex items-center gap-2 text-xs">
                                <Clock className="w-4 h-4 text-[hsl(var(--warning))]" />
                                <span className="font-medium text-[hsl(var(--warning))]">Cần phê duyệt</span>
                                <span className="text-muted-foreground">· duyệt {p.approvalTime} · {p.validity} · {p.quota} · {p.method}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Price badge */}
                        <div className="shrink-0">
                          <Badge variant="outline" className={`${badge.cls} text-xs font-semibold`}>
                            {badge.label}
                          </Badge>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default BuyerSandbox;
