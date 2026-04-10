import { useState } from "react";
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
import { Search, X, Download, Eye, Calendar } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

interface Transaction {
  id: string;
  serviceId: string;
  serviceName: string;
  type: "api_call" | "download" | "query";
  method?: string;
  endpoint?: string;
  status: "success" | "error" | "timeout";
  latency: string;
  timestamp: string;
  cost: string;
}

const transactions: Transaction[] = [
  { id: "TX-001", serviceId: "DV-DC-001", serviceName: "VNeID Verification", type: "api_call", method: "POST", endpoint: "/v1/vneid/verify", status: "success", latency: "98ms", timestamp: "10/04/2026 14:32:05", cost: "180 đ" },
  { id: "TX-002", serviceId: "DV-DC-001", serviceName: "VNeID Verification", type: "api_call", method: "POST", endpoint: "/v1/vneid/verify", status: "success", latency: "112ms", timestamp: "10/04/2026 14:31:58", cost: "180 đ" },
  { id: "TX-003", serviceId: "DV-DC-001", serviceName: "VNeID Verification", type: "api_call", method: "POST", endpoint: "/v1/vneid/verify", status: "error", latency: "12ms", timestamp: "10/04/2026 14:31:30", cost: "0 đ" },
  { id: "TX-004", serviceId: "DV-TC-118", serviceName: "Tax Lookup Service", type: "api_call", method: "GET", endpoint: "/v1/tax/lookup", status: "success", latency: "245ms", timestamp: "10/04/2026 14:28:15", cost: "250 đ" },
  { id: "TX-005", serviceId: "DV-BHXH-007", serviceName: "BHXH Data Query", type: "query", status: "success", latency: "1.2s", timestamp: "10/04/2026 13:45:22", cost: "500 đ" },
  { id: "TX-006", serviceId: "DV-DN-042", serviceName: "Enterprise Data Export", type: "download", status: "success", latency: "3.5s", timestamp: "10/04/2026 12:15:08", cost: "1.200 đ" },
  { id: "TX-007", serviceId: "DV-DC-001", serviceName: "VNeID Verification", type: "api_call", method: "POST", endpoint: "/v1/vneid/verify", status: "timeout", latency: "30s", timestamp: "10/04/2026 11:58:42", cost: "0 đ" },
  { id: "TX-008", serviceId: "DV-GT-051", serviceName: "Traffic Realtime", type: "api_call", method: "GET", endpoint: "/v1/traffic/realtime", status: "success", latency: "156ms", timestamp: "09/04/2026 16:22:10", cost: "300 đ" },
];

const statusConfig: Record<string, { label: string; className: string }> = {
  success: { label: "Thành công", className: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-[hsl(var(--success))]/30" },
  error: { label: "Lỗi", className: "bg-destructive/10 text-destructive border-destructive/30" },
  timeout: { label: "Timeout", className: "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))] border-[hsl(var(--warning))]/30" },
};

const typeLabels: Record<string, string> = {
  api_call: "API Call",
  download: "Tải xuống",
  query: "Truy vấn",
};

const BuyerTransactionHistory = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const filtered = transactions.filter((tx) => {
    if (activeTab === "success" && tx.status !== "success") return false;
    if (activeTab === "error" && tx.status !== "error" && tx.status !== "timeout") return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return tx.serviceName.toLowerCase().includes(q) || tx.serviceId.toLowerCase().includes(q) || tx.id.toLowerCase().includes(q);
    }
    return true;
  });

  const totalCost = transactions.filter(t => t.status === "success").reduce((sum, t) => sum + parseInt(t.cost.replace(/[^\d]/g, "") || "0"), 0);

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Lịch sử giao dịch khai thác</h1>
              <p className="text-muted-foreground mt-1">Theo dõi toàn bộ lịch sử khai thác dịch vụ dữ liệu</p>
            </div>
            <Button variant="outline" className="gap-2" onClick={() => toast.success("Đã xuất file CSV")}>
              <Download className="w-4 h-4" /> Xuất dữ liệu
            </Button>
          </div>

          <div className="grid grid-cols-4 gap-4 mb-6">
            <Card className="p-4">
              <p className="text-xs text-muted-foreground">Tổng giao dịch</p>
              <p className="text-2xl font-bold text-foreground mt-1">{transactions.length}</p>
            </Card>
            <Card className="p-4">
              <p className="text-xs text-muted-foreground">Thành công</p>
              <p className="text-2xl font-bold text-[hsl(var(--success))] mt-1">{transactions.filter(t => t.status === "success").length}</p>
            </Card>
            <Card className="p-4">
              <p className="text-xs text-muted-foreground">Lỗi / Timeout</p>
              <p className="text-2xl font-bold text-destructive mt-1">{transactions.filter(t => t.status !== "success").length}</p>
            </Card>
            <Card className="p-4">
              <p className="text-xs text-muted-foreground">Chi phí phát sinh</p>
              <p className="text-2xl font-bold text-foreground mt-1">{totalCost.toLocaleString("vi-VN")} đ</p>
            </Card>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-4">
            <TabsList>
              <TabsTrigger value="all">Tất cả ({transactions.length})</TabsTrigger>
              <TabsTrigger value="success">Thành công ({transactions.filter(t => t.status === "success").length})</TabsTrigger>
              <TabsTrigger value="error">Lỗi ({transactions.filter(t => t.status !== "success").length})</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Tìm theo mã giao dịch, tên dịch vụ..." className="pl-9 pr-9" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              {searchQuery && <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>}
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="gap-1.5"><Calendar className="w-4 h-4" />Thời gian</Button>
              </PopoverTrigger>
              <PopoverContent className="w-72">
                <div className="space-y-3">
                  <div><Label className="text-xs">Từ ngày</Label><Input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="mt-1" /></div>
                  <div><Label className="text-xs">Đến ngày</Label><Input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="mt-1" /></div>
                  <Button size="sm" className="w-full" onClick={() => toast.success("Đã lọc")}>Áp dụng</Button>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mã GD</TableHead>
                  <TableHead>Dịch vụ</TableHead>
                  <TableHead>Loại</TableHead>
                  <TableHead>Endpoint</TableHead>
                  <TableHead>Trạng thái</TableHead>
                  <TableHead>Độ trễ</TableHead>
                  <TableHead>Chi phí</TableHead>
                  <TableHead>Thời gian</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((tx) => (
                  <TableRow key={tx.id}>
                    <TableCell className="font-mono text-xs text-muted-foreground">{tx.id}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-foreground text-sm">{tx.serviceName}</p>
                        <p className="text-xs text-muted-foreground">{tx.serviceId}</p>
                      </div>
                    </TableCell>
                    <TableCell><Badge variant="outline" className="text-xs">{typeLabels[tx.type]}</Badge></TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">{tx.method ? `${tx.method} ${tx.endpoint}` : "—"}</TableCell>
                    <TableCell><Badge variant="outline" className={statusConfig[tx.status].className}>{statusConfig[tx.status].label}</Badge></TableCell>
                    <TableCell className="text-sm text-muted-foreground">{tx.latency}</TableCell>
                    <TableCell className="text-sm font-medium text-foreground">{tx.cost}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{tx.timestamp}</TableCell>
                  </TableRow>
                ))}
                {filtered.length === 0 && (
                  <TableRow><TableCell colSpan={8} className="text-center py-8 text-muted-foreground">Không tìm thấy giao dịch nào</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default BuyerTransactionHistory;
