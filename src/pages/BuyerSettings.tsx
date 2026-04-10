import { useState } from "react";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import {
  Building2, Users, Shield, Bell, Eye,
  Upload, Trash2, Plus, Smartphone, Mail, Key, Fingerprint,
  Monitor, Moon, Sun, Globe, XCircle, Pencil, CreditCard, FileText, PenTool
} from "lucide-react";

const tabs = [
  { id: "org", label: "Tổ chức", icon: Building2 },
  { id: "members", label: "Thành viên & Phân quyền", icon: Users },
  { id: "security", label: "Bảo mật", icon: Shield },
  { id: "payment", label: "Thanh toán", icon: CreditCard },
  { id: "invoice", label: "Hóa đơn", icon: FileText },
  { id: "signature", label: "Ký số", icon: PenTool },
  { id: "notifications", label: "Thông báo", icon: Bell },
  { id: "display", label: "Hiển thị & Ngôn ngữ", icon: Eye },
];

const membersData = [
  { name: "Nguyễn Văn An", email: "an.nv@fintech.vn", role: "Admin", activity: "Đang online", status: "Đang hoạt động", avatar: "NA" },
  { name: "Trần Thị Bình", email: "binh.tt@fintech.vn", role: "Billing", activity: "15 phút trước", status: "Đang hoạt động", avatar: "TB" },
  { name: "Lê Minh Cường", email: "cuong.lm@fintech.vn", role: "Developer", activity: "2 giờ trước", status: "Đang hoạt động", avatar: "LC" },
  { name: "Phạm Đức Dũng", email: "dung.pd@fintech.vn", role: "Developer", activity: "Hôm qua", status: "Đang hoạt động", avatar: "PD" },
  { name: "Hoàng Thị Em", email: "em.ht@fintech.vn", role: "Viewer", activity: "Chờ duyệt lời mời", status: "Chờ duyệt", avatar: "HE" },
];

