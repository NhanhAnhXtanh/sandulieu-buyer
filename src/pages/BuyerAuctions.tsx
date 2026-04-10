import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Zap, Trophy, TrendingUp, Heart, Search, Clock, Users, Eye, UserPlus, XCircle,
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
  status: "live" | "upcoming" | "won" | "lost";
  requiresDeposit: boolean;
  depositAmount?: string;
  /** Registration status: none = not registered, pending = awaiting approval, approved = can bid, rejected */
  registrationStatus: "none" | "pending" | "approved" | "rejected";
}

const initialAuctions: Auction[] = [
  {
    id: "AUC-2026-0412", title: "Bộ dữ liệu lịch sử giao dịch CK 2020-2025",
    seller: "CTCP Dữ liệu Tài chính Việt", category: "Tài chính",
    categoryColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    participantTag: "Bạn xếp #3", participantTagColor: "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))]",
    participants: 8, timeLeft: "Còn 2d 14h 32m",
    startPrice: "500.000.000 đ", currentPrice: "1.240.000.000 đ", currentPriceChange: "+148% khởi điểm",
    myBid: "1.150.000.000 đ", rank: "#3 / 8", progress: 75,
    status: "live", requiresDeposit: false, registrationStatus: "approved",
  },
  {
    id: "AUC-2026-0418", title: "Báo cáo tín dụng SME toàn quốc Q1/2026",
    seller: "CTCP Dữ liệu Tài chính Việt", category: "Tài chính",
    categoryColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    participantTag: "Bạn đang dẫn đầu", participantTagColor: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]",
    participants: 5, timeLeft: "Còn 5d 2h 11m",
    startPrice: "300.000.000 đ", currentPrice: "680.000.000 đ", currentPriceChange: "+127% khởi điểm",
    myBid: "680.000.000 đ", rank: "#1 / 5", progress: 55,
    status: "live", requiresDeposit: false, registrationStatus: "approved",
  },
  {
    id: "AUC-2026-0415", title: "Dữ liệu quy hoạch đô thị TP.HCM 5 năm",
    seller: "Viện Quy hoạch Xây dựng", category: "Xây dựng",
    categoryColor: "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))]",
    participantTag: "Chưa đăng ký", participantTagColor: "bg-muted text-muted-foreground",
    participants: 4, timeLeft: "Còn 7d 0h 8m",
    startPrice: "800.000.000 đ", currentPrice: "920.000.000 đ", currentPriceChange: "+15% khởi điểm",
    myBid: "—", rank: "Chưa đấu", progress: 25,
    status: "live", requiresDeposit: true, depositAmount: "50.000.000", registrationStatus: "none",
  },
  {
    id: "AUC-2026-0420", title: "Dữ liệu giao dịch TMĐT Shopee/Lazada Q1/2026",
    seller: "CTCP Phân tích Dữ liệu Việt", category: "Thương mại",
    categoryColor: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]",
    participantTag: undefined, participantTagColor: undefined,
    participants: 0, timeLeft: "Bắt đầu sau 3d",
    startPrice: "400.000.000 đ", currentPrice: "—", currentPriceChange: "",
    myBid: "—", rank: "—", progress: 0,
    status: "upcoming", requiresDeposit: true, depositAmount: "50.000.000", registrationStatus: "none",
  },
  {
    id: "AUC-2026-0401", title: "Dữ liệu giao dịch thẻ tín dụng 2024-2025",
    seller: "Ngân hàng TMCP Á Châu", category: "Tài chính",
    categoryColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    participants: 6, timeLeft: "Đã kết thúc",
    startPrice: "1.000.000.000 đ", currentPrice: "2.150.000.000 đ", currentPriceChange: "+115%",
    myBid: "2.150.000.000 đ", rank: "#1 / 6", progress: 100,
    status: "won", requiresDeposit: false, registrationStatus: "approved",
  },
  {
    id: "AUC-2026-0389", title: "Bộ dữ liệu logistics Bắc-Nam 2025",
    seller: "Cục Đường bộ", category: "Giao thông",
    categoryColor: "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))]",
    participants: 7, timeLeft: "Đã kết thúc",
    startPrice: "300.000.000 đ", currentPrice: "680.000.000 đ", currentPriceChange: "+127%",
    myBid: "680.000.000 đ", rank: "#1 / 7", progress: 100,
    status: "won", requiresDeposit: false, registrationStatus: "approved",
  },
  {
    id: "AUC-2026-0395", title: "Dữ liệu y tế khu vực phía Nam 2025",
    seller: "Bộ Y tế", category: "Y tế",
    categoryColor: "bg-destructive/10 text-destructive",
    participants: 9, timeLeft: "Đã kết thúc",
    startPrice: "600.000.000 đ", currentPrice: "1.800.000.000 đ", currentPriceChange: "+200%",
    myBid: "1.500.000.000 đ", rank: "#4 / 9", progress: 100,
    status: "lost", requiresDeposit: false, registrationStatus: "approved",
  },
];

