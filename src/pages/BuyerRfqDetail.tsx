import { useParams, useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Megaphone,
  Users,
  Clock,
  DollarSign,
  Star,
  Building2,
  Eye,
  MessageSquare,
  CheckCircle2,
  XCircle,
  Calendar,
  FileText,
  Shield,
  Activity,
} from "lucide-react";
import { useState } from "react";

interface Offer {
  id: string;
  company: string;
  tier: string;
  tierColor: string;
  rating: number;
  aiMatch: number;
  respondedAt: string;
  price: string;
  deliveryDays: string;
  sla: string;
  qualityScore: string;
  featured?: boolean;
  aiSuggested?: boolean;
}

const offers: Offer[] = [
  {
    id: "1",
    company: "CTCP Dữ liệu Tài chính Việt",
    tier: "Platinum",
    tierColor: "bg-[hsl(var(--info))] text-white",
    rating: 4.9,
    aiMatch: 96,
    respondedAt: "Phản hồi 1 giờ trước",
    price: "1.180.000.000 đ",
    deliveryDays: "15 ngày",
    sla: "99,95%",
    qualityScore: "96/100 Gold",
    featured: true,
  },
  {
    id: "2",
    company: "FiinGroup Analytics",
    tier: "Gold",
    tierColor: "bg-[hsl(var(--warning))] text-white",
    rating: 4.7,
    aiMatch: 92,
    respondedAt: "Phản hồi 3 giờ trước",
    price: "1.320.000.000 đ",
    deliveryDays: "20 ngày",
    sla: "99,9%",
    qualityScore: "92/100 Gold",
    aiSuggested: true,
  },
  {
    id: "3",
    company: "CIC Credit Vietnam",
    tier: "Gold",
    tierColor: "bg-[hsl(var(--warning))] text-white",
    rating: 4.6,
    aiMatch: 88,
    respondedAt: "Phản hồi 5 giờ trước",
    price: "980.000.000 đ",
    deliveryDays: "25 ngày",
    sla: "99,5%",
    qualityScore: "88/100 Silver",
  },
  {
    id: "4",
    company: "VietCredit Platinum",
    tier: "Silver",
    tierColor: "bg-muted text-muted-foreground",
    rating: 4.4,
    aiMatch: 82,
    respondedAt: "Phản hồi 1 ngày trước",
    price: "1.450.000.000 đ",
    deliveryDays: "30 ngày",
    sla: "99%",
    qualityScore: "84/100 Silver",
  },
];

const qualityCommitments = [
  "Uptime 99,95%",
  "Latency <200ms",
  "Consent receipt đầy đủ",
  "Chứng nhận Gold trở lên",
  "PII đã mask",
];

const activityLog = [
  { time: "14:32", text: "CTCP DL Tài chính Việt gửi offer" },
  { time: "13:45", text: "FiinGroup đặt câu hỏi" },
  { time: "11:28", text: "CIC Credit gửi offer" },
  { time: "09:15", text: "VietCredit xem RFQ" },
  { time: "08:00", text: "RFQ được đăng công khai" },
];

const tabs = ["Offers nhận được (8)", "Chi tiết yêu cầu", "Đàm phán", "Lịch sử hoạt động"];

const BuyerRfqDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Back */}
          <button
            onClick={() => navigate("/buyer/rfq")}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại Nhu cầu mua
          </button>

          {/* Header */}
          <Card className="p-5 bg-[hsl(var(--primary))] text-primary-foreground mb-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                  <Megaphone className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-xs opacity-80 font-mono">RFQ-2026-04-0148</span>
                    <Badge className="bg-[hsl(var(--info))]/20 text-[hsl(var(--info))] border-0 text-xs">
                      Đang mở
                    </Badge>
                    <Badge className="bg-[hsl(var(--success))]/20 text-[hsl(var(--success))] border-0 text-xs">
                      Công khai
                    </Badge>
                  </div>
                  <h1 className="text-xl font-bold">Cần dữ liệu giao dịch thẻ tín dụng 2023-2025</h1>
                  <div className="flex items-center gap-4 mt-1 text-sm opacity-70">
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      8 offers nhận được
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      Còn 10 ngày
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-3.5 h-3.5" />
                      Budget 2.500.000.000 đ
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Button size="sm" className="bg-[hsl(var(--success))] hover:bg-[hsl(var(--success))]/90 text-white gap-1">
                  <Eye className="w-4 h-4" />
                  Xem 8 offers
                </Button>
                <Button variant="outline" size="sm" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  Chỉnh sửa
                </Button>
                <Button variant="outline" size="sm" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  Đóng RFQ
                </Button>
              </div>
            </div>
          </Card>

          {/* Tabs */}
          <div className="flex items-center gap-1 mb-6 border-b">
            {tabs.map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === i
                    ? "border-[hsl(var(--primary))] text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Offers */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-foreground">Offers từ Sellers</h2>
                <select className="text-sm border rounded-md px-3 py-1.5 bg-background text-foreground">
                  <option>Điểm phù hợp (AI)</option>
                  <option>Giá thấp nhất</option>
                  <option>Thời gian bàn giao</option>
                  <option>Xếp hạng</option>
                </select>
              </div>

              <div className="space-y-4">
                {offers.map((offer) => (
                  <Card key={offer.id} className="overflow-hidden">
                    <div className="p-5">
                      {/* Seller info */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[hsl(var(--primary))] flex items-center justify-center">
                            <Building2 className="w-5 h-5 text-primary-foreground" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-semibold text-foreground">{offer.company}</h3>
                              <Badge className={`${offer.tierColor} border-0 text-xs`}>
                                {offer.tier}
                              </Badge>
                              {offer.featured && (
                                <Badge className="bg-destructive/10 text-destructive border-0 text-xs">
                                  🔥 Nổi bật
                                </Badge>
                              )}
                              {offer.aiSuggested && (
                                <Badge className="bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))] border-0 text-xs">
                                  ⭐ AI đề xuất
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                              <span className="flex items-center gap-0.5">
                                <Star className="w-3 h-3 text-[hsl(var(--warning))] fill-[hsl(var(--warning))]" />
                                {offer.rating}/5
                              </span>
                              <span>·</span>
                              <span className="text-[hsl(var(--success))]">AI Match: {offer.aiMatch}%</span>
                              <span>·</span>
                              <span>{offer.respondedAt}</span>
                            </div>
                          </div>
                        </div>
                        <Button variant="ghost" size="icon" className="text-destructive">
                          <XCircle className="w-5 h-5" />
                        </Button>
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <div className="bg-[hsl(var(--success))]/5 rounded-lg p-3">
                          <p className="text-xs text-muted-foreground">Giá chào</p>
                          <p className="font-bold text-[hsl(var(--success))] mt-0.5">{offer.price}</p>
                        </div>
                        <div className="bg-muted/50 rounded-lg p-3">
                          <p className="text-xs text-muted-foreground">Thời gian bàn giao</p>
                          <p className="font-bold text-foreground mt-0.5">{offer.deliveryDays}</p>
                        </div>
                        <div className="bg-muted/50 rounded-lg p-3">
                          <p className="text-xs text-muted-foreground">Cam kết SLA</p>
                          <p className="font-bold text-foreground mt-0.5">{offer.sla}</p>
                        </div>
                        <div className="bg-muted/50 rounded-lg p-3">
                          <p className="text-xs text-muted-foreground">Chất lượng DL</p>
                          <p className="font-bold text-foreground mt-0.5">{offer.qualityScore}</p>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="border-t grid grid-cols-3 divide-x">
                      <Button variant="ghost" className="rounded-none gap-1 py-3 text-sm text-muted-foreground hover:text-foreground">
                        Xem chi tiết chào giá
                      </Button>
                      <Button variant="ghost" className="rounded-none gap-1 py-3 text-sm text-muted-foreground hover:text-foreground">
                        <MessageSquare className="w-4 h-4" />
                        Đàm phán
                      </Button>
                      <Button className="rounded-none gap-1 py-3 text-sm bg-[hsl(var(--success))] text-white hover:bg-[hsl(var(--success))]/90">
                        <CheckCircle2 className="w-4 h-4" />
                        Chấp nhận
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* RFQ Summary */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                  <FileText className="w-4 h-4" />
                  Tóm tắt RFQ
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">Lĩnh vực</p>
                    <Badge className="bg-[hsl(var(--primary))] text-primary-foreground border-0 text-xs mt-1">
                      Tài chính
                    </Badge>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Mô tả</p>
                    <p className="text-foreground mt-0.5">
                      Cần bộ dữ liệu tất cả giao dịch thẻ tín dụng từ 2023-2025, bao gồm mã giao dịch, số tiền, ngành nghề merchant, thời gian, vị trí. Dùng để phân tích hành vi tiêu dùng và xây dựng model rủi ro.
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Volume</p>
                    <p className="font-semibold text-foreground mt-0.5 flex items-center gap-1">
                      <DollarSign className="w-3.5 h-3.5" />
                      ~50M giao dịch
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Ngân sách</p>
                    <p className="font-semibold text-[hsl(var(--success))] mt-0.5">
                      2.000.000.000 đ - 2.500.000.000 đ
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Hạn nhận offers</p>
                    <p className="font-semibold text-[hsl(var(--warning))] mt-0.5 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      15/04/2026 (còn 10 ngày)
                    </p>
                  </div>
                </div>
              </Card>

              {/* Quality Commitments */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                  <Shield className="w-4 h-4" />
                  Cam kết chất lượng
                </h3>
                <div className="space-y-2">
                  {qualityCommitments.map((c) => (
                    <div key={c} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-[hsl(var(--success))] shrink-0" />
                      <span className="text-foreground">{c}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Activity */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                  <Activity className="w-4 h-4" />
                  Hoạt động
                </h3>
                <div className="space-y-3">
                  {activityLog.map((a, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm">
                      <span className="text-xs text-muted-foreground font-mono w-12 shrink-0 mt-0.5">
                        {a.time}
                      </span>
                      <span className="text-foreground">{a.text}</span>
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

export default BuyerRfqDetail;
