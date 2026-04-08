import { useNavigate, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  BarChart3,
  Bell,
  Search,
  ShoppingCart,
  Key,
  Box,
  Gavel,
  MessageSquare,
  FileText,
  Wallet,
  ShieldCheck,
  HelpCircle,
  BookOpen,
  Settings,
  Shield,
  Package,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const sidebarSections = [
  {
    label: "TỔNG QUAN",
    items: [
      { icon: LayoutDashboard, label: "Trang chủ", path: "/buyer" },
      { icon: BarChart3, label: "Phân tích khai thác", path: "/buyer/analytics" },
      { icon: Bell, label: "Thông báo", path: "/buyer/notifications", badge: "5" },
    ],
  },
  {
    label: "KHAI THÁC DỮ LIỆU",
    items: [
      { icon: Search, label: "Catalog dịch vụ", path: "/buyer/catalog", badge: "662" },
      { icon: Package, label: "Dịch vụ đã đăng ký", path: "/buyer/subscriptions", badge: "12" },
      { icon: Key, label: "API Keys & Token", path: "/buyer/api-keys" },
      { icon: Box, label: "Sandbox & Clean Room", path: "/buyer/sandbox" },
      { icon: Gavel, label: "Đấu giá dữ liệu", path: "/buyer/auctions", badge: "3" },
    ],
  },
  {
    label: "GIAO DỊCH",
    items: [
      { icon: ShoppingCart, label: "Giỏ hàng", path: "/buyer/cart", badge: "3" },
      { icon: MessageSquare, label: "Nhu cầu mua của tôi", path: "/buyer/rfq", badge: "5" },
      { icon: FileText, label: "Đơn hàng & Hợp đồng", path: "/buyer/orders" },
      { icon: Wallet, label: "Ví & Thanh toán", path: "/buyer/wallet" },
    ],
  },
  {
    label: "QUẢN LÝ CÁ NHÂN",
    items: [
      { icon: ShieldCheck, label: "Đồng ý & Quyền riêng tư", path: "/buyer/privacy" },
      { icon: HelpCircle, label: "Hỗ trợ & Khiếu nại", path: "/buyer/support" },
      { icon: BookOpen, label: "Tài liệu & API Docs", path: "/buyer/docs" },
      { icon: Settings, label: "Cài đặt tài khoản", path: "/buyer/settings" },
    ],
  },
];

const BuyerSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="w-60 min-h-screen bg-sidebar text-sidebar-foreground flex flex-col shrink-0">
      {/* Logo */}
      <div className="p-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full border-2 border-accent flex items-center justify-center">
          <Shield className="w-5 h-5 text-accent" />
        </div>
        <div>
          <p className="text-xs opacity-70">TRUNG TÂM DỮ LIỆU QUỐC GIA</p>
          <p className="text-sm font-bold">Sàn Dữ liệu Quốc gia</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-4">
        {sidebarSections.map((section) => (
          <div key={section.label}>
            <p className="text-[11px] font-semibold text-sidebar-foreground/50 px-3 mb-1 tracking-wider">
              {section.label}
            </p>
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <button
                    key={item.label}
                    onClick={() => navigate(item.path)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                      isActive
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "text-sidebar-foreground/80 hover:bg-sidebar-accent/50"
                    )}
                  >
                    <item.icon className="w-4 h-4 shrink-0" />
                    <span className="flex-1 text-left truncate">{item.label}</span>
                    {item.badge && (
                      <Badge variant="secondary" className="text-[10px] h-5 min-w-[20px] justify-center bg-sidebar-accent text-sidebar-accent-foreground">
                        {item.badge}
                      </Badge>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User info at bottom */}
      <div className="p-4 border-t border-sidebar-border flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-info flex items-center justify-center text-xs font-bold text-info-foreground">
          NA
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">Nguyễn Văn An</p>
          <p className="text-xs opacity-60 truncate">Công ty TNHH FinTec...</p>
        </div>
      </div>
    </aside>
  );
};

export default BuyerSidebar;
