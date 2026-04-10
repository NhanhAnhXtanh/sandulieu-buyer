import { useNavigate, useParams } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Megaphone, Save } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const categories = ["Tài chính", "Y tế", "Giao thông", "Giáo dục", "Nông nghiệp", "Bất động sản", "Năng lượng"];
const formats = ["API REST", "CSV", "JSON", "Parquet", "XML"];

// Mock data - in real app would fetch by id
const mockRfqData: Record<string, any> = {
  "1": {
    title: "Cần dữ liệu giao dịch thẻ tín dụng 2023-2025",
    description: "Cần bộ dữ liệu tất cả giao dịch thẻ tín dụng từ 2023-2025, bao gồm mã giao dịch, số tiền, ngành nghề merchant, thời gian, vị trí.",
    category: "Tài chính",
    volume: "~50 triệu giao dịch",
    format: "API REST",
    budgetMin: "2.000.000.000",
    budgetMax: "2.500.000.000",
    deadline: "2026-04-15",
    security: "PII phải được mask, mã hoá AES-256 khi truyền tải",
    sla: "Uptime ≥ 99,5%, Latency < 200ms",
  },
  "5": {
    title: "Dữ liệu logistics nội địa 2025",
    description: "Dữ liệu vận chuyển nội địa bao gồm tuyến đường, thời gian giao, chi phí.",
    category: "Giao thông",
    volume: "~10 triệu đơn hàng",
    format: "CSV",
    budgetMin: "300.000.000",
    budgetMax: "450.000.000",
    deadline: "2026-03-30",
    security: "",
    sla: "",
  },
};

const BuyerRfqEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const initial = mockRfqData[id || "1"] || mockRfqData["1"];
  const [form, setForm] = useState({ ...initial });

  const handleChange = (field: string, value: string) => {
    setForm((prev: any) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.title || !form.category || !form.budgetMin || !form.deadline) {
      toast.error("Vui lòng điền đầy đủ các trường bắt buộc");
      return;
    }
    toast.success("Đã cập nhật nhu cầu mua thành công!");
    navigate(`/buyer/rfq/${id}`);
  };

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          <button onClick={() => navigate(`/buyer/rfq/${id}`)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Quay lại chi tiết nhu cầu
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-[hsl(var(--primary))] flex items-center justify-center">
              <Megaphone className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Chỉnh sửa nhu cầu mua</h1>
              <p className="text-sm text-muted-foreground">Cập nhật thông tin yêu cầu dữ liệu</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl">
            <Card className="p-5">
              <h3 className="font-semibold text-foreground mb-4">Thông tin yêu cầu</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Tiêu đề <span className="text-destructive">*</span></label>
                  <Input value={form.title} onChange={e => handleChange("title", e.target.value)} />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Mô tả chi tiết</label>
                  <Textarea value={form.description} onChange={e => handleChange("description", e.target.value)} rows={4} />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Lĩnh vực <span className="text-destructive">*</span></label>
                  <Select value={form.category} onValueChange={v => handleChange("category", v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Volume yêu cầu</label>
                  <Input value={form.volume} onChange={e => handleChange("volume", e.target.value)} />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Định dạng mong muốn</label>
                  <Select value={form.format} onValueChange={v => handleChange("format", v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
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
                  <Input value={form.budgetMin} onChange={e => handleChange("budgetMin", e.target.value)} />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Ngân sách tối đa (VNĐ)</label>
                  <Input value={form.budgetMax} onChange={e => handleChange("budgetMax", e.target.value)} />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Hạn nhận chào giá <span className="text-destructive">*</span></label>
                  <Input type="date" value={form.deadline} onChange={e => handleChange("deadline", e.target.value)} />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Yêu cầu bảo mật</label>
                  <Textarea value={form.security} onChange={e => handleChange("security", e.target.value)} rows={2} />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Cam kết SLA</label>
                  <Input value={form.sla} onChange={e => handleChange("sla", e.target.value)} />
                </div>
              </div>
            </Card>
          </div>

          <div className="flex gap-3 mt-6 max-w-5xl justify-end">
            <Button variant="outline" onClick={() => navigate(`/buyer/rfq/${id}`)}>Hủy</Button>
            <Button onClick={handleSubmit}>
              <Save className="w-4 h-4 mr-1" />
              Lưu thay đổi
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerRfqEdit;
