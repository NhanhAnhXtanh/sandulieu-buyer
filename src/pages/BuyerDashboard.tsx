import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  Monitor,
  Zap,
  Download,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Search,
  FileText,
  DollarSign,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Lock,
  FileCheck,
  AlertCircle,
  Database,
  Clock,
  ShieldAlert,
} from "lucide-react";

const statCards = [
  {
    label: "Dịch vụ đang sử dụng",
    value: "12",
    change: "+8.2%",
    positive: true,
    sub: "so với tháng trước",
    icon: Monitor,
    iconBg: "bg-info/10 text-info",
  },
  {
    label: "Lượt gọi API (30 ngày)",
    value: "248.512",
    change: "+23.5%",
    positive: true,
    sub: "tăng trưởng",
    icon: Zap,
    iconBg: "bg-success/10 text-success",
  },
  {
    label: "Dữ liệu tải về",
    value: "47,2 GB",
    change: "-4.1%",
    positive: false,
    sub: "so với tháng trước",
    icon: Download,
    iconBg: "bg-accent/10 text-accent",
  },
  {
    label: "Chi phí tháng này",
    value: "28.450.000 ₫",
    change: "+12.3%",
    positive: true,
    sub: "so với tháng trước",
    icon: DollarSign,
    iconBg: "bg-warning/10 text-warning",
  },
];

const topServices = [
  { name: "DS tra cứu doanh nghiệp", value: 82400, color: "bg-info" },
  { name: "Xác thực CCCD/VNeID", value: 64200, color: "bg-success" },
  { name: "Mã số thuế cá nhân", value: 48100, color: "bg-warning" },
  { name: "BHXH tra cứu", value: 32600, color: "bg-destructive" },
  { name: "Hộ tịch trực tuyến", value: 21200, color: "bg-accent" },
];

const subscriptions = [
  {
    id: "DV-TCKT-001",
    status: "Đang hoạt động",
    statusColor: "bg-success",
    title: "Tra cứu thông tin doanh nghiệp",
    provider: "Tổng cục Thống kê",
    expiry: "15/08/2026",
    usage: 78,
  },
  {
    id: "DV-DC-042",
    status: "Đang hoạt động",
    statusColor: "bg-success",
    title: "Xác thực định danh VNeID",
    provider: "Cục Cảnh sát QLHC",
    expiry: "30/12/2026",
    usage: 54,
  },
  {
    id: "DV-TC-118",
    status: "Đang hoạt động",
    statusColor: "bg-success",
    title: "Dữ liệu hộ khẩu điện tử",
    provider: "Bộ Công an",
    expiry: "10/06/2026",
    usage: 92,
  },
  {
    id: "DV-BHXH-007",
    status: "Chờ duyệt",
    statusColor: "bg-warning",
    title: "Tra cứu quá trình BHXH",
    provider: "Bảo hiểm Xã hội Việt Nam",
    expiry: "Chờ duyệt",
    usage: 0,
  },
];

const alerts = [
  {
    title: "Hết hạn sắp tới",
    desc: "Dịch vụ DV-TC-118 hết hạn trong 14 ngày. Gia hạn ngay để không gián đoạn khai thác.",
    color: "bg-destructive/10 border-destructive/30",
  },
  {
    title: "Quota API",
    desc: "Đã sử dụng 82% quota tháng trên DV-TCKT-001 (82.400 / 100.000 calls).",
    color: "bg-warning/10 border-warning/30",
  },
  {
    title: "Dữ liệu mới",
    desc: "3 dịch vụ dữ liệu y tế mới đã có trên catalog, phù hợp với lĩnh vực của bạn.",
    color: "bg-info/10 border-info/30",
  },
];

const complianceItems = [
  { label: "Đồng ý dữ liệu cá nhân", status: "Hợp lệ", icon: CheckCircle2, ok: true },
  { label: "Xác thực 2FA", status: "Bật", icon: Lock, ok: true },
  { label: "Giấy phép kinh doanh", status: "Xác minh", icon: FileCheck, ok: true },
  { label: "Cam kết bảo mật", status: "Cần ký lại", icon: AlertCircle, ok: false },
];

const quickActions = [
  { label: "Tìm dịch vụ mới", icon: Database, path: "/buyer/catalog" },
  { label: "Lịch sử giao dịch", icon: Clock, path: "/buyer/transactions" },
  { label: "Quản lý đồng ý", icon: ShieldAlert, path: "/buyer/consent" },
  { label: "Tạo API Token", icon: Zap, path: "/buyer/api-keys" },
];

