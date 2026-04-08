import { toast } from "sonner";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Wallet,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  Download,
  Upload,
  RotateCcw,
  TrendingUp,
  Building2,
  CreditCard,
  Smartphone,
  QrCode,
} from "lucide-react";

const statCards = [
  { label: "Tổng nạp 2026", value: "520.000.000 đ", icon: Download, color: "text-[hsl(var(--info))]" },
  { label: "Tổng chi 2026", value: "284.500.000 đ", icon: Upload, color: "text-[hsl(var(--warning))]" },
  { label: "Hoàn tiền", value: "6.500.000 đ", icon: RotateCcw, color: "text-[hsl(var(--success))]" },
  { label: "Điểm thưởng SDL", value: "12.480", icon: TrendingUp, color: "text-[hsl(var(--info))]" },
];

interface Transaction {
  id: string;
  title: string;
  txCode: string;
  date: string;
  method: string;
  amount: string;
  type: "debit" | "credit" | "refund";
}

const transactions: Transaction[] = [
  {
    id: "1",
    title: "Thanh toán ORD-2026-04-12847",
    txCode: "TX-2026-04-04821",
    date: "05/04 14:32",
    method: "Ví SDL",
    amount: "-30.780.000 đ",
    type: "debit",
  },
  {
    id: "2",
    title: "Nạp tiền từ Vietcombank",
    txCode: "TX-2026-04-04802",
    date: "04/04 09:15",
    method: "Chuyển khoản",
    amount: "+50.000.000 đ",
    type: "credit",
  },
  {
    id: "3",
    title: "Thanh toán ORD-2026-04-12825",
    txCode: "TX-2026-04-04798",
    date: "03/04 16:44",
    method: "Ví SDL",
    amount: "-48.000.000 đ",
    type: "debit",
  },
  {
    id: "4",
    title: "Hoàn tiền ORD-2026-03-12698",
    txCode: "TX-2026-04-04784",
    date: "02/04 11:20",
    method: "Ví SDL",
    amount: "+6.500.000 đ",
    type: "refund",
  },
  {
    id: "5",
    title: "Nạp tiền từ MB Bank",
    txCode: "TX-2026-04-04771",
    date: "01/04 08:50",
    method: "QR Code",
    amount: "+30.000.000 đ",
    type: "credit",
  },
  {
    id: "6",
    title: "Thanh toán ORD-2026-03-12780",
    txCode: "TX-2026-03-04752",
    date: "28/03 15:10",
    method: "Ví SDL",
    amount: "-12.000.000 đ",
    type: "debit",
  },
];

const paymentMethods = [
  { icon: Building2, name: "Vietcombank", detail: "····3847", isDefault: true },
  { icon: Building2, name: "MB Bank", detail: "····9120", isDefault: false },
  { icon: CreditCard, name: "Visa Platinum", detail: "····4521", isDefault: false },
  { icon: Smartphone, name: "VNPay QR", detail: "Kết nối", isDefault: false },
];

const txIcon = (type: Transaction["type"]) => {
  if (type === "debit") return <ArrowUpRight className="w-5 h-5" />;
  if (type === "credit") return <ArrowDownLeft className="w-5 h-5" />;
  return <RotateCcw className="w-5 h-5" />;
};

const txIconColor = (type: Transaction["type"]) => {
  if (type === "debit") return "bg-destructive/10 text-destructive";
  if (type === "credit") return "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]";
  return "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]";
};

const txAmountColor = (type: Transaction["type"]) => {
  if (type === "debit") return "text-foreground";
  if (type === "credit") return "text-[hsl(var(--success))]";
  return "text-[hsl(var(--success))]";
};

