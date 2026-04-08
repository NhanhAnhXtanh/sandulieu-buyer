import { useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Heart,
  FileText,
  CheckCircle,
  Eye,
  ShieldCheck,
  Users,
  TrendingUp,
  Clock,
  Gavel,
} from "lucide-react";
import { Input } from "@/components/ui/input";

const priceCards = [
  { label: "GIÁ KHỞI ĐIỂM", value: "500.000.000 đ" },
  { label: "GIÁ CAO NHẤT HIỆN TẠI", value: "1.240.000.000 đ", sub: "Bởi: Bidder #3 (ẩn danh)" },
  { label: "GIÁ BẠN ĐẶT GẦN NHẤT", value: "1.150.000.000 đ", sub: "Thấp hơn 90M" },
  { label: "BƯỚC GIÁ TỐI THIỂU", value: "50.000.000 đ" },
];

const bidHistory = [
  { rank: 10, bidder: "Bidder #3 (ẩn danh)", time: "14:32:08", amount: "1.240.000.000 đ", isHighest: true },
  { rank: 9, bidder: "Bạn", time: "14:28:42", amount: "1.150.000.000 đ", isYou: true },
  { rank: 8, bidder: "Bidder #1 (ẩn danh)", time: "14:22:15", amount: "1.100.000.000 đ" },
  { rank: 7, bidder: "Bạn", time: "14:18:30", amount: "1.050.000.000 đ", isYou: true },
  { rank: 6, bidder: "Bidder #5 (ẩn danh)", time: "14:12:08", amount: "1.000.000.000 đ" },
  { rank: 5, bidder: "Bidder #2 (ẩn danh)", time: "14:05:44", amount: "950.000.000 đ" },
  { rank: 4, bidder: "Bidder #4 (ẩn danh)", time: "13:58:22", amount: "900.000.000 đ" },
  { rank: 3, bidder: "Bạn", time: "13:52:10", amount: "850.000.000 đ", isYou: true },
  { rank: 2, bidder: "Bidder #1 (ẩn danh)", time: "13:48:05", amount: "800.000.000 đ" },
  { rank: 1, bidder: "Bidder #6 (ẩn danh)", time: "13:42:18", amount: "750.000.000 đ" },
];

const quickBids = [
  "+50M (min) → 1.290.000.000 đ",
  "+100M → 1.340.000.000 đ",
  "+200M → 1.440.000.000 đ",
  "+500M → 1.740.000.000 đ",
];

const transparencyItems = [
  "Tất cả bid ghi NDAChain",
  "Không shill bidding",
  "Anti-sniping auto-extend",
  "Ký số bằng VNeID",
  "Audit trail đầy đủ",
];