const roleDefinitions = [
  { role: "Admin", color: "bg-red-100 text-red-700 border-red-200", desc: "Toàn quyền · Quản lý team · Thanh toán · Mọi API" },
  { role: "Billing", color: "bg-primary/10 text-primary border-primary/20", desc: "Xem & thanh toán · Quản lý phương thức · Không xem API" },
  { role: "Developer", color: "bg-green-100 text-green-700 border-green-200", desc: "Gọi API · Xem subscription · Không thanh toán" },
  { role: "Viewer", color: "bg-gray-100 text-gray-700 border-gray-200", desc: "Chỉ xem dashboard · Không tạo API keys" },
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
            <div className="flex-1 min-w-0">
              {activeTab === "org" && <OrgTab onSave={handleSave} />}
              {activeTab === "members" && <MembersTab />}
              {activeTab === "security" && <SecurityTab />}
              {activeTab === "payment" && <PaymentTab />}
              {activeTab === "invoice" && <InvoiceTab />}
              {activeTab === "signature" && <SignatureTab />}
              {activeTab === "notifications" && <NotificationsTab />}
              {activeTab === "display" && <DisplayTab />}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

/* ==================== Tổ chức ==================== */
const OrgTab = ({ onSave }: { onSave: () => void }) => (
  <Card className="border">
    <CardHeader>
      <CardTitle className="flex items-center gap-2 text-lg">
        <Building2 className="h-5 w-5" /> Thông tin doanh nghiệp
      </CardTitle>
      <p className="text-sm text-muted-foreground">Các thông tin này được xác thực qua ĐMDC và hiển thị cho sellers</p>
    </CardHeader>
    <CardContent className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-xl bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold">FT</div>
        <Button variant="outline" size="sm"><Upload className="h-4 w-4 mr-2" /> Tải logo mới</Button>
        <button className="text-sm text-destructive hover:underline">Xóa</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><Label>Tên tổ chức *</Label><Input defaultValue="Công ty TNHH FinTech Việt" className="mt-1.5" /></div>
        <div><Label>Tên tiếng Anh</Label><Input defaultValue="FinTech Vietnam Co., Ltd" className="mt-1.5" /></div>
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
          <Select defaultValue="tnhh"><SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="tnhh">Công ty TNHH</SelectItem>
              <SelectItem value="cp">Công ty Cổ phần</SelectItem>
              <SelectItem value="dn">Doanh nghiệp tư nhân</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div><Label>Địa chỉ trụ sở *</Label><Input defaultValue="Tầng 15, Tòa nhà Việt Tower, Số 88 Láng Hạ, Phường Láng Hạ, Quận Đống Đa, Hà Nội" className="mt-1.5" /></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><Label>Website</Label><Input defaultValue="https://fintech.vn" className="mt-1.5" /></div>
        <div>
          <Label>Lĩnh vực</Label>
          <Select defaultValue="fintech"><SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="fintech">Tài chính công nghệ (FinTech)</SelectItem>
              <SelectItem value="bank">Ngân hàng</SelectItem>
              <SelectItem value="insurance">Bảo hiểm</SelectItem>
              <SelectItem value="gov">Cơ quan nhà nước</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div><Label>Số nhân viên</Label><Input defaultValue="120" className="mt-1.5" /></div>
        <div><Label>Năm thành lập</Label><Input defaultValue="2019" className="mt-1.5" /></div>
      </div>
      <div>
        <Label>Mô tả ngắn</Label>
        <Textarea defaultValue="FinTech Việt là nền tảng cung cấp dịch vụ cho vay tiêu dùng online và xác thực danh tính cho các doanh nghiệp tài chính." className="mt-1.5" rows={3} />
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <Button variant="outline">Hủy</Button>
        <Button onClick={onSave}>Lưu thay đổi</Button>
      </div>
    </CardContent>
  </Card>
);

/* ==================== Thành viên & Phân quyền ==================== */
const roleColor = (role: string) => {
  switch (role) {
    case "Admin": return "bg-red-100 text-red-700 border-red-200";
    case "Billing": return "bg-primary/10 text-primary border-primary/20";
    case "Developer": return "bg-green-100 text-green-700 border-green-200";
    case "Viewer": return "bg-gray-100 text-gray-700 border-gray-200";
    default: return "bg-gray-100 text-gray-600";
  }
};

const modules = [
  { id: "dashboard", label: "Dashboard" },
  { id: "catalog", label: "Danh mục dịch vụ" },
  { id: "orders", label: "Đơn hàng & Hợp đồng" },
  { id: "subscriptions", label: "Dịch vụ đã đăng ký" },
  { id: "demands", label: "Nhu cầu mua (RFQ)" },
  { id: "auctions", label: "Đấu giá" },
  { id: "sandbox", label: "Sandbox" },
  { id: "apikeys", label: "API Keys" },
  { id: "wallet", label: "Ví & Thanh toán" },
  { id: "transactions", label: "Lịch sử giao dịch" },
  { id: "reconciliation", label: "Đối soát" },
  { id: "analytics", label: "Thống kê & Báo cáo" },
  { id: "quality", label: "Thẩm định chất lượng" },
  { id: "support", label: "Hỗ trợ & Phản ánh" },
  { id: "settings", label: "Cài đặt tài khoản" },
];

const permissionTypes = ["Xem", "Tạo mới", "Chỉnh sửa", "Xóa", "Xuất dữ liệu"];

const defaultRolePermissions: Record<string, Record<string, boolean[]>> = {
  Admin: Object.fromEntries(modules.map(m => [m.id, [true, true, true, true, true]])),
  Billing: Object.fromEntries(modules.map(m => [m.id, 
    ["wallet", "transactions", "reconciliation", "orders"].includes(m.id) 
      ? [true, true, true, false, true] 
      : ["dashboard", "analytics"].includes(m.id) 
        ? [true, false, false, false, true] 
        : [false, false, false, false, false]
  ])),
  Developer: Object.fromEntries(modules.map(m => [m.id, 
    ["apikeys", "sandbox", "catalog", "subscriptions"].includes(m.id) 
      ? [true, true, true, false, false] 
      : ["dashboard", "analytics"].includes(m.id)
        ? [true, false, false, false, false]
        : [false, false, false, false, false]
  ])),
  Viewer: Object.fromEntries(modules.map(m => [m.id, [true, false, false, false, false]])),
};

const MembersTab = () => {
  const { toast } = useToast();
  const [subTab, setSubTab] = useState<"members" | "roles">("members");
  const [editingRole, setEditingRole] = useState<string | null>(null);
  const [permissions, setPermissions] = useState(defaultRolePermissions);
  const [showAddRole, setShowAddRole] = useState(false);
  const [newRoleName, setNewRoleName] = useState("");

  const togglePermission = (role: string, moduleId: string, permIdx: number) => {
    setPermissions(prev => {
      const updated = { ...prev };
      const rolePerms = { ...updated[role] };
      const modPerms = [...rolePerms[moduleId]];
      modPerms[permIdx] = !modPerms[permIdx];
      rolePerms[moduleId] = modPerms;
      updated[role] = rolePerms;
      return updated;
    });
  };

  const handleAddRole = () => {
    if (!newRoleName.trim()) return;
    setPermissions(prev => ({
      ...prev,
      [newRoleName]: Object.fromEntries(modules.map(m => [m.id, [false, false, false, false, false]])),
    }));
    toast({ title: `Đã tạo vai trò "${newRoleName}"` });
    setNewRoleName("");
    setShowAddRole(false);
  };

  const handleDeleteRole = (role: string) => {
    if (role === "Admin") { toast({ title: "Không thể xóa vai trò Admin" }); return; }
    setPermissions(prev => { const u = { ...prev }; delete u[role]; return u; });
    toast({ title: `Đã xóa vai trò "${role}"` });
  };

  return (
    <div className="space-y-6">
      {/* Sub-tabs */}
      <div className="flex gap-2 border-b pb-2">
        <button
          onClick={() => setSubTab("members")}
          className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${subTab === "members" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
        >
          Thành viên
        </button>
        <button
          onClick={() => setSubTab("roles")}
          className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${subTab === "roles" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
        >
          Quản lý vai trò & Phân quyền
        </button>
      </div>

      {subTab === "members" && (
        <>
          <Card className="border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Users className="h-5 w-5" /> Thành viên ({membersData.length}/10)
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">Gói Doanh nghiệp cho phép tối đa 10 thành viên</p>
                </div>
                <Button onClick={() => toast({ title: "Mời thành viên mới" })}>
                  <Plus className="h-4 w-4 mr-2" /> Mời thành viên
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 font-semibold text-muted-foreground uppercase text-xs">Thành viên</th>
                    <th className="text-left py-3 font-semibold text-muted-foreground uppercase text-xs">Vai trò</th>
                    <th className="text-left py-3 font-semibold text-muted-foreground uppercase text-xs">Hoạt động gần nhất</th>
                    <th className="text-left py-3 font-semibold text-muted-foreground uppercase text-xs">Trạng thái</th>
                    <th className="py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {membersData.map((m) => (
                    <tr key={m.email} className="border-b last:border-0">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold text-xs">{m.avatar}</div>
                          <div>
                            <p className="font-semibold text-sm text-foreground">{m.name}</p>
                            <p className="text-xs text-muted-foreground">{m.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4">
                        <Badge variant="outline" className={`text-xs ${roleColor(m.role)}`}>{m.role}</Badge>
                      </td>
                      <td className="py-4 text-sm text-muted-foreground">{m.activity}</td>
                      <td className="py-4">
                        <Badge variant="outline" className={`text-xs ${m.status === "Đang hoạt động" ? "bg-green-100 text-green-700 border-green-200" : "bg-yellow-100 text-yellow-700 border-yellow-200"}`}>
                          {m.status}
                        </Badge>
                      </td>
                      <td className="py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="text-muted-foreground hover:text-foreground"><Pencil className="h-4 w-4" /></button>
                          <button className="text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>

          <Card className="border">
            <CardHeader>
              <CardTitle className="text-base">Định nghĩa vai trò</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.keys(permissions).map((role) => {
                  const def = roleDefinitions.find(r => r.role === role);
                  const color = def?.color || "bg-gray-100 text-gray-700 border-gray-200";
                  return (
                    <div key={role} className="border rounded-lg p-4">
                      <Badge variant="outline" className={`text-xs mb-2 ${color}`}>{role}</Badge>
                      <p className="text-sm text-muted-foreground">{def?.desc || "Vai trò tùy chỉnh"}</p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {subTab === "roles" && (
        <Card className="border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Shield className="h-5 w-5" /> Quản lý vai trò & Phân quyền chi tiết
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">Phân quyền chi tiết tới từng module cho mỗi vai trò trong tổ chức</p>
              </div>
              <div className="flex gap-2">
                {editingRole && (
                  <Button onClick={() => { setEditingRole(null); toast({ title: "Đã lưu phân quyền" }); }}>
                    Lưu thay đổi
                  </Button>
                )}
                <Button variant="outline" onClick={() => setShowAddRole(true)}>
                  <Plus className="h-4 w-4 mr-2" /> Thêm vai trò
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {showAddRole && (
              <div className="flex gap-3 mb-4 p-4 border rounded-lg bg-muted/50">
                <Input
                  placeholder="Tên vai trò mới (VD: Manager, Auditor...)"
                  value={newRoleName}
                  onChange={e => setNewRoleName(e.target.value)}
                  className="max-w-xs"
                />
                <Button size="sm" onClick={handleAddRole}>Tạo</Button>
                <Button size="sm" variant="outline" onClick={() => { setShowAddRole(false); setNewRoleName(""); }}>Hủy</Button>
              </div>
            )}

            {/* Role tabs */}
            <div className="flex flex-wrap gap-2 mb-4">
              {Object.keys(permissions).map(role => (
                <button
                  key={role}
                  onClick={() => setEditingRole(role)}
                  className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${editingRole === role ? "bg-primary text-primary-foreground border-primary" : "bg-background text-foreground border-border hover:bg-accent"}`}
                >
                  {role}
                </button>
              ))}
            </div>

            {editingRole ? (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-foreground">Phân quyền cho vai trò: <span className="text-primary">{editingRole}</span></h3>
                  {editingRole !== "Admin" && (
                    <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" onClick={() => { handleDeleteRole(editingRole); setEditingRole(null); }}>
                      <Trash2 className="h-4 w-4 mr-1" /> Xóa vai trò
                    </Button>
                  )}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border rounded-lg overflow-hidden">
                    <thead>
                      <tr className="bg-muted">
                        <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase w-56">Module</th>
                        {permissionTypes.map(p => (
                          <th key={p} className="text-center py-3 px-3 font-semibold text-muted-foreground text-xs uppercase">{p}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {modules.map(mod => (
                        <tr key={mod.id} className="border-t">
                          <td className="py-3 px-4 font-medium text-foreground">{mod.label}</td>
                          {permissionTypes.map((_, idx) => (
                            <td key={idx} className="text-center py-3 px-3">
                              <Checkbox
                                checked={permissions[editingRole]?.[mod.id]?.[idx] || false}
                                onCheckedChange={() => togglePermission(editingRole, mod.id, idx)}
                                disabled={editingRole === "Admin"}
                              />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {editingRole === "Admin" && (
                  <p className="text-xs text-muted-foreground mt-2">⚠ Vai trò Admin có toàn quyền và không thể chỉnh sửa</p>
                )}
              </div>
            ) : (
              <div className="text-center py-10 text-muted-foreground">
                <Shield className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p className="text-sm">Chọn một vai trò ở trên để xem và chỉnh sửa phân quyền chi tiết</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

/* ==================== Bảo mật ==================== */
const SecurityTab = () => {
  const { toast } = useToast();
  const [ipList, setIpList] = useState([
    { ip: "14.237.0.0/16", label: "Office HN" },
    { ip: "115.75.0.0/16", label: "Office HCM" },
    { ip: "203.162.0.0/16", label: "VPN" },
  ]);

  const twoFaMethods = [
    { icon: Smartphone, label: "TOTP App (Google Authenticator, Authy)", primary: true, enabled: true },
    { icon: Mail, label: "Mã qua SMS", primary: false, enabled: true },
    { icon: Key, label: "Hardware Key (YubiKey, FIDO2)", primary: false, enabled: false },
    { icon: Fingerprint, label: "Passkey / WebAuthn", primary: false, enabled: false },
  ];

  const sessions = [
    { device: "MacBook Pro · Chrome · Hà Nội", ip: "14.237.xxx.xxx", time: "Đang online · Hiện tại", current: true },
    { device: "iPhone 15 · Safari · Hà Nội", ip: "14.237.xxx.yyy", time: "2 giờ trước", current: false },
    { device: "Windows 11 · Edge · TP.HCM", ip: "115.75.xxx.xxx", time: "Hôm qua", current: false },
  ];

  const removeIp = (index: number) => {
    setIpList(prev => prev.filter((_, i) => i !== index));
    toast({ title: "Đã xóa IP" });
  };

  return (
    <div className="space-y-6">
      <Card className="border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg"><Shield className="h-5 w-5" /> Xác thực 2 yếu tố (2FA)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1">
          {twoFaMethods.map((m) => (
            <div key={m.label} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-3">
                <m.icon className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">{m.label}</span>
                {m.primary && <Badge className="bg-primary/10 text-primary text-xs border-primary/20">Chính</Badge>}
              </div>
              <Button
                variant="outline"
                size="sm"
                className={m.enabled ? "text-green-700 border-green-300 bg-green-50" : ""}
                onClick={() => toast({ title: m.enabled ? "Đã tắt" : "Đã kích hoạt" })}
              >
                {m.enabled ? "Đã bật" : "Kích hoạt"}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border">
        <CardHeader>
          <CardTitle className="text-lg">Mật khẩu & Phiên đăng nhập</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <p className="font-semibold text-sm text-foreground">Mật khẩu</p>
              <p className="text-xs text-muted-foreground">Đổi lần cuối: 12/02/2026</p>
            </div>
            <Button variant="outline" size="sm" onClick={() => toast({ title: "Mở form đổi mật khẩu" })}>Đổi mật khẩu</Button>
          </div>
          <div>
            <p className="font-semibold text-sm text-foreground mb-3">Phiên đang hoạt động ({sessions.length})</p>
            <div className="space-y-2">
              {sessions.map((s, i) => (
                <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-sm text-foreground">{s.device}</p>
                      {s.current && <Badge className="bg-green-100 text-green-700 text-xs border-green-200">Hiện tại</Badge>}
                    </div>
                    <p className="text-xs text-muted-foreground">{s.ip} · {s.time}</p>
                  </div>
                  {!s.current && (
                    <button className="text-sm text-destructive hover:underline" onClick={() => toast({ title: "Đã đăng xuất phiên" })}>Đăng xuất</button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border">
        <CardHeader>
          <CardTitle className="text-lg">IP Whitelist (Enterprise)</CardTitle>
          <p className="text-sm text-muted-foreground">Chỉ cho phép truy cập API từ các IP đã khai báo</p>
        </CardHeader>
        <CardContent className="space-y-2">
          {ipList.map((item, i) => (
            <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
              <span className="text-sm font-mono text-foreground">{item.ip} · <span className="text-primary">{item.label}</span></span>
              <button onClick={() => removeIp(i)} className="text-muted-foreground hover:text-destructive">
                <XCircle className="h-4 w-4" />
              </button>
            </div>
          ))}
          <Button variant="outline" size="sm" onClick={() => toast({ title: "Thêm IP mới" })}>
            <Plus className="h-4 w-4 mr-2" /> Thêm IP
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

/* ==================== Thông báo ==================== */
const NotificationsTab = () => {
  const { toast } = useToast();

  const notifSettings = [
    { label: "Cảnh báo quota gần hết", email: true, push: true, webhook: true, freq: "Realtime" },
    { label: "Dịch vụ sắp hết hạn", email: true, push: true, webhook: false, freq: "Hàng ngày" },
    { label: "Dịch vụ mới trong lĩnh vực quan tâm", email: true, push: false, webhook: false, freq: "Hàng tuần" },
    { label: "Consent được thu hồi/thay đổi", email: true, push: true, webhook: true, freq: "Realtime" },
    { label: "Thanh toán & Hóa đơn", email: true, push: true, webhook: false, freq: "Realtime" },
    { label: "Phiên đấu giá mới trong lĩnh vực", email: false, push: true, webhook: false, freq: "Realtime" },
    { label: "Offer mới cho RFQ", email: true, push: true, webhook: false, freq: "Realtime" },
    { label: "Cảnh báo bảo mật", email: true, push: true, webhook: true, freq: "Realtime" },
  ];

  return (
    <div className="space-y-6">
      <Card className="border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg"><Bell className="h-5 w-5" /> Tùy chỉnh thông báo</CardTitle>
          <p className="text-sm text-muted-foreground">Chọn cách nhận thông báo cho từng loại sự kiện</p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 pr-4 font-semibold text-muted-foreground uppercase text-xs">Loại sự kiện</th>
                  <th className="text-center py-3 px-6 font-semibold text-muted-foreground uppercase text-xs">Email</th>
                  <th className="text-center py-3 px-6 font-semibold text-muted-foreground uppercase text-xs">Push</th>
                  <th className="text-center py-3 px-6 font-semibold text-muted-foreground uppercase text-xs">Webhook</th>
                  <th className="text-center py-3 pl-6 font-semibold text-muted-foreground uppercase text-xs">Tần suất</th>
                </tr>
              </thead>
              <tbody>
                {notifSettings.map((n) => (
                  <tr key={n.label} className="border-b last:border-0">
                    <td className="py-3 pr-4 font-medium text-foreground">{n.label}</td>
                    <td className="text-center py-3 px-6"><Checkbox defaultChecked={n.email} /></td>
                    <td className="text-center py-3 px-6"><Checkbox defaultChecked={n.push} /></td>
                    <td className="text-center py-3 px-6"><Checkbox defaultChecked={n.webhook} /></td>
                    <td className="text-center py-3 pl-6">
                      <Select defaultValue={n.freq}>
                        <SelectTrigger className="h-8 text-xs w-28"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Realtime">Realtime</SelectItem>
                          <SelectItem value="Hàng ngày">Hàng ngày</SelectItem>
                          <SelectItem value="Hàng tuần">Hàng tuần</SelectItem>
                        </SelectContent>
                      </Select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card className="border">
        <CardHeader>
          <CardTitle className="text-lg">Webhook endpoints</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <p className="text-sm font-mono text-foreground">https://fintech.vn/webhooks/sdl-events</p>
              <p className="text-xs text-muted-foreground">Last delivery: 2 phút trước · 99,8% success</p>
            </div>
            <Badge className="bg-green-100 text-green-700 border-green-200">Hoạt động</Badge>
          </div>
          <Button variant="outline" size="sm" onClick={() => toast({ title: "Thêm endpoint mới" })}>
            <Plus className="h-4 w-4 mr-2" /> Thêm endpoint
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

/* ==================== Thanh toán ==================== */
const PaymentTab = () => {
  const { toast } = useToast();
  return (
    <div className="space-y-6">
      <Card className="border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg"><CreditCard className="h-5 w-5" /> Phương thức thanh toán</CardTitle>
          <p className="text-sm text-muted-foreground">Quản lý các phương thức thanh toán đã đăng ký</p>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { type: "Thẻ Visa", last4: "****4589", exp: "12/2027", primary: true },
            { type: "Thẻ Mastercard", last4: "****7823", exp: "06/2028", primary: false },
            { type: "Chuyển khoản NH", last4: "Vietcombank - ****1234", exp: "", primary: false },
          ].map((card, i) => (
            <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-3">
                <CreditCard className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">{card.type} · {card.last4}</p>
                  {card.exp && <p className="text-xs text-muted-foreground">Hết hạn: {card.exp}</p>}
                </div>
                {card.primary && <Badge className="bg-primary/10 text-primary text-xs border-primary/20">Mặc định</Badge>}
              </div>
              <div className="flex gap-2">
                {!card.primary && <Button variant="outline" size="sm" onClick={() => toast({ title: "Đã đặt làm mặc định" })}>Đặt mặc định</Button>}
                <button className="text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
          <Button variant="outline" size="sm" onClick={() => toast({ title: "Thêm phương thức thanh toán mới" })}>
            <Plus className="h-4 w-4 mr-2" /> Thêm phương thức
          </Button>
        </CardContent>
      </Card>
      <Card className="border">
        <CardHeader>
          <CardTitle className="text-lg">Lịch sử thanh toán</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead><tr className="border-b">
              <th className="text-left py-3 text-xs text-muted-foreground uppercase font-semibold">Ngày</th>
              <th className="text-left py-3 text-xs text-muted-foreground uppercase font-semibold">Mô tả</th>
              <th className="text-left py-3 text-xs text-muted-foreground uppercase font-semibold">Số tiền</th>
              <th className="text-left py-3 text-xs text-muted-foreground uppercase font-semibold">Trạng thái</th>
            </tr></thead>
            <tbody>
              {[
                { date: "05/04/2026", desc: "Gia hạn DV-DC-001", amount: "18.000.000 đ", status: "Thành công" },
                { date: "01/04/2026", desc: "Mua DV-TC-118", amount: "9.500.000 đ", status: "Thành công" },
                { date: "15/03/2026", desc: "Đặt cọc AUC-2026-0401", amount: "100.000.000 đ", status: "Đã hoàn" },
              ].map((tx, i) => (
                <tr key={i} className="border-b last:border-0">
                  <td className="py-3 text-muted-foreground">{tx.date}</td>
                  <td className="py-3 font-medium text-foreground">{tx.desc}</td>
                  <td className="py-3 font-semibold text-foreground">{tx.amount}</td>
                  <td className="py-3"><Badge variant="outline" className="bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] text-xs">{tx.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
};

/* ==================== Hóa đơn ==================== */
const InvoiceTab = () => {
  const { toast } = useToast();
  return (
    <div className="space-y-6">
      <Card className="border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg"><FileText className="h-5 w-5" /> Thông tin xuất hóa đơn</CardTitle>
          <p className="text-sm text-muted-foreground">Thông tin này sẽ được sử dụng khi xuất hóa đơn GTGT</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><Label>Tên công ty *</Label><Input defaultValue="Công ty TNHH FinTech Việt" className="mt-1.5" /></div>
            <div><Label>Mã số thuế *</Label><Input defaultValue="0108234567" className="mt-1.5" /></div>
            <div className="col-span-2"><Label>Địa chỉ xuất hóa đơn *</Label><Input defaultValue="Tầng 15, Tòa nhà Việt Tower, 88 Láng Hạ, Đống Đa, Hà Nội" className="mt-1.5" /></div>
            <div><Label>Email nhận hóa đơn *</Label><Input defaultValue="billing@fintech.vn" className="mt-1.5" /></div>
            <div><Label>Người nhận</Label><Input defaultValue="Phòng Kế toán" className="mt-1.5" /></div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline">Hủy</Button>
            <Button onClick={() => toast({ title: "Đã lưu thông tin hóa đơn" })}>Lưu thay đổi</Button>
          </div>
        </CardContent>
      </Card>
      <Card className="border">
        <CardHeader>
          <CardTitle className="text-lg">Hóa đơn đã xuất</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead><tr className="border-b">
              <th className="text-left py-3 text-xs text-muted-foreground uppercase font-semibold">Số hóa đơn</th>
              <th className="text-left py-3 text-xs text-muted-foreground uppercase font-semibold">Ngày xuất</th>
              <th className="text-left py-3 text-xs text-muted-foreground uppercase font-semibold">Số tiền</th>
              <th className="text-left py-3 text-xs text-muted-foreground uppercase font-semibold">Trạng thái</th>
              <th className="py-3"></th>
            </tr></thead>
            <tbody>
              {[
                { id: "HD-2026-001", date: "05/04/2026", amount: "19.800.000 đ", status: "Đã gửi" },
                { id: "HD-2026-002", date: "01/04/2026", amount: "10.450.000 đ", status: "Đã gửi" },
              ].map((inv) => (
                <tr key={inv.id} className="border-b last:border-0">
                  <td className="py-3 font-mono text-foreground">{inv.id}</td>
                  <td className="py-3 text-muted-foreground">{inv.date}</td>
                  <td className="py-3 font-semibold text-foreground">{inv.amount}</td>
                  <td className="py-3"><Badge variant="outline" className="bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] text-xs">{inv.status}</Badge></td>
                  <td className="py-3 text-right">
                    <Button variant="ghost" size="sm" onClick={() => toast({ title: "Tải hóa đơn " + inv.id })}>Tải về</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
};

/* ==================== Ký số ==================== */
const SignatureTab = () => {
  const { toast } = useToast();
  return (
    <div className="space-y-6">
      <Card className="border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg"><PenTool className="h-5 w-5" /> Chứng thư số</CardTitle>
          <p className="text-sm text-muted-foreground">Quản lý chứng thư số để ký hợp đồng điện tử và giao dịch</p>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { name: "VNPT-CA", serial: "01A2B3C4D5E6", issuer: "VNPT-CA", expiry: "15/12/2027", status: "active" },
          ].map((cert, i) => (
            <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <p className="text-sm font-medium text-foreground">{cert.name}</p>
                <p className="text-xs text-muted-foreground">Serial: {cert.serial} · Nhà cung cấp: {cert.issuer}</p>
                <p className="text-xs text-muted-foreground">Hết hạn: {cert.expiry}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] text-xs">Đang hoạt động</Badge>
                <button className="text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
          <Button variant="outline" size="sm" onClick={() => toast({ title: "Đăng ký chứng thư số mới" })}>
            <Plus className="h-4 w-4 mr-2" /> Đăng ký chứng thư số
          </Button>
        </CardContent>
      </Card>
      <Card className="border">
        <CardHeader>
          <CardTitle className="text-lg">Cấu hình ký số</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <p className="font-medium text-sm text-foreground">Tự động ký hợp đồng dưới 50 triệu</p>
              <p className="text-xs text-muted-foreground">Các hợp đồng có giá trị dưới 50 triệu đ sẽ được tự động ký</p>
            </div>
            <Checkbox defaultChecked />
          </div>
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <p className="font-medium text-sm text-foreground">Xác thực 2FA trước khi ký</p>
              <p className="text-xs text-muted-foreground">Yêu cầu xác thực 2 yếu tố trước mỗi lần ký số</p>
            </div>
            <Checkbox defaultChecked />
          </div>
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <p className="font-medium text-sm text-foreground">Thông báo khi chứng thư sắp hết hạn</p>
              <p className="text-xs text-muted-foreground">Gửi thông báo 30 ngày trước khi chứng thư hết hạn</p>
            </div>
            <Checkbox defaultChecked />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

/* ==================== Hiển thị & Ngôn ngữ ==================== */
const DisplayTab = () => {
  const [theme, setTheme] = useState("light");

  return (
    <div className="space-y-6">
      <Card className="border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg"><Eye className="h-5 w-5" /> Giao diện</CardTitle>
        </CardHeader>
        <CardContent>
          <Label className="mb-3 block">Chế độ màu</Label>
          <div className="grid grid-cols-3 gap-4">
            {[
              { id: "light", label: "Light", icon: Sun },
              { id: "dark", label: "Dark", icon: Moon },
              { id: "system", label: "Theo hệ thống", icon: Monitor },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={`flex flex-col items-center gap-3 p-6 rounded-lg border-2 transition-colors ${
                  theme === t.id ? "border-primary bg-primary/5" : "border-border hover:border-muted-foreground/30"
                }`}
              >
                <t.icon className="h-6 w-6 text-foreground" />
                <span className="text-sm font-medium text-foreground">{t.label}</span>
                <div className={`w-4 h-4 rounded-full border-2 ${theme === t.id ? "border-primary bg-primary" : "border-muted-foreground/40"}`}>
                  {theme === t.id && (
                    <div className="w-full h-full rounded-full bg-primary flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-foreground" />
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg"><Globe className="h-5 w-5" /> Ngôn ngữ & Khu vực</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Ngôn ngữ</Label>
              <Select defaultValue="vi">
                <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="vi">🇻🇳 Tiếng Việt</SelectItem>
                  <SelectItem value="en">🇬🇧 English</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Múi giờ</Label>
              <Select defaultValue="utc7">
                <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="utc7">(UTC+7) Hà Nội, TP.HCM</SelectItem>
                  <SelectItem value="utc0">(UTC+0) London</SelectItem>
                  <SelectItem value="utc9">(UTC+9) Tokyo</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Định dạng ngày</Label>
              <Select defaultValue="dmy">
                <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="dmy">DD/MM/YYYY (05/04/2026)</SelectItem>
                  <SelectItem value="mdy">MM/DD/YYYY</SelectItem>
                  <SelectItem value="ymd">YYYY-MM-DD</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Định dạng số</Label>
              <Select defaultValue="vn">
                <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="vn">1.234.567,89 (VN)</SelectItem>
                  <SelectItem value="us">1,234,567.89 (US)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Tiền tệ</Label>
              <Select defaultValue="vnd">
                <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="vnd">₫ VND</SelectItem>
                  <SelectItem value="usd">$ USD</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BuyerSettings;
