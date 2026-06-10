import { useParams, useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft, ArrowUp, Clock, Play, Save, Download, Database, CheckCircle2, XCircle, FileText,
  Lock, Star, Building2, Image as ImageIcon, ShieldCheck, FileDown, Info, Check,
  Settings2, BookOpen, MessageSquare,
} from "lucide-react";
import { useState } from "react";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";

/* ===================== MARKETPLACE SANDBOX DETAIL ===================== */

type Method = "API" | "File" | "DB";

interface MarketSandbox {
  id: string;
  name: string;
  nameEn: string;
  version: string;
  provider: string;
  providerAbbr: string;
  field: string;
  subField: string;
  method: Method;
  updatedAt: string;
  shortDesc: string;
  overview: string;
  servesFor: string;
  tags: string[];
  rating: number;
  reviews: number;
  totalSessions: number;
  quota: string;
}

const marketItems: Record<string, MarketSandbox> = {
  "MKT-SBX-001": {
    id: "MKT-SBX-001", name: "Sandbox KYC - Xác minh danh tính công dân", nameEn: "Citizen Identity Verification Sandbox",
    version: "v1.4.2", provider: "Trung tâm Dữ liệu Dân cư - Bộ Công an", providerAbbr: "C06",
    field: "Dân cư", subField: "Định danh & xác thực", method: "API", updatedAt: "08/04/2026",
    shortDesc: "Bộ dữ liệu mẫu ẩn danh cho luồng xác minh CCCD/VNeID",
    overview: "Sandbox mô phỏng dịch vụ xác minh danh tính dựa trên CCCD và VNeID, gồm 10.000 bản ghi ẩn danh phục vụ kiểm thử tích hợp end-to-end mà không ảnh hưởng dữ liệu thật.",
    servesFor: "Phù hợp cho fintech, ví điện tử, ngân hàng số, sàn TMĐT cần kiểm thử luồng KYC trước khi tích hợp chính thức.",
    tags: ["KYC", "CCCD", "VNeID", "Định danh", "eKYC", "Xác thực"],
    rating: 4.8, reviews: 124, totalSessions: 2840, quota: "10.000 request",
  },
  "MKT-SBX-002": {
    id: "MKT-SBX-002", name: "Sandbox Tài chính - Giao dịch thẻ tín dụng", nameEn: "Credit Card Transactions Sandbox",
    version: "v2.0.1", provider: "CTCP Dữ liệu Tài chính Việt", providerAbbr: "VFD",
    field: "Tài chính", subField: "Giao dịch & rủi ro", method: "File", updatedAt: "02/04/2026",
    shortDesc: "50.000 giao dịch thẻ ẩn danh cho mô hình rủi ro",
    overview: "Dataset chuẩn hoá phục vụ huấn luyện mô hình phát hiện gian lận, scoring tín dụng; đã loại bỏ toàn bộ thông tin định danh cá nhân.",
    servesFor: "Phù hợp cho đội ngũ data science xây dựng mô hình fraud detection và credit risk scoring.",
    tags: ["Fraud", "Credit Score", "Transactions", "Risk", "ML"],
    rating: 4.6, reviews: 87, totalSessions: 1620, quota: "30 ngày preview",
  },
  "MKT-SBX-003": {
    id: "MKT-SBX-003", name: "Sandbox Y tế - Hồ sơ bệnh án điện tử", nameEn: "Electronic Health Records Sandbox",
    version: "v1.2.0", provider: "Cục CNTT - Bộ Y tế", providerAbbr: "MOH",
    field: "Y tế", subField: "Hồ sơ bệnh án", method: "DB", updatedAt: "20/03/2026",
    shortDesc: "25.000 hồ sơ bệnh án ẩn danh phục vụ phân tích y tế",
    overview: "Dữ liệu khám chữa bệnh ẩn danh từ hệ thống HIS, phù hợp cho nghiên cứu dịch tễ và tối ưu vận hành bệnh viện.",
    servesFor: "Phù hợp cho viện nghiên cứu, bệnh viện, startup HealthTech.",
    tags: ["EHR", "HIS", "Dịch tễ", "Bệnh án", "Y tế công cộng"],
    rating: 4.5, reviews: 56, totalSessions: 940, quota: "5.000 query",
  },
  "MKT-SBX-004": {
    id: "MKT-SBX-004", name: "Sandbox Giao thông - Mật độ lưu thông Hà Nội", nameEn: "Hanoi Traffic Density Sandbox",
    version: "v3.1.0", provider: "Sở GTVT Hà Nội", providerAbbr: "GTVT",
    field: "Giao thông", subField: "Mật độ & camera", method: "API", updatedAt: "05/04/2026",
    shortDesc: "100.000 bản ghi camera giao thông ẩn danh",
    overview: "Dữ liệu mật độ và tốc độ lưu thông tổng hợp từ hệ thống camera, hỗ trợ phân tích ùn tắc và quy hoạch tuyến.",
    servesFor: "Phù hợp cho ứng dụng dẫn đường, smart city, quy hoạch đô thị.",
    tags: ["Traffic", "Camera", "Smart City", "Hà Nội"],
    rating: 4.7, reviews: 92, totalSessions: 2150, quota: "100.000 request",
  },
  "MKT-SBX-005": {
    id: "MKT-SBX-005", name: "Sandbox Thuế - Tra cứu mã số thuế doanh nghiệp", nameEn: "Enterprise Tax Lookup Sandbox",
    version: "v1.0.5", provider: "Tổng cục Thuế", providerAbbr: "GDT",
    field: "Tài chính", subField: "Thuế doanh nghiệp", method: "API", updatedAt: "28/03/2026",
    shortDesc: "API tra cứu MST với dữ liệu mẫu 5.000 doanh nghiệp",
    overview: "Endpoint mô phỏng tra cứu MST, trạng thái hoạt động, ngành nghề kinh doanh dùng cho tích hợp e-Invoice.",
    servesFor: "Phù hợp cho phần mềm kế toán, hoá đơn điện tử, cổng B2B.",
    tags: ["MST", "e-Invoice", "Doanh nghiệp", "Tra cứu"],
    rating: 4.3, reviews: 41, totalSessions: 510, quota: "5.000 request",
  },
  "MKT-SBX-006": {
    id: "MKT-SBX-006", name: "Sandbox BHXH - Lịch sử đóng bảo hiểm xã hội", nameEn: "Social Insurance History Sandbox",
    version: "v1.3.1", provider: "BHXH Việt Nam", providerAbbr: "BHXH",
    field: "An sinh xã hội", subField: "Bảo hiểm xã hội", method: "DB", updatedAt: "28/02/2026",
    shortDesc: "30.000 bản ghi đóng BHXH ẩn danh cho kiểm thử tích hợp",
    overview: "Dữ liệu lịch sử đóng BHXH theo tháng, hỗ trợ phát triển ứng dụng tra cứu quá trình và tính lương hưu.",
    servesFor: "Phù hợp cho HR tech, ứng dụng tra cứu BHXH, fintech hưu trí.",
    tags: ["BHXH", "Lương hưu", "An sinh", "HR Tech"],
    rating: 4.4, reviews: 63, totalSessions: 780, quota: "30.000 query",
  },
};

