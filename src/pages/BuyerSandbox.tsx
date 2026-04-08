import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FlaskConical,
  Activity,
  Database,
  Eye,
  Plus,
} from "lucide-react";

const statCards = [
  { label: "Sessions đang hoạt động", value: "5", icon: Activity, color: "text-[hsl(var(--info))]" },
  { label: "Queries hôm nay", value: "128", icon: FlaskConical, color: "text-[hsl(var(--warning))]" },
  { label: "Datasets khả dụng", value: "42", icon: Database, color: "text-[hsl(var(--foreground))]" },
];

const featureCards = [
  {
    label: "Sandbox Environment",
    badgeColor: "bg-[hsl(var(--success))]",
    title: "Thử nghiệm an toàn",
    desc: "Dữ liệu mẫu ẩn danh + API endpoint giống production · Miễn phí 1.000 calls · Không tính quota",
  },
  {
    label: "Tuân thủ BVDLCN 2025",
    badgeColor: "bg-[hsl(var(--warning))]",
    title: "Bảo mật dữ liệu",
    desc: "Không export raw · Audit đầy đủ · Dữ liệu mẫu được ẩn danh hoàn toàn",
  },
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
  {
    id: "SBX-2026-04-0142",
    title: "Test KYC workflow với VNeID",
    dataset: "DV-DC-001 (link bản ghi nhau)",
    status: "Hoạt động",
    queries: 248,
    expiry: "Hết hạn 15/04/2026",
  },
  {
    id: "SBX-2026-04-0138",
    title: "Validate schema Tax Lookup",
    dataset: "DV-TC-118",
    status: "Hoạt động",
    queries: 82,
    expiry: "Hết hạn 20/04/2026",
  },
  {
    id: "SBX-2026-04-0129",
    title: "Integration test BHXH",
    dataset: "DV-BHXH-007",
    status: "Kết thúc",
    queries: 0,
    expiry: "Hết hạn Đã kết thúc",
  },
];

const BuyerSandbox = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Title */}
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

          {/* Feature Highlight Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {featureCards.map((card) => (
              <Card key={card.title} className="p-5 bg-sidebar text-sidebar-foreground">
                <Badge className={`${card.badgeColor} text-white border-0 mb-3`}>{card.label}</Badge>
                <h3 className="font-semibold text-lg mb-1">{card.title}</h3>
                <p className="text-sm opacity-80">{card.desc}</p>
              </Card>
            ))}
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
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

          {/* Sandbox Sessions */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <FlaskConical className="w-5 h-5" />
                Sandbox Sessions
              </h2>
              <span className="text-sm text-muted-foreground">3 sessions</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sandboxSessions.map((session) => (
                <Card key={session.id} className="p-5">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      session.status === "Hoạt động" ? "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]" : "bg-muted text-muted-foreground"
                    }`}>
                      <FlaskConical className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-muted-foreground">{session.id}</span>
                        <Badge
                          variant={session.status === "Hoạt động" ? "default" : "secondary"}
                          className={session.status === "Hoạt động"
                            ? "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-0 text-xs"
                            : "text-xs"
                          }
                        >
                          {session.status}
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-foreground">{session.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{session.dataset}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {session.queries} queries · {session.expiry}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="gap-1 text-muted-foreground"
                      onClick={() => navigate(`/buyer/sandbox/${session.id}`)}
                    >
                      <Eye className="w-4 h-4" />
                      Mở
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerSandbox;
