import { toast } from "sonner";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Key,
  Zap,
  Clock,
  ShieldCheck,
  Eye,
  Copy,
  RefreshCw,
  Trash2,
  Plus,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const statCards = [
  { label: "API keys đang hoạt động", value: "3", icon: Key, color: "text-[hsl(var(--info))]" },
  { label: "Lượt gọi hôm nay", value: "14.823", icon: Zap, color: "text-[hsl(var(--warning))]" },
  { label: "Rate limit", value: "10K/phút", icon: Clock, color: "text-[hsl(var(--foreground))]" },
  { label: "FAPI 2.0 enabled", value: "Có", icon: ShieldCheck, color: "text-[hsl(var(--success))]" },
];

const apiKeys = [
  {
    name: "Production KYC",
    prefix: "sdl_live_7f4a...",
    scope: "VNeID, Thuế, DN",
    calls30d: "124.580",
    created: "02/02/2026",
    status: "Hoạt động",
  },
  {
    name: "Staging Integration",
    prefix: "sdl_test_9b2e...",
    scope: "VNeID only",
    calls30d: "12.340",
    created: "15/02/2026",
    status: "Hoạt động",
  },
  {
    name: "Analytics Batch",
    prefix: "sdl_live_4c8d...",
    scope: "Tất cả (read-only)",
    calls30d: "89.120",
    created: "20/03/2026",
    status: "Hoạt động",
  },
  {
    name: "Legacy Backup",
    prefix: "sdl_live_1a3f...",
    scope: "VNeID, Thuế",
    calls30d: "0",
    created: "10/11/2025",
    status: "Đã thu hồi",
  },
];

const BuyerApiKeys = () => {
  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Title */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">API Keys & Token</h1>
              <p className="text-muted-foreground mt-1">
                Quản lý khóa truy cập, OAuth token và phạm vi quyền cho các dịch vụ
              </p>
            </div>
            <Button className="gap-2" onClick={() => toast.success("Đang tạo API Key mới...")}>
              <Plus className="w-4 h-4" />
              Tạo API Key mới
            </Button>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {statCards.map((card) => (
              <Card key={card.label} className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{card.label}</p>
                  <p className="text-2xl font-bold text-foreground mt-1">{card.value}</p>
                </div>
                <div className={`w-10 h-10 rounded-full bg-muted flex items-center justify-center ${card.color}`}>
                  <card.icon className="w-5 h-5" />
                </div>
              </Card>
            ))}
          </div>

          {/* API Keys Table */}
          <Card className="p-6">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-foreground">Danh sách API Keys</h2>
              <p className="text-sm text-muted-foreground">
                Tất cả keys được mã hóa AES-256 và tự động rotate mỗi 90 ngày
              </p>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>TÊN</TableHead>
                  <TableHead>PREFIX</TableHead>
                  <TableHead>PHẠM VI</TableHead>
                  <TableHead>LƯỢT GỌI (30 NGÀY)</TableHead>
                  <TableHead>NGÀY TẠO</TableHead>
                  <TableHead>TRẠNG THÁI</TableHead>
                  <TableHead>HÀNH ĐỘNG</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {apiKeys.map((key) => (
                  <TableRow key={key.name}>
                    <TableCell className="font-medium text-foreground">{key.name}</TableCell>
                    <TableCell className="text-muted-foreground font-mono text-sm">{key.prefix}</TableCell>
                    <TableCell className="text-muted-foreground">{key.scope}</TableCell>
                    <TableCell className="font-semibold text-foreground">{key.calls30d}</TableCell>
                    <TableCell className="text-muted-foreground">{key.created}</TableCell>
                    <TableCell>
                      <Badge
                        variant={key.status === "Hoạt động" ? "default" : "destructive"}
                        className={key.status === "Hoạt động" ? "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-0" : ""}
                      >
                        {key.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toast.info(`Hiển thị key: ${key.prefix}`)}>
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { navigator.clipboard.writeText(key.prefix); toast.success("Đã sao chép key vào clipboard"); }}>
                          <Copy className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toast.success(`Đang rotate key "${key.name}"...`)}>
                          <RefreshCw className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => toast.error(`Đã thu hồi key "${key.name}"`)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default BuyerApiKeys;
