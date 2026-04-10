import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  FileText,
  CheckCircle2,
  Clock,
  DollarSign,
  Eye,
  Download,
  Printer,
  Search,
  X,
  CreditCard,
} from "lucide-react";
import { useState } from "react";

const statCards = [
  { label: "Tổng đơn hàng", value: "248", icon: FileText, color: "text-[hsl(var(--info))]" },
  { label: "Hoàn tất tháng này", value: "42", icon: CheckCircle2, color: "text-[hsl(var(--success))]" },
  { label: "Đang xử lý", value: "5", icon: Clock, color: "text-[hsl(var(--warning))]" },
  { label: "Tổng chi 2026", value: "284.500.000 đ", icon: DollarSign, color: "text-[hsl(var(--info))]" },
];

type OrderStatus = "Hoàn tất" | "Đang bàn giao" | "Đang xử lý" | "Đã huỷ";

interface Order {
  id: string;
  code: string;
  date: string;
  provider: string;
  serviceCount: number;
  deliveryType: string;
  deliveryColor: string;
  total: string;
  contractCode: string;
  invoiceCode: string;
  status: OrderStatus;
}

const orders: Order[] = [
  {
    id: "1",
    code: "ORD-2026-04-12847",
    date: "05/04/2026",
    provider: "Tổng cục Thống kê",
    serviceCount: 3,
    deliveryType: "API",
    deliveryColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    total: "30.780.000 đ",
    contractCode: "HĐ-2026-0412",
    invoiceCode: "HĐ-04-00842",
    status: "Hoàn tất",
  },
  {
    id: "2",
    code: "ORD-2026-04-12825",
    date: "03/04/2026",
    provider: "CTCP Dữ liệu Tài chính",
    serviceCount: 1,
    deliveryType: "CSV",
    deliveryColor: "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))]",
    total: "48.000.000 đ",
    contractCode: "HĐ-2026-0403",
    invoiceCode: "HĐ-04-00819",
    status: "Hoàn tất",
  },
  {
    id: "3",
    code: "ORD-2026-04-12801",
    date: "01/04/2026",
    provider: "Cục QLĐKKD",
    serviceCount: 2,
    deliveryType: "API",
    deliveryColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    total: "15.400.000 đ",
    contractCode: "HĐ-2026-0401",
    invoiceCode: "HĐ-04-00791",
    status: "Đang bàn giao",
  },
  {
    id: "4",
    code: "ORD-2026-03-12780",
    date: "28/03/2026",
    provider: "Tổng cục Thuế",
    serviceCount: 1,
    deliveryType: "API",
    deliveryColor: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
    total: "12.000.000 đ",
    contractCode: "HĐ-2026-8328",
    invoiceCode: "–",
    status: "Đang xử lý",
  },
  {
    id: "5",
    code: "ORD-2026-03-12745",
    date: "25/03/2026",
    provider: "Nhiều nhà cung cấp",
    serviceCount: 5,
    deliveryType: "Mixed",
    deliveryColor: "bg-muted text-muted-foreground",
    total: "82.500.000 đ",
    contractCode: "HĐ-2026-8325",
    invoiceCode: "HĐ-03-00724",
    status: "Hoàn tất",
  },
  {
    id: "6",
    code: "ORD-2026-03-12698",
    date: "18/03/2026",
    provider: "BHXH Việt Nam",
    serviceCount: 1,
    deliveryType: "—",
    deliveryColor: "bg-muted text-muted-foreground",
    total: "6.500.000 đ",
    contractCode: "–",
    invoiceCode: "–",
    status: "Đã huỷ",
  },
];

const statusColor: Record<OrderStatus, string> = {
  "Hoàn tất": "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]",
  "Đang bàn giao": "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
  "Đang xử lý": "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))]",
  "Đã huỷ": "bg-destructive/10 text-destructive",
};

const statusFilters: { label: string; value: string }[] = [
  { label: "Tất cả trạng thái", value: "all" },
  { label: "Hoàn tất", value: "Hoàn tất" },
  { label: "Đang bàn giao", value: "Đang bàn giao" },
  { label: "Đang xử lý", value: "Đang xử lý" },
  { label: "Đã huỷ", value: "Đã huỷ" },
];

