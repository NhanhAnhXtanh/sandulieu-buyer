import { useState } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import {
  CheckCircle2, Clock, DollarSign, Eye, Settings, ExternalLink, Plus, Database, Search, X, SlidersHorizontal,
} from "lucide-react";
import {
  Sheet, SheetContent, SheetHeader, SheetTitle,
} from "@/components/ui/sheet";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { services, donViOptions, tanSuatOptions, formatOptions, ServiceData } from "@/data/services";
import RegisterServiceDialog from "@/components/RegisterServiceDialog";

interface Subscription {
  id: string;
  name: string;
  provider: string;
  status: "active" | "expiring" | "expired";
  badges: { label: string; variant: "default" | "secondary" | "outline" | "destructive" }[];
  quota: { used: number; total: number; label: string } | null;
  unlimited?: boolean;
  calls30d: string;
  callsTrend: string;
  price: string;
  pricePeriod: string;
  expiry: string;
  expiryWarning?: boolean;
  expiryBadge?: string;
  formats: string[];
}

const subscriptions: Subscription[] = [
  {
    id: "DV-DC-001", name: "Xác thực định danh VNeID", provider: "Cục Cảnh sát QLHC",
    status: "active",
    badges: [{ label: "Doanh nghiệp", variant: "default" }, { label: "Hoạt động", variant: "secondary" }, { label: "Tự động gia hạn", variant: "outline" }],
    quota: { used: 82400, total: 100000, label: "100.000" },
    calls30d: "248.512", callsTrend: "↑ 12% so với tháng trước",
    price: "18.000.000 đ", pricePeriod: "12 tháng", expiry: "15/08/2026", formats: ["API"],
  },
  {
    id: "DV-DN-042", name: "Tra cứu thông tin doanh nghiệp", provider: "Cục QLĐKKD",
    status: "active",
    badges: [{ label: "Tiêu chuẩn", variant: "secondary" }, { label: "Hoạt động", variant: "secondary" }, { label: "Tự động gia hạn", variant: "outline" }],
    quota: { used: 23100, total: 50000, label: "50.000" },
    calls30d: "82.400", callsTrend: "↑ 12% so với tháng trước",
    price: "9.500.000 đ", pricePeriod: "12 tháng", expiry: "30/12/2026", formats: ["API", "File"],
  },
  {
    id: "DV-TC-118", name: "Mã số thuế cá nhân & tình trạng", provider: "Tổng cục Thuế",
    status: "expiring",
    badges: [{ label: "Doanh nghiệp", variant: "default" }, { label: "Sắp hết hạn", variant: "destructive" }],
    quota: { used: 74200, total: 80000, label: "80.000" },
    calls30d: "64.200", callsTrend: "↑ 12% so với tháng trước",
    price: "12.000.000 đ", pricePeriod: "12 tháng", expiry: "10/06/2026",
    expiryWarning: true, expiryBadge: "Gia hạn", formats: ["API"],
  },
  {
    id: "DV-BHXH-007", name: "Quá trình tham gia BHXH", provider: "BHXH Việt Nam",
    status: "active",
    badges: [{ label: "Tiêu chuẩn", variant: "secondary" }, { label: "Hoạt động", variant: "secondary" }, { label: "Tự động gia hạn", variant: "outline" }],
    quota: { used: 11800, total: 30000, label: "30.000" },
    calls30d: "32.600", callsTrend: "↑ 12% so với tháng trước",
    price: "6.500.000 đ", pricePeriod: "12 tháng", expiry: "22/11/2026", formats: ["API"],
  },
  {
    id: "DV-GD-089", name: "Danh mục trường học toàn quốc", provider: "Bộ GD&ĐT",
    status: "active",
    badges: [{ label: "Open Data", variant: "secondary" }, { label: "Hoạt động", variant: "secondary" }],
    quota: null, unlimited: true,
    calls30d: "0", callsTrend: "↑ 12% so với tháng trước",
    price: "Miễn phí", pricePeriod: "Không hạn", expiry: "—", formats: ["File", "DB"],
  },
  {
    id: "DV-GT-051", name: "Giao thông thông minh realtime", provider: "Cục Đường bộ",
    status: "active",
    badges: [{ label: "Streaming", variant: "secondary" }, { label: "Hoạt động", variant: "secondary" }, { label: "Tự động gia hạn", variant: "outline" }],
    quota: null, unlimited: true,
    calls30d: "0", callsTrend: "↑ 12% so với tháng trước",
    price: "5.000.000 đ", pricePeriod: "Hàng tháng", expiry: "Tự động", formats: ["API", "DB"],
  },
  {
    id: "DV-EXP-001", name: "Dịch vụ hết hạn demo", provider: "Demo Provider",
    status: "expired",
    badges: [{ label: "Đã hết hạn", variant: "destructive" }],
    quota: { used: 0, total: 10000, label: "10.000" },
    calls30d: "0", callsTrend: "",
    price: "3.000.000 đ", pricePeriod: "6 tháng", expiry: "01/01/2026", formats: ["API"],
  },
];

