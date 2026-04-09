import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Key } from "lucide-react";

const scopeOptions = [
  { id: "vneid", label: "VNeID - Xác thực định danh" },
  { id: "thue", label: "Thuế - Tra cứu MST" },
  { id: "doanhnghiep", label: "Doanh nghiệp - Tra cứu DN" },
  { id: "bhxh", label: "BHXH - Tra cứu BHXH" },
  { id: "giaothong", label: "Giao thông - Realtime" },
  { id: "giaoduc", label: "Giáo dục - Danh mục trường" },
];

const BuyerApiKeyCreate = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [env, setEnv] = useState("production");
  const [rateLimit, setRateLimit] = useState("1000");
  const [selectedScopes, setSelectedScopes] = useState<string[]>([]);
  const [ipWhitelist, setIpWhitelist] = useState("");

  const toggleScope = (id: string) => {
    setSelectedScopes((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleCreate = () => {
    if (!name.trim()) {
      toast.error("Vui lòng nhập tên API Key");
      return;
    }
    if (selectedScopes.length === 0) {
      toast.error("Vui lòng chọn ít nhất 1 phạm vi truy cập");
      return;
    }
    toast.success("Đã tạo API Key mới thành công!");
    navigate("/buyer/api-keys");
  };

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          <Button variant="ghost" size="sm" className="mb-4" onClick={() => navigate("/buyer/api-keys")}>
            <ArrowLeft className="h-4 w-4 mr-1" /> API Keys & Token
          </Button>

          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Key className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Tạo API Key mới</h1>
              <p className="text-sm text-muted-foreground">Tạo khóa truy cập mới cho các dịch vụ dữ liệu</p>
            </div>
          </div>

          <div className="max-w-2xl space-y-6">
            <Card className="p-5">
              <h3 className="font-semibold text-foreground mb-4">Thông tin cơ bản</h3>
              <div className="space-y-4">
                <div>
                  <Label>Tên API Key</Label>
                  <Input className="mt-1" placeholder="VD: Production KYC, Staging Test..." value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Môi trường</Label>
                    <Select value={env} onValueChange={setEnv}>
                      <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="production">Production (sdl_live_)</SelectItem>
                        <SelectItem value="staging">Staging (sdl_test_)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Rate limit (lượt/phút)</Label>
                    <Input className="mt-1" type="number" value={rateLimit} onChange={(e) => setRateLimit(e.target.value)} />
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-5">
              <h3 className="font-semibold text-foreground mb-4">Phạm vi truy cập (Scope)</h3>
              <div className="space-y-3">
                {scopeOptions.map((scope) => (
                  <div key={scope.id} className="flex items-center gap-3">
                    <Checkbox id={scope.id} checked={selectedScopes.includes(scope.id)} onCheckedChange={() => toggleScope(scope.id)} />
                    <label htmlFor={scope.id} className="text-sm text-foreground cursor-pointer">{scope.label}</label>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-5">
              <h3 className="font-semibold text-foreground mb-4">Bảo mật</h3>
              <div>
                <Label>IP Whitelist (tùy chọn)</Label>
                <Input className="mt-1 font-mono text-xs" placeholder="VD: 10.0.1.0/24, 192.168.1.100" value={ipWhitelist} onChange={(e) => setIpWhitelist(e.target.value)} />
                <p className="text-xs text-muted-foreground mt-1">Chỉ cho phép gọi API từ các IP được liệt kê. Để trống = cho phép tất cả.</p>
              </div>
            </Card>

            <Separator />
            <div className="flex gap-3">
              <Button onClick={handleCreate}>Tạo API Key</Button>
              <Button variant="outline" onClick={() => navigate("/buyer/api-keys")}>Hủy</Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerApiKeyCreate;
