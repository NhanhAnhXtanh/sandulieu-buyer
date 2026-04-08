import { useState } from "react";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import {
  Building2, Users, Shield, Bell, Eye, Globe,
  Upload, Trash2
} from "lucide-react";

const tabs = [
  { id: "org", label: "Tổ chức", icon: Building2 },
  { id: "members", label: "Thành viên & Phân quyền", icon: Users },
  { id: "security", label: "Bảo mật", icon: Shield },
  { id: "notifications", label: "Thông báo", icon: Bell },
  { id: "display", label: "Hiển thị & Ngôn ngữ", icon: Eye },
];

const members = [
  { name: "Nguyễn Văn An", email: "an.nguyen@fintech.vn", role: "Admin", status: "Hoạt động" },
  { name: "Trần Thị Bình", email: "binh.tran@fintech.vn", role: "Editor", status: "Hoạt động" },
  { name: "Lê Minh Cường", email: "cuong.le@fintech.vn", role: "Viewer", status: "Đã mời" },
];

const BuyerSettings = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("org");

  const handleSave = () => {
    toast({ title: "Đã lưu thay đổi thành công!" });
  };

  return (
    <div className="flex min-h-screen w-full bg-muted/30">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col">
        <BuyerHeader />
        <main className="flex-1 p-6 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Cài đặt tài khoản</h1>
            <p className="text-muted-foreground mt-1">Quản lý thông tin tổ chức, thành viên, bảo mật và tùy chọn cá nhân</p>
          </div>

          <div className="flex gap-6">
            {/* Sidebar tabs */}
            <div className="w-52 flex-shrink-0 space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors text-left ${
                    activeTab === tab.id
                      ? "bg-primary text-primary-foreground font-medium"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              {activeTab === "org" && <OrgTab onSave={handleSave} />}
              {activeTab === "members" && <MembersTab />}
              {activeTab === "security" && <SecurityTab onSave={handleSave} />}
              {activeTab === "notifications" && <NotificationsTab onSave={handleSave} />}
              {activeTab === "display" && <DisplayTab onSave={handleSave} />}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

const OrgTab = ({ onSave }: { onSave: () => void }) => (
  <Card className="border">
    <CardHeader>
      <CardTitle className="flex items-center gap-2 text-lg">
        <Building2 className="h-5 w-5" /> Thông tin doanh nghiệp
      </CardTitle>
      <p className="text-sm text-muted-foreground">Các thông tin này được xác thực qua ĐMDC và hiển thị cho sellers</p>
    </CardHeader>
    <CardContent className="space-y-6">
      {/* Logo */}
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-xl bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold">
          FT
        </div>
        <Button variant="outline" size="sm"><Upload className="h-4 w-4 mr-2" /> Tải logo mới</Button>
        <button className="text-sm text-destructive hover:underline">Xóa</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label>Tên tổ chức *</Label>
          <Input defaultValue="Công ty TNHH FinTech Việt" className="mt-1.5" />
        </div>
        <div>
          <Label>Tên tiếng Anh</Label>
          <Input defaultValue="FinTech Vietnam Co., Ltd" className="mt-1.5" />
        </div>
        <div>
          <Label>Mã số thuế *</Label>
          <div className="relative mt-1.5">
            <Input defaultValue="0108234567" />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-green-600 flex items-center gap-1">
              <span className="inline-block w-2 h-2 rounded-full bg-green-500" /> ĐMDC ✓
            </span>
          </div>
        </div>
        <div>
          <Label>Loại hình</Label>
          <Select defaultValue="tnhh">
            <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="tnhh">Công ty TNHH</SelectItem>
              <SelectItem value="cp">Công ty Cổ phần</SelectItem>
              <SelectItem value="dn">Doanh nghiệp tư nhân</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label>Địa chỉ trụ sở *</Label>
        <Input defaultValue="Tầng 15, Tòa nhà Việt Tower, Số 88 Láng Hạ, Phường Láng Hạ, Quận Đống Đa, Hà Nội" className="mt-1.5" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label>Website</Label>
          <Input defaultValue="https://fintech.vn" className="mt-1.5" />
        </div>
        <div>
          <Label>Lĩnh vực</Label>
          <Select defaultValue="fintech">
            <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="fintech">Tài chính công nghệ (FinTech)</SelectItem>
              <SelectItem value="bank">Ngân hàng</SelectItem>
              <SelectItem value="insurance">Bảo hiểm</SelectItem>
              <SelectItem value="gov">Cơ quan nhà nước</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Số nhân viên</Label>
          <Input defaultValue="120" className="mt-1.5" />
        </div>
        <div>
          <Label>Năm thành lập</Label>
          <Input defaultValue="2019" className="mt-1.5" />
        </div>
      </div>

      <div>
        <Label>Mô tả ngắn</Label>
        <Textarea
          defaultValue="FinTech Việt là nền tảng cung cấp dịch vụ cho vay tiêu dùng online và xác thực danh tính cho các doanh nghiệp tài chính."
          className="mt-1.5"
          rows={3}
        />
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <Button variant="outline">Hủy</Button>
        <Button onClick={onSave}>Lưu thay đổi</Button>
      </div>
    </CardContent>
  </Card>
);

const MembersTab = () => {
  const { toast } = useToast();
  return (
    <Card className="border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Users className="h-5 w-5" /> Thành viên & Phân quyền
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">Quản lý người dùng trong tổ chức</p>
          </div>
          <Button onClick={() => toast({ title: "Mời thành viên mới" })}>
            + Mời thành viên
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {members.map((m) => (
            <div key={m.email} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                  {m.name.split(" ").map(w => w[0]).slice(-2).join("")}
                </div>
                <div>
                  <p className="font-medium text-sm text-foreground">{m.name}</p>
                  <p className="text-xs text-muted-foreground">{m.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs px-2 py-1 rounded ${m.status === "Hoạt động" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                  {m.status}
                </span>
                <Select defaultValue={m.role.toLowerCase()}>
                  <SelectTrigger className="w-28 h-8 text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="editor">Editor</SelectItem>
                    <SelectItem value="viewer">Viewer</SelectItem>
                  </SelectContent>
                </Select>
                <button className="text-muted-foreground hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

const SecurityTab = ({ onSave }: { onSave: () => void }) => (
  <Card className="border">
    <CardHeader>
      <CardTitle className="flex items-center gap-2 text-lg">
        <Shield className="h-5 w-5" /> Bảo mật
      </CardTitle>
    </CardHeader>
    <CardContent className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-sm text-foreground">Xác thực hai yếu tố (2FA)</p>
            <p className="text-xs text-muted-foreground">Bắt buộc OTP khi đăng nhập</p>
          </div>
          <Switch defaultChecked />
        </div>
        <Separator />
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-sm text-foreground">IP Whitelist</p>
            <p className="text-xs text-muted-foreground">Chỉ cho phép truy cập từ các IP được phê duyệt</p>
          </div>
          <Switch />
        </div>
        <Separator />
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-sm text-foreground">Tự động đăng xuất</p>
            <p className="text-xs text-muted-foreground">Đăng xuất sau thời gian không hoạt động</p>
          </div>
          <Select defaultValue="30">
            <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="15">15 phút</SelectItem>
              <SelectItem value="30">30 phút</SelectItem>
              <SelectItem value="60">60 phút</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Separator />
        <div>
          <Label>Đổi mật khẩu</Label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-2">
            <Input type="password" placeholder="Mật khẩu hiện tại" />
            <Input type="password" placeholder="Mật khẩu mới" />
            <Input type="password" placeholder="Xác nhận mật khẩu" />
          </div>
        </div>
      </div>
      <div className="flex justify-end gap-3">
        <Button variant="outline">Hủy</Button>
        <Button onClick={onSave}>Lưu thay đổi</Button>
      </div>
    </CardContent>
  </Card>
);

const NotificationsTab = ({ onSave }: { onSave: () => void }) => {
  const notifSettings = [
    { label: "Đơn hàng mới", desc: "Thông báo khi có đơn hàng được tạo", email: true, push: true },
    { label: "Thanh toán", desc: "Cập nhật trạng thái thanh toán", email: true, push: false },
    { label: "API Key hết hạn", desc: "Cảnh báo trước 7 ngày", email: true, push: true },
    { label: "Báo cáo tuần", desc: "Tổng hợp hoạt động hàng tuần", email: true, push: false },
    { label: "Bảo mật", desc: "Đăng nhập lạ, thay đổi quyền", email: true, push: true },
  ];

  return (
    <Card className="border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Bell className="h-5 w-5" /> Thông báo
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-[1fr_80px_80px] gap-2 text-xs text-muted-foreground font-medium px-1">
          <span></span>
          <span className="text-center">Email</span>
          <span className="text-center">Push</span>
        </div>
        {notifSettings.map((n) => (
          <div key={n.label} className="grid grid-cols-[1fr_80px_80px] items-center gap-2 py-2 border-b last:border-0">
            <div>
              <p className="font-medium text-sm text-foreground">{n.label}</p>
              <p className="text-xs text-muted-foreground">{n.desc}</p>
            </div>
            <div className="flex justify-center"><Switch defaultChecked={n.email} /></div>
            <div className="flex justify-center"><Switch defaultChecked={n.push} /></div>
          </div>
        ))}
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="outline">Hủy</Button>
          <Button onClick={onSave}>Lưu thay đổi</Button>
        </div>
      </CardContent>
    </Card>
  );
};

const DisplayTab = ({ onSave }: { onSave: () => void }) => (
  <Card className="border">
    <CardHeader>
      <CardTitle className="flex items-center gap-2 text-lg">
        <Globe className="h-5 w-5" /> Hiển thị & Ngôn ngữ
      </CardTitle>
    </CardHeader>
    <CardContent className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label>Ngôn ngữ giao diện</Label>
          <Select defaultValue="vi">
            <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="vi">Tiếng Việt</SelectItem>
              <SelectItem value="en">English</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Múi giờ</Label>
          <Select defaultValue="asia">
            <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="asia">Asia/Ho_Chi_Minh (UTC+7)</SelectItem>
              <SelectItem value="utc">UTC</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Định dạng ngày</Label>
          <Select defaultValue="dmy">
            <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="dmy">DD/MM/YYYY</SelectItem>
              <SelectItem value="mdy">MM/DD/YYYY</SelectItem>
              <SelectItem value="ymd">YYYY-MM-DD</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Đơn vị tiền tệ</Label>
          <Select defaultValue="vnd">
            <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="vnd">VND (₫)</SelectItem>
              <SelectItem value="usd">USD ($)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div>
          <p className="font-medium text-sm text-foreground">Giao diện tối (Dark mode)</p>
          <p className="text-xs text-muted-foreground">Chuyển sang giao diện nền tối</p>
        </div>
        <Switch />
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <Button variant="outline">Hủy</Button>
        <Button onClick={onSave}>Lưu thay đổi</Button>
      </div>
    </CardContent>
  </Card>
);

export default BuyerSettings;
