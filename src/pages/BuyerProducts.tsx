import { useState, useMemo } from "react";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { services } from "@/data/services";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Filter, Star, Search, X, Trash2, Image as ImageIcon, ShoppingCart, CreditCard } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
const findService = (code: string) => services.find(s => s.id === code);
import { toast } from "sonner";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

type ProductStatus = "Nháp" | "Chờ thẩm định" | "Đang bán" | "Từ chối" | "Ngừng bán";
type ProductType = "Gói sản phẩm" | "Dịch vụ khai thác dữ liệu (API)" | "Dịch vụ phân tích dữ liệu";

interface Product {
  code: string;
  category: string;
  status: ProductStatus;
  productType: ProductType;
  name: string;
  shortDesc: string;
  price: string;
  unit: string;
  sold: string;
  rating: number | null;
  tags: string[];
  thumbnail?: string;
  purchased?: boolean;
  purchasedAt?: string;
  orderCode?: string;
}

const productTypes: ProductType[] = ["Gói sản phẩm", "Dịch vụ khai thác dữ liệu (API)", "Dịch vụ phân tích dữ liệu"];

const productTypeBadgeStyles: Record<ProductType, string> = {
  "Gói sản phẩm": "bg-[hsl(210,80%,92%)] text-[hsl(210,80%,35%)] border-0",
  "Dịch vụ khai thác dữ liệu (API)": "bg-[hsl(270,60%,92%)] text-[hsl(270,60%,35%)] border-0",
  "Dịch vụ phân tích dữ liệu": "bg-[hsl(38,92%,90%)] text-[hsl(38,92%,30%)] border-0",
};

const allStatuses: ProductStatus[] = ["Nháp", "Chờ thẩm định", "Đang bán", "Từ chối", "Ngừng bán"];

const statusBadgeStyles: Record<ProductStatus, string> = {
  "Nháp": "bg-[hsl(210,80%,92%)] text-[hsl(210,80%,35%)] border-0",
  "Chờ thẩm định": "bg-[hsl(45,90%,90%)] text-[hsl(45,90%,30%)] border-0",
  "Đang bán": "bg-[hsl(152,60%,90%)] text-[hsl(152,60%,25%)] border-0",
  "Từ chối": "bg-[hsl(0,84%,93%)] text-[hsl(0,84%,40%)] border-0",
  "Ngừng bán": "bg-[hsl(215,15%,90%)] text-[hsl(215,15%,30%)] border-0",
};

const categoryBadgeStyles: Record<string, string> = {
  "Tài chính": "bg-[hsl(210,80%,92%)] text-[hsl(210,80%,35%)] border-0",
  "Kinh tế": "bg-[hsl(152,60%,90%)] text-[hsl(152,60%,25%)] border-0",
  "Bất động sản": "bg-[hsl(38,92%,90%)] text-[hsl(38,92%,30%)] border-0",
  "Y tế": "bg-[hsl(340,70%,92%)] text-[hsl(340,70%,35%)] border-0",
  "Giáo dục": "bg-[hsl(270,60%,92%)] text-[hsl(270,60%,35%)] border-0",
};

