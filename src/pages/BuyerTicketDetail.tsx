import { useState, useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger
} from "@/components/ui/alert-dialog";
import { ArrowLeft, Send, CheckCircle2, Plus, X, Tag as TagIcon, UserCheck, Paperclip } from "lucide-react";
import { ticketsSeed, TicketStatus } from "./BuyerTickets";
import { toast } from "sonner";

type Attachment = { name: string; size: number };
type Msg = { id: number; author: string; org?: string; role: "Bên mua" | "Bên bán"; date: string; content: string; attachments?: Attachment[] };

const initialMsgs: Msg[] = [
  { id: 1, author: "Nguyễn Văn Hùng", org: "VietinBank", role: "Bên mua", date: "05/05/2026 09:30", content: "Chào shop, mình gọi API /credit-score thấy trả về 500 với một số mã DN cụ thể (mã 0312345678). Nhờ shop hỗ trợ kiểm tra giúp." },
  { id: 2, author: "Trần Thị Mai", org: "Sàn Dữ liệu Việt", role: "Bên bán", date: "05/05/2026 10:15", content: "Cảm ơn anh đã phản hồi. Bên em đang kiểm tra và sẽ cập nhật trong vòng 24h ạ." },
];

const orgMembers = ["Trần Thị Mai", "Phạm Văn B", "Nguyễn Thị Hồng", "Lê Quốc Việt"];

const statusBadge: Record<TicketStatus, string> = {
  "Mới": "bg-info text-info-foreground",
  "Đang xử lý": "bg-warning text-warning-foreground",
  "Đóng": "bg-muted text-muted-foreground",
  "Chờ xác nhận GD": "bg-info text-info-foreground",
  "Tạo giao dịch": "bg-success text-success-foreground",
  "Từ chối": "bg-destructive text-destructive-foreground",
  "Hết hạn": "bg-muted text-muted-foreground",
};

const BuyerTicketDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const ticket = ticketsSeed.find(t => t.id === id) || ticketsSeed[0];

  const [status, setStatus] = useState<TicketStatus>(ticket.status);
  const [msgs, setMsgs] = useState<Msg[]>(initialMsgs);
  const [reply, setReply] = useState("");
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);
  const [priority, setPriority] = useState(ticket.priority);
  const [category, setCategory] = useState(ticket.category);
  const [assignee, setAssignee] = useState(ticket.assignee === "Chưa phân công" ? "" : ticket.assignee);
  const [tags, setTags] = useState<string[]>(["Quan trọng"]);
  const [newTag, setNewTag] = useState("");

  const closed = status === "Đóng" || status === "Hết hạn" || status === "Từ chối";
  const readonly = closed;

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    setAttachments(prev => [...prev, ...Array.from(files).map(f => ({ name: f.name, size: f.size }))]);
  };

  const handleSend = () => {
    if (!reply.trim() && attachments.length === 0) return;
    setMsgs(prev => [...prev, {
      id: Date.now(), author: "Nguyễn Văn An", org: "Công ty TNHH FinTech", role: "Bên mua",
      date: new Date().toLocaleString("vi-VN"), content: reply.trim(),
      attachments: attachments.length ? attachments : undefined,
    }]);
    setReply("");
    setAttachments([]);
    if (status === "Mới") setStatus("Đang xử lý");
    toast.success("Đã gửi phản hồi");
  };

  const handleClose = () => {
    setStatus("Đóng");
    toast.success("Đã đóng ticket");
  };

  const addTag = () => {
    const t = newTag.trim();
    if (!t || tags.includes(t)) return;
    setTags(prev => [...prev, t]);
    setNewTag("");
  };

  return (
    <div className="flex min-h-screen bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col">
        <BuyerHeader />
        <main className="flex-1 p-6 space-y-6">
          <button onClick={() => navigate("/buyer/tickets")} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4" /> Quay lại danh sách ticket
          </button>

          <Card>
            <CardHeader className="flex-row items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span className="font-mono font-semibold text-info">{ticket.id}</span>
                  <Badge className={statusBadge[status]}>{status}</Badge>
                  <Badge variant="outline">{priority}</Badge>
                  <Badge variant="outline">{category}</Badge>
                </div>
                <CardTitle className="text-xl">
                  <Link to={`/buyer/products/${ticket.productId}`} className="text-info hover:underline">{ticket.product}</Link>
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">Yêu cầu bởi <span className="font-medium">{ticket.requester}</span> · {ticket.requestDate}</p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {!readonly && (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="outline" className="gap-2">
                        <CheckCircle2 className="w-4 h-4" /> Đóng ticket
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Xác nhận đóng ticket?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Sau khi đóng, ticket sẽ chuyển sang chế độ chỉ xem và không thể phản hồi thêm.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Hủy</AlertDialogCancel>
                        <AlertDialogAction onClick={handleClose}>Đóng ticket</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
              </div>
            </CardHeader>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader><CardTitle className="text-lg">Trao đổi</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                {msgs.map(m => (
                  <div key={m.id} className={`p-3 rounded-lg border-l-4 ${m.role === "Bên mua" ? "border-info bg-info/5" : "border-muted bg-muted/30"}`}>
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-semibold">
                        {m.author}
                        {m.org && <span className="text-xs font-normal text-muted-foreground"> · {m.org}</span>}
                        <span className="text-xs font-normal text-muted-foreground"> · {m.role}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">{m.date}</p>
                    </div>
                    <p className="text-sm whitespace-pre-wrap">{m.content}</p>
                    {m.attachments && m.attachments.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {m.attachments.map((a, i) => (
                          <Badge key={i} variant="outline" className="gap-1 font-normal">
                            <Paperclip className="w-3 h-3" /> {a.name}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                {!readonly && (
                  <div className="space-y-2 pt-3 border-t">
                    <Label>Phản hồi</Label>
                    <Textarea rows={3} value={reply} onChange={e => setReply(e.target.value)} placeholder="Nhập nội dung phản hồi..." />
                    {attachments.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {attachments.map((a, i) => (
                          <Badge key={i} variant="outline" className="gap-1 font-normal">
                            <Paperclip className="w-3 h-3" /> {a.name}
                            <button onClick={() => setAttachments(prev => prev.filter((_, idx) => idx !== i))}><X className="w-3 h-3" /></button>
                          </Badge>
                        ))}
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <input ref={fileRef} type="file" multiple className="hidden" onChange={e => { handleFiles(e.target.files); if (fileRef.current) fileRef.current.value = ""; }} />
                      <Button variant="outline" className="gap-2" onClick={() => fileRef.current?.click()}>
                        <Paperclip className="w-4 h-4" /> Đính kèm
                      </Button>
                      <Button onClick={handleSend} className="gap-2"><Send className="w-4 h-4" /> Gửi phản hồi</Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Card>
                <CardHeader><CardTitle className="text-base flex items-center gap-2"><UserCheck className="w-4 h-4" /> Phân công</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <Label className="text-xs">Người xử lý</Label>
                    <Select value={assignee} onValueChange={setAssignee} disabled={readonly}>
                      <SelectTrigger><SelectValue placeholder="Chọn thành viên" /></SelectTrigger>
                      <SelectContent>
                        {orgMembers.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle className="text-base flex items-center gap-2"><TagIcon className="w-4 h-4" /> Tag & Phân loại</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <Label className="text-xs">Độ ưu tiên</Label>
                    <Select value={priority} onValueChange={(v) => setPriority(v as typeof priority)} disabled={readonly}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {["Thấp", "Trung bình", "Cao", "Khẩn cấp"].map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-xs">Phân loại</Label>
                    <Select value={category} onValueChange={setCategory} disabled={readonly}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {["Hỗ trợ kỹ thuật", "Lỗi dữ liệu", "Yêu cầu tính năng", "Tư vấn sử dụng", "Khác"].map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-xs">Tag tùy chỉnh</Label>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {tags.map(t => (
                        <Badge key={t} variant="outline" className="gap-1">
                          {t}
                          {!readonly && <button onClick={() => setTags(prev => prev.filter(x => x !== t))}><X className="w-3 h-3" /></button>}
                        </Badge>
                      ))}
                    </div>
                    {!readonly && (
                      <div className="flex gap-2">
                        <Input value={newTag} onChange={e => setNewTag(e.target.value)} placeholder="Thêm tag mới..." onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addTag())} />
                        <Button size="icon" variant="outline" onClick={addTag}><Plus className="w-4 h-4" /></Button>
                      </div>
                    )}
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

export default BuyerTicketDetail;
