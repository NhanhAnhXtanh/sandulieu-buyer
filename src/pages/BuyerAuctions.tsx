import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Zap,
  Trophy,
  TrendingUp,
  Heart,
  Search,
  Clock,
  Users,
  Eye,
} from "lucide-react";
import { useState } from "react";

const statCards = [
  { label: "Đang tham gia", value: "3", icon: Zap, color: "text-[hsl(var(--info))]" },
  { label: "Đang thắng", value: "1", icon: Trophy, color: "text-[hsl(var(--warning))]" },
  { label: "Đã thắng tháng này", value: "2", icon: Trophy, color: "text-[hsl(var(--success))]" },
  { label: "Đã chi đấu giá 2026", value: "2.830.000.000 đ", icon: TrendingUp, color: "text-[hsl(var(--foreground))]" },
];

const tabs = [
  { label: "Đang diễn ra", count: 3 },
  { label: "Đã theo dõi", count: 8 },
  { label: "Đã thắng", count: 2 },
  { label: "Đã thua", count: 5 },
];

interface Auction {
  id: string;
  title: string;
  seller: string;
  category: string;
  categoryColor: string;
  participantTag?: string;
  participantTagColor?: string;
  participants: number;
  timeLeft: string;
  startPrice: string;
  currentPrice: string;
  currentPriceChange: string;
  myBid: string;
  rank: string;
  progress: number;
  actionLabel: string;
  actionVariant: "default" | "outline";
}

const liveAuctions: Auction[] = [
  {
    id: "AUC-2026-0412",
    title: "Bộ dữ liệu lịch sử giao dịch CK 2020-2025",
    seller: "CTCP Dữ liệu Tài chính Việt",
    category: "Tài chính",
    categoryColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    participantTag: "Bạn xếp #3",
    participantTagColor: "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))]",
    participants: 8,
    timeLeft: "Còn 2d 14h 32m",
    startPrice: "500.000.000 đ",
    currentPrice: "1.240.000.000 đ",
    currentPriceChange: "+148% khởi điểm",
    myBid: "1.150.000.000 đ",
    rank: "#3 / 8",
    progress: 75,
    actionLabel: "Đặt giá tiếp",
    actionVariant: "default",
  },
  {
    id: "AUC-2026-0418",
    title: "Báo cáo tín dụng SME toàn quốc Q1/2026",
    seller: "CTCP Dữ liệu Tài chính Việt",
    category: "Tài chính",
    categoryColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    participantTag: "Bạn đang dẫn đầu",
    participantTagColor: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]",
    participants: 5,
    timeLeft: "Còn 5d 2h 11m",
    startPrice: "300.000.000 đ",
    currentPrice: "680.000.000 đ",
    currentPriceChange: "+127% khởi điểm",
    myBid: "680.000.000 đ",
    rank: "#1 / 5",
    progress: 55,
    actionLabel: "Đặt giá tiếp",
    actionVariant: "default",
  },
  {
    id: "AUC-2026-0415",
    title: "Dữ liệu quy hoạch đô thị TP.HCM 5 năm",
    seller: "Viện Quy hoạch Xây dựng",
    category: "Xây dựng",
    categoryColor: "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))]",
    participantTag: "Chưa tham gia",
    participantTagColor: "bg-muted text-muted-foreground",
    participants: 4,
    timeLeft: "Còn 7d 0h 8m",
    startPrice: "800.000.000 đ",
    currentPrice: "920.000.000 đ",
    currentPriceChange: "+15% khởi điểm",
    myBid: "—",
    rank: "Chưa đấu",
    progress: 25,
    actionLabel: "Tham gia",
    actionVariant: "outline",
  },
];

const wonAuctions = [
  {
    id: "AUC-2026-0401",
    title: "Dữ liệu giao dịch thẻ tín dụng 2024-2025",
    category: "Tài chính",
    finalPrice: "2.150.000.000 đ",
    endDate: "Kết thúc 28/03/2026",
  },
  {
    id: "AUC-2026-0389",
    title: "Bộ dữ liệu logistics Bắc-Nam 2025",
    category: "Giao thông",
    finalPrice: "680.000.000 đ",
    endDate: "Kết thúc 15/03/2026",
  },
];