const initialProducts: Product[] = [
  { code: "SP-TC-001", category: "Tài chính", status: "Đang bán", productType: "Gói sản phẩm", name: "Báo cáo tín dụng doanh nghiệp toàn diện", shortDesc: "Báo cáo tín dụng 200K SME · cập nhật hàng quý · phù hợp cho ngân hàng & tổ chức cho vay.", price: "48.000.000 ₫", unit: "/bộ/quý", sold: "142 lượt", rating: 4.9, tags: ["Credit Scoring", "SME", "Ngân hàng"], thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=120&h=80&fit=crop", purchased: true, purchasedAt: "2026-04-12", orderCode: "OD-2026-0412-001" },
  { code: "SP-TC-002", category: "Tài chính", status: "Đang bán", productType: "Dịch vụ khai thác dữ liệu (API)", name: "Chỉ số thị trường chứng khoán realtime", shortDesc: "API streaming chỉ số thị trường realtime · 50ms latency · phục vụ trading & risk monitoring.", price: "15.000.000 ₫", unit: "/tháng", sold: "89 lượt", rating: 4.8, tags: ["Realtime", "Chứng khoán"], thumbnail: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=120&h=80&fit=crop", purchased: true, purchasedAt: "2026-04-05", orderCode: "OD-2026-0405-007" },
  { code: "SP-TC-003", category: "Tài chính", status: "Đang bán", productType: "Dịch vụ khai thác dữ liệu (API)", name: "Dữ liệu tỷ giá ngoại tệ 28 cặp", shortDesc: "API tỷ giá 28 cặp ngoại tệ chính · cập nhật theo phút · ổn định 99.9% uptime.", price: "8.000.000 ₫", unit: "/tháng", sold: "124 lượt", rating: 4.7, tags: ["Ngoại tệ", "Realtime"], thumbnail: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=120&h=80&fit=crop", purchased: true, purchasedAt: "2026-03-22", orderCode: "OD-2026-0322-014" },
  { code: "SP-TC-004", category: "Kinh tế", status: "Chờ thẩm định", productType: "Dịch vụ phân tích dữ liệu", name: "Dự báo kinh tế vĩ mô 2026-2027", shortDesc: "Mô hình ML dự báo GDP, CPI, tỷ giá · methodology XGBoost · báo cáo phân tích kèm theo.", price: "35.000.000 ₫", unit: "/bộ", sold: "—", rating: null, tags: ["Vĩ mô", "GDP"], thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=120&h=80&fit=crop" },
  { code: "SP-TC-005", category: "Tài chính", status: "Chờ thẩm định", productType: "Gói sản phẩm", name: "Phân tích ngành ngân hàng Q1/2026", shortDesc: "Bộ dữ liệu phân tích ngành ngân hàng Q1/2026 · 30+ chỉ tiêu · so sánh top 20 ngân hàng.", price: "25.000.000 ₫", unit: "/bộ", sold: "—", rating: null, tags: ["Ngân hàng", "SME"], thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=120&h=80&fit=crop" },
  { code: "SP-TC-006", category: "Bất động sản", status: "Nháp", productType: "Gói sản phẩm", name: "Báo cáo thị trường bất động sản TP.HCM Q1/2026", shortDesc: "Tổng hợp giao dịch BĐS TP.HCM Q1/2026 · phân khúc, giá, thanh khoản, dự báo 6 tháng.", price: "18.000.000 ₫", unit: "/bộ", sold: "—", rating: null, tags: ["BĐS"], thumbnail: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=120&h=80&fit=crop" },
  { code: "SP-TC-007", category: "Tài chính", status: "Từ chối", productType: "Dịch vụ phân tích dữ liệu", name: "Phân tích rủi ro tín dụng cá nhân 2025", shortDesc: "Mô hình scoring rủi ro tín dụng cá nhân · accuracy 87% · API call & batch processing.", price: "12.000.000 ₫", unit: "/bộ", sold: "—", rating: null, tags: ["Rủi ro", "Credit Scoring"], thumbnail: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=120&h=80&fit=crop" },
  { code: "SP-TC-008", category: "Kinh tế", status: "Ngừng bán", productType: "Gói sản phẩm", name: "Dữ liệu GDP theo tỉnh thành 2020-2025", shortDesc: "Dữ liệu GDP 63 tỉnh thành 2020-2025 · cấu trúc CSV/Parquet · kèm data dictionary.", price: "22.000.000 ₫", unit: "/bộ", sold: "—", rating: null, tags: ["GDP", "Vĩ mô"], thumbnail: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=120&h=80&fit=crop" },
  { code: "SP-TC-009", category: "Tài chính", status: "Đang bán", productType: "Gói sản phẩm", name: "Bộ dữ liệu lịch sử giao dịch CK 2020-2025", shortDesc: "Lịch sử giao dịch chứng khoán 2020-2025 · 5 năm · OHLCV + corporate actions.", price: "85.000.000 ₫", unit: "/bộ", sold: "32 lượt", rating: 4.8, tags: ["Chứng khoán"], thumbnail: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=120&h=80&fit=crop", purchased: true, purchasedAt: "2026-02-18", orderCode: "OD-2026-0218-022" },
  { code: "SP-TC-010", category: "Kinh tế", status: "Đang bán", productType: "Dịch vụ phân tích dữ liệu", name: "Báo cáo phân tích ngành bán lẻ 2025", shortDesc: "Phân tích thị phần & xu hướng tiêu dùng ngành bán lẻ · 50+ chỉ tiêu · cập nhật quý.", price: "28.000.000 ₫", unit: "/bộ", sold: "67 lượt", rating: 4.6, tags: ["Bán lẻ", "Tiêu dùng"], thumbnail: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=120&h=80&fit=crop", purchased: true, purchasedAt: "2026-01-30", orderCode: "OD-2026-0130-031" },
];

const categories = ["Tài chính", "Kinh tế", "Bất động sản", "Y tế", "Giáo dục"];
const allTags = ["Credit Scoring", "SME", "Realtime", "Chứng khoán", "Ngoại tệ", "Ngân hàng", "Vĩ mô", "BĐS", "Rủi ro", "GDP"];
const ratingOptions = ["4.5 - 5", "4.0 - 4.5", "3.0 - 4.0", "< 3.0", "Chưa có đánh giá"];
const frequencyOptions = ["Realtime", "Hàng giờ", "Hàng ngày", "Hàng tuần", "Hàng tháng", "Hàng quý", "Hàng năm"];
const formatOptions = ["DB", "File", "API"];
const sortOptions = ["Giá tăng dần", "Giá giảm dần", "Đánh giá tăng dần", "Đánh giá giảm dần", "Lượt bán tăng dần", "Lượt bán giảm dần"];

const BuyerProducts = () => {
  const navigate = useNavigate();
  const { addItem, isInCart } = useCart();
  const [products] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);

  const handleAddToCart = (e: React.MouseEvent, code: string, name: string) => {
    e.stopPropagation();
    const svc = findService(code);
    if (!svc) { toast.error("Sản phẩm chưa sẵn sàng đặt mua"); return; }
    if (!isInCart(svc.id)) {
      addItem(svc);
      toast.success("Đã thêm vào giỏ hàng", { description: name });
    }
    navigate("/buyer/cart");
  };

  const handleBuyNow = (e: React.MouseEvent, code: string, name: string) => {
    e.stopPropagation();
    const svc = findService(code);
    if (!svc) { toast.error("Sản phẩm chưa sẵn sàng đặt mua"); return; }
    if (!isInCart(svc.id)) addItem(svc);
    navigate(`/buyer/cart?mode=buy&sid=${encodeURIComponent(svc.id)}`);
  };

  const [advSearch, setAdvSearch] = useState("");
  const [advProductTypes, setAdvProductTypes] = useState<string[]>([]);
  const [advCategories, setAdvCategories] = useState<string[]>([]);
  const [advStatuses, setAdvStatuses] = useState<string[]>([]);
  const [advPriceFrom, setAdvPriceFrom] = useState("");
  const [advPriceTo, setAdvPriceTo] = useState("");
  const [advRating, setAdvRating] = useState("");
  const [advSort, setAdvSort] = useState("");
  const [advFrequencies, setAdvFrequencies] = useState<string[]>([]);
  const [advFormats, setAdvFormats] = useState<string[]>([]);
  const [advDateFrom, setAdvDateFrom] = useState("");
  const [advDateTo, setAdvDateTo] = useState("");
  const [advTags, setAdvTags] = useState<string[]>([]);

  const [appliedFilters, setAppliedFilters] = useState<{
    search: string; productTypes: string[]; categories: string[]; statuses: string[];
    priceFrom: string; priceTo: string; rating: string; sort: string;
    frequencies: string[]; formats: string[]; dateFrom: string; dateTo: string; tags: string[];
  } | null>(null);

  const filterCount = useMemo(() => {
    if (!appliedFilters) return 0;
    let c = 0;
    if (appliedFilters.search) c++;
    if (appliedFilters.productTypes.length) c++;
    if (appliedFilters.categories.length) c++;
    if (appliedFilters.statuses.length) c++;
    if (appliedFilters.priceFrom || appliedFilters.priceTo) c++;
    if (appliedFilters.rating) c++;
    if (appliedFilters.sort) c++;
    if (appliedFilters.frequencies.length) c++;
    if (appliedFilters.formats.length) c++;
    if (appliedFilters.dateFrom || appliedFilters.dateTo) c++;
    if (appliedFilters.tags.length) c++;
    return c;
  }, [appliedFilters]);

  const hasAnyAdvFilter = useMemo(() => !!(advSearch || advProductTypes.length || advCategories.length || advStatuses.length || advPriceFrom || advPriceTo || advRating || advSort || advFrequencies.length || advFormats.length || advDateFrom || advDateTo || advTags.length), [advSearch, advProductTypes, advCategories, advStatuses, advPriceFrom, advPriceTo, advRating, advSort, advFrequencies, advFormats, advDateFrom, advDateTo, advTags]);

  const handleApplyFilters = () => {
    setAppliedFilters({ search: advSearch, productTypes: [...advProductTypes], categories: [...advCategories], statuses: [...advStatuses], priceFrom: advPriceFrom, priceTo: advPriceTo, rating: advRating, sort: advSort, frequencies: [...advFrequencies], formats: [...advFormats], dateFrom: advDateFrom, dateTo: advDateTo, tags: [...advTags] });
    setFilterOpen(false);
  };

  const handleClearFilters = () => {
    setAdvSearch(""); setAdvProductTypes([]); setAdvCategories([]); setAdvStatuses([]);
    setAdvPriceFrom(""); setAdvPriceTo(""); setAdvRating(""); setAdvSort("");
    setAdvFrequencies([]); setAdvFormats([]); setAdvDateFrom(""); setAdvDateTo("");
    setAdvTags([]); setAppliedFilters(null);
  };

  const toggleArrayItem = (arr: string[], item: string) => arr.includes(item) ? arr.filter(i => i !== item) : [...arr, item];

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = { all: products.length };
    allStatuses.forEach(s => { counts[s] = products.filter(p => p.status === s).length; });
    return counts;
  }, [products]);

  const parsePrice = (s: string) => Number(s.replace(/[^\d]/g, "")) || 0;
  const parseRatingRange = (r: string): [number, number] => {
    if (r === "4.5 - 5") return [4.5, 5];
    if (r === "4.0 - 4.5") return [4.0, 4.499];
    if (r === "3.0 - 4.0") return [3.0, 3.999];
    if (r === "< 3.0") return [0, 2.999];
    return [-1, -1];
  };

  const visibleProducts = useMemo(() => {
    // Chỉ hiển thị sản phẩm đã mua thành công
    let list = products.filter(p => p.purchased);
    const hasStatusFilter = appliedFilters && appliedFilters.statuses.length > 0;
    if (!hasStatusFilter) list = list.filter(p => p.status === "Đang bán");

    const q = appliedSearch.trim().toLowerCase();
    if (q) list = list.filter(p => p.name.toLowerCase().includes(q) || p.code.toLowerCase().includes(q));

    if (appliedFilters) {
      const f = appliedFilters;
      const fq = f.search.trim().toLowerCase();
      if (fq) list = list.filter(p => p.name.toLowerCase().includes(fq) || p.code.toLowerCase().includes(fq));
      if (f.productTypes.length) list = list.filter(p => f.productTypes.includes(p.productType));
      if (f.categories.length) list = list.filter(p => f.categories.includes(p.category));
      if (f.statuses.length) list = list.filter(p => f.statuses.includes(p.status));
      if (f.tags.length) list = list.filter(p => p.tags.some(t => f.tags.includes(t)));
      const pf = parsePrice(f.priceFrom); const pt = parsePrice(f.priceTo);
      if (f.priceFrom) list = list.filter(p => parsePrice(p.price) >= pf);
      if (f.priceTo) list = list.filter(p => parsePrice(p.price) <= pt);
      if (f.rating) {
        if (f.rating === "Chưa có đánh giá") list = list.filter(p => p.rating == null);
        else { const [lo, hi] = parseRatingRange(f.rating); list = list.filter(p => p.rating != null && p.rating >= lo && p.rating <= hi); }
      }
      if (f.sort) {
        const sorted = [...list];
        switch (f.sort) {
          case "Giá tăng dần": sorted.sort((a,b)=>parsePrice(a.price)-parsePrice(b.price)); break;
          case "Giá giảm dần": sorted.sort((a,b)=>parsePrice(b.price)-parsePrice(a.price)); break;
          case "Đánh giá tăng dần": sorted.sort((a,b)=>(a.rating??0)-(b.rating??0)); break;
          case "Đánh giá giảm dần": sorted.sort((a,b)=>(b.rating??0)-(a.rating??0)); break;
          case "Lượt bán tăng dần": sorted.sort((a,b)=>parsePrice(a.sold)-parsePrice(b.sold)); break;
          case "Lượt bán giảm dần": sorted.sort((a,b)=>parsePrice(b.sold)-parsePrice(a.sold)); break;
        }
        list = sorted;
      }
    }
    return list;
  }, [products, appliedSearch, appliedFilters]);

  return (
    <div className="flex min-h-screen bg-muted/30">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Sản phẩm của tôi</h1>
              <p className="text-sm text-muted-foreground mt-1">Danh sách các sản phẩm bạn đã giao dịch mua thành công</p>
            </div>
          </div>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Tìm theo tên sản phẩm, mã sản phẩm"
                    className="pl-9 pr-28"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") setAppliedSearch(search); }}
                  />
                  <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-1">
                    {search && (
                      <button onClick={() => { setSearch(""); setAppliedSearch(""); }} className="text-muted-foreground hover:text-foreground p-1">
                        <X className="w-4 h-4" />
                      </button>
                    )}
                    <Button size="sm" className="h-7 text-xs" onClick={() => setAppliedSearch(search)}>Tìm kiếm</Button>
                  </div>
                </div>
                <Button variant="outline" className="gap-2 shrink-0" onClick={() => setFilterOpen(true)}>
                  <Filter className="w-4 h-4" /> Lọc nâng cao
                  {filterCount > 0 && (
                    <Badge className="bg-info text-info-foreground h-5 w-5 p-0 flex items-center justify-center text-[11px] rounded-full">{filterCount}</Badge>
                  )}
                </Button>
                {filterCount > 0 && (
                  <Button variant="ghost" size="sm" className="gap-1 text-destructive shrink-0" onClick={handleClearFilters}>
                    <Trash2 className="w-4 h-4" /> Xóa bộ lọc
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>


          <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
            <SheetContent className="w-[400px] sm:w-[440px] overflow-y-auto">
              <SheetHeader><SheetTitle>Bộ lọc nâng cao</SheetTitle></SheetHeader>
              <div className="space-y-5 mt-6">
                <div className="space-y-2">
                  <Label>Tìm kiếm</Label>
                  <Input placeholder="Tên sản phẩm, mã sản phẩm..." value={advSearch} onChange={(e) => setAdvSearch(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Loại sản phẩm</Label>
                  {productTypes.map(pt => (
                    <label key={pt} className="flex items-center gap-2 cursor-pointer">
                      <Checkbox checked={advProductTypes.includes(pt)} onCheckedChange={() => setAdvProductTypes(prev => toggleArrayItem(prev, pt))} />
                      <span className="text-sm">{pt}</span>
                    </label>
                  ))}
                </div>
                <div className="space-y-2">
                  <Label>Lĩnh vực</Label>
                  {categories.map(cat => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer">
                      <Checkbox checked={advCategories.includes(cat)} onCheckedChange={() => setAdvCategories(prev => toggleArrayItem(prev, cat))} />
                      <span className="text-sm">{cat}</span>
                    </label>
                  ))}
                </div>
                <div className="space-y-2">
                  <Label>Tags</Label>
                  {allTags.map(tag => (
                    <label key={tag} className="flex items-center gap-2 cursor-pointer">
                      <Checkbox checked={advTags.includes(tag)} onCheckedChange={() => setAdvTags(prev => toggleArrayItem(prev, tag))} />
                      <span className="text-sm">{tag}</span>
                    </label>
                  ))}
                </div>
                <div className="space-y-2">
                  <Label>Trạng thái</Label>
                  {allStatuses.map(st => (
                    <label key={st} className="flex items-center gap-2 cursor-pointer">
                      <Checkbox checked={advStatuses.includes(st)} onCheckedChange={() => setAdvStatuses(prev => toggleArrayItem(prev, st))} />
                      <span className="text-sm">{st}</span>
                    </label>
                  ))}
                </div>
                <div className="space-y-2">
                  <Label>Giá (₫)</Label>
                  <div className="flex items-center gap-2">
                    <Input placeholder="Từ" value={advPriceFrom} onChange={(e) => setAdvPriceFrom(e.target.value)} />
                    <span className="text-muted-foreground">—</span>
                    <Input placeholder="Đến" value={advPriceTo} onChange={(e) => setAdvPriceTo(e.target.value)} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Đánh giá</Label>
                  <Select value={advRating} onValueChange={setAdvRating}>
                    <SelectTrigger><SelectValue placeholder="Chọn khoảng đánh giá" /></SelectTrigger>
                    <SelectContent>{ratingOptions.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Tần suất cập nhật</Label>
                  {frequencyOptions.map(f => (
                    <label key={f} className="flex items-center gap-2 cursor-pointer">
                      <Checkbox checked={advFrequencies.includes(f)} onCheckedChange={() => setAdvFrequencies(prev => toggleArrayItem(prev, f))} />
                      <span className="text-sm">{f}</span>
                    </label>
                  ))}
                </div>
                <div className="space-y-2">
                  <Label>Định dạng</Label>
                  {formatOptions.map(f => (
                    <label key={f} className="flex items-center gap-2 cursor-pointer">
                      <Checkbox checked={advFormats.includes(f)} onCheckedChange={() => setAdvFormats(prev => toggleArrayItem(prev, f))} />
                      <span className="text-sm">{f}</span>
                    </label>
                  ))}
                </div>
                <div className="space-y-2">
                  <Label>Ngày tạo</Label>
                  <div className="flex items-center gap-2">
                    <Input type="date" value={advDateFrom} onChange={(e) => setAdvDateFrom(e.target.value)} />
                    <span className="text-muted-foreground">—</span>
                    <Input type="date" value={advDateTo} onChange={(e) => setAdvDateTo(e.target.value)} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Sắp xếp</Label>
                  <Select value={advSort} onValueChange={setAdvSort}>
                    <SelectTrigger><SelectValue placeholder="Chọn cách sắp xếp" /></SelectTrigger>
                    <SelectContent>{sortOptions.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2 pt-4 border-t">
                  <Button className="flex-1" onClick={handleApplyFilters}>Áp dụng</Button>
                  <Button variant="outline" className="flex-1" onClick={() => setFilterOpen(false)}>Hủy</Button>
                  {hasAnyAdvFilter && (
                    <Button variant="ghost" className="gap-1" onClick={handleClearFilters}>
                      <Trash2 className="w-4 h-4" /> Xóa bộ lọc
                    </Button>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {visibleProducts.map((product) => (
              <Card
                key={product.code}
                className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => {
                  const fmt = product.code === "SP-TC-006" ? "file" : product.code === "SP-TC-008" ? "db" : product.code === "SP-TC-009" ? "file" : "api";
                  navigate(`/buyer/products/${product.code}?format=${fmt}&status=${encodeURIComponent(product.status)}`);
                }}
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-20 h-16 rounded-lg overflow-hidden bg-muted shrink-0 flex items-center justify-center">
                      {product.thumbnail ? (
                        <img src={product.thumbnail} alt={product.name} className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon className="w-6 h-6 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm text-muted-foreground">{product.code}</span>
                        <Badge className={`${productTypeBadgeStyles[product.productType]} text-[12px]`}>{product.productType}</Badge>
                        <Badge className={`${categoryBadgeStyles[product.category] || "bg-secondary text-secondary-foreground border-0"} text-[12px]`}>{product.category}</Badge>
                        <Badge className={`${statusBadgeStyles[product.status]} text-[12px]`}>{product.status}</Badge>
                      </div>
                      <p className="text-base font-semibold text-foreground mt-1">{product.name}</p>
                      {product.shortDesc && (
                        <p className="text-sm text-muted-foreground/80 mt-1 line-clamp-2">{product.shortDesc}</p>
                      )}
                      {product.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {product.tags.map(tag => (
                            <Badge key={tag} variant="outline" className="bg-background text-foreground border-border text-[11px] font-normal">{tag}</Badge>
                          ))}
                        </div>
                      )}
                    </div>
                    {product.status === "Đang bán" && (
                      <div className="flex flex-col items-end gap-2 shrink-0 ml-auto">
                        <Button size="sm" className="gap-1.5 w-full" onClick={(e) => handleBuyNow(e, product.code, product.name)}>
                          <CreditCard className="w-4 h-4" /> Mua hàng
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="gap-1.5 w-full"
                          onClick={(e) => handleAddToCart(e, product.code, product.name)}
                        >
                          <ShoppingCart className="w-4 h-4" /> Thêm vào giỏ hàng
                        </Button>
                      </div>
                    )}
                  </div>
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Giá</p>
                      <p className="text-base font-bold text-success">{product.price}</p>
                      <p className="text-sm text-muted-foreground">{product.unit}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Ngày mua</p>
                      <p className="text-base font-bold">{product.purchasedAt ? new Date(product.purchasedAt).toLocaleDateString("vi-VN") : "—"}</p>
                      {product.orderCode && <p className="text-xs text-muted-foreground">{product.orderCode}</p>}
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Đánh giá</p>
                      <p className="text-base font-bold flex items-center gap-1">
                        {product.rating ?? "—"}
                        {product.rating && <Star className="w-4 h-4 text-warning fill-warning" />}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            {visibleProducts.length === 0 && (
              <Card className="lg:col-span-2">
                <CardContent className="p-10 text-center text-muted-foreground">Không có sản phẩm nào ở trạng thái này.</CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerProducts;