const BuyerAuctionDetail = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Back */}
          <Button variant="ghost" className="gap-2 mb-4 text-muted-foreground" onClick={() => navigate("/buyer/auctions")}>
            <ArrowLeft className="w-4 h-4" />
            Quay lại danh sách đấu giá
          </Button>

          {/* Hero Banner */}
          <Card className="bg-sidebar text-sidebar-foreground p-6 mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs opacity-70">AUC-2026-0412</span>
              <Badge className="bg-destructive text-destructive-foreground border-0 text-xs gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                LIVE
              </Badge>
              <Badge className="bg-[hsl(var(--warning))]/20 text-[hsl(var(--warning))] border-0 text-xs">
                Bạn xếp #2
              </Badge>
            </div>
            <h1 className="text-xl font-bold mb-1">Bộ dữ liệu lịch sử giao dịch CK 2020-2025</h1>
            <p className="text-sm opacity-80 mb-4">
              Người bán: CTCP Dữ liệu Tài chính Việt · 8 người đấu giá · 24 lượt đặt · Còn 2d 14h 32m
            </p>

            <div className="grid grid-cols-4 gap-4">
              {priceCards.map((card) => (
                <div key={card.label} className="bg-white/10 rounded-lg p-4">
                  <p className="text-xs opacity-70 uppercase">{card.label}</p>
                  <p className="text-xl font-bold mt-1">{card.value}</p>
                  {card.sub && <p className="text-xs opacity-70 mt-1">{card.sub}</p>}
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <Button variant="outline" className="gap-2 bg-transparent border-white/30 text-white hover:bg-white/10">
                <Heart className="w-4 h-4" />
                Theo dõi
              </Button>
              <Button variant="outline" className="gap-2 bg-transparent border-white/30 text-white hover:bg-white/10">
                <FileText className="w-4 h-4" />
                Điều khoản phiên
              </Button>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Bid Form */}
              <Card className="p-6">
                <h2 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-2">
                  <Gavel className="w-5 h-5" />
                  Đặt giá thầu
                </h2>
                <p className="text-sm text-muted-foreground mb-4">
                  Giá tối thiểu tiếp theo: <strong>1.290.000.000 đ</strong> (= giá hiện tại + bước giá)
                </p>
                <label className="text-sm font-medium text-foreground">Số tiền đặt (VND)</label>
                <Input
                  defaultValue="1.290.000.000"
                  className="text-lg font-semibold mt-1 mb-3"
                />
                <div className="flex flex-wrap gap-2 mb-4">
                  {quickBids.map((bid) => (
                    <Button key={bid} variant="outline" size="sm" className="text-xs">
                      {bid}
                    </Button>
                  ))}
                </div>
                <div className="bg-[hsl(var(--warning))]/10 rounded-lg p-3 mb-4 flex items-start gap-2">
                  <span className="text-[hsl(var(--warning))]">⚠️</span>
                  <p className="text-sm text-foreground">
                    <strong>Lưu ý:</strong> Sau khi xác nhận, giá thầu sẽ được ký số và ghi vào NDAChain. Bạn sẽ bị phạt 5% giá thầu nếu rút lại sau khi thắng cuộc.
                  </p>
                </div>
                <div className="flex gap-3">
                  <Button className="flex-1 gap-2">
                    <Gavel className="w-4 h-4" />
                    Xác nhận đặt giá
                  </Button>
                  <Button variant="outline">Lưu draft</Button>
                </div>
              </Card>

              {/* Bid History */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">Lịch sử đặt giá</h2>
                    <p className="text-sm text-muted-foreground">24 lượt · WebSocket realtime · Đối tác được ẩn danh</p>
                  </div>
                  <Badge className="bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-0">● LIVE</Badge>
                </div>

                <div className="space-y-2">
                  {bidHistory.map((bid) => (
                    <div
                      key={bid.rank}
                      className={`flex items-center gap-4 p-3 rounded-lg ${
                        bid.isYou ? "bg-[hsl(var(--warning))]/5 border border-[hsl(var(--warning))]/20" : "bg-muted/30"
                      }`}
                    >
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                        bid.isHighest ? "bg-[hsl(var(--warning))] text-white" : "bg-muted text-muted-foreground"
                      }`}>
                        #{bid.rank}
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className={`font-medium ${bid.isYou ? "text-foreground" : "text-foreground"}`}>
                            {bid.bidder}
                          </span>
                          {bid.isYou && <Badge className="bg-[hsl(var(--info))] text-white border-0 text-xs">Bạn</Badge>}
                          {bid.isHighest && <Badge className="bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))] border-0 text-xs">🏆 Cao nhất</Badge>}
                        </div>
                        <p className="text-xs text-muted-foreground">{bid.time}</p>
                      </div>
                      <span className="font-semibold text-foreground">{bid.amount}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Product Info */}
              <Card className="p-6">
                <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                  📦 Sản phẩm
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Mã sản phẩm</p>
                    <p className="font-medium text-foreground">SP-TC-006</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Tên</p>
                    <p className="font-medium text-foreground">Bộ dữ liệu lịch sử giao dịch CK 2020-2025</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Danh mục</p>
                    <Badge variant="secondary">Tài chính - Chứng khoán</Badge>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Người bán</p>
                    <p className="font-medium text-foreground">CTCP Dữ liệu Tài chính Việt <Badge variant="secondary" className="text-xs ml-1">Platinum</Badge></p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Số bản ghi</p>
                    <p className="font-medium text-foreground">142,8 triệu giao dịch</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Chất lượng</p>
                    <p className="font-medium text-[hsl(var(--warning))]">96,4/100 (Gold)</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4">Xem chi tiết sản phẩm</Button>
              </Card>

              {/* Auction Terms */}
              <Card className="p-6">
                <h3 className="font-semibold text-foreground mb-4">Điều khoản phiên</h3>
                <div className="space-y-2 text-sm">
                  {[
                    ["Loại đấu giá", "English (tăng dần)"],
                    ["Hình thức", "Công khai ẩn danh"],
                    ["Ký quỹ", "10% giá khởi điểm"],
                    ["Auto-extend", "5 phút"],
                    ["Phí nền tảng", "2% (Enterprise)"],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between">
                      <span className="text-muted-foreground">{label}</span>
                      <span className="font-medium text-foreground">
                        {value === "5 phút" ? (
                          <Badge className="bg-destructive/10 text-destructive border-0 text-xs">{value}</Badge>
                        ) : value}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Transparency */}
              <Card className="p-6">
                <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                  <ShieldCheck className="w-4 h-4" />
                  Minh bạch
                </h3>
                <div className="space-y-2">
                  {transparencyItems.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-[hsl(var(--success))]" />
                      <span className="text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Stats */}
              <Card className="p-6">
                <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                  <TrendingUp className="w-4 h-4" />
                  Thống kê phiên
                </h3>
                <div className="space-y-2 text-sm">
                  {[
                    ["Người đấu giá", "8"],
                    ["Tổng lượt đặt", "24"],
                    ["Mức tăng TB", "+8,5%"],
                    ["Người đang xem", "● 12"],
                    ["Tăng so với khởi điểm", "+148%"],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between">
                      <span className="text-muted-foreground">{label}</span>
                      <span className={`font-medium ${
                        (value as string).includes("+") || (value as string).includes("●")
                          ? "text-[hsl(var(--success))]"
                          : "text-foreground"
                      }`}>{value}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerAuctionDetail;
