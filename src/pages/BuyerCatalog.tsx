import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Search,
  Filter,
  Download,
  Star,
  BarChart3,
  ArrowRight,
  Home,
  Building2,
  TrendingUp,
  Heart,
  Globe,
  BookOpen,
  MapPin,
  Database,
  X,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const categories = [
  { id: "dancu", label: "Dân cư", icon: Home, count: 124 },
  { id: "doanhnghiep", label: "Doanh nghiệp", icon: Building2, count: 98 },
  { id: "taichinh", label: "Tài chính", icon: TrendingUp, count: 76 },
  { id: "yte", label: "Y tế", icon: Heart, count: 64 },
  { id: "giaothong", label: "Giao thông", icon: Globe, count: 52 },
  { id: "giaoduc", label: "Giáo dục", icon: BookOpen, count: 48 },
  { id: "datdai", label: "Đất đai", icon: MapPin, count: 41 },
  { id: "nangnuong", label: "Năng lượng", icon: BarChart3, count: 38 },
];

const popularTags = ["VNeID", "CCCD", "Mã số thuế", "Hộ khẩu", "BHXH", "Đăng ký xe"];

const services = [
  {
    id: "DV-DC-001",
    name: "Xác thực định danh công dân qua VNeID",
    provider: "Cục Cảnh sát QLHC về TTXH",
    category: "Dân cư",
    categoryColor: "bg-info",
    formats: ["API"],
    tags: ["Chính thống", "FAPI 2.0", "Real-time", "Yêu cầu consent"],
    rating: 4.9,
    calls: "12.4K/ngày",
    price: "200 đ",
    priceUnit: "/call",
  },
  {
    id: "DV-DN-042",
    name: "Tra cứu thông tin doanh nghiệp & ngành nghề",
    provider: "Cục Quản lý Đăng ký Kinh doanh",
    category: "Doanh nghiệp",
    categoryColor: "bg-warning",
    formats: ["API + CSV"],
    tags: ["Chính thống", "Cập nhật hàng ngày"],
    rating: 4.8,
    calls: "8.2K/ngày",
    price: "500 đ",
    priceUnit: "/call",
  },
  {
    id: "DV-TC-118",
    name: "Mã số thuế cá nhân & tình trạng",
    provider: "Tổng cục Thuế",
    category: "Tài chính",
    categoryColor: "bg-success",
    formats: ["API"],
    tags: ["Chính thống", "Consent bắt buộc", "Yêu cầu consent"],
    rating: 4.7,
    calls: "15.5K/ngày",
    price: "150 đ",
    priceUnit: "/call",
  },
  {
    id: "DV-BXKH-007",
    name: "Quá trình tham gia BHXH, BHYT, BHTN",
    provider: "Bảo hiểm Xã hội Việt Nam",
    category: "Y tế",
    categoryColor: "bg-purple-600",
    formats: ["API"],
    tags: ["Consent bắt buộc", "PII", "Yêu cầu consent"],
    rating: 4.6,
    calls: "3.8K/ngày",
    price: "300 đ",
    priceUnit: "/call",
  },
  {
    id: "DV-GT-051",
    name: "Dữ liệu giao thông thông minh theo thời gian thực",
    provider: "Cục Đường bộ Việt Nam",
    category: "Giao thông",
    categoryColor: "bg-info",
    formats: ["WebSocket + API"],
    tags: ["Real-time", "Streaming"],
    rating: 4.5,
    calls: "Streaming",
    price: "5.000.000 đ",
    priceUnit: "/tháng",
  },
  {
    id: "DV-GD-089",
    name: "Danh mục trường học & chất lượng giáo dục",
    provider: "Bộ Giáo dục & Đào tạo",
    category: "Giáo dục",
    categoryColor: "bg-emerald-600",
    formats: ["CSV + JSON"],
    tags: ["Open Data", "DCAT-VN"],
    rating: 4.4,
    calls: "Tải về",
    price: "Miễn phí",
    priceUnit: "/miễn phí",
    free: true,
  },
];

const formatOptions = ["API", "CSV", "JSON", "WebSocket", "Streaming"];
const complianceOptions = ["FAPI 2.0", "ISO 27001", "GDPR", "Nghị định 13/2023"];
const priceRanges = [
  { label: "Miễn phí", value: "free" },
  { label: "Dưới 200 đ/call", value: "under200" },
  { label: "200 - 500 đ/call", value: "200-500" },
  { label: "Trên 500 đ/call", value: "above500" },
  { label: "Gói tháng", value: "monthly" },
];

