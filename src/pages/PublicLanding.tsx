import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PublicLayout from "@/components/PublicLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Database, ArrowRight, LogIn, Sparkles, Search, Users, Building2, HeartPulse, GraduationCap, Car, Wallet, Download, FileText, Landmark, ShieldCheck } from "lucide-react";

const quickFilters = [
  { label: "Dân cư", icon: Users },
  { label: "Doanh nghiệp", icon: Building2 },
  { label: "Y tế", icon: HeartPulse },
  { label: "Giáo dục", icon: GraduationCap },
  { label: "Giao thông", icon: Car },
  { label: "Tài chính", icon: Wallet },
];

const newsItems = [
  {
    tag: "Thông báo",
    title: "Sàn dữ liệu Quốc gia chính thức mở rộng kết nối với 12 Bộ, ngành",
    desc: "Bổ sung hơn 30 bộ dữ liệu mới thuộc các lĩnh vực dân cư, y tế, giáo dục và giao thông trong quý này.",
    date: "15/05/2026",
    gradient: "from-primary/80 via-primary to-accent",
  },
  {
    tag: "Sự kiện",
    title: "Hội thảo \"Khai thác dữ liệu mở phục vụ chuyển đổi số doanh nghiệp\"",
    desc: "Sự kiện trực tuyến quy tụ chuyên gia từ Bộ Công An, doanh nghiệp công nghệ và các đơn vị nghiên cứu.",
    date: "10/05/2026",
    gradient: "from-accent via-primary/70 to-primary",
  },
  {
    tag: "Cập nhật",
    title: "Phát hành phiên bản API v2 với chuẩn xác thực OAuth 2.1",
    desc: "Cải thiện hiệu năng truy vấn, hỗ trợ webhook và cơ chế rate-limit linh hoạt theo tier dịch vụ.",
    date: "02/05/2026",
    gradient: "from-primary via-accent/80 to-primary/70",
  },
];

const openDatasets = [
  {
    icon: Users,
    title: "Dữ liệu dân cư công khai theo tỉnh/thành",
    desc: "Thống kê dân số, cơ cấu độ tuổi và phân bố theo địa phương, cập nhật hằng quý.",
    org: "Bộ Công An",
  },
  {
    icon: Building2,
    title: "Danh bạ doanh nghiệp đang hoạt động",
    desc: "Hơn 900.000 doanh nghiệp với mã số thuế, ngành nghề và trạng thái hoạt động.",
    org: "Bộ Tài chính",
  },
  {
    icon: HeartPulse,
    title: "Chỉ số y tế cộng đồng",
    desc: "Dữ liệu dịch tễ, tỷ lệ tiêm chủng và phân bổ cơ sở y tế trên toàn quốc.",
    org: "Bộ Y tế",
  },
  {
    icon: Car,
    title: "Dữ liệu giao thông & phương tiện",
    desc: "Thống kê đăng ký phương tiện, lưu lượng và tai nạn giao thông theo tháng.",
    org: "Bộ Giao thông Vận tải",
  },
];

const providers = [
  { name: "CTCP Dữ liệu Tài chính Việt", short: "VFD", type: "Doanh nghiệp", bg: "#0e7490", mark: "◆" },
  { name: "Cục Quản lý Đăng ký Kinh doanh", short: "ĐKKD", type: "Cơ quan nhà nước", bg: "#a3192b", mark: "★" },
  { name: "Tổng cục Thuế", short: "GDT", type: "Cơ quan nhà nước", bg: "#0f5132", mark: "★" },
  { name: "Bảo hiểm Xã hội Việt Nam", short: "BHXH", type: "Cơ quan nhà nước", bg: "#1f3a93", mark: "★" },
  { name: "Cục Đường bộ Việt Nam", short: "VRA", type: "Cơ quan nhà nước", bg: "#0c4b8e", mark: "★" },
  { name: "Bộ Giáo dục & Đào tạo", short: "GD&ĐT", type: "Cơ quan nhà nước", bg: "#7a1f1f", mark: "★" },
  { name: "CTCP Công nghệ FPT", short: "FPT", type: "Doanh nghiệp", bg: "#ea580c", mark: "▲" },
  { name: "CTCP VNG Cloud Data", short: "VNG", type: "Doanh nghiệp", bg: "#6d28d9", mark: "●" },
  { name: "Viettel Digital Services", short: "Viettel", type: "Doanh nghiệp", bg: "#dc2626", mark: "▼" },
  { name: "CTCP MISA Big Data", short: "MISA", type: "Doanh nghiệp", bg: "#db2777", mark: "◇" },
  { name: "CMC Telecom Data", short: "CMC", type: "Doanh nghiệp", bg: "#0891b2", mark: "■" },
  { name: "VNPT Data Platform", short: "VNPT", type: "Doanh nghiệp", bg: "#2563eb", mark: "◐" },
];

