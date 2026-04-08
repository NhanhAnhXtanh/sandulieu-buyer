import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  CheckCircle2,
  Clock,
  Zap,
  DollarSign,
  Eye,
  Settings,
  ExternalLink,
  Filter,
  Plus,
  Database,
} from "lucide-react";

const statCards = [
  { label: "Đang hoạt động", value: "10", icon: CheckCircle2, color: "text-[hsl(var(--success))]" },
  { label: "Sắp hết hạn (30 ngày)", value: "2", icon: Clock, color: "text-[hsl(var(--warning))]" },
  { label: "Tổng hạn mức/tháng", value: "260K lượt gọi", icon: Zap, color: "text-[hsl(var(--info))]" },
  { label: "Chi phí/tháng", value: "28.450.000 đ", icon: DollarSign, color: "text-[hsl(var(--foreground))]" },
];

interface Subscription {
  id: string;
  name: string;
  provider: string;
  badges: { label: string; variant: "default" | "secondary" | "outline" | "destructive" }[];
  quota: { used: number; total: number; label: string } | null;
  unlimited?: boolean;
  calls30d: string;
  callsTrend: string;
  price: string;
  pricePeriod: string;
  expiry: string;
  expiryWarning?: boolean;
  expiryBadge?: string;
  progressColor: string;
}

const subscriptions: Subscription[] = [
  {
    id: "DV-DC-001",
    name: "Xác thực định danh VNeID",
    provider: "Cục Cảnh sát QLHC",
    badges: [
      { label: "Doanh nghiệp", variant: "default" },
      { label: "Hoạt động", variant: "secondary" },
      { label: "Tự động gia hạn", variant: "outline" },
    ],
    quota: { used: 82400, total: 100000, label: "100.000" },
    calls30d: "248.512",
    callsTrend: "↑ 12% so với tháng trước",
    price: "18.000.000 đ",
    pricePeriod: "12 tháng",
    expiry: "15/08/2026",
    progressColor: "bg-[hsl(var(--warning))]",
  },
  {
    id: "DV-DN-042",
    name: "Tra cứu thông tin doanh nghiệp",
    provider: "Cục QLĐKKD",
    badges: [
      { label: "Tiêu chuẩn", variant: "secondary" },
      { label: "Hoạt động", variant: "secondary" },
      { label: "Tự động gia hạn", variant: "outline" },
    ],
    quota: { used: 23100, total: 50000, label: "50.000" },
    calls30d: "82.400",
    callsTrend: "↑ 12% so với tháng trước",
    price: "9.500.000 đ",
    pricePeriod: "12 tháng",
    expiry: "30/12/2026",
    progressColor: "bg-[hsl(var(--info))]",
  },
  {
    id: "DV-TC-118",
    name: "Mã số thuế cá nhân & tình trạng",
    provider: "Tổng cục Thuế",
    badges: [
      { label: "Doanh nghiệp", variant: "default" },
      { label: "Sắp hết hạn", variant: "destructive" },
    ],
    quota: { used: 74200, total: 80000, label: "80.000" },
    calls30d: "64.200",
    callsTrend: "↑ 12% so với tháng trước",
    price: "12.000.000 đ",
    pricePeriod: "12 tháng",
    expiry: "10/06/2026",
    expiryWarning: true,
    expiryBadge: "Gia hạn",
    progressColor: "bg-[hsl(var(--warning))]",
  },
  {
    id: "DV-BHXH-007",
    name: "Quá trình tham gia BHXH",
    provider: "BHXH Việt Nam",
    badges: [
      { label: "Tiêu chuẩn", variant: "secondary" },
      { label: "Hoạt động", variant: "secondary" },
      { label: "Tự động gia hạn", variant: "outline" },
    ],
    quota: { used: 11800, total: 30000, label: "30.000" },
    calls30d: "32.600",
    callsTrend: "↑ 12% so với tháng trước",
    price: "6.500.000 đ",
    pricePeriod: "12 tháng",
    expiry: "22/11/2026",
    progressColor: "bg-[hsl(var(--info))]",
  },
  {
    id: "DV-GD-089",
    name: "Danh mục trường học toàn quốc",
    provider: "Bộ GD&ĐT",
    badges: [
      { label: "Open Data", variant: "secondary" },
      { label: "Hoạt động", variant: "secondary" },
    ],
    quota: null,
    unlimited: true,
    calls30d: "0",
    callsTrend: "↑ 12% so với tháng trước",
    price: "Miễn phí",
    pricePeriod: "Không hạn",
    expiry: "—",
    progressColor: "",
  },
  {
    id: "DV-GT-051",
    name: "Giao thông thông minh realtime",
    provider: "Cục Đường bộ",
    badges: [
      { label: "Streaming", variant: "secondary" },
      { label: "Hoạt động", variant: "secondary" },
      { label: "Tự động gia hạn", variant: "outline" },
    ],
    quota: null,
    unlimited: true,
    calls30d: "0",
    callsTrend: "↑ 12% so với tháng trước",
    price: "5.000.000 đ",
    pricePeriod: "Hàng tháng",
    expiry: "Tự động",
    progressColor: "",
  },
];