const BuyerDashboard = () => {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-screen bg-muted/30">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Welcome */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                Xin chào, Nguyễn Văn An 👋
              </h1>
              <p className="text-muted-foreground">
                Tổng quan hoạt động khai thác dữ liệu của bạn trong 30 ngày qua.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => toast.success("Đang xuất báo cáo...")}>
                <FileText className="w-4 h-4 mr-1" /> Xuất báo cáo
              </Button>
              <Button size="sm" onClick={() => navigate("/buyer/catalog")}>
                <Search className="w-4 h-4 mr-1" /> Tìm dịch vụ mới
              </Button>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {statCards.map((stat) => (
              <Card key={stat.label}>
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.iconBg}`}>
                      <stat.icon className="w-5 h-5" />
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-xs font-medium flex items-center gap-1 ${stat.positive ? "text-success" : "text-destructive"}`}>
                      {stat.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {stat.change}
                    </span>
                    <span className="text-xs text-muted-foreground">{stat.sub}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* API Traffic & Top Services */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
            {/* API Traffic */}
            <Card className="xl:col-span-2">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Lưu lượng khai thác API</CardTitle>
                    <CardDescription>30 ngày gần nhất · Tất cả dịch vụ</CardDescription>
                  </div>
                  <Badge variant="outline" className="text-success border-success/30 bg-success/10">
                    <CheckCircle2 className="w-3 h-3 mr-1" /> 99,8% uptime
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-foreground">248.512</p>
                <p className="text-sm text-muted-foreground mb-4">calls · 30 ngày</p>
                {/* Line chart */}
                <div className="h-32 relative">
                  <svg viewBox="0 0 300 80" className="w-full h-full" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(var(--info))" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="hsl(var(--info))" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,60 L10,58 L20,55 L30,52 L40,50 L50,48 L60,45 L70,43 L80,42 L90,40 L100,38 L110,37 L120,35 L130,34 L140,33 L150,32 L160,30 L170,29 L180,28 L190,26 L200,25 L210,23 L220,22 L230,20 L240,18 L250,16 L260,14 L270,12 L280,10 L290,8 L300,5 L300,80 L0,80 Z"
                      fill="url(#lineGrad)"
                    />
                    <path
                      d="M0,60 L10,58 L20,55 L30,52 L40,50 L50,48 L60,45 L70,43 L80,42 L90,40 L100,38 L110,37 L120,35 L130,34 L140,33 L150,32 L160,30 L170,29 L180,28 L190,26 L200,25 L210,23 L220,22 L230,20 L240,18 L250,16 L260,14 L270,12 L280,10 L290,8 L300,5"
                      fill="none"
                      stroke="hsl(var(--info))"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <div className="grid grid-cols-4 gap-4 mt-4 pt-4 border-t border-border">
                  <div>
                    <p className="text-sm text-muted-foreground">Đỉnh / ngày</p>
                    <p className="text-xl font-bold text-foreground">15.600</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Trung bình / ngày</p>
                    <p className="text-xl font-bold text-foreground">8.284</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Lỗi 4xx/5xx</p>
                    <p className="text-xl font-bold text-destructive">0,12%</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Thời gian trả lời</p>
                    <p className="text-xl font-bold text-foreground">124ms</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Top Services */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Dịch vụ sử dụng nhiều nhất</CardTitle>
                <CardDescription>Theo số lượt gọi API</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {topServices.map((service) => (
                  <div key={service.name} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground">{service.name}</span>
                      <span className="font-semibold text-foreground">{service.value.toLocaleString("vi-VN")}</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full ${service.color} rounded-full`}
                        style={{ width: `${(service.value / 82400) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Subscriptions & Alerts */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
            {/* Subscriptions */}
            <Card className="xl:col-span-2">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Dịch vụ đã đăng ký gần đây</CardTitle>
                    <CardDescription>Quản lý và khai thác các dịch vụ đang hoạt động</CardDescription>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => navigate("/buyer/subscriptions")}>
                    Xem tất cả <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {subscriptions.map((sub) => (
                  <div key={sub.id} className="flex items-center gap-4 p-4 rounded-lg border border-border bg-muted/20">
                    <div className="w-10 h-10 rounded-lg bg-info/10 flex items-center justify-center shrink-0">
                      <Monitor className="w-5 h-5 text-info" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs text-muted-foreground font-mono">{sub.id}</span>
                        <Badge className={`${sub.statusColor} text-[10px]`}>
                          {sub.status}
                        </Badge>
                      </div>
                      <p className="font-semibold text-foreground text-sm">{sub.title}</p>
                      <p className="text-xs text-muted-foreground">{sub.provider}</p>
                    </div>
                    <div className="text-right shrink-0 w-36">
                      <p className="text-xs text-muted-foreground">Hiệu lực đến</p>
                      <p className="text-sm font-medium text-foreground">{sub.expiry}</p>
                      <div className="mt-1">
                        <Progress value={sub.usage} className="h-1.5" />
                        <p className="text-[10px] text-muted-foreground text-right mt-0.5">{sub.usage}%</p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Alerts */}
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-destructive" />
                    Cảnh báo & Thông báo
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {alerts.map((alert, i) => (
                    <div key={i} className={`p-3 rounded-lg border ${alert.color}`}>
                      <p className="text-sm font-semibold text-foreground">{alert.title}</p>
                      <p className="text-xs text-muted-foreground">{alert.desc}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Compliance */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-success" />
                    Trạng thái tuân thủ
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {complianceItems.map((item) => (
                    <div key={item.label} className="flex items-center justify-between text-sm py-1">
                      <div className="flex items-center gap-2">
                        <item.icon className={`w-4 h-4 ${item.ok ? "text-success" : "text-warning"}`} />
                        <span className="text-foreground">{item.label}</span>
                      </div>
                      <Badge variant={item.ok ? "outline" : "destructive"} className={item.ok ? "text-success border-success/30 bg-success/10 text-[10px]" : "text-[10px]"}>
                        {item.status}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Thao tác nhanh */}
          <div>
            <h2 className="text-lg font-bold text-foreground mb-1">Thao tác nhanh</h2>
            <p className="text-sm text-muted-foreground mb-4">Các chức năng thường dùng</p>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              {quickActions.map((action) => (
                <Card
                  key={action.label}
                  className="cursor-pointer hover:shadow-md transition-shadow group"
                  onClick={() => navigate(action.path)}
                >
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-info/10 flex items-center justify-center">
                        <action.icon className="w-5 h-5 text-info" />
                      </div>
                      <span className="font-medium text-foreground text-sm">{action.label}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerDashboard;
