import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Search,
  Download,
  Star,
  ArrowRight,
  Database,
  X,
  SlidersHorizontal,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";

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
    sold: 142,
    price: "200 đ",
    priceUnit: "/call",
  },
  {
    id: "DV-DN-042",
    name: "Tra cứu thông tin doanh nghiệp & ngành nghề",
    provider: "Cục Quản lý Đăng ký Kinh doanh",
    category: "Doanh nghiệp",
    categoryColor: "bg-warning",
    formats: ["API", "File"],
    tags: ["Chính thống", "Cập nhật hàng ngày"],
    rating: 4.8,
    sold: 98,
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
    sold: 215,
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
    sold: 76,
    price: "300 đ",
    priceUnit: "/call",
  },
  {
    id: "DV-GT-051",
    name: "Dữ liệu giao thông thông minh theo thời gian thực",
    provider: "Cục Đường bộ Việt Nam",
    category: "Giao thông",
    categoryColor: "bg-info",
    formats: ["API", "DB"],
    tags: ["Real-time", "Streaming"],
    rating: 4.5,
    sold: 34,
    price: "5.000.000 đ",
    priceUnit: "/tháng",
  },
  {
    id: "DV-GD-089",
    name: "Danh mục trường học & chất lượng giáo dục",
    provider: "Bộ Giáo dục & Đào tạo",
    category: "Giáo dục",
    categoryColor: "bg-emerald-600",
    formats: ["File", "DB"],
    tags: ["Open Data", "DCAT-VN"],
    rating: 4.4,
    sold: 52,
    price: "Miễn phí",
    priceUnit: "",
    free: true,
  },
];

const linhVucOptions = ["Dân cư", "Doanh nghiệp", "Tài chính", "Y tế", "Giao thông", "Giáo dục", "Đất đai", "Năng lượng"];
const donViOptions = ["Cục Cảnh sát QLHC về TTXH", "Cục Quản lý Đăng ký Kinh doanh", "Tổng cục Thuế", "Bảo hiểm Xã hội Việt Nam", "Cục Đường bộ Việt Nam", "Bộ Giáo dục & Đào tạo"];
const tanSuatOptions = ["Realtime", "Hàng giờ", "Hàng ngày", "Hàng tuần", "Hàng tháng", "Hàng quý", "Hàng năm"];
const formatOptions = ["File", "DB", "API"];
const ratingOptions = ["Chưa có đánh giá", "< 3.0", "3.0 - 4.0", "4.0 - 4.5", "4.5 - 5.0"];
const sortOptions = ["Giá tăng dần", "Giá giảm dần", "Đánh giá tăng dần", "Đánh giá giảm dần"];