const BuyerAuctions = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("live");
  const [auctions, setAuctions] = useState<Auction[]>(initialAuctions);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [selectedAuction, setSelectedAuction] = useState<Auction | null>(null);

  const getFiltered = () => {
    if (activeTab === "all") return auctions;
    return auctions.filter((a) => a.status === activeTab);
  };

  const filtered = getFiltered();
  const counts: Record<string, number> = {
    live: auctions.filter((a) => a.status === "live").length,
    upcoming: auctions.filter((a) => a.status === "upcoming").length,
    won: auctions.filter((a) => a.status === "won").length,
    lost: auctions.filter((a) => a.status === "lost").length,
    all: auctions.length,
  };

  const handleRegister = (auction: Auction) => {
    setSelectedAuction(auction);
    setRegisterOpen(true);
  };

  const handleConfirmRegister = () => {
    if (!selectedAuction) return;
    setAuctions((prev) =>
      prev.map((a) =>
        a.id === selectedAuction.id
          ? { ...a, registrationStatus: "pending" as const, participantTag: "Chờ duyệt", participantTagColor: "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))]" }
          : a
      )
    );
    setRegisterOpen(false);
    if (selectedAuction.requiresDeposit) {
      toast.success("Đã gửi đăng ký tham gia! Tiền đặt cọc sẽ được trừ từ ví khi chủ phiên duyệt đăng ký.");
    } else {
      toast.success("Đã gửi đăng ký tham gia! Chờ chủ phiên duyệt.");
    }
  };

  const handleCancelRegistration = (auction: Auction) => {
    setSelectedAuction(auction);
    setCancelOpen(true);
  };

  const handleConfirmCancel = () => {
    if (!selectedAuction) return;
    setAuctions((prev) =>
      prev.map((a) =>
        a.id === selectedAuction.id
          ? { ...a, registrationStatus: "none" as const, participantTag: "Chưa đăng ký", participantTagColor: "bg-muted text-muted-foreground" }
          : a
      )
    );
    setCancelOpen(false);
    if (selectedAuction.requiresDeposit && selectedAuction.registrationStatus === "approved") {
      toast.success(`Đã hủy đăng ký! Hoàn cọc ${selectedAuction.depositAmount} đ về ví.`);
    } else {
      toast.success("Đã hủy đăng ký tham gia.");
    }
  };

  const getActionForAuction = (auction: Auction) => {
    if (auction.status === "won" || auction.status === "lost") {
      return { label: "Xem kết quả", variant: "outline" as const, action: "view" };
    }
    if (auction.registrationStatus === "approved") {
      return { label: auction.status === "live" ? "Đặt giá tiếp" : "Xem phiên", variant: "default" as const, action: "view" };
    }
    if (auction.registrationStatus === "pending") {
      return { label: "Chờ duyệt", variant: "outline" as const, action: "pending" };
    }
    return { label: "Đăng ký tham gia", variant: "outline" as const, action: "register" };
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
              <Button variant="outline" className="gap-2" onClick={() => navigate("/buyer/auction-registration")}>
                <UserPlus className="w-4 h-4" /> Đăng ký của tôi
              </Button>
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
            {filtered.map((auction) => {
              const actionInfo = getActionForAuction(auction);
              return (
                <Card
                  key={auction.id}
                  className="p-6 cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => {
                    if (actionInfo.action === "register") return;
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
                        {auction.requiresDeposit && (
                          <Badge variant="outline" className="text-xs border-[hsl(var(--warning))]/50 text-[hsl(var(--warning))]">Yêu cầu đặt cọc</Badge>
                        )}
                      </div>
                      <h3 className="font-semibold text-lg text-foreground">{auction.title}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-3 mt-1">
                        <span>Người bán: {auction.seller}</span>
                        {auction.participants > 0 && <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {auction.participants} người đấu</span>}
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {auction.timeLeft}</span>
                      </p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      {/* Cancel registration button for pending/approved on upcoming auctions */}
                      {(auction.status === "upcoming" || auction.status === "live") &&
                        (auction.registrationStatus === "pending" || auction.registrationStatus === "approved") && (
                        <Button
                          variant="outline"
                          className="gap-2 text-destructive border-destructive/30 hover:bg-destructive/10"
                          onClick={(e) => { e.stopPropagation(); handleCancelRegistration(auction); }}
                        >
                          <XCircle className="w-4 h-4" /> Hủy đăng ký
                        </Button>
                      )}
                      <Button
                        variant={actionInfo.variant}
                        className="gap-2"
                        disabled={actionInfo.action === "pending"}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (actionInfo.action === "register") {
                            handleRegister(auction);
                          } else if (actionInfo.action === "view") {
                            navigate(`/buyer/auctions/${auction.id}`);
                          }
                        }}
                      >
                        {actionInfo.action === "register" && <UserPlus className="w-4 h-4" />}
                        {actionInfo.action === "pending" && <Clock className="w-4 h-4" />}
                        {actionInfo.action === "view" && <Eye className="w-4 h-4" />}
                        {actionInfo.label}
                      </Button>
                    </div>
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
              );
            })}
            {filtered.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">Không có phiên đấu giá nào</div>
            )}
          </div>

          {/* Register Dialog */}
          <Dialog open={registerOpen} onOpenChange={setRegisterOpen}>
            <DialogContent className="sm:max-w-[520px]">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-primary" />
                  Đăng ký tham gia đấu giá
                </DialogTitle>
              </DialogHeader>
              {selectedAuction && (
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Bạn đang đăng ký tham gia phiên đấu giá <strong className="text-foreground">{selectedAuction.title}</strong>.
                  </p>

                  <Card className="p-4 bg-[hsl(var(--info))]/5 border-[hsl(var(--info))]/20">
                    <p className="text-sm text-foreground font-medium mb-2">📋 Quy trình đăng ký</p>
                    <ol className="text-xs text-muted-foreground space-y-1.5 list-decimal pl-4">
                      <li>Bạn gửi đăng ký tham gia phiên đấu giá</li>
                      <li>Chủ phiên xem xét và duyệt đăng ký của bạn</li>
                      {selectedAuction.requiresDeposit && (
                        <li>Khi được duyệt, tiền đặt cọc <strong className="text-foreground">{selectedAuction.depositAmount} đ</strong> sẽ được trừ từ ví</li>
                      )}
                      <li>Sau khi duyệt, bạn có thể tham gia đấu giá</li>
                    </ol>
                  </Card>

                  {selectedAuction.requiresDeposit && (
                    <Card className="p-4 bg-[hsl(var(--warning))]/5 border-[hsl(var(--warning))]/20">
                      <p className="text-sm font-medium text-foreground flex items-center gap-2">
                        <span className="text-[hsl(var(--warning))]">◆</span>
                        Phiên này yêu cầu đặt cọc
                      </p>
                      <div className="mt-2 space-y-1.5 text-xs text-muted-foreground">
                        <p>• Tiền cọc: <strong className="text-foreground text-sm">{selectedAuction.depositAmount} đ</strong></p>
                        <p>• Nguồn trừ: <strong className="text-foreground">Ví của bạn</strong> (trừ khi được duyệt)</p>
                        <p>• Hoàn cọc khi: không thắng, không đặt giá, hoặc hủy đăng ký trước khi phiên diễn ra</p>
                        <p>• Nếu thắng: cọc được khấu trừ vào tổng thanh toán</p>
                      </div>
                    </Card>
                  )}

                  {!selectedAuction.requiresDeposit && (
                    <Card className="p-4 bg-[hsl(var(--success))]/5 border-[hsl(var(--success))]/20">
                      <p className="text-sm text-foreground flex items-center gap-2">
                        <span className="text-[hsl(var(--success))]">✓</span>
                        Phiên này <strong>không yêu cầu đặt cọc</strong>
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">Bạn chỉ cần chờ chủ phiên duyệt đăng ký để tham gia.</p>
                    </Card>
                  )}
                </div>
              )}
              <DialogFooter className="gap-2">
                <Button variant="outline" onClick={() => setRegisterOpen(false)}>Hủy</Button>
                <Button onClick={handleConfirmRegister} className="bg-sidebar text-sidebar-foreground hover:bg-sidebar/90 gap-2">
                  <UserPlus className="w-4 h-4" /> Gửi đăng ký
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Cancel Registration Dialog */}
          <Dialog open={cancelOpen} onOpenChange={setCancelOpen}>
            <DialogContent className="sm:max-w-[480px]">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-destructive" />
                  Hủy đăng ký tham gia
                </DialogTitle>
              </DialogHeader>
              {selectedAuction && (
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Bạn có chắc muốn hủy đăng ký tham gia phiên đấu giá <strong className="text-foreground">{selectedAuction.title}</strong>?
                  </p>
                  {selectedAuction.requiresDeposit && selectedAuction.registrationStatus === "approved" && (
                    <Card className="p-4 bg-[hsl(var(--success))]/5 border-[hsl(var(--success))]/20">
                      <p className="text-sm text-foreground">
                        💰 Tiền đặt cọc <strong>{selectedAuction.depositAmount} đ</strong> sẽ được <strong className="text-[hsl(var(--success))]">hoàn lại vào ví</strong> của bạn.
                      </p>
                    </Card>
                  )}
                </div>
              )}
              <DialogFooter className="gap-2">
                <Button variant="outline" onClick={() => setCancelOpen(false)}>Giữ đăng ký</Button>
                <Button variant="destructive" onClick={handleConfirmCancel}>Xác nhận hủy</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
};

export default BuyerAuctions;