const BuyerCatalog = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("dancu");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFormats, setSelectedFormats] = useState<string[]>([]);
  const [selectedCompliance, setSelectedCompliance] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<string[]>([]);
  const [minRating, setMinRating] = useState("");

  const toggleFilter = (list: string[], setList: (v: string[]) => void, value: string) => {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  const activeFilterCount = selectedFormats.length + selectedCompliance.length + selectedPriceRange.length + (minRating ? 1 : 0);

  const clearAllFilters = () => {
    setSelectedFormats([]);
    setSelectedCompliance([]);
    setSelectedPriceRange([]);
    setMinRating("");
  };

  return (
    <div className="min-h-screen flex w-full bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-1">
            <h1 className="text-2xl font-bold text-foreground italic">Catalog dịch vụ dữ liệu</h1>
            <div className="flex items-center gap-2">
              <Button
                variant={showFilters ? "default" : "outline"}
                size="sm"
                className="gap-1.5"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="w-4 h-4" />
                Bộ lọc nâng cao
                {activeFilterCount > 0 && (
                  <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 justify-center text-xs">
                    {activeFilterCount}
                  </Badge>
                )}
                {showFilters ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </Button>
              <Button variant="default" size="sm" className="gap-1.5" onClick={() => toast.success("Đang xuất danh sách...")}>
                <Download className="w-4 h-4" /> Xuất danh sách
              </Button>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-6">
            662 chỉ tiêu thống kê · 77 bộ dữ liệu · 18 lĩnh vực — cập nhật thời gian thực
          </p>

          {/* Search */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Tìm theo mã dịch vụ, tên, chỉ tiêu, cơ quan cung cấp..."
                    className="pl-9 pr-9"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <Button className="gap-1.5" onClick={() => toast.info("Đang tìm kiếm...")}>
                  <Search className="w-4 h-4" /> Tìm kiếm
                </Button>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <span className="text-sm text-muted-foreground">Phổ biến:</span>
                {popularTags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="cursor-pointer hover:bg-muted"
                    onClick={() => setSearchQuery(tag)}
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Advanced Filters Panel */}
          {showFilters && (
            <Card className="mb-6">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground text-sm">Bộ lọc nâng cao</h3>
                  {activeFilterCount > 0 && (
                    <Button variant="ghost" size="sm" onClick={clearAllFilters} className="text-xs h-7">
                      <X className="w-3 h-3 mr-1" />
                      Xóa tất cả bộ lọc
                    </Button>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {/* Format */}
                  <div>
                    <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Định dạng</Label>
                    <div className="space-y-2 mt-2">
                      {formatOptions.map((f) => (
                        <div key={f} className="flex items-center gap-2">
                          <Checkbox
                            id={`fmt-${f}`}
                            checked={selectedFormats.includes(f)}
                            onCheckedChange={() => toggleFilter(selectedFormats, setSelectedFormats, f)}
                          />
                          <label htmlFor={`fmt-${f}`} className="text-sm text-foreground cursor-pointer">{f}</label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price */}
                  <div>
                    <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Mức giá</Label>
                    <div className="space-y-2 mt-2">
                      {priceRanges.map((p) => (
                        <div key={p.value} className="flex items-center gap-2">
                          <Checkbox
                            id={`price-${p.value}`}
                            checked={selectedPriceRange.includes(p.value)}
                            onCheckedChange={() => toggleFilter(selectedPriceRange, setSelectedPriceRange, p.value)}
                          />
                          <label htmlFor={`price-${p.value}`} className="text-sm text-foreground cursor-pointer">{p.label}</label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Compliance */}
                  <div>
                    <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Tuân thủ</Label>
                    <div className="space-y-2 mt-2">
                      {complianceOptions.map((c) => (
                        <div key={c} className="flex items-center gap-2">
                          <Checkbox
                            id={`comp-${c}`}
                            checked={selectedCompliance.includes(c)}
                            onCheckedChange={() => toggleFilter(selectedCompliance, setSelectedCompliance, c)}
                          />
                          <label htmlFor={`comp-${c}`} className="text-sm text-foreground cursor-pointer">{c}</label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Rating */}
                  <div>
                    <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Đánh giá tối thiểu</Label>
                    <div className="space-y-2 mt-2">
                      {["4.5", "4.0", "3.5", "3.0"].map((r) => (
                        <div key={r} className="flex items-center gap-2">
                          <Checkbox
                            id={`rating-${r}`}
                            checked={minRating === r}
                            onCheckedChange={() => setMinRating(minRating === r ? "" : r)}
                          />
                          <label htmlFor={`rating-${r}`} className="text-sm text-foreground cursor-pointer flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 text-[hsl(var(--warning))] fill-[hsl(var(--warning))]" /> ≥ {r}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Active filter badges */}
                {activeFilterCount > 0 && (
                  <>
                    <Separator className="my-4" />
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs text-muted-foreground">Đang lọc:</span>
                      {selectedFormats.map((f) => (
                        <Badge key={f} variant="secondary" className="text-xs gap-1">
                          {f}
                          <X className="w-3 h-3 cursor-pointer" onClick={() => toggleFilter(selectedFormats, setSelectedFormats, f)} />
                        </Badge>
                      ))}
                      {selectedPriceRange.map((p) => (
                        <Badge key={p} variant="secondary" className="text-xs gap-1">
                          {priceRanges.find((pr) => pr.value === p)?.label}
                          <X className="w-3 h-3 cursor-pointer" onClick={() => toggleFilter(selectedPriceRange, setSelectedPriceRange, p)} />
                        </Badge>
                      ))}
                      {selectedCompliance.map((c) => (
                        <Badge key={c} variant="secondary" className="text-xs gap-1">
                          {c}
                          <X className="w-3 h-3 cursor-pointer" onClick={() => toggleFilter(selectedCompliance, setSelectedCompliance, c)} />
                        </Badge>
                      ))}
                      {minRating && (
                        <Badge variant="secondary" className="text-xs gap-1">
                          ★ ≥ {minRating}
                          <X className="w-3 h-3 cursor-pointer" onClick={() => setMinRating("")} />
                        </Badge>
                      )}
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          )}

          {/* Category Tabs */}
          <div className="grid grid-cols-8 gap-3 mb-6">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                    isActive
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-border bg-card text-muted-foreground hover:border-primary/30"
                  }`}
                >
                  <Icon className={`w-6 h-6 ${isActive ? "text-primary" : ""}`} />
                  <span className={`text-sm font-medium ${isActive ? "text-primary" : ""}`}>{cat.label}</span>
                  <span className="text-xs text-muted-foreground">{cat.count} DV</span>
                </button>
              );
            })}
          </div>

          {/* Results header */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-muted-foreground">
              Hiển thị <span className="font-semibold text-foreground">1-6</span> trên{" "}
              <span className="font-semibold text-foreground">124 dịch vụ</span> trong lĩnh vực "Dân cư"
            </p>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Sắp xếp:</span>
              <Select defaultValue="popular">
                <SelectTrigger className="w-[160px] h-9">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Phổ biến nhất</SelectItem>
                  <SelectItem value="newest">Mới nhất</SelectItem>
                  <SelectItem value="rating">Đánh giá cao</SelectItem>
                  <SelectItem value="price-asc">Giá tăng dần</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-2 gap-4">
            {services.map((svc) => (
              <Card key={svc.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Database className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-muted-foreground font-mono">{svc.id}</span>
                        <Badge className={`${svc.categoryColor} text-white text-[10px] px-1.5 py-0`}>
                          {svc.category}
                        </Badge>
                        {svc.formats.map((f) => (
                          <Badge key={f} variant="outline" className="text-[10px] px-1.5 py-0">
                            {f}
                          </Badge>
                        ))}
                      </div>
                      <h3 className="font-semibold text-foreground text-sm">{svc.name}</h3>
                      <p className="text-xs text-muted-foreground">{svc.provider}</p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {svc.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="text-[10px] px-2 py-0.5 text-info border-info/30 bg-info/5"
                      >
                        ⓘ {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Stats Row */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-warning fill-warning" />
                        <span className="text-sm font-medium">{svc.rating}</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <BarChart3 className="w-3.5 h-3.5" />
                        <span className="text-xs">{svc.calls}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-muted-foreground">Giá</span>
                      <p className={`text-sm font-bold ${svc.free ? "text-destructive" : "text-primary"}`}>
                        {svc.price}{" "}
                        <span className="text-xs font-normal text-muted-foreground">{svc.free ? "/miễn phí" : svc.priceUnit}</span>
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" className="w-full" onClick={() => navigate(`/buyer/catalog/${svc.id}`)}>
                      Xem chi tiết
                    </Button>
                    <Button size="sm" className="w-full gap-1" onClick={() => navigate(`/buyer/catalog/${svc.id}/register`)}>
                      Đăng ký sử dụng <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-1 mt-6">
            <Button variant="outline" size="sm" className="h-9 px-3 text-sm">
              Trước
            </Button>
            {[1, 2, 3, 4, 5].map((page) => (
              <Button
                key={page}
                variant={page === 1 ? "default" : "outline"}
                size="sm"
                className="h-9 w-9 p-0 text-sm"
              >
                {page}
              </Button>
            ))}
            <span className="px-2 text-muted-foreground">...</span>
            <Button variant="outline" size="sm" className="h-9 w-9 p-0 text-sm">
              21
            </Button>
            <Button variant="outline" size="sm" className="h-9 px-3 text-sm">
              Sau
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerCatalog;
