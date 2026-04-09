import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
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
import { ArrowLeft, Key, Save } from "lucide-react";

const scopeOptions = [
  { id: "vneid", label: "VNeID - Xác thực định danh" },
  { id: "thue", label: "Thuế - Tra cứu MST" },
  { id: "doanhnghiep", label: "Doanh nghiệp - Tra cứu DN" },
  { id: "bhxh", label: "BHXH - Tra cứu BHXH" },
  { id: "giaothong", label: "Giao thông - Realtime" },
  { id: "giaoduc", label: "Giáo dục - Danh mục trường" },
];

const BuyerApiKeyEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState("Production KYC");
  const [rateLimit, setRateLimit] = useState("10000");
  const [selectedScopes, setSelectedScopes] = useState<string[]>(["vneid", "thue", "doanhnghiep"]);
  const [ipWhitelist, setIpWhitelist] = useState("10.0.1.0/24, 192.168.1.100");

  const toggleScope = (scopeId: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scopeId) ? prev.filter((s) => s !== scopeId) : [...prev, scopeId]
    );
  };

  const handleSave = () => {
    if (!name.trim()) {
      toast.error("Vui lòng nhập tên API Key");
      return;
    }
    toast.success("Đã lưu thay đổi thành công!");
    navigate(`/buyer/api-keys/${id}`);
  };

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          <Button variant="ghost" size="sm" className="mb-4" onClick={() => navigate(`/buyer/api-keys/${id}`)}>
            <ArrowLeft className="h-4 w-4 mr-1" /> Chi tiết API Key
          </Button>

          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Key className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Chỉnh sửa API Key</h1>
                <p className="text-sm text-muted-foreground">Mã key: {id}</p>
              </div>
            </div>
            <Button onClick={handleSave}>
              <Save className="h-4 w-4 mr-1" /> Lưu thay đổi
            </Button>
          </div>

          <div className="max-w-2xl space-y-6">
            <Card className="p-5">
              <h3 className="font-semibold text-foreground mb-4">Thông tin cơ bản</h3>
              <div className="space-y-4">
                <div>
                  <Label>Tên API Key</Label>
                  <Input className="mt-1" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div>
                  <Label>Rate limit (lượt/phút)</Label>
                  <Input className="mt-1" type="number" value={rateLimit} onChange={(e) => setRateLimit(e.target.value)} />
                </div>
              </div>
            </Card>

            <Card className="p-5">
              <h3 className="font-semibold text-foreground mb-4">Phạm vi truy cập (Scope)</h3>
              <div className="space-y-3">
                {scopeOptions.map((scope) => (
                  <div key={scope.id} className="flex items-center gap-3">
                    <Checkbox id={`edit-${scope.id}`} checked={selectedScopes.includes(scope.id)} onCheckedChange={() => toggleScope(scope.id)} />
                    <label htmlFor={`edit-${scope.id}`} className="text-sm text-foreground cursor-pointer">{scope.label}</label>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-5">
              <h3 className="font-semibold text-foreground mb-4">Bảo mật</h3>
              <div>
                <Label>IP Whitelist (tùy chọn)</Label>
                <Input className="mt-1 font-mono text-xs" value={ipWhitelist} onChange={(e) => setIpWhitelist(e.target.value)} />
                <p className="text-xs text-muted-foreground mt-1">Để trống = cho phép tất cả IP.</p>
              </div>
            </Card>

            <Separator />
            <div className="flex gap-3">
              <Button onClick={handleSave}>Lưu thay đổi</Button>
              <Button variant="outline" onClick={() => navigate(`/buyer/api-keys/${id}`)}>Hủy</Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerApiKeyEdit;
