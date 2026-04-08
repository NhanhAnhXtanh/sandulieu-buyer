import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DollarSign,
  Package,
  Users,
  Star,
  TrendingUp,
  Eye,
  ArrowRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  Truck,
} from "lucide-react";

const statCards = [
  {
    label: "Doanh thu tháng này",
    value: "1.284.500.000 ₫",
    change: "+32.8%",
    sub: "so với tháng trước",
    icon: DollarSign,
    iconBg: "bg-info/10 text-info",
  },
  {
    label: "Sản phẩm đang bán",
    value: "18",
    change: "+12.5%",
    sub: "2 mới tuần này",
    icon: Package,
    iconBg: "bg-success/10 text-success",
  },
  {
    label: "Khách hàng hoạt động",
    value: "142",
    change: "+18.4%",
    sub: "tăng trưởng tốt",
    icon: Users,
    iconBg: "bg-accent/10 text-accent",
  },
  {
    label: "Đánh giá trung bình",
    value: "4,82 ★",
    change: "+2.1%",
    sub: "238 đánh giá",
    icon: Star,
    iconBg: "bg-warning/10 text-warning",
  },
];

const topProducts = [
  { name: "Báo cáo tín dụng DN", value: 420, color: "bg-success" },
  { name: "Chỉ số thị trường CK", value: 310, color: "bg-info" },
  { name: "Dữ liệu tỷ giá realtime", value: 245, color: "bg-warning" },
  { name: "DS DN niêm yết", value: 180, color: "bg-accent" },
  { name: "Dự báo kinh tế vĩ mô", value: 129, color: "bg-destructive" },
];

const auctions = [
  {
    id: "AUC-2026-0412",
    title: "Bộ dữ liệu lịch sử giao dịch CK 2020-2025",
    bids: 24,
    startPrice: "500.000.000 ₫",
    currentPrice: "1.240.000.000 ₫",
    timeLeft: "2 ngày 14 giờ",
  },
  {
    id: "AUC-2026-0418",
    title: "Báo cáo tín dụng SME toàn quốc Q1/2026",
    bids: 18,
    startPrice: "300.000.000 ₫",
    currentPrice: "680.000.000 ₫",
    timeLeft: "5 ngày 2 giờ",
  },
];

const tasks = [
  { title: "3 sản phẩm chờ thẩm định", desc: "Hội đồng thẩm định sẽ đánh giá trong 3-5 ngày", color: "bg-warning/10 border-warning/30" },
  { title: "5 đơn hàng chờ bàn giao", desc: "Xác nhận bàn giao để nhận thanh toán", color: "bg-info/10 border-info/30" },
  { title: "12 yêu cầu mua mới", desc: "Doanh nghiệp đang tìm dữ liệu phù hợp", color: "bg-success/10 border-success/30" },
];

const recentOrders = [
  { id: "ORD-2026-12847", status: "Hoàn tất", statusColor: "bg-success", product: "Báo cáo tín dụng DN Q1/2026", customer: "Ngân hàng TMCP Việt Nam", amount: "48.000.000 ₫" },
  { id: "ORD-2026-12846", status: "Đang bàn giao", statusColor: "bg-info", product: "Dữ liệu tỷ giá realtime · 1 năm", customer: "CTCP Chứng khoán HCM", amount: "120.000.000 ₫" },
  { id: "ORD-2026-12845", status: "Hoàn tất", statusColor: "bg-success", product: "Dự báo kinh tế vĩ mô 2026-2027", customer: "Vietnam Airlines", amount: "25.000.000 ₫" },
  { id: "ORD-2026-12844", status: "Đang xử lý", statusColor: "bg-warning", product: "DS DN niêm yết HOSE/HNX", customer: "VNG Corporation", amount: "15.000.000 ₫" },
];

