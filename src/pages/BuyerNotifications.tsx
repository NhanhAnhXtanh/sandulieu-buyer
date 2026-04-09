import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Bell,
  RefreshCw,
  Clock,
  Search,
  Settings,
  CheckCheck,
  AlertTriangle,
  ShieldAlert,
  CreditCard,
  FileText,
  Package,
  Gavel,
  Server,
} from "lucide-react";
import { useState } from "react";

type NotifCategory = "Đấu giá" | "Quota & Hết hạn" | "Đơn hàng & Hợp đồng" | "Dịch vụ" | "Ví & Thanh toán" | "Bảo mật" | "Hệ thống";

const categoryStyles: Record<NotifCategory, { bg: string; text: string }> = {
  "Đấu giá": { bg: "bg-[hsl(var(--warning))]/15", text: "text-[hsl(var(--warning))]" },
  "Quota & Hết hạn": { bg: "bg-[hsl(var(--destructive))]/15", text: "text-[hsl(var(--destructive))]" },
  "Đơn hàng & Hợp đồng": { bg: "bg-[hsl(var(--info))]/15", text: "text-[hsl(var(--info))]" },
  "Dịch vụ": { bg: "bg-[hsl(var(--success))]/15", text: "text-[hsl(var(--success))]" },
  "Ví & Thanh toán": { bg: "bg-emerald-100", text: "text-emerald-700" },
  "Bảo mật": { bg: "bg-red-100", text: "text-red-700" },
  "Hệ thống": { bg: "bg-slate-100", text: "text-slate-700" },
};

const statCards = [
  { label: "Chưa đọc", value: 5, icon: Bell, color: "text-warning", bg: "bg-warning/10" },
  { label: "Hôm nay", value: 8, icon: RefreshCw, color: "text-info", bg: "bg-info/10" },
  { label: "Tổng tháng này", value: 142, icon: Clock, color: "text-info", bg: "bg-info/10" },
];

const filterTabs: { label: string; count?: number }[] = [
  { label: "Tất cả" },
  { label: "Chưa đọc", count: 5 },
  { label: "Đơn hàng & Hợp đồng", count: 2 },
  { label: "Dịch vụ", count: 3 },
  { label: "Ví & Thanh toán", count: 1 },
  { label: "Đấu giá", count: 1 },
  { label: "Quota & Hết hạn", count: 2 },
  { label: "Bảo mật", count: 1 },
  { label: "Hệ thống", count: 5 },
];

interface Notification {
  id: number;
  icon: React.ElementType;
  iconBg: string;
  title: string;
  category: NotifCategory;
  description: string;
  time: string;
  unread?: boolean;
}

const notifications: Notification[] = [
  {
    id: 1,
    icon: AlertTriangle,
    iconBg: "bg-warning",
    title: "Quota DV-TCKT-001 đã dùng 82%",
    category: "Quota & Hết hạn",
    description: "Bạn đã gọi 82.400/100.000 API calls trong tháng 4. Cân nhắc nâng gói để tránh gián đoạn.",
    time: "5 phút trước",
    unread: true,
  },
  {
    id: 2,
    icon: Gavel,
    iconBg: "bg-destructive",
    title: "Bạn đã bị vượt giá trong phiên AUC-2026-0412",
    category: "Đấu giá",
    description: "Một bidder khác vừa đặt 1,29 tỷ VNĐ. Giá của bạn là 1,15 tỷ. Đặt giá mới để tiếp tục tham gia.",
    time: "18 phút trước",
    unread: true,
  },
  {
    id: 3,
    icon: FileText,
    iconBg: "bg-info",
    title: "3 offers mới cho RFQ-2026-04-0148",
    category: "Dịch vụ",
    description: "CTCP Dữ liệu Tài chính Việt (Platinum · AI Match 96%) và 2 bên bán khác vừa gửi chào giá.",
    time: "1 giờ trước",
    unread: true,
  },
  {
    id: 4,
    icon: Clock,
    iconBg: "bg-warning",
    title: "Dịch vụ DV-TC-118 sắp hết hạn",
    category: "Quota & Hết hạn",
    description: "Dịch vụ 'Mã số thuế cá nhân' sẽ hết hạn sau 14 ngày (10/06/2026). Gia hạn ngay để tránh gián đoạn.",
    time: "2 giờ trước",
    unread: true,
  },
  {
    id: 5,
    icon: ShieldAlert,
    iconBg: "bg-destructive",
    title: "Đăng nhập mới từ thiết bị khác",
    category: "Bảo mật",
    description: "Phát hiện đăng nhập từ Windows 11 · Edge tại TP.HCM. Nếu không phải bạn, hãy thay đổi mật khẩu ngay.",
    time: "4 giờ trước",
    unread: true,
  },
  {
    id: 6,
    icon: Package,
    iconBg: "bg-success",
    title: "Đơn hàng ORD-2026-04-12847 đã hoàn tất",
    category: "Đơn hàng & Hợp đồng",
    description: "Cả 3 dịch vụ đã active. API keys đã được cấp. Hóa đơn VAT đã gửi về finance@fintech.vn.",
    time: "Hôm nay",
  },
  {
    id: 7,
    icon: Search,
    iconBg: "bg-info",
    title: "3 dịch vụ dữ liệu y tế mới đã có trên catalog",
    category: "Dịch vụ",
    description: "Phù hợp với lĩnh vực của bạn: Dữ liệu tiêm chủng · Hồ sơ sức khỏe điện tử · Thống kê dịch bệnh.",
    time: "Hôm nay",
  },
  {
    id: 8,
    icon: FileText,
    iconBg: "bg-muted-foreground",
    title: "Cập nhật Điều khoản sử dụng",
    category: "Đơn hàng & Hợp đồng",
    description: "SĐL đã cập nhật điều khoản để tuân thủ Luật BVDLCN 2025 có hiệu lực từ 01/01/2026.",
    time: "2 ngày trước",
  },
  {
    id: 9,
    icon: CreditCard,
    iconBg: "bg-success",
    title: "Thanh toán thành công",
    category: "Ví & Thanh toán",
    description: "Đã thanh toán 30.780.000 VNĐ từ Ví SĐL cho đơn hàng ORD-2026-04-12847.",
    time: "2 ngày trước",
  },
  {
    id: 10,
    icon: Server,
    iconBg: "bg-info",
    title: "Bảo trì hệ thống 15/04/2026 02:00-04:00",
    category: "Hệ thống",
    description: "Sàn sẽ bảo trì trong 2 giờ vào ngày 15/04. Các API có thể gián đoạn. Đã lên lịch trước để giảm ảnh hưởng.",
    time: "3 ngày trước",
  },
];

