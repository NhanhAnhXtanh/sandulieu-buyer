import { useNavigate } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import {
  ArrowLeft,
  Search,
  Database,
  CheckCircle2,
  Star,
  Shield,
  Zap,
} from "lucide-react";
import { useState } from "react";

const availableServices = [
  {
    id: "DV-YT-023",
    name: "Cơ sở dữ liệu y tế quốc gia",
    provider: "Bộ Y tế",
    category: "Y tế",
    plans: [
      { name: "Tiêu chuẩn", price: "8.000.000 đ", quota: "30.000 lượt/tháng", period: "12 tháng" },
      { name: "Doanh nghiệp", price: "22.000.000 đ", quota: "150.000 lượt/tháng", period: "12 tháng" },
    ],
    rating: 4.8,
    sla: "99.9%",
    latency: "85ms",
  },
  {
    id: "DV-NNA-015",
    name: "Dữ liệu xuất nhập khẩu",
    provider: "Tổng cục Hải quan",
    category: "Thương mại",
    plans: [
      { name: "Tiêu chuẩn", price: "6.500.000 đ", quota: "20.000 lượt/tháng", period: "12 tháng" },
      { name: "Doanh nghiệp", price: "18.000.000 đ", quota: "100.000 lượt/tháng", period: "12 tháng" },
    ],
    rating: 4.6,
    sla: "99.5%",
    latency: "110ms",
  },
  {
    id: "DV-ĐĐ-088",
    name: "Bản đồ địa chính số",
    provider: "Bộ TN&MT",
    category: "Địa lý",
    plans: [
      { name: "Tiêu chuẩn", price: "12.000.000 đ", quota: "50.000 lượt/tháng", period: "12 tháng" },
      { name: "Doanh nghiệp", price: "35.000.000 đ", quota: "Không giới hạn", period: "12 tháng" },
    ],
    rating: 4.7,
    sla: "99.8%",
    latency: "150ms",
  },
  {
    id: "DV-TC-200",
    name: "Xếp hạng tín dụng doanh nghiệp",
    provider: "CIC - Trung tâm Tín dụng",
    category: "Tài chính",
    plans: [
      { name: "Tiêu chuẩn", price: "15.000.000 đ", quota: "10.000 lượt/tháng", period: "12 tháng" },
      { name: "Premium", price: "45.000.000 đ", quota: "80.000 lượt/tháng", period: "12 tháng" },
    ],
    rating: 4.9,
    sla: "99.9%",
    latency: "200ms",
  },
];

