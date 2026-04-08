import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Shield,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileText,
  Download,
  Plus,
  Eye,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const statCards = [
  { label: "Đồng ý đang hiệu lực", value: "24", icon: CheckCircle2, color: "text-[hsl(var(--success))]" },
  { label: "Sắp hết hạn (30 ngày)", value: "3", icon: Clock, color: "text-[hsl(var(--warning))]" },
  { label: "Đã thu hồi", value: "12", icon: AlertTriangle, color: "text-destructive" },
  { label: "Consent Receipts", value: "248", icon: FileText, color: "text-[hsl(var(--info))]" },
];

type ConsentStatus = "Hiệu lực" | "Hết hạn" | "Đã thu hồi";

interface ConsentRecord {
  id: string;
  code: string;
  service: string;
  purpose: string;
  dataScope: string;
  grantedDate: string;
  expiryDate: string;
  status: ConsentStatus;
}

const consents: ConsentRecord[] = [
  {
    id: "1",
    code: "CR-2026-04-0124",
    service: "Xác thực VNeID",
    purpose: "KYC khách hàng",
    dataScope: "CCCD, họ tên, DOB",
    grantedDate: "02/04/2026",
    expiryDate: "02/04/2027",
    status: "Hiệu lực",
  },
  {
    id: "2",
    code: "CR-2026-04-0118",
    service: "Mã số thuế cá nhân",
    purpose: "Xác minh khách hàng",
    dataScope: "MST, tình trạng",
    grantedDate: "28/03/2026",
    expiryDate: "28/03/2027",
    status: "Hiệu lực",
  },
  {
    id: "3",
    code: "CR-2026-03-0892",
    service: "Tra cứu BHXH",
    purpose: "Cho vay tiêu dùng",
    dataScope: "Quá trình đóng BHXH",
    grantedDate: "15/03/2026",
    expiryDate: "15/09/2026",
    status: "Hiệu lực",
  },
  {
    id: "4",
    code: "CR-2026-03-0721",
    service: "Hộ tịch điện tử",
    purpose: "Xác minh gia đình",
    dataScope: "Thông tin hộ khẩu",
    grantedDate: "10/03/2026",
    expiryDate: "10/03/2026",
    status: "Hết hạn",
  },
  {
    id: "5",
    code: "CR-2026-02-0412",
    service: "Dữ liệu tín dụng CIC",
    purpose: "Đánh giá rủi ro",
    dataScope: "Điểm tín dụng",
    grantedDate: "05/02/2026",
    expiryDate: "—",
    status: "Đã thu hồi",
  },
];

const statusColor: Record<ConsentStatus, string> = {
  "Hiệu lực": "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]",
  "Hết hạn": "bg-muted text-muted-foreground",
  "Đã thu hồi": "bg-destructive/10 text-destructive",
};

const BuyerPrivacy = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(consents);

  const handleRevoke = (id: string) => {
    setData((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: "Đã thu hồi" as ConsentStatus, expiryDate: "—" } : c
      )
    );
  };

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Title */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground italic">Quản lý đồng ý & Quyền riêng tư</h1>
              <p className="text-muted-foreground mt-1">
                Theo dõi, thu hồi và xuất consent receipts theo Nghị định 13/2023 và Luật BVDLCN 2025
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-1">
                <Download className="w-4 h-4" />
                Xuất Consent Log
              </Button>
              <Button size="sm" className="gap-1">
                <Plus className="w-4 h-4" />
                Tạo đồng ý mới
              </Button>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {statCards.map((card) => (
              <Card key={card.label} className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{card.label}</p>
                  <p className="text-2xl font-bold text-foreground mt-1">{card.value}</p>
                </div>
                <div className={`w-10 h-10 rounded-full bg-muted flex items-center justify-center ${card.color}`}>
                  <card.icon className="w-5 h-5" />
                </div>
              </Card>
            ))}
          </div>

          {/* Table */}
          <Card>
            <div className="px-5 py-4 border-b">
              <h2 className="font-semibold text-foreground">Dashboard minh bạch truy cập</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Mô hình Estonia Personal Data Usage Monitor — hiển thị đầy đủ: ai truy cập, mục đích, thời gian, dữ liệu nào, cơ sở pháp lý
              </p>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs uppercase">Mã đồng ý</TableHead>
                    <TableHead className="text-xs uppercase">Dịch vụ</TableHead>
                    <TableHead className="text-xs uppercase">Mục đích sử dụng</TableHead>
                    <TableHead className="text-xs uppercase">Phạm vi dữ liệu</TableHead>
                    <TableHead className="text-xs uppercase">Cấp ngày</TableHead>
                    <TableHead className="text-xs uppercase">Hết hạn</TableHead>
                    <TableHead className="text-xs uppercase">Trạng thái</TableHead>
                    <TableHead className="text-xs uppercase text-center">Hành động</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell className="font-mono text-sm text-[hsl(var(--info))]">{c.code}</TableCell>
                      <TableCell className="text-sm font-medium">{c.service}</TableCell>
                      <TableCell className="text-sm">{c.purpose}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{c.dataScope}</TableCell>
                      <TableCell className="text-sm">{c.grantedDate}</TableCell>
                      <TableCell className="text-sm">{c.expiryDate}</TableCell>
                      <TableCell>
                        <Badge className={`${statusColor[c.status]} border-0 text-xs`}>
                          {c.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-center gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => navigate(`/buyer/privacy/${c.id}`)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          {c.status === "Hiệu lực" && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-destructive text-xs h-8"
                              onClick={() => handleRevoke(c.id)}
                            >
                              Thu hồi
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default BuyerPrivacy;