const BuyerNotifications = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("Tất cả");

  const filteredNotifications = activeFilter === "Tất cả"
    ? notifications
    : activeFilter === "Chưa đọc"
    ? notifications.filter((n) => n.unread)
    : notifications.filter((n) => n.category === activeFilter);

  return (
    <div className="flex min-h-screen bg-muted/30">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Trung tâm thông báo</h1>
              <p className="text-muted-foreground text-sm">Tất cả sự kiện, cảnh báo và cập nhật từ Sàn Dữ liệu Quốc gia</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => toast.success("Đã đánh dấu tất cả đã đọc")}>
                <CheckCheck className="w-4 h-4 mr-1" /> Đánh dấu tất cả đã đọc
              </Button>
              <Button variant="outline" size="sm" onClick={() => navigate("/buyer/settings?tab=notifications")}>
                <Settings className="w-4 h-4 mr-1" /> Cấu hình
              </Button>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {statCards.map((stat) => (
              <Card key={stat.label} className="border">
                <CardContent className="p-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <div className={`w-10 h-10 rounded-full ${stat.bg} flex items-center justify-center`}>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Content: Filters + Notifications */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            {/* Filter Sidebar */}
            <div className="space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Tìm thông báo..." className="pl-9" />
              </div>
              <div className="space-y-0.5">
                {filterTabs.map((tab) => (
                  <button
                    key={tab.label}
                    onClick={() => setActiveFilter(tab.label)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors ${
                      activeFilter === tab.label
                        ? "bg-primary text-primary-foreground font-medium"
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    <span>{tab.label}</span>
                    {tab.count !== undefined && (
                      <span className={`text-xs ${activeFilter === tab.label ? "text-primary-foreground" : "text-muted-foreground"}`}>
                        {tab.count}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Notification List */}
            <div className="xl:col-span-3 space-y-3">
              {filteredNotifications.map((notif) => {
                const catStyle = categoryStyles[notif.category];
                return (
                  <Card
                    key={notif.id}
                    className={`border transition-colors ${notif.unread ? "bg-info/5 border-info/20" : ""}`}
                  >
                    <CardContent className="p-4 flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-full ${notif.iconBg} flex items-center justify-center shrink-0`}>
                        <notif.icon className="w-5 h-5 text-primary-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold text-foreground text-sm">{notif.title}</span>
                          {notif.unread && <span className="w-2 h-2 rounded-full bg-info shrink-0" />}
                          <Badge className={`${catStyle.bg} ${catStyle.text} border-0 text-[10px] h-5 font-semibold`}>
                            {notif.category}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{notif.description}</p>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap shrink-0">{notif.time}</span>
                    </CardContent>
                  </Card>
                );
              })}

              {filteredNotifications.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  Không có thông báo nào trong danh mục này
                </div>
              )}

              {/* Load more */}
              <div className="flex justify-center pt-2">
                <Button variant="outline" size="sm">
                  Tải thêm thông báo cũ hơn
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerNotifications;
