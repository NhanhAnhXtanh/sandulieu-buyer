import { useParams, useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription,
} from "@/components/ui/dialog";
import {
  ArrowLeft, Megaphone, Users, Clock, DollarSign, Star, Building2,
  MessageSquare, CheckCircle2, XCircle, Calendar, FileText, Activity,
  ShoppingCart, AlertTriangle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Offer {
  id: string;
  company: string;
  rating: number;
  salesCount: number;
  aiMatch: number;
  respondedAt: string;
  price: string;
  deliveryDays: string;
  sla: string;
}

const offers: Offer[] = [
  { id: "1", company: "CTCP Dữ liệu Tài chính Việt", rating: 4.9, salesCount: 1240, aiMatch: 96, respondedAt: "Phản hồi 1 giờ trước", price: "1.180.000.000 đ", deliveryDays: "15 ngày", sla: "99,95%" },
  { id: "2", company: "FiinGroup Analytics", rating: 4.7, salesCount: 870, aiMatch: 92, respondedAt: "Phản hồi 3 giờ trước", price: "1.320.000.000 đ", deliveryDays: "20 ngày", sla: "99,9%" },
  { id: "3", company: "CIC Credit Vietnam", rating: 4.6, salesCount: 650, aiMatch: 88, respondedAt: "Phản hồi 5 giờ trước", price: "980.000.000 đ", deliveryDays: "25 ngày", sla: "99,5%" },
  { id: "4", company: "VietCredit Data", rating: 4.4, salesCount: 420, aiMatch: 82, respondedAt: "Phản hồi 1 ngày trước", price: "1.450.000.000 đ", deliveryDays: "30 ngày", sla: "99%" },
];

const allActivityLog = [
  { time: "14:32", text: "CTCP DL Tài chính Việt gửi offer", company: "CTCP Dữ liệu Tài chính Việt" },
  { time: "14:00", text: "Bạn xem offer từ FiinGroup", company: "FiinGroup Analytics" },
  { time: "13:45", text: "FiinGroup đặt câu hỏi về phạm vi dữ liệu", company: "FiinGroup Analytics" },
  { time: "11:28", text: "CIC Credit gửi offer", company: "CIC Credit Vietnam" },
  { time: "10:15", text: "Bạn gửi tin nhắn đàm phán với CTCP DL Tài chính Việt", company: "CTCP Dữ liệu Tài chính Việt" },
  { time: "09:15", text: "VietCredit Data xem RFQ", company: "VietCredit Data" },
  { time: "08:00", text: "RFQ được đăng", company: "" },
];

const negotiationMessages: Record<string, { from: string; time: string; text: string }[]> = {
  "1": [
    { from: "Bạn", time: "10:30", text: "Có thể giảm giá nếu ký hợp đồng 24 tháng không?" },
    { from: "CTCP Dữ liệu Tài chính Việt", time: "11:15", text: "Chúng tôi có thể giảm 10% cho hợp đồng 24 tháng." },
    { from: "Bạn", time: "11:45", text: "Vậy giá cuối cùng sẽ là bao nhiêu?" },
    { from: "CTCP Dữ liệu Tài chính Việt", time: "12:00", text: "1.062.000.000 đ cho 24 tháng, bao gồm hỗ trợ kỹ thuật." },
  ],
  "2": [
    { from: "Bạn", time: "13:00", text: "Dữ liệu có bao gồm merchant category không?" },
    { from: "FiinGroup Analytics", time: "13:45", text: "Có, chúng tôi cung cấp đầy đủ MCC codes." },
  ],
  "3": [
    { from: "CIC Credit Vietnam", time: "11:00", text: "Chúng tôi có thể bàn giao sớm hơn nếu giảm phạm vi." },
  ],
};

const tabList = ["Offers nhận được (8)", "Chi tiết yêu cầu", "Đàm phán", "Lịch sử hoạt động"];

const BuyerRfqDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const [sortBy, setSortBy] = useState("ai");
  const [showOfferDetail, setShowOfferDetail] = useState<string | null>(null);
  const [showNegotiation, setShowNegotiation] = useState<string | null>(null);
  const [selectedOfferId, setSelectedOfferId] = useState<string | null>(null);

  // Reject dialog
  const [rejectOpen, setRejectOpen] = useState(false);
  const [rejectOfferId, setRejectOfferId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  // Accept dialog
  const [acceptOpen, setAcceptOpen] = useState(false);
  const [acceptOfferId, setAcceptOfferId] = useState<string | null>(null);

  // Close RFQ dialog
  const [closeRfqOpen, setCloseRfqOpen] = useState(false);
  const [rfqStatus, setRfqStatus] = useState("Đang mở");

  // Mock: RFQ has 8 offers, none all-rejected => not editable by default
  // For demo: id "1" has active offers, id "3" has 0 offers (editable), id "5" expired + 0 offers
  const mockOfferCount = id === "3" || id === "5" ? 0 : 8;
  const mockAllRejected = id === "2";
  const canEditRfq = mockOfferCount === 0 || mockAllRejected;

  const handleReject = () => {
    const offer = offers.find(o => o.id === rejectOfferId);
    toast.success(`Đã từ chối chào giá từ ${offer?.company || ""}`);
    setRejectOpen(false);
    setRejectReason("");
    setRejectOfferId(null);
  };

  const handleAccept = () => {
    const offer = offers.find(o => o.id === acceptOfferId);
    toast.success(`Đã tạo đơn hàng với ${offer?.company || ""}`, { description: "Đơn hàng trạng thái: Đang xử lý" });
    setAcceptOpen(false);
    setAcceptOfferId(null);
    navigate("/buyer/orders/new-order");
  };

  const handleCloseRfq = () => {
    setRfqStatus("Đóng");
    setCloseRfqOpen(false);
    toast.success("Đã đóng RFQ thành công");
  };

  // Activity filtered by selected offer
  const filteredActivity = selectedOfferId
    ? allActivityLog.filter(a => a.company === offers.find(o => o.id === selectedOfferId)?.company || a.company === "")
    : allActivityLog;

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Back */}
          <button onClick={() => navigate("/buyer/rfq")} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors">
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
                    <Badge className={`border-0 text-xs ${rfqStatus === "Đóng" ? "bg-[hsl(var(--success))]/20 text-[hsl(var(--success))]" : "bg-[hsl(var(--info))]/20 text-[hsl(var(--info))]"}`}>
                      {rfqStatus}
                    </Badge>
                  </div>
                  <h1 className="text-xl font-bold">Cần dữ liệu giao dịch thẻ tín dụng 2023-2025</h1>
                  <div className="flex items-center gap-4 mt-1 text-sm opacity-70">
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />8 offers nhận được</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />Còn 10 ngày</span>
                    <span className="flex items-center gap-1"><DollarSign className="w-3.5 h-3.5" />Budget 2.500.000.000 đ</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                {canEditRfq && (
                  <Button size="sm" variant="outline" className="border-foreground/30 text-foreground bg-background hover:bg-muted" onClick={() => navigate(`/buyer/rfq/${id}/edit`)}>
                    Chỉnh sửa
                  </Button>
                )}
                <Button size="sm" variant="outline" className="border-foreground/30 text-foreground bg-background hover:bg-muted" onClick={() => setCloseRfqOpen(true)}>
                  Đóng RFQ
                </Button>
              </div>
            </div>
          </Card>

          {/* Tabs */}
          <div className="flex items-center gap-1 mb-6 border-b">
            {tabList.map((tab, i) => (
              <button key={tab} onClick={() => setActiveTab(i)} className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === i ? "border-[hsl(var(--primary))] text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
                {tab}
              </button>
            ))}
          </div>

          {/* Tab 0: Offers */}
          {activeTab === 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-foreground">Offers từ Sellers</h2>
                  <div className="relative">
                    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="text-sm border rounded-md px-3 py-1.5 bg-background text-foreground appearance-none pr-8 cursor-pointer">
                      <option value="ai">Điểm phù hợp (AI)</option>
                      <option value="price_asc">Giá thấp → cao</option>
                      <option value="price_desc">Giá cao → thấp</option>
                      <option value="rating">Đánh giá cao nhất</option>
                      <option value="recent">Phản hồi mới nhất</option>
                    </select>
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">▾</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {offers.map((offer) => (
                    <Card key={offer.id} className={`overflow-hidden cursor-pointer transition-all ${selectedOfferId === offer.id ? "ring-2 ring-[hsl(var(--primary))]" : ""}`} onClick={() => setSelectedOfferId(offer.id)}>
                      <div className="p-5">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-[hsl(var(--primary))] flex items-center justify-center">
                              <Building2 className="w-5 h-5 text-primary-foreground" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground">{offer.company}</h3>
                              <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                                <span className="flex items-center gap-0.5">
                                  <Star className="w-3 h-3 text-[hsl(var(--warning))] fill-[hsl(var(--warning))]" />
                                  {offer.rating}/5
                                </span>
                                <span>{offer.salesCount} lượt bán</span>
                                <span className="text-[hsl(var(--success))]">AI Match: {offer.aiMatch}%</span>
                                <span>{offer.respondedAt}</span>
                              </div>
                            </div>
                          </div>
                          <Button variant="ghost" size="icon" className="text-destructive" onClick={(e) => { e.stopPropagation(); setRejectOfferId(offer.id); setRejectOpen(true); }}>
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
                            <p className="text-xs text-muted-foreground">Điểm đánh giá</p>
                            <p className="font-bold text-foreground mt-0.5 flex items-center gap-1">
                              <Star className="w-3.5 h-3.5 text-[hsl(var(--warning))] fill-[hsl(var(--warning))]" />
                              {offer.rating}/5
                            </p>
                          </div>
                          <div className="bg-muted/50 rounded-lg p-3">
                            <p className="text-xs text-muted-foreground">Lượt bán</p>
                            <p className="font-bold text-foreground mt-0.5">{offer.salesCount}</p>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="border-t grid grid-cols-3 divide-x">
                        <Button variant="ghost" className="rounded-none gap-1 py-3 text-sm text-muted-foreground hover:text-foreground" onClick={(e) => { e.stopPropagation(); setShowOfferDetail(showOfferDetail === offer.id ? null : offer.id); }}>
                          Xem chi tiết chào giá
                        </Button>
                        <Button variant="ghost" className="rounded-none gap-1 py-3 text-sm text-muted-foreground hover:text-foreground" onClick={(e) => { e.stopPropagation(); setShowNegotiation(showNegotiation === offer.id ? null : offer.id); }}>
                          <MessageSquare className="w-4 h-4" />
                          Đàm phán
                        </Button>
                        <Button className="rounded-none gap-1 py-3 text-sm bg-[hsl(var(--success))] text-white hover:bg-[hsl(var(--success))]/90" onClick={(e) => { e.stopPropagation(); setAcceptOfferId(offer.id); setAcceptOpen(true); }}>
                          <CheckCircle2 className="w-4 h-4" />
                          Chấp nhận
                        </Button>
                      </div>

                      {showOfferDetail === offer.id && (
                        <div className="border-t p-5 bg-muted/30 space-y-3" onClick={e => e.stopPropagation()}>
                          <h4 className="font-semibold text-foreground text-sm">Chi tiết chào giá</h4>
                          <div className="grid grid-cols-2 gap-3 text-sm">
                            <div><p className="text-muted-foreground">Phạm vi dữ liệu</p><p className="text-foreground">Toàn bộ giao dịch thẻ tín dụng 2023-2025</p></div>
                            <div><p className="text-muted-foreground">Định dạng</p><p className="text-foreground">API REST + CSV bulk export</p></div>
                            <div><p className="text-muted-foreground">Tần suất cập nhật</p><p className="text-foreground">Hàng ngày (T+1)</p></div>
                            <div><p className="text-muted-foreground">Bảo mật</p><p className="text-foreground">PII đã mask, mã hoá AES-256</p></div>
                          </div>
                        </div>
                      )}

                      {showNegotiation === offer.id && (
                        <div className="border-t p-5 bg-muted/30 space-y-3" onClick={e => e.stopPropagation()}>
                          <h4 className="font-semibold text-foreground text-sm">Đàm phán với {offer.company}</h4>
                          <div className="space-y-2">
                            {(negotiationMessages[offer.id] || []).map((msg, i) => (
                              <div key={i} className={`rounded-lg p-3 text-sm ${msg.from === "Bạn" ? "bg-background" : "bg-[hsl(var(--info))]/5"}`}>
                                <p className="text-xs text-muted-foreground mb-1">{msg.from} · {msg.time}</p>
                                <p className="text-foreground">{msg.text}</p>
                              </div>
                            ))}
                            {!(negotiationMessages[offer.id]?.length) && (
                              <p className="text-sm text-muted-foreground">Chưa có tin nhắn đàm phán.</p>
                            )}
                          </div>
                          <div className="flex gap-2">
                            <input type="text" placeholder="Nhập tin nhắn..." className="flex-1 border rounded-md px-3 py-2 text-sm bg-background" />
                            <Button size="sm">Gửi</Button>
                          </div>
                        </div>
                      )}
                    </Card>
                  ))}
                </div>
              </div>

              {/* Right Sidebar */}
              <div className="space-y-6">
                <Card className="p-5">
                  <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                    <FileText className="w-4 h-4" />
                    Tóm tắt RFQ
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-xs text-muted-foreground">Lĩnh vực</p>
                      <Badge className="bg-[hsl(var(--primary))] text-primary-foreground border-0 text-xs mt-1">Tài chính</Badge>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Mô tả</p>
                      <p className="text-foreground mt-0.5">Cần bộ dữ liệu tất cả giao dịch thẻ tín dụng từ 2023-2025, bao gồm mã giao dịch, số tiền, ngành nghề merchant, thời gian, vị trí.</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Volume</p>
                      <p className="font-semibold text-foreground mt-0.5 flex items-center gap-1"><DollarSign className="w-3.5 h-3.5" />~50M giao dịch</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Ngân sách</p>
                      <p className="font-semibold text-[hsl(var(--success))] mt-0.5">2.000.000.000 đ - 2.500.000.000 đ</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Hạn nhận offers</p>
                      <p className="font-semibold text-[hsl(var(--warning))] mt-0.5 flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />15/04/2026 (còn 10 ngày)</p>
                    </div>
                  </div>
                </Card>

                {/* Activity - contextual */}
                <Card className="p-5">
                  <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                    <Activity className="w-4 h-4" />
                    Hoạt động
                    {selectedOfferId && (
                      <Badge variant="secondary" className="text-[10px] ml-1">
                        {offers.find(o => o.id === selectedOfferId)?.company}
                      </Badge>
                    )}
                  </h3>
                  {selectedOfferId && (
                    <button onClick={() => setSelectedOfferId(null)} className="text-xs text-[hsl(var(--info))] hover:underline mb-3">
                      Xem tất cả hoạt động
                    </button>
                  )}
                  <div className="space-y-3">
                    {filteredActivity.map((a, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm">
                        <span className="text-xs text-muted-foreground font-mono w-12 shrink-0 mt-0.5">{a.time}</span>
                        <span className="text-foreground">{a.text}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* Tab 1: Chi tiết yêu cầu */}
          {activeTab === 1 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Thông tin yêu cầu</h3>
                <div className="space-y-4 text-sm">
                  <div><p className="text-muted-foreground text-xs">Tiêu đề</p><p className="text-foreground font-medium">Cần dữ liệu giao dịch thẻ tín dụng 2023-2025</p></div>
                  <div><p className="text-muted-foreground text-xs">Mô tả chi tiết</p><p className="text-foreground">Cần bộ dữ liệu tất cả giao dịch thẻ tín dụng từ 2023-2025, bao gồm mã giao dịch, số tiền, ngành nghề merchant, thời gian, vị trí. Dùng để phân tích hành vi tiêu dùng và xây dựng model rủi ro tín dụng.</p></div>
                  <div><p className="text-muted-foreground text-xs">Lĩnh vực</p><Badge className="bg-[hsl(var(--primary))] text-primary-foreground border-0 text-xs mt-1">Tài chính</Badge></div>
                  <div><p className="text-muted-foreground text-xs">Volume yêu cầu</p><p className="text-foreground">~50 triệu giao dịch</p></div>
                  <div><p className="text-muted-foreground text-xs">Định dạng mong muốn</p><p className="text-foreground">API REST, CSV bulk export</p></div>
                </div>
              </Card>
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Điều kiện & Ngân sách</h3>
                <div className="space-y-4 text-sm">
                  <div><p className="text-muted-foreground text-xs">Ngân sách</p><p className="font-semibold text-[hsl(var(--success))]">2.000.000.000 đ - 2.500.000.000 đ</p></div>
                  <div><p className="text-muted-foreground text-xs">Hạn nhận offers</p><p className="font-semibold text-[hsl(var(--warning))]">15/04/2026</p></div>
                  <div><p className="text-muted-foreground text-xs">Yêu cầu bảo mật</p><p className="text-foreground">PII phải được mask, mã hoá AES-256 khi truyền tải</p></div>
                  <div><p className="text-muted-foreground text-xs">Cam kết SLA</p><p className="text-foreground">Uptime ≥ 99,5%, Latency &lt; 200ms</p></div>
                  <div><p className="text-muted-foreground text-xs">Ngày đăng</p><p className="text-foreground">05/04/2026</p></div>
                </div>
              </Card>
            </div>
          )}

          {/* Tab 2: Đàm phán (tổng hợp) */}
          {activeTab === 2 && (
            <div className="space-y-6">
              {offers.map(offer => {
                const msgs = negotiationMessages[offer.id] || [];
                return (
                  <Card key={offer.id} className="p-5">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-full bg-[hsl(var(--primary))] flex items-center justify-center">
                        <Building2 className="w-4 h-4 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground text-sm">{offer.company}</h3>
                        <p className="text-xs text-muted-foreground">{msgs.length} tin nhắn</p>
                      </div>
                    </div>
                    {msgs.length > 0 ? (
                      <div className="space-y-2 mb-3">
                        {msgs.map((msg, i) => (
                          <div key={i} className={`rounded-lg p-3 text-sm ${msg.from === "Bạn" ? "bg-muted/50" : "bg-[hsl(var(--info))]/5"}`}>
                            <p className="text-xs text-muted-foreground mb-1">{msg.from} · {msg.time}</p>
                            <p className="text-foreground">{msg.text}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground mb-3">Chưa có tin nhắn đàm phán.</p>
                    )}
                    <div className="flex gap-2">
                      <input type="text" placeholder="Nhập tin nhắn..." className="flex-1 border rounded-md px-3 py-2 text-sm bg-background" />
                      <Button size="sm">Gửi</Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}

          {/* Tab 3: Lịch sử hoạt động */}
          {activeTab === 3 && (
            <Card className="p-5">
              <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                <Activity className="w-4 h-4" />
                Toàn bộ lịch sử hoạt động
              </h3>
              <div className="space-y-4">
                {allActivityLog.map((a, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm">
                    <span className="text-xs text-muted-foreground font-mono w-14 shrink-0 mt-0.5">{a.time}</span>
                    <div className="flex-1">
                      <p className="text-foreground">{a.text}</p>
                      {a.company && <p className="text-xs text-muted-foreground mt-0.5">{a.company}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Reject Dialog */}
          <Dialog open={rejectOpen} onOpenChange={setRejectOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Từ chối chào giá</DialogTitle>
                <DialogDescription>
                  Bạn có chắc muốn từ chối chào giá từ {offers.find(o => o.id === rejectOfferId)?.company}?
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-3">
                <label className="text-sm text-muted-foreground">Lý do từ chối (không bắt buộc)</label>
                <Textarea placeholder="Nhập lý do từ chối..." value={rejectReason} onChange={e => setRejectReason(e.target.value)} rows={3} />
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setRejectOpen(false)}>Hủy</Button>
                <Button variant="destructive" onClick={handleReject}>Xác nhận từ chối</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Accept Dialog */}
          <Dialog open={acceptOpen} onOpenChange={setAcceptOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Tạo đơn hàng
                </DialogTitle>
                <DialogDescription>
                  Chấp nhận chào giá và tạo đơn hàng với {offers.find(o => o.id === acceptOfferId)?.company}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Nhà cung cấp</span><span className="font-medium text-foreground">{offers.find(o => o.id === acceptOfferId)?.company}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Giá chào</span><span className="font-bold text-[hsl(var(--success))]">{offers.find(o => o.id === acceptOfferId)?.price}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Thời gian bàn giao</span><span className="text-foreground">{offers.find(o => o.id === acceptOfferId)?.deliveryDays}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Trạng thái đơn hàng</span><Badge className="bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))] border-0">Đang xử lý</Badge></div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setAcceptOpen(false)}>Hủy</Button>
                <Button className="bg-[hsl(var(--success))] text-white hover:bg-[hsl(var(--success))]/90" onClick={handleAccept}>
                  <CheckCircle2 className="w-4 h-4 mr-1" />
                  Xác nhận tạo đơn
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Close RFQ Dialog */}
          <Dialog open={closeRfqOpen} onOpenChange={setCloseRfqOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-[hsl(var(--warning))]" />
                  Đóng RFQ
                </DialogTitle>
                <DialogDescription>
                  Bạn có chắc muốn đóng yêu cầu mua này? Sau khi đóng, bên bán sẽ không thể gửi thêm chào giá.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCloseRfqOpen(false)}>Hủy</Button>
                <Button variant="destructive" onClick={handleCloseRfq}>Xác nhận đóng</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
};

export default BuyerRfqDetail;
