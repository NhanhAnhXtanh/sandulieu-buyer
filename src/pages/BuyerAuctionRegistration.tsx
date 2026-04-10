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
import { Search, X, Eye, Trash2, Send } from "lucide-react";
import { toast } from "sonner";

interface AuctionReg {
  id: string;
  auctionId: string;
  auctionTitle: string;
  seller: string;
  registeredAt: string;
  depositAmount: string;
  depositStatus: "pending" | "paid" | "refunded";
  status: "draft" | "submitted" | "approved" | "rejected";
  auctionDate: string;
}

const registrations: AuctionReg[] = [
  { id: "DK-AUC-001", auctionId: "AUC-2026-0415", auctionTitle: "Dữ liệu quy hoạch đô thị TP.HCM 5 năm", seller: "Viện Quy hoạch Xây dựng", registeredAt: "07/04/2026", depositAmount: "50.000.000 đ", depositStatus: "paid", status: "approved", auctionDate: "05/04 - 15/04/2026" },
  { id: "DK-AUC-002", auctionId: "AUC-2026-0420", auctionTitle: "Dữ liệu giao dịch TMĐT Shopee/Lazada Q1/2026", seller: "CTCP Phân tích Dữ liệu Việt", registeredAt: "09/04/2026", depositAmount: "50.000.000 đ", depositStatus: "pending", status: "submitted", auctionDate: "12/04 - 19/04/2026" },
  { id: "DK-AUC-003", auctionId: "AUC-2026-0412", auctionTitle: "Bộ dữ liệu lịch sử giao dịch CK 2020-2025", seller: "CTCP Dữ liệu Tài chính Việt", registeredAt: "01/04/2026", depositAmount: "50.000.000 đ", depositStatus: "paid", status: "approved", auctionDate: "01/04 - 10/04/2026" },
  { id: "DK-AUC-004", auctionId: "AUC-2026-0401", auctionTitle: "Dữ liệu giao dịch thẻ tín dụng 2024-2025", seller: "Ngân hàng TMCP Á Châu", registeredAt: "10/03/2026", depositAmount: "100.000.000 đ", depositStatus: "refunded", status: "approved", auctionDate: "15/03 - 22/03/2026" },
  { id: "DK-AUC-005", auctionId: "AUC-2026-0425", auctionTitle: "Dữ liệu thị trường BĐS Hà Nội 2025", seller: "Bộ Xây dựng", registeredAt: "08/04/2026", depositAmount: "80.000.000 đ", depositStatus: "pending", status: "draft", auctionDate: "20/04 - 27/04/2026" },
  { id: "DK-AUC-006", auctionId: "AUC-2026-0418", auctionTitle: "Báo cáo tín dụng SME toàn quốc Q1/2026", seller: "CTCP Dữ liệu Tài chính Việt", registeredAt: "05/04/2026", depositAmount: "Không yêu cầu", depositStatus: "paid", status: "approved", auctionDate: "03/04 - 10/04/2026" },
];

const statusConfig: Record<string, { label: string; className: string }> = {
  draft: { label: "Bản nháp", className: "bg-muted text-muted-foreground" },
  submitted: { label: "Đã gửi", className: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))] border-[hsl(var(--info))]/30" },
  approved: { label: "Đã duyệt", className: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-[hsl(var(--success))]/30" },
  rejected: { label: "Từ chối", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

const depositStatusConfig: Record<string, { label: string; className: string }> = {
  pending: { label: "Chưa nộp", className: "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))] border-[hsl(var(--warning))]/30" },
  paid: { label: "Đã nộp", className: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-[hsl(var(--success))]/30" },
  refunded: { label: "Đã hoàn", className: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))] border-[hsl(var(--info))]/30" },
};

const BuyerAuctionRegistration = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedReg, setSelectedReg] = useState<AuctionReg | null>(null);

  const filtered = registrations.filter((r) => {
    if (activeTab !== "all" && r.status !== activeTab) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return r.auctionTitle.toLowerCase().includes(q) || r.id.toLowerCase().includes(q) || r.auctionId.toLowerCase().includes(q);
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
              <h1 className="text-2xl font-bold text-foreground">Đăng ký tham gia đấu giá</h1>
              <p className="text-muted-foreground mt-1">Quản lý các đơn đăng ký tham gia phiên đấu giá dữ liệu</p>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-4">
            <TabsList>
              <TabsTrigger value="all">Tất cả ({registrations.length})</TabsTrigger>
              <TabsTrigger value="draft">Bản nháp ({registrations.filter(r => r.status === "draft").length})</TabsTrigger>
              <TabsTrigger value="submitted">Đã gửi ({registrations.filter(r => r.status === "submitted").length})</TabsTrigger>
              <TabsTrigger value="approved">Đã duyệt ({registrations.filter(r => r.status === "approved").length})</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Tìm theo tên phiên, mã đăng ký..." className="pl-9 pr-9" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              {searchQuery && <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>}
            </div>
          </div>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mã đăng ký</TableHead>
                  <TableHead>Phiên đấu giá</TableHead>
                  <TableHead>Người bán</TableHead>
                  <TableHead>Thời gian đấu giá</TableHead>
                  <TableHead>Đặt cọc</TableHead>
                  <TableHead>TT đặt cọc</TableHead>
                  <TableHead>Trạng thái</TableHead>
                  <TableHead>Thao tác</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((reg) => (
                  <TableRow key={reg.id}>
                    <TableCell className="font-mono text-xs text-muted-foreground">{reg.id}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-foreground text-sm cursor-pointer hover:text-primary" onClick={() => navigate(`/buyer/auctions/${reg.auctionId}`)}>{reg.auctionTitle}</p>
                        <p className="text-xs text-muted-foreground">{reg.auctionId}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{reg.seller}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{reg.auctionDate}</TableCell>
                    <TableCell className="text-sm font-medium text-foreground">{reg.depositAmount}</TableCell>
                    <TableCell><Badge variant="outline" className={depositStatusConfig[reg.depositStatus].className}>{depositStatusConfig[reg.depositStatus].label}</Badge></TableCell>
                    <TableCell><Badge variant="outline" className={statusConfig[reg.status].className}>{statusConfig[reg.status].label}</Badge></TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => navigate(`/buyer/auctions/${reg.auctionId}`)}>
                          <Eye className="w-4 h-4" />
                        </Button>
                        {reg.status === "draft" && (
                          <>
                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toast.success("Đã gửi đăng ký " + reg.id)}>
                              <Send className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => { setSelectedReg(reg); setDeleteOpen(true); }}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                        {reg.status === "submitted" && (
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => { setSelectedReg(reg); setDeleteOpen(true); }}>
                            <Trash2 className="w-4 h-4" />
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

          <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Thu hồi / Xóa đăng ký</DialogTitle>
              </DialogHeader>
              <p className="text-sm text-muted-foreground">
                Bạn có chắc muốn {selectedReg?.status === "submitted" ? "thu hồi" : "xóa"} đăng ký <strong>{selectedReg?.id}</strong> cho phiên đấu giá "{selectedReg?.auctionTitle}"?
              </p>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDeleteOpen(false)}>Hủy</Button>
                <Button variant="destructive" onClick={() => { toast.success("Đã xử lý đăng ký"); setDeleteOpen(false); }}>Xác nhận</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
};

export default BuyerAuctionRegistration;
