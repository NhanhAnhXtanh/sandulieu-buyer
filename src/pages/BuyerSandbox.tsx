import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  FlaskConical, Activity, Database, Eye, Search, Globe, Lock, Plus,
} from "lucide-react";
import { useState } from "react";

const statCards = [
  { label: "Sessions đang hoạt động", value: "5", icon: Activity, color: "text-[hsl(var(--info))]" },
  { label: "Queries hôm nay", value: "128", icon: FlaskConical, color: "text-[hsl(var(--warning))]" },
  { label: "Datasets khả dụng", value: "42", icon: Database, color: "text-foreground" },
];

interface SandboxSession {
  id: string;
  title: string;
  dataset: string;
  status: "Hoạt động" | "Kết thúc";
  queries: number;
  expiry: string;
}

const sandboxSessions: SandboxSession[] = [
  { id: "SBX-2026-04-0142", title: "Test KYC workflow với VNeID", dataset: "DV-DC-001 (link bản ghi nhau)", status: "Hoạt động", queries: 248, expiry: "Hết hạn 15/04/2026" },
  { id: "SBX-2026-04-0138", title: "Validate schema Tax Lookup", dataset: "DV-TC-118", status: "Hoạt động", queries: 82, expiry: "Hết hạn 20/04/2026" },
  { id: "SBX-2026-04-0129", title: "Integration test BHXH", dataset: "DV-BHXH-007", status: "Kết thúc", queries: 0, expiry: "Đã kết thúc" },
];

interface SandboxMarketItem {
  id: string;
  name: string;
  provider: string;
  category: string;
  categoryColor: string;
  description: string;
  sampleRows: string;
  access: "Công khai" | "Yêu cầu phê duyệt";
}

const marketplaceSandboxes: SandboxMarketItem[] = [
  { id: "MKT-SBX-001", name: "Sandbox KYC - Xác minh danh tính", provider: "Trung tâm Dữ liệu Dân cư", category: "Dân cư", categoryColor: "bg-[hsl(var(--info))]", description: "Bộ dữ liệu mẫu ẩn danh phục vụ kiểm thử luồng KYC, xác minh CCCD.", sampleRows: "10.000 bản ghi", access: "Công khai" },
  { id: "MKT-SBX-002", name: "Sandbox Tài chính - Giao dịch thẻ", provider: "CTCP Dữ liệu Tài chính Việt", category: "Tài chính", categoryColor: "bg-[hsl(var(--success))]", description: "Dữ liệu giao dịch thẻ tín dụng ẩn danh, phục vụ phát triển mô hình rủi ro.", sampleRows: "50.000 bản ghi", access: "Yêu cầu phê duyệt" },
  { id: "MKT-SBX-003", name: "Sandbox Y tế - Hồ sơ bệnh án", provider: "Bộ Y tế", category: "Y tế", categoryColor: "bg-[hsl(var(--warning))]", description: "Hồ sơ bệnh án ẩn danh từ hệ thống quản lý bệnh viện, dùng để phân tích y tế cộng đồng.", sampleRows: "25.000 bản ghi", access: "Yêu cầu phê duyệt" },
  { id: "MKT-SBX-004", name: "Sandbox Giao thông - Mật độ lưu thông", provider: "Sở GTVT Hà Nội", category: "Giao thông", categoryColor: "bg-[hsl(var(--primary))]", description: "Dữ liệu camera giao thông ẩn danh, phân tích mật độ và tốc độ lưu thông.", sampleRows: "100.000 bản ghi", access: "Công khai" },
  { id: "MKT-SBX-005", name: "Sandbox Thuế - Tra cứu MST", provider: "Tổng cục Thuế", category: "Thuế", categoryColor: "bg-destructive", description: "API tra cứu mã số thuế doanh nghiệp với dữ liệu mẫu.", sampleRows: "5.000 bản ghi", access: "Công khai" },
  { id: "MKT-SBX-006", name: "Sandbox BHXH - Lịch sử đóng bảo hiểm", provider: "BHXH Việt Nam", category: "Bảo hiểm", categoryColor: "bg-[hsl(var(--info))]", description: "Dữ liệu lịch sử đóng BHXH ẩn danh, dùng để kiểm thử tích hợp.", sampleRows: "30.000 bản ghi", access: "Yêu cầu phê duyệt" },
];

const BuyerSandbox = () => {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState<"my" | "marketplace">("my");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMarketplace = marketplaceSandboxes.filter(s =>
    searchTerm === "" || s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Sandbox</h1>
              <p className="text-muted-foreground mt-1">
                Thử nghiệm tích hợp API trên dữ liệu mẫu ẩn danh trong môi trường an toàn
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2" onClick={() => toast.success("Tạo sandbox mới")}>
                <FlaskConical className="w-4 h-4" />
                Sandbox mới
              </Button>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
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

          {/* View toggle */}
          <div className="flex items-center gap-1 mb-6 border-b">
            <button onClick={() => setActiveView("my")} className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeView === "my" ? "border-[hsl(var(--primary))] text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
              Sandbox của tôi
              <span className="ml-1.5 text-xs bg-muted px-1.5 py-0.5 rounded-full">{sandboxSessions.length}</span>
            </button>
            <button onClick={() => setActiveView("marketplace")} className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeView === "marketplace" ? "border-[hsl(var(--primary))] text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
              Khám phá Sandbox
              <span className="ml-1.5 text-xs bg-muted px-1.5 py-0.5 rounded-full">{marketplaceSandboxes.length}</span>
            </button>
          </div>

          {activeView === "my" ? (
            /* My Sandbox Sessions */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sandboxSessions.map((session) => (
                <Card key={session.id} className="p-5">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${session.status === "Hoạt động" ? "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]" : "bg-muted text-muted-foreground"}`}>
                      <FlaskConical className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-muted-foreground">{session.id}</span>
                        <Badge variant={session.status === "Hoạt động" ? "default" : "secondary"} className={session.status === "Hoạt động" ? "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-0 text-xs" : "text-xs"}>
                          {session.status}
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-foreground">{session.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{session.dataset}</p>
                      <p className="text-xs text-muted-foreground mt-1">{session.queries} queries · {session.expiry}</p>
                    </div>
                    <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground" onClick={() => navigate(`/buyer/sandbox/${session.id}`)}>
                      <Eye className="w-4 h-4" />
                      Mở
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            /* Marketplace */
            <div className="space-y-4">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Tìm sandbox theo tên hoặc lĩnh vực..." className="pl-9" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredMarketplace.map((sbx) => (
                  <Card key={sbx.id} className="p-5 flex flex-col">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={`${sbx.categoryColor} text-white border-0 text-xs`}>{sbx.category}</Badge>
                      <Badge variant="outline" className="text-xs gap-1">
                        {sbx.access === "Công khai" ? <Globe className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                        {sbx.access}
                      </Badge>
                    </div>
                    <h3 className="font-semibold text-foreground text-sm mb-1">{sbx.name}</h3>
                    <p className="text-xs text-muted-foreground mb-1">{sbx.provider}</p>
                    <p className="text-xs text-muted-foreground flex-1 mb-3">{sbx.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Database className="w-3 h-3" />{sbx.sampleRows}
                      </span>
                      <Button size="sm" className="gap-1" onClick={() => { navigate("/buyer/sandbox/registration"); toast.info("Đăng ký sandbox: " + sbx.name); }}>
                        <Plus className="w-3 h-3" /> Đăng ký
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default BuyerSandbox;
