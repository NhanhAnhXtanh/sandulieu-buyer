import { useParams, useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Bell,
  Shield,
  Zap,
  RotateCcw,
  AlertTriangle,
  Save,
} from "lucide-react";

const BuyerSubscriptionSettings = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-muted/30">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6">
            <Button variant="ghost" size="sm" onClick={() => navigate(`/buyer/subscriptions/${id}`)}>
              <ArrowLeft className="h-4 w-4 mr-1" />
              Chi tiết dịch vụ
            </Button>
            <span className="text-muted-foreground">/</span>
            <span className="text-sm text-muted-foreground">Cài đặt</span>
          </div>

          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-xl font-bold text-foreground">Cài đặt dịch vụ</h1>
              <p className="text-sm text-muted-foreground mt-1">Mã dịch vụ: {id}</p>
            </div>
            <Button size="sm" onClick={() => { navigate(`/buyer/subscriptions/${id}`); }}>
              <Save className="h-4 w-4 mr-1" />
              Lưu thay đổi
            </Button>
          </div>

          <div className="space-y-6">
            {/* Quota Settings */}
            <Card className="p-5">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="h-5 w-5 text-[hsl(var(--info))]" />
                <h3 className="font-semibold text-foreground">Hạn mức sử dụng</h3>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm">Hạn mức tháng (lượt gọi)</Label>
                    <Input type="number" defaultValue={100000} className="mt-1" />
                  </div>
                  <div>
                    <Label className="text-sm">Rate limit (lượt/phút)</Label>
                    <Input type="number" defaultValue={1000} className="mt-1" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Cảnh báo khi đạt ngưỡng</p>
                    <p className="text-xs text-muted-foreground">Nhận thông báo khi sử dụng gần hết hạn mức</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div>
                  <Label className="text-sm">Ngưỡng cảnh báo (%)</Label>
                  <Select defaultValue="80">
                    <SelectTrigger className="mt-1 w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="50">50%</SelectItem>
                      <SelectItem value="70">70%</SelectItem>
                      <SelectItem value="80">80%</SelectItem>
                      <SelectItem value="90">90%</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>

            {/* Auto Renewal */}
            <Card className="p-5">
              <div className="flex items-center gap-2 mb-4">
                <RotateCcw className="h-5 w-5 text-[hsl(var(--success))]" />
                <h3 className="font-semibold text-foreground">Gia hạn tự động</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Bật gia hạn tự động</p>
                    <p className="text-xs text-muted-foreground">Tự động gia hạn khi hết hạn hợp đồng</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div>
                  <Label className="text-sm">Chu kỳ gia hạn</Label>
                  <Select defaultValue="12">
                    <SelectTrigger className="mt-1 w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 tháng</SelectItem>
                      <SelectItem value="3">3 tháng</SelectItem>
                      <SelectItem value="6">6 tháng</SelectItem>
                      <SelectItem value="12">12 tháng</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm">Phương thức thanh toán</Label>
                  <Select defaultValue="bank">
                    <SelectTrigger className="mt-1 w-60">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bank">Chuyển khoản ngân hàng</SelectItem>
                      <SelectItem value="wallet">Ví điện tử</SelectItem>
                      <SelectItem value="contract">Theo hợp đồng</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>

            {/* Notifications */}
            <Card className="p-5">
              <div className="flex items-center gap-2 mb-4">
                <Bell className="h-5 w-5 text-[hsl(var(--warning))]" />
                <h3 className="font-semibold text-foreground">Thông báo</h3>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Thông báo khi gần hết hạn mức", desc: "Gửi email khi sử dụng đạt ngưỡng cảnh báo", default: true },
                  { label: "Thông báo lỗi API", desc: "Cảnh báo khi tỷ lệ lỗi vượt ngưỡng cho phép", default: true },
                  { label: "Báo cáo sử dụng hàng tuần", desc: "Gửi báo cáo tổng hợp mỗi thứ Hai", default: false },
                  { label: "Thông báo bảo trì", desc: "Cập nhật lịch bảo trì và nâng cấp từ nhà cung cấp", default: true },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-2">
                    <div>
                      <p className="text-sm font-medium text-foreground">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                    <Switch defaultChecked={item.default} />
                  </div>
                ))}
              </div>
            </Card>

            {/* Security */}
            <Card className="p-5">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="h-5 w-5 text-primary" />
                <h3 className="font-semibold text-foreground">Bảo mật</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">IP Whitelist</p>
                    <p className="text-xs text-muted-foreground">Chỉ cho phép gọi API từ các IP đã đăng ký</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div>
                  <Label className="text-sm">Danh sách IP cho phép</Label>
                  <Input defaultValue="10.0.1.0/24, 192.168.1.100" className="mt-1 font-mono text-xs" />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Ghi log truy cập</p>
                    <p className="text-xs text-muted-foreground">Lưu lại toàn bộ nhật ký gọi API</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </Card>

            {/* Danger Zone */}
            <Card className="p-5 border-[hsl(var(--destructive))]/30">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="h-5 w-5 text-[hsl(var(--destructive))]" />
                <h3 className="font-semibold text-[hsl(var(--destructive))]">Vùng nguy hiểm</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Tạm ngừng dịch vụ</p>
                    <p className="text-xs text-muted-foreground">Dừng tạm thời, có thể kích hoạt lại</p>
                  </div>
                  <Button variant="outline" size="sm">Tạm ngừng</Button>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Hủy đăng ký</p>
                    <p className="text-xs text-muted-foreground">Hủy vĩnh viễn dịch vụ này. Không thể hoàn tác.</p>
                  </div>
                  <Button variant="destructive" size="sm">Hủy đăng ký</Button>
                </div>
              </div>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerSubscriptionSettings;
