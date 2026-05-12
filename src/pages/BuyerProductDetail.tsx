import { useState } from "react";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft, DollarSign, Star, CheckCircle, Database,
  History, MessageSquare, FileText, Shield, RefreshCcw, Tag, CreditCard, ShoppingCart, Paperclip, X, Send
} from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Link, useParams, useSearchParams, useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { services } from "@/data/services";
import { toast } from "sonner";

type ProductStatus = "Nháp" | "Chờ thẩm định" | "Đang bán" | "Từ chối" | "Ngừng bán";

const initialReviews = [
  { id: 1, author: "Nguyễn Văn Hùng", org: "VietinBank", date: "05/04/2026", stars: 5, content: "Dữ liệu rất chi tiết và chính xác. Hỗ trợ tốt cho việc đánh giá tín dụng doanh nghiệp SME.", replies: [{ id: 1, author: "Bên bán", date: "06/04/2026", content: "Cảm ơn anh đã tin tưởng sử dụng sản phẩm. Chúng tôi sẽ tiếp tục cải tiến chất lượng." }] },
  { id: 2, author: "Trần Thị Lan", org: "SSI", date: "01/04/2026", stars: 5, content: "Cập nhật kịp thời, schema rõ ràng. Đã tích hợp vào hệ thống scoring nội bộ thành công.", replies: [] as { id: number; author: string; date: string; content: string }[] },
  { id: 3, author: "Lê Minh Đức", org: "Techcombank", date: "28/03/2026", stars: 4, content: "Nhìn chung tốt, tuy nhiên một số doanh nghiệp mới thành lập chưa có đủ dữ liệu lịch sử.", replies: [] as { id: number; author: string; date: string; content: string }[] },
];

const initialChangelog = [
  { date: "02/04/2026", version: "v2.3.0", versionName: "Bổ sung doanh nghiệp công nghệ Q1/2026", note: "Bổ sung 12.000 doanh nghiệp mới ngành công nghệ. Cập nhật điểm tín dụng quý 1/2026." },
  { date: "15/01/2026", version: "v2.2.0", versionName: "Tối ưu schema response", note: "Tối ưu schema response, giảm 30% kích thước payload. Bổ sung trường ngành nghề chi tiết VSIC cấp 4." },
  { date: "10/10/2025", version: "v2.1.0", versionName: "Cập nhật chuẩn S&P", note: "Cập nhật xếp hạng theo chuẩn S&P mới. Thêm chỉ số nợ xấu nhóm 5." },
];

