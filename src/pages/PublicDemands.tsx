import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import PublicLayout from "@/components/PublicLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Megaphone, Users, Clock, DollarSign, Search, LogIn, Info } from "lucide-react";

type RfqStatus = "Đang mở" | "Đóng" | "Đã hết hạn";

interface PublicRfq {
  id: string;
  code: string;
  category: string;
  status: RfqStatus;
  statusColor: string;
  title: string;
  description: string;
  postedAt: string;
  remaining: string;
  budget: string;
  offers: number;
  buyerType: "Mua" | "Bán";
}

const rfqList: PublicRfq[] = [
  {
    id: "1",
    code: "RFQ-2026-04-0148",
    category: "Tài chính",
    status: "Đang mở",
    statusColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    title: "Cần dữ liệu giao dịch thẻ tín dụng 2023-2025",
    description: "Yêu cầu bộ dữ liệu giao dịch thẻ tín dụng phạm vi toàn quốc, định dạng CSV/Parquet, cập nhật theo quý.",
    postedAt: "Đăng 2 giờ trước",
    remaining: "Còn 10 ngày",
    budget: "2.500.000.000 đ",
    offers: 8,
    buyerType: "Mua",
  },
  {
    id: "2",
    code: "RFQ-2026-04-0142",
    category: "Y tế",
    status: "Đang mở",
    statusColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    title: "Bộ dữ liệu y tế cộng đồng 63 tỉnh thành",
    description: "Cần dữ liệu thống kê y tế cộng đồng phục vụ nghiên cứu chính sách công.",
    postedAt: "Đăng 1 ngày trước",
    remaining: "Còn 15 ngày",
    budget: "800.000.000 đ",
    offers: 4,
    buyerType: "Mua",
  },
  {
    id: "3",
    code: "OFFER-2026-04-0029",
    category: "Giao thông",
    status: "Đang mở",
    statusColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    title: "Chào bán: Dữ liệu giao thông & mật độ dân cư Hà Nội",
    description: "Cung cấp dữ liệu giao thông thời gian thực kết hợp mật độ dân cư khu vực nội đô Hà Nội.",
    postedAt: "Đăng 2 ngày trước",
    remaining: "Còn 20 ngày",
    budget: "600.000.000 đ",
    offers: 0,
    buyerType: "Bán",
  },
  {
    id: "4",
    code: "RFQ-2026-04-0124",
    category: "Tài chính",
    status: "Đóng",
    statusColor: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]",
    title: "Báo cáo tín dụng SME theo ngành nghề",
    description: "Đã chốt với nhà cung cấp.",
    postedAt: "Đăng 1 tuần trước",
    remaining: "",
    budget: "1.200.000.000 đ",
    offers: 12,
    buyerType: "Mua",
  },
  {
    id: "5",
    code: "RFQ-2026-04-0112",
    category: "Giao thông",
    status: "Đã hết hạn",
    statusColor: "bg-muted text-muted-foreground",
    title: "Dữ liệu logistics nội địa 2025",
    description: "Đã hết hạn - không có chào giá phù hợp.",
    postedAt: "Đã hết hạn",
    remaining: "",
    budget: "450.000.000 đ",
    offers: 0,
    buyerType: "Mua",
  },
];

const PublicDemands = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<RfqStatus | "all">("all");
  const [type, setType] = useState<"all" | "Mua" | "Bán">("all");
  const [search, setSearch] = useState("");

  const tabs: { label: string; status: RfqStatus | "all" }[] = [
    { label: "Tất cả", status: "all" },
    { label: "Đang mở", status: "Đang mở" },
    { label: "Đóng", status: "Đóng" },
    { label: "Đã hết hạn", status: "Đã hết hạn" },
  ];

  const filtered = useMemo(() => {
    return rfqList.filter((r) => {
      if (activeTab !== "all" && r.status !== activeTab) return false;
      if (type !== "all" && r.buyerType !== type) return false;
      if (search && !r.title.toLowerCase().includes(search.toLowerCase()) && !r.code.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [activeTab, type, search]);

  return (
    <PublicLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-2">
          <Megaphone className="w-6 h-6 text-primary" />
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Nhu cầu mua / bán dữ liệu</h1>
        </div>
        <p className="text-sm text-muted-foreground mb-6">Bảng tin công khai các yêu cầu chào giá (RFQ) và chào bán trên Sàn</p>

        <Card className="mb-4 p-3 bg-[hsl(var(--info))]/5 border-[hsl(var(--info))]/30 flex items-center gap-2 text-xs text-[hsl(var(--info))]">
          <Info className="w-4 h-4 shrink-0" />
          <span>Chế độ khách: chỉ xem thông tin. <button onClick={() => navigate("/login")} className="underline font-medium">Đăng nhập</button> để gửi chào giá hoặc đăng nhu cầu.</span>
        </Card>

        <div className="flex flex-col md:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Tìm theo tiêu đề hoặc mã..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="flex gap-1">
            {(["all", "Mua", "Bán"] as const).map((t) => (
              <Button key={t} size="sm" variant={type === t ? "default" : "outline"} onClick={() => setType(t)}>
                {t === "all" ? "Tất cả" : t === "Mua" ? "Cần mua" : "Cần bán"}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1 mb-6 border-b overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.label}
              onClick={() => setActiveTab(t.status)}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === t.status ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.map((r) => (
            <Card key={r.id} className="p-5 hover:shadow-md transition-all">
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <Badge variant="outline" className="text-[10px]">{r.code}</Badge>
                    <Badge className="bg-primary text-primary-foreground">{r.category}</Badge>
                    <Badge className={r.statusColor}>{r.status}</Badge>
                    <Badge variant="outline" className={r.buyerType === "Mua" ? "border-[hsl(var(--info))] text-[hsl(var(--info))]" : "border-[hsl(var(--success))] text-[hsl(var(--success))]"}>
                      {r.buyerType === "Mua" ? "Cần mua" : "Cần bán"}
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{r.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{r.description}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {r.postedAt}</span>
                    {r.remaining && <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {r.remaining}</span>}
                    <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" /> Ngân sách: <strong className="text-foreground">{r.budget}</strong></span>
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {r.offers} chào giá</span>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="gap-1.5 shrink-0" onClick={() => navigate("/login")}>
                  <LogIn className="w-3.5 h-3.5" /> Đăng nhập
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && <div className="text-center py-16 text-muted-foreground">Không có nhu cầu phù hợp</div>}
      </div>
    </PublicLayout>
  );
};

export default PublicDemands;
