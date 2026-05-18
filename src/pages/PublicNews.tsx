import { useState, useMemo } from "react";
import PublicLayout from "@/components/PublicLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Search, Newspaper, Calendar, Eye, ArrowRight, Info, Tag as TagIcon } from "lucide-react";

interface NewsItem {
  id: string;
  category: "Thông báo" | "Chính sách" | "Sự kiện" | "Hướng dẫn";
  title: string;
  excerpt: string;
  publishedAt: string;
  views: number;
  pinned?: boolean;
  thumbnail: string;
}

const newsList: NewsItem[] = [
  {
    id: "N-2026-051",
    category: "Thông báo",
    title: "Nâng cấp hệ thống đấu giá phiên bản 2.5 - Hỗ trợ ký số HSM",
    excerpt: "Từ 15/05/2026, toàn bộ phiên đấu giá sẽ tích hợp ký số HSM theo chuẩn quốc gia, tăng cường bảo mật và minh bạch giao dịch dữ liệu trên Sàn.",
    publishedAt: "2026-05-10T09:30:00",
    views: 1248,
    pinned: true,
    thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=70",
  },
  {
    id: "N-2026-050",
    category: "Chính sách",
    title: "Ban hành Thông tư 05/2026 hướng dẫn quản lý dữ liệu cá nhân trên Sàn",
    excerpt: "Bộ TTTT ban hành Thông tư mới quy định về phân loại, mã hóa và xử lý dữ liệu cá nhân khi giao dịch trên Sàn Dữ liệu Quốc gia.",
    publishedAt: "2026-05-08T15:10:00",
    views: 892,
    thumbnail: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=70",
  },
  {
    id: "N-2026-049",
    category: "Sự kiện",
    title: "Hội thảo \"Thị trường dữ liệu Việt Nam 2026\" - Đăng ký tham dự",
    excerpt: "Hội thảo quy mô quốc gia với sự tham dự của 200+ tổ chức, diễn ra ngày 25/05/2026 tại Trung tâm Hội nghị Quốc gia.",
    publishedAt: "2026-05-05T08:00:00",
    views: 2103,
    thumbnail: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=70",
  },
  {
    id: "N-2026-048",
    category: "Hướng dẫn",
    title: "Hướng dẫn đăng ký tài khoản tổ chức bằng VNeID doanh nghiệp",
    excerpt: "Quy trình 5 bước giúp tổ chức của bạn xác thực và mở tài khoản giao dịch trên Sàn Dữ liệu Quốc gia trong vòng 24 giờ.",
    publishedAt: "2026-05-02T10:45:00",
    views: 1567,
    thumbnail: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=70",
  },
  {
    id: "N-2026-047",
    category: "Thông báo",
    title: "Bổ sung 12 bộ dữ liệu mới thuộc lĩnh vực Y tế và Giao thông",
    excerpt: "Sàn vừa cập nhật 12 bộ dữ liệu công cộng từ Bộ Y tế và Cục Đường bộ, sẵn sàng cho khai thác từ tháng 5/2026.",
    publishedAt: "2026-04-28T14:20:00",
    views: 945,
    thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=70",
  },
  {
    id: "N-2026-046",
    category: "Chính sách",
    title: "Cập nhật biểu phí giao dịch Q2/2026",
    excerpt: "Áp dụng biểu phí mới với mức ưu đãi cho các tổ chức khoa học - giáo dục, có hiệu lực từ 01/06/2026.",
    publishedAt: "2026-04-25T11:00:00",
    views: 678,
    thumbnail: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=600&q=70",
  },
];

const categoryColor: Record<NewsItem["category"], string> = {
  "Thông báo": "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))]",
  "Chính sách": "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))]",
  "Sự kiện": "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]",
  "Hướng dẫn": "bg-primary/10 text-primary",
};

const formatDateTime = (iso: string) => {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
};

