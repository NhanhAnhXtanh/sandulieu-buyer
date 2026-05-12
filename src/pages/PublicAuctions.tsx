import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import PublicLayout from "@/components/PublicLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Gavel, Clock, Users, Search, LogIn, Info, TrendingUp } from "lucide-react";

interface PublicAuction {
  id: string;
  title: string;
  seller: string;
  category: string;
  categoryColor: string;
  participants: number;
  timeLeft: string;
  startPrice: string;
  currentPrice: string;
  currentPriceChange: string;
  progress: number;
  status: "live" | "upcoming" | "closed";
  result?: string;
}

const auctions: PublicAuction[] = [
  {
    id: "AUC-2026-0412",
    title: "Bộ dữ liệu lịch sử giao dịch CK 2020-2025",
    seller: "CTCP Dữ liệu Tài chính Việt",
    category: "Tài chính",
    categoryColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    participants: 8,
    timeLeft: "Còn 2d 14h 32m",
    startPrice: "500.000.000 đ",
    currentPrice: "1.240.000.000 đ",
    currentPriceChange: "+148% khởi điểm",
    progress: 75,
    status: "live",
  },
  {
    id: "AUC-2026-0418",
    title: "Báo cáo tín dụng SME toàn quốc Q1/2026",
    seller: "CTCP Dữ liệu Tài chính Việt",
    category: "Tài chính",
    categoryColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    participants: 5,
    timeLeft: "Còn 5d 2h 11m",
    startPrice: "300.000.000 đ",
    currentPrice: "680.000.000 đ",
    currentPriceChange: "+127% khởi điểm",
    progress: 55,
    status: "live",
  },
  {
    id: "AUC-2026-0420",
    title: "Dữ liệu giao dịch TMĐT Shopee/Lazada Q1/2026",
    seller: "CTCP Phân tích Dữ liệu Việt",
    category: "Thương mại",
    categoryColor: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]",
    participants: 0,
    timeLeft: "Bắt đầu sau 3d",
    startPrice: "400.000.000 đ",
    currentPrice: "—",
    currentPriceChange: "",
    progress: 0,
    status: "upcoming",
  },
  {
    id: "AUC-2026-0401",
    title: "Dữ liệu giao dịch thẻ tín dụng 2024-2025",
    seller: "Ngân hàng TMCP Á Châu",
    category: "Tài chính",
    categoryColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    participants: 6,
    timeLeft: "Đã kết thúc",
    startPrice: "1.000.000.000 đ",
    currentPrice: "2.150.000.000 đ",
    currentPriceChange: "+115%",
    progress: 100,
    status: "closed",
    result: "Người thắng: Tập đoàn Tài chính ABC",
  },
  {
    id: "AUC-2026-0389",
    title: "Bộ dữ liệu logistics Bắc-Nam 2025",
    seller: "Cục Đường bộ",
    category: "Giao thông",
    categoryColor: "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))]",
    participants: 7,
    timeLeft: "Đã kết thúc",
    startPrice: "300.000.000 đ",
    currentPrice: "680.000.000 đ",
    currentPriceChange: "+127%",
    progress: 100,
    status: "closed",
    result: "Người thắng: CTCP Logistics XYZ",
  },
];

const tabs = [
  { label: "Đang diễn ra", key: "live" as const },
  { label: "Sắp diễn ra", key: "upcoming" as const },
  { label: "Đã đóng", key: "closed" as const },
  { label: "Tất cả", key: "all" as const },
];

const PublicAuctions = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"live" | "upcoming" | "closed" | "all">("live");
  const [search, setSearch] = useState("");

  const counts = {
    live: auctions.filter((a) => a.status === "live").length,
    upcoming: auctions.filter((a) => a.status === "upcoming").length,
    closed: auctions.filter((a) => a.status === "closed").length,
    all: auctions.length,
  };

  const filtered = useMemo(() => {
    return auctions.filter((a) => {
      if (activeTab !== "all" && a.status !== activeTab) return false;
      if (search && !a.title.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [activeTab, search]);

  return (
    <PublicLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-2">
          <Gavel className="w-6 h-6 text-primary" />
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Phiên đấu giá dữ liệu</h1>
        </div>
        <p className="text-sm text-muted-foreground mb-6">Theo dõi minh bạch các phiên đấu giá đang diễn ra và đã đóng</p>

        <Card className="mb-4 p-3 bg-[hsl(var(--info))]/5 border-[hsl(var(--info))]/30 flex items-center gap-2 text-xs text-[hsl(var(--info))]">
          <Info className="w-4 h-4 shrink-0" />
          <span>Chế độ khách: chỉ xem thông tin. <button onClick={() => navigate("/login")} className="underline font-medium">Đăng nhập</button> để đặt giá.</span>
        </Card>

        <div className="flex flex-col md:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Tìm phiên đấu giá..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>

        <div className="flex items-center gap-1 mb-6 border-b overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === t.key ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label} <span className="text-xs">({counts[t.key]})</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((a) => (
            <Card key={a.id} className="p-5 hover:shadow-md transition-all">
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={a.categoryColor}>{a.category}</Badge>
                    <span className="text-xs text-muted-foreground">{a.id}</span>
                  </div>
                  <h3 className="font-semibold text-foreground line-clamp-2">{a.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{a.seller}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 my-4 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground">Giá khởi điểm</p>
                  <p className="font-medium text-foreground">{a.startPrice}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Giá hiện tại</p>
                  <p className="font-bold text-primary">{a.currentPrice}</p>
                  {a.currentPriceChange && (
                    <p className="text-[11px] text-[hsl(var(--success))] flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> {a.currentPriceChange}
                    </p>
                  )}
                </div>
              </div>

              {a.status === "live" && <Progress value={a.progress} className="h-1.5 mb-3" />}

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {a.participants} người tham gia</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {a.timeLeft}</span>
              </div>

              {a.result && (
                <div className="mt-3 pt-3 border-t text-xs text-muted-foreground">
                  🏆 {a.result}
                </div>
              )}

              <div className="mt-4 pt-3 border-t flex items-center justify-between">
                <Badge variant="outline" className="text-[10px]">
                  {a.status === "live" ? "🔴 Đang diễn ra" : a.status === "upcoming" ? "⏳ Sắp diễn ra" : "✓ Đã đóng"}
                </Badge>
                <Button size="sm" variant="outline" className="gap-1.5" onClick={() => navigate("/login")}>
                  <LogIn className="w-3.5 h-3.5" /> Đăng nhập để đặt giá
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && <div className="text-center py-16 text-muted-foreground">Không có phiên phù hợp</div>}
      </div>
    </PublicLayout>
  );
};

export default PublicAuctions;
