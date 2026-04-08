import { useState } from "react";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import {
  Clock, CheckCircle2, MessageSquare, HelpCircle, Plus, Search,
  Phone, Mail, Star, Send, FileText
} from "lucide-react";

const tickets = [
  {
    id: "TKT-2026-04-1284",
    title: "Lỗi timeout khi gọi /v1/vneid/verify",
    service: "DV-DC-001",
    priority: "Ưu tiên cao",
    status: "Đang xử lý",
    created: "2 giờ trước",
    replies: 3,
    icon: "pending",
  },
  {
    id: "TKT-2026-04-1278",
    title: "Yêu cầu tăng hạn mức lên 200K calls/tháng",
    service: "DV-TC-118",
    priority: "Trung bình",
    status: "Chờ phản hồi",
    created: "8 giờ trước",
    replies: 1,
    icon: "pending",
  },
  {
    id: "TKT-2026-04-1265",
    title: "Khiếu nại chất lượng dữ liệu doanh nghiệp",
    service: "DV-DN-042",
    priority: "Ưu tiên cao",
    status: "Đã giải quyết",
    created: "2 ngày trước",
    replies: 8,
    icon: "resolved",
  },
  {
    id: "TKT-2026-04-1258",
    title: "Hướng dẫn tích hợp OAuth 2.0",
    service: "General",
    priority: "Thấp",
    status: "Đã giải quyết",
    created: "3 ngày trước",
    replies: 5,
    icon: "resolved",
  },
  {
    id: "TKT-2026-04-1242",
    title: "Xin cấp API key cho môi trường production",
    service: "General",
    priority: "Trung bình",
    status: "Đã giải quyết",
    created: "5 ngày trước",
    replies: 4,
    icon: "resolved",
  },
];

const faqs = [
  "Cách tạo API Key?",
  "Hạn mức hết làm sao?",
  "Lỗi 429 là gì?",
  "Cách thu hồi consent?",
];

const priorityColor = (p: string) => {
  if (p === "Ưu tiên cao") return "bg-red-100 text-red-700 border-red-200";
  if (p === "Trung bình") return "bg-yellow-100 text-yellow-700 border-yellow-200";
  return "bg-gray-100 text-gray-600 border-gray-200";
};

const statusColor = (s: string) => {
  if (s === "Đang xử lý") return "bg-blue-100 text-blue-700 border-blue-200";
  if (s === "Chờ phản hồi") return "bg-orange-100 text-orange-700 border-orange-200";
  return "bg-green-100 text-green-700 border-green-200";
};

