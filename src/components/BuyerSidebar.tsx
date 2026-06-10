import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, BarChart3, Bell, Search, ShoppingCart, Key, Box, Gavel,
  MessageSquare, FileText, Wallet, ShieldCheck, HelpCircle, BookOpen, Settings, Shield, Package, ChevronDown, Ticket, FileSignature, LogOut,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

interface SidebarItem {
  icon: any;
  label: string;
  path: string;
  badge?: string;
  children?: { label: string; path: string }[];
}

interface SidebarSection {
  label: string;
  items: SidebarItem[];
}

const sidebarSections: SidebarSection[] = [
  {
    label: "TỔNG QUAN",
    items: [
      { icon: LayoutDashboard, label: "Trang chủ", path: "/buyer" },
      { icon: BarChart3, label: "Phân tích khai thác", path: "/buyer/analytics" },
      { icon: Bell, label: "Thông báo", path: "/buyer/notifications", badge: "5" },
    ],
  },
  {
    label: "SẢN PHẨM DỮ LIỆU",
    items: [
      { icon: Package, label: "Sản phẩm của tôi", path: "/buyer/products", badge: "5" },
    ],
  },
  {
    label: "KHAI THÁC DỮ LIỆU",
    items: [
      { icon: Search, label: "Catalog dịch vụ", path: "/buyer/catalog", badge: "662" },
      { icon: Package, label: "Dịch vụ đã đăng ký", path: "/buyer/subscriptions", badge: "12" },
      { icon: Key, label: "API Keys & Token", path: "/buyer/api-keys" },
      {
        icon: Box, label: "Sandbox", path: "/buyer/sandbox",
        children: [
          { label: "Danh sách sandbox", path: "/buyer/sandbox" },
          { label: "Sandbox của tôi", path: "/buyer/sandbox/my" },
          { label: "Đăng ký sử dụng", path: "/buyer/sandbox/registration" },
        ],
      },
      {
        icon: Gavel, label: "Đấu giá dữ liệu", path: "/buyer/auctions",
        badge: "3",
        children: [
          { label: "Phiên đấu giá", path: "/buyer/auctions" },
          { label: "Đăng ký đấu giá", path: "/buyer/auctions/registration" },
        ],
      },
    ],
  },
  {
    label: "GIAO DỊCH",
    items: [
      { icon: ShoppingCart, label: "Giỏ hàng", path: "/buyer/cart", badge: "3" },
      { icon: MessageSquare, label: "Nhu cầu mua của tôi", path: "/buyer/rfq", badge: "5" },
      { icon: FileText, label: "Đơn hàng & Hợp đồng", path: "/buyer/orders" },
      { icon: FileSignature, label: "Hợp đồng điện tử", path: "/buyer/e-contracts", badge: "13" },
      { icon: Wallet, label: "Ví & Thanh toán", path: "/buyer/wallet" },
      { icon: Ticket, label: "Quản lý ticket", path: "/buyer/tickets", badge: "2" },
    ],
  },
  {
    label: "QUẢN LÝ CHẤT LƯỢNG",
    items: [
      { icon: Shield, label: "Thẩm định chất lượng", path: "/buyer/quality-assessment" },
      { icon: FileText, label: "Thỏa thuận dịch vụ", path: "/buyer/agreements" },
      { icon: BarChart3, label: "Lịch sử giao dịch", path: "/buyer/transactions" },
      { icon: FileText, label: "Đối soát", path: "/buyer/reconciliation" },
    ],
  },
  {
    label: "QUẢN LÝ CÁ NHÂN",
    items: [
      { icon: ShieldCheck, label: "Đồng ý & Quyền riêng tư", path: "/buyer/privacy" },
      { icon: HelpCircle, label: "Hỗ trợ & Khiếu nại", path: "/buyer/support" },
      { icon: HelpCircle, label: "Câu hỏi thường gặp", path: "/buyer/faq" },
      { icon: ShieldCheck, label: "Tra cứu vi phạm", path: "/buyer/violations" },
      { icon: BookOpen, label: "Tài liệu & API Docs", path: "/buyer/docs" },
      { icon: Settings, label: "Cài đặt tài khoản", path: "/buyer/settings" },
    ],
  },
];

const BuyerSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = useState<string[]>(["/buyer/sandbox"]);

  const toggleExpand = (path: string) => {
    setExpandedMenus((prev) =>
      prev.includes(path) ? prev.filter((p) => p !== path) : [...prev, path]
    );
  };

  return (
    <aside className="w-60 min-h-screen bg-sidebar text-sidebar-foreground flex flex-col shrink-0">
      <div className="p-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full border-2 border-accent flex items-center justify-center">
          <Shield className="w-5 h-5 text-accent" />
        </div>
        <div>
          <p className="text-xs opacity-70">TRUNG TÂM DỮ LIỆU QUỐC GIA</p>
          <p className="text-sm font-bold">Sàn Dữ liệu Quốc gia</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-4">
        {sidebarSections.map((section) => (
          <div key={section.label}>
            <p className="text-[11px] font-semibold text-sidebar-foreground/50 px-3 mb-1 tracking-wider">
              {section.label}
            </p>
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const hasChildren = item.children && item.children.length > 0;
                const isExpanded = expandedMenus.includes(item.path);
                const isActive = hasChildren
                  ? item.children!.some((c) => location.pathname === c.path)
                  : location.pathname === item.path;
                const isParentActive = location.pathname.startsWith(item.path);

                return (
                  <div key={item.label}>
                    <button
                      onClick={() => {
                        if (hasChildren) {
                          toggleExpand(item.path);
                        } else {
                          navigate(item.path);
                        }
                      }}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                        (isActive || (!hasChildren && isParentActive))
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
                      {hasChildren && (
                        <ChevronDown className={cn("w-3.5 h-3.5 transition-transform", isExpanded && "rotate-180")} />
                      )}
                    </button>
                    {hasChildren && isExpanded && (
                      <div className="ml-7 mt-0.5 space-y-0.5">
                        {item.children!.map((child) => {
                          const isChildActive = location.pathname === child.path;
                          return (
                            <button
                              key={child.path}
                              onClick={() => navigate(child.path)}
                              className={cn(
                                "w-full text-left px-3 py-1.5 rounded-md text-xs transition-colors",
                                isChildActive
                                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                              )}
                            >
                              {child.label}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-sidebar-border flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-info flex items-center justify-center text-xs font-bold text-info-foreground">
          NA
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">Nguyễn Văn An</p>
          <p className="text-xs opacity-60 truncate">Công ty TNHH FinTec...</p>
        </div>
        <button
          onClick={() => {
            toast({ title: "Đã đăng xuất", description: "Hẹn gặp lại bạn." });
            navigate("/login");
          }}
          title="Đăng xuất"
          className="p-2 rounded-md text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
};

export default BuyerSidebar;