const BuyerWallet = () => {
  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Title */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground italic">Ví & Thanh toán</h1>
              <p className="text-muted-foreground mt-1">
                Quản lý số dư ví điện tử SDL, nạp rút và lịch sử giao dịch tài chính
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-1" onClick={() => toast.info("Mở form rút tiền")}>
                <ArrowUpRight className="w-4 h-4" />
                Rút tiền
              </Button>
              <Button size="sm" className="gap-1" onClick={() => toast.info("Mở form nạp tiền")}>
                <Plus className="w-4 h-4" />
                Nạp tiền
              </Button>
            </div>
          </div>

          {/* Wallet Balance Card */}
          <Card className="p-6 bg-[hsl(var(--primary))] text-primary-foreground mb-6 relative overflow-hidden">
            <div className="flex items-start justify-between relative z-10">
              <div>
                <p className="text-sm opacity-70 flex items-center gap-2">
                  <Wallet className="w-4 h-4" />
                  Số dư khả dụng — Ví SDL
                </p>
                <p className="text-4xl font-bold mt-2 text-[hsl(var(--gold))]">52.420.000 đ</p>
                <p className="text-sm opacity-60 mt-2">
                  Chủ ví: Công ty TNHH FinTech Việt · MST: 0108234567 · 📈 Chi phí tháng: 28.450.000 đ
                </p>
              </div>
              <div className="flex gap-2">
                <Button className="gap-1 bg-[hsl(var(--gold))] text-[hsl(var(--primary))] hover:bg-[hsl(var(--gold))]/90" onClick={() => toast.info("Mở form nạp tiền")}>
                  <Plus className="w-4 h-4" />
                  Nạp tiền
                </Button>
                <Button variant="outline" className="gap-1 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" onClick={() => toast.info("Mở form rút tiền về ngân hàng")}>
                  <ArrowUpRight className="w-4 h-4" />
                  Rút về NH
                </Button>
              </div>
            </div>
            {/* Mini chart decoration */}
            <div className="absolute bottom-0 left-1/3 right-0 h-20 opacity-30">
              <svg viewBox="0 0 400 80" className="w-full h-full" preserveAspectRatio="none">
                <path
                  d="M0,60 Q40,55 80,50 T160,40 T240,35 T280,30 T320,25 T360,30 T400,20"
                  fill="none"
                  stroke="hsl(43, 80%, 50%)"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </Card>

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

          {/* Transactions + Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Transaction History */}
            <div className="lg:col-span-2">
              <Card>
                <div className="px-5 py-4 border-b">
                  <h2 className="font-semibold text-foreground">Lịch sử giao dịch</h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    30 ngày gần nhất · Tất cả phương thức
                  </p>
                </div>
                <div className="divide-y">
                  {transactions.map((tx) => (
                    <div key={tx.id} className="px-5 py-4 flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${txIconColor(tx.type)}`}>
                        {txIcon(tx.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-foreground text-sm">{tx.title}</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {tx.txCode} · {tx.date} · {tx.method}
                        </p>
                      </div>
                      <p className={`font-bold text-lg shrink-0 ${txAmountColor(tx.type)}`}>
                        {tx.amount}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Payment Methods */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Phương thức thanh toán</h3>
                <div className="space-y-3">
                  {paymentMethods.map((pm) => (
                    <div key={pm.name} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                        <pm.icon className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-foreground text-sm">{pm.name}</p>
                        <p className="text-xs text-muted-foreground">{pm.detail}</p>
                      </div>
                      {pm.isDefault && (
                        <Badge variant="outline" className="text-xs shrink-0">
                          Mặc định
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-3 gap-1 text-sm">
                  <Plus className="w-4 h-4" />
                  Thêm phương thức
                </Button>
              </Card>

              {/* Invoice Info */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Thông tin xuất hóa đơn</h3>
                <div className="space-y-1 text-sm">
                  <p className="font-semibold text-foreground">Công ty TNHH FinTech Việt</p>
                  <p className="text-muted-foreground">MST: 0108234567</p>
                  <p className="text-muted-foreground">Số 88 Láng Hạ, Ba Đình, Hà Nội</p>
                  <p className="text-muted-foreground">finance@fintech.vn</p>
                </div>
                <Button variant="outline" className="w-full mt-4 text-sm">
                  Chỉnh sửa
                </Button>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerWallet;
