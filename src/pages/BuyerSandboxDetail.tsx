import { useParams, useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Clock,
  Play,
  Save,
  Download,
  Shield,
  Database,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  Lock,
  Eye,
  FileText,
} from "lucide-react";
import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const securityMetrics = [
  {
    label: "CƯỜNG ĐỘ BẢO MẬT (ε)",
    value: "1.0",
    desc: "Bảo mật mạnh",
    color: "bg-[hsl(var(--info))]",
  },
  {
    label: "XÁC SUẤT RÒ RỈ (δ)",
    value: "1e-5",
    desc: "Xác suất rất thấp",
    color: "bg-[hsl(var(--warning))]",
  },
  {
    label: "K-ẨN DANH (K)",
    value: "≥ 100",
    desc: "Kích thước nhóm tối thiểu",
    color: "bg-[hsl(var(--success))]",
  },
];

const sampleQuery = `-- Phân tích phân bổ điểm tín dụng SME theo ngành nghề
-- Budget dự kiến: 0.12 epsilon (sẽ còn 20% sau query này)

SELECT
    dn.industry_code,
    dn.industry_name,
    COUNT(*) AS total_sme,
    AVG(tc.credit_score) AS avg_score,
    STDDEV(tc.credit_score) AS score_stddev,
    PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY tc.credit_score) AS median_score
FROM dv_dn_042.companies dn
INNER JOIN dv_tckt_001.credit_scores tc
    ON dn.mst = tc.mst
WHERE
    dn.revenue_tier = 'SME'
    AND tc.score_date >= '2026-01-01'
GROUP BY dn.industry_code, dn.industry_name
HAVING COUNT(*) >= 100  -- k-anonymity enforcement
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
  {
    time: "14:32",
    query: "SELECT COUNT(*) FROM sme_credit WHERE score >= 700...",
    budget: "0.08 ε",
    kanon: 842,
    status: "success" as const,
  },
  {
    time: "14:18",
    query: "SELECT AVG(score), industry FROM sme_credit GROUP BY industry",
    budget: "0.12 ε",
    kanon: 324,
    status: "success" as const,
  },
  {
    time: "13:45",
    query: "SELECT score_distribution FROM sme_credit WHERE region = 'HN'",
    budget: "0.15 ε",
    kanon: 2840,
    status: "success" as const,
  },
  {
    time: "13:18",
    query: "SELECT * FROM sme_credit LIMIT 100",
    budget: "—",
    kanon: 0,
    status: "rejected" as const,
  },
];

const schemaData = [
  {
    table: "dv_tckt_001.credit_scores",
    fields: [
      { name: "mst", type: "chuỗi (ID chủ)" },
      { name: "credit_score_number", type: "" },
      { name: "risk_grade", type: "enum" },
      { name: "score_date", type: "date" },
      { name: "industry_code", type: "string" },
    ],
  },
  {
    table: "dv_dn_042.companies",
    fields: [
      { name: "mst", type: "chuỗi (ID chủ)" },
      { name: "company_name", type: "string (PII)" },
      { name: "industry_code", type: "string" },
      { name: "industry_name", type: "string" },
      { name: "revenue_tier", type: "enum" },
      { name: "founded_year", type: "int" },
    ],
  },
];

const securityChecks = [
  { label: "Dữ liệu không rời nguồn", ok: true },
  { label: "Laplace noise auto-injected", ok: true },
  { label: "k-anonymity enforced (≥100)", ok: true },
  { label: "SELECT * tự chặn", ok: true },
  { label: "Chỉ ghép bảng trên các khoá đã chọn", ok: true },
  { label: "Mọi query ghi NDAChain", ok: true },
  { label: "Export kết quả cần approval", ok: true },
];

const glossaryItems = [
  {
    icon: Shield,
    title: "Cường độ bảo mật (ε / Epsilon)",
    color: "text-[hsl(var(--info))]",
    desc: "Kiểm soát độ mạnh của quyền riêng tư. Hệ thống thêm nhiều ngẫu nhiên vào kết quả query: ε càng nhỏ → nhiều hơn, cá nhân càng khó bị lộ, nhưng kết quả kém chính xác hơn.",
    note: "ε = 1.0 là mức tiêu chuẩn — bảo mật mạnh mà vẫn đủ chính xác cho phân tích thống kê.",
  },
  {
    icon: AlertTriangle,
    title: "Xác suất rò rỉ (δ / Delta)",
    color: "text-[hsl(var(--warning))]",
    desc: "Xác suất nhỏ mà cơ chế bảo vệ có thể thất bại. Cặp (ε, δ) cùng nhau đảm bảo: với xác suất ε (1-δ), kết quả không lộ thông tin cá nhân nhiều hơn mức ε cho phép.",
    note: "δ = 1e-5 nghĩa là 1/100,000 query có thể rò rỉ — đây là chuẩn công nghiệp.",
  },
  {
    icon: Eye,
    title: "k-ẩn danh (k-anonymity)",
    color: "text-[hsl(var(--success))]",
    desc: "Mỗi bản ghi trong kết quả phải ẩn trong nhóm có ít nhất k cá nhân giống nhau về các thuộc tính nhận dạng (tuổi, giới, địa chỉ…). Nếu không đủ, query sẽ bị từ chối hoặc gom nhóm lớn hơn.",
    note: "k ≥ 100 nghĩa là mỗi người ẩn trong đám đông ≥100 người — rất khó nhận diện cá nhân.",
  },
  {
    icon: Database,
    title: "Hạn mức riêng tư (Privacy Budget)",
    color: "text-[hsl(var(--destructive))]",
    desc: "Tổng lượng ε được phép tiêu thụ trong session. Mỗi query tiêu một phần hạn mức. Khi dùng hết, session đóng để ngăn rò rỉ tích luỹ khi chạy quá nhiều query.",
    note: "Ví dụ: budget = 5.0 ε · query 1 tiêu 0.08 · query 2 tiêu 0.12 ... khi cạn phải mở session mới.",
  },
];

const BuyerSandboxDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [query, setQuery] = useState(sampleQuery);
  const budgetUsed = 68;

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Back link */}
          <button
            onClick={() => navigate("/buyer/sandbox")}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại Sandbox & Clean Room
          </button>

          {/* Session Header */}
          <Card className="p-5 bg-[hsl(var(--primary))] text-primary-foreground mb-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs opacity-80">CR-2026-04-0082</span>
                    <Badge className="bg-[hsl(var(--success))] text-white border-0 text-xs">
                      Hoạt động
                    </Badge>
                  </div>
                  <h1 className="text-xl font-bold">Phân tích rủi ro tín dụng SME</h1>
                  <p className="text-sm opacity-70 mt-1">
                    Datasets: DV-TCKT-001 + DV-DN-042 · Hoạt động 4 giờ · 42 queries đã chạy
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-1 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  <Clock className="w-4 h-4" />
                  Lịch sử
                </Button>
                <Button variant="outline" size="sm" className="gap-1 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  <Download className="w-4 h-4" />
                  Export kết quả
                </Button>
                <Button variant="destructive" size="sm">
                  Kết thúc session
                </Button>
              </div>
            </div>
          </Card>

          {/* Security Metrics + Privacy Budget */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {securityMetrics.map((m) => (
              <Card key={m.label} className={`p-4 ${m.color} text-white`}>
                <p className="text-xs font-medium opacity-80 flex items-center gap-1">
                  {m.label} <Info className="w-3 h-3" />
                </p>
                <p className="text-2xl font-bold mt-1">{m.value}</p>
                <p className="text-xs opacity-70 mt-1">{m.desc}</p>
              </Card>
            ))}
            <Card className="p-4 bg-[hsl(var(--primary))] text-primary-foreground">
              <p className="text-xs font-medium opacity-80 flex items-center gap-1">
                HẠN MỨC RIÊNG TƯ <Info className="w-3 h-3" />
              </p>
              <p className="text-2xl font-bold mt-1">đã dùng {budgetUsed}%</p>
              <div className="w-full bg-primary-foreground/20 rounded-full h-2 mt-2">
                <div
                  className="bg-[hsl(var(--warning))] h-2 rounded-full transition-all"
                  style={{ width: `${budgetUsed}%` }}
                />
              </div>
            </Card>
          </div>

          {/* Main content: Editor + Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Left: SQL Editor + Results */}
            <div className="lg:col-span-2 space-y-6">
              {/* SQL Query Editor */}
              <Card className="overflow-hidden">
                <div className="flex items-center justify-between px-5 py-3 border-b">
                  <div>
                    <h2 className="font-semibold text-foreground flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      SQL Query Editor
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Chỉ SELECT + aggregate được phép · Output tự động thêm noise
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="gap-1">
                      <Save className="w-4 h-4" />
                      Lưu
                    </Button>
                    <Button size="sm" className="gap-1 bg-[hsl(var(--info))] hover:bg-[hsl(var(--info))]/90 text-white">
                      <Play className="w-4 h-4" />
                      Chạy query
                    </Button>
                  </div>
                </div>
                <div className="bg-[hsl(var(--primary))] p-4">
                  <textarea
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full min-h-[280px] bg-transparent text-primary-foreground font-mono text-sm resize-y outline-none"
                    spellCheck={false}
                  />
                </div>
                <div className="px-5 py-2 bg-muted text-xs text-muted-foreground flex items-center gap-1">
                  <Info className="w-3 h-3" />
                  Query sẽ tiêu tốn 0.12 ε · HAVING COUNT ≥ 100 đảm bảo k-anonymity · Kết quả sẽ thêm Laplace noise với scale = 1/ε.
                </div>
              </Card>

              {/* Results Table */}
              <Card>
                <div className="flex items-center justify-between px-5 py-3 border-b">
                  <h2 className="font-semibold text-foreground">
                    Kết quả (với differential privacy noise)
                  </h2>
                  <Badge variant="outline" className="text-xs gap-1">
                    <CheckCircle2 className="w-3 h-3 text-[hsl(var(--success))]" />
                    18 nhóm sau k-anon
                  </Badge>
                </div>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Ngành</TableHead>
                        <TableHead className="text-right">Số DN</TableHead>
                        <TableHead className="text-right text-[hsl(var(--warning))]">Điểm TB</TableHead>
                        <TableHead className="text-right">Stddev</TableHead>
                        <TableHead className="text-right">Median</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {resultData.map((row) => (
                        <TableRow key={row.industry}>
                          <TableCell className="font-medium">{row.industry}</TableCell>
                          <TableCell className="text-right">{row.count.toLocaleString()}</TableCell>
                          <TableCell className="text-right text-[hsl(var(--warning))] font-semibold">
                            {row.avgScore}
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground">{row.stddev}</TableCell>
                          <TableCell className="text-right font-semibold">{row.median}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <div className="flex items-center justify-between px-5 py-3 border-t text-xs text-muted-foreground">
                  <span>18 nhóm được trả về · Query execution: 842ms · Budget sau query: 0.32 còn lại</span>
                  <Button variant="ghost" size="sm" className="gap-1 text-xs">
                    <Download className="w-3 h-3" />
                    Export CSV
                  </Button>
                </div>
              </Card>

              {/* Query History */}
              <Card>
                <div className="px-5 py-3 border-b">
                  <h2 className="font-semibold text-foreground">Lịch sử query</h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Mọi query đều được ghi NDAChain để audit
                  </p>
                </div>
                <div className="p-4 space-y-3">
                  {queryHistory.map((q, i) => (
                    <Card
                      key={i}
                      className={`p-4 flex items-start gap-3 ${
                        q.status === "rejected" ? "border-destructive/30" : ""
                      }`}
                    >
                      {q.status === "success" ? (
                        <CheckCircle2 className="w-5 h-5 text-[hsl(var(--success))] mt-0.5 shrink-0" />
                      ) : (
                        <XCircle className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted-foreground">{q.time}</p>
                        <p className="font-mono text-sm text-foreground mt-0.5 truncate">
                          {q.query}
                        </p>
                        {q.status === "success" ? (
                          <p className="text-xs text-muted-foreground mt-1">
                            Budget tiêu thụ: {q.budget} · k-anon: {q.kanon}
                          </p>
                        ) : (
                          <p className="text-xs text-destructive mt-1">
                            Từ chối: Vi phạm k-anonymity (SELECT * không cho phép)
                          </p>
                        )}
                      </div>
                    </Card>
                  ))}
                </div>
              </Card>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Schema */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                  <Database className="w-4 h-4" />
                  Schema
                </h3>
                <div className="space-y-4">
                  {schemaData.map((s) => (
                    <div key={s.table}>
                      <p className="text-sm font-semibold text-[hsl(var(--info))] mb-1">{s.table}</p>
                      <div className="space-y-0.5">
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

              {/* Security */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                  <Shield className="w-4 h-4" />
                  Bảo mật
                </h3>
                <div className="space-y-2">
                  {securityChecks.map((c) => (
                    <div key={c.label} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-[hsl(var(--success))] shrink-0" />
                      <span className="text-foreground">{c.label}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Session Info */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                  <Clock className="w-4 h-4" />
                  Thông tin session
                </h3>
                <div className="space-y-3 text-sm">
                  {[
                    { label: "Bắt đầu", value: "14:32 · 03/04" },
                    { label: "Hết hạn", value: "14:32 · 10/04" },
                    { label: "Queries đã chạy", value: "42" },
                    { label: "Thời gian hoạt động", value: "4h 18m" },
                    { label: "Chi phí", value: "Bao gồm trong gói" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-medium text-foreground">{item.value}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>

          {/* Security Glossary */}
          <Card className="p-5 mb-6">
            <h2 className="font-semibold text-foreground flex items-center gap-2 mb-1">
              <Info className="w-5 h-5" />
              Giải thích thuật ngữ bảo mật
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Hiểu rõ 4 tham số chính của Phòng sạch dữ liệu (Clean Room)
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {glossaryItems.map((g) => (
                <Card key={g.title} className="p-4">
                  <h3 className={`font-semibold ${g.color} flex items-center gap-2 mb-2`}>
                    <g.icon className="w-4 h-4" />
                    {g.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">{g.desc}</p>
                  <p className="text-xs text-[hsl(var(--warning))] bg-[hsl(var(--warning))]/10 p-2 rounded">
                    💡 {g.note}
                  </p>
                </Card>
              ))}
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default BuyerSandboxDetail;
