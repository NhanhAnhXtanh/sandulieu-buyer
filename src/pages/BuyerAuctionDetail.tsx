import { useNavigate, useParams } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft, Heart, FileText, CheckCircle, ShieldCheck, TrendingUp, Clock, Gavel, Eye,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

const bidHistory = [
  { rank: 10, bidder: "CTCP Phân tích Dữ liệu Việt", time: "14:32:15", amount: "1.240.000.000 đ", isHighest: true },
  { rank: 9, bidder: "Ngân hàng TMCP Á Châu", time: "14:31:48", amount: "1.180.000.000 đ" },
  { rank: 8, bidder: "MoMo Data Lab", time: "14:28:10", amount: "1.150.000.000 đ" },
  { rank: 7, bidder: "FPT Data Services", time: "14:25:33", amount: "1.100.000.000 đ" },
  { rank: 6, bidder: "Bạn", time: "14:22:08", amount: "1.050.000.000 đ", isYou: true },
  { rank: 5, bidder: "VinBigdata", time: "14:18:30", amount: "1.000.000.000 đ" },
  { rank: 4, bidder: "Bidder #4 (ẩn danh)", time: "14:12:08", amount: "950.000.000 đ" },
  { rank: 3, bidder: "Bạn", time: "13:58:22", amount: "900.000.000 đ", isYou: true },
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
  const { id } = useParams();

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          <Button variant="ghost" className="gap-2 mb-4 text-muted-foreground" onClick={() => navigate("/buyer/auctions")}>
            <ArrowLeft className="w-4 h-4" /> Quay lại
          </Button>

          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge className="bg-[hsl(var(--success))] text-white border-0 text-xs gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  LIVE
                </Badge>
                <span className="text-sm text-muted-foreground">{id}</span>
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-1">Báo cáo tín dụng SME toàn quốc Q1/2026</h1>
              <p className="text-sm text-muted-foreground">Dữ liệu báo cáo tín dụng doanh nghiệp vừa và nhỏ toàn quốc quý 1/2026.</p>
              <p className="text-sm text-muted-foreground mt-2">
                Khi tham gia vào phiên đấu giá là đồng ý với <button className="underline text-foreground font-medium">Chính sách đấu giá</button>
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2">
                <ShieldCheck className="w-4 h-4" /> Chính sách
              </Button>
              <Button variant="outline" className="gap-2">
                <FileText className="w-4 h-4" /> Hướng dẫn
              </Button>
              <Button className="gap-2 bg-sidebar text-sidebar-foreground hover:bg-sidebar/90">
                <Gavel className="w-4 h-4" /> Đặt giá
              </Button>
            </div>
          </div>

          {/* Stats Row 1 */}
          <div className="grid grid-cols-4 gap-4 mb-4">
            <Card className="p-4 text-center">
              <p className="text-xs text-muted-foreground">Giá hiện tại</p>
              <p className="text-xl font-bold text-[hsl(var(--info))]">680.000.000 đ</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-xs text-muted-foreground">Giá khởi điểm</p>
              <p className="text-xl font-bold text-foreground">300.000.000 đ</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-xs text-muted-foreground">Tổng lượt đấu</p>
              <p className="text-xl font-bold text-foreground">10</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-xs text-muted-foreground">Người tham gia</p>
              <p className="text-xl font-bold text-foreground">5</p>
            </Card>
          </div>

          {/* Stats Row 2 */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <Card className="p-4 text-center">
              <p className="text-xs text-muted-foreground flex items-center justify-center gap-1"><Eye className="w-3 h-3" /> Đang xem realtime</p>
              <p className="text-xl font-bold text-[hsl(var(--success))]">89</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-xs text-muted-foreground">Mức tăng giá</p>
              <p className="text-xl font-bold text-foreground">30.000.000 đ</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-xs text-muted-foreground">Giá bán tối thiểu</p>
              <p className="text-xl font-bold text-foreground">500.000.000 đ</p>
              <p className="text-xs text-[hsl(var(--success))]">✓ Đã vượt giá tối thiểu</p>
            </Card>
            <Card className="p-4 text-center border-[hsl(var(--destructive))]/30">
              <p className="text-xs text-muted-foreground flex items-center justify-center gap-1"><Clock className="w-3 h-3" /> Còn lại</p>
              <p className="text-xl font-bold text-destructive">5d 2h 11m</p>
              <Progress value={65} className="h-1.5 mt-2" />
            </Card>
          </div>

          {/* Chart placeholder */}
          <Card className="p-5 mb-6">
            <h2 className="font-semibold text-foreground flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5" />
              Diễn biến đấu giá (realtime)
            </h2>
            <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 800 200" className="w-full h-full p-4">
                <polyline
                  fill="none"
                  stroke="hsl(var(--success))"
                  strokeWidth="2"
                  points="0,180 100,170 200,160 300,140 400,120 500,90 600,60 700,30 800,10"
                />
              </svg>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Bid History */}
            <div className="lg:col-span-2 space-y-6">
              {/* Bid History */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-foreground flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Lịch sử đấu giá trực tiếp
                  </h2>
                  <Badge variant="outline">{bidHistory.length} lượt</Badge>
                </div>

                <div className="space-y-1">
                  <div className="grid grid-cols-4 text-xs text-muted-foreground py-2 border-b border-border">
                    <span>#</span>
                    <span>Thời gian</span>
                    <span>Người đấu giá</span>
                    <span className="text-right">Mức giá</span>
                  </div>
                  {bidHistory.map((bid) => (
                    <div
                      key={bid.rank}
                      className={`grid grid-cols-4 items-center py-3 border-b border-border last:border-0 ${
                        bid.isHighest ? "bg-[hsl(var(--warning))]/5" : ""
                      }`}
                    >
                      <span>
                        {bid.isHighest ? (
                          <span className="w-7 h-7 rounded-full bg-[hsl(var(--warning))] text-white inline-flex items-center justify-center text-xs font-bold">{bid.rank}</span>
                        ) : (
                          <span className="text-sm text-muted-foreground ml-2">{bid.rank}</span>
                        )}
                      </span>
                      <span className="text-sm text-muted-foreground">{bid.time}</span>
                      <span className="text-sm font-medium text-foreground">
                        {bid.bidder}
                        {bid.isYou && <Badge className="ml-2 bg-[hsl(var(--info))] text-white border-0 text-[10px]">Bạn</Badge>}
                      </span>
                      <span className={`text-sm font-semibold text-right ${bid.isHighest ? "text-[hsl(var(--success))]" : "text-foreground"}`}>
                        {bid.amount} {bid.isHighest && "↗"}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>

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
                <Input defaultValue="1.290.000.000" className="text-lg font-semibold mt-1 mb-3" />
                <div className="flex flex-wrap gap-2 mb-4">
                  {quickBids.map((bid) => (
                    <Button key={bid} variant="outline" size="sm" className="text-xs">{bid}</Button>
                  ))}
                </div>
                <div className="bg-[hsl(var(--warning))]/10 rounded-lg p-3 mb-4 flex items-start gap-2">
                  <span className="text-[hsl(var(--warning))]">⚠️</span>
                  <p className="text-sm text-foreground">
                    <strong>Lưu ý:</strong> Sau khi xác nhận, giá thầu sẽ được ký số và ghi vào NDAChain. Bạn sẽ bị phạt 5% giá thầu nếu rút lại sau khi thắng cuộc.
                  </p>
                </div>
                <div className="flex gap-3">
                  <Button className="flex-1 gap-2 bg-sidebar text-sidebar-foreground hover:bg-sidebar/90">
                    <Gavel className="w-4 h-4" /> Xác nhận đặt giá
                  </Button>
                  <Button variant="outline">Lưu draft</Button>
                </div>
              </Card>
            </div>

            {/* Right */}
            <div className="space-y-6">
              {/* Session Info */}
              <Card className="p-6">
                <h3 className="font-semibold text-foreground mb-4">Thông tin phiên</h3>
                <div className="space-y-3 text-sm">
                  {[
                    ["Bắt đầu", "08:00 - 03/04/2026"],
                    ["Kết thúc", "20:00 - 10/04/2026"],
                    ["Bước giá", "30.000.000 đ"],
                    ["Đặt cọc", "Không"],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between">
                      <span className="text-muted-foreground">{label}</span>
                      <span className="font-semibold text-foreground">{value}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Product Info */}
              <Card className="p-6">
                <h3 className="font-semibold text-foreground mb-4">Sản phẩm đấu giá</h3>
                <div className="space-y-3 text-sm">
                  <div><p className="text-muted-foreground">Mã sản phẩm</p><p className="font-medium text-foreground">SP-TC-008</p></div>
                  <div><p className="text-muted-foreground">Tên</p><p className="font-medium text-foreground">Báo cáo tín dụng SME toàn quốc Q1/2026</p></div>
                  <div><p className="text-muted-foreground">Danh mục</p><Badge variant="secondary">Tài chính - Tín dụng</Badge></div>
                  <div><p className="text-muted-foreground">Người bán</p><p className="font-medium text-foreground">CTCP Dữ liệu Tài chính Việt</p></div>
                  <div><p className="text-muted-foreground">Số bản ghi</p><p className="font-medium text-foreground">85.000 doanh nghiệp</p></div>
                  <div><p className="text-muted-foreground">Chất lượng</p><p className="font-medium text-[hsl(var(--warning))]">94.2/100 (Gold)</p></div>
                </div>
              </Card>

              {/* Transparency */}
              <Card className="p-6">
                <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                  <ShieldCheck className="w-4 h-4" /> Minh bạch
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
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerAuctionDetail;
