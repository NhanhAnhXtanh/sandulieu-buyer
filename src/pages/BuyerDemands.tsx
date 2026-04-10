import { useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Megaphone, Users, CheckCircle2, DollarSign, Eye, Plus, Pencil, Clock,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const statCards = [
  { label: "Đang mở", value: "3", icon: Megaphone, color: "text-[hsl(var(--info))]" },
  { label: "Tổng offers nhận", value: "27", icon: Users, color: "text-[hsl(var(--warning))]" },
  { label: "Đã đóng", value: "8", icon: CheckCircle2, color: "text-[hsl(var(--success))]" },
  { label: "Tổng budget 2026", value: "8.450.000.000 đ", icon: DollarSign, color: "text-[hsl(var(--info))]" },
];

type RfqStatus = "Đang mở" | "Đóng" | "Đã hết hạn";

interface RfqItem {
  id: string;
  code: string;
  category: string;
  categoryColor: string;
  status: RfqStatus;
  statusColor: string;
  title: string;
  postedAt: string;
  remaining: string;
  budget: string;
  offers: number;
  allRejected: boolean;
  topMatch: string;
  deadline: string;
}

const rfqItems: RfqItem[] = [
  {
    id: "1",
    code: "RFQ-2026-04-0148",
    category: "Tài chính",
    categoryColor: "bg-[hsl(var(--primary))] text-primary-foreground",
    status: "Đang mở",
    statusColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    title: "Cần dữ liệu giao dịch thẻ tín dụng 2023-2025",
    postedAt: "Đăng 2 giờ trước",
    remaining: "Còn 10 ngày",
    budget: "2.500.000.000 đ",
    offers: 8,
    allRejected: false,
    topMatch: "95%",
    deadline: "15/04/2026",
  },
  {
    id: "2",
    code: "RFQ-2026-04-0142",
    category: "Y tế",
    categoryColor: "bg-[hsl(var(--primary))] text-primary-foreground",
    status: "Đang mở",
    statusColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    title: "Bộ dữ liệu y tế cộng đồng 63 tỉnh thành",
    postedAt: "Đăng 1 ngày trước",
    remaining: "Còn 15 ngày",
    budget: "800.000.000 đ",
    offers: 4,
    allRejected: true,
    topMatch: "82%",
    deadline: "20/04/2026",
  },
  {
    id: "3",
    code: "RFQ-2026-04-0138",
    category: "Giao thông",
    categoryColor: "bg-[hsl(var(--primary))] text-primary-foreground",
    status: "Đang mở",
    statusColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    title: "Dữ liệu giao thông & mật độ dân cư Hà Nội",
    postedAt: "Đăng 2 ngày trước",
    remaining: "Còn 20 ngày",
    budget: "600.000.000 đ",
    offers: 0,
    allRejected: false,
    topMatch: "—",
    deadline: "25/04/2026",
  },
  {
    id: "4",
    code: "RFQ-2026-04-0124",
    category: "Tài chính",
    categoryColor: "bg-[hsl(var(--primary))] text-primary-foreground",
    status: "Đóng",
    statusColor: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]",
    title: "Báo cáo tín dụng SME theo ngành nghề",
    postedAt: "Đăng 1 tuần trước",
    remaining: "",
    budget: "1.200.000.000 đ",
    offers: 12,
    allRejected: false,
    topMatch: "92%",
    deadline: "—",
  },
  {
    id: "5",
    code: "RFQ-2026-04-0112",
    category: "Giao thông",
    categoryColor: "bg-[hsl(var(--primary))] text-primary-foreground",
    status: "Đã hết hạn",
    statusColor: "bg-muted text-muted-foreground",
    title: "Dữ liệu logistics nội địa 2025",
    postedAt: "Đã hết hạn",
    remaining: "",
    budget: "450.000.000 đ",
    offers: 0,
    allRejected: false,
    topMatch: "—",
    deadline: "30/03/2026",
  },
];