const isMarketId = (id?: string) => !!id && id.startsWith("MKT-SBX");

/* ===================== EXISTING SESSION CONSTANTS ===================== */

const sampleQuery = `-- Phân tích phân bổ điểm tín dụng SME theo ngành nghề
SELECT
    dn.industry_code,
    dn.industry_name,
    COUNT(*) AS total_sme,
    AVG(tc.credit_score) AS avg_score
FROM dv_dn_042.companies dn
INNER JOIN dv_tckt_001.credit_scores tc
    ON dn.mst = tc.mst
WHERE dn.revenue_tier = 'SME'
    AND tc.score_date >= '2026-01-01'
GROUP BY dn.industry_code, dn.industry_name
HAVING COUNT(*) >= 100
ORDER BY avg_score DESC
LIMIT 20;`;

const resultData = [
  { industry: "Công nghệ thông tin", count: 2847, avgScore: 742.4, stddev: "±84.2", median: 748 },
  { industry: "Tài chính - NH", count: 1284, avgScore: 718.8, stddev: "±92.1", median: 720 },
  { industry: "Thương mại điện tử", count: 842, avgScore: 684.2, stddev: "±76.4", median: 688 },
  { industry: "Sản xuất công nghiệp", count: 3124, avgScore: 672.1, stddev: "±88.6", median: 670 },
  { industry: "Bán lẻ & phân phối", count: 4280, avgScore: 648.4, stddev: "±94.8", median: 645 },
  { industry: "Logistics & vận tải", count: 1842, avgScore: 634.2, stddev: "±82.4", median: 638 },
];

