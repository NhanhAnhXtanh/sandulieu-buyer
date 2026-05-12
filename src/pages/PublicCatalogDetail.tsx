import { useParams, useNavigate } from "react-router-dom";
import PublicLayout from "@/components/PublicLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Star, CheckCircle2, FileText, LogIn, Eye } from "lucide-react";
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

        {/* Thông tin */}
        <Card className="p-6 mb-6">
          <h2 className="text-lg font-bold text-foreground mb-4">Thông tin sản phẩm</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div>
              <p className="text-xs text-muted-foreground">Lĩnh vực</p>
              <p className="text-sm font-semibold text-foreground">{svc.linhVuc}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Danh mục</p>
              <p className="text-sm font-semibold text-foreground">{svc.danhMuc}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Tag</p>
              <div className="flex gap-1 mt-0.5 flex-wrap">
                {svc.tags.map((t) => (
                  <Badge key={t} variant="outline" className="text-xs">{t}</Badge>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Định dạng dữ liệu</p>
              <p className="text-sm font-semibold text-foreground">{svc.formats.join(", ")}</p>
            </div>
          </div>
          <Separator className="my-4" />
          <div className="mb-4">
            <p className="text-sm font-semibold text-foreground mb-1">Tổng quan</p>
            <p className="text-sm text-muted-foreground">{svc.description}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground mb-2">Nội dung bộ dữ liệu</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {svc.noiDung.map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                  {item}
                </div>
              ))}
            </div>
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
