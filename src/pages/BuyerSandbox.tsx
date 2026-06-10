import { useNavigate } from "react-router-dom";
import { useState, useMemo } from "react";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Search, Star, Building2, X, ChevronRight, ChevronLeft, Database, Users, PlayCircle, Calendar } from "lucide-react";

type Method = "API" | "File" | "DB";

interface SandboxItem {
  id: string;
  name: string;
  provider: string;
  field: string;
  method: Method;
  description: string;
  rating: number;
  reviews: number;
  quota: string;
  popularity: number;
  createdAt: string;
  users: number;
  granted?: { remainingDays: number; remainingUsage: number };
}

const items: SandboxItem[] = [
  { id: "MKT-SBX-001", name: "Sandbox KYC - Xác minh danh tính công dân", provider: "Trung tâm Dữ liệu Dân cư - Bộ Công an", field: "Dân cư", method: "API", description: "Cung cấp 10.000 bản ghi định danh ẩn danh phục vụ kiểm thử KYC, đối soát CCCD và tích hợp VNeID trong môi trường an toàn.", rating: 4.8, reviews: 124, quota: "1.000 request", popularity: 98, createdAt: "2026-03-01", users: 1245, granted: { remainingDays: 21, remainingUsage: 742 } },
  { id: "MKT-SBX-002", name: "Sandbox Tài chính - Giao dịch thẻ tín dụng", provider: "CTCP Dữ liệu Tài chính Việt", field: "Tài chính", method: "File", description: "Dataset chuẩn hoá phục vụ huấn luyện mô hình phát hiện gian lận, scoring tín dụng; đã loại bỏ thông tin định danh.", rating: 4.6, reviews: 87, quota: "30 ngày preview", popularity: 85, createdAt: "2026-02-15", users: 538 },
  { id: "MKT-SBX-003", name: "Sandbox Y tế - Hồ sơ bệnh án điện tử", provider: "Cục CNTT - Bộ Y tế", field: "Y tế", method: "DB", description: "Dữ liệu khám chữa bệnh ẩn danh từ hệ thống HIS, phù hợp cho nghiên cứu dịch tễ và tối ưu vận hành bệnh viện.", rating: 4.5, reviews: 56, quota: "500 query", popularity: 72, createdAt: "2026-01-20", users: 312, granted: { remainingDays: 14, remainingUsage: 318 } },
  { id: "MKT-SBX-004", name: "Sandbox Giao thông - Mật độ lưu thông Hà Nội", provider: "Sở GTVT Hà Nội", field: "Giao thông", method: "API", description: "Dữ liệu mật độ và tốc độ lưu thông tổng hợp từ hệ thống camera, hỗ trợ phân tích ùn tắc và quy hoạch tuyến.", rating: 4.7, reviews: 92, quota: "10.000 request", popularity: 90, createdAt: "2026-04-02", users: 876 },
  { id: "MKT-SBX-005", name: "Sandbox Thuế - Tra cứu mã số thuế doanh nghiệp", provider: "Tổng cục Thuế", field: "Tài chính", method: "API", description: "Endpoint mô phỏng tra cứu MST, trạng thái hoạt động, ngành nghề kinh doanh dùng cho tích hợp e-Invoice.", rating: 4.3, reviews: 41, quota: "500 request", popularity: 60, createdAt: "2026-03-18", users: 203 },
  { id: "MKT-SBX-006", name: "Sandbox BHXH - Lịch sử đóng bảo hiểm xã hội", provider: "BHXH Việt Nam", field: "An sinh xã hội", method: "DB", description: "Dữ liệu lịch sử đóng BHXH theo tháng, hỗ trợ phát triển ứng dụng tra cứu quá trình và tính lương hưu.", rating: 4.4, reviews: 63, quota: "3.000 query", popularity: 75, createdAt: "2026-02-28", users: 421 },
  { id: "MKT-SBX-007", name: "Sandbox Đất đai - Dữ liệu thửa đất mẫu", provider: "Cục Đăng ký đất đai - Bộ TN&MT", field: "Đất đai", method: "File", description: "Bộ dữ liệu thửa đất ẩn danh kèm thuộc tính quy hoạch, mục đích sử dụng phục vụ phát triển ứng dụng GIS.", rating: 4.2, reviews: 38, quota: "30 ngày preview", popularity: 55, createdAt: "2026-04-05", users: 187 },
  { id: "MKT-SBX-008", name: "Sandbox Giáo dục - Hồ sơ học sinh phổ thông", provider: "Cục CNTT - Bộ GD&ĐT", field: "Giáo dục", method: "API", description: "Bản ghi học sinh ẩn danh kèm kết quả học tập, hạnh kiểm hỗ trợ tích hợp học bạ điện tử.", rating: 4.6, reviews: 71, quota: "2.000 request", popularity: 80, createdAt: "2026-03-12", users: 654 },
  { id: "MKT-SBX-009", name: "Sandbox Hộ tịch - Khai sinh, kết hôn", provider: "Cục Hộ tịch - Bộ Tư pháp", field: "Tư pháp", method: "DB", description: "Mẫu bản ghi hộ tịch ẩn danh phục vụ kiểm thử các dịch vụ công liên thông khai sinh, khai tử.", rating: 4.5, reviews: 49, quota: "1.500 query", popularity: 68, createdAt: "2026-01-30", users: 268 },
  { id: "MKT-SBX-010", name: "Sandbox Môi trường - Chất lượng không khí", provider: "Tổng cục Môi trường", field: "Môi trường", method: "File", description: "Bộ dữ liệu chỉ số chất lượng không khí AQI theo giờ/ngày từ các trạm quan trắc, phục vụ phân tích và dự báo.", rating: 4.3, reviews: 45, quota: "30 ngày preview", popularity: 62, createdAt: "2026-04-10", users: 295, granted: { remainingDays: 18, remainingUsage: 12 } },
];

