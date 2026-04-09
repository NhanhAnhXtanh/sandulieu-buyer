import { useParams, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft, Key, Copy, RefreshCw, Trash2, Eye, EyeOff, Pencil, Zap, Clock, ShieldCheck, Activity,
} from "lucide-react";
import { useState } from "react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";

const apiKeysData: Record<string, any> = {
  "production-kyc": {
    name: "Production KYC", prefix: "sdl_live_7f4a", fullKey: "sdl_live_7f4a8b2c9d1e3f5a7b9c2d4e6f8a0b1c",
    scope: ["VNeID", "Thuế", "Doanh nghiệp"], env: "Production", status: "Hoạt động",
    calls30d: "124.580", callsToday: "4.823", rateLimit: "10.000/phút", rateLimitUsed: 48,
    created: "02/02/2026", lastUsed: "09/04/2026 14:32", ipWhitelist: "10.0.1.0/24, 192.168.1.100",
  },
  "staging-integration": {
    name: "Staging Integration", prefix: "sdl_test_9b2e", fullKey: "sdl_test_9b2e4f6a8c0d2e4f6a8b0c2d4e6f8a0b",
    scope: ["VNeID"], env: "Staging", status: "Hoạt động",
    calls30d: "12.340", callsToday: "1.200", rateLimit: "5.000/phút", rateLimitUsed: 24,
    created: "15/02/2026", lastUsed: "09/04/2026 13:15", ipWhitelist: "",
  },
};

const recentCalls = [
  { time: "14:32:05", endpoint: "POST /v1/vneid/verify", status: 200, latency: "98ms" },
  { time: "14:31:58", endpoint: "POST /v1/vneid/verify", status: 200, latency: "112ms" },
  { time: "14:31:42", endpoint: "GET /v1/tax/lookup", status: 200, latency: "105ms" },
  { time: "14:31:30", endpoint: "POST /v1/vneid/verify", status: 429, latency: "12ms" },
  { time: "14:31:15", endpoint: "GET /v1/company/info", status: 200, latency: "95ms" },
];

const BuyerApiKeyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showKey, setShowKey] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const key = apiKeysData[id || ""] || apiKeysData["production-kyc"];

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          <Button variant="ghost" size="sm" className="mb-4" onClick={() => navigate("/buyer/api-keys")}>
            <ArrowLeft className="h-4 w-4 mr-1" /> API Keys & Token
          </Button>

          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Key className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-bold text-foreground">{key.name}</h1>
                  <Badge className="bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-[hsl(var(--success))]/30">{key.status}</Badge>
                  <Badge variant="outline">{key.env}</Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">Tạo ngày {key.created} · Sử dụng lần cuối: {key.lastUsed}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => navigate(`/buyer/api-keys/${id}/edit`)}>
                <Pencil className="h-4 w-4 mr-1" /> Chỉnh sửa
              </Button>
              <Button variant="outline" size="sm" onClick={() => toast.success("Đang rotate key...")}>
                <RefreshCw className="h-4 w-4 mr-1" /> Rotate
              </Button>
              <Button variant="destructive" size="sm" onClick={() => setDeleteOpen(true)}>
                <Trash2 className="h-4 w-4 mr-1" /> Thu hồi
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">Lượt gọi 30 ngày</p>
                <Activity className="h-4 w-4 text-[hsl(var(--info))]" />
              </div>
              <p className="text-lg font-bold text-foreground mt-1">{key.calls30d}</p>
            </Card>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">Lượt gọi hôm nay</p>
                <Zap className="h-4 w-4 text-[hsl(var(--warning))]" />
              </div>
              <p className="text-lg font-bold text-foreground mt-1">{key.callsToday}</p>
            </Card>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">Rate limit</p>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-lg font-bold text-foreground mt-1">{key.rateLimit}</p>
              <Progress value={key.rateLimitUsed} className="h-1.5 mt-2" />
            </Card>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">Bảo mật</p>
                <ShieldCheck className="h-4 w-4 text-[hsl(var(--success))]" />
              </div>
              <p className="text-lg font-bold text-foreground mt-1">AES-256</p>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* API Key Value */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-3">API Key</h3>
                <div className="flex items-center gap-2 bg-muted p-3 rounded-lg font-mono text-sm">
                  <span className="flex-1 text-foreground">
                    {showKey ? key.fullKey : key.prefix + "••••••••••••••••••••"}
                  </span>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setShowKey(!showKey)}>
                    {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { navigator.clipboard.writeText(key.fullKey); toast.success("Đã sao chép"); }}>
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </Card>

              {/* Recent Calls */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Lịch sử gọi gần đây</h3>
                <div className="space-y-2">
                  {recentCalls.map((call, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0 text-sm">
                      <span className="text-muted-foreground font-mono text-xs">{call.time}</span>
                      <span className="text-foreground font-mono flex-1 mx-4">{call.endpoint}</span>
                      <Badge variant={call.status === 200 ? "secondary" : "destructive"} className={call.status === 200 ? "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]" : ""}>
                        {call.status}
                      </Badge>
                      <span className="text-muted-foreground ml-3 w-16 text-right">{call.latency}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div className="space-y-6">
              {/* Scope */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-3">Phạm vi truy cập</h3>
                <div className="flex flex-wrap gap-2">
                  {key.scope.map((s: string) => (
                    <Badge key={s} variant="outline" className="text-xs">{s}</Badge>
                  ))}
                </div>
              </Card>

              {/* IP Whitelist */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-3">IP Whitelist</h3>
                {key.ipWhitelist ? (
                  <p className="text-sm font-mono text-foreground">{key.ipWhitelist}</p>
                ) : (
                  <p className="text-sm text-muted-foreground">Không giới hạn IP</p>
                )}
              </Card>
            </div>
          </div>

          {/* Delete Dialog */}
          <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Thu hồi API Key</DialogTitle>
              </DialogHeader>
              <p className="text-sm text-muted-foreground">
                Bạn có chắc muốn thu hồi key <strong>{key.name}</strong>? Hành động này không thể hoàn tác.
              </p>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDeleteOpen(false)}>Hủy</Button>
                <Button variant="destructive" onClick={() => { toast.success("Đã thu hồi key"); setDeleteOpen(false); navigate("/buyer/api-keys"); }}>
                  Thu hồi
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
};

export default BuyerApiKeyDetail;
