import { toast } from "sonner";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Zap,
  Clock,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  Download,
  Calendar,
} from "lucide-react";

const statCards = [
  {
    label: "Tổng lượt gọi API",
    value: "248.512",
    change: "+23.5%",
    sub: "tăng trưởng",
    positive: true,
    icon: Zap,
    iconColor: "text-primary-foreground",
    iconBg: "bg-info",
  },
  {
    label: "Thời gian phản hồi TB",
    value: "124ms",
    change: "-8.2%",
    sub: "so với tháng trước",
    positive: false,
    icon: Clock,
    iconColor: "text-primary-foreground",
    iconBg: "bg-success",
  },
  {
    label: "Tỷ lệ lỗi",
    value: "0,12%",
    change: "-45.1%",
    sub: "so với tháng trước",
    positive: false,
    icon: AlertTriangle,
    iconColor: "text-primary-foreground",
    iconBg: "bg-warning",
  },
  {
    label: "Uptime",
    value: "99,98%",
    change: "+0.1%",
    sub: "ổn định",
    positive: true,
    icon: Zap,
    iconColor: "text-primary-foreground",
    iconBg: "bg-success",
  },
];

// Heatmap data: 7 rows (days) x 24 cols (hours), values 0-10
const heatmapData = [
  [1,2,1,0,0,0,1,3,5,6,7,8,7,6,5,6,7,8,5,4,3,2,1,1],
  [2,1,0,0,0,1,2,4,6,7,8,9,8,7,6,7,8,7,6,5,3,2,1,1],
  [1,1,0,0,0,0,1,3,5,6,7,7,6,5,5,6,7,6,5,4,3,2,1,0],
  [2,1,1,0,0,0,2,4,6,7,8,8,7,6,6,7,9,10,8,6,4,3,2,1],
  [1,2,1,0,0,0,1,3,5,7,8,9,8,7,7,8,9,8,7,5,4,3,2,1],
  [0,0,0,0,0,0,0,1,2,3,3,4,3,3,2,3,4,3,2,1,1,0,0,0],
  [0,0,0,0,0,0,0,1,2,2,3,3,3,2,2,2,3,2,2,1,0,0,0,0],
];
const dayLabels = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

const getHeatColor = (v: number) => {
  if (v === 0) return "bg-muted/40";
  if (v <= 2) return "bg-info/20";
  if (v <= 4) return "bg-info/35";
  if (v <= 6) return "bg-info/50";
  if (v <= 8) return "bg-info/70";
  return "bg-info";
};

const endpoints = [
  { name: "/v1/company/verify", calls: 84200, color: "bg-success" },
  { name: "/v1/company/search", calls: 64500, color: "bg-info" },
  { name: "/v1/tax/lookup", calls: 48100, color: "bg-destructive" },
  { name: "/v1/benefit/history", calls: 32600, color: "bg-warning" },
  { name: "/v1/resident/info", calls: 21200, color: "bg-accent" },
];

const latencyServices = [
  { name: "VNeID Verify", p95: "89ms", sla: "200ms", pct: 44 },
  { name: "Company Search", p95: "142ms", sla: "250ms", pct: 57 },
  { name: "Tax Lookup", p95: "168ms", sla: "300ms", pct: 56 },
  { name: "Benefit History", p95: "223ms", sla: "300ms", pct: 74 },
  { name: "Resident Info", p95: "210ms", sla: "300ms", pct: 70 },
];
const latencyColors = ["bg-success", "bg-info", "bg-destructive", "bg-warning", "bg-success"];

const httpErrors = [
  { code: "200", label: "OK", count: 248214, pct: "99.88%", color: "bg-success", barPct: 100 },
  { code: "401", label: "Unauthorized", count: 142, pct: "0.06%", color: "bg-warning", barPct: 12 },
  { code: "429", label: "Rate Limit", count: 98, pct: "0.04%", color: "bg-info", barPct: 8 },
  { code: "404", label: "Not Found", count: 42, pct: "0.02%", color: "bg-destructive", barPct: 4 },
  { code: "500", label: "Server Error", count: 16, pct: "0.01%", color: "bg-destructive", barPct: 2 },
];