const BuyerOrders = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = orders.filter((o) => {
    const matchSearch =
      !search ||
      o.code.toLowerCase().includes(search.toLowerCase()) ||
      o.contractCode.toLowerCase().includes(search.toLowerCase()) ||
      o.invoiceCode.toLowerCase().includes(search.toLowerCase()) ||
      o.provider.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Title */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground italic">Đơn hàng & Hợp đồng</h1>
              <p className="text-muted-foreground mt-1">
                Lịch sử giao dịch, hợp đồng điện tử và chứng từ tài chính
              </p>
            </div>
            <Button variant="outline" size="sm" className="gap-1" onClick={() => toast.success("Đang xuất báo cáo...")}>
              <Download className="w-4 h-4" />
              Xuất báo cáo
            </Button>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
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

          {/* Orders Table */}
          <Card>
            <div className="px-5 py-4 border-b">
              <div className="flex items-center justify-between mb-1">
                <div>
                  <h2 className="font-semibold text-foreground">Lịch sử đơn hàng</h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Tất cả giao dịch mua dịch vụ dữ liệu
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {/* Search */}
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Mã đơn, hợp đồng, hóa đơn..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="pl-9 pr-8 py-1.5 text-sm border rounded-md bg-background w-64"
                    />
                    {search && (
                      <button
                        onClick={() => setSearch("")}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  {/* Status filter */}
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="text-sm border rounded-md px-3 py-1.5 bg-background text-foreground"
                  >
                    {statusFilters.map((f) => (
                      <option key={f.value} value={f.value}>
                        {f.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs uppercase">Mã đơn</TableHead>
                    <TableHead className="text-xs uppercase">Ngày tạo</TableHead>
                    <TableHead className="text-xs uppercase">Nhà cung cấp</TableHead>
                    <TableHead className="text-xs uppercase text-center">SL dịch vụ</TableHead>
                    <TableHead className="text-xs uppercase text-center">Bàn giao</TableHead>
                    <TableHead className="text-xs uppercase text-right">Tổng tiền</TableHead>
                    <TableHead className="text-xs uppercase">Hợp đồng</TableHead>
                    <TableHead className="text-xs uppercase">Hoá đơn</TableHead>
                    <TableHead className="text-xs uppercase">Trạng thái</TableHead>
                    <TableHead className="text-xs uppercase text-center">Hành động</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-mono text-sm text-[hsl(var(--info))]">
                        {order.code}
                      </TableCell>
                      <TableCell className="text-sm">{order.date}</TableCell>
                      <TableCell className="text-sm text-[hsl(var(--info))]">{order.provider}</TableCell>
                      <TableCell className="text-sm text-center">{order.serviceCount}</TableCell>
                      <TableCell className="text-center">
                        <Badge className={`${order.deliveryColor} border-0 text-xs`}>
                          {order.deliveryType}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-right font-semibold text-[hsl(var(--success))]">
                        {order.total}
                      </TableCell>
                      <TableCell className="text-sm font-mono">{order.contractCode}</TableCell>
                      <TableCell className="text-sm font-mono">{order.invoiceCode}</TableCell>
                      <TableCell>
                        <Badge className={`${statusColor[order.status]} border-0 text-xs`}>
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-center gap-1">
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => navigate(`/buyer/orders/${order.id}`)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toast.success("Đang tải xuống đơn hàng " + order.code)}>
                            <Download className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { window.print(); }}>
                            <Printer className="w-4 h-4" />
                          </Button>
                          {order.status === "Đang xử lý" && (
                            <Button size="sm" className="h-8 ml-1 gap-1" onClick={() => {
                              toast.success("Đang chuyển đến thanh toán đơn hàng " + order.code);
                              navigate(`/buyer/orders/${order.id}`);
                            }}>
                              <CreditCard className="w-3.5 h-3.5" />
                              Thanh toán
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                  {filtered.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={10} className="text-center py-10 text-muted-foreground">
                        Không tìm thấy đơn hàng nào
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default BuyerOrders;
