import { useState } from "react";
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
  Calendar,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";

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

const dayLabels = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

// Generate line chart data for each day of the week (average across 30 days, 24 hours)
const hourlyDataByDay: Record<string, number[]> = {
  T2: [120, 80, 45, 30, 25, 40, 180, 520, 890, 1100, 1250, 1380, 1200, 1050, 950, 1020, 1180, 1300, 980, 720, 540, 380, 250, 160],
  T3: [140, 90, 50, 35, 28, 50, 200, 580, 950, 1180, 1350, 1480, 1280, 1120, 1000, 1080, 1250, 1200, 1020, 780, 580, 400, 280, 180],
  T4: [110, 70, 40, 28, 22, 35, 160, 480, 820, 1020, 1150, 1250, 1100, 980, 880, 960, 1100, 1080, 900, 680, 500, 350, 230, 140],
  T5: [150, 95, 55, 38, 30, 55, 220, 600, 980, 1220, 1400, 1520, 1350, 1180, 1050, 1150, 1380, 1650, 1280, 920, 680, 480, 300, 190],
  T6: [130, 85, 48, 32, 26, 45, 190, 550, 920, 1150, 1320, 1450, 1280, 1100, 1020, 1100, 1300, 1250, 1050, 800, 600, 420, 270, 170],
  T7: [60, 40, 25, 18, 15, 20, 50, 120, 280, 420, 480, 550, 480, 420, 350, 400, 480, 420, 320, 220, 150, 90, 60, 40],
  CN: [50, 35, 20, 15, 12, 18, 40, 100, 240, 360, 420, 480, 430, 380, 320, 350, 420, 380, 280, 200, 130, 80, 50, 35],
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

const lineColors = [
  "hsl(var(--info))",
  "hsl(var(--success))",
  "hsl(var(--warning))",
  "hsl(var(--destructive))",
  "hsl(210, 70%, 50%)",
  "hsl(280, 60%, 55%)",
  "hsl(340, 60%, 50%)",
];

const BuyerAnalytics = () => {
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({});
  const [calendarOpen, setCalendarOpen] = useState(false);

  const formatDateRange = () => {
    if (dateRange.from && dateRange.to) {
      const f = dateRange.from.toLocaleDateString("vi-VN");
      const t = dateRange.to.toLocaleDateString("vi-VN");
      return `${f} - ${t}`;
    }
    return "Chọn khoảng thời gian";
  };

  // Build SVG path for a day's data
  const buildLinePath = (data: number[]) => {
    const maxVal = 1700;
    const h = 120;
    const w = 600;
    const stepX = w / 23;
    return data
      .map((v, i) => {
        const x = i * stepX;
        const y = h - (v / maxVal) * (h - 10);
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
  };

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
            <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm">
                  <Calendar className="w-4 h-4 mr-1" /> {formatDateRange()}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <CalendarComponent
                  mode="range"
                  selected={dateRange.from && dateRange.to ? { from: dateRange.from, to: dateRange.to } : undefined}
                  onSelect={(range) => {
                    if (range) {
                      setDateRange({ from: range.from, to: range.to });
                      if (range.from && range.to) setCalendarOpen(false);
                    }
                  }}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>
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

          {/* Line Chart + Endpoint Distribution */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
            <Card className="xl:col-span-2">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Lưu lượng API theo giờ</CardTitle>
                    <CardDescription>Biểu đồ đường T2-CN · 30 ngày gần nhất · Peak: 15.600 calls/ngày</CardDescription>
                  </div>
                  <Badge variant="outline" className="text-info border-info/30 bg-info/10">Realtime</Badge>
                </div>
              </CardHeader>
              <CardContent>
                {/* Multi-line chart */}
                <div className="relative h-48">
                  <svg viewBox="0 0 600 120" className="w-full h-full" preserveAspectRatio="none">
                    {dayLabels.map((day, i) => (
                      <path
                        key={day}
                        d={buildLinePath(hourlyDataByDay[day])}
                        fill="none"
                        stroke={lineColors[i]}
                        strokeWidth="1.5"
                        strokeOpacity={i < 5 ? 0.9 : 0.5}
                      />
                    ))}
                  </svg>
                </div>
                {/* Legend */}
                <div className="flex items-center gap-4 mt-3 flex-wrap">
                  {dayLabels.map((day, i) => (
                    <div key={day} className="flex items-center gap-1.5">
                      <div className="w-3 h-0.5 rounded" style={{ backgroundColor: lineColors[i] }} />
                      <span className="text-[11px] text-muted-foreground">{day}</span>
                    </div>
                  ))}
                </div>
                {/* Hour labels */}
                <div className="flex justify-between mt-2">
                  {[0, 4, 8, 12, 16, 20, 23].map((h) => (
                    <span key={h} className="text-[10px] text-muted-foreground">{String(h).padStart(2, "0")}:00</span>
                  ))}
                </div>
              </CardContent>
            </Card>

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
