import { useParams, useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft, Clock, Play, Save, Download, Database, CheckCircle2, XCircle, Info, Lock, FileText,
} from "lucide-react";
import { useState } from "react";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";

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

const BuyerSandboxDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [query, setQuery] = useState(sampleQuery);
  const [showQueryRunner, setShowQueryRunner] = useState(false);
  const [endSessionOpen, setEndSessionOpen] = useState(false);
  const [sessionStatus, setSessionStatus] = useState<"Hoạt động" | "Đã kết thúc">("Hoạt động");

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          <button
            onClick={() => navigate("/buyer/sandbox")}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại Sandbox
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
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => setEndSessionOpen(true)}
                  disabled={sessionStatus === "Đã kết thúc"}
                >
                  Kết thúc session
                </Button>
              </div>
            </div>
          </Card>

          {/* Session Info Card */}
          <Card className="p-5 mb-6">
            <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
              <Clock className="w-4 h-4" />
              Thông tin chung session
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
                <Play className="w-4 h-4" />
                Chạy query
              </Button>
            )}
          </Card>

          {/* Schema */}
          <Card className="p-5 mb-6">
            <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
              <Database className="w-4 h-4" />
              Schema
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

          {/* Query History */}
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

          {/* End Session Dialog */}
          <Dialog open={endSessionOpen} onOpenChange={setEndSessionOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Kết thúc session sandbox</DialogTitle>
              </DialogHeader>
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

          {/* Query Runner Dialog */}
          <Dialog open={showQueryRunner} onOpenChange={setShowQueryRunner}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  SQL Query Editor
                </DialogTitle>
              </DialogHeader>
              <p className="text-xs text-muted-foreground">Chỉ SELECT + aggregate được phép · Output tự động thêm noise</p>
              <div className="bg-[hsl(var(--primary))] p-4 rounded-lg">
                <textarea
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full min-h-[200px] bg-transparent text-primary-foreground font-mono text-sm resize-y outline-none"
                  spellCheck={false}
                />
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" size="sm" className="gap-1">
                  <Save className="w-4 h-4" /> Lưu
                </Button>
                <Button size="sm" className="gap-1 bg-[hsl(var(--info))] hover:bg-[hsl(var(--info))]/90 text-white" onClick={() => toast.success("Query đã được thực thi thành công!")}>
                  <Play className="w-4 h-4" /> Chạy query
                </Button>
              </div>

              {/* Results */}
              <div className="border rounded-lg overflow-hidden mt-2">
                <div className="flex items-center justify-between px-4 py-2 border-b bg-muted/50">
                  <span className="text-sm font-semibold text-foreground">Kết quả (với differential privacy noise)</span>
                  <Badge variant="outline" className="text-xs gap-1">
                    <CheckCircle2 className="w-3 h-3 text-[hsl(var(--success))]" />
                    18 nhóm sau k-anon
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
      </div>
    </div>
  );
};

export default BuyerSandboxDetail;
