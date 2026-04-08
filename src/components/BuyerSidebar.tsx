import { useNavigate, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  BarChart3,
  Bell,
  ShoppingCart,
  Package,
  Plus,
  Tag,
  ShieldCheck,
  Lock,
  GitBranch,
  ClipboardCheck,
  Box,
  Gavel,
  FileText,
  MessageSquare,
  Users,
  AlertTriangle,
  Bot,
  Wallet,
  Award,
  HelpCircle,
  ScrollText,
  Shield,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const sidebarSections = [
  {
    label: "TỔNG QUAN",
    items: [
      { icon: LayoutDashboard, label: "Trang chủ", path: "/buyer", active: true },
      { icon: BarChart3, label: "Doanh thu & Báo cáo", path: "/buyer/reports" },
      { icon: Bell, label: "Thông báo", path: "/buyer/notifications", badge: "6" },
    ],
  },
  {
    label: "SẢN PHẨM DỮ LIỆU",
    items: [
      { icon: ShoppingCart, label: "Sản phẩm của tôi", path: "/buyer/products", badge: "18" },
      { icon: Plus, label: "Tạo sản phẩm mới", path: "/buyer/products/new" },
      { icon: Tag, label: "Giá & Khuyến mãi", path: "/buyer/pricing" },
      { icon: ShieldCheck, label: "Chất lượng dữ liệu", path: "/buyer/quality" },
      { icon: Lock, label: "Usage Control Policies", path: "/buyer/policies" },
      { icon: GitBranch, label: "Data Lineage", path: "/buyer/lineage" },
      { icon: ClipboardCheck, label: "Thẩm định chất lu...", path: "/buyer/review", badge: "3" },
      { icon: Box, label: "Sandbox", path: "/buyer/sandbox" },
    ],
  },
  {
    label: "GIAO DỊCH & KHÁCH HÀNG",
    items: [
      { icon: Gavel, label: "Đấu giá", path: "/buyer/auctions", badge: "2" },
      { icon: FileText, label: "Đơn hàng nhận được", path: "/buyer/orders" },
      { icon: MessageSquare, label: "Nhu cầu mua (RFQ)", path: "/buyer/rfq" },
      { icon: Users, label: "Khách hàng (CRM)", path: "/buyer/crm", badge: "142" },
      { icon: AlertTriangle, label: "Khiếu nại", path: "/buyer/complaints", badge: "3" },
    ],
  },
  {
    label: "AI/ML & MỞ RỘNG",
    items: [
      { icon: Bot, label: "Chợ mô hình AI/...", path: "/buyer/ai", badgeText: "Mới" },
    ],
  },
  {
    label: "TÀI CHÍNH & HỆ THỐNG",
    items: [
      { icon: Wallet, label: "Ví & Rút tiền", path: "/buyer/wallet" },
      { icon: Award, label: "Chứng nhận & Giải thưởng", path: "/buyer/awards" },
      { icon: HelpCircle, label: "Hỗ trợ Premium", path: "/buyer/support" },
      { icon: ScrollText, label: "Audit log", path: "/buyer/audit" },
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
                    {(item as any).badgeText && (
                      <Badge className="text-[10px] h-5 bg-accent text-accent-foreground">
                        {(item as any).badgeText}
                      </Badge>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default BuyerSidebar;
