import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import {
  ArrowLeft,
  Database,
  CheckCircle2,
  Shield,
} from "lucide-react";

const plans = [
  { name: "Tiêu chuẩn", price: "5.000.000 đ", period: "/tháng", quota: "25.000 lượt/tháng", features: ["API access", "Email support", "SLA 99.5%"] },
  { name: "Doanh nghiệp", price: "18.000.000 đ", period: "/năm", quota: "100.000 lượt/tháng", features: ["API access", "Priority support 24/7", "SLA 99.9%", "IP whitelist", "Webhook"] },
  { name: "Premium", price: "45.000.000 đ", period: "/năm", quota: "Không giới hạn", features: ["Tất cả tính năng DN", "Dedicated support", "SLA 99.99%", "Custom integration"] },
];

const BuyerCatalogRegister = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialPlan = searchParams.get("plan") || "1";
  const [selectedPlan, setSelectedPlan] = useState(initialPlan);
  const [step, setStep] = useState(1);
  const [agreed, setAgreed] = useState(false);

  const serviceName = "Xác thực định danh công dân qua VNeID";
  const provider = "Cục Cảnh sát QLHC về TTXH";

  return (
    <div className="flex min-h-screen bg-muted/30">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6">
            <Button variant="ghost" size="sm" onClick={() => navigate(`/buyer/catalog/${id}`)}>
              <ArrowLeft className="h-4 w-4 mr-1" />
              Chi tiết dịch vụ
            </Button>
            <span className="text-muted-foreground">/</span>
            <span className="text-sm text-muted-foreground">Đăng ký</span>
          </div>

          <h1 className="text-xl font-bold text-foreground mb-1">Đăng ký dịch vụ</h1>
          <p className="text-sm text-muted-foreground mb-6">Hoàn tất đăng ký để bắt đầu sử dụng dịch vụ</p>

          {/* Steps indicator */}
          <div className="flex items-center gap-4 mb-6">
            {["Chọn gói", "Xác nhận & Thanh toán"].map((label, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  step > i + 1 ? "bg-[hsl(var(--success))] text-background" :
                  step === i + 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  {step > i + 1 ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
                </div>
                <span className={`text-sm ${step === i + 1 ? "font-semibold text-foreground" : "text-muted-foreground"}`}>{label}</span>
                {i < 1 && <Separator className="w-8" />}
              </div>
            ))}
          </div>

          {/* Service info card */}
          <Card className="p-4 mb-6 bg-muted/50">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Database className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">{serviceName}</p>
                <p className="text-xs text-muted-foreground">{provider} · {id}</p>
              </div>
            </div>
          </Card>

          {/* Step 1: Choose plan */}
          {step === 1 && (
            <div className="space-y-4">
              <RadioGroup value={selectedPlan} onValueChange={setSelectedPlan}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {plans.map((plan, i) => (
                    <Card
                      key={i}
                      className={`p-5 cursor-pointer transition-all ${
                        selectedPlan === String(i) ? "ring-2 ring-primary" : ""
                      }`}
                      onClick={() => setSelectedPlan(String(i))}
                    >
                      <label className="cursor-pointer">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-foreground">{plan.name}</h4>
                          <RadioGroupItem value={String(i)} />
                        </div>
                        <p className="text-2xl font-bold text-primary">{plan.price}<span className="text-sm font-normal text-muted-foreground">{plan.period}</span></p>
                        <p className="text-xs text-muted-foreground mt-1 mb-4">Hạn mức: {plan.quota}</p>
                        <ul className="space-y-2">
                          {plan.features.map((f) => (
                            <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="h-3.5 w-3.5 text-[hsl(var(--success))]" />
                              {f}
                            </li>
                          ))}
                        </ul>
                      </label>
                    </Card>
                  ))}
                </div>
              </RadioGroup>

              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Tự động gia hạn</p>
                  <p className="text-xs text-muted-foreground">Tự động gia hạn khi hết chu kỳ thanh toán</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex justify-end">
                <Button onClick={() => setStep(2)}>Tiếp tục</Button>
              </div>
            </div>
          )}

          {/* Step 2: Confirm */}
          {step === 2 && (
            <div className="space-y-4">
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Thông tin đăng ký</h3>
                <div className="space-y-3">
                  {[
                    { label: "Dịch vụ", value: serviceName },
                    { label: "Nhà cung cấp", value: provider },
                    { label: "Gói dịch vụ", value: plans[Number(selectedPlan)].name },
                    { label: "Hạn mức", value: plans[Number(selectedPlan)].quota },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between py-2 border-b border-border/50">
                      <span className="text-sm text-muted-foreground">{row.label}</span>
                      <span className="text-sm font-medium text-foreground">{row.value}</span>
                    </div>
                  ))}
                  <div className="flex justify-between py-2">
                    <span className="text-sm font-semibold text-foreground">Tổng thanh toán</span>
                    <span className="text-lg font-bold text-primary">
                      {plans[Number(selectedPlan)].price}<span className="text-sm font-normal text-muted-foreground">{plans[Number(selectedPlan)].period}</span>
                    </span>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-[hsl(var(--info))]/5 border-[hsl(var(--info))]/20">
                <div className="flex items-start gap-2">
                  <Shield className="h-4 w-4 text-[hsl(var(--info))] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Cam kết bảo mật</p>
                    <p className="text-xs text-muted-foreground">Dữ liệu được mã hóa end-to-end. Tuân thủ Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân.</p>
                  </div>
                </div>
              </Card>

              <div className="flex items-start gap-2">
                <Checkbox id="agree" checked={agreed} onCheckedChange={(v) => setAgreed(v as boolean)} />
                <label htmlFor="agree" className="text-sm text-muted-foreground cursor-pointer">
                  Tôi đã đọc và đồng ý với <span className="text-primary underline">Điều khoản sử dụng</span> và <span className="text-primary underline">Chính sách bảo mật</span> của dịch vụ này.
                </label>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setStep(1)}>Quay lại</Button>
                <Button disabled={!agreed} onClick={() => navigate("/buyer/subscriptions")}>
                  <CheckCircle2 className="h-4 w-4 mr-1" />
                  Xác nhận đăng ký
                </Button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default BuyerCatalogRegister;