const BuyerSubscriptions = () => {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-screen bg-muted/30">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Dịch vụ đã đăng ký</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Quản lý 12 dịch vụ dữ liệu đang sử dụng - Cấu hình hạn mức, gia hạn và nhật ký kiểm toán
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => toast.info("Mở bộ lọc dịch vụ")}>
                <Filter className="h-4 w-4 mr-1" />
                Bộ lọc
              </Button>
              <Button size="sm" className="bg-primary text-primary-foreground" onClick={() => navigate("/buyer/subscriptions/new")}>
                <Plus className="h-4 w-4 mr-1" />
                Đăng ký thêm
              </Button>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {statCards.map((stat) => (
              <Card key={stat.label} className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                </div>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </Card>
            ))}
          </div>

          {/* Subscription Cards */}
          <div className="space-y-4">
            {subscriptions.map((sub) => (
              <Card key={sub.id} className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Database className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-muted-foreground font-mono">{sub.id}</span>
                        {sub.badges.map((badge, i) => (
                          <Badge
                            key={i}
                            variant={badge.variant}
                            className={`text-xs ${
                              badge.label === "Hoạt động"
                                ? "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-[hsl(var(--success))]/30"
                                : badge.label === "Doanh nghiệp"
                                ? "bg-primary/10 text-primary border-primary/30"
                                : badge.label === "Sắp hết hạn"
                                ? "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))] border-[hsl(var(--warning))]/30"
                                : badge.label === "Tự động gia hạn"
                                ? "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))] border-[hsl(var(--info))]/30"
                                : ""
                            }`}
                          >
                            {badge.label}
                          </Badge>
                        ))}
                      </div>
                      <h3 className="font-semibold text-foreground">{sub.name}</h3>
                      <p className="text-xs text-muted-foreground">{sub.provider}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => navigate(`/buyer/subscriptions/${sub.id}`)}>
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => navigate(`/buyer/subscriptions/${sub.id}/settings`)}>
                      <Settings className="h-4 w-4 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toast.info("Mở API docs cho " + sub.name)}>
                      <ExternalLink className="h-4 w-4 text-muted-foreground" />
                    </Button>
                  </div>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {/* Hạn mức tháng */}
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Hạn mức tháng</p>
                    {sub.unlimited ? (
                      <p className="text-sm font-bold text-[hsl(var(--success))]">Không giới hạn</p>
                    ) : (
                      <>
                        <p className="text-sm font-bold text-foreground">
                          {sub.quota!.used.toLocaleString("vi-VN")}{" "}
                          <span className="text-muted-foreground font-normal">/ {sub.quota!.label}</span>
                        </p>
                        <Progress
                          value={(sub.quota!.used / sub.quota!.total) * 100}
                          className="h-1.5 mt-2"
                        />
                      </>
                    )}
                  </div>

                  {/* Lượt gọi 30 ngày */}
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Lượt gọi 30 ngày</p>
                    <p className="text-sm font-bold text-foreground">{sub.calls30d}</p>
                    <p className="text-xs text-[hsl(var(--success))] mt-1">{sub.callsTrend}</p>
                  </div>

                  {/* Giá gói */}
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Giá gói - Chu kỳ</p>
                    <p className="text-sm font-bold text-foreground">{sub.price}</p>
                    <p className="text-xs text-muted-foreground mt-1">{sub.pricePeriod}</p>
                  </div>

                  {/* Hết hạn */}
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Hết hạn</p>
                    <p className={`text-sm font-bold ${sub.expiryWarning ? "text-[hsl(var(--destructive))]" : "text-foreground"}`}>
                      {sub.expiry}
                    </p>
                    {sub.expiryBadge && (
                      <Button size="sm" variant="destructive" className="mt-1 h-6 text-xs px-2">
                        {sub.expiryBadge}
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerSubscriptions;
