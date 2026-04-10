import { useState } from "react";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Download, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { toast } from "sonner";

const transactionRecon = [
  { period: "01/04 - 07/04/2026", service: "VNeID Verification", totalCalls: 12450, successCalls: 12380, failedCalls: 70, totalCost: "2.228.400 đ", status: "matched" },
  { period: "01/04 - 07/04/2026", service: "Tax Lookup Service", totalCalls: 3200, successCalls: 3195, failedCalls: 5, totalCost: "798.750 đ", status: "matched" },
  { period: "01/04 - 07/04/2026", service: "BHXH Data Query", totalCalls: 850, successCalls: 845, failedCalls: 5, totalCost: "422.500 đ", status: "pending" },
  { period: "25/03 - 31/03/2026", service: "VNeID Verification", totalCalls: 11200, successCalls: 11150, failedCalls: 50, totalCost: "2.007.000 đ", status: "matched" },
  { period: "25/03 - 31/03/2026", service: "Traffic Realtime", totalCalls: 5600, successCalls: 5520, failedCalls: 80, totalCost: "1.656.000 đ", status: "dispute" },
];

const paymentRecon = [
  { id: "PAY-2026-041", date: "05/04/2026", desc: "Phí dịch vụ DV-DC-001 tháng 03/2026", amount: "18.000.000 đ", method: "Chuyển khoản", invoice: "HD-2026-001", status: "confirmed" },
  { id: "PAY-2026-040", date: "01/04/2026", desc: "Phí dịch vụ DV-TC-118 Q1/2026", amount: "9.500.000 đ", method: "Thẻ Visa", invoice: "HD-2026-002", status: "confirmed" },
  { id: "PAY-2026-039", date: "28/03/2026", desc: "Phí sandbox SBX-2026-04-0142", amount: "2.500.000 đ", method: "Ví", invoice: "—", status: "pending" },
  { id: "PAY-2026-035", date: "15/03/2026", desc: "Đặt cọc AUC-2026-0401", amount: "100.000.000 đ", method: "Ví", invoice: "—", status: "refunded" },
];

const reconStatusConfig: Record<string, { label: string; icon: any; className: string }> = {
  matched: { label: "Khớp", icon: CheckCircle2, className: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-[hsl(var(--success))]/30" },
  pending: { label: "Chờ đối soát", icon: AlertTriangle, className: "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))] border-[hsl(var(--warning))]/30" },
  dispute: { label: "Sai lệch", icon: XCircle, className: "bg-destructive/10 text-destructive border-destructive/30" },
  confirmed: { label: "Xác nhận", icon: CheckCircle2, className: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-[hsl(var(--success))]/30" },
  refunded: { label: "Đã hoàn", icon: CheckCircle2, className: "bg-[hsl(var(--info))]/10 text-[hsl(var(--info))] border-[hsl(var(--info))]/30" },
};

const BuyerReconciliation = () => {
  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Đối soát giao dịch & Thanh toán</h1>
              <p className="text-muted-foreground mt-1">Kiểm tra, đối chiếu giao dịch và thanh toán với nhà cung cấp</p>
            </div>
            <Button variant="outline" className="gap-2" onClick={() => toast.success("Đã xuất báo cáo đối soát")}>
              <Download className="w-4 h-4" /> Xuất báo cáo
            </Button>
          </div>

          <div className="grid grid-cols-4 gap-4 mb-6">
            <Card className="p-4">
              <p className="text-xs text-muted-foreground">Tổng đối soát GD</p>
              <p className="text-2xl font-bold text-foreground mt-1">{transactionRecon.length}</p>
            </Card>
            <Card className="p-4">
              <p className="text-xs text-muted-foreground">Đã khớp</p>
              <p className="text-2xl font-bold text-[hsl(var(--success))] mt-1">{transactionRecon.filter(t => t.status === "matched").length}</p>
            </Card>
            <Card className="p-4">
              <p className="text-xs text-muted-foreground">Sai lệch</p>
              <p className="text-2xl font-bold text-destructive mt-1">{transactionRecon.filter(t => t.status === "dispute").length}</p>
            </Card>
            <Card className="p-4">
              <p className="text-xs text-muted-foreground">Tổng thanh toán</p>
              <p className="text-2xl font-bold text-foreground mt-1">130.000.000 đ</p>
            </Card>
          </div>

          <Tabs defaultValue="transaction">
            <TabsList className="mb-4">
              <TabsTrigger value="transaction">Đối soát giao dịch</TabsTrigger>
              <TabsTrigger value="payment">Đối soát thanh toán</TabsTrigger>
            </TabsList>

            <TabsContent value="transaction">
              <Card>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Kỳ</TableHead>
                      <TableHead>Dịch vụ</TableHead>
                      <TableHead>Tổng lượt gọi</TableHead>
                      <TableHead>Thành công</TableHead>
                      <TableHead>Thất bại</TableHead>
                      <TableHead>Chi phí</TableHead>
                      <TableHead>Trạng thái</TableHead>
                      <TableHead>Thao tác</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactionRecon.map((item, i) => {
                      const sc = reconStatusConfig[item.status];
                      return (
                        <TableRow key={i}>
                          <TableCell className="text-sm text-muted-foreground">{item.period}</TableCell>
                          <TableCell className="font-medium text-foreground">{item.service}</TableCell>
                          <TableCell className="text-sm text-foreground">{item.totalCalls.toLocaleString("vi-VN")}</TableCell>
                          <TableCell className="text-sm text-[hsl(var(--success))]">{item.successCalls.toLocaleString("vi-VN")}</TableCell>
                          <TableCell className="text-sm text-destructive">{item.failedCalls}</TableCell>
                          <TableCell className="text-sm font-medium text-foreground">{item.totalCost}</TableCell>
                          <TableCell><Badge variant="outline" className={sc.className}><sc.icon className="w-3 h-3 mr-1" />{sc.label}</Badge></TableCell>
                          <TableCell>
                            {item.status === "dispute" && (
                              <Button variant="outline" size="sm" onClick={() => toast.info("Gửi yêu cầu xử lý sai lệch")}>Khiếu nại</Button>
                            )}
                            {item.status === "pending" && (
                              <Button variant="outline" size="sm" onClick={() => toast.success("Đã xác nhận đối soát")}>Xác nhận</Button>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            <TabsContent value="payment">
              <Card>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Mã thanh toán</TableHead>
                      <TableHead>Ngày</TableHead>
                      <TableHead>Mô tả</TableHead>
                      <TableHead>Số tiền</TableHead>
                      <TableHead>Phương thức</TableHead>
                      <TableHead>Hóa đơn</TableHead>
                      <TableHead>Trạng thái</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paymentRecon.map((item) => {
                      const sc = reconStatusConfig[item.status];
                      return (
                        <TableRow key={item.id}>
                          <TableCell className="font-mono text-xs text-muted-foreground">{item.id}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">{item.date}</TableCell>
                          <TableCell className="font-medium text-foreground text-sm">{item.desc}</TableCell>
                          <TableCell className="font-semibold text-foreground">{item.amount}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">{item.method}</TableCell>
                          <TableCell className="font-mono text-xs text-muted-foreground">{item.invoice}</TableCell>
                          <TableCell><Badge variant="outline" className={sc.className}><sc.icon className="w-3 h-3 mr-1" />{sc.label}</Badge></TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
};

export default BuyerReconciliation;
