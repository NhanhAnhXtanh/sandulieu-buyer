import { useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Megaphone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const categories = ["Tài chính", "Y tế", "Giao thông", "Giáo dục", "Nông nghiệp", "Bất động sản", "Năng lượng"];
const formats = ["API REST", "CSV", "JSON", "Parquet", "XML"];

const BuyerRfqCreate = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    volume: "",
    format: "",
    budgetMin: "",
    budgetMax: "",
    deadline: "",
    security: "",
    sla: "",
  });

  const handleChange = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.title || !form.category || !form.budgetMin || !form.deadline) {
      toast.error("Vui lòng điền đầy đủ các trường bắt buộc");
      return;
    }
    toast.success("Đã đăng nhu cầu mua thành công!");
    navigate("/buyer/rfq");
  };

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          <button onClick={() => navigate("/buyer/rfq")} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Quay lại Nhu cầu mua
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-[hsl(var(--primary))] flex items-center justify-center">
              <Megaphone className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Đăng nhu cầu mua mới</h1>
              <p className="text-sm text-muted-foreground">Đăng yêu cầu dữ liệu để bên bán chủ động chào giá</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl">
            <Card className="p-5">
              <h3 className="font-semibold text-foreground mb-4">Thông tin yêu cầu</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Tiêu đề <span className="text-destructive">*</span></label>
                  <Input placeholder="VD: Cần dữ liệu giao dịch thẻ tín dụng 2023-2025" value={form.title} onChange={e => handleChange("title", e.target.value)} />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Mô tả chi tiết</label>
                  <Textarea placeholder="Mô tả chi tiết nhu cầu dữ liệu, mục đích sử dụng..." value={form.description} onChange={e => handleChange("description", e.target.value)} rows={4} />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Lĩnh vực <span className="text-destructive">*</span></label>
                  <Select value={form.category} onValueChange={v => handleChange("category", v)}>
                    <SelectTrigger><SelectValue placeholder="Chọn lĩnh vực" /></SelectTrigger>
                    <SelectContent>
                      {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Volume yêu cầu</label>
                  <Input placeholder="VD: ~50 triệu giao dịch" value={form.volume} onChange={e => handleChange("volume", e.target.value)} />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Định dạng mong muốn</label>
                  <Select value={form.format} onValueChange={v => handleChange("format", v)}>
                    <SelectTrigger><SelectValue placeholder="Chọn định dạng" /></SelectTrigger>
                    <SelectContent>
                      {formats.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>

            <Card className="p-5">
              <h3 className="font-semibold text-foreground mb-4">Điều kiện & Ngân sách</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Ngân sách tối thiểu (VNĐ) <span className="text-destructive">*</span></label>
                  <Input placeholder="VD: 2.000.000.000" value={form.budgetMin} onChange={e => handleChange("budgetMin", e.target.value)} />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Ngân sách tối đa (VNĐ)</label>
                  <Input placeholder="VD: 2.500.000.000" value={form.budgetMax} onChange={e => handleChange("budgetMax", e.target.value)} />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Hạn nhận chào giá <span className="text-destructive">*</span></label>
                  <Input type="date" value={form.deadline} onChange={e => handleChange("deadline", e.target.value)} />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Yêu cầu bảo mật</label>
                  <Textarea placeholder="VD: PII phải được mask, mã hoá AES-256" value={form.security} onChange={e => handleChange("security", e.target.value)} rows={2} />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Cam kết SLA</label>
                  <Input placeholder="VD: Uptime ≥ 99,5%, Latency < 200ms" value={form.sla} onChange={e => handleChange("sla", e.target.value)} />
                </div>
              </div>
            </Card>
          </div>

          <div className="flex gap-3 mt-6 max-w-5xl justify-end">
            <Button variant="outline" onClick={() => navigate("/buyer/rfq")}>Hủy</Button>
            <Button onClick={handleSubmit}>
              <Megaphone className="w-4 h-4 mr-1" />
              Đăng nhu cầu
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerRfqCreate;
