import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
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
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Search, X, SlidersHorizontal, Eye, XCircle, Pencil, MoreHorizontal, Calendar } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface Registration {
  id: string;
  name: string;
  sandboxCode: string;
  datasetCode: string;
  usagePeriod: string;
  status: "pending" | "approved" | "rejected";
  registeredAt: string;
}

const registrations: Registration[] = [
  { id: "1", name: "Test KYC workflow với VNeID", sandboxCode: "SBX-2026-04-0142", datasetCode: "DV-DC-001", usagePeriod: "01/04 - 15/04/2026", status: "approved", registeredAt: "28/03/2026" },
  { id: "2", name: "Validate schema Tax Lookup", sandboxCode: "SBX-2026-04-0138", datasetCode: "DV-TC-118", usagePeriod: "05/04 - 20/04/2026", status: "approved", registeredAt: "02/04/2026" },
  { id: "3", name: "Integration test BHXH", sandboxCode: "SBX-2026-04-0129", datasetCode: "DV-BHXH-007", usagePeriod: "01/04 - 10/04/2026", status: "pending", registeredAt: "30/03/2026" },
  { id: "4", name: "Test giao thông realtime", sandboxCode: "SBX-2026-04-0145", datasetCode: "DV-GT-051", usagePeriod: "08/04 - 22/04/2026", status: "pending", registeredAt: "07/04/2026" },
  { id: "5", name: "Phân tích dữ liệu doanh nghiệp", sandboxCode: "SBX-2026-03-0110", datasetCode: "DV-DN-042", usagePeriod: "10/03 - 25/03/2026", status: "rejected", registeredAt: "08/03/2026" },
];

const statusConfig: Record<string, { label: string; className: string }> = {
  pending: { label: "Chờ duyệt", className: "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))] border-[hsl(var(--warning))]/30" },
  approved: { label: "Đã duyệt", className: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-[hsl(var(--success))]/30" },
  rejected: { label: "Từ chối", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

const BuyerSandboxRegistration = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [cancelOpen, setCancelOpen] = useState(false);
  const [selectedReg, setSelectedReg] = useState<Registration | null>(null);

  const getFiltered = () => {
    let filtered = registrations;
    if (activeTab === "pending") filtered = filtered.filter((r) => r.status === "pending");
    else if (activeTab === "approved") filtered = filtered.filter((r) => r.status === "approved");
    else if (activeTab === "rejected") filtered = filtered.filter((r) => r.status === "rejected");
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter((r) => r.name.toLowerCase().includes(q) || r.sandboxCode.toLowerCase().includes(q) || r.datasetCode.toLowerCase().includes(q));
    }
    return filtered;
  };

  const filtered = getFiltered();
  const counts = {
    pending: registrations.filter((r) => r.status === "pending").length,
    approved: registrations.filter((r) => r.status === "approved").length,
    rejected: registrations.filter((r) => r.status === "rejected").length,
    all: registrations.length,
  };

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Đăng ký sử dụng Sandbox</h1>
              <p className="text-muted-foreground mt-1">Quản lý các yêu cầu đăng ký sử dụng sandbox</p>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-4">
            <TabsList>
              <TabsTrigger value="pending">Chờ duyệt ({counts.pending})</TabsTrigger>
              <TabsTrigger value="approved">Đã duyệt ({counts.approved})</TabsTrigger>
              <TabsTrigger value="rejected">Từ chối ({counts.rejected})</TabsTrigger>
              <TabsTrigger value="all">Tất cả ({counts.all})</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Tìm theo tên, mã sandbox, tên/mã sản phẩm..." className="pl-9 pr-9" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="gap-1.5">
                  <Calendar className="w-4 h-4" />
                  Thời gian đăng ký
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-72">
                <div className="space-y-3">
                  <div>
                    <Label className="text-xs">Từ ngày</Label>
                    <Input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="mt-1" />
                  </div>
                  <div>
                    <Label className="text-xs">Đến ngày</Label>
                    <Input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="mt-1" />
                  </div>
                  <Button size="sm" className="w-full" onClick={() => toast.success("Đã lọc theo thời gian")}>Áp dụng</Button>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tên sandbox</TableHead>
                  <TableHead>Mã sandbox</TableHead>
                  <TableHead>Mã dataset</TableHead>
                  <TableHead>Thời gian sử dụng</TableHead>
                  <TableHead>Trạng thái</TableHead>
                  <TableHead>Thao tác</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((reg) => (
                  <TableRow key={reg.id}>
                    <TableCell className="font-medium text-foreground">{reg.name}</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">{reg.sandboxCode}</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">{reg.datasetCode}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{reg.usagePeriod}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={statusConfig[reg.status].className}>
                        {statusConfig[reg.status].label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => navigate(`/buyer/sandbox/${reg.sandboxCode}`)}>
                            <Eye className="w-4 h-4 mr-2" /> Xem chi tiết
                          </DropdownMenuItem>
                          {reg.status === "pending" && (
                            <DropdownMenuItem onClick={() => { setSelectedReg(reg); setCancelOpen(true); }} className="text-destructive">
                              <XCircle className="w-4 h-4 mr-2" /> Hủy đăng ký
                            </DropdownMenuItem>
                          )}
                          {reg.status === "rejected" && (
                            <DropdownMenuItem onClick={() => toast.info("Chỉnh sửa đăng ký " + reg.sandboxCode)}>
                              <Pencil className="w-4 h-4 mr-2" /> Chỉnh sửa
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">Không tìm thấy đăng ký nào</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Card>

          {/* Cancel Dialog */}
          <Dialog open={cancelOpen} onOpenChange={setCancelOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Hủy đăng ký sandbox</DialogTitle>
              </DialogHeader>
              <p className="text-sm text-muted-foreground">
                Bạn có chắc muốn hủy đăng ký <strong>{selectedReg?.name}</strong> ({selectedReg?.sandboxCode})?
              </p>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCancelOpen(false)}>Không</Button>
                <Button variant="destructive" onClick={() => { toast.success("Đã hủy đăng ký"); setCancelOpen(false); }}>
                  Xác nhận hủy
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
};

export default BuyerSandboxRegistration;