const BuyerSupport = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [showNewTicket, setShowNewTicket] = useState(false);
  const [quickType, setQuickType] = useState("");
  const [quickTitle, setQuickTitle] = useState("");
  const [quickDesc, setQuickDesc] = useState("");

  const filtered = tickets.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.id.toLowerCase().includes(search.toLowerCase())
  );

  const handleQuickSubmit = () => {
    if (!quickTitle.trim()) {
      toast({ title: "Vui lòng nhập tiêu đề", variant: "destructive" });
      return;
    }
    toast({ title: "Đã gửi ticket thành công!", description: `Ticket mới đã được tạo cho: ${quickTitle}` });
    setQuickType("");
    setQuickTitle("");
    setQuickDesc("");
  };

  const statCards = [
    { label: "Ticket đang mở", value: "2", icon: Clock, color: "text-yellow-600" },
    { label: "Đã giải quyết", value: "48", icon: CheckCircle2, color: "text-green-600" },
    { label: "Thời gian phản hồi TB", value: "1h 24m", icon: MessageSquare, color: "text-blue-600" },
    { label: "Mức độ hài lòng", value: "4,8 ★", icon: HelpCircle, color: "text-amber-500" },
  ];

  return (
    <div className="flex min-h-screen w-full bg-muted/30">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col">
        <BuyerHeader />
        <main className="flex-1 p-6 space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Hỗ trợ & Khiếu nại</h1>
              <p className="text-muted-foreground mt-1">
                Tạo yêu cầu hỗ trợ kỹ thuật, khiếu nại chất lượng dữ liệu và trò chuyện trực tiếp với Cán bộ sàn
              </p>
            </div>
            <Button onClick={() => setShowNewTicket(true)} className="bg-primary text-primary-foreground">
              <Plus className="h-4 w-4 mr-2" /> Tạo ticket mới
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {statCards.map((s) => (
              <Card key={s.label} className="border">
                <CardContent className="p-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{s.label}</p>
                    <p className="text-2xl font-bold text-foreground mt-1">{s.value}</p>
                  </div>
                  <s.icon className={`h-6 w-6 ${s.color}`} />
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Ticket list */}
            <div className="lg:col-span-2">
              <Card className="border">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold">Danh sách ticket</CardTitle>
                    <div className="relative w-64">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Tìm ticket..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-9"
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {filtered.map((t) => (
                    <div
                      key={t.id}
                      className="border rounded-lg p-4 hover:bg-accent/30 cursor-pointer transition-colors"
                      onClick={() => navigate(`/buyer/support/${t.id}`)}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`mt-1 p-2 rounded-full ${t.icon === "resolved" ? "bg-green-50 text-green-600" : "bg-muted text-muted-foreground"}`}>
                          {t.icon === "resolved" ? <CheckCircle2 className="h-5 w-5" /> : <MessageSquare className="h-5 w-5" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="text-xs text-muted-foreground font-mono">{t.id}</span>
                            <Badge variant="outline" className={`text-xs ${priorityColor(t.priority)}`}>{t.priority}</Badge>
                            <Badge variant="outline" className={`text-xs ${statusColor(t.status)}`}>{t.status}</Badge>
                          </div>
                          <p className="font-semibold text-foreground">{t.title}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Dịch vụ: {t.service} · Tạo {t.created} · {t.replies} phản hồi
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick contact */}
              <Card className="border">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-semibold">Liên hệ nhanh</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-full bg-primary text-primary-foreground">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-foreground">Hotline 24/7</p>
                      <p className="text-sm text-muted-foreground">1900 0368</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-full bg-green-600 text-white">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-foreground">Email hỗ trợ</p>
                      <p className="text-sm text-muted-foreground">support@sdl.gov.vn</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-full bg-primary text-primary-foreground">
                      <MessageSquare className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-foreground">Chat trực tuyến</p>
                      <p className="text-sm text-green-600 flex items-center gap-1">
                        <span className="inline-block w-2 h-2 rounded-full bg-green-500" /> Đang hoạt động
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick ticket form */}
              <Card className="border">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-semibold">Tạo ticket nhanh</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Select value={quickType} onValueChange={setQuickType}>
                    <SelectTrigger><SelectValue placeholder="Loại vấn đề..." /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="technical">Lỗi kỹ thuật</SelectItem>
                      <SelectItem value="billing">Thanh toán</SelectItem>
                      <SelectItem value="data">Chất lượng dữ liệu</SelectItem>
                      <SelectItem value="other">Khác</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input placeholder="Tiêu đề ngắn gọn..." value={quickTitle} onChange={(e) => setQuickTitle(e.target.value)} />
                  <Textarea placeholder="Mô tả chi tiết vấn đề..." value={quickDesc} onChange={(e) => setQuickDesc(e.target.value)} rows={4} />
                  <Button className="w-full bg-primary text-primary-foreground" onClick={handleQuickSubmit}>
                    <Send className="h-4 w-4 mr-2" /> Gửi ticket
                  </Button>
                </CardContent>
              </Card>

              {/* FAQ */}
              <Card className="border">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-semibold">FAQ phổ biến</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {faqs.map((f) => (
                    <button key={f} className="flex items-center gap-2 text-sm text-primary hover:underline w-full text-left">
                      <FileText className="h-4 w-4 flex-shrink-0" /> {f}
                    </button>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* New ticket dialog */}
          <Dialog open={showNewTicket} onOpenChange={setShowNewTicket}>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Tạo ticket hỗ trợ mới</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Loại vấn đề</Label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Chọn loại..." /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="technical">Lỗi kỹ thuật</SelectItem>
                      <SelectItem value="billing">Thanh toán</SelectItem>
                      <SelectItem value="data">Chất lượng dữ liệu</SelectItem>
                      <SelectItem value="account">Tài khoản</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Mức độ ưu tiên</Label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Chọn mức độ..." /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">Ưu tiên cao</SelectItem>
                      <SelectItem value="medium">Trung bình</SelectItem>
                      <SelectItem value="low">Thấp</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Dịch vụ liên quan</Label>
                  <Input placeholder="Mã dịch vụ hoặc tên..." />
                </div>
                <div>
                  <Label>Tiêu đề</Label>
                  <Input placeholder="Mô tả ngắn gọn vấn đề..." />
                </div>
                <div>
                  <Label>Nội dung chi tiết</Label>
                  <Textarea placeholder="Mô tả chi tiết vấn đề gặp phải..." rows={5} />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowNewTicket(false)}>Hủy</Button>
                <Button onClick={() => { setShowNewTicket(false); toast({ title: "Đã tạo ticket mới!" }); }}>
                  Gửi ticket
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
};

export default BuyerSupport;
