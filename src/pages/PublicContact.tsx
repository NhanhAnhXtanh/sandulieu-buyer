import { useState } from "react";
import PublicLayout from "@/components/PublicLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, Building2, Headphones } from "lucide-react";
import { toast } from "sonner";

const contactChannels = [
  {
    icon: Phone,
    title: "Tổng đài hỗ trợ",
    primary: "1900 1095",
    secondary: "Miễn phí - Phục vụ 24/7",
    color: "text-[hsl(var(--info))]",
  },
  {
    icon: Mail,
    title: "Email",
    primary: "support@sandulieu.gov.vn",
    secondary: "Phản hồi trong 4 giờ làm việc",
    color: "text-[hsl(var(--success))]",
  },
  {
    icon: Headphones,
    title: "Hỗ trợ kỹ thuật",
    primary: "tech@sandulieu.gov.vn",
    secondary: "Cho lập trình viên & tích hợp API",
    color: "text-[hsl(var(--warning))]",
  },
  {
    icon: Building2,
    title: "Hợp tác & đối tác",
    primary: "partner@sandulieu.gov.vn",
    secondary: "Dành cho tổ chức cung cấp dữ liệu",
    color: "text-primary",
  },
];

const PublicContact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Vui lòng điền đủ Họ tên, Email và Nội dung");
      return;
    }
    toast.success("Đã gửi yêu cầu liên hệ! Chúng tôi sẽ phản hồi trong 24 giờ.");
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <PublicLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-2">
          <MessageSquare className="w-6 h-6 text-primary" />
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Liên hệ với chúng tôi</h1>
        </div>
        <p className="text-sm text-muted-foreground mb-8">Đội ngũ Sàn Dữ liệu Quốc gia luôn sẵn sàng hỗ trợ bạn</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {contactChannels.map((c) => {
            const Icon = c.icon;
            return (
              <Card key={c.title}>
                <CardContent className="p-5">
                  <div className={`w-10 h-10 rounded-lg bg-muted flex items-center justify-center mb-3 ${c.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{c.title}</h3>
                  <p className="text-sm text-foreground font-medium">{c.primary}</p>
                  <p className="text-xs text-muted-foreground mt-1">{c.secondary}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-foreground mb-1">Gửi yêu cầu liên hệ</h2>
              <p className="text-sm text-muted-foreground mb-5">Điền form bên dưới, chúng tôi sẽ phản hồi qua email trong vòng 24 giờ.</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Họ và tên *</Label>
                    <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nguyễn Văn A" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="email@example.com" />
                  </div>
                  <div>
                    <Label htmlFor="phone">Số điện thoại</Label>
                    <Input id="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="0987 654 321" />
                  </div>
                  <div>
                    <Label htmlFor="subject">Chủ đề</Label>
                    <Input id="subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Tư vấn dịch vụ / Hợp tác / Khác" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="message">Nội dung *</Label>
                  <Textarea id="message" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Mô tả chi tiết yêu cầu của bạn..." />
                </div>
                <Button type="submit" className="gap-2">
                  <Send className="w-4 h-4" /> Gửi yêu cầu
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-5">
              <div>
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" /> Văn phòng
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Trung tâm Dữ liệu Quốc gia<br />
                  Số 18 Nguyễn Du, Quận Hai Bà Trưng<br />
                  Hà Nội, Việt Nam
                </p>
              </div>

              <div className="border-t pt-5">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" /> Giờ làm việc
                </h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li className="flex justify-between"><span>Thứ 2 - Thứ 6</span><span className="text-foreground">8:00 - 17:30</span></li>
                  <li className="flex justify-between"><span>Thứ 7</span><span className="text-foreground">8:00 - 12:00</span></li>
                  <li className="flex justify-between"><span>Chủ nhật</span><span className="text-muted-foreground">Nghỉ</span></li>
                  <li className="flex justify-between mt-2 pt-2 border-t"><span>Tổng đài</span><span className="text-[hsl(var(--success))] font-medium">24/7</span></li>
                </ul>
              </div>

              <div className="border-t pt-5">
                <h3 className="font-semibold text-foreground mb-2">Mạng xã hội</h3>
                <p className="text-xs text-muted-foreground">Theo dõi cập nhật mới nhất tại các kênh chính thức của Sàn Dữ liệu Quốc gia.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PublicLayout>
  );
};

export default PublicContact;
