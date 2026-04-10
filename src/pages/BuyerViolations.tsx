import { useState } from "react";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { Search, X, Eye, AlertTriangle } from "lucide-react";

interface Violation {
  id: string;
  subject: string;
  subjectType: "individual" | "organization";
  violationType: string;
  description: string;
  date: string;
  severity: "high" | "medium" | "low";
  status: "active" | "resolved";
}

const violations: Violation[] = [
  { id: "VP-2026-001", subject: "Công ty TNHH ABC Data", subjectType: "organization", violationType: "Vi phạm bảo mật dữ liệu", description: "Chia sẻ dữ liệu mua từ Sàn cho bên thứ ba mà không có sự đồng ý của nhà cung cấp.", date: "08/04/2026", severity: "high", status: "active" },
  { id: "VP-2026-002", subject: "Nguyễn Văn X", subjectType: "individual", violationType: "Sử dụng API sai mục đích", description: "Sử dụng API xác thực VNeID cho mục đích ngoài phạm vi đã đăng ký.", date: "05/04/2026", severity: "medium", status: "active" },
  { id: "VP-2026-003", subject: "CTCP DEF Solutions", subjectType: "organization", violationType: "Không thanh toán", description: "Quá hạn thanh toán phí dịch vụ 60 ngày, không phản hồi nhắc nhở.", date: "01/04/2026", severity: "high", status: "active" },
  { id: "VP-2025-015", subject: "Trần Thị Y", subjectType: "individual", violationType: "Tạo tài khoản giả", description: "Tạo nhiều tài khoản để lạm dụng quota dùng thử miễn phí.", date: "15/12/2025", severity: "medium", status: "resolved" },
  { id: "VP-2025-012", subject: "Công ty CP GHI Tech", subjectType: "organization", violationType: "Vi phạm điều khoản đấu giá", description: "Nâng giá ảo bằng tài khoản liên kết trong phiên đấu giá.", date: "01/11/2025", severity: "high", status: "resolved" },
];

const severityConfig: Record<string, { label: string; className: string }> = {
  high: { label: "Nghiêm trọng", className: "bg-destructive/10 text-destructive border-destructive/30" },
  medium: { label: "Trung bình", className: "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))] border-[hsl(var(--warning))]/30" },
  low: { label: "Nhẹ", className: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))] border-[hsl(var(--info))]/30" },
};

const BuyerViolations = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewOpen, setViewOpen] = useState(false);
  const [selected, setSelected] = useState<Violation | null>(null);

  const filtered = violations.filter((v) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return v.subject.toLowerCase().includes(q) || v.violationType.toLowerCase().includes(q) || v.id.toLowerCase().includes(q);
  });

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">Tra cứu vi phạm</h1>
            <p className="text-muted-foreground mt-1">Tra cứu danh sách cá nhân, tổ chức vi phạm trong lĩnh vực khai thác dịch vụ dữ liệu</p>
          </div>

          <div className="relative max-w-xl mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Tìm theo tên, mã vi phạm, loại vi phạm..." className="pl-9 pr-9" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            {searchQuery && <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>}
          </div>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mã VP</TableHead>
                  <TableHead>Đối tượng</TableHead>
                  <TableHead>Loại</TableHead>
                  <TableHead>Vi phạm</TableHead>
                  <TableHead>Ngày</TableHead>
                  <TableHead>Mức độ</TableHead>
                  <TableHead>Trạng thái</TableHead>
                  <TableHead>Thao tác</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((v) => (
                  <TableRow key={v.id}>
                    <TableCell className="font-mono text-xs text-muted-foreground">{v.id}</TableCell>
                    <TableCell className="font-medium text-foreground text-sm">{v.subject}</TableCell>
                    <TableCell><Badge variant="outline" className="text-xs">{v.subjectType === "individual" ? "Cá nhân" : "Tổ chức"}</Badge></TableCell>
                    <TableCell className="text-sm text-muted-foreground max-w-[200px] truncate">{v.violationType}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{v.date}</TableCell>
                    <TableCell><Badge variant="outline" className={severityConfig[v.severity].className}>{severityConfig[v.severity].label}</Badge></TableCell>
                    <TableCell>
                      <Badge variant="outline" className={v.status === "active" ? "bg-destructive/10 text-destructive" : "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]"}>
                        {v.status === "active" ? "Đang xử lý" : "Đã xử lý"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { setSelected(v); setViewOpen(true); }}>
                        <Eye className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {filtered.length === 0 && (
                  <TableRow><TableCell colSpan={8} className="text-center py-8 text-muted-foreground">Không tìm thấy vi phạm nào</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </Card>

          <Dialog open={viewOpen} onOpenChange={setViewOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-destructive" /> Chi tiết vi phạm</DialogTitle>
              </DialogHeader>
              {selected && (
                <div className="space-y-3 text-sm">
                  <div className="grid grid-cols-2 gap-3 p-4 bg-muted/50 rounded-lg">
                    <div><span className="text-muted-foreground">Mã vi phạm:</span> <span className="font-semibold text-foreground">{selected.id}</span></div>
                    <div><span className="text-muted-foreground">Ngày:</span> <span className="font-semibold text-foreground">{selected.date}</span></div>
                    <div><span className="text-muted-foreground">Đối tượng:</span> <span className="font-semibold text-foreground">{selected.subject}</span></div>
                    <div><span className="text-muted-foreground">Loại:</span> <Badge variant="outline" className="text-xs">{selected.subjectType === "individual" ? "Cá nhân" : "Tổ chức"}</Badge></div>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Loại vi phạm</p>
                    <p className="text-muted-foreground">{selected.violationType}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Mô tả chi tiết</p>
                    <p className="text-muted-foreground">{selected.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="outline" className={severityConfig[selected.severity].className}>{severityConfig[selected.severity].label}</Badge>
                    <Badge variant="outline" className={selected.status === "active" ? "bg-destructive/10 text-destructive" : "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]"}>
                      {selected.status === "active" ? "Đang xử lý" : "Đã xử lý"}
                    </Badge>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
};

export default BuyerViolations;