const PublicLanding = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const handleSearch = (q?: string) => {
    const term = (q ?? query).trim();
    navigate(`/public/catalog${term ? `?q=${encodeURIComponent(term)}` : ""}`);
  };
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-warning text-warning-foreground mb-4 gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Khu vực công khai
            </Badge>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
              Khám phá, khai thác và giao dịch dữ liệu Quốc gia
            </h1>
            <p className="text-base md:text-lg text-primary-foreground/85 mb-8 mx-auto max-w-2xl">
              Nền tảng kết nối, chia sẻ và khai thác dữ liệu dành cho cơ quan nhà nước, tổ chức và doanh nghiệp.
            </p>

            {/* Search bar */}
            <div className="bg-background rounded-xl shadow-lg p-2 flex items-center gap-2 max-w-3xl mx-auto">
              <Search className="w-5 h-5 text-muted-foreground ml-3 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                placeholder="Tìm kiếm dữ liệu, lĩnh vực, cơ quan cung cấp..."
                className="flex-1 bg-transparent outline-none text-sm md:text-base text-foreground placeholder:text-muted-foreground py-2"
              />
              <Button size="lg" onClick={() => handleSearch()} className="gap-2">
                <Search className="w-4 h-4" /> Tìm kiếm
              </Button>
            </div>

            {/* Quick filters */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              <span className="text-sm text-primary-foreground/80 mr-1">Lĩnh vực phổ biến:</span>
              {quickFilters.map((f) => {
                const Icon = f.icon;
                return (
                  <button
                    key={f.label}
                    onClick={() => handleSearch(f.label)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 hover:bg-primary-foreground/20 px-3 py-1.5 text-sm transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" /> {f.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <Button size="lg" variant="secondary" className="gap-2" onClick={() => navigate("/public/catalog")}>
                Khám phá dữ liệu <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="gap-2 bg-transparent border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground" onClick={() => navigate("/register")}>
                <LogIn className="w-4 h-4" /> Đăng ký khai thác dữ liệu
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container mx-auto px-4 -mt-10 relative z-10">
        <Card className="shadow-lg">
          <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6">
            {[
              { v: "77", l: "Bộ dữ liệu" },
              { v: "18", l: "Lĩnh vực" },
              { v: "662", l: "Chỉ tiêu thống kê" },
              { v: "24/7", l: "Cập nhật thời gian thực" },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary">{s.v}</div>
                <div className="text-xs md:text-sm text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Tin tức mới */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="flex items-end justify-between mb-8 flex-wrap gap-3">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Tin tức mới</h2>
            <p className="text-sm text-muted-foreground max-w-2xl">
              Theo dõi những thông báo, sự kiện và bản cập nhật mới nhất trên Sàn dữ liệu Quốc gia.
            </p>
          </div>
          <Button variant="ghost" className="gap-1 text-primary" onClick={() => navigate("/public/news")}>
            Xem tất cả tin tức <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {newsItems.map((n) => (
            <Card
              key={n.title}
              className="overflow-hidden hover:shadow-md transition-all cursor-pointer group"
              onClick={() => navigate("/public/news")}
            >
              <div className={`aspect-[16/9] bg-gradient-to-br ${n.gradient} relative`}>
                <Badge className="absolute top-3 left-3 bg-background/90 text-foreground hover:bg-background">
                  {n.tag}
                </Badge>
              </div>
              <CardContent className="p-5">
                <div className="text-xs text-muted-foreground mb-2">{n.date}</div>
                <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {n.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-3">{n.desc}</p>
                <div className="inline-flex items-center gap-1 text-sm text-primary font-medium">
                  Đọc thêm <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Khám phá dữ liệu mở */}
      <section className="bg-muted/40 border-y">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="flex items-end justify-between mb-8 flex-wrap gap-3">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Khám phá dữ liệu mở</h2>
              <p className="text-sm text-muted-foreground max-w-2xl">
                Truy cập và khai thác miễn phí các bộ dữ liệu công khai do cơ quan nhà nước cung cấp, không yêu cầu đăng ký tài khoản.
              </p>
            </div>
            <Button variant="outline" className="gap-1" onClick={() => navigate("/public/catalog?free=1")}>
              Xem tất cả dữ liệu mở <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {openDatasets.map((d) => {
              const Icon = d.icon;
              return (
                <Card
                  key={d.title}
                  className="hover:shadow-md transition-all cursor-pointer"
                  onClick={() => navigate("/public/catalog?free=1")}
                >
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="h-11 w-11 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <Badge variant="outline" className="text-[10px] gap-1">
                        <Download className="w-3 h-3" /> Miễn phí
                      </Badge>
                    </div>
                    <h3 className="font-semibold text-foreground mb-1.5 text-sm">{d.title}</h3>
                    <p className="text-xs text-muted-foreground mb-3 line-clamp-3">{d.desc}</p>
                    <div className="text-xs text-muted-foreground border-t pt-2">
                      Nguồn: <span className="text-foreground font-medium">{d.org}</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Đơn vị cung cấp dữ liệu nổi bật */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Đơn vị cung cấp dữ liệu nổi bật</h2>
          <p className="text-sm text-muted-foreground">
            Hơn 30 cơ quan, Bộ ngành đang đồng hành cùng Sàn dữ liệu Quốc gia trong việc chia sẻ và khai thác dữ liệu.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-5">
          {providers.map((p) => (
            <div
              key={p.name}
              className="flex items-center gap-4 p-5 rounded-lg border bg-card hover:border-primary/40 hover:shadow-md transition-all"
            >
              {/* Emblem logo */}
              <div
                className="relative h-16 w-16 shrink-0 rounded-full flex items-center justify-center border-4"
                style={{ backgroundColor: p.color, borderColor: p.color }}
              >
                <div className="absolute inset-1 rounded-full border-2 border-yellow-300/70 flex flex-col items-center justify-center">
                  <svg viewBox="0 0 24 24" className="h-3 w-3 text-yellow-300 -mb-0.5" fill="currentColor">
                    <path d="M12 2l2.39 7.36H22l-6.2 4.5 2.39 7.36L12 16.72 5.81 21.22l2.39-7.36L2 9.36h7.61z" />
                  </svg>
                  <span className="text-[10px] font-bold text-yellow-300 tracking-tight leading-none">
                    {p.abbr}
                  </span>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-foreground leading-tight">{p.name}</div>
                <div className="text-xs text-muted-foreground mt-1">Cơ quan chủ quản</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 pb-16">
        <Card className="bg-muted/40 border-dashed">
          <CardContent className="p-8 text-center">
            <h3 className="text-xl font-bold text-foreground mb-2">Sẵn sàng giao dịch dữ liệu?</h3>
            <p className="text-sm text-muted-foreground mb-5">
              Đăng nhập để đăng ký dịch vụ, tham gia đấu giá, ký hợp đồng điện tử và quản lý API key.
            </p>
            <div className="flex justify-center gap-3">
              <Button onClick={() => navigate("/login")} className="gap-2">
                <LogIn className="w-4 h-4" /> Đăng nhập
              </Button>
              <Button variant="outline" onClick={() => navigate("/register")}>
                Tạo tài khoản mới
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </PublicLayout>
  );
};

export default PublicLanding;
