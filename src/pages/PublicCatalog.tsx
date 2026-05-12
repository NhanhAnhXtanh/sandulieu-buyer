import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import PublicLayout from "@/components/PublicLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Search, Star, ArrowRight, Database, X, Eye, LogIn } from "lucide-react";
import { services } from "@/data/services";

const popularTags = ["VNeID", "CCCD", "Mã số thuế", "Hộ khẩu", "BHXH", "Đăng ký xe"];

const PublicCatalog = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return services;
    return services.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [searchQuery]);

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

        {/* Search */}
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
                    </div>
                    <h3 className="font-semibold text-foreground text-base leading-snug mb-1">{svc.name}</h3>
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
              Không tìm thấy dịch vụ phù hợp với "{searchQuery}".
            </CardContent>
          </Card>
        )}
      </div>
    </PublicLayout>
  );
};

export default PublicCatalog;
