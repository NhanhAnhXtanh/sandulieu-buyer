import { useParams, useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Shield,
  CheckCircle2,
  Clock,
  FileText,
  Download,
  AlertTriangle,
  Building2,
  Eye,
  Lock,
  Scale,
} from "lucide-react";
import { useState } from "react";

const consentData = {
  code: "CR-2026-04-0124",
  service: "Xác thực VNeID",
  serviceCode: "DV-DC-001",
  provider: "Cục Cảnh sát QLHC về TTXH",
  providerOrg: "Bộ Công an Việt Nam",
  purpose: "KYC khách hàng – Xác minh danh tính công dân phục vụ mở tài khoản tài chính",
  legalBasis: "Nghị định 13/2023/NĐ-CP, Điều 11 – Luật BVDLCN 2025",
  dataScope: [
    { field: "CCCD số", type: "Định danh", masked: true },
    { field: "Họ và tên", type: "Cá nhân", masked: false },
    { field: "Ngày sinh", type: "Cá nhân", masked: false },
    { field: "Địa chỉ thường trú", type: "Cá nhân", masked: true },
    { field: "Ảnh chân dung", type: "Sinh trắc học", masked: true },
  ],
  grantedDate: "02/04/2026 14:32",
  expiryDate: "02/04/2027 14:32",
  status: "Hiệu lực" as const,
  consentMethod: "Chữ ký số qua VNeID App",
  retentionPolicy: "Xóa sau 30 ngày kể từ khi hết hạn hợp đồng",
  transferPolicy: "Không chuyển tiếp cho bên thứ ba",
};

const accessLog = [
  { time: "05/04/2026 14:35", action: "Truy vấn xác thực", actor: "API Gateway", result: "Thành công", records: 1 },
  { time: "05/04/2026 10:12", action: "Truy vấn xác thực", actor: "API Gateway", result: "Thành công", records: 1 },
  { time: "04/04/2026 16:45", action: "Truy vấn xác thực", actor: "API Gateway", result: "Thành công", records: 3 },
  { time: "03/04/2026 09:20", action: "Batch verification", actor: "Batch Service", result: "Thành công", records: 50 },
  { time: "02/04/2026 14:32", action: "Cấp consent", actor: "Nguyễn Văn An", result: "Đồng ý", records: 0 },
];

const timeline = [
  { time: "02/04/2026 14:32", title: "Consent được cấp", desc: "Ký số qua VNeID App", color: "text-[hsl(var(--success))]" },
  { time: "02/04/2026 14:33", title: "Consent Receipt tạo", desc: "CR-2026-04-0124 · JSON + PDF", color: "text-[hsl(var(--info))]" },
  { time: "02/04/2026 14:34", title: "Ghi NDAChain", desc: "Block #482910 · Hash: 0x7a3f…", color: "text-[hsl(var(--success))]" },
  { time: "02/04/2026 14:35", title: "API Key cấp phát", desc: "Quyền truy cập active", color: "text-[hsl(var(--success))]" },
];

const BuyerPrivacyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<string>(consentData.status);

  const handleRevoke = () => {
    if (confirm("Bạn có chắc muốn thu hồi đồng ý này? API sẽ ngừng hoạt động ngay lập tức.")) {
      setStatus("Đã thu hồi");
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Back */}
          <button
            onClick={() => navigate("/buyer/privacy")}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại Quản lý đồng ý
          </button>

          {/* Header */}
          <Card className="p-5 bg-[hsl(var(--primary))] text-primary-foreground mb-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs opacity-80 font-mono">{consentData.code}</span>
                    <Badge className={`border-0 text-xs ${
                      status === "Hiệu lực"
                        ? "bg-[hsl(var(--success))] text-white"
                        : "bg-destructive text-white"
                    }`}>
                      {status}
                    </Badge>
                  </div>
                  <h1 className="text-xl font-bold">Đồng ý sử dụng: {consentData.service}</h1>
                  <p className="text-sm opacity-70 mt-1">
                    {consentData.serviceCode} · {consentData.provider} · Cấp {consentData.grantedDate}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-1 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  <Download className="w-4 h-4" />
                  Tải Receipt
                </Button>
                {status === "Hiệu lực" && (
                  <Button variant="destructive" size="sm" onClick={handleRevoke}>
                    Thu hồi đồng ý
                  </Button>
                )}
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left */}
            <div className="lg:col-span-2 space-y-6">
              {/* Consent Details */}
              <Card className="p-5">
                <h2 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                  <FileText className="w-4 h-4" />
                  Chi tiết đồng ý
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">Mục đích sử dụng</p>
                    <p className="text-foreground mt-0.5">{consentData.purpose}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Cơ sở pháp lý</p>
                    <p className="text-foreground mt-0.5">{consentData.legalBasis}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Phương thức đồng ý</p>
                    <p className="text-foreground mt-0.5">{consentData.consentMethod}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Thời hạn</p>
                    <p className="text-foreground mt-0.5">{consentData.grantedDate} → {consentData.expiryDate}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Chính sách lưu trữ</p>
                    <p className="text-foreground mt-0.5">{consentData.retentionPolicy}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Chính sách chuyển giao</p>
                    <p className="text-foreground mt-0.5">{consentData.transferPolicy}</p>
                  </div>
                </div>
              </Card>

              {/* Data Scope */}
              <Card className="p-5">
                <h2 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                  <Lock className="w-4 h-4" />
                  Phạm vi dữ liệu được đồng ý
                </h2>
                <div className="space-y-2">
                  {consentData.dataScope.map((d) => (
                    <div key={d.field} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-muted flex items-center justify-center">
                          <Eye className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground text-sm">{d.field}</p>
                          <p className="text-xs text-muted-foreground">{d.type}</p>
                        </div>
                      </div>
                      {d.masked ? (
                        <Badge className="bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))] border-0 text-xs">
                          Đã mask
                        </Badge>
                      ) : (
                        <Badge className="bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-0 text-xs">
                          Truy cập đầy đủ
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </Card>

              {/* Access Log */}
              <Card className="p-5">
                <h2 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                  <Eye className="w-4 h-4" />
                  Nhật ký truy cập dữ liệu
                </h2>
                <div className="space-y-3">
                  {accessLog.map((log, i) => (
                    <div key={i} className="flex items-center gap-4 p-3 border rounded-lg">
                      <div className="w-8 h-8 rounded-full bg-[hsl(var(--info))]/10 flex items-center justify-center shrink-0">
                        <Eye className="w-4 h-4 text-[hsl(var(--info))]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground text-sm">{log.action}</p>
                        <p className="text-xs text-muted-foreground">
                          {log.time} · {log.actor}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <Badge className="bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-0 text-xs">
                          {log.result}
                        </Badge>
                        {log.records > 0 && (
                          <p className="text-xs text-muted-foreground mt-0.5">{log.records} bản ghi</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Provider */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                  <Building2 className="w-4 h-4" />
                  Nhà cung cấp dữ liệu
                </h3>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--primary))] flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{consentData.provider}</p>
                    <p className="text-xs text-muted-foreground">{consentData.providerOrg}</p>
                  </div>
                </div>
                <Badge className="bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))] border-[hsl(var(--warning))]/30 text-xs">
                  CQNN cung cấp DL chính thống
                </Badge>
              </Card>

              {/* Consent Timeline */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                  <Clock className="w-4 h-4" />
                  Lịch sử consent
                </h3>
                <div className="space-y-4">
                  {timeline.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className={`w-4 h-4 ${item.color} shrink-0 mt-0.5`} />
                      <div>
                        <p className="font-medium text-foreground text-sm">{item.title}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                        <p className="text-xs text-muted-foreground">{item.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Legal */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                  <Scale className="w-4 h-4" />
                  Quyền của chủ thể dữ liệu
                </h3>
                <div className="space-y-2">
                  {[
                    "Quyền thu hồi đồng ý",
                    "Quyền yêu cầu xoá dữ liệu",
                    "Quyền truy cập dữ liệu",
                    "Quyền chỉnh sửa dữ liệu",
                    "Quyền hạn chế xử lý",
                    "Quyền khiếu nại",
                  ].map((right) => (
                    <div key={right} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-[hsl(var(--success))] shrink-0" />
                      <span className="text-foreground">{right}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Actions */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Thao tác</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start text-sm gap-2">
                    <Download className="w-4 h-4" />
                    Tải Consent Receipt (JSON)
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-sm gap-2">
                    <Download className="w-4 h-4" />
                    Tải Consent Receipt (PDF)
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-sm gap-2">
                    <FileText className="w-4 h-4" />
                    Xem trên NDAChain
                  </Button>
                  {status === "Hiệu lực" && (
                    <Button
                      variant="destructive"
                      className="w-full text-sm gap-2"
                      onClick={handleRevoke}
                    >
                      <AlertTriangle className="w-4 h-4" />
                      Thu hồi đồng ý
                    </Button>
                  )}
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerPrivacyDetail;