const BuyerProductDetail = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const initialStatus = (searchParams.get("status") as ProductStatus) || "Đang bán";
  const productFormat = (searchParams.get("format") as "file" | "db" | "api") || "api";
  const navigate = useNavigate();
  const { addItem, isInCart } = useCart();

  const [status] = useState<ProductStatus>(initialStatus);
  const [reviews, setReviews] = useState(initialReviews);
  const [changelog] = useState(initialChangelog);
  const [reviewContent, setReviewContent] = useState("");
  const [reviewStars, setReviewStars] = useState(0);
  const [hoverStars, setHoverStars] = useState(0);
  const [reviewFiles, setReviewFiles] = useState<File[]>([]);

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    setReviewFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    e.target.value = "";
  };
  const removeFile = (idx: number) => setReviewFiles(prev => prev.filter((_, i) => i !== idx));

  const submitReview = () => {
    if (reviewStars === 0) { toast.error("Vui lòng chọn số sao đánh giá"); return; }
    if (!reviewContent.trim()) { toast.error("Vui lòng nhập nội dung đánh giá"); return; }
    const newReview = {
      id: Date.now(),
      author: "Bạn",
      org: "Khách hàng",
      date: new Date().toLocaleDateString("vi-VN"),
      stars: reviewStars,
      content: reviewContent.trim(),
      replies: [] as { id: number; author: string; date: string; content: string }[],
    };
    setReviews(prev => [newReview, ...prev]);
    setReviewContent("");
    setReviewStars(0);
    setReviewFiles([]);
    toast.success("Đã gửi đánh giá", { description: `${reviewStars} sao · ${reviewFiles.length} file đính kèm` });
  };

  const productCode = id || "SP-TC-001";
  const productName = "Báo cáo tín dụng doanh nghiệp toàn diện";
  const handleBuyNow = () => {
    const svc = services.find(s => s.id === productCode);
    if (!svc) { toast.error("Sản phẩm chưa sẵn sàng đặt mua"); return; }
    if (!isInCart(svc.id)) addItem(svc);
    navigate(`/buyer/cart?mode=buy&sid=${encodeURIComponent(svc.id)}`);
  };
  const handleAddToCart = () => {
    const svc = services.find(s => s.id === productCode);
    if (!svc) { toast.error("Sản phẩm chưa sẵn sàng đặt mua"); return; }
    if (!isInCart(svc.id)) {
      addItem(svc);
      toast.success("Đã thêm vào giỏ hàng", { description: productName });
    }
    navigate("/buyer/cart");
  };

  const statusBadgeClass: Record<ProductStatus, string> = {
    "Nháp": "bg-info text-info-foreground",
    "Chờ thẩm định": "bg-warning text-warning-foreground",
    "Đang bán": "bg-success text-success-foreground",
    "Từ chối": "bg-destructive text-destructive-foreground",
    "Ngừng bán": "bg-muted text-muted-foreground",
  };

  return (
    <div className="flex min-h-screen bg-muted/30">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          <Link to="/buyer/products" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" /> Quay lại Sản phẩm
          </Link>

          <div className="bg-gradient-to-br from-navy to-navy-dark rounded-xl p-8 text-primary-foreground relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10 flex items-start gap-5">
              <div className="w-16 h-16 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                <Database className="w-8 h-8 text-gold" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <span className="text-sm opacity-80">{productCode}</span>
                  <Badge className={statusBadgeClass[status]}>{status}</Badge>
                </div>
                <h1 className="text-3xl font-bold mb-1">{productName}</h1>
                <p className="text-base opacity-80 max-w-2xl">
                  Phân tích tín dụng 360° cho doanh nghiệp · 842.000 DN trong CSDL · Cập nhật hàng tuần.
                </p>
                <div className="flex items-center gap-6 mt-4 flex-wrap">
                  <div>
                    <p className="text-sm opacity-60">Giá</p>
                    <p className="text-xl font-bold text-gold">48.000.000 ₫/bộ/quý</p>
                  </div>
                  <div>
                    <p className="text-sm opacity-60">Đã bán</p>
                    <p className="font-bold">142 lượt</p>
                  </div>
                  <div>
                    <p className="text-sm opacity-60">Đánh giá</p>
                    <p className="font-bold flex items-center gap-1">
                      <Star className="w-4 h-4 text-warning fill-warning" /> 4,9/5 ({reviews.length} reviews)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Card>
            <CardHeader><CardTitle className="text-lg">Thông tin sản phẩm</CardTitle></CardHeader>
            <CardContent className="space-y-6">
              <section>
                <p className="font-semibold text-base mb-3 flex items-center gap-2"><FileText className="w-4 h-4 text-info" /> 1. Thông tin chung</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div><p className="text-xs text-muted-foreground mb-1">Loại sản phẩm</p><p className="text-sm font-medium">Gói dữ liệu</p></div>
                  <div><p className="text-xs text-muted-foreground mb-1">Lĩnh vực</p><p className="text-sm font-medium">Tài chính - Ngân hàng</p></div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Tag</p>
                    <div className="flex flex-wrap gap-1">
                      {["Tín dụng", "Doanh nghiệp", "Xếp hạng"].map(t => (
                        <Badge key={t} variant="outline" className="text-xs gap-1"><Tag className="w-3 h-3" />{t}</Badge>
                      ))}
                    </div>
                  </div>
                  <div><p className="text-xs text-muted-foreground mb-1">Nguồn gốc dữ liệu</p><p className="text-sm font-medium">Tổng hợp từ NHNN, GDT, CIC</p></div>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-semibold mb-1">Tổng quan</p>
                    <p className="text-sm text-foreground">Báo cáo tín dụng doanh nghiệp toàn diện cung cấp phân tích 360° về sức khỏe tín dụng của hơn 842.000 doanh nghiệp đang hoạt động tại Việt Nam.</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-2">Nội dung bộ dữ liệu</p>
                    <div className="grid grid-cols-2 gap-2">
                      {["842.000 doanh nghiệp đang hoạt động", "Điểm tín dụng 0-1000 (cập nhật hàng tuần)", "Xếp hạng AAA → CCC theo chuẩn S&P", "Lịch sử thanh toán 5 năm gần nhất", "Nợ xấu nhóm 1-5", "Doanh thu & lợi nhuận 3 năm"].map((it, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm"><CheckCircle className="w-4 h-4 text-success shrink-0" /><span>{it}</span></div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              <section className="pt-4 border-t">
                <p className="font-semibold text-base mb-3 flex items-center gap-2"><Database className="w-4 h-4 text-info" /> 2. Cấu trúc dữ liệu</p>
                {productFormat === "api" ? (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div><p className="text-xs text-muted-foreground mb-1">Định dạng dữ liệu</p><p className="text-sm font-medium">API</p></div>
                    <div><p className="text-xs text-muted-foreground mb-1">Hình thức khai thác</p><p className="text-sm font-medium">REST API</p></div>
                    <div><p className="text-xs text-muted-foreground mb-1">Tần suất cập nhật</p><p className="text-sm font-medium">Realtime</p></div>
                    <div><p className="text-xs text-muted-foreground mb-1">Base URL</p><p className="text-sm font-medium">https://api.sandulieu.gov.vn/credit/v2</p></div>
                    <div><p className="text-xs text-muted-foreground mb-1">File dữ liệu</p><p className="text-sm font-medium text-info underline cursor-pointer">data-v2.3.csv</p></div>
                    <div><p className="text-xs text-muted-foreground mb-1">Data dictionary</p><p className="text-sm font-medium text-info underline cursor-pointer">data-dictionary.pdf</p></div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div><p className="text-xs text-muted-foreground mb-1">Định dạng dữ liệu</p><p className="text-sm font-medium">DB</p></div>
                    <div><p className="text-xs text-muted-foreground mb-1">Hình thức khai thác</p><p className="text-sm font-medium">Khai thác qua Sandbox</p></div>
                    <div><p className="text-xs text-muted-foreground mb-1">Tần suất cập nhật</p><p className="text-sm font-medium">Hàng tháng</p></div>
                    <div><p className="text-xs text-muted-foreground mb-1">DB nguồn</p><p className="text-sm font-medium">PostgreSQL · prod-db.cic.gov.vn / credit_db / public</p></div>
                    <div><p className="text-xs text-muted-foreground mb-1">File dữ liệu</p><p className="text-sm font-medium text-info underline cursor-pointer">dump-v2.3.sql</p></div>
                    <div><p className="text-xs text-muted-foreground mb-1">Data dictionary</p><p className="text-sm font-medium text-info underline cursor-pointer">schema-doc.pdf</p></div>
                  </div>
                )}
              </section>

              <section className="pt-4 border-t">
                <p className="font-semibold text-base mb-3 flex items-center gap-2"><DollarSign className="w-4 h-4 text-info" /> 3. Giá bán</p>
                {productFormat === "api" ? (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div><p className="text-xs text-muted-foreground mb-1">Chính sách khai thác</p><p className="text-sm font-medium">Phiên bản hiện tại và các phiên bản cập nhật</p></div>
                    <div><p className="text-xs text-muted-foreground mb-1">Hình thức giá</p><p className="text-sm font-medium">Theo mức sử dụng</p></div>
                    <div><p className="text-xs text-muted-foreground mb-1">Giá bán</p><p className="text-sm font-medium">2.000 ₫ / lượt gọi</p></div>
                    <div><p className="text-xs text-muted-foreground mb-1">VAT</p><p className="text-sm font-medium">Đã bao gồm</p></div>
                    <div><p className="text-xs text-muted-foreground mb-1">Chu kỳ thanh toán</p><p className="text-sm font-medium">Trả trước (nạp quota)</p></div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div><p className="text-xs text-muted-foreground mb-1">Chính sách khai thác</p><p className="text-sm font-medium">Phiên bản hiện tại và các phiên bản cập nhật</p></div>
                    <div><p className="text-xs text-muted-foreground mb-1">Hình thức giá</p><p className="text-sm font-medium">Giá cố định</p></div>
                    <div><p className="text-xs text-muted-foreground mb-1">Giá bán</p><p className="text-sm font-medium">48.000.000 ₫</p></div>
                    <div><p className="text-xs text-muted-foreground mb-1">Đơn vị tính</p><p className="text-sm font-medium">VND/bộ/quý</p></div>
                    <div><p className="text-xs text-muted-foreground mb-1">VAT</p><p className="text-sm font-medium">Đã bao gồm</p></div>
                  </div>
                )}
              </section>

              <section className="pt-4 border-t">
                <p className="font-semibold text-base mb-3 flex items-center gap-2"><Shield className="w-4 h-4 text-info" /> 4. Chính sách</p>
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
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2"><RefreshCcw className="w-4 h-4" /> Lịch sử cập nhật phiên bản</CardTitle>
              <p className="text-sm text-muted-foreground">{changelog.length} phiên bản</p>
            </CardHeader>
            <CardContent className="space-y-3">
              {changelog.map((c, i) => (
                <div key={i} className="flex gap-4 p-3 border rounded-lg">
                  <div className="shrink-0 text-center min-w-[100px]">
                    <Badge variant="outline" className="font-mono">{c.version}</Badge>
                    <p className="text-xs text-muted-foreground mt-1">{c.date}</p>
                  </div>
                  <div className="min-w-0">
                    {c.versionName && <p className="text-sm font-semibold mb-0.5">{c.versionName}</p>}
                    <p className="text-sm text-foreground">{c.note}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Đánh giá sản phẩm</CardTitle>
              <p className="text-sm text-muted-foreground">{reviews.length} đánh giá · Trung bình 4,9/5</p>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="p-4 border rounded-lg bg-muted/20 space-y-3">
                <p className="text-sm font-semibold">Viết đánh giá của bạn</p>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Đánh giá sao</p>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => {
                      const v = i + 1;
                      const active = v <= (hoverStars || reviewStars);
                      return (
                        <button
                          key={i}
                          type="button"
                          onMouseEnter={() => setHoverStars(v)}
                          onMouseLeave={() => setHoverStars(0)}
                          onClick={() => setReviewStars(v)}
                          className="p-0.5"
                          aria-label={`${v} sao`}
                        >
                          <Star className={`w-6 h-6 transition-colors ${active ? "text-warning fill-warning" : "text-muted-foreground"}`} />
                        </button>
                      );
                    })}
                    {reviewStars > 0 && <span className="ml-2 text-sm font-medium">{reviewStars}/5</span>}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Nội dung</p>
                  <Textarea
                    value={reviewContent}
                    onChange={(e) => setReviewContent(e.target.value)}
                    placeholder="Chia sẻ trải nghiệm của bạn về sản phẩm này..."
                    maxLength={1000}
                    className="min-h-[96px]"
                  />
                  <p className="text-xs text-muted-foreground mt-1 text-right">{reviewContent.length}/1000</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">File đính kèm (tuỳ chọn)</p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <label className="inline-flex items-center gap-2 px-3 py-1.5 text-sm border rounded-md cursor-pointer hover:bg-muted">
                      <Paperclip className="w-4 h-4" /> Chọn file
                      <input type="file" multiple className="hidden" onChange={handleFilePick} />
                    </label>
                    {reviewFiles.map((f, i) => (
                      <Badge key={i} variant="outline" className="gap-1 pr-1">
                        <Paperclip className="w-3 h-3" />
                        <span className="max-w-[160px] truncate">{f.name}</span>
                        <button type="button" onClick={() => removeFile(i)} className="ml-1 hover:bg-muted rounded p-0.5">
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button onClick={submitReview} className="gap-2">
                    <Send className="w-4 h-4" /> Gửi đánh giá
                  </Button>
                </div>
              </div>

              {reviews.map((r, i) => (
                <div key={r.id} className="pt-4 border-t">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground">{r.author.charAt(0)}</div>
                      <div>
                        <p className="text-sm font-semibold">{r.author}</p>
                        <p className="text-xs text-muted-foreground">{r.org}</p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">{r.date}</p>
                  </div>
                  <div className="flex items-center gap-0.5 mb-1 ml-10">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <Star key={si} className={`w-3.5 h-3.5 ${si < r.stars ? "text-warning fill-warning" : "text-muted"}`} />
                    ))}
                  </div>
                  <p className="text-sm text-foreground ml-10">{r.content}</p>

                  {r.replies.length > 0 && (
                    <div className="ml-10 mt-2 space-y-2">
                      {r.replies.map(rep => (
                        <div key={rep.id} className="p-3 bg-muted/40 border-l-2 border-info rounded">
                          <p className="text-xs font-semibold text-info flex items-center gap-1 mb-1">
                            <MessageSquare className="w-3 h-3" /> Phản hồi của {rep.author} · {rep.date}
                          </p>
                          <p className="text-sm">{rep.content}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default BuyerProductDetail;