const statCards = [
  { label: "Đang hoạt động", value: subscriptions.filter(s => s.status === "active").length.toString(), icon: CheckCircle2, color: "text-[hsl(var(--success))]" },
  { label: "Sắp hết hạn (30 ngày)", value: subscriptions.filter(s => s.status === "expiring").length.toString(), icon: Clock, color: "text-[hsl(var(--warning))]" },
  { label: "Chi phí/tháng", value: "28.450.000 đ", icon: DollarSign, color: "text-foreground" },
];

const BuyerSubscriptions = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("active");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [newSubOpen, setNewSubOpen] = useState(false);

  // Filter states
  const [filterSearch, setFilterSearch] = useState("");
  const [selectedDonVi, setSelectedDonVi] = useState<string[]>([]);
  const [selectedTanSuat, setSelectedTanSuat] = useState<string[]>([]);
  const [selectedFormats, setSelectedFormats] = useState<string[]>([]);

  // New subscription
  const [newSubSearch, setNewSubSearch] = useState("");
  const [selectedNewService, setSelectedNewService] = useState<ServiceData | null>(null);
  const [registerOpen, setRegisterOpen] = useState(false);

  const toggleMulti = (list: string[], setList: (v: string[]) => void, value: string) => {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  const activeFilterCount = selectedDonVi.length + selectedTanSuat.length + selectedFormats.length + (filterSearch ? 1 : 0);

  const clearAllFilters = () => {
    setFilterSearch(""); setSelectedDonVi([]); setSelectedTanSuat([]); setSelectedFormats([]);
  };

  const applyFilters = () => {
    setFilterOpen(false);
    toast.success(`Đã áp dụng ${activeFilterCount} điều kiện lọc`);
  };

  const getFilteredSubs = () => {
    let filtered = subscriptions;
    if (activeTab === "active") filtered = filtered.filter(s => s.status === "active");
    else if (activeTab === "expiring") filtered = filtered.filter(s => s.status === "expiring");
    else if (activeTab === "expired") filtered = filtered.filter(s => s.status === "expired");
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(s => s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q));
    }
    return filtered;
  };

  const filteredSubs = getFilteredSubs();
  const counts = {
    active: subscriptions.filter(s => s.status === "active").length,
    expiring: subscriptions.filter(s => s.status === "expiring").length,
    expired: subscriptions.filter(s => s.status === "expired").length,
    all: subscriptions.length,
  };

  const filteredNewServices = newSubSearch
    ? services.filter(s => s.name.toLowerCase().includes(newSubSearch.toLowerCase()) || s.id.toLowerCase().includes(newSubSearch.toLowerCase()))
    : services;

  const handleSelectNewService = (svc: ServiceData) => {
    setSelectedNewService(svc);
    setNewSubOpen(false);
    setRegisterOpen(true);
  };

  return (
    <div className="flex min-h-screen bg-muted/30">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Dịch vụ đã đăng ký</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Quản lý {subscriptions.length} dịch vụ dữ liệu — Cấu hình hạn mức, gia hạn và nhật ký kiểm toán
              </p>
            </div>
            <Button size="sm" className="bg-primary text-primary-foreground" onClick={() => setNewSubOpen(true)}>
              <Plus className="h-4 w-4 mr-1" />
              Đăng ký thêm
            </Button>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {statCards.map((stat) => (
              <Card key={stat.label} className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                </div>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </Card>
            ))}
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-4">
            <TabsList>
              <TabsTrigger value="active">Hoạt động ({counts.active})</TabsTrigger>
              <TabsTrigger value="expiring">Sắp hết hạn ({counts.expiring})</TabsTrigger>
              <TabsTrigger value="expired">Đã hết hạn ({counts.expired})</TabsTrigger>
              <TabsTrigger value="all">Tất cả ({counts.all})</TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Search + Filter */}
          <div className="flex gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Tìm theo tên, mã dịch vụ..." className="pl-9 pr-9" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <Button variant={activeFilterCount > 0 ? "default" : "outline"} className="gap-1.5" onClick={() => setFilterOpen(true)}>
              <SlidersHorizontal className="w-4 h-4" />
              Bộ lọc
              {activeFilterCount > 0 && (
                <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 justify-center text-xs bg-primary-foreground text-primary">
                  {activeFilterCount}
                </Badge>
              )}
            </Button>
            {activeFilterCount > 0 && (
              <Button variant="ghost" size="sm" onClick={clearAllFilters} className="text-destructive hover:text-destructive">
                <X className="w-4 h-4 mr-1" /> Xóa bộ lọc
              </Button>
            )}
          </div>

          {/* Filter Sheet */}
          <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
            <SheetContent className="w-[420px] sm:w-[420px] overflow-y-auto">
              <SheetHeader><SheetTitle>Bộ lọc dịch vụ</SheetTitle></SheetHeader>
              <div className="space-y-5 mt-4">
                <div>
                  <Label className="text-sm font-medium">Tìm kiếm</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="Tìm theo tên, mã dịch vụ..." className="pl-9 pr-9" value={filterSearch} onChange={(e) => setFilterSearch(e.target.value)} />
                    {filterSearch && (
                      <button onClick={() => setFilterSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
                <Separator />
                <MultiSelectFilter label="Đơn vị chủ quản" options={donViOptions} selected={selectedDonVi} onToggle={(v) => toggleMulti(selectedDonVi, setSelectedDonVi, v)} />
                <Separator />
                <MultiSelectFilter label="Tần suất cập nhật" options={tanSuatOptions} selected={selectedTanSuat} onToggle={(v) => toggleMulti(selectedTanSuat, setSelectedTanSuat, v)} />
                <Separator />
                <div>
                  <Label className="text-sm font-medium">Định dạng</Label>
                  <div className="flex gap-2 mt-2">
                    {formatOptions.map((f) => (
                      <Button key={f} variant={selectedFormats.includes(f) ? "default" : "outline"} size="sm" onClick={() => toggleMulti(selectedFormats, setSelectedFormats, f)}>
                        {f}
                      </Button>
                    ))}
                  </div>
                </div>
                <Separator />
                <div className="flex gap-2 pt-2 pb-4">
                  <Button className="flex-1" onClick={applyFilters}>Áp dụng</Button>
                  <Button variant="outline" className="flex-1" onClick={() => setFilterOpen(false)}>Hủy</Button>
                  <Button variant="ghost" onClick={clearAllFilters} className="text-destructive hover:text-destructive">Xóa bộ lọc</Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          {/* Subscription Cards */}
          <div className="space-y-4">
            {filteredSubs.map((sub) => (
              <Card key={sub.id} className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Database className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-muted-foreground font-mono">{sub.id}</span>
                        {sub.badges.map((badge, i) => (
                          <Badge key={i} variant={badge.variant} className={`text-xs ${
                            badge.label === "Hoạt động" ? "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-[hsl(var(--success))]/30"
                            : badge.label === "Doanh nghiệp" ? "bg-primary/10 text-primary border-primary/30"
                            : badge.label === "Sắp hết hạn" ? "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))] border-[hsl(var(--warning))]/30"
                            : badge.label === "Tự động gia hạn" ? "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))] border-[hsl(var(--info))]/30"
                            : badge.label === "Đã hết hạn" ? "bg-destructive/10 text-destructive border-destructive/30"
                            : ""
                          }`}>
                            {badge.label}
                          </Badge>
                        ))}
                      </div>
                      <h3 className="font-semibold text-foreground">{sub.name}</h3>
                      <p className="text-xs text-muted-foreground">{sub.provider}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => navigate(`/buyer/subscriptions/${sub.id}`)}>
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => navigate(`/buyer/subscriptions/${sub.id}/settings`)}>
                      <Settings className="h-4 w-4 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toast.info("Mở API docs cho " + sub.name)}>
                      <ExternalLink className="h-4 w-4 text-muted-foreground" />
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Hạn mức tháng</p>
                    {sub.unlimited ? (
                      <p className="text-sm font-bold text-[hsl(var(--success))]">Không giới hạn</p>
                    ) : (
                      <>
                        <p className="text-sm font-bold text-foreground">
                          {sub.quota!.used.toLocaleString("vi-VN")} <span className="text-muted-foreground font-normal">/ {sub.quota!.label}</span>
                        </p>
                        <Progress value={(sub.quota!.used / sub.quota!.total) * 100} className="h-1.5 mt-2" />
                      </>
                    )}
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Lượt gọi 30 ngày</p>
                    <p className="text-sm font-bold text-foreground">{sub.calls30d}</p>
                    {sub.callsTrend && <p className="text-xs text-[hsl(var(--success))] mt-1">{sub.callsTrend}</p>}
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Giá gói - Chu kỳ</p>
                    <p className="text-sm font-bold text-foreground">{sub.price}</p>
                    <p className="text-xs text-muted-foreground mt-1">{sub.pricePeriod}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Hết hạn</p>
                    <p className={`text-sm font-bold ${sub.expiryWarning ? "text-[hsl(var(--destructive))]" : "text-foreground"}`}>
                      {sub.expiry}
                    </p>
                    {sub.expiryBadge && (
                      <Button size="sm" variant="destructive" className="mt-1 h-6 text-xs px-2">{sub.expiryBadge}</Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
            {filteredSubs.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                Không tìm thấy dịch vụ nào
              </div>
            )}
          </div>

          {/* New Subscription Dialog */}
          <Dialog open={newSubOpen} onOpenChange={setNewSubOpen}>
            <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Đăng ký dịch vụ mới</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Chọn dịch vụ</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="Tìm theo mã, tên dịch vụ..." className="pl-9 pr-9" value={newSubSearch} onChange={(e) => setNewSubSearch(e.target.value)} />
                    {newSubSearch && (
                      <button onClick={() => setNewSubSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
                <div className="space-y-2 max-h-[400px] overflow-y-auto">
                  {filteredNewServices.map((svc) => (
                    <Card key={svc.id} className="p-3 cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => handleSelectNewService(svc)}>
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <Database className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono text-muted-foreground">{svc.id}</span>
                            {svc.formats.map((f) => (
                              <Badge key={f} variant="outline" className="text-[10px] px-1.5 py-0">{f}</Badge>
                            ))}
                          </div>
                          <p className="text-sm font-semibold text-foreground truncate">{svc.name}</p>
                          <p className="text-xs text-muted-foreground">{svc.provider}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-bold text-primary">{svc.price}</p>
                          {svc.priceUnit && <p className="text-[10px] text-muted-foreground">{svc.priceUnit}</p>}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setNewSubOpen(false)}>Đóng</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Register Dialog */}
          {selectedNewService && (
            <RegisterServiceDialog open={registerOpen} onOpenChange={setRegisterOpen} service={selectedNewService} />
          )}
        </main>
      </div>
    </div>
  );
};

const MultiSelectFilter = ({ label, options, selected, onToggle }: { label: string; options: string[]; selected: string[]; onToggle: (v: string) => void }) => (
  <div>
    <Label className="text-sm font-medium">{label}</Label>
    {selected.length > 0 && (
      <div className="flex flex-wrap gap-1 mt-1.5">
        {selected.map((v) => (
          <Badge key={v} variant="secondary" className="text-xs gap-1">
            {v}
            <X className="w-3 h-3 cursor-pointer" onClick={() => onToggle(v)} />
          </Badge>
        ))}
      </div>
    )}
    <div className="space-y-1.5 mt-2 max-h-36 overflow-y-auto">
      {options.map((opt) => (
        <div key={opt} className="flex items-center gap-2">
          <Checkbox id={`sub-${label}-${opt}`} checked={selected.includes(opt)} onCheckedChange={() => onToggle(opt)} />
          <label htmlFor={`sub-${label}-${opt}`} className="text-sm text-foreground cursor-pointer">{opt}</label>
        </div>
      ))}
    </div>
  </div>
);

export default BuyerSubscriptions;
