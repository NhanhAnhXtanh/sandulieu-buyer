import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PublicLayout from "@/components/PublicLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Database, Gavel, Newspaper, Megaphone, HelpCircle, MessageSquare, ArrowRight, LogIn, Sparkles, Search, Users, Building2, HeartPulse, GraduationCap, Car, Wallet } from "lucide-react";

const quickFilters = [
  { label: "Dân cư", icon: Users },
  { label: "Doanh nghiệp", icon: Building2 },
  { label: "Y tế", icon: HeartPulse },
  { label: "Giáo dục", icon: GraduationCap },
  { label: "Giao thông", icon: Car },
  { label: "Tài chính", icon: Wallet },
];

const features = [
  { icon: Newspaper, title: "Tin tức & Thông báo", desc: "Cập nhật mới nhất về chính sách, sự kiện và hướng dẫn sử dụng Sàn.", to: "/public/news", badge: "Khả dụng", available: true },
  { icon: Database, title: "Catalog dịch vụ dữ liệu", desc: "Khám phá hơn 77 bộ dữ liệu thuộc 18 lĩnh vực do các cơ quan nhà nước cung cấp.", to: "/public/catalog", badge: "Khả dụng", available: true },
  { icon: Gavel, title: "Phiên đấu giá", desc: "Theo dõi minh bạch các phiên đấu giá đang diễn ra và kết quả các phiên đã đóng.", to: "/public/auctions", badge: "Khả dụng", available: true },
  { icon: Megaphone, title: "Nhu cầu mua / bán", desc: "Bảng tin công khai các yêu cầu chào giá (RFQ) và chào bán dữ liệu trên Sàn.", to: "/public/demands", badge: "Khả dụng", available: true },
  { icon: HelpCircle, title: "Câu hỏi thường gặp", desc: "Tìm câu trả lời nhanh cho các thắc mắc phổ biến về tài khoản, API, thanh toán.", to: "/public/faq", badge: "Khả dụng", available: true },
  { icon: MessageSquare, title: "Liên hệ", desc: "Kênh hỗ trợ qua tổng đài 24/7, email, và form liên hệ trực tuyến.", to: "/public/contact", badge: "Khả dụng", available: true },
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

      {/* Features */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Bạn có thể xem gì?</h2>
          <p className="text-sm text-muted-foreground">Truy cập miễn phí 6 khu vực thông tin công khai dưới đây.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <Card
                key={f.title}
                className={`hover:shadow-md transition-all cursor-pointer ${!f.available && "opacity-70"}`}
                onClick={() => f.available && navigate(f.to)}
              >
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground">{f.title}</h3>
                      <Badge variant={f.available ? "default" : "outline"} className="text-[10px]">{f.badge}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{f.desc}</p>
                    <Button variant="ghost" size="sm" className="px-0 h-auto text-primary gap-1" disabled={!f.available}>
                      Truy cập <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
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