const BuyerDashboard = () => {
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
                Chào mừng trở lại, Trần Thị Mai 🌟
              </h1>
              <p className="text-muted-foreground">
                Tổng quan hoạt động kinh doanh dữ liệu của CTCP Dữ liệu Tài chính Việt
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Eye className="w-4 h-4 mr-1" /> Xem cửa hàng
              </Button>
              <Button size="sm">
                Đăng sản phẩm mới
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
                    <span className="text-xs font-medium text-success flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> {stat.change}
                    </span>
                    <span className="text-xs text-muted-foreground">{stat.sub}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Revenue & Top Products */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
            {/* Revenue Chart */}
            <Card className="xl:col-span-2">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Doanh thu 12 tháng gần nhất</CardTitle>
                    <CardDescription>Doanh thu thuần sau phí nền tảng (5%) và thuế</CardDescription>
                  </div>
                  <Badge variant="outline" className="text-success border-success/30 bg-success/10">
                    <TrendingUp className="w-3 h-3 mr-1" /> +32,8% MoM
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-foreground">9.842.000.000 ₫</p>
                <p className="text-sm text-muted-foreground mb-4">· 12 tháng</p>
                {/* Simplified chart area */}
                <div className="h-32 bg-muted/50 rounded-lg flex items-end justify-between px-4 pb-2 gap-1">
                  {[30, 45, 35, 50, 55, 40, 60, 65, 55, 70, 75, 85].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-success/60 rounded-t-sm transition-all hover:bg-success"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-border">
                  <div>
                    <p className="text-sm text-muted-foreground">Tổng giao dịch</p>
                    <p className="text-xl font-bold text-foreground">2.847</p>
                    <p className="text-xs text-success">+28% YoY</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Giá trị TB / giao dịch</p>
                    <p className="text-xl font-bold text-foreground">3.458.000 ₫</p>
                    <p className="text-xs text-success">+5,2% YoY</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Khách hàng quay lại</p>
                    <p className="text-xl font-bold text-foreground">68%</p>
                    <p className="text-xs text-success">Tốt</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Top Products */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Sản phẩm bán chạy</CardTitle>
                <CardDescription>Theo doanh thu (triệu VNĐ)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {topProducts.map((product) => (
                  <div key={product.name} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground">{product.name}</span>
                      <span className="font-semibold text-foreground">{product.value}</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full ${product.color} rounded-full`}
                        style={{ width: `${(product.value / 420) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Auctions & Tasks */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
            {/* Auctions */}
            <Card className="xl:col-span-2">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg flex items-center gap-2">
                      🏷️ Phiên đấu giá đang diễn ra
                    </CardTitle>
                    <CardDescription>2 sản phẩm của bạn đang được đấu giá</CardDescription>
                  </div>
                  <Button variant="ghost" size="sm">
                    Xem tất cả <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {auctions.map((auction) => (
                  <div key={auction.id} className="flex items-start gap-4 p-4 rounded-lg border border-border bg-muted/20">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                      <Package className="w-6 h-6 text-accent" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-muted-foreground font-mono">{auction.id}</span>
                        <Badge className="bg-destructive text-destructive-foreground text-[10px]">
                          🔴 LIVE · {auction.bids} lượt đặt
                        </Badge>
                      </div>
                      <p className="font-semibold text-foreground text-sm">{auction.title}</p>
                      <div className="grid grid-cols-3 gap-4 mt-2">
                        <div>
                          <p className="text-xs text-muted-foreground">Giá khởi điểm</p>
                          <p className="text-sm font-medium text-foreground">{auction.startPrice}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Giá hiện tại</p>
                          <p className="text-sm font-bold text-success">{auction.currentPrice}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Kết thúc sau</p>
                          <p className="text-sm font-medium text-foreground">{auction.timeLeft}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Tasks & Seller Rank */}
            <div className="space-y-4">
              {/* Tasks */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    ⏰ Việc cần làm
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {tasks.map((task, i) => (
                    <div key={i} className={`p-3 rounded-lg border ${task.color}`}>
                      <p className="text-sm font-semibold text-foreground">{task.title}</p>
                      <p className="text-xs text-muted-foreground">{task.desc}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Seller Rank */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    🏅 Hạng seller
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-3">
                    <p className="text-xl font-bold text-accent">Platinum Seller</p>
                    <p className="text-xs text-muted-foreground">Top 5% nhà cung cấp dữ liệu</p>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Đánh giá</span>
                      <span className="font-semibold text-foreground">4,82/5</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tỷ lệ hoàn thành</span>
                      <span className="font-semibold text-foreground">98,4%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Thời gian phản hồi</span>
                      <span className="font-semibold text-foreground">&lt; 2 giờ</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Recent Orders */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Đơn hàng gần đây</CardTitle>
                  <CardDescription>Giao dịch mua bán sản phẩm dữ liệu trong 7 ngày qua</CardDescription>
                </div>
                <Button variant="ghost" size="sm">
                  Xem tất cả <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center gap-4 p-3 rounded-lg border border-border hover:bg-muted/30 transition-colors">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs font-mono text-muted-foreground">{order.id}</span>
                        <Badge className={`${order.statusColor} text-[10px]`}>
                          {order.status}
                        </Badge>
                      </div>
                      <p className="text-sm font-medium text-foreground">{order.product}</p>
                      <p className="text-xs text-muted-foreground">{order.customer}</p>
                    </div>
                    <p className="text-sm font-bold text-foreground whitespace-nowrap">{order.amount}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default BuyerDashboard;
