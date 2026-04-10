import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { Search, X, Plus, Eye, Pencil } from "lucide-react";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface QualityRequest {
  id: string;
  serviceId: string;
  serviceName: string;
  serviceType: "package" | "api" | "analytics";
  provider: string;
  requestDate: string;
  status: "draft" | "submitted" | "reviewing" | "completed" | "rejected";
  result?: string;
}

const requests: QualityRequest[] = [
  { id: "TD-2026-001", serviceId: "DV-DC-001", serviceName: "VNeID Verification API", serviceType: "api", provider: "Bộ Công an", requestDate: "08/04/2026", status: "reviewing" },
  { id: "TD-2026-002", serviceId: "DV-TC-118", serviceName: "Tax Lookup Service", serviceType: "api", provider: "Tổng cục Thuế", requestDate: "05/04/2026", status: "completed", result: "Đạt - 92/100 điểm" },
  { id: "TD-2026-003", serviceId: "PKG-DN-005", serviceName: "Gói dữ liệu Doanh nghiệp Q1/2026", serviceType: "package", provider: "Bộ KH&ĐT", requestDate: "01/04/2026", status: "submitted" },
  { id: "TD-2026-004", serviceId: "ANA-GT-012", serviceName: "Phân tích lưu lượng giao thông", serviceType: "analytics", provider: "Bộ GTVT", requestDate: "28/03/2026", status: "completed", result: "Đạt - 88/100 điểm" },
  { id: "TD-2026-005", serviceId: "PKG-YT-008", serviceName: "Gói dữ liệu Y tế phía Nam", serviceType: "package", provider: "Bộ Y tế", requestDate: "20/03/2026", status: "rejected", result: "Không đạt - Dữ liệu chưa đầy đủ" },
  { id: "TD-2026-006", serviceId: "DV-BHXH-007", serviceName: "BHXH Data Query", serviceType: "api", provider: "BHXH Việt Nam", requestDate: "15/03/2026", status: "draft" },
];

const statusConfig: Record<string, { label: string; className: string }> = {
  draft: { label: "Bản nháp", className: "bg-muted text-muted-foreground border-muted" },
  submitted: { label: "Đã gửi", className: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))] border-[hsl(var(--info))]/30" },
  reviewing: { label: "Đang thẩm định", className: "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))] border-[hsl(var(--warning))]/30" },
  completed: { label: "Hoàn thành", className: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-[hsl(var(--success))]/30" },
  rejected: { label: "Không đạt", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

const typeLabels: Record<string, string> = {
  package: "Gói dữ liệu",
  api: "API",
  analytics: "Phân tích dữ liệu",
};

const BuyerQualityAssessment = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [createOpen, setCreateOpen] = useState(false);

  const filtered = requests.filter((r) => {
    if (activeTab !== "all" && r.status !== activeTab) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return r.serviceName.toLowerCase().includes(q) || r.id.toLowerCase().includes(q) || r.provider.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Thẩm định chất lượng dữ liệu</h1>
              <p className="text-muted-foreground mt-1">Đăng ký thẩm định chất lượng dữ liệu trước khi mua</p>
            </div>
            <Button className="gap-2" onClick={() => setCreateOpen(true)}>
              <Plus className="w-4 h-4" /> Đăng ký thẩm định
            </Button>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-4">
            <TabsList>
              <TabsTrigger value="all">Tất cả ({requests.length})</TabsTrigger>
              <TabsTrigger value="reviewing">Đang thẩm định ({requests.filter(r => r.status === "reviewing").length})</TabsTrigger>
              <TabsTrigger value="completed">Hoàn thành ({requests.filter(r => r.status === "completed").length})</TabsTrigger>
              <TabsTrigger value="rejected">Không đạt ({requests.filter(r => r.status === "rejected").length})</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Tìm theo tên dịch vụ, mã đăng ký..." className="pl-9 pr-9" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              {searchQuery && <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>}
            </div>
          </div>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mã đăng ký</TableHead>
                  <TableHead>Dịch vụ / Sản phẩm</TableHead>
                  <TableHead>Nhà cung cấp</TableHead>
                  <TableHead>Hình thức</TableHead>
                  <TableHead>Ngày đăng ký</TableHead>
                  <TableHead>Trạng thái</TableHead>
                  <TableHead>Kết quả</TableHead>
                  <TableHead>Thao tác</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-mono text-xs text-muted-foreground">{r.id}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-foreground text-sm">{r.serviceName}</p>
                        <p className="text-xs text-muted-foreground">{r.serviceId}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{r.provider}</TableCell>
                    <TableCell><Badge variant="outline" className="text-xs">{typeLabels[r.serviceType]}</Badge></TableCell>
                    <TableCell className="text-sm text-muted-foreground">{r.requestDate}</TableCell>
                    <TableCell><Badge variant="outline" className={statusConfig[r.status].className}>{statusConfig[r.status].label}</Badge></TableCell>
                    <TableCell className="text-sm text-muted-foreground max-w-[150px] truncate">{r.result || "—"}</TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toast.info("Xem chi tiết " + r.id)}>
                          <Eye className="w-4 h-4" />
                        </Button>
                        {(r.status === "draft") && (
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toast.info("Chỉnh sửa " + r.id)}>
                            <Pencil className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {filtered.length === 0 && (
                  <TableRow><TableCell colSpan={8} className="text-center py-8 text-muted-foreground">Không tìm thấy đăng ký nào</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </Card>

          {/* Create Dialog */}
          <Dialog open={createOpen} onOpenChange={setCreateOpen}>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Đăng ký thẩm định chất lượng dữ liệu</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Hình thức dữ liệu *</Label>
                  <Select>
                    <SelectTrigger className="mt-1.5"><SelectValue placeholder="Chọn hình thức" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="package">Gói dữ liệu</SelectItem>
                      <SelectItem value="api">Dịch vụ khai thác dữ liệu (API)</SelectItem>
                      <SelectItem value="analytics">Dịch vụ phân tích dữ liệu</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Dịch vụ / Sản phẩm cần thẩm định *</Label>
                  <Input placeholder="Nhập tên hoặc mã dịch vụ" className="mt-1.5" />
                </div>
                <div>
                  <Label>Nhà cung cấp *</Label>
                  <Input placeholder="Tên nhà cung cấp" className="mt-1.5" />
                </div>
                <div>
                  <Label>Mô tả yêu cầu thẩm định</Label>
                  <Textarea placeholder="Mô tả chi tiết yêu cầu thẩm định chất lượng..." className="mt-1.5" rows={3} />
                </div>
                <div>
                  <Label>Tiêu chí thẩm định</Label>
                  <Textarea placeholder="Tính đầy đủ, tính chính xác, tính kịp thời..." className="mt-1.5" rows={2} />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCreateOpen(false)}>Hủy</Button>
                <Button onClick={() => { toast.success("Đã gửi đăng ký thẩm định"); setCreateOpen(false); }}>Gửi đăng ký</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
};

export default BuyerQualityAssessment;
