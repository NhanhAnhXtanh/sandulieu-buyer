import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Shield, Smartphone, QrCode, CheckCircle2, Loader2, ArrowLeft, Eye, ArrowRight, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

const loginSteps = [
  { title: "Mở ứng dụng VNeID", desc: "Mở ứng dụng VNeID trên điện thoại của bạn" },
  { title: "Quét mã QR", desc: "Sử dụng VNeID để quét mã QR bên dưới" },
  { title: "Xác nhận trên VNeID", desc: "Xác nhận yêu cầu đăng nhập trên ứng dụng VNeID" },
  { title: "Đăng nhập thành công", desc: "Đã xác thực thành công qua VNeID" },
];

// Mock VNeID profile to share
const sharedFields = [
  { label: "Họ và tên", value: "Nguyễn Văn A" },
  { label: "Số định danh cá nhân", value: "079xxxxxxxxx" },
  { label: "Ngày sinh", value: "01/01/1990" },
  { label: "Giới tính", value: "Nam" },
  { label: "Quốc tịch", value: "Việt Nam" },
  { label: "Địa chỉ thường trú", value: "Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh" },
  { label: "Số điện thoại", value: "09xx xxx xxx" },
  { label: "Email", value: "nguyenvana@example.com" },
];

const VNeIDLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { mode?: string; skipLogin?: boolean } | null;
  const isRegisterMode = state?.mode === "register";
  const skipLogin = !!state?.skipLogin;

  // Register flow phases: "login" -> "verifying" -> "consent" -> "done"
  const [regPhase, setRegPhase] = useState<"login" | "verifying" | "consent" | "done">(skipLogin ? "consent" : "login");
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [agree, setAgree] = useState(false);

  // Original login flow
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleNext = () => {
    if (currentStep < loginSteps.length - 1) {
      setLoading(true);
      setTimeout(() => {
        setCurrentStep((s) => s + 1);
        setLoading(false);
      }, 1500);
    } else {
      navigate("/");
    }
  };

  const handleVneidLogin = () => {
    if (!credentials.username || !credentials.password) {
      toast.error("Vui lòng nhập tài khoản và mật khẩu VNeID");
      return;
    }
    setRegPhase("verifying");
    setTimeout(() => {
      setRegPhase("consent");
      toast.success("Đăng nhập VNeID thành công");
    }, 1500);
  };

  const handleConsent = () => {
    if (!agree) {
      toast.error("Vui lòng đồng ý chia sẻ thông tin để tiếp tục");
      return;
    }
    setRegPhase("done");
    setTimeout(() => {
      toast.success("Đăng ký thành công! Đang đăng nhập...");
      navigate("/buyer/dashboard");
    }, 1200);
  };

  // ============ REGISTER MODE ============
  if (isRegisterMode) {
    const phaseIndex = { login: 0, verifying: 1, consent: 1, done: 2 }[regPhase];
    const phaseSteps = ["Đăng nhập VNeID", "Đồng ý chia sẻ", "Hoàn tất"];

    return (
      <div className="min-h-screen bg-navy-gradient flex items-center justify-center p-6">
        <div className="w-full max-w-lg">
          <button onClick={() => navigate("/register")} className="flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground mb-6 text-sm">
            <ArrowLeft className="w-4 h-4" />
            Quay lại đăng ký
          </button>

          <div className="text-center mb-6">
            <div className="w-14 h-14 rounded-full border-2 border-gold flex items-center justify-center mx-auto mb-3">
              <Shield className="w-7 h-7 text-gold" />
            </div>
            <h1 className="text-2xl font-bold text-primary-foreground">Đăng ký qua VNeID</h1>
            <p className="text-sm text-primary-foreground/60 mt-1">Xác thực danh tính điện tử quốc gia</p>
          </div>

          {/* Phase indicator */}
          <div className="flex items-center justify-center gap-2 mb-6">
            {phaseSteps.map((label, i) => (
              <div key={label} className="flex items-center gap-2">
                <div className={`px-3 h-8 rounded-full flex items-center gap-1.5 text-xs font-bold transition-colors ${
                  i < phaseIndex ? "bg-success text-primary-foreground" :
                  i === phaseIndex ? "bg-gold text-foreground" :
                  "bg-navy-light text-primary-foreground/50"
                }`}>
                  {i < phaseIndex ? <CheckCircle2 className="w-3.5 h-3.5" /> : <span>{i + 1}</span>}
                  <span>{label}</span>
                </div>
                {i < phaseSteps.length - 1 && (
                  <div className={`w-6 h-0.5 ${i < phaseIndex ? "bg-success" : "bg-navy-light"}`} />
                )}
              </div>
            ))}
          </div>

          <Card className="border-0 shadow-xl animate-fade-in">
            <CardContent className="p-6 space-y-5">
              {regPhase === "login" && (
                <>
                  <div className="text-center">
                    <h2 className="text-lg font-semibold text-foreground">Đăng nhập VNeID</h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      Sử dụng tài khoản VNeID của Bộ Công An để xác thực
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <Label>Số định danh cá nhân / Số điện thoại</Label>
                      <Input
                        placeholder="079xxxxxxxxx"
                        value={credentials.username}
                        onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Mật khẩu VNeID</Label>
                      <Input
                        type="password"
                        placeholder="••••••••"
                        value={credentials.password}
                        onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                      />
                    </div>
                  </div>

                  <Button onClick={handleVneidLogin} className="w-full h-11 bg-info hover:bg-info/90">
                    Đăng nhập
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    Hệ thống chỉ tiếp nhận thông tin sau khi bạn xác nhận chia sẻ.
                  </p>
                </>
              )}

              {regPhase === "verifying" && (
                <div className="py-8 text-center space-y-4">
                  <Loader2 className="w-12 h-12 text-info animate-spin mx-auto" />
                  <p className="text-sm text-muted-foreground">Đang xác thực với hệ thống VNeID...</p>
                </div>
              )}

              {regPhase === "consent" && (
                <>
                  <div className="text-center">
                    <div className="w-14 h-14 rounded-full bg-info/10 flex items-center justify-center mx-auto mb-2">
                      <ShieldCheck className="w-7 h-7 text-info" />
                    </div>
                    <h2 className="text-lg font-semibold text-foreground">Đồng ý chia sẻ thông tin VNeID</h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      Sàn Dữ liệu Quốc gia yêu cầu truy cập các thông tin sau từ tài khoản VNeID của bạn để hoàn tất đăng ký:
                    </p>
                  </div>

                  <div className="rounded-lg border border-border bg-muted/30 divide-y divide-border">
                    {sharedFields.map((f) => (
                      <div key={f.label} className="flex items-start justify-between gap-3 px-4 py-2.5 text-sm">
                        <span className="text-muted-foreground">{f.label}</span>
                        <span className="font-medium text-foreground text-right">{f.value}</span>
                      </div>
                    ))}
                  </div>

                  <label className="flex items-start gap-2.5 cursor-pointer rounded-lg border border-border p-3 hover:bg-muted/30">
                    <Checkbox
                      checked={agree}
                      onCheckedChange={(v) => setAgree(Boolean(v))}
                      className="mt-0.5"
                    />
                    <span className="text-sm text-foreground leading-relaxed">
                      Tôi đồng ý chia sẻ các thông tin nêu trên từ tài khoản VNeID cho Sàn Dữ liệu Quốc gia
                      để phục vụ việc đăng ký, định danh và sử dụng dịch vụ.
                    </span>
                  </label>

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => navigate("/register")}
                    >
                      Từ chối
                    </Button>
                    <Button
                      onClick={handleConsent}
                      className="flex-1 bg-info hover:bg-info/90"
                    >
                      Đồng ý & Tiếp tục
                    </Button>
                  </div>
                </>
              )}

              {regPhase === "done" && (
                <div className="py-8 text-center space-y-4">
                  <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-12 h-12 text-success" />
                  </div>
                  <h2 className="text-lg font-semibold text-foreground">Đăng ký thành công</h2>
                  <p className="text-sm text-muted-foreground">Đang đăng nhập vào hệ thống...</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // ============ LOGIN MODE (original) ============
  return (
    <div className="min-h-screen bg-navy-gradient flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <button onClick={() => navigate("/login")} className="flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground mb-8 text-sm">
          <ArrowLeft className="w-4 h-4" />
          Quay lại đăng nhập
        </button>

        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full border-2 border-gold flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-gold" />
          </div>
          <h1 className="text-2xl font-bold text-primary-foreground">Đăng nhập bằng VNeID</h1>
          <p className="text-sm text-primary-foreground/60 mt-2">Xác thực danh tính điện tử quốc gia</p>
        </div>

        {/* Steps */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {loginSteps.map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                i < currentStep ? "bg-success text-primary-foreground" :
                i === currentStep ? "bg-gold text-foreground" :
                "bg-navy-light text-primary-foreground/50"
              }`}>
                {i < currentStep ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
              </div>
              {i < loginSteps.length - 1 && (
                <div className={`w-8 h-0.5 ${i < currentStep ? "bg-success" : "bg-navy-light"}`} />
              )}
            </div>
          ))}
        </div>

        <Card className="border-0 shadow-xl">
          <CardContent className="p-8 text-center space-y-6">
            <h2 className="text-lg font-semibold text-foreground">{loginSteps[currentStep].title}</h2>
            <p className="text-sm text-muted-foreground">{loginSteps[currentStep].desc}</p>

            {currentStep === 0 && (
              <div className="flex justify-center">
                <Smartphone className="w-24 h-24 text-info/30" />
              </div>
            )}

            {currentStep === 1 && (
              <div className="flex justify-center">
                <div className="w-48 h-48 bg-muted rounded-xl flex items-center justify-center border-2 border-dashed border-border">
                  <QrCode className="w-32 h-32 text-foreground/20" />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="flex justify-center">
                <Loader2 className="w-16 h-16 text-info animate-spin" />
              </div>
            )}

            {currentStep === 3 && (
              <div className="flex justify-center">
                <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center">
                  <CheckCircle2 className="w-12 h-12 text-success" />
                </div>
              </div>
            )}

            <Button onClick={handleNext} className="w-full h-11" disabled={loading}>
              {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {currentStep === loginSteps.length - 1 ? "Vào Sàn Dữ liệu" : "Tiếp tục"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VNeIDLogin;