const BuyerCatalog = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);

  // Filter states
  const [filterSearch, setFilterSearch] = useState("");
  const [selectedLinhVuc, setSelectedLinhVuc] = useState<string[]>([]);
  const [selectedDonVi, setSelectedDonVi] = useState<string[]>([]);
  const [selectedTanSuat, setSelectedTanSuat] = useState<string[]>([]);
  const [selectedFormats, setSelectedFormats] = useState<string[]>([]);
  const [selectedRating, setSelectedRating] = useState("");
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");
  const [selectedSort, setSelectedSort] = useState("");

  const toggleMulti = (list: string[], setList: (v: string[]) => void, value: string) => {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  const activeFilterCount = selectedLinhVuc.length + selectedDonVi.length + selectedTanSuat.length + selectedFormats.length + (selectedRating ? 1 : 0) + (priceFrom || priceTo ? 1 : 0) + (selectedSort ? 1 : 0) + (filterSearch ? 1 : 0);

  const clearAllFilters = () => {
    setFilterSearch("");
    setSelectedLinhVuc([]);
    setSelectedDonVi([]);
    setSelectedTanSuat([]);
    setSelectedFormats([]);
    setSelectedRating("");
    setPriceFrom("");
    setPriceTo("");
    setSelectedSort("");
  };

  const applyFilters = () => {
    setFilterOpen(false);
    toast.success(`Đã áp dụng ${activeFilterCount} điều kiện lọc`);
  };

  return (
    <div className="min-h-screen flex w-full bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-1">
            <h1 className="text-2xl font-bold text-foreground">Catalog dịch vụ dữ liệu</h1>
            <Button variant="default" size="sm" className="gap-1.5" onClick={() => toast.success("Đang xuất danh sách...")}>
              <Download className="w-4 h-4" /> Xuất danh sách
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mb-6">
            662 chỉ tiêu thống kê · 77 bộ dữ liệu · 18 lĩnh vực — cập nhật thời gian thực
          </p>

          {/* Search + Filter button */}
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
                <Button
                  variant={activeFilterCount > 0 ? "default" : "outline"}
                  className="gap-1.5"
                  onClick={() => setFilterOpen(true)}
                >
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

          {/* Filter Sheet (right side) */}
          <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
            <SheetContent className="w-[420px] sm:w-[420px] overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Bộ lọc nâng cao</SheetTitle>
              </SheetHeader>
              <div className="space-y-5 mt-4">
                {/* Search in filter */}
                <div>
                  <Label className="text-sm font-medium">Tìm kiếm</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Tìm theo mã, tên, chỉ tiêu, cơ quan..."
                      className="pl-9 pr-9"
                      value={filterSearch}
                      onChange={(e) => setFilterSearch(e.target.value)}
                    />
                    {filterSearch && (
                      <button onClick={() => setFilterSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                <Separator />

                {/* Lĩnh vực */}
                <MultiSelectFilter
                  label="Lĩnh vực"
                  options={linhVucOptions}
                  selected={selectedLinhVuc}
                  onToggle={(v) => toggleMulti(selectedLinhVuc, setSelectedLinhVuc, v)}
                />

                <Separator />

                {/* Đơn vị chủ quản */}
                <MultiSelectFilter
                  label="Đơn vị chủ quản"
                  options={donViOptions}
                  selected={selectedDonVi}
                  onToggle={(v) => toggleMulti(selectedDonVi, setSelectedDonVi, v)}
                />

                <Separator />

                {/* Tần suất cập nhật */}
                <MultiSelectFilter
                  label="Tần suất cập nhật"
                  options={tanSuatOptions}
                  selected={selectedTanSuat}
                  onToggle={(v) => toggleMulti(selectedTanSuat, setSelectedTanSuat, v)}
                />

                <Separator />

                {/* Định dạng */}
                <div>
                  <Label className="text-sm font-medium">Định dạng</Label>
                  <div className="flex gap-2 mt-2">
                    {formatOptions.map((f) => (
                      <Button
                        key={f}
                        variant={selectedFormats.includes(f) ? "default" : "outline"}
                        size="sm"
                        onClick={() => toggleMulti(selectedFormats, setSelectedFormats, f)}
                      >
                        {f}
                      </Button>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Đánh giá */}
                <div>
                  <Label className="text-sm font-medium">Đánh giá</Label>
                  <div className="space-y-2 mt-2">
                    {ratingOptions.map((r) => (
                      <div key={r} className="flex items-center gap-2">
                        <Checkbox
                          id={`rating-${r}`}
                          checked={selectedRating === r}
                          onCheckedChange={() => setSelectedRating(selectedRating === r ? "" : r)}
                        />
                        <label htmlFor={`rating-${r}`} className="text-sm text-foreground cursor-pointer flex items-center gap-1">
                          {r !== "Chưa có đánh giá" && <Star className="w-3.5 h-3.5 text-[hsl(var(--warning))] fill-[hsl(var(--warning))]" />}
                          {r}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Giá */}
                <div>
                  <Label className="text-sm font-medium">Giá (VNĐ)</Label>
                  <div className="flex items-center gap-2 mt-2">
                    <Input placeholder="Từ" value={priceFrom} onChange={(e) => setPriceFrom(e.target.value)} className="flex-1" />
                    <span className="text-muted-foreground">—</span>
                    <Input placeholder="Đến" value={priceTo} onChange={(e) => setPriceTo(e.target.value)} className="flex-1" />
                  </div>
                </div>

                <Separator />

                {/* Sắp xếp */}
                <div>
                  <Label className="text-sm font-medium">Sắp xếp</Label>
                  <div className="space-y-2 mt-2">
                    {sortOptions.map((s) => (
                      <div key={s} className="flex items-center gap-2">
                        <Checkbox
                          id={`sort-${s}`}
                          checked={selectedSort === s}
                          onCheckedChange={() => setSelectedSort(selectedSort === s ? "" : s)}
                        />
                        <label htmlFor={`sort-${s}`} className="text-sm text-foreground cursor-pointer">{s}</label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Action buttons */}
                <div className="flex gap-2 pt-2 pb-4">
                  <Button className="flex-1" onClick={applyFilters}>
                    Áp dụng
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => setFilterOpen(false)}>
                    Hủy
                  </Button>
                  <Button variant="ghost" onClick={clearAllFilters} className="text-destructive hover:text-destructive">
                    Xóa bộ lọc
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>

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
                      <span className="text-xs text-muted-foreground">{svc.sold} lượt bán</span>
                    </div>
                    <span className={`text-sm font-bold ${svc.free ? "text-destructive" : "text-primary"}`}>
                      {svc.price}{svc.priceUnit ? ` ${svc.priceUnit}` : ""}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" className="w-full" onClick={() => navigate(`/buyer/catalog/${svc.id}`)}>
                      Xem chi tiết
                    </Button>
                    <Button size="sm" className="w-full gap-1" onClick={() => navigate(`/buyer/catalog/${svc.id}`)}>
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

// Reusable multi-select filter component
const MultiSelectFilter = ({
  label,
  options,
  selected,
  onToggle,
}: {
  label: string;
  options: string[];
  selected: string[];
  onToggle: (v: string) => void;
}) => (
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
          <Checkbox
            id={`${label}-${opt}`}
            checked={selected.includes(opt)}
            onCheckedChange={() => onToggle(opt)}
          />
          <label htmlFor={`${label}-${opt}`} className="text-sm text-foreground cursor-pointer">{opt}</label>
        </div>
      ))}
    </div>
  </div>
);

export default BuyerCatalog;
