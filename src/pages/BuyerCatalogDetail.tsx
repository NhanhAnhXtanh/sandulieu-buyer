import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  Database,
  Star,
  CheckCircle2,
  FileText,
} from "lucide-react";

interface ServiceDetail {
  id: string;
  name: string;
  nameEn: string;
  provider: string;
  description: string;
  category: string;
  linhVuc: string;
  danhMuc: string;
  tags: string[];
  formats: string[];
  price: string;
  priceUnit: string;
  priceType: "fixed" | "per_call";
  sold: number;
  rating: number;
  reviewCount: number;
  status: string;
  ngayDang: string;
  capNhatLanCuoi: string;
  tanSuatCapNhat: string;
  soBanGhi: string;
  noiDung: string[];
  qualityScore: number;
  qualityDetails: { label: string; score: number }[];
  reviews: {
    name: string;
    org: string;
    rating: number;
    date: string;
    comment: string;
  }[];
}

const serviceDetails: Record<string, ServiceDetail> = {
  "DV-DC-001": {
    id: "DV-DC-001",
    name: "Xác thực định danh công dân qua VNeID",
    nameEn: "Citizen Identity Verification via VNeID",
    provider: "Cục Cảnh sát QLHC về TTXH",
    description: "Dịch vụ xác thực định danh công dân thông qua hệ thống VNeID, hỗ trợ eKYC, xác minh CCCD và đối chiếu khuôn mặt theo chuẩn quốc gia. Phù hợp cho ngân hàng, fintech, bảo hiểm và các doanh nghiệp cần xác thực danh tính khách hàng.",
    category: "Dân cư",
    linhVuc: "Dân cư - An ninh",
    danhMuc: "Xác thực định danh",
    tags: ["Xác thực", "VNeID", "eKYC"],
    formats: ["API"],
    price: "200 đ",
    priceUnit: "VND/lượt gọi API",
    priceType: "per_call",
    sold: 142,
    rating: 4.9,
    reviewCount: 48,
    status: "Đang bán",
    ngayDang: "12/01/2025",
    capNhatLanCuoi: "02/04/2026",
    tanSuatCapNhat: "Hàng tuần",
    soBanGhi: "N/A",
    noiDung: [
      "842.000 doanh nghiệp đang hoạt động",
      "Xếp hạng AAA → CCC theo chuẩn S&P",
      "Nợ xấu nhóm 1-5 (nếu có)",
      "Điểm tín dụng 0-1000 (cập nhật hàng tuần)",
      "Lịch sử thanh toán 5 năm gần nhất",
      "Doanh thu & lợi nhuận 3 năm",
    ],
    qualityScore: 94.2,
    qualityDetails: [
      { label: "Tính chính xác", score: 96 },
      { label: "Tính nhất quán", score: 95 },
      { label: "Hợp lệ (validity)", score: 98 },
      { label: "Độ đầy đủ", score: 92 },
      { label: "Tính kịp thời", score: 88 },
      { label: "Tính độc nhất", score: 96 },
    ],
    reviews: [
      { name: "Nguyễn Văn Hùng", org: "VietinBank", rating: 5, date: "05/04/2026", comment: "Dữ liệu rất chi tiết và chính xác. Hỗ trợ tốt cho việc đánh giá tín dụng doanh nghiệp SME." },
      { name: "Trần Thị Lan", org: "SSI", rating: 5, date: "01/04/2026", comment: "Cập nhật kịp thời, schema rõ ràng. Đã tích hợp vào hệ thống scoring nội bộ thành công." },
      { name: "Lê Minh Đức", org: "Techcombank", rating: 4, date: "28/03/2026", comment: "Nhìn chung tốt, tuy nhiên một số doanh nghiệp mới thành lập chưa có đủ dữ liệu lịch sử." },
      { name: "Phạm Quốc Bảo", org: "MB Bank", rating: 5, date: "20/03/2026", comment: "Chất lượng dữ liệu vượt trội so với các sản phẩm tương tự trên thị trường." },
      { name: "Hoàng Thị Mai", org: "BIDV", rating: 4, date: "15/03/2026", comment: "Tốt cho phân tích rủi ro. Mong muốn bổ sung thêm dữ liệu ngành nghề chi tiết hơn." },
    ],
  },
};

const defaultDetail: ServiceDetail = serviceDetails["DV-DC-001"];

const BuyerCatalogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const svc = serviceDetails[id || ""] || { ...defaultDetail, id: id || "DV-DC-001" };
  const [registerOpen, setRegisterOpen] = useState(false);
  const [quantity, setQuantity] = useState("1");
  const [autoRenew, setAutoRenew] = useState(false);
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const unitOptions = ["VND/bộ/tháng", "VND/bộ/quý", "VND/bộ/năm", "VND/bộ (1 lần)"];
  const [selectedUnit, setSelectedUnit] = useState(svc.priceUnit);

  const getUsageDuration = () => {
    if (svc.priceType === "fixed") {
      const qty = parseInt(quantity) || 1;
      const unitMap: Record<string, string> = {
        "VND/bộ/tháng": `${qty} tháng`,
        "VND/bộ/quý": `${qty} quý`,
        "VND/bộ/năm": `${qty} năm`,
        "VND/bộ (1 lần)": "Vĩnh viễn",
      };
      return unitMap[selectedUnit] || `${qty} kỳ`;
    }
    if (dateFrom && dateTo) return `${dateFrom} → ${dateTo}`;
    return "Không giới hạn";
  };

  const handleRegister = () => {
    setRegisterOpen(false);
    toast.success("Đăng ký thành công! Dịch vụ đang chờ duyệt.", {
      description: "Bạn có thể theo dõi tại Dịch vụ đã đăng ký",
    });
    navigate("/buyer/subscriptions");
  };

  return (
    <div className="flex min-h-screen bg-muted/30">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Breadcrumb */}
          <Button variant="ghost" size="sm" onClick={() => navigate("/buyer/catalog")} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Quay lại Catalog dịch vụ
          </Button>

          {/* Header Card */}
          <Card className="p-6 mb-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  <FileText className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono text-muted-foreground">{svc.id}</span>
                    <Badge className="bg-success text-white text-xs">{svc.status}</Badge>
                    <Badge className="bg-destructive text-white text-xs">Best Seller</Badge>
                  </div>
                  <h1 className="text-xl font-bold text-foreground">{svc.name}</h1>
                  <p className="text-sm text-muted-foreground">({svc.nameEn})</p>
                  <p className="text-sm text-muted-foreground mt-2">{svc.description}</p>
                  <div className="flex items-center gap-6 mt-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Giá</p>
                      <p className="text-lg font-bold text-primary">{svc.price}</p>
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
              <div className="flex flex-col gap-2">
                <Button onClick={() => setRegisterOpen(true)}>
                  Đăng ký sử dụng
                </Button>
              </div>
            </div>
          </Card>

          {/* Trạng thái sản phẩm */}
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
            <div className="grid grid-cols-4 gap-4 mb-4">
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
                <div className="flex gap-1 mt-0.5">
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
              <div className="grid grid-cols-2 gap-2">
                {svc.noiDung.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Chất lượng dữ liệu */}
          <Card className="p-6 mb-6">
            <h2 className="text-lg font-bold text-foreground mb-1">Chất lượng dữ liệu (Hội đồng thẩm định)</h2>
            <p className="text-sm text-muted-foreground mb-4">Điểm tổng: {svc.qualityScore}/100</p>
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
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

          {/* Đánh giá sản phẩm */}
          <Card className="p-6">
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
                        <Star
                          key={j}
                          className={`w-3.5 h-3.5 ${j < review.rating ? "text-warning fill-warning" : "text-muted"}`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">{review.comment}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Registration Dialog */}
          <Dialog open={registerOpen} onOpenChange={setRegisterOpen}>
            <DialogContent className="sm:max-w-[520px]">
              <DialogHeader>
                <DialogTitle>Đăng ký sử dụng dịch vụ</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-2">
                {/* Service info */}
                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <Database className="w-5 h-5 text-primary" />
                    <span className="font-semibold text-foreground text-sm">{svc.name}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-muted-foreground">Mã dịch vụ:</span>{" "}
                      <span className="font-medium text-foreground">{svc.id}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Nhà cung cấp:</span>{" "}
                      <span className="font-medium text-foreground">{svc.provider}</span>
                    </div>
                  </div>
                  <div className="text-sm">
                    <span className="text-muted-foreground">Giá:</span>{" "}
                    <span className="font-bold text-primary">{svc.price}</span>{" "}
                    <span className="text-muted-foreground">({svc.priceUnit})</span>
                  </div>
                </div>

                {svc.priceType === "fixed" ? (
                  <>
                    {/* Đơn vị tính */}
                    <div>
                      <Label>Đơn vị tính *</Label>
                      <Select value={selectedUnit} onValueChange={setSelectedUnit}>
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {unitOptions.map((u) => (
                            <SelectItem key={u} value={u}>{u}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    {/* Số lượng */}
                    <div>
                      <Label>Số lượng *</Label>
                      <Input
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    {/* Thời gian sử dụng (auto) */}
                    <div>
                      <Label>Thời gian sử dụng</Label>
                      <p className="text-sm text-foreground mt-1 font-medium">
                        {getUsageDuration()} kể từ ngày hoàn thành bàn giao đơn hàng
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Per-call: thời gian sử dụng (optional) */}
                    <div>
                      <Label>Thời gian sử dụng (không bắt buộc)</Label>
                      <p className="text-xs text-muted-foreground mt-0.5 mb-2">
                        Nếu nhập, hết ngày này sẽ tự động dừng cung cấp dịch vụ
                      </p>
                      <div className="flex items-center gap-2">
                        <Input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="flex-1" />
                        <span className="text-muted-foreground">→</span>
                        <Input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="flex-1" />
                      </div>
                    </div>
                  </>
                )}

                <Separator />

                {/* Thành tiền */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">Thành tiền</span>
                  <span className="text-lg font-bold text-primary">
                    {svc.priceType === "per_call" ? "Theo lượt sử dụng" : `${svc.price} × ${quantity}`}
                  </span>
                </div>

                {/* Auto renew */}
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-sm font-medium text-foreground">Tự động gia hạn</p>
                    <p className="text-xs text-muted-foreground">Tự động gia hạn khi hết hạn sử dụng</p>
                  </div>
                  <Switch checked={autoRenew} onCheckedChange={setAutoRenew} />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setRegisterOpen(false)}>
                  Hủy
                </Button>
                <Button onClick={handleRegister}>
                  Xác nhận đăng ký
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
};

export default BuyerCatalogDetail;
