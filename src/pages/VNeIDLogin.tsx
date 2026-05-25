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

// Mock VNeID profile (masked for display)
const sharedFields = [
  { label: "Số định danh cá nhân", masked: "******" },
  { label: "Họ và tên", masked: "******" },
  { label: "Ngày sinh", masked: "******" },
  { label: "Mức tài khoản Định danh điện tử", masked: "******" },
  { label: "Loại tài khoản", masked: "******" },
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

              {regPhase === "consent" && <ConsentScreenInline fields={sharedFields} agree={agree} setAgree={setAgree} onConfirm={handleConsent} onReject={() => navigate("/register")} onRights={() => navigate("/data-subject-rights")} />}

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

// ============= eTax-style consent screen =============
interface ConsentField { label: string; masked: string }
const ConsentScreenInline = ({
  fields, agree, setAgree, onConfirm, onReject, onRights,
}: {
  fields: ConsentField[];
  agree: boolean;
  setAgree: (v: boolean) => void;
  onConfirm: () => void;
  onReject: () => void;
  onRights: () => void;
}) => {
  const [secondsLeft, setSecondsLeft] = useState(5 * 60);
  useEffect(() => {
    if (secondsLeft <= 0) return;
    const t = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [secondsLeft]);
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="-m-6">
      {/* Header */}
      <div className="bg-[#f8f4ee] px-5 pt-5 pb-4">
        <h2 className="text-lg font-bold text-foreground leading-snug">
          Xác nhận chia sẻ thông tin để đăng ký hệ thống Sàn Dữ liệu Quốc gia
        </h2>
      </div>

      {/* VNeID -> SDL logos */}
      <div className="bg-[#f8f4ee] flex items-center justify-center gap-4 pb-5">
        <div className="w-20 h-20 rounded-full bg-[#0a8a3a] border-4 border-[#0a8a3a] flex items-center justify-center text-white font-bold text-xs">
          VNeID
        </div>
        <ArrowRight className="w-6 h-6 text-[#0a8a3a]" />
        <div className="w-20 h-20 rounded-full border-4 border-gold flex items-center justify-center bg-white">
          <Shield className="w-9 h-9 text-[#c41e1e]" />
        </div>
      </div>
      <div className="bg-[#f8f4ee] text-center pb-4">
        <p className="text-base font-bold text-foreground">Sàn Dữ liệu Quốc gia</p>
      </div>

      {/* Timer */}
      <div className="px-5 pt-4 flex items-center justify-end gap-2 text-sm">
        <span className="text-foreground">Thời gian hết hạn chia sẻ</span>
        <span className="font-bold text-[#c41e1e]">{mm}:{ss}</span>
        <Clock className="w-4 h-4 text-[#c41e1e]" />
      </div>

      {/* Intro */}
      <div className="px-5 pt-3">
        <p className="text-sm font-bold text-[#c41e1e] leading-relaxed">
          Hệ thống định danh và xác thực điện tử sẽ chia sẻ, xử lý dữ liệu sau với Sàn Dữ liệu Quốc gia:
        </p>
      </div>

      {/* Show info bar */}
      <div className="px-5 pt-3 flex items-center gap-3">
        <button className="w-9 h-9 rounded-full border border-border flex items-center justify-center bg-white">
          <Eye className="w-4 h-4 text-foreground" />
        </button>
        <span className="text-sm font-semibold text-foreground">Hiện thông tin</span>
      </div>

      {/* Required fields header */}
      <div className="px-5 pt-3 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-[#c41e1e] flex items-center justify-center">
          <ArrowRight className="w-4 h-4 text-white" />
        </div>
        <span className="text-sm font-bold text-[#c41e1e]">Các thông tin chia sẻ bắt buộc</span>
      </div>

      {/* Fields list */}
      <div className="px-5 pt-2 divide-y divide-border">
        {fields.map((f) => (
          <div key={f.label} className="flex items-center justify-between gap-3 py-3 text-sm">
            <span className="text-foreground">{f.label}</span>
            <span className="font-mono tracking-widest text-foreground">{f.masked}</span>
          </div>
        ))}
      </div>

      {/* Purpose */}
      <div className="px-5 pt-4">
        <p className="text-sm italic font-semibold text-[#c41e1e]">Mục đích chia sẻ, xử lý dữ liệu:</p>
        <p className="text-sm text-foreground mt-1 leading-relaxed">
          Các trường thông tin trên được chia sẻ nhằm thực hiện đăng ký tài khoản trên Sàn Dữ liệu Quốc gia.
        </p>
      </div>

      {/* Agree box */}
      <div className="mx-5 mt-4 rounded-lg bg-muted/60 border border-border p-3">
        <label className="flex items-start gap-2.5 cursor-pointer">
          <Checkbox
            checked={agree}
            onCheckedChange={(v) => setAgree(Boolean(v))}
            className="mt-0.5"
          />
          <span className="text-sm text-foreground leading-relaxed">
            Tôi đã đọc và hiểu rõ nội dung mục đích (đã nêu ở trên);{" "}
            <button type="button" onClick={onRights} className="text-[#1d4ed8] underline">
              Quyền, nghĩa vụ của chủ thể dữ liệu
            </button>{" "}
            và đồng ý với các nội dung này.
          </span>
        </label>
      </div>

      {/* Actions */}
      <div className="px-5 pt-4 pb-2 flex gap-3">
        <Button variant="outline" className="flex-1" onClick={onReject}>
          Từ chối
        </Button>
        <Button
          onClick={onConfirm}
          className="flex-1 bg-[#c41e1e] hover:bg-[#a31818] text-white"
        >
          Xác nhận chia sẻ
        </Button>
      </div>
    </div>
  );
};

export default VNeIDLogin;
