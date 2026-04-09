import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Zap, Trophy, TrendingUp, Heart, Search, Clock, Users, Eye,
} from "lucide-react";
import { useState } from "react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";

const statCards = [
  { label: "Đang tham gia", value: "3", icon: Zap, color: "text-[hsl(var(--info))]" },
  { label: "Đang thắng", value: "1", icon: Trophy, color: "text-[hsl(var(--warning))]" },
  { label: "Đã thắng tháng này", value: "2", icon: Trophy, color: "text-[hsl(var(--success))]" },
  { label: "Đã chi đấu giá 2026", value: "2.830.000.000 đ", icon: TrendingUp, color: "text-foreground" },
];

const tabs = [
  { label: "Đang diễn ra", key: "live" },
  { label: "Sắp diễn ra", key: "upcoming" },
  { label: "Đã thắng", key: "won" },
  { label: "Đã thua", key: "lost" },
  { label: "Tất cả", key: "all" },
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
  status: "live" | "upcoming" | "won" | "lost";
  requiresDeposit: boolean;
  depositAmount?: string;
}

const allAuctions: Auction[] = [
  {
    id: "AUC-2026-0412", title: "Bộ dữ liệu lịch sử giao dịch CK 2020-2025",
    seller: "CTCP Dữ liệu Tài chính Việt", category: "Tài chính",
    categoryColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    participantTag: "Bạn xếp #3", participantTagColor: "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))]",
    participants: 8, timeLeft: "Còn 2d 14h 32m",
    startPrice: "500.000.000 đ", currentPrice: "1.240.000.000 đ", currentPriceChange: "+148% khởi điểm",
    myBid: "1.150.000.000 đ", rank: "#3 / 8", progress: 75,
    actionLabel: "Đặt giá tiếp", actionVariant: "default",
    status: "live", requiresDeposit: false,
  },
  {
    id: "AUC-2026-0418", title: "Báo cáo tín dụng SME toàn quốc Q1/2026",
    seller: "CTCP Dữ liệu Tài chính Việt", category: "Tài chính",
    categoryColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    participantTag: "Bạn đang dẫn đầu", participantTagColor: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]",
    participants: 5, timeLeft: "Còn 5d 2h 11m",
    startPrice: "300.000.000 đ", currentPrice: "680.000.000 đ", currentPriceChange: "+127% khởi điểm",
    myBid: "680.000.000 đ", rank: "#1 / 5", progress: 55,
    actionLabel: "Đặt giá tiếp", actionVariant: "default",
    status: "live", requiresDeposit: false,
  },
  {
    id: "AUC-2026-0415", title: "Dữ liệu quy hoạch đô thị TP.HCM 5 năm",
    seller: "Viện Quy hoạch Xây dựng", category: "Xây dựng",
    categoryColor: "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))]",
    participantTag: "Chưa tham gia", participantTagColor: "bg-muted text-muted-foreground",
    participants: 4, timeLeft: "Còn 7d 0h 8m",
    startPrice: "800.000.000 đ", currentPrice: "920.000.000 đ", currentPriceChange: "+15% khởi điểm",
    myBid: "—", rank: "Chưa đấu", progress: 25,
    actionLabel: "Tham gia", actionVariant: "outline",
    status: "live", requiresDeposit: true, depositAmount: "50.000.000",
  },
  {
    id: "AUC-2026-0420", title: "Dữ liệu giao dịch TMĐT Shopee/Lazada Q1/2026",
    seller: "CTCP Phân tích Dữ liệu Việt", category: "Thương mại",
    categoryColor: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]",
    participantTag: undefined, participantTagColor: undefined,
    participants: 0, timeLeft: "Bắt đầu sau 3d",
    startPrice: "400.000.000 đ", currentPrice: "—", currentPriceChange: "",
    myBid: "—", rank: "—", progress: 0,
    actionLabel: "Tham gia", actionVariant: "outline",
    status: "upcoming", requiresDeposit: true, depositAmount: "50.000.000",
  },
  {
    id: "AUC-2026-0401", title: "Dữ liệu giao dịch thẻ tín dụng 2024-2025",
    seller: "Ngân hàng TMCP Á Châu", category: "Tài chính",
    categoryColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    participants: 6, timeLeft: "Đã kết thúc",
    startPrice: "1.000.000.000 đ", currentPrice: "2.150.000.000 đ", currentPriceChange: "+115%",
    myBid: "2.150.000.000 đ", rank: "#1 / 6", progress: 100,
    actionLabel: "Xem kết quả", actionVariant: "outline",
    status: "won", requiresDeposit: false,
  },
  {
    id: "AUC-2026-0389", title: "Bộ dữ liệu logistics Bắc-Nam 2025",
    seller: "Cục Đường bộ", category: "Giao thông",
    categoryColor: "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))]",
    participants: 7, timeLeft: "Đã kết thúc",
    startPrice: "300.000.000 đ", currentPrice: "680.000.000 đ", currentPriceChange: "+127%",
    myBid: "680.000.000 đ", rank: "#1 / 7", progress: 100,
    actionLabel: "Xem kết quả", actionVariant: "outline",
    status: "won", requiresDeposit: false,
  },
  {
    id: "AUC-2026-0395", title: "Dữ liệu y tế khu vực phía Nam 2025",
    seller: "Bộ Y tế", category: "Y tế",
    categoryColor: "bg-destructive/10 text-destructive",
    participants: 9, timeLeft: "Đã kết thúc",
    startPrice: "600.000.000 đ", currentPrice: "1.800.000.000 đ", currentPriceChange: "+200%",
    myBid: "1.500.000.000 đ", rank: "#4 / 9", progress: 100,
    actionLabel: "Xem kết quả", actionVariant: "outline",
    status: "lost", requiresDeposit: false,
  },
];