const PublicNews = () => {
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState<string>("all");
  const [selected, setSelected] = useState<NewsItem | null>(null);

  const cats = ["all", "Thông báo", "Chính sách", "Sự kiện", "Hướng dẫn"];

  const filtered = useMemo(() => {
    return newsList.filter((n) => {
      if (activeCat !== "all" && n.category !== activeCat) return false;
      if (search && !n.title.toLowerCase().includes(search.toLowerCase()) && !n.excerpt.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [search, activeCat]);

  return (
    <PublicLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-2">
          <Newspaper className="w-6 h-6 text-primary" />
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Tin tức &amp; Thông báo</h1>
        </div>
        <p className="text-sm text-muted-foreground mb-6">Cập nhật mới nhất từ Sàn Dữ liệu Quốc gia</p>

        <Card className="mb-4 bg-[hsl(var(--info))]/5 border-[hsl(var(--info))]/30">
          <CardContent className="p-3 flex items-center gap-2 text-xs text-[hsl(var(--info))]">
            <Info className="w-4 h-4 shrink-0" />
            <span>Bạn đang ở chế độ khách. Một số nội dung chi tiết yêu cầu đăng nhập.</span>
          </CardContent>
        </Card>

        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Tìm kiếm tin tức..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="flex gap-2 flex-wrap">
            {cats.map((c) => (
              <Button
                key={c}
                size="sm"
                variant={activeCat === c ? "default" : "outline"}
                className={activeCat === c ? "rounded-full px-4" : "rounded-full px-4"}
                onClick={() => setActiveCat(c)}
              >
                {c === "all" ? "Tất cả" : c}
              </Button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {filtered.map((n) => (
            <article
              key={n.id}
              className="flex gap-5 py-6 cursor-pointer group"
              onClick={() => setSelected(n)}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <Badge className={categoryColor[n.category]}>{n.category}</Badge>
                  {n.pinned && <Badge variant="outline" className="text-[10px]">Ghim</Badge>}
                </div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-2 leading-snug group-hover:text-primary transition-colors">
                  {n.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{n.excerpt}</p>
                <p className="text-xs text-muted-foreground font-mono">{formatDateTime(n.publishedAt)}</p>
              </div>
              <div className="shrink-0 w-40 md:w-56 aspect-[16/10] overflow-hidden rounded-md bg-muted">
                <img
                  src={n.thumbnail}
                  alt={n.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">Không tìm thấy tin tức phù hợp</div>
        )}

        <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
          <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
            {selected && (
              <>
                <DialogHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={categoryColor[selected.category]}>{selected.category}</Badge>
                    {selected.pinned && <Badge variant="outline" className="text-[10px]">Ghim</Badge>}
                    <span className="text-[11px] font-mono text-muted-foreground ml-auto">{selected.id}</span>
                  </div>
                  <DialogTitle className="text-xl leading-snug text-left">{selected.title}</DialogTitle>
                  <DialogDescription className="flex items-center gap-4 text-xs">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {formatDateTime(selected.publishedAt)}</span>
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {selected.views.toLocaleString()} lượt xem</span>
                  </DialogDescription>
                </DialogHeader>
                <div className="aspect-[16/9] overflow-hidden rounded-md bg-muted -mx-1">
                  <img src={selected.thumbnail} alt={selected.title} className="w-full h-full object-cover" />
                </div>
                <Separator />
                <div className="space-y-4 text-sm text-foreground leading-relaxed">
                  <p className="font-medium text-base">{selected.excerpt}</p>
                  <p>
                    Sàn Dữ liệu Quốc gia tiếp tục triển khai các hoạt động nhằm nâng cao chất lượng dịch vụ,
                    đảm bảo tuân thủ quy định pháp luật và bảo vệ quyền lợi của các bên tham gia. Nội dung chi tiết
                    của thông báo này được công bố để các tổ chức, cá nhân nắm bắt và áp dụng kịp thời.
                  </p>
                  <p>
                    Mọi thắc mắc xin liên hệ bộ phận hỗ trợ qua hotline 1900 1234 hoặc email
                    <span className="text-primary"> support@sandulieu.gov.vn</span>. Văn bản chính thức được đăng tải
                    trên Cổng Thông tin điện tử của Sàn.
                  </p>
                  <div className="bg-muted/40 rounded-lg p-3 text-xs text-muted-foreground">
                    <p className="font-semibold text-foreground mb-1 flex items-center gap-1"><TagIcon className="w-3 h-3" /> Đối tượng áp dụng</p>
                    <p>Tất cả tổ chức, đơn vị, cá nhân đang sử dụng dịch vụ trên Sàn Dữ liệu Quốc gia.</p>
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button variant="outline" size="sm" onClick={() => setSelected(null)}>Đóng</Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </PublicLayout>
  );
};

export default PublicNews;