const BuyerSubscriptionNew = () => {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string>("0");
  const [step, setStep] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = availableServices.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.provider.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentService = availableServices.find((s) => s.id === selectedService);

  return (
    <div className="flex min-h-screen bg-muted/30">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6">
            <Button variant="ghost" size="sm" onClick={() => navigate("/buyer/subscriptions")}>
              <ArrowLeft className="h-4 w-4 mr-1" />
              Dịch vụ đã đăng ký
            </Button>
            <span className="text-muted-foreground">/</span>
            <span className="text-sm text-muted-foreground">Đăng ký mới</span>
          </div>

          <h1 className="text-xl font-bold text-foreground mb-1">Đăng ký dịch vụ mới</h1>
          <p className="text-sm text-muted-foreground mb-6">Chọn dịch vụ dữ liệu và gói phù hợp với nhu cầu của bạn</p>

          {/* Steps */}
          <div className="flex items-center gap-4 mb-6">
            {["Chọn dịch vụ", "Chọn gói", "Xác nhận"].map((label, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  step > i + 1 ? "bg-[hsl(var(--success))] text-[hsl(var(--success-foreground,var(--background)))]" :
                  step === i + 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  {step > i + 1 ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
                </div>
                <span className={`text-sm ${step === i + 1 ? "font-semibold text-foreground" : "text-muted-foreground"}`}>{label}</span>
                {i < 2 && <Separator className="w-8" />}
              </div>
            ))}
          </div>

          {/* Step 1: Select Service */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Tìm kiếm dịch vụ..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filtered.map((service) => (
                  <Card
                    key={service.id}
                    className={`p-5 cursor-pointer transition-all hover:shadow-md ${
                      selectedService === service.id ? "ring-2 ring-primary" : ""
                    }`}
                    onClick={() => setSelectedService(service.id)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Database className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-muted-foreground">{service.id}</span>
                          <Badge variant="secondary" className="text-xs">{service.category}</Badge>
                        </div>
                        <h3 className="font-semibold text-foreground">{service.name}</h3>
                        <p className="text-xs text-muted-foreground">{service.provider}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3 text-[hsl(var(--warning))]" /> {service.rating}
                          </span>
                          <span className="flex items-center gap-1">
                            <Shield className="h-3 w-3" /> SLA {service.sla}
                          </span>
                          <span className="flex items-center gap-1">
                            <Zap className="h-3 w-3" /> {service.latency}
                          </span>
                        </div>
                      </div>
                      {selectedService === service.id && (
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                      )}
                    </div>
                  </Card>
                ))}
              </div>
              <div className="flex justify-end">
                <Button disabled={!selectedService} onClick={() => setStep(2)}>
                  Tiếp tục
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Select Plan */}
          {step === 2 && currentService && (
            <div className="space-y-4 max-w-2xl">
              <Card className="p-4 bg-muted/50">
                <div className="flex items-center gap-3">
                  <Database className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-semibold text-foreground">{currentService.name}</p>
                    <p className="text-xs text-muted-foreground">{currentService.provider}</p>
                  </div>
                </div>
              </Card>

              <h3 className="font-semibold text-foreground">Chọn gói dịch vụ</h3>
              <RadioGroup value={selectedPlan} onValueChange={setSelectedPlan}>
                {currentService.plans.map((plan, i) => (
                  <Card key={i} className={`p-5 cursor-pointer ${selectedPlan === String(i) ? "ring-2 ring-primary" : ""}`}>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <RadioGroupItem value={String(i)} className="mt-1" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-foreground">{plan.name}</h4>
                          <p className="font-bold text-foreground">{plan.price}</p>
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span>Hạn mức: {plan.quota}</span>
                          <span>Chu kỳ: {plan.period}</span>
                        </div>
                      </div>
                    </label>
                  </Card>
                ))}
              </RadioGroup>

              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Tự động gia hạn</p>
                  <p className="text-xs text-muted-foreground">Tự động gia hạn khi hết chu kỳ</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setStep(1)}>Quay lại</Button>
                <Button onClick={() => setStep(3)}>Tiếp tục</Button>
              </div>
            </div>
          )}

          {/* Step 3: Confirm */}
          {step === 3 && currentService && (
            <div className="space-y-4 max-w-2xl">
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Xác nhận đăng ký</h3>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-sm text-muted-foreground">Dịch vụ</span>
                    <span className="text-sm font-medium text-foreground">{currentService.name}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-sm text-muted-foreground">Nhà cung cấp</span>
                    <span className="text-sm font-medium text-foreground">{currentService.provider}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-sm text-muted-foreground">Gói</span>
                    <span className="text-sm font-medium text-foreground">{currentService.plans[Number(selectedPlan)].name}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-sm text-muted-foreground">Hạn mức</span>
                    <span className="text-sm font-medium text-foreground">{currentService.plans[Number(selectedPlan)].quota}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-sm text-muted-foreground">Chu kỳ</span>
                    <span className="text-sm font-medium text-foreground">{currentService.plans[Number(selectedPlan)].period}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-sm font-semibold text-foreground">Tổng thanh toán</span>
                    <span className="text-lg font-bold text-primary">{currentService.plans[Number(selectedPlan)].price}</span>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-[hsl(var(--info))]/5 border-[hsl(var(--info))]/20">
                <div className="flex items-start gap-2">
                  <Shield className="h-4 w-4 text-[hsl(var(--info))] mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Cam kết bảo mật</p>
                    <p className="text-xs text-muted-foreground">Dữ liệu được mã hóa end-to-end. Tuân thủ quy định bảo vệ dữ liệu quốc gia.</p>
                  </div>
                </div>
              </Card>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setStep(2)}>Quay lại</Button>
                <Button onClick={() => navigate("/buyer/subscriptions")}>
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

export default BuyerSubscriptionNew;