const BuyerAuctions = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("live");
  const [depositOpen, setDepositOpen] = useState(false);
  const [selectedAuction, setSelectedAuction] = useState<Auction | null>(null);

  const getFiltered = () => {
    if (activeTab === "all") return allAuctions;
    return allAuctions.filter((a) => a.status === activeTab);
  };

  const filtered = getFiltered();
  const counts: Record<string, number> = {
    live: allAuctions.filter((a) => a.status === "live").length,
    upcoming: allAuctions.filter((a) => a.status === "upcoming").length,
    won: allAuctions.filter((a) => a.status === "won").length,
    lost: allAuctions.filter((a) => a.status === "lost").length,
    all: allAuctions.length,
  };

  const handleJoin = (auction: Auction) => {
    if (auction.requiresDeposit) {
      setSelectedAuction(auction);
      setDepositOpen(true);
    } else {
      navigate(`/buyer/auctions/${auction.id}`);
    }
  };

  const handleConfirmDeposit = () => {
    setDepositOpen(false);
    toast.success("Đặt cọc thành công! Đang vào phiên đấu giá...");
    if (selectedAuction) {
      navigate(`/buyer/auctions/${selectedAuction.id}`);
    }
  };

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
              <p className="text-muted-foreground mt-1">Tham gia các phiên đấu giá minh bạch trên Sàn</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2" onClick={() => toast.info("Hiển thị danh sách đã theo dõi")}>
                <Heart className="w-4 h-4" /> Đã theo dõi
              </Button>
              <Button className="gap-2" onClick={() => toast.info("Tìm kiếm phiên đấu giá")}>
                <Search className="w-4 h-4" /> Tìm phiên đấu giá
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
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`pb-3 text-sm font-medium transition-colors flex items-center gap-2 ${
                  activeTab === tab.key
                    ? "border-b-2 border-primary text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
                <Badge variant="secondary" className="text-xs h-5 min-w-[20px] justify-center">
                  {counts[tab.key]}
                </Badge>
              </button>
            ))}
          </div>

          {/* Auction List */}
          <div className="space-y-4">
            {filtered.map((auction) => (
              <Card
                key={auction.id}
                className="p-6 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => {
                  if (auction.actionLabel === "Tham gia") return;
                  navigate(`/buyer/auctions/${auction.id}`);
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-muted-foreground">{auction.id}</span>
                      {auction.status === "live" && (
                        <Badge className="bg-destructive text-destructive-foreground border-0 text-xs gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                          LIVE
                        </Badge>
                      )}
                      {auction.status === "upcoming" && (
                        <Badge className="bg-[hsl(var(--info))]/10 text-[hsl(var(--info))] border-0 text-xs">Sắp diễn ra</Badge>
                      )}
                      {auction.status === "won" && (
                        <Badge className="bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-0 text-xs">🏆 Đã thắng</Badge>
                      )}
                      {auction.status === "lost" && (
                        <Badge className="bg-destructive/10 text-destructive border-0 text-xs">Đã thua</Badge>
                      )}
                      <Badge className={`${auction.categoryColor} border-0 text-xs`}>{auction.category}</Badge>
                      {auction.participantTag && (
                        <Badge className={`${auction.participantTagColor} border-0 text-xs`}>{auction.participantTag}</Badge>
                      )}
                    </div>
                    <h3 className="font-semibold text-lg text-foreground">{auction.title}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-3 mt-1">
                      <span>Người bán: {auction.seller}</span>
                      {auction.participants > 0 && <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {auction.participants} người đấu</span>}
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {auction.timeLeft}</span>
                    </p>
                  </div>
                  <Button
                    variant={auction.actionVariant}
                    className="gap-2 shrink-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (auction.actionLabel === "Tham gia") {
                        handleJoin(auction);
                      } else {
                        navigate(`/buyer/auctions/${auction.id}`);
                      }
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
                    {auction.currentPriceChange && <p className="text-xs text-[hsl(var(--success))]">{auction.currentPriceChange}</p>}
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

                {auction.progress > 0 && <Progress value={auction.progress} className="h-2" />}
              </Card>
            ))}
            {filtered.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">Không có phiên đấu giá nào</div>
            )}
          </div>

          {/* Deposit Dialog */}
          <Dialog open={depositOpen} onOpenChange={setDepositOpen}>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <span className="text-[hsl(var(--warning))]">◆</span>
                  Phiên đấu giá yêu cầu đặt cọc
                </DialogTitle>
              </DialogHeader>
              {selectedAuction && (
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Phiên đấu giá <strong>{selectedAuction.title}</strong> yêu cầu đặt cọc để tham gia.
                  </p>
                  <Card className="p-4 bg-[hsl(var(--warning))]/5 border-[hsl(var(--warning))]/20">
                    <p className="text-sm text-foreground">
                      Bạn cần đặt cọc <strong className="text-[hsl(var(--warning))] text-lg">{selectedAuction.depositAmount} đ</strong> để tham gia vào phiên đấu giá này.
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      Số tiền đặt cọc sẽ được hoàn trả lại nếu bạn không đặt giá hoặc không phải là người chiến thắng đấu giá.
                    </p>
                  </Card>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Số tiền đặt cọc</span>
                    <span className="font-bold text-foreground">{selectedAuction.depositAmount} đ</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Nguồn trừ</span>
                    <span className="font-medium text-foreground">Ví của bạn</span>
                  </div>
                </div>
              )}
              <DialogFooter className="gap-2">
                <Button variant="outline" onClick={() => setDepositOpen(false)}>Hủy</Button>
                <Button onClick={handleConfirmDeposit} className="bg-sidebar text-sidebar-foreground hover:bg-sidebar/90">
                  Xác nhận đặt cọc & tham gia
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
};

export default BuyerAuctions;