const BuyerAnalytics = () => {
  return (
    <div className="flex min-h-screen bg-muted/30">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Phân tích khai thác dữ liệu</h1>
              <p className="text-muted-foreground text-sm">Insights sâu về lưu lượng API, hiệu suất và chi phí theo dịch vụ</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => toast.info("Chọn khoảng thời gian")}>
                <Calendar className="w-4 h-4 mr-1" /> 30 ngày qua
              </Button>
              <Button variant="outline" size="sm" onClick={() => toast.success("Đang xuất CSV...")}>
                <Download className="w-4 h-4 mr-1" /> Xuất CSV
              </Button>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {statCards.map((stat) => (
              <Card key={stat.label} className="border">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <div className={`w-9 h-9 rounded-full ${stat.iconBg} flex items-center justify-center`}>
                      <stat.icon className={`w-4 h-4 ${stat.iconColor}`} />
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  <div className="flex items-center gap-2 mt-2">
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

          {/* Heatmap + Endpoint Distribution */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
            {/* Heatmap */}
            <Card className="xl:col-span-2">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Lưu lượng API theo giờ</CardTitle>
                    <CardDescription>Biểu đồ 30 ngày gần nhất · Peak: 15.600 calls/ngày</CardDescription>
                  </div>
                  <Badge variant="outline" className="text-info border-info/30 bg-info/10">Realtime</Badge>
                </div>
              </CardHeader>
              <CardContent>
                {/* Line chart overlay */}
                <div className="mb-4 relative h-16">
                  <svg viewBox="0 0 300 50" className="w-full h-full" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(var(--info))" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="hsl(var(--info))" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,40 L12,38 L24,36 L36,34 L48,33 L60,31 L72,30 L84,28 L96,27 L108,26 L120,25 L132,24 L144,23 L156,22 L168,21 L180,19 L192,18 L204,16 L216,15 L228,13 L240,11 L252,10 L264,8 L276,6 L288,4 L300,2 L300,50 L0,50 Z"
                      fill="url(#areaGrad)"
                    />
                    <path
                      d="M0,40 L12,38 L24,36 L36,34 L48,33 L60,31 L72,30 L84,28 L96,27 L108,26 L120,25 L132,24 L144,23 L156,22 L168,21 L180,19 L192,18 L204,16 L216,15 L228,13 L240,11 L252,10 L264,8 L276,6 L288,4 L300,2"
                      fill="none"
                      stroke="hsl(var(--info))"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>

                {/* Heatmap grid */}
                <div className="space-y-1">
                  {heatmapData.map((row, ri) => (
                    <div key={ri} className="flex items-center gap-1">
                      <span className="text-[10px] text-muted-foreground w-6 shrink-0">{dayLabels[ri]}</span>
                      {row.map((v, ci) => (
                        <div
                          key={ci}
                          className={`flex-1 h-6 rounded-sm ${getHeatColor(v)} transition-colors`}
                          title={`${dayLabels[ri]} ${ci}:00 - ${v * 1000} calls`}
                        />
                      ))}
                    </div>
                  ))}
                  {/* Hour labels */}
                  <div className="flex items-center gap-1 mt-1">
                    <span className="w-6 shrink-0" />
                    {Array.from({ length: 24 }, (_, i) => (
                      <span key={i} className="flex-1 text-[9px] text-muted-foreground text-center">
                        {i % 4 === 0 ? `${String(i).padStart(2, "0")}:00` : ""}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Endpoint Distribution */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Phân bố theo endpoint</CardTitle>
                <CardDescription>Top 5 API được gọi nhiều nhất</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {endpoints.map((ep) => (
                  <div key={ep.name} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground font-mono text-xs">{ep.name}</span>
                      <span className="font-semibold text-foreground">{ep.calls.toLocaleString("vi-VN")}</span>
                    </div>
                    <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full ${ep.color} rounded-full`}
                        style={{ width: `${(ep.calls / 84200) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Latency + HTTP Errors */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {/* Latency by service */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Độ trễ theo dịch vụ (p95)</CardTitle>
                <CardDescription>Percentile 95th · Đảm bảo SLA</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {latencyServices.map((svc, i) => (
                  <div key={svc.name} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground font-medium">{svc.name}</span>
                      <span className="text-muted-foreground text-xs">
                        <span className="font-semibold text-foreground">{svc.p95}</span> / SLA: {svc.sla}
                      </span>
                    </div>
                    <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full ${latencyColors[i]} rounded-full`}
                        style={{ width: `${svc.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* HTTP Error Distribution */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Phân bổ lỗi HTTP</CardTitle>
                <CardDescription>Mã lỗi trong 30 ngày qua</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {httpErrors.map((err) => (
                  <div key={err.code} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground font-medium">
                        <span className="font-mono font-semibold">{err.code}</span>{" "}
                        <span className="text-muted-foreground">{err.label}</span>
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-foreground">{err.count.toLocaleString("vi-VN")}</span>
                        <span className="text-muted-foreground text-xs w-14 text-right">{err.pct}</span>
                      </div>
                    </div>
                    <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full ${err.color} rounded-full`}
                        style={{ width: `${err.barPct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerAnalytics;