const BuyerAuctions = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Title */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Đấu giá dữ liệu</h1>
              <p className="text-muted-foreground mt-1">
                Tham gia các phiên đấu giá minh bạch trên Sàn
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2" onClick={() => toast.info("Hiển thị danh sách đã theo dõi")}>
                <Heart className="w-4 h-4" />
                Đã theo dõi
              </Button>
              <Button className="gap-2" onClick={() => toast.info("Tìm kiếm phiên đấu giá")}>
                <Search className="w-4 h-4" />
                Tìm phiên đấu giá
              </Button>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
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

          {/* Tabs */}
          <div className="flex items-center gap-6 border-b border-border mb-6">
            {tabs.map((tab, idx) => (
              <button
                key={tab.label}
                onClick={() => setActiveTab(idx)}
                className={`pb-3 text-sm font-medium transition-colors flex items-center gap-2 ${
                  activeTab === idx
                    ? "border-b-2 border-primary text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
                <Badge variant="secondary" className="text-xs h-5 min-w-[20px] justify-center">
                  {tab.count}
                </Badge>
              </button>
            ))}
          </div>

          {/* Live Auctions */}
          <div className="space-y-4 mb-10">
            {liveAuctions.map((auction) => (
              <Card
                key={auction.id}
                className="p-6 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => navigate(`/buyer/auctions/${auction.id}`)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-muted-foreground">{auction.id}</span>
                      <Badge className="bg-destructive text-destructive-foreground border-0 text-xs gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        LIVE
                      </Badge>
                      <Badge className={`${auction.categoryColor} border-0 text-xs`}>{auction.category}</Badge>
                      {auction.participantTag && (
                        <Badge className={`${auction.participantTagColor} border-0 text-xs`}>
                          {auction.participantTag}
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-semibold text-lg text-foreground">{auction.title}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-3 mt-1">
                      <span>Người bán: {auction.seller}</span>
                      <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {auction.participants} người đấu</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {auction.timeLeft}</span>
                    </p>
                  </div>
                  <Button
                    variant={auction.actionVariant}
                    className="gap-2 shrink-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/buyer/auctions/${auction.id}`);
                    }}
                  >
                    <Eye className="w-4 h-4" />
                    {auction.actionLabel}
                  </Button>
                </div>

                <div className="grid grid-cols-4 gap-4 mb-3">
                  <Card className="p-3 bg-muted/30">
                    <p className="text-xs text-muted-foreground">Giá khởi điểm</p>
                    <p className="font-semibold text-foreground">{auction.startPrice}</p>
                  </Card>
                  <Card className="p-3 bg-muted/30">
                    <p className="text-xs text-[hsl(var(--success))]">Giá hiện tại</p>
                    <p className="font-semibold text-[hsl(var(--success))]">{auction.currentPrice}</p>
                    <p className="text-xs text-[hsl(var(--success))]">{auction.currentPriceChange}</p>
                  </Card>
                  <Card className="p-3 bg-muted/30">
                    <p className="text-xs text-muted-foreground">Giá bạn đặt</p>
                    <p className="font-semibold text-foreground">{auction.myBid}</p>
                  </Card>
                  <Card className="p-3 bg-muted/30">
                    <p className="text-xs text-muted-foreground">Xếp hạng</p>
                    <p className="font-semibold text-foreground">{auction.rank}</p>
                  </Card>
                </div>

                <Progress value={auction.progress} className="h-2" />
              </Card>
            ))}
          </div>

          {/* Won Auctions */}
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              🏆 Phiên đã thắng gần đây
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {wonAuctions.map((auction) => (
                <Card key={auction.id} className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-muted-foreground">{auction.id}</span>
                    <Badge className="bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-0 text-xs">
                      🏆 Đã thắng
                    </Badge>
                    <Badge variant="secondary" className="text-xs">{auction.category}</Badge>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{auction.title}</h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Giá thắng cuộc</p>
                      <p className="text-xl font-bold text-[hsl(var(--success))]">{auction.finalPrice}</p>
                    </div>
                    <p className="text-xs text-muted-foreground">{auction.endDate}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerAuctions;
