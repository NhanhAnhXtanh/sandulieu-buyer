import { useParams, useNavigate } from "react-router-dom";
import PublicLayout from "@/components/PublicLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft, Star, CheckCircle2, FileText, LogIn, Eye,
  Database, Tag as TagIcon, DollarSign, Shield, RefreshCcw, Building2,
} from "lucide-react";
import { getServiceById } from "@/data/services";

const PublicCatalogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const svc = getServiceById(id || "");

  if (!svc) {
    return (
      <PublicLayout>
        <div className="container mx-auto px-4 py-12 text-center">
          <p className="text-muted-foreground">Không tìm thấy dịch vụ.</p>
          <Button className="mt-4" onClick={() => navigate("/public/catalog")}>Quay lại Catalog</Button>
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <div className="container mx-auto px-4 py-6">
        <Button variant="ghost" size="sm" onClick={() => navigate("/public/catalog")} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-1" /> Quay lại Catalog dịch vụ
        </Button>

        {/* Guest banner */}
        <div className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-warning/30 bg-warning/10 px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-foreground">
            <Eye className="h-4 w-4 text-warning" />
            <span>
              Bạn đang xem ở chế độ <strong>khách vãng lai</strong> — chỉ tham khảo, không thể đăng ký.
            </span>
          </div>
          <Button size="sm" className="gap-1.5 shrink-0" onClick={() => navigate("/login")}>
            <LogIn className="w-4 h-4" /> Đăng nhập để đăng ký
          </Button>
        </div>

        {/* Header Card */}
        <Card className="p-6 mb-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              {svc.thumbnail ? (
                <img src={svc.thumbnail} alt={svc.name} className="h-20 w-28 rounded-xl object-cover border border-border shrink-0" />
              ) : (
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  <FileText className="h-7 w-7 text-primary" />
                </div>
              )}
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono text-muted-foreground">{svc.id}</span>
                  <Badge className="bg-success text-white text-xs">{svc.status}</Badge>
                  {svc.sold > 100 && <Badge className="bg-destructive text-white text-xs">Best Seller</Badge>}
                </div>
                <h1 className="text-xl font-bold text-foreground">{svc.name}</h1>
                <p className="text-sm text-muted-foreground">({svc.nameEn})</p>
                <p className="text-sm text-muted-foreground mt-2">{svc.description}</p>
                <div className="flex items-center gap-6 mt-3 flex-wrap">
                  <div>
                    <p className="text-xs text-muted-foreground">Giá</p>
                    <p className="text-lg font-bold text-primary">
                      {svc.price}
                      {svc.priceUnit && <span className="text-sm font-normal text-muted-foreground ml-1">({svc.priceUnit})</span>}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Đã bán</p>
                    <p className="text-sm font-semibold text-foreground">{svc.sold} lượt</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Đánh giá</p>
                    <p className="text-sm font-semibold text-foreground flex items-center gap-1">
                      <Star className="w-4 h-4 text-warning fill-warning" />
                      {svc.rating}/5 ({svc.reviewCount} reviews)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Trạng thái */}
        <Card className="p-6 mb-6">
          <h2 className="text-lg font-bold text-foreground mb-4">Trạng thái sản phẩm</h2>
          <div className="space-y-3">
            {[
              { label: "Trạng thái", value: svc.status, highlight: true },
              { label: "Ngày đăng", value: svc.ngayDang },
              { label: "Cập nhật lần cuối", value: svc.capNhatLanCuoi },
              { label: "Tần suất cập nhật", value: svc.tanSuatCapNhat },
              { label: "Số bản ghi", value: svc.soBanGhi },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between py-1 border-b border-border last:border-0">
                <span className="text-sm text-muted-foreground">{row.label}</span>
                <span className={`text-sm font-medium ${row.highlight ? "text-success" : "text-foreground"}`}>
                  {row.highlight && "● "}{row.value}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Thông tin sản phẩm */}
        <Card className="p-6 mb-6">
          <h2 className="text-lg font-bold text-foreground mb-4">Thông tin sản phẩm</h2>

          {/* 1. Thông tin chung */}
          <section>
            <p className="font-semibold text-base mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-info" /> 1. Thông tin chung
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Loại sản phẩm</p>
                <p className="text-sm font-medium">{svc.productType || "Gói dữ liệu"}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Lĩnh vực</p>
                <p className="text-sm font-medium">{svc.linhVuc}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Tag</p>
                <div className="flex flex-wrap gap-1">
                  {svc.tags.map((t) => (
                    <Badge key={t} variant="outline" className="text-xs gap-1">
                      <TagIcon className="w-3 h-3" />{t}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Nguồn gốc dữ liệu</p>
                <p className="text-sm font-medium">Tổng hợp từ NHNN, GDT, CIC</p>
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-semibold mb-1">Tổng quan</p>
                <p className="text-sm text-foreground">{svc.description}</p>
              </div>
              <div>
                <p className="text-sm font-semibold mb-2">Nội dung bộ dữ liệu</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {svc.noiDung.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <Separator className="my-5" />

          {/* 2. Cấu trúc dữ liệu */}
          <section>
            <p className="font-semibold text-base mb-3 flex items-center gap-2">
              <Database className="w-4 h-4 text-info" /> 2. Cấu trúc dữ liệu
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div><p className="text-xs text-muted-foreground mb-1">Định dạng dữ liệu</p><p className="text-sm font-medium">{svc.formats.join(", ")}</p></div>
              <div><p className="text-xs text-muted-foreground mb-1">Hình thức khai thác</p><p className="text-sm font-medium">{svc.formats.includes("API") ? "API Gateway" : svc.formats.includes("DB") ? "Khai thác qua Sandbox" : "Tải file trực tiếp"}</p></div>
              <div><p className="text-xs text-muted-foreground mb-1">Kiểu API</p><p className="text-sm font-medium">REST</p></div>
              <div><p className="text-xs text-muted-foreground mb-1">Cơ chế xác thực</p><p className="text-sm font-medium">OAuth2</p></div>
              <div><p className="text-xs text-muted-foreground mb-1">Base URL</p><p className="text-sm font-medium break-all">https://api.sandulieu.gov.vn/credit/v2</p></div>
              <div><p className="text-xs text-muted-foreground mb-1">Rate limit</p><p className="text-sm font-medium">1.000 req/phút</p></div>
              <div><p className="text-xs text-muted-foreground mb-1">Định dạng response</p><p className="text-sm font-medium">JSON</p></div>
              <div><p className="text-xs text-muted-foreground mb-1">Tài liệu API</p><p className="text-sm font-medium text-info underline cursor-pointer">api-docs.pdf</p></div>
            </div>
          </section>

          <Separator className="my-5" />

          {/* 3. Giá bán */}
          <section>
            <p className="font-semibold text-base mb-3 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-info" /> 3. Giá bán
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div><p className="text-xs text-muted-foreground mb-1">Chính sách khai thác</p><p className="text-sm font-medium">Phiên bản hiện tại và các phiên bản cập nhật</p></div>
              <div><p className="text-xs text-muted-foreground mb-1">Hình thức giá</p><p className="text-sm font-medium">{svc.priceType === "per_call" ? "Theo mức sử dụng" : "Giá cố định"}</p></div>
              <div><p className="text-xs text-muted-foreground mb-1">Giá bán</p><p className="text-sm font-medium">{svc.price}{svc.priceUnit && <span className="text-muted-foreground"> / {svc.priceUnit}</span>}</p></div>
              <div><p className="text-xs text-muted-foreground mb-1">VAT</p><p className="text-sm font-medium">Đã bao gồm</p></div>
              <div><p className="text-xs text-muted-foreground mb-1">Chu kỳ thanh toán</p><p className="text-sm font-medium">Trả trước (nạp quota)</p></div>
            </div>
          </section>

          <Separator className="my-5" />

          {/* 4. Chính sách */}
          <section>
            <p className="font-semibold text-base mb-3 flex items-center gap-2">
              <Shield className="w-4 h-4 text-info" /> 4. Chính sách
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div><p className="text-xs text-muted-foreground mb-1">Mục đích sử dụng</p><p className="text-sm font-medium">Thương mại</p></div>
              <div><p className="text-xs text-muted-foreground mb-1">Chính sách AI</p><p className="text-sm font-medium">Cho phép huấn luyện AI</p></div>
              <div><p className="text-xs text-muted-foreground mb-1">Chia sẻ dữ liệu</p><p className="text-sm font-medium">Không cho phép chia sẻ lại</p></div>
              <div><p className="text-xs text-muted-foreground mb-1">Hoàn tiền</p><p className="text-sm font-medium">Có hỗ trợ</p></div>
              <div><p className="text-xs text-muted-foreground mb-1">Thời hạn hoàn tiền</p><p className="text-sm font-medium">7 ngày</p></div>
              <div><p className="text-xs text-muted-foreground mb-1">Mức hoàn tiền tối đa</p><p className="text-sm font-medium">100%</p></div>
              <div className="col-span-full"><p className="text-xs text-muted-foreground mb-1">Điều kiện hoàn tiền</p><p className="text-sm font-medium">Áp dụng khi dữ liệu sai schema &gt; 5% hoặc API downtime &gt; 1% trong tháng.</p></div>
            </div>
          </section>
        </Card>

        {/* Lịch sử cập nhật phiên bản */}
        <Card className="p-6 mb-6">
          <h2 className="text-lg font-bold text-foreground mb-1 flex items-center gap-2">
            <RefreshCcw className="w-4 h-4" /> Lịch sử cập nhật phiên bản
          </h2>
          <p className="text-sm text-muted-foreground mb-4">3 phiên bản</p>
          <div className="space-y-3">
            {[
              { date: "02/04/2026", version: "v2.3.0", versionName: "Bổ sung doanh nghiệp công nghệ Q1/2026", note: "Bổ sung 12.000 doanh nghiệp mới ngành công nghệ. Cập nhật điểm tín dụng quý 1/2026." },
              { date: "15/01/2026", version: "v2.2.0", versionName: "Tối ưu schema response", note: "Tối ưu schema response, giảm 30% kích thước payload. Bổ sung trường ngành nghề chi tiết VSIC cấp 4." },
              { date: "10/10/2025", version: "v2.1.0", versionName: "Cập nhật chuẩn S&P", note: "Cập nhật xếp hạng theo chuẩn S&P mới. Thêm chỉ số nợ xấu nhóm 5." },
            ].map((c) => (
              <div key={c.version} className="flex gap-4 p-3 border rounded-lg">
                <div className="shrink-0 text-center min-w-[100px]">
                  <Badge variant="outline" className="font-mono">{c.version}</Badge>
                  <p className="text-xs text-muted-foreground mt-1">{c.date}</p>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold mb-0.5">{c.versionName}</p>
                  <p className="text-sm text-foreground">{c.note}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Top khách hàng */}
        <Card className="p-6 mb-6">
          <h2 className="text-lg font-bold text-foreground mb-1 flex items-center gap-2">
            <Building2 className="w-4 h-4" /> Top khách hàng mua sản phẩm này
          </h2>
          <p className="text-sm text-muted-foreground mb-4">Xếp theo doanh thu 12 tháng</p>
          <div className="space-y-2">
            {[
              { rank: 1, name: "Ngân hàng TMCP Việt Nam", orders: 24, last: "2 giờ trước", revenue: "1.152.000.000 ₫" },
              { rank: 2, name: "CTCP Chứng khoán SSI", orders: 18, last: "5 giờ trước", revenue: "864.000.000 ₫" },
              { rank: 3, name: "VietinBank", orders: 14, last: "1 ngày trước", revenue: "672.000.000 ₫" },
            ].map((c) => (
              <div key={c.rank} className="flex items-center gap-4 p-3 border rounded-lg">
                <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-foreground">{c.rank}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{c.orders} đơn · Mua gần nhất {c.last}</p>
                </div>
                <p className="text-sm font-bold text-success shrink-0">{c.revenue}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Chất lượng */}
        <Card className="p-6 mb-6">
          <h2 className="text-lg font-bold text-foreground mb-1">Chất lượng dữ liệu (Hội đồng thẩm định)</h2>
          <p className="text-sm text-muted-foreground mb-4">Điểm tổng: {svc.qualityScore}/100</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
            {svc.qualityDetails.map((q) => (
              <div key={q.label} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{q.label}</span>
                  <span className="text-sm font-bold text-foreground">{q.score}/100</span>
                </div>
                <Progress value={q.score} className="h-2" />
              </div>
            ))}
          </div>
        </Card>

        {/* Reviews */}
        <Card className="p-6 mb-6">
          <h2 className="text-lg font-bold text-foreground mb-1">Đánh giá sản phẩm</h2>
          <p className="text-sm text-muted-foreground mb-4">
            {svc.reviews.length} đánh giá · Trung bình {svc.rating}/5
          </p>
          <div className="space-y-4">
            {svc.reviews.map((review, i) => (
              <div key={i} className="flex items-start gap-3 py-3 border-b border-border last:border-0">
                <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-foreground">{review.name.charAt(0)}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-foreground">{review.name}</p>
                      <p className="text-xs text-muted-foreground">{review.org}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{review.date}</span>
                  </div>
                  <div className="flex gap-0.5 my-1">
                    {Array.from({ length: 5 }, (_, j) => (
                      <Star key={j} className={`w-3.5 h-3.5 ${j < review.rating ? "text-warning fill-warning" : "text-muted"}`} />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">{review.comment}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* CTA */}
        <Card className="p-6 bg-muted/40 border-dashed text-center">
          <h3 className="text-lg font-bold text-foreground mb-1">Quan tâm dịch vụ này?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Đăng nhập tài khoản bên mua để đăng ký sử dụng, thêm vào giỏ hàng hoặc tạo yêu cầu báo giá.
          </p>
          <div className="flex justify-center gap-3">
            <Button onClick={() => navigate("/login")} className="gap-2">
              <LogIn className="w-4 h-4" /> Đăng nhập
            </Button>
            <Button variant="outline" onClick={() => navigate("/register")}>
              Tạo tài khoản
            </Button>
          </div>
        </Card>
      </div>
    </PublicLayout>
  );
};

export default PublicCatalogDetail;
