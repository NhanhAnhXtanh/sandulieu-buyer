import { useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Megaphone,
  Users,
  CheckCircle2,
  DollarSign,
  Eye,
  MoreVertical,
  Plus,
  Edit,
  FileText,
} from "lucide-react";
import { useState } from "react";

const statCards = [
  { label: "Đang mở", value: "3", icon: Megaphone, color: "text-[hsl(var(--info))]" },
  { label: "Tổng offers nhận", value: "27", icon: Users, color: "text-[hsl(var(--warning))]" },
  { label: "Đã ký kết deal", value: "8", icon: CheckCircle2, color: "text-[hsl(var(--success))]" },
  { label: "Tổng budget 2026", value: "8.450.000.000 đ", icon: DollarSign, color: "text-[hsl(var(--info))]" },
];

type RfqStatus = "Đang mở" | "Đang đàm phán" | "Đã ký" | "Bản nháp";

interface RfqItem {
  id: string;
  code: string;
  category: string;
  categoryColor: string;
  visibility: string;
  visibilityColor: string;
  status: RfqStatus;
  statusColor: string;
  title: string;
  postedAt: string;
  remaining: string;
  budget: string;
  offers: number;
  topMatch: string;
  deadline: string;
}

const rfqItems: RfqItem[] = [
  {
    id: "1",
    code: "RFQ-2026-04-0148",
    category: "Tài chính",
    categoryColor: "bg-[hsl(var(--primary))] text-primary-foreground",
    visibility: "Công khai",
    visibilityColor: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]",
    status: "Đang mở",
    statusColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    title: "Cần dữ liệu giao dịch thẻ tín dụng 2023-2025",
    postedAt: "Đăng 2 giờ trước",
    remaining: "Còn 10 ngày",
    budget: "2.500.000.000 đ",
    offers: 8,
    topMatch: "95%",
    deadline: "15/04/2026",
  },
  {
    id: "2",
    code: "RFQ-2026-04-0142",
    category: "Y tế",
    categoryColor: "bg-[hsl(var(--primary))] text-primary-foreground",
    visibility: "Công khai",
    visibilityColor: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]",
    status: "Đang đàm phán",
    statusColor: "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))]",
    title: "Bộ dữ liệu y tế cộng đồng 63 tỉnh thành",
    postedAt: "Đăng 1 ngày trước",
    remaining: "Còn 15 ngày",
    budget: "800.000.000 đ",
    offers: 4,
    topMatch: "82%",
    deadline: "20/04/2026",
  },
  {
    id: "3",
    code: "RFQ-2026-04-0138",
    category: "Giao thông",
    categoryColor: "bg-[hsl(var(--primary))] text-primary-foreground",
    visibility: "Riêng tư (mời)",
    visibilityColor: "bg-muted text-muted-foreground",
    status: "Đang mở",
    statusColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    title: "Dữ liệu giao thông & mật độ dân cư Hà Nội",
    postedAt: "Đăng 2 ngày trước",
    remaining: "Còn 20 ngày",
    budget: "600.000.000 đ",
    offers: 3,
    topMatch: "78%",
    deadline: "25/04/2026",
  },
  {
    id: "4",
    code: "RFQ-2026-04-0124",
    category: "Tài chính",
    categoryColor: "bg-[hsl(var(--primary))] text-primary-foreground",
    visibility: "Công khai",
    visibilityColor: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]",
    status: "Đã ký",
    statusColor: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]",
    title: "Báo cáo tín dụng SME theo ngành nghề",
    postedAt: "Đăng 1 tuần trước",
    remaining: "",
    budget: "1.200.000.000 đ",
    offers: 12,
    topMatch: "92%",
    deadline: "—",
  },
  {
    id: "5",
    code: "RFQ-2026-04-0112",
    category: "Giao thông",
    categoryColor: "bg-[hsl(var(--primary))] text-primary-foreground",
    visibility: "Công khai",
    visibilityColor: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]",
    status: "Bản nháp",
    statusColor: "bg-muted text-muted-foreground",
    title: "Dữ liệu logistics nội địa 2025",
    postedAt: "Đăng bản nháp",
    remaining: "",
    budget: "450.000.000 đ",
    offers: 0,
    topMatch: "—",
    deadline: "—",
  },
];

const tabs: { label: string; status: RfqStatus | "all"; count: number }[] = [
  { label: "Tất cả", status: "all", count: 5 },
  { label: "Đang mở", status: "Đang mở", count: 2 },
  { label: "Đang đàm phán", status: "Đang đàm phán", count: 1 },
  { label: "Đã ký kết", status: "Đã ký", count: 1 },
  { label: "Bản nháp", status: "Bản nháp", count: 1 },
];

