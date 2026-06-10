import { useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FlaskConical, Activity, Database, Eye } from "lucide-react";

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

const BuyerSandboxMy = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">Sandbox của tôi</h1>
            <p className="text-muted-foreground mt-1">Các sandbox bạn đang sử dụng</p>
          </div>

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
        </main>
      </div>
    </div>
  );
};

export default BuyerSandboxMy;
