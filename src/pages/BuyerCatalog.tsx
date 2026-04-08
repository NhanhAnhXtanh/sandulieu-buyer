import { useState } from "react";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  Zap,
  Shield,
  Clock,
  FileText,
  Database,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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

const BuyerCatalog = () => {
  const [activeCategory, setActiveCategory] = useState("dancu");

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
              <Button variant="outline" size="sm" className="gap-1.5">
                <Filter className="w-4 h-4" /> Bộ lọc nâng cao
              </Button>
              <Button variant="default" size="sm" className="gap-1.5">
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
                    className="pl-9"
                  />
                </div>
                <Button className="gap-1.5">
                  <Search className="w-4 h-4" /> Tìm kiếm
                </Button>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <span className="text-sm text-muted-foreground">Phổ biến:</span>
                {popularTags.map((tag) => (
                  <Badge key={tag} variant="outline" className="cursor-pointer hover:bg-muted">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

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
                    <Button variant="outline" size="sm" className="w-full">
                      Xem chi tiết
                    </Button>
                    <Button size="sm" className="w-full gap-1">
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
