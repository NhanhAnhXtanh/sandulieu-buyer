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
import { Search, X, Eye, FileText, Download } from "lucide-react";
import { toast } from "sonner";

interface Agreement {
  id: string;
  serviceId: string;
  serviceName: string;
  provider: string;
  type: string;
  startDate: string;
  endDate: string;
  status: "active" | "expired" | "pending" | "terminated";
  autoRenew: boolean;
}

const agreements: Agreement[] = [
  { id: "TT-2026-001", serviceId: "DV-DC-001", serviceName: "VNeID Verification API", provider: "Bộ Công an", type: "API Subscription", startDate: "15/08/2025", endDate: "15/08/2026", status: "active", autoRenew: true },
  { id: "TT-2026-002", serviceId: "DV-TC-118", serviceName: "Tax Lookup Service", provider: "Tổng cục Thuế", type: "API Subscription", startDate: "01/01/2026", endDate: "31/12/2026", status: "active", autoRenew: true },
  { id: "TT-2026-003", serviceId: "DV-BHXH-007", serviceName: "BHXH Data Query", provider: "Bảo hiểm Xã hội VN", type: "Data Package", startDate: "01/03/2026", endDate: "28/02/2027", status: "active", autoRenew: false },
  { id: "TT-2025-010", serviceId: "DV-DN-042", serviceName: "Enterprise Registration Data", provider: "Bộ KH&ĐT", type: "Data Package", startDate: "01/06/2025", endDate: "31/05/2026", status: "pending", autoRenew: false },
  { id: "TT-2025-005", serviceId: "DV-GD-015", serviceName: "Education Statistics", provider: "Bộ GD&ĐT", type: "Analytics", startDate: "01/01/2025", endDate: "31/12/2025", status: "expired", autoRenew: false },
  { id: "TT-2025-008", serviceId: "DV-YT-003", serviceName: "Healthcare Data API", provider: "Bộ Y tế", type: "API Subscription", startDate: "01/03/2025", endDate: "28/02/2026", status: "terminated", autoRenew: false },
];