const queryHistory = [
  { time: "14:32", query: "SELECT COUNT(*) FROM sme_credit WHERE score >= 700...", budget: "0.08 ε", kanon: 842, status: "success" as const },
  { time: "14:18", query: "SELECT AVG(score), industry FROM sme_credit GROUP BY industry", budget: "0.12 ε", kanon: 324, status: "success" as const },
  { time: "13:45", query: "SELECT score_distribution FROM sme_credit WHERE region = 'HN'", budget: "0.15 ε", kanon: 2840, status: "success" as const },
  { time: "13:18", query: "SELECT * FROM sme_credit LIMIT 100", budget: "—", kanon: 0, status: "rejected" as const },
];

const schemaData = [
  { table: "dv_tckt_001.credit_scores", fields: [
    { name: "mst", type: "chuỗi (ID chủ)" }, { name: "credit_score_number", type: "" },
    { name: "risk_grade", type: "enum" }, { name: "score_date", type: "date" },
    { name: "industry_code", type: "string" }] },
  { table: "dv_dn_042.companies", fields: [
    { name: "mst", type: "chuỗi (ID chủ)" }, { name: "company_name", type: "string (PII)" },
    { name: "industry_code", type: "string" }, { name: "industry_name", type: "string" },
    { name: "revenue_tier", type: "enum" }, { name: "founded_year", type: "int" }] },
];

/* ===================== COMPONENTS ===================== */

const KV = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="py-2 grid grid-cols-12 gap-3 border-b border-border last:border-0">
    <span className="col-span-12 sm:col-span-4 text-sm text-muted-foreground">{label}</span>
    <span className="col-span-12 sm:col-span-8 text-sm text-foreground">{value}</span>
  </div>
);

const Field = ({ label, value, full }: { label: string; value: React.ReactNode; full?: boolean }) => {
  const isEmpty = value === null || value === undefined || value === "";
  return (
    <div className={full ? "col-span-2 md:col-span-4" : ""}>
      <p className="text-xs mb-1 text-muted-foreground">{label}</p>
      <div className="text-sm font-medium">
        {isEmpty ? <span className="text-muted-foreground italic font-normal">—</span> : value}
      </div>
    </div>
  );
};


const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-base font-semibold text-foreground mb-2 pb-2 border-b-2 border-[hsl(var(--primary))]/20">{children}</h3>
);

const HiddenBadge = () => (
  <Badge variant="outline" className="gap-1 bg-muted text-muted-foreground border-border font-normal">
    <Lock className="w-3 h-3" /> Ẩn — cấp sau khi được duyệt
  </Badge>
);

const methodPill = (m: Method) => {
  const cls =
    m === "API" ? "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-[hsl(var(--success))]/30"
    : m === "File" ? "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))] border-[hsl(var(--warning))]/30"
    : "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))] border-[hsl(var(--info))]/30";
  return <span className={`inline-flex items-center h-6 px-2.5 rounded-full border text-xs font-semibold ${cls}`}>{m}</span>;
};

/* ===================== REVIEWS SECTION ===================== */

interface SandboxReview {
  id: string;
  reviewer: string;
  org: string;
  rating: number;
  date: string;
  comment: string;
}

const reviewsByItem: Record<string, SandboxReview[]> = {
  default: [
    { id: "r1", reviewer: "Nguyễn Minh Tuấn", org: "Ngân hàng TMCP Phương Đông", rating: 5, date: "02/04/2026",
      comment: "Dữ liệu mẫu chất lượng cao, schema sát thực tế. Đội tích hợp KYC của chúng tôi đã rút ngắn được ~40% thời gian kiểm thử." },
    { id: "r2", reviewer: "Trần Thu Hà", org: "Fintech Payoo", rating: 4, date: "25/03/2026",
      comment: "Tài liệu API rõ ràng, response mẫu đầy đủ. Mong có thêm tình huống lỗi để test thử các edge case." },
    { id: "r3", reviewer: "Lê Hoàng Nam", org: "VNPT-IT", rating: 5, date: "18/03/2026",
      comment: "Hạn mức request hợp lý cho POC. Cơ chế ẩn danh dữ liệu rất tốt, tin tưởng được để demo nội bộ." },
    { id: "r4", reviewer: "Phạm Khánh Linh", org: "MoMo", rating: 4, date: "10/03/2026",
      comment: "Đăng ký nhanh, sandbox hoạt động ổn định. Latency hơi cao vào giờ cao điểm." },
  ],
};