const fields = ["Tất cả", ...Array.from(new Set(items.map((i) => i.field)))];

const BuyerSandbox = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [field, setField] = useState("Tất cả");
  const [method, setMethod] = useState("Tất cả");
  const [sort, setSort] = useState("popular");
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const filtered = useMemo(() => {
    let r = items.filter((i) => {
      const q = query.trim().toLowerCase();
      if (q && !i.name.toLowerCase().includes(q) && !i.provider.toLowerCase().includes(q)) return false;
      if (field !== "Tất cả" && i.field !== field) return false;
      if (method !== "Tất cả" && i.method !== method) return false;
      return true;
    });
    if (sort === "popular") r = r.sort((a, b) => b.popularity - a.popularity);
    if (sort === "rating") r = r.sort((a, b) => b.rating - a.rating);
    if (sort === "newest") r = r.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return r;
  }, [query, field, method, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = filtered.slice((page - 1) * pageSize, page * pageSize);

  const activeChips: { label: string; clear: () => void }[] = [];
  if (field !== "Tất cả") activeChips.push({ label: `Lĩnh vực: ${field}`, clear: () => setField("Tất cả") });
  if (method !== "Tất cả") activeChips.push({ label: `Hình thức: ${method}`, clear: () => setMethod("Tất cả") });
  if (query.trim()) activeChips.push({ label: `Tìm: "${query.trim()}"`, clear: () => setQuery("") });

  const methodPill = (m: Method) => {
    const cls =
      m === "API" ? "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-[hsl(var(--success))]/30"
      : m === "File" ? "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))] border-[hsl(var(--warning))]/30"
      : "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))] border-[hsl(var(--info))]/30";
    return <span className={`inline-flex items-center h-6 px-2 rounded-full border text-[11px] font-semibold ${cls}`}>{m}</span>;
  };

  const coverGradient = (m: Method) => {
    if (m === "API") return "from-[hsl(var(--success))]/30 via-[hsl(var(--success))]/15 to-background";
    if (m === "File") return "from-[hsl(var(--warning))]/30 via-[hsl(var(--warning))]/15 to-background";
    return "from-[hsl(var(--info))]/30 via-[hsl(var(--info))]/15 to-background";
  };

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">Khám phá Sandbox</h1>
            <p className="text-muted-foreground mt-1">
              Trải nghiệm thử các bộ dữ liệu ẩn danh, miễn phí trong môi trường an toàn trước khi đăng ký chính thức
            </p>
          </div>

          {/* Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                placeholder="Tìm theo tên sandbox hoặc nhà cung cấp..."
                className="pl-9"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Select value={field} onValueChange={(v) => { setField(v); setPage(1); }}>
                <SelectTrigger className="w-[160px]"><SelectValue placeholder="Lĩnh vực" /></SelectTrigger>
                <SelectContent>
                  {fields.map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={method} onValueChange={(v) => { setMethod(v); setPage(1); }}>
                <SelectTrigger className="w-[180px]"><SelectValue placeholder="Hình thức khai thác" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Tất cả">Tất cả hình thức</SelectItem>
                  <SelectItem value="API">API</SelectItem>
                  <SelectItem value="File">File</SelectItem>
                  <SelectItem value="DB">DB</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="w-[170px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Phổ biến</SelectItem>
                  <SelectItem value="rating">Đánh giá cao</SelectItem>
                  <SelectItem value="newest">Mới nhất</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Results row */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <p className="text-sm text-muted-foreground">
              Đang hiển thị <span className="font-semibold text-foreground">{current.length}</span> trong{" "}
              <span className="font-semibold text-foreground">{filtered.length}</span> sandbox
            </p>
            {activeChips.map((c) => (
              <span key={c.label} className="inline-flex items-center gap-1 h-6 pl-2 pr-1 rounded-full bg-muted text-xs text-foreground">
                {c.label}
                <button onClick={c.clear} className="w-4 h-4 inline-flex items-center justify-center rounded-full hover:bg-background">
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>

          {/* Card grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {current.map((item) => (
              <Card
                key={item.id}
                onClick={() => navigate(`/buyer/sandbox/${item.id}`)}
                className="cursor-pointer transition-all hover:shadow-md hover:border-[hsl(var(--primary))]/40 flex flex-col overflow-hidden"
              >
                {/* Cover */}
                <div className={`relative h-36 bg-gradient-to-br ${coverGradient(item.method)} flex items-center justify-center border-b border-border`}>
                  <Database className="w-14 h-14 text-foreground/30" />
                  <span className="absolute top-3 left-3 inline-flex items-center h-6 px-2 rounded-md bg-background/90 backdrop-blur text-xs font-medium text-foreground border border-border">
                    {item.field}
                  </span>
                  <span className="absolute top-3 right-3">{methodPill(item.method)}</span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-semibold text-foreground leading-snug line-clamp-2">{item.name}</h3>
                  <div className="flex items-center gap-1.5 mt-1.5 text-xs text-muted-foreground">
                    <Building2 className="w-3.5 h-3.5" />
                    <span className="truncate">{item.provider}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-3 line-clamp-2">{item.description}</p>
                  <div className="mt-4 pt-3 border-t border-border flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-[hsl(var(--warning))] text-[hsl(var(--warning))]" />
                      <span className="font-semibold text-foreground">{item.rating.toFixed(1)}</span>
                      <span>({item.reviews})</span>
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      <span className="font-semibold text-foreground">{item.users.toLocaleString("vi-VN")}</span>
                      <span>người dùng</span>
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Lên sàn {new Date(item.createdAt).toLocaleDateString("vi-VN")}</span>
                    </span>
                    <span>·</span>
                    <span>{item.quota}</span>
                  </div>
                  <div className="mt-4 flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    {item.granted ? (
                      <>
                        <Button
                          size="sm"
                          className="flex-1"
                          onClick={() => navigate(`/buyer/sandbox/${item.id}?open=1`)}
                        >
                          <PlayCircle className="w-4 h-4 mr-1.5" />
                          {item.method === "File"
                            ? `Mở sandbox · còn ${item.granted.remainingDays} ngày / ${item.granted.remainingUsage.toLocaleString("vi-VN")} lượt`
                            : `Mở sandbox · còn ${item.granted.remainingUsage.toLocaleString("vi-VN")} ${item.method === "DB" ? "query" : "request"}`}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1"
                          onClick={() => navigate(`/buyer/sandbox/${item.id}`)}
                        >
                          Chi tiết
                        </Button>
                      </>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        className="ml-auto"
                        onClick={() => navigate(`/buyer/sandbox/${item.id}`)}
                      >
                        Chi tiết <ChevronRight className="w-3.5 h-3.5 ml-1" />
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filtered.length === 0 && (
            <Card className="p-10 text-center text-muted-foreground">Không tìm thấy sandbox phù hợp</Card>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-1 mt-6">
              <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Button
                  key={p}
                  variant={p === page ? "default" : "outline"}
                  size="sm"
                  className="w-9"
                  onClick={() => setPage(p)}
                >
                  {p}
                </Button>
              ))}
              <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage(page + 1)}>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default BuyerSandbox;