const BuyerDemands = () => {
  const [activeTab, setActiveTab] = useState<RfqStatus | "all">("all");

  const navigate = useNavigate();

  const filtered = activeTab === "all"
    ? rfqItems
    : rfqItems.filter((r) => r.status === activeTab);

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Title */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground italic">Nhu cầu mua của tôi</h1>
              <p className="text-muted-foreground mt-1">
                Đăng yêu cầu dữ liệu để bên bán chủ động chào giá · Tự động ghép cặp với bên bán phù hợp
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setActiveTab("Bản nháp")}>
                Bản nháp (1)
              </Button>
              <Button size="sm" className="gap-1" onClick={() => alert("Mở form đăng nhu cầu mới")}>
                <Plus className="w-4 h-4" />
                Đăng nhu cầu mới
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
          <div className="flex items-center gap-1 mb-6 border-b">
            {tabs.map((tab) => (
              <button
                key={tab.label}
                onClick={() => setActiveTab(tab.status)}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.status
                    ? "border-[hsl(var(--primary))] text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
                <span className="ml-1.5 text-xs bg-muted px-1.5 py-0.5 rounded-full">
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* RFQ List */}
          <div className="space-y-4">
            {filtered.map((rfq) => (
              <Card key={rfq.id} className="overflow-hidden">
                <div className="p-5">
                  {/* Header row */}
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[hsl(var(--primary))] flex items-center justify-center shrink-0">
                        <Megaphone className="w-5 h-5 text-primary-foreground" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className="text-xs text-muted-foreground font-mono">{rfq.code}</span>
                          <Badge className={`${rfq.categoryColor} border-0 text-xs`}>
                            {rfq.category}
                          </Badge>
                          <Badge className={`${rfq.visibilityColor} border-0 text-xs`}>
                            {rfq.visibility}
                          </Badge>
                          <Badge className={`${rfq.statusColor} border-0 text-xs`}>
                            {rfq.status}
                          </Badge>
                        </div>
                        <h3 className="font-semibold text-foreground">{rfq.title}</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {rfq.postedAt}
                          {rfq.remaining && ` · ${rfq.remaining}`}
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="shrink-0">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Stats grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                    <div className="bg-muted/50 rounded-lg p-3">
                      <p className="text-xs text-muted-foreground">Ngân sách</p>
                      <p className="font-bold text-foreground mt-0.5">{rfq.budget}</p>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-3">
                      <p className="text-xs text-muted-foreground">Offers nhận</p>
                      <p className="font-bold text-foreground mt-0.5">{rfq.offers} chào giá</p>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-3">
                      <p className="text-xs text-muted-foreground">Top match AI</p>
                      <p className={`font-bold mt-0.5 ${rfq.topMatch !== "—" ? "text-[hsl(var(--success))]" : "text-muted-foreground"}`}>
                        {rfq.topMatch}
                      </p>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-3">
                      <p className="text-xs text-muted-foreground">Hạn chốt</p>
                      <p className="font-bold text-foreground mt-0.5">{rfq.deadline}</p>
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="border-t grid grid-cols-2 divide-x">
                  <Button
                    variant="ghost"
                    className="rounded-none gap-2 py-3 text-sm text-muted-foreground hover:text-foreground"
                    onClick={() => navigate(`/buyer/rfq/${rfq.id}`)}
                  >
                    <Eye className="w-4 h-4" />
                    Xem chi tiết & offers
                  </Button>
                  {rfq.status === "Bản nháp" ? (
                    <Button
                      className="rounded-none gap-2 py-3 text-sm bg-[hsl(var(--primary))] text-primary-foreground hover:bg-[hsl(var(--primary))]/90"
                      onClick={() => navigate(`/buyer/rfq/${rfq.id}`)}
                    >
                      <Edit className="w-4 h-4" />
                      Tiếp tục chỉnh sửa
                    </Button>
                  ) : rfq.offers > 0 ? (
                    <Button
                      className="rounded-none gap-2 py-3 text-sm bg-[hsl(var(--primary))] text-primary-foreground hover:bg-[hsl(var(--primary))]/90"
                      onClick={() => navigate(`/buyer/rfq/${rfq.id}`)}
                    >
                      <FileText className="w-4 h-4" />
                      Xem {rfq.offers} offers
                    </Button>
                  ) : (
                    <Button variant="ghost" className="rounded-none gap-2 py-3 text-sm text-muted-foreground hover:text-foreground" disabled>
                      <FileText className="w-4 h-4" />
                      Chưa có offers
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerDemands;