const ReviewsSection = ({ item }: { item: MarketSandbox }) => {
  // Mock: người dùng đã đăng ký dùng sandbox này hay chưa
  const [hasRegistered] = useState(false);
  const reviews = reviewsByItem[item.id] ?? reviewsByItem.default;
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;

  const dist = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }));
  const max = Math.max(1, ...dist.map((d) => d.count));

  const [draftRating, setDraftRating] = useState(0);
  const [draftHover, setDraftHover] = useState(0);
  const [draftComment, setDraftComment] = useState("");

  return (
    <div>


      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="md:col-span-1 flex flex-col items-center justify-center text-center p-4 rounded-md bg-muted/40">
          <div className="text-4xl font-bold text-foreground">{avg.toFixed(1)}</div>
          <div className="flex items-center gap-0.5 mt-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className={`w-4 h-4 ${i <= Math.round(avg) ? "fill-[hsl(var(--warning))] text-[hsl(var(--warning))]" : "text-muted-foreground/40"}`} />
            ))}
          </div>
          <div className="text-xs text-muted-foreground mt-1">{reviews.length} đánh giá</div>
        </div>
        <div className="md:col-span-2 space-y-1.5">
          {dist.map((d) => (
            <div key={d.star} className="flex items-center gap-2 text-xs">
              <span className="w-6 text-muted-foreground">{d.star} ★</span>
              <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                <div className="h-full bg-[hsl(var(--warning))]" style={{ width: `${(d.count / max) * 100}%` }} />
              </div>
              <span className="w-8 text-right text-muted-foreground">{d.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Form đánh giá */}
      <Card className="p-4 mb-6">
        {hasRegistered ? (
          <div>
            <p className="font-medium text-sm mb-2">Viết đánh giá của bạn</p>
            <div className="flex items-center gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <button
                  key={i}
                  type="button"
                  onMouseEnter={() => setDraftHover(i)}
                  onMouseLeave={() => setDraftHover(0)}
                  onClick={() => setDraftRating(i)}
                >
                  <Star className={`w-6 h-6 ${i <= (draftHover || draftRating) ? "fill-[hsl(var(--warning))] text-[hsl(var(--warning))]" : "text-muted-foreground/40"}`} />
                </button>
              ))}
            </div>
            <textarea
              className="w-full min-h-[80px] rounded-md border border-border bg-background p-2 text-sm"
              placeholder="Chia sẻ trải nghiệm sử dụng sandbox của bạn..."
              value={draftComment}
              onChange={(e) => setDraftComment(e.target.value)}
            />
            <div className="flex justify-end mt-2">
              <Button
                size="sm"
                disabled={!draftRating || !draftComment.trim()}
                onClick={() => {
                  toast.success("Đã gửi đánh giá");
                  setDraftRating(0);
                  setDraftComment("");
                }}
              >
                Gửi đánh giá
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-2 text-sm">
            <Lock className="w-4 h-4 mt-0.5 text-muted-foreground shrink-0" />
            <p className="text-muted-foreground">
              Bạn cần <span className="font-medium text-foreground">đăng ký dùng thử</span> sandbox này trước khi có thể gửi đánh giá.
            </p>
          </div>
        )}
      </Card>

      {/* Danh sách đánh giá */}
      <div className="space-y-4">
        {reviews.map((r) => (
          <div key={r.id} className="flex gap-3 pb-4 border-b border-border last:border-b-0">
            <div className="w-9 h-9 rounded-full bg-[hsl(var(--primary))]/10 text-[hsl(var(--primary))] flex items-center justify-center text-sm font-semibold shrink-0">
              {r.reviewer.split(" ").slice(-1)[0][0]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="font-medium text-sm text-foreground">{r.reviewer}</span>
                <span className="text-xs text-muted-foreground">· {r.org}</span>
                <span className="text-xs text-muted-foreground">· {r.date}</span>
              </div>
              <div className="flex items-center gap-0.5 my-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className={`w-3.5 h-3.5 ${i <= r.rating ? "fill-[hsl(var(--warning))] text-[hsl(var(--warning))]" : "text-muted-foreground/40"}`} />
                ))}
              </div>
              <p className="text-sm text-foreground/80">{r.comment}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ===================== MARKETPLACE DETAIL PAGE ===================== */

const grantedIds = new Set(["MKT-SBX-001", "MKT-SBX-003", "MKT-SBX-010"]);

const MarketplaceDetail = ({ item }: { item: MarketSandbox }) => {
  const navigate = useNavigate();
  const isGranted = grantedIds.has(item.id);

  const apiSchemaSample = `{
  "request_id": "req_abc123",
  "verified": true,
  "match_score": 0.987,
  "citizen": {
    "id_hash": "********",
    "full_name_masked": "Nguyễn V*** A",
    "dob_year": 1990,
    "gender": "M"
  },
  "issued_at": "2026-04-08T10:24:00Z"
}`;

  const securityChecklist = [
    "Dữ liệu không rời nguồn",
    "Laplace noise auto-injected",
    "k-anonymity ≥ 100",
    "Chặn SELECT *",
    "Chỉ ghép bảng khoá đã che",
    "Mọi query ghi NDAChain",
    "Export cần approval",
  ];

  return (
    <main className="flex-1 overflow-auto">
      {/* Sticky Header */}
      <div className="sticky top-4 z-20 px-6 pt-4">
        <div className="max-w-5xl bg-[#7f1d1d] text-white rounded-xl p-6 shadow-lg border border-[#5c1212]">
          <button
            onClick={() => navigate("/buyer/sandbox")}
            className="flex items-center gap-1 text-sm text-white/80 hover:text-white mb-3 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Quay lại Danh sách sandbox
          </button>
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex items-start gap-4 min-w-0">
              <div className="shrink-0 w-14 h-14 rounded-lg bg-white text-[#7f1d1d] flex items-center justify-center font-bold text-sm">
                {item.providerAbbr}
              </div>
              <div className="min-w-0">
                <h1 className="text-xl md:text-2xl font-bold text-white leading-tight">{item.name}</h1>
                <div className="flex items-center gap-1.5 mt-1 text-sm text-white/80">
                  <Building2 className="w-4 h-4" />
                  <span className="truncate">{item.provider}</span>
                </div>
              </div>
            </div>
            {isGranted ? (
              <Button
                size="lg"
                className="gap-2 bg-white text-[#7f1d1d] hover:bg-white/90"
                onClick={() => toast.success("Đang mở sandbox...")}
              >
                <Play className="w-4 h-4" /> Mở sandbox
              </Button>
            ) : (
              <Button
                size="lg"
                className="gap-2 bg-white text-[#7f1d1d] hover:bg-white/90"
                onClick={() => navigate("/buyer/sandbox/registration")}
              >
                <Play className="w-4 h-4" /> Đăng ký dùng thử
              </Button>
            )}
          </div>

          {/* Quick meta strip */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 text-sm text-white/90">
            <span className="inline-flex items-center gap-1">
              <Star className="w-4 h-4 fill-[hsl(var(--warning))] text-[hsl(var(--warning))]" />
              <span className="font-semibold text-white">{item.rating.toFixed(1)}</span>
              <span className="text-white/80">({item.reviews} đánh giá)</span>
            </span>
            <span className="text-white/60">·</span>
            {methodPill(item.method)}
            <span className="text-white/60">·</span>
            <span className="text-white/80">Hạn mức: <span className="font-medium text-white">{item.quota}</span></span>
            <span className="text-white/60">·</span>
            <span className="text-white/80">Tổng số phiên: <span className="font-medium text-white">{item.totalSessions.toLocaleString()}</span></span>
            <Badge className="bg-white/15 text-white border-white/30 hover:bg-white/15">Miễn phí</Badge>
          </div>
        </div>
      </div>


      <div className="p-6 max-w-5xl space-y-6">
        {/* Section 1 — Thông tin chung */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <FileText className="w-4 h-4 text-[hsl(var(--info))]" /> Thông tin chung
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Field label="Mã sandbox" value={item.id} />
              <Field label="Tên sandbox" value={item.name} />
              <Field label="Tên tiếng Anh" value={item.nameEn} />
              <Field label="Phiên bản" value={item.version} />
              <Field label="Lĩnh vực chính" value={item.field} />
              <Field label="Danh mục con" value={item.subField} />
              <Field label="Nhà cung cấp" value={item.provider} />
              <Field label="Ngày cập nhật" value={item.updatedAt} />
              <Field full label="Mô tả (card catalog)" value={item.shortDesc} />
              <Field full label="Tổng quan" value={item.overview} />
              <Field full label="Nội dung sandbox phục vụ" value={item.servesFor} />
              <Field full label="Tag & từ khoá" value={
                <div className="flex flex-wrap gap-1">
                  {item.tags.map((t) => <Badge key={t} variant="secondary">{t}</Badge>)}
                </div>
              } />
              <Field full label="Ảnh minh hoạ" value={
                <ul className="list-disc pl-5 space-y-0.5 font-normal">
                  {["sandbox-overview.png", "schema-diagram.png", "sample-response.png"].map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              } />
            </div>
          </CardContent>
        </Card>

        {/* Section 2 — Thông tin khai thác */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Database className="w-4 h-4 text-[hsl(var(--info))]" /> Thông tin khai thác
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-3 flex items-start gap-2 p-2 rounded-md bg-[hsl(var(--info))]/10 text-sm">
              <Info className="w-4 h-4 text-[hsl(var(--info))] mt-0.5 shrink-0" />
              <p className="text-foreground/80">
                Các thông tin kết nối nhạy cảm (Base URL, connection string, API Key, link tải dữ liệu thật) chỉ được
                cấp riêng cho tài khoản của bạn sau khi yêu cầu đăng ký dùng thử được phê duyệt.
              </p>
            </div>

            {item.method === "API" && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Field label="Định dạng" value="API" />
                <Field label="Hình thức" value="Call request" />
                <Field label="Kiểu API" value="REST" />
                <Field label="Cơ chế xác thực" value="API Key" />
                <Field label="Định dạng response" value="JSON" />
                <Field label="Base URL" value={<HiddenBadge />} />
                <Field label="API Key" value={<HiddenBadge />} />
                <Field label="Tài liệu API" value={
                  <Button variant="outline" size="sm" className="gap-1.5" onClick={() => toast.info("Tải tài liệu API")}>
                    <FileDown className="w-3.5 h-3.5" /> api-documentation-v1.4.pdf
                  </Button>
                } />
                <Field full label="Schema response mẫu" value={
                  <pre className="p-3 rounded-md bg-muted text-xs font-mono text-foreground overflow-x-auto whitespace-pre">
{apiSchemaSample}
                  </pre>
                } />
              </div>
            )}

            {item.method === "File" && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Field label="Định dạng" value="File" />
                <Field label="Hình thức" value="Preview / Xem trước" />
                <Field label="Data Dictionary" value={
                  <Button variant="outline" size="sm" className="gap-1.5" onClick={() => toast.info("Tải Data Dictionary")}>
                    <FileDown className="w-3.5 h-3.5" /> data-dictionary.xlsx
                  </Button>
                } />
              </div>
            )}

            {item.method === "DB" && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Field label="Định dạng" value="Database" />
                <Field label="Hình thức" value="Query" />
                <Field label="Connection string" value={<HiddenBadge />} />
                <Field label="Database demo" value={<HiddenBadge />} />
                <Field label="Data Dictionary" value={
                  <Button variant="outline" size="sm" className="gap-1.5" onClick={() => toast.info("Tải Data Dictionary")}>
                    <FileDown className="w-3.5 h-3.5" /> data-dictionary.xlsx
                  </Button>
                } />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Section 3 — Chính sách khai thác */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Settings2 className="w-4 h-4 text-[hsl(var(--info))]" /> Chính sách khai thác
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-border">
              <KV label="Tổng số phiên" value={`${item.totalSessions.toLocaleString()} phiên đã sử dụng`} />
              <KV label="Hạn mức" value={item.quota} />
              {item.method !== "File" && (
                <KV label="Giới hạn tốc độ" value={item.method === "API" ? "10 req/s · burst 20 req/s" : "5 query/s · tối đa 50 query/phút"} />
              )}
              <KV label="Chính sách hết hạn" value="Phiên dùng thử có hiệu lực 30 ngày kể từ ngày kích hoạt, tự động kết thúc khi hết hạn." />
              <KV label="Ràng buộc an toàn" value="Truy cập chỉ dữ liệu ẩn danh; không cho phép truy vấn liên kết với dữ liệu định danh khác." />
            </div>
          </CardContent>
        </Card>

        {/* Section 4 — Điều khoản bảo mật */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[hsl(var(--info))]" /> Điều khoản bảo mật
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-border">
              <KV label="Điều khoản sử dụng" value="Người dùng cam kết chỉ sử dụng sandbox cho mục đích kiểm thử, không khai thác thương mại; không tái phân phối dữ liệu mẫu." />
              <KV label="Chính sách chia sẻ dữ liệu" value="Toàn bộ dữ liệu đã ẩn danh, không chứa PII. Cấm tái định danh, ghép nối với nguồn dữ liệu ngoài để khôi phục danh tính." />
              <KV label="Mục đích sử dụng" value="Kiểm thử tích hợp, huấn luyện mô hình, nghiên cứu nội bộ — không phục vụ vận hành sản phẩm thực tế." />
              <KV label="Hạn chế khai thác" value="Không export dữ liệu thô ra ngoài sandbox; không sử dụng kết quả cho ra quyết định ảnh hưởng tới cá nhân/tổ chức thật." />
              <KV label="Checklist bảo mật" value={
                <ul className="space-y-1.5">
                  {securityChecklist.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-sm text-foreground">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[hsl(var(--success))]/15 text-[hsl(var(--success))] inline-flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" />
                      </span>
                      {c}
                    </li>
                  ))}
                </ul>
              } />
            </div>
          </CardContent>
        </Card>

        {/* Section 5 — Đánh giá từ người dùng */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[hsl(var(--info))]" /> Đánh giá từ người dùng
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ReviewsSection item={item} />
          </CardContent>
        </Card>



        {/* Bottom CTA */}
        <div className="flex justify-end pt-2">
          {isGranted ? (
            <Button size="lg" className="gap-2" onClick={() => toast.success("Đang mở sandbox...")}>
              <Play className="w-4 h-4" /> Mở sandbox
            </Button>
          ) : (
            <Button size="lg" className="gap-2" onClick={() => navigate("/buyer/sandbox/registration")}>
              <ShieldCheck className="w-4 h-4" /> Đăng ký dùng thử
            </Button>
          )}
        </div>
      </div>
    </main>
  );
};

/* ===================== SESSION DETAIL (existing) ===================== */

const SessionDetail = ({ id }: { id?: string }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState(sampleQuery);
  const [showQueryRunner, setShowQueryRunner] = useState(false);
  const [endSessionOpen, setEndSessionOpen] = useState(false);
  const [sessionStatus, setSessionStatus] = useState<"Hoạt động" | "Đã kết thúc">("Hoạt động");

  return (
    <main className="flex-1 p-6 overflow-auto">
      <button
        onClick={() => navigate("/buyer/sandbox/my")}
        className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Quay lại Sandbox của tôi
      </button>

      <Card className="p-5 bg-[hsl(var(--primary))] text-primary-foreground mb-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs opacity-80">{id}</span>
                <Badge className={`border-0 text-xs ${sessionStatus === "Hoạt động" ? "bg-[hsl(var(--success))] text-white" : "bg-muted text-muted-foreground"}`}>
                  {sessionStatus}
                </Badge>
              </div>
              <h1 className="text-xl font-bold">Phân tích rủi ro tín dụng SME</h1>
              <p className="text-sm opacity-70 mt-1">
                Datasets: DV-TCKT-001 + DV-DN-042 · Hoạt động 4 giờ · 42 queries đã chạy
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="destructive" size="sm" onClick={() => setEndSessionOpen(true)} disabled={sessionStatus === "Đã kết thúc"}>
              Kết thúc session
            </Button>
          </div>
        </div>
      </Card>

      <Card className="p-5 mb-6">
        <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
          <Clock className="w-4 h-4" /> Thông tin chung session
        </h3>
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between py-1 border-b border-border">
            <span className="text-muted-foreground">Mô tả</span>
            <span className="font-medium text-foreground">Phân tích rủi ro tín dụng SME theo ngành nghề, sử dụng dữ liệu tín dụng kết hợp thông tin doanh nghiệp</span>
          </div>
          {[
            { label: "Bắt đầu", value: "14:32 · 03/04" },
            { label: "Hết hạn", value: "14:32 · 10/04" },
            { label: "Queries đã chạy", value: "42" },
            { label: "Thời gian hoạt động", value: "4h 18m" },
            { label: "Chi phí", value: "Bao gồm trong gói" },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between py-1 border-b border-border last:border-0">
              <span className="text-muted-foreground">{item.label}</span>
              <span className="font-medium text-foreground">{item.value}</span>
            </div>
          ))}
        </div>
        {sessionStatus === "Hoạt động" && (
          <Button className="mt-4 gap-2" onClick={() => setShowQueryRunner(true)}>
            <Play className="w-4 h-4" /> Chạy query
          </Button>
        )}
      </Card>

      <Card className="p-5 mb-6">
        <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
          <Database className="w-4 h-4" /> Schema
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {schemaData.map((s) => (
            <div key={s.table}>
              <p className="text-sm font-semibold text-[hsl(var(--info))] mb-2">{s.table}</p>
              <div className="space-y-1">
                {s.fields.map((f) => (
                  <div key={f.name} className="flex items-center gap-2 text-xs">
                    <span className="text-foreground font-mono">{f.name}</span>
                    <span className="text-muted-foreground">{f.type}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 bg-[hsl(var(--warning))]/10 rounded-md text-xs text-[hsl(var(--warning))]">
          Trường dữ liệu cá nhân (PII) không được truy vấn trực tiếp - Trường đã che (hash) chỉ dùng để ghép bảng.
        </div>
      </Card>

      <Card className="p-5 mb-6">
        <h3 className="font-semibold text-foreground mb-4">Lịch sử query</h3>
        <div className="space-y-3">
          {queryHistory.map((q, i) => (
            <Card key={i} className={`p-4 flex items-start gap-3 ${q.status === "rejected" ? "border-destructive/30" : ""}`}>
              {q.status === "success" ? (
                <CheckCircle2 className="w-5 h-5 text-[hsl(var(--success))] mt-0.5 shrink-0" />
              ) : (
                <XCircle className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground">{q.time}</p>
                <p className="font-mono text-sm text-foreground mt-0.5 truncate">{q.query}</p>
                {q.status === "success" ? (
                  <p className="text-xs text-muted-foreground mt-1">Budget tiêu thụ: {q.budget} · k-anon: {q.kanon}</p>
                ) : (
                  <p className="text-xs text-destructive mt-1">Từ chối: Vi phạm k-anonymity</p>
                )}
              </div>
            </Card>
          ))}
        </div>
      </Card>

      <Dialog open={endSessionOpen} onOpenChange={setEndSessionOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Kết thúc session sandbox</DialogTitle></DialogHeader>
          <p className="text-sm text-muted-foreground">
            Bạn có chắc muốn kết thúc session <strong>{id}</strong>? Sau khi kết thúc, bạn không thể chạy thêm query trong session này.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEndSessionOpen(false)}>Hủy</Button>
            <Button variant="destructive" onClick={() => {
              setSessionStatus("Đã kết thúc");
              setEndSessionOpen(false);
              toast.success("Đã kết thúc session");
            }}>
              Xác nhận kết thúc
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showQueryRunner} onOpenChange={setShowQueryRunner}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" /> SQL Query Editor
            </DialogTitle>
          </DialogHeader>
          <p className="text-xs text-muted-foreground">Chỉ SELECT + aggregate được phép · Output tự động thêm noise</p>
          <div className="bg-[hsl(var(--primary))] p-4 rounded-lg">
            <textarea value={query} onChange={(e) => setQuery(e.target.value)}
              className="w-full min-h-[200px] bg-transparent text-primary-foreground font-mono text-sm resize-y outline-none" spellCheck={false} />
          </div>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" size="sm" className="gap-1"><Save className="w-4 h-4" /> Lưu</Button>
            <Button size="sm" className="gap-1 bg-[hsl(var(--info))] hover:bg-[hsl(var(--info))]/90 text-white" onClick={() => toast.success("Query đã được thực thi thành công!")}>
              <Play className="w-4 h-4" /> Chạy query
            </Button>
          </div>
          <div className="border rounded-lg overflow-hidden mt-2">
            <div className="flex items-center justify-between px-4 py-2 border-b bg-muted/50">
              <span className="text-sm font-semibold text-foreground">Kết quả (với differential privacy noise)</span>
              <Badge variant="outline" className="text-xs gap-1">
                <CheckCircle2 className="w-3 h-3 text-[hsl(var(--success))]" /> 18 nhóm sau k-anon
              </Badge>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ngành</TableHead>
                  <TableHead className="text-right">Số DN</TableHead>
                  <TableHead className="text-right">Điểm TB</TableHead>
                  <TableHead className="text-right">Stddev</TableHead>
                  <TableHead className="text-right">Median</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {resultData.map((row) => (
                  <TableRow key={row.industry}>
                    <TableCell className="font-medium">{row.industry}</TableCell>
                    <TableCell className="text-right">{row.count.toLocaleString()}</TableCell>
                    <TableCell className="text-right text-[hsl(var(--warning))] font-semibold">{row.avgScore}</TableCell>
                    <TableCell className="text-right text-muted-foreground">{row.stddev}</TableCell>
                    <TableCell className="text-right font-semibold">{row.median}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="px-4 py-2 border-t text-xs text-muted-foreground flex items-center justify-between">
              <span>18 nhóm · 842ms · Budget còn lại: 0.32</span>
              <Button variant="ghost" size="sm" className="gap-1 text-xs">
                <Download className="w-3 h-3" /> Export CSV
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
};

/* ===================== ROUTE WRAPPER ===================== */

const BuyerSandboxDetail = () => {
  const { id } = useParams();
  const market = isMarketId(id) ? marketItems[id!] ?? marketItems["MKT-SBX-001"] : null;

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        {market ? <MarketplaceDetail item={market} /> : <SessionDetail id={id} />}
      </div>
    </div>
  );
};

export default BuyerSandboxDetail;
