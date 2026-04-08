import { useParams, useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  ArrowLeft, Clock, CheckCircle2, MessageSquare, Paperclip, Send, User, Headphones
} from "lucide-react";

const ticketData: Record<string, any> = {
  "TKT-2026-04-1284": {
    id: "TKT-2026-04-1284",
    title: "Lỗi timeout khi gọi /v1/vneid/verify",
    service: "DV-DC-001",
    priority: "Ưu tiên cao",
    status: "Đang xử lý",
    created: "08/04/2026 09:32",
    assignee: "Nguyễn Văn Hùng",
    description: "Khi gọi API /v1/vneid/verify với payload hợp lệ, response trả về timeout sau 30s. Đã thử 5 lần liên tiếp đều gặp lỗi tương tự. Environment: Production. API Key: ak_prod_xxx.",
    messages: [
      { sender: "Bạn", role: "user", time: "09:32", content: "Khi gọi API /v1/vneid/verify với payload hợp lệ, response trả về timeout sau 30s. Đã thử 5 lần liên tiếp." },
      { sender: "Nguyễn Văn Hùng", role: "support", time: "10:15", content: "Cảm ơn bạn đã báo cáo. Chúng tôi đã ghi nhận và đang kiểm tra hệ thống VNeID gateway. Bạn có thể cung cấp thêm request ID không?" },
      { sender: "Bạn", role: "user", time: "10:22", content: "Request IDs: req_abc123, req_def456, req_ghi789. Cả 3 đều timeout." },
    ],
  },
  "TKT-2026-04-1278": {
    id: "TKT-2026-04-1278",
    title: "Yêu cầu tăng hạn mức lên 200K calls/tháng",
    service: "DV-TC-118",
    priority: "Trung bình",
    status: "Chờ phản hồi",
    created: "07/04/2026 14:10",
    assignee: "Trần Thị Mai",
    description: "Hiện tại hạn mức là 100K calls/tháng, doanh nghiệp cần nâng lên 200K để đáp ứng nhu cầu mở rộng.",
    messages: [
      { sender: "Bạn", role: "user", time: "14:10", content: "Chúng tôi cần nâng hạn mức API từ 100K lên 200K calls/tháng cho dịch vụ DV-TC-118." },
    ],
  },
};

const BuyerSupportDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [reply, setReply] = useState("");

  const ticket = ticketData[id || ""] || ticketData["TKT-2026-04-1284"];

  const handleSend = () => {
    if (!reply.trim()) return;
    toast({ title: "Đã gửi phản hồi" });
    setReply("");
  };

  const priorityColor = (p: string) => {
    if (p === "Ưu tiên cao") return "bg-red-100 text-red-700";
    if (p === "Trung bình") return "bg-yellow-100 text-yellow-700";
    return "bg-gray-100 text-gray-600";
  };

  const statusColor = (s: string) => {
    if (s === "Đang xử lý") return "bg-blue-100 text-blue-700";
    if (s === "Chờ phản hồi") return "bg-orange-100 text-orange-700";
    return "bg-green-100 text-green-700";
  };

  return (
    <div className="flex min-h-screen w-full bg-muted/30">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col">
        <BuyerHeader />
        <main className="flex-1 p-6 space-y-6">
          {/* Back */}
          <Button variant="ghost" onClick={() => navigate("/buyer/support")} className="text-muted-foreground">
            <ArrowLeft className="h-4 w-4 mr-2" /> Quay lại danh sách ticket
          </Button>

          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-xl font-bold text-foreground">{ticket.title}</h1>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-mono text-muted-foreground">{ticket.id}</span>
                <Badge className={priorityColor(ticket.priority)}>{ticket.priority}</Badge>
                <Badge className={statusColor(ticket.status)}>{ticket.status}</Badge>
              </div>
            </div>
            {ticket.status !== "Đã giải quyết" && (
              <Button variant="outline" onClick={() => toast({ title: "Đã đóng ticket" })}>
                <CheckCircle2 className="h-4 w-4 mr-2" /> Đánh dấu đã giải quyết
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Conversation */}
            <div className="lg:col-span-2 space-y-4">
              <Card className="border">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Cuộc hội thoại</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {ticket.messages.map((msg: any, i: number) => (
                    <div key={i} className={`flex gap-3 ${msg.role === "user" ? "" : ""}`}>
                      <div className={`p-2 rounded-full h-fit ${msg.role === "user" ? "bg-primary/10 text-primary" : "bg-green-100 text-green-700"}`}>
                        {msg.role === "user" ? <User className="h-4 w-4" /> : <Headphones className="h-4 w-4" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-sm text-foreground">{msg.sender}</span>
                          <span className="text-xs text-muted-foreground">{msg.time}</span>
                        </div>
                        <div className={`p-3 rounded-lg text-sm ${msg.role === "user" ? "bg-muted" : "bg-green-50 border border-green-100"}`}>
                          {msg.content}
                        </div>
                      </div>
                    </div>
                  ))}

                  <Separator />

                  {/* Reply */}
                  <div className="space-y-3">
                    <Textarea
                      placeholder="Nhập phản hồi..."
                      value={reply}
                      onChange={(e) => setReply(e.target.value)}
                      rows={3}
                    />
                    <div className="flex items-center justify-between">
                      <Button variant="outline" size="sm">
                        <Paperclip className="h-4 w-4 mr-1" /> Đính kèm
                      </Button>
                      <Button onClick={handleSend}>
                        <Send className="h-4 w-4 mr-2" /> Gửi phản hồi
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Ticket info sidebar */}
            <div className="space-y-4">
              <Card className="border">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Thông tin ticket</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mã ticket</span>
                    <span className="font-mono font-medium text-foreground">{ticket.id}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Dịch vụ</span>
                    <span className="text-foreground">{ticket.service}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Ngày tạo</span>
                    <span className="text-foreground">{ticket.created}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Người xử lý</span>
                    <span className="text-foreground">{ticket.assignee}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Trạng thái</span>
                    <Badge className={statusColor(ticket.status)}>{ticket.status}</Badge>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Ưu tiên</span>
                    <Badge className={priorityColor(ticket.priority)}>{ticket.priority}</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="border">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Lịch sử trạng thái</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { time: "09:32", label: "Ticket được tạo", icon: Clock },
                      { time: "09:35", label: "Phân công xử lý", icon: User },
                      { time: "10:15", label: "Đang xử lý", icon: MessageSquare },
                    ].map((step, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="p-1.5 rounded-full bg-primary/10 text-primary mt-0.5">
                          <step.icon className="h-3.5 w-3.5" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{step.label}</p>
                          <p className="text-xs text-muted-foreground">{step.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerSupportDetail;
