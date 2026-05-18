import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import PublicLayout from "@/components/PublicLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Star, ArrowRight, Database, X, Eye, LogIn, SlidersHorizontal, Building2 } from "lucide-react";
import { services } from "@/data/services";

const popularTags = ["VNeID", "CCCD", "Mã số thuế", "Hộ khẩu", "BHXH", "Đăng ký xe"];

const PublicCatalog = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);

  // Advanced filters
  const [filterSearch, setFilterSearch] = useState("");
  const [selectedProductTypes, setSelectedProductTypes] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
  const [selectedFrequencies, setSelectedFrequencies] = useState<string[]>([]);
  const [selectedFormats, setSelectedFormats] = useState<string[]>([]);
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");
  const [ratingRange, setRatingRange] = useState<string>("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sortBy, setSortBy] = useState<string>("");

  const productTypeOptions = useMemo(
    () => Array.from(new Set(services.map((s) => s.productType).filter(Boolean))) as string[],
    []
  );
  const categoryOptions = useMemo(
    () => Array.from(new Set(services.map((s) => s.category))),
    []
  );
  const tagOptions = useMemo(
    () => Array.from(new Set(services.flatMap((s) => s.tags))),
    []
  );
  const statusOptions = ["Nháp", "Chờ thẩm định", "Đang bán", "Từ chối", "Ngừng bán"];
  const frequencyOptions = ["Realtime", "Hàng giờ", "Hàng ngày", "Hàng tuần", "Hàng tháng", "Hàng quý", "Hàng năm"];
  const formatOptions = ["DB", "File", "API"];

  const toggle = (list: string[], setList: (v: string[]) => void, value: string) => {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  const parsePrice = (p: string) => Number((p || "").replace(/[^\d]/g, "")) || 0;
  const parseDMY = (d: string) => {
    // accepts dd/mm/yyyy or yyyy-mm-dd
    if (!d) return 0;
    if (d.includes("/")) {
      const [dd, mm, yyyy] = d.split("/");
      return new Date(`${yyyy}-${mm}-${dd}`).getTime();
    }
    return new Date(d).getTime();
  };

  const activeFilterCount =
    selectedProductTypes.length +
    selectedCategories.length +
    selectedTags.length +
    selectedStatuses.length +
    selectedFrequencies.length +
    selectedFormats.length +
    (filterSearch ? 1 : 0) +
    (priceFrom || priceTo ? 1 : 0) +
    (ratingRange ? 1 : 0) +
    (dateFrom || dateTo ? 1 : 0) +
    (sortBy ? 1 : 0);

  const clearAllFilters = () => {
    setFilterSearch("");
    setSelectedProductTypes([]);
    setSelectedCategories([]);
    setSelectedTags([]);
    setSelectedStatuses([]);
    setSelectedFrequencies([]);
    setSelectedFormats([]);
    setPriceFrom("");
    setPriceTo("");
    setRatingRange("");
    setDateFrom("");
    setDateTo("");
    setSortBy("");
  };

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const fq = filterSearch.trim().toLowerCase();
    const pFrom = priceFrom ? Number(priceFrom) : null;
    const pTo = priceTo ? Number(priceTo) : null;
    const dFrom = dateFrom ? new Date(dateFrom).getTime() : null;
    const dTo = dateTo ? new Date(dateTo).getTime() : null;

    let result = services.filter((s) => {
      if (q) {
        const match =
          s.name.toLowerCase().includes(q) ||
          s.id.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.provider.toLowerCase().includes(q) ||
          s.tags.some((t) => t.toLowerCase().includes(q));
        if (!match) return false;
      }
      if (fq) {
        const match =
          s.name.toLowerCase().includes(fq) ||
          s.id.toLowerCase().includes(fq) ||
          s.provider.toLowerCase().includes(fq);
        if (!match) return false;
      }
      if (selectedProductTypes.length && !selectedProductTypes.includes(s.productType || "")) return false;
      if (selectedCategories.length && !selectedCategories.includes(s.category)) return false;
      if (selectedTags.length && !s.tags.some((t) => selectedTags.includes(t))) return false;
      if (selectedStatuses.length && !selectedStatuses.includes(s.status)) return false;
      if (selectedFrequencies.length && !selectedFrequencies.includes(s.tanSuatCapNhat)) return false;
      if (selectedFormats.length && !s.formats.some((f) => selectedFormats.includes(f))) return false;

      const price = parsePrice(s.price);
      if (pFrom !== null && price < pFrom) return false;
      if (pTo !== null && price > pTo) return false;

      if (ratingRange) {
        const [lo, hi] = ratingRange.split("-").map(Number);
        if (s.rating < lo || s.rating > hi) return false;
      }

      const created = parseDMY(s.ngayDang);
      if (dFrom !== null && created < dFrom) return false;
      if (dTo !== null && created > dTo) return false;

      return true;
    });

    if (sortBy) {
      result = [...result].sort((a, b) => {
        switch (sortBy) {
          case "newest": return parseDMY(b.ngayDang) - parseDMY(a.ngayDang);
          case "oldest": return parseDMY(a.ngayDang) - parseDMY(b.ngayDang);
          case "price_asc": return parsePrice(a.price) - parsePrice(b.price);
          case "price_desc": return parsePrice(b.price) - parsePrice(a.price);
          case "rating_desc": return b.rating - a.rating;
          case "sold_desc": return b.sold - a.sold;
          default: return 0;
        }
      });
    }

    return result;
  }, [searchQuery, filterSearch, selectedProductTypes, selectedCategories, selectedTags, selectedStatuses, selectedFrequencies, selectedFormats, priceFrom, priceTo, ratingRange, dateFrom, dateTo, sortBy]);

  return (
    <PublicLayout>
      <div className="container mx-auto px-4 py-6">
        {/* Guest banner */}
        <div className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-warning/30 bg-warning/10 px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-foreground">
            <Eye className="h-4 w-4 text-warning" />
            <span>
              Bạn đang xem ở chế độ <strong>khách vãng lai</strong> — chỉ có thể tham khảo thông tin.
              <span className="text-muted-foreground"> Đăng nhập để đăng ký dịch vụ.</span>
            </span>
          </div>
          <Button size="sm" className="gap-1.5 shrink-0" onClick={() => navigate("/login")}>
            <LogIn className="w-4 h-4" /> Đăng nhập
          </Button>
        </div>

        <div className="mb-1">
          <h1 className="text-2xl font-bold text-foreground">Catalog dịch vụ dữ liệu</h1>
        </div>
        <p className="text-sm text-muted-foreground mb-6">
          {services.length} bộ dữ liệu · 18 lĩnh vực — cập nhật thời gian thực
        </p>

        {/* Search & Filter */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Tìm theo mã, tên dịch vụ, chỉ tiêu, cơ quan..."
                  className="pl-9 pr-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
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
                  <X className="w-4 h-4 mr-1" /> Xoá bộ lọc
                </Button>
              )}
            </div>
            <div className="flex items-center gap-2 mt-3 flex-wrap">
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

        {/* Filter Sheet */}
        <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
          <SheetContent className="w-[420px] sm:w-[420px] overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Bộ lọc nâng cao</SheetTitle>
            </SheetHeader>
            <div className="space-y-5 mt-4">
              <div>
                <Label className="text-sm font-medium">Tìm kiếm</Label>
                <div className="relative mt-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Tên sản phẩm, mã sản phẩm..."
                    className="pl-9 pr-9"
                    value={filterSearch}
                    onChange={(e) => setFilterSearch(e.target.value)}
                  />
                  {filterSearch && (
                    <button
                      onClick={() => setFilterSearch("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
              <Separator />
              <CheckboxGroup
                label="Loại sản phẩm"
                options={productTypeOptions}
                selected={selectedProductTypes}
                onToggle={(v) => toggle(selectedProductTypes, setSelectedProductTypes, v)}
              />
              <Separator />
              <CheckboxGroup
                label="Lĩnh vực"
                options={categoryOptions}
                selected={selectedCategories}
                onToggle={(v) => toggle(selectedCategories, setSelectedCategories, v)}
              />
              <Separator />
              <CheckboxGroup
                label="Tags"
                options={tagOptions}
                selected={selectedTags}
                onToggle={(v) => toggle(selectedTags, setSelectedTags, v)}
              />
              <Separator />
              <CheckboxGroup
                label="Trạng thái"
                options={statusOptions}
                selected={selectedStatuses}
                onToggle={(v) => toggle(selectedStatuses, setSelectedStatuses, v)}
              />
              <Separator />
              <div>
                <Label className="text-sm font-medium">Giá (đ)</Label>
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 mt-2">
                  <Input
                    type="number"
                    placeholder="Từ"
                    value={priceFrom}
                    onChange={(e) => setPriceFrom(e.target.value)}
                  />
                  <span className="text-muted-foreground">—</span>
                  <Input
                    type="number"
                    placeholder="Đến"
                    value={priceTo}
                    onChange={(e) => setPriceTo(e.target.value)}
                  />
                </div>
              </div>
              <Separator />
              <div>
                <Label className="text-sm font-medium">Đánh giá</Label>
                <Select value={ratingRange} onValueChange={(v) => setRatingRange(v === "_all" ? "" : v)}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Chọn khoảng đánh giá" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="_all">Tất cả</SelectItem>
                    <SelectItem value="4.5-5">4.5 ★ trở lên</SelectItem>
                    <SelectItem value="4-5">4 ★ trở lên</SelectItem>
                    <SelectItem value="3-5">3 ★ trở lên</SelectItem>
                    <SelectItem value="0-3">Dưới 3 ★</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Separator />
              <CheckboxGroup
                label="Tần suất cập nhật"
                options={frequencyOptions}
                selected={selectedFrequencies}
                onToggle={(v) => toggle(selectedFrequencies, setSelectedFrequencies, v)}
              />
              <Separator />
              <CheckboxGroup
                label="Định dạng"
                options={formatOptions}
                selected={selectedFormats}
                onToggle={(v) => toggle(selectedFormats, setSelectedFormats, v)}
              />
              <Separator />
              <div>
                <Label className="text-sm font-medium">Ngày tạo</Label>
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 mt-2">
                  <Input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
                  <span className="text-muted-foreground">—</span>
                  <Input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
                </div>
              </div>
              <Separator />
              <div>
                <Label className="text-sm font-medium">Sắp xếp</Label>
                <Select value={sortBy} onValueChange={(v) => setSortBy(v === "_none" ? "" : v)}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Chọn cách sắp xếp" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="_none">Mặc định</SelectItem>
                    <SelectItem value="newest">Mới nhất</SelectItem>
                    <SelectItem value="oldest">Cũ nhất</SelectItem>
                    <SelectItem value="price_asc">Giá tăng dần</SelectItem>
                    <SelectItem value="price_desc">Giá giảm dần</SelectItem>
                    <SelectItem value="rating_desc">Đánh giá cao nhất</SelectItem>
                    <SelectItem value="sold_desc">Bán chạy nhất</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Separator />
              <div className="flex gap-2 pt-2 pb-4">
                <Button className="flex-1" onClick={() => setFilterOpen(false)}>Áp dụng</Button>
                <Button variant="outline" className="flex-1" onClick={() => setFilterOpen(false)}>Hủy</Button>
                <Button variant="ghost" onClick={clearAllFilters} className="text-destructive hover:text-destructive">
                  Xoá
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((svc) => (
            <Card key={svc.id} className="hover:shadow-md transition-shadow overflow-hidden">
              <CardContent className="p-5">
                <div className="flex items-start gap-4 mb-3">
                  {svc.thumbnail ? (
                    <img
                      src={svc.thumbnail}
                      alt={svc.name}
                      className="w-32 h-24 rounded-lg object-cover shrink-0 border border-border"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-32 h-24 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Database className="w-8 h-8 text-primary" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <span className="text-xs text-muted-foreground font-mono">{svc.id}</span>
                      {svc.productType && (
                        <Badge variant="outline" className="text-[10px] px-1.5 py-0 text-info border-info/30 bg-info/5">
                          {svc.productType}
                        </Badge>
                      )}
                      <Badge className={`${svc.categoryColor} text-white text-[10px] px-1.5 py-0`}>
                        {svc.category}
                      </Badge>
                      <Badge className={`text-[10px] px-1.5 py-0 ${svc.free ? "bg-success text-white" : "bg-warning text-warning-foreground"}`}>
                        {svc.free ? "Miễn phí" : "Có phí"}
                      </Badge>
                    </div>
                    <h3 className="font-semibold text-foreground text-base leading-snug mb-1">{svc.name}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                      <Building2 className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">
                        Đơn vị chủ quản: <span className="font-medium text-foreground">{svc.provider}</span>
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">{svc.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {svc.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-[10px] px-2 py-0.5 text-info border-info/30 bg-info/5">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <Separator className="my-3" />

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">Giá</div>
                    <div className={`text-base font-bold ${svc.free ? "text-destructive" : "text-success"}`}>
                      {svc.price}
                    </div>
                    {svc.priceUnit && <div className="text-[11px] text-muted-foreground">/{svc.priceUnit.replace(/^VND\//, "")}</div>}
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">Đã bán</div>
                    <div className="text-base font-semibold text-foreground">{svc.sold} lượt</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">Đánh giá</div>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-foreground">{svc.rating}</span>
                      <Star className="w-3.5 h-3.5 text-warning fill-warning" />
                    </div>
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  className="w-full gap-1"
                  onClick={() => navigate(`/public/catalog/${svc.id}`)}
                >
                  Xem chi tiết <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && (
          <Card className="mt-6">
            <CardContent className="p-8 text-center text-sm text-muted-foreground">
              Không tìm thấy dịch vụ phù hợp.
            </CardContent>
          </Card>
        )}
      </div>
    </PublicLayout>
  );
};

const CheckboxGroup = ({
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
    <div className="space-y-1.5 mt-2 max-h-48 overflow-y-auto">
      {options.map((opt) => (
        <div key={opt} className="flex items-center gap-2">
          <Checkbox
            id={`${label}-${opt}`}
            checked={selected.includes(opt)}
            onCheckedChange={() => onToggle(opt)}
          />
          <label htmlFor={`${label}-${opt}`} className="text-sm text-foreground cursor-pointer">
            {opt}
          </label>
        </div>
      ))}
    </div>
  </div>
);

export default PublicCatalog;