const tabs: { label: string; status: RfqStatus | "all"; count: number }[] = [
  { label: "Tất cả", status: "all", count: 5 },
  { label: "Đang mở", status: "Đang mở", count: 3 },
  { label: "Đóng", status: "Đóng", count: 1 },
  { label: "Đã hết hạn", status: "Đã hết hạn", count: 1 },
];

const canEdit = (rfq: RfqItem) => rfq.offers === 0 || rfq.allRejected;

const BuyerDemands = () => {
  const [activeTab, setActiveTab] = useState<RfqStatus | "all">("all");
  const navigate = useNavigate();

  // Extend dialog
  const [extendOpen, setExtendOpen] = useState(false);
  const [extendRfqId, setExtendRfqId] = useState<string | null>(null);
  const [extendDate, setExtendDate] = useState("");

  const filtered = activeTab === "all"
    ? rfqItems
    : rfqItems.filter((r) => r.status === activeTab);

  const handleExtend = () => {
    if (!extendDate) {
      toast.error("Vui lòng chọn ngày gia hạn");
      return;
    }
    toast.success("Đã gia hạn nhu cầu mua thành công!");
    setExtendOpen(false);
    setExtendRfqId(null);
    setExtendDate("");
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
              <h1 className="text-2xl font-bold text-foreground italic">Nhu cầu mua của tôi</h1>
              <p className="text-muted-foreground mt-1">
                Đăng yêu cầu dữ liệu để bên bán chủ động chào giá · Tự động ghép cặp với bên bán phù hợp
              </p>
            </div>
            <Button size="sm" className="gap-1" onClick={() => navigate("/buyer/rfq/create")}>
              <Plus className="w-4 h-4" />
              Đăng nhu cầu mới
            </Button>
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
                <div className="border-t flex divide-x">
                  <Button
                    variant="ghost"
                    className="rounded-none gap-2 py-3 text-sm text-muted-foreground hover:text-foreground flex-1"
                    onClick={() => navigate(`/buyer/rfq/${rfq.id}`)}
                  >
                    <Eye className="w-4 h-4" />
                    Xem chi tiết
                  </Button>
                  {canEdit(rfq) && rfq.status !== "Đã hết hạn" && (
                    <Button
                      variant="ghost"
                      className="rounded-none gap-2 py-3 text-sm text-muted-foreground hover:text-foreground flex-1"
                      onClick={() => navigate(`/buyer/rfq/${rfq.id}/edit`)}
                    >
                      <Pencil className="w-4 h-4" />
                      Chỉnh sửa
                    </Button>
                  )}
                  {rfq.status === "Đã hết hạn" && (
                    <>
                      {canEdit(rfq) && (
                        <Button
                          variant="ghost"
                          className="rounded-none gap-2 py-3 text-sm text-muted-foreground hover:text-foreground flex-1"
                          onClick={() => navigate(`/buyer/rfq/${rfq.id}/edit`)}
                        >
                          <Pencil className="w-4 h-4" />
                          Chỉnh sửa
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        className="rounded-none gap-2 py-3 text-sm text-[hsl(var(--warning))] hover:text-foreground flex-1"
                        onClick={() => { setExtendRfqId(rfq.id); setExtendOpen(true); }}
                      >
                        <Clock className="w-4 h-4" />
                        Gia hạn
                      </Button>
                    </>
                  )}
                </div>
              </Card>
            ))}
          </div>

          {/* Extend Dialog */}
          <Dialog open={extendOpen} onOpenChange={setExtendOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[hsl(var(--warning))]" />
                  Gia hạn thời gian chào giá
                </DialogTitle>
                <DialogDescription>
                  Chọn ngày hạn chốt mới cho nhu cầu mua này
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-3">
                <label className="text-sm text-muted-foreground">Hạn chốt mới</label>
                <Input type="date" value={extendDate} onChange={e => setExtendDate(e.target.value)} />
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setExtendOpen(false)}>Hủy</Button>
                <Button onClick={handleExtend}>Xác nhận gia hạn</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
};

export default BuyerDemands;