const statusConfig: Record<string, { label: string; className: string }> = {
  active: { label: "Đang hiệu lực", className: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-[hsl(var(--success))]/30" },
  expired: { label: "Hết hạn", className: "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))] border-[hsl(var(--warning))]/30" },
  pending: { label: "Chờ ký", className: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))] border-[hsl(var(--info))]/30" },
  terminated: { label: "Đã chấm dứt", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

const BuyerServiceAgreements = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewOpen, setViewOpen] = useState(false);
  const [selectedAgreement, setSelectedAgreement] = useState<Agreement | null>(null);

  const filtered = agreements.filter((a) => {
    if (activeTab !== "all" && a.status !== activeTab) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return a.serviceName.toLowerCase().includes(q) || a.id.toLowerCase().includes(q) || a.provider.toLowerCase().includes(q);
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
              <h1 className="text-2xl font-bold text-foreground">Thỏa thuận sử dụng dịch vụ</h1>
              <p className="text-muted-foreground mt-1">Quản lý các thỏa thuận và hợp đồng sử dụng dịch vụ dữ liệu</p>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-4">
            <TabsList>
              <TabsTrigger value="all">Tất cả ({agreements.length})</TabsTrigger>
              <TabsTrigger value="active">Đang hiệu lực ({agreements.filter(a => a.status === "active").length})</TabsTrigger>
              <TabsTrigger value="pending">Chờ ký ({agreements.filter(a => a.status === "pending").length})</TabsTrigger>
              <TabsTrigger value="expired">Hết hạn ({agreements.filter(a => a.status === "expired").length})</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Tìm theo tên dịch vụ, mã thỏa thuận, nhà cung cấp..." className="pl-9 pr-9" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              {searchQuery && <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>}
            </div>
          </div>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mã thỏa thuận</TableHead>
                  <TableHead>Dịch vụ</TableHead>
                  <TableHead>Nhà cung cấp</TableHead>
                  <TableHead>Loại hình</TableHead>
                  <TableHead>Thời hạn</TableHead>
                  <TableHead>Trạng thái</TableHead>
                  <TableHead>Gia hạn tự động</TableHead>
                  <TableHead>Thao tác</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((ag) => (
                  <TableRow key={ag.id}>
                    <TableCell className="font-mono text-xs text-muted-foreground">{ag.id}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-foreground text-sm">{ag.serviceName}</p>
                        <p className="text-xs text-muted-foreground">{ag.serviceId}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{ag.provider}</TableCell>
                    <TableCell><Badge variant="outline" className="text-xs">{ag.type}</Badge></TableCell>
                    <TableCell className="text-xs text-muted-foreground">{ag.startDate} - {ag.endDate}</TableCell>
                    <TableCell><Badge variant="outline" className={statusConfig[ag.status].className}>{statusConfig[ag.status].label}</Badge></TableCell>
                    <TableCell className="text-sm">{ag.autoRenew ? <span className="text-[hsl(var(--success))]">Có</span> : <span className="text-muted-foreground">Không</span>}</TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { setSelectedAgreement(ag); setViewOpen(true); }}>
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toast.success("Đã tải thỏa thuận " + ag.id)}>
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {filtered.length === 0 && (
                  <TableRow><TableCell colSpan={8} className="text-center py-8 text-muted-foreground">Không tìm thấy thỏa thuận nào</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </Card>

          <Dialog open={viewOpen} onOpenChange={setViewOpen}>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Chi tiết thỏa thuận sử dụng dịch vụ</DialogTitle>
              </DialogHeader>
              {selectedAgreement && (
                <div className="space-y-4 text-sm">
                  <div className="grid grid-cols-2 gap-3 p-4 bg-muted/50 rounded-lg">
                    <div><span className="text-muted-foreground">Mã thỏa thuận:</span> <span className="font-semibold text-foreground">{selectedAgreement.id}</span></div>
                    <div><span className="text-muted-foreground">Dịch vụ:</span> <span className="font-semibold text-foreground">{selectedAgreement.serviceName}</span></div>
                    <div><span className="text-muted-foreground">Nhà cung cấp:</span> <span className="font-semibold text-foreground">{selectedAgreement.provider}</span></div>
                    <div><span className="text-muted-foreground">Trạng thái:</span> <Badge variant="outline" className={statusConfig[selectedAgreement.status].className}>{statusConfig[selectedAgreement.status].label}</Badge></div>
                    <div><span className="text-muted-foreground">Bắt đầu:</span> <span className="font-semibold text-foreground">{selectedAgreement.startDate}</span></div>
                    <div><span className="text-muted-foreground">Kết thúc:</span> <span className="font-semibold text-foreground">{selectedAgreement.endDate}</span></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Điều 1: Phạm vi sử dụng</h4>
                    <p className="text-muted-foreground">Bên sử dụng được cấp quyền truy cập và khai thác dịch vụ "{selectedAgreement.serviceName}" theo các điều khoản quy định trong thỏa thuận này.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Điều 2: Nghĩa vụ bảo mật</h4>
                    <p className="text-muted-foreground">Bên sử dụng cam kết bảo mật thông tin và dữ liệu được cung cấp, không chia sẻ cho bên thứ ba khi chưa có sự đồng ý bằng văn bản.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Điều 3: Chi phí và thanh toán</h4>
                    <p className="text-muted-foreground">Chi phí sử dụng dịch vụ được tính theo gói đã đăng ký. Thanh toán được thực hiện theo kỳ hạn đã thỏa thuận.</p>
                  </div>
                </div>
              )}
              <DialogFooter>
                <Button variant="outline" onClick={() => setViewOpen(false)}>Đóng</Button>
                <Button onClick={() => { toast.success("Đã tải thỏa thuận"); setViewOpen(false); }}>
                  <Download className="w-4 h-4 mr-2" /> Tải về PDF
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
};

export default BuyerServiceAgreements;
