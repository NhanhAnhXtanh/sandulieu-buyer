import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { ArrowLeft, ArrowRight, Building2, Landmark, ShoppingCart, Store, Shield, CheckCircle2, Loader2, Upload, User, Usb, Smartphone, Cloud, FileText, Scale, Camera, ImageUp } from "lucide-react";
import { toast } from "sonner";
import { Separator } from "@/components/ui/separator";

type OrgType = "" | "ca_nhan" | "doanh_nghiep" | "cqnn" | "nuoc_ngoai";
type Role = "" | "ben_mua" | "ben_ban" | "to_chuc_dinh_gia";
type Step = "type" | "method" | "role" | "usbSign" | "simSign" | "info" | "account" | "otp" | "done";

const Register = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("role");
  const [orgType, setOrgType] = useState<OrgType>("");
  const [role, setRole] = useState<Role>("");
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState("");
  const [cccdOcrDone, setCccdOcrDone] = useState(false);
  const [gcnOcrDone, setGcnOcrDone] = useState(false);
  const [qdtlOcrDone, setQdtlOcrDone] = useState(false);
  const [useFormFlow, setUseFormFlow] = useState(false);
  const [agency, setAgency] = useState({
    tenCoQuan: "", tenVietTat: "", loaiCoQuan: "", coQuanChuQuan: "",
    capHanhChinh: "", maCoQuan: "", diaChi: "",
    soQuyetDinhThanhLap: "", ngayThanhLap: "",
    sdt: "", email: "", website: "",
    hoTen: "", ngaySinh: "", cccd: "", emailCN: "", sdtCN: "", chucVu: "",
    dichVuQuanTam: [] as string[],
    mucDichKhaiThac: "", keHoachKhaiThac: "",
  });

  // Business fields
  const [biz, setBiz] = useState({
    tenDayDu: "", tenTiengAnh: "", maSoThue: "", soDKKD: "",
    ngayCapPhep: "", noiCapPhep: "", vonDieuLe: "",
    loaiHinh: [] as string[],
    linhVucChinh: "", trangThai: "Đang hoạt động", diaChi: "",
    nguoiDaiDien: "", chucVu: "", nguoiDaiDienPhapLuat: "",
    cccd: "", emailDD: "", sdtDD: "",
    ngaySinh: "", quocTich: "Việt Nam",
    soNhanVien: "", namThanhLap: "", nganhNghe: "",
    coQuanQuanLy: [] as string[],
    emailDN: "", sdtDN: "", website: "",
    vaiTroDangKy: "", dichVuQuanTam: [] as string[],
    mucDichKhaiThac: "", keHoachKhaiThac: "",
  });

  // Gov fields
  const [gov, setGov] = useState({
    tenCoQuan: "", maDinhDanh: "", capCoQuan: "", linhVuc: "",
    diaChi: "", nguoiDaiDien: "", chucVu: "", email: "", sdt: "",
    mucDichSuDung: "", quyMoDuKien: "",
  });

  // Personal (cá nhân) fields
  const [personal, setPersonal] = useState({
    hoTen: "", soDinhDanh: "", ngayCap: "", noiCap: "", ngayHetHan: "",
    ngaySinh: "", soDienThoai: "", diaChi: "", email: "", gioiTinh: "",
    maSoThue: "", quocTich: "Việt Nam", hoChieu: "", donViCongTac: "", chucVu: "",
    dichVuQuanTam: [] as string[],
  });

  // Account fields
  const [account, setAccount] = useState({
    email: "", password: "", confirmPassword: "",
  });

  const services = ["Xác thực VNeID", "Mã số thuế cá nhân", "Thông tin doanh nghiệp", "BHXH lookup", "Cư trú điện tử"];

  const AutoResizeTextarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<typeof Textarea>>(
    ({ className, ...props }, forwardedRef) => {
      const innerRef = React.useRef<HTMLTextAreaElement>(null);
      React.useImperativeHandle(forwardedRef, () => innerRef.current!);

      const resize = React.useCallback(() => {
        const el = innerRef.current;
        if (!el) return;
        el.style.height = "auto";
        el.style.height = el.scrollHeight + "px";
      }, []);

      React.useEffect(() => {
        resize();
      }, [props.value, resize]);

      return (
        <Textarea
          ref={innerRef}
          className={`!min-h-[40px] resize-none overflow-hidden ${className || ""}`}
          onInput={(e) => {
            resize();
            props.onInput?.(e);
          }}
          {...props}
        />
      );
    }
  );
  AutoResizeTextarea.displayName = "AutoResizeTextarea";

  const handleSendOTP = () => {
    if (!account.email) { toast.error("Vui lòng nhập email"); return; }
    if (account.password.length < 8) { toast.error("Mật khẩu tối thiểu 8 ký tự"); return; }
    if (account.password !== account.confirmPassword) { toast.error("Mật khẩu không khớp"); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("otp");
      toast.success("Mã OTP đã gửi tới " + account.email);
    }, 1500);
  };

  const handleVerifyOTP = () => {
    if (otp.length !== 6) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("done");
      toast.success("Đăng ký thành công!");
    }, 1500);
  };

  const StepIndicator = () => {
    const allSteps = ["Vai trò", "Phân loại", "Thông tin", "Tài khoản", "Xác thực"];
    const stepMap: Record<Step, number> = { role: 0, type: 1, method: 1, usbSign: 1, simSign: 1, info: 2, account: 3, otp: 4, done: 5 };
    const current = stepMap[step];
    return (
      <div className="flex items-center justify-center gap-1 mb-6">
        {allSteps.map((s, i) => (
          <div key={s} className="flex items-center gap-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
              i < current ? "bg-success text-primary-foreground" :
              i === current ? "bg-gold text-foreground" :
              "bg-muted text-muted-foreground"
            }`}>
              {i < current ? <CheckCircle2 className="w-3.5 h-3.5" /> : i + 1}
            </div>
            {i < allSteps.length - 1 && <div className={`w-8 h-0.5 ${i < current ? "bg-success" : "bg-muted"}`} />}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-navy-gradient flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <button onClick={() => step === "role" ? navigate("/login") : setStep(step === "type" || step === "method" ? "role" : step === "usbSign" ? "method" : step === "simSign" ? "method" : step === "info" ? "method" : step === "account" ? "info" : step === "otp" ? "account" : "role")} className="flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground mb-6 text-base">
          <ArrowLeft className="w-4 h-4" />
          {step === "role" ? "Quay lại đăng nhập" : "Quay lại"}
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-full border-2 border-gold flex items-center justify-center mx-auto mb-3">
            <Shield className="w-6 h-6 text-gold" />
          </div>
          <h1 className="text-2xl font-bold text-primary-foreground">Đăng ký tài khoản</h1>
        </div>

        {step !== "done" && <StepIndicator />}

        <Card className="border-0 shadow-xl animate-fade-in">
          <CardContent className="p-6">
            {/* Step 1: Org Type + Method combined */}
            {(step === "type" || step === "method") && (
              <div className="space-y-5">
                <CardTitle className="text-lg text-center">Vui lòng chọn phương thức đăng ký</CardTitle>

                <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 pt-1">
                  {([
                    { value: "ca_nhan" as OrgType, title: "Cá nhân" },
                    { value: "doanh_nghiep" as OrgType, title: "Doanh nghiệp" },
                    { value: "cqnn" as OrgType, title: "Cơ quan nhà nước" },
                    { value: "nuoc_ngoai" as OrgType, title: "Tổ chức/Cá nhân nước ngoài" },
                  ].filter((opt) => {
                    if ((role === "ben_ban" || role === "to_chuc_dinh_gia") && opt.value === "ca_nhan") return false;
                    if (opt.value === "nuoc_ngoai" && !(role === "ben_mua" || role === "ben_ban")) return false;
                    return true;
                  })).map((opt) => (
                    <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="orgType"
                        checked={orgType === opt.value}
                        onChange={() => { setOrgType(opt.value); setStep("method"); }}
                        className="w-4 h-4 accent-gold"
                      />
                      <span className="text-foreground">{opt.title}</span>
                    </label>
                  ))}
                </div>

                {orgType && (() => {
                  const ial = orgType === "ca_nhan"
                    ? "Xác minh mức độ trung bình (IAL2)"
                    : "Xác minh mức độ cao (IAL3)";
                  const methods = orgType === "ca_nhan"
                    ? [
                        { key: "form", title: "Form đăng ký", onClick: () => { setCccdOcrDone(false); setUseFormFlow(true); setStep("info"); } },
                        { key: "vneid", img: "https://dangky.dichvucong.gov.vn/content/98ffdde91546979c3d4127bf96cd3681.png", title: "VNeID - Bộ Công An", onClick: () => {
                          window.open("https://sso.dancuquocgia.gov.vn/", "_blank", "noopener,noreferrer");
                          navigate("/vneid-login", { state: { mode: "register", skipLogin: true } });
                        } },
                      ]
                    : orgType === "nuoc_ngoai"
                    ? [
                        { key: "dk01", title: "Form đăng ký theo mẫu ĐK01", onClick: () => toast.info("Hệ thống đang phát triển") },
                      ]
                    : orgType === "doanh_nghiep"
                    ? [
                        { key: "form", title: "Form đăng ký", onClick: () => { setGcnOcrDone(false); setUseFormFlow(true); setStep("info"); } },
                        { key: "usb", img: "https://dangky.dichvucong.gov.vn/content/2a73e774b9261ccfc8dd24a470953d65.png", title: "USB ký số", onClick: () => { setUseFormFlow(false); setStep((role === "ben_mua" || role === "to_chuc_dinh_gia") ? "usbSign" : "info"); } },
                        { key: "sim", img: "https://dangky.dichvucong.gov.vn/content/4189535f63847090af7b2b8d64ae502b.png", title: "SIM ký số", onClick: () => { setUseFormFlow(false); setStep((role === "ben_mua" || role === "to_chuc_dinh_gia") ? "simSign" : "info"); } },
                        { key: "smartca", img: "https://dangky.dichvucong.gov.vn/content/a3471254b4ab0f4c863d963cea3773fd.png", title: "VNPT SmartCA", onClick: () => {
                          setUseFormFlow(false);
                          if ((role === "ben_mua" || role === "to_chuc_dinh_gia")) {
                            window.open("https://ausca.vnpt.vn/Account/Login?ReturnUrl=%2Fconnect%2Fauthorize%2Fcallback%3Fresponse_type%3Dcode%26redirect_uri%3Dhttps%253A%252F%252Fdangky.dichvucong.gov.vn%252Fregister%26client_id%3D4bc8-637770747279189125.apps.smartcaapi.com%26scope%3Dsign%2520offline_access", "_blank", "noopener,noreferrer");
                          } else {
                            setStep("info");
                          }
                        } },
                      ]
                    : [
                        { key: "form", title: "Form đăng ký", onClick: () => { setQdtlOcrDone(false); setUseFormFlow(true); setStep("info"); } },
                        { key: "usb", img: "https://dangky.dichvucong.gov.vn/content/2a73e774b9261ccfc8dd24a470953d65.png", title: "USB ký số", onClick: () => { setUseFormFlow(false); setStep((role === "ben_mua" || role === "to_chuc_dinh_gia") ? "usbSign" : "info"); } },
                        { key: "sim", img: "https://dangky.dichvucong.gov.vn/content/4189535f63847090af7b2b8d64ae502b.png", title: "SIM ký số", onClick: () => { setUseFormFlow(false); setStep((role === "ben_mua" || role === "to_chuc_dinh_gia") ? "simSign" : "info"); } },
                      ];
                  return (
                    <>
                      <div className="rounded-lg bg-gold/10 border border-gold/30 text-center py-2.5 px-4">
                        <p className="font-semibold text-foreground">{ial}</p>
                      </div>
                      <div className="flex flex-wrap justify-center gap-4 pt-2">
                        {methods.map((m) => (
                          <button
                            key={m.key}
                            onClick={m.onClick}
                            className="w-36 p-4 rounded-xl border-2 border-border text-center hover:border-info transition-colors"
                          >
                            <div
                              className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-2 overflow-hidden"
                              style={!m.img ? { backgroundColor: "#CC7A52" } : undefined}
                            >
                              {m.img ? (
                                <img src={m.img} alt={m.title} className="w-10 h-10 object-contain" />
                              ) : (
                                <FileText className="w-7 h-7" style={{ color: "#FFFFFF" }} />
                              )}
                            </div>
                            <p className="font-medium text-foreground text-sm">{m.title}</p>
                          </button>
                        ))}
                      </div>
                    </>
                  );
                })()}
              </div>
            )}

            {step === "role" && (
              <div className="space-y-4">
                <CardTitle className="text-lg text-center">Chọn vai trò đăng ký</CardTitle>
                <div className="grid grid-cols-3 gap-4 pt-2">
                  {[
                    { value: "ben_mua" as Role, icon: ShoppingCart, title: "Tổ chức/Cá nhân khai thác", desc: "Tổ chức, cá nhân mua, sử dụng dữ liệu, sản phẩm, dịch vụ" },
                    { value: "ben_ban" as Role, icon: Store, title: "Tổ chức cung cấp", desc: "Tổ chức, cá nhân kinh doanh cung cấp dữ liệu, sản phẩm, dịch vụ" },
                    { value: "to_chuc_dinh_gia" as Role, icon: Scale, title: "Tổ chức định giá", desc: "Tổ chức thực hiện hoạt động định giá dữ liệu" },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => {
                        setRole(opt.value);
                        setOrgType(opt.value === "ben_ban" || opt.value === "to_chuc_dinh_gia" ? "doanh_nghiep" : "ca_nhan");
                        setStep("method");
                      }}
                      className={`p-6 rounded-xl border-2 text-center hover:border-info transition-colors ${role === opt.value ? "border-info bg-info/5" : "border-border"}`}
                    >
                      <opt.icon className="w-10 h-10 mx-auto mb-3 text-info" />
                      <p className="font-semibold text-foreground">{opt.title}</p>
                      <p className="text-sm text-muted-foreground mt-1">{opt.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === "usbSign" && (
              <div className="space-y-5">
                <div className="text-center">
                  <CardTitle className="text-xl">Đăng ký</CardTitle>
                  <p className="mt-2 inline-block border-b-2 border-gold pb-1 text-gold font-medium">USB ký số</p>
                </div>

                <div className="space-y-4 text-foreground text-sm leading-relaxed">
                  <p>
                    Tải về và cài đặt công cụ ký điện tử trên Windows & MacOS{" "}
                    <button
                      type="button"
                      onClick={() => toast.info("Hệ thống đang phát triển")}
                      className="text-gold font-medium hover:underline"
                    >
                      tại đây
                    </button>
                    .
                  </p>
                  <p>
                    Bằng cách nhấp vào Đăng ký, bạn đồng ý với{" "}
                    <button
                      type="button"
                      onClick={() => toast.info("Hệ thống đang phát triển")}
                      className="text-info font-medium hover:underline"
                    >
                      Điều khoản, Chính sách chia sẻ thông tin
                    </button>{" "}
                    của chúng tôi.
                  </p>
                </div>

                <Button
                  className="w-full bg-gold hover:bg-gold/90 text-foreground"
                  onClick={() => toast.info("Hệ thống đang phát triển")}
                >
                  Đăng ký
                </Button>

                <div className="flex items-center gap-3">
                  <Separator className="flex-1" />
                  <span className="text-sm text-muted-foreground">Hoặc</span>
                  <Separator className="flex-1" />
                </div>

                <Button
                  variant="outline"
                  className="w-full border-gold text-gold hover:bg-gold/10"
                  onClick={() => setStep("method")}
                >
                  Chọn hình thức đăng ký khác
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  Đã có tài khoản?{" "}
                  <Link to="/login" className="text-gold font-medium hover:underline">Đăng nhập</Link>
                </p>
              </div>
            )}

            {step === "simSign" && (
              <div className="space-y-5">
                <div className="text-center">
                  <CardTitle className="text-xl">Đăng ký</CardTitle>
                  <p className="mt-2 inline-block border-b-2 border-gold pb-1 text-gold font-medium">SIM ký số</p>
                </div>

                <div className="space-y-4">
                  <p className="text-sm text-foreground">Nhập số điện thoại của Sim ký số.</p>
                  <div className="grid grid-cols-[120px_1fr] gap-2">
                    <Select defaultValue="vinaphone">
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="vinaphone">vinaphone</SelectItem>
                        <SelectItem value="viettel">viettel</SelectItem>
                        <SelectItem value="mobifone">mobifone</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input placeholder="Nhập số điện thoại" />
                  </div>
                  <p className="text-sm text-foreground">
                    Bằng cách nhấp vào Đăng ký, bạn đồng ý với{" "}
                    <button
                      type="button"
                      onClick={() => toast.info("Hệ thống đang phát triển")}
                      className="text-info font-medium hover:underline"
                    >
                      Điều khoản, Chính sách chia sẻ thông tin
                    </button>{" "}
                    của chúng tôi.
                  </p>
                </div>

                <Button
                  className="w-full bg-gold hover:bg-gold/90 text-foreground"
                  onClick={() => toast.info("Hệ thống đang phát triển")}
                >
                  Đăng ký
                </Button>

                <div className="flex items-center gap-3">
                  <Separator className="flex-1" />
                  <span className="text-sm text-muted-foreground">Hoặc</span>
                  <Separator className="flex-1" />
                </div>

                <Button
                  variant="outline"
                  className="w-full border-gold text-gold hover:bg-gold/10"
                  onClick={() => setStep("method")}
                >
                  Chọn hình thức đăng ký khác
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  Đã có tài khoản?{" "}
                  <Link to="/login" className="text-gold font-medium hover:underline">Đăng nhập</Link>
                </p>
              </div>
            )}

            {/* Step 3: Info */}
            {step === "info" && orgType === "ca_nhan" && !cccdOcrDone && (
              <div className="space-y-6">
                <CardTitle className="text-lg">Xác thực CCCD</CardTitle>

                <p className="italic text-sm text-muted-foreground">
                  Vui lòng chụp ảnh hoặc tải ảnh CCCD lên, hệ thống sẽ tự động điền thông tin cá nhân.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      toast.success("Đã chụp ảnh CCCD, đang nhận diện...");
                      setPersonal((p) => ({
                        ...p,
                        hoTen: "Nguyễn Văn A",
                        soDinhDanh: "079200012345",
                        ngayCap: "2021-05-12",
                        noiCap: "Cục CS QLHC về TTXH",
                        ngayHetHan: "2041-05-12",
                        ngaySinh: "1990-01-01",
                        gioiTinh: "nam",
                        quocTich: "Việt Nam",
                        diaChi: "12 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP.HCM",
                      }));
                    }}
                    className="flex flex-col items-center justify-center gap-3 p-6 rounded-xl border-2 border-dashed border-border hover:border-info hover:bg-info/5 transition-colors"
                  >
                    <div className="w-14 h-14 rounded-full bg-info/10 flex items-center justify-center">
                      <Camera className="w-7 h-7 text-info" />
                    </div>
                    <span className="font-medium text-foreground">Chụp CCCD</span>
                    <span className="text-xs text-muted-foreground">Dùng camera thiết bị</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      toast.success("Đã tải ảnh CCCD, đang nhận diện...");
                      setPersonal((p) => ({
                        ...p,
                        hoTen: "Nguyễn Văn A",
                        soDinhDanh: "079200012345",
                        ngayCap: "2021-05-12",
                        noiCap: "Cục CS QLHC về TTXH",
                        ngayHetHan: "2041-05-12",
                        ngaySinh: "1990-01-01",
                        gioiTinh: "nam",
                        quocTich: "Việt Nam",
                        diaChi: "12 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP.HCM",
                      }));
                    }}
                    className="flex flex-col items-center justify-center gap-3 p-6 rounded-xl border-2 border-dashed border-border hover:border-info hover:bg-info/5 transition-colors"
                  >
                    <div className="w-14 h-14 rounded-full bg-info/10 flex items-center justify-center">
                      <ImageUp className="w-7 h-7 text-info" />
                    </div>
                    <span className="font-medium text-foreground">Upload CCCD</span>
                    <span className="text-xs text-muted-foreground">PDF, JPG, PNG (≤10MB)</span>
                  </button>
                </div>

                <div className="flex justify-end pt-2">
                  <Button
                    onClick={() => {
                      if (!personal.hoTen) {
                        toast.error("Vui lòng chụp hoặc tải ảnh CCCD trước");
                        return;
                      }
                      setCccdOcrDone(true);
                    }}
                    className="h-11 px-6"
                  >
                    Tiếp tục <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {step === "info" && orgType === "ca_nhan" && cccdOcrDone && (
              <div className="space-y-5 max-h-[60vh] overflow-y-auto pr-2">
                <p className="italic text-sm text-success">Đã nhận diện thông tin CCCD.</p>

                <div className="space-y-4">
                  <h3 className="font-semibold text-base text-info">Thông tin cá nhân</h3>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5 col-span-2">
                      <Label>Họ và tên</Label>
                      <Input value={personal.hoTen} disabled readOnly />
                    </div>
                    <div className="space-y-1.5 col-span-2">
                      <Label>Số CCCD</Label>
                      <Input value={personal.soDinhDanh} disabled readOnly />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <Label>Ngày cấp</Label>
                      <Input type="date" value={personal.ngayCap} disabled readOnly />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Nơi cấp</Label>
                      <Input value={personal.noiCap} disabled readOnly />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Ngày hết hạn</Label>
                      <Input type="date" value={personal.ngayHetHan} disabled readOnly />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <Label>Ngày sinh</Label>
                      <Input type="date" value={personal.ngaySinh} disabled readOnly />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Giới tính</Label>
                      <Input value={personal.gioiTinh === "nam" ? "Nam" : personal.gioiTinh === "nu" ? "Nữ" : "Khác"} disabled readOnly />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Quốc tịch</Label>
                      <Input value={personal.quocTich} disabled readOnly />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label>Địa chỉ thường trú</Label>
                    <Input value={personal.diaChi} disabled readOnly />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label>Số điện thoại *</Label>
                      <Input placeholder="+84 912 345 678" value={personal.soDienThoai} onChange={(e) => setPersonal({ ...personal, soDienThoai: e.target.value })} />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Email *</Label>
                      <Input type="email" placeholder="name@example.com" value={personal.email} onChange={(e) => setPersonal({ ...personal, email: e.target.value })} />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Đơn vị công tác *</Label>
                      <Input placeholder="Công ty / Tổ chức" value={personal.donViCongTac} onChange={(e) => setPersonal({ ...personal, donViCongTac: e.target.value })} />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Chức vụ *</Label>
                      <Input placeholder="Chuyên viên" value={personal.chucVu} onChange={(e) => setPersonal({ ...personal, chucVu: e.target.value })} />
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="font-semibold text-base text-info">Thông tin tham gia sàn</h3>

                  <div className="space-y-2">
                    <Label>Dịch vụ quan tâm *</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {services.map((s) => (
                        <label key={s} className="flex items-center gap-2 cursor-pointer">
                          <Checkbox
                            checked={personal.dichVuQuanTam.includes(s)}
                            onCheckedChange={(c) => setPersonal({
                              ...personal,
                              dichVuQuanTam: c ? [...personal.dichVuQuanTam, s] : personal.dichVuQuanTam.filter((x) => x !== s),
                            })}
                          />
                          <span className="text-sm text-foreground">{s}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label>Mục đích khai thác dữ liệu *</Label>
                    <AutoResizeTextarea maxLength={500} placeholder="Mô tả mục đích khai thác (tối đa 500 ký tự)" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Kế hoạch khai thác dữ liệu *</Label>
                    <AutoResizeTextarea maxLength={1000} placeholder="Mô tả kế hoạch khai thác (tối đa 1000 ký tự)" />
                  </div>
                </div>

                <Button onClick={() => setStep("account")} className="w-full h-11">
                  Tiếp tục <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}


            {step === "info" && orgType === "doanh_nghiep" && (role === "ben_mua" || (role === "ben_ban" && useFormFlow)) && !gcnOcrDone && (
              <div className="space-y-6">
                <CardTitle className="text-lg">Xác thực Mã số thuế doanh nghiệp</CardTitle>

                <p className="italic text-sm text-muted-foreground">
                  Vui lòng chụp ảnh hoặc tải ảnh Giấy chứng nhận đăng ký doanh nghiệp, hệ thống sẽ tự động điền thông tin doanh nghiệp.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { icon: Camera, label: "Chụp GCNĐKDN", desc: "Dùng camera thiết bị" },
                    { icon: ImageUp, label: "Upload GCNĐKDN", desc: "PDF, JPG, PNG (≤10MB)" },
                  ].map((opt) => {
                    const Icon = opt.icon;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => {
                          toast.success(`${opt.label === "Chụp GCNĐKDN" ? "Đã chụp" : "Đã tải"} ảnh GCNĐKDN, đang nhận diện...`);
                          setBiz((b) => ({
                            ...b,
                            tenDayDu: "Công ty Cổ phần FinTech Việt Nam",
                            tenTiengAnh: "FTV",
                            maSoThue: "0108234567",
                            soDKKD: "0108234567",
                            ngayCapPhep: "2019-03-15",
                            noiCapPhep: "Sở KH&ĐT Hà Nội",
                            vonDieuLe: "50.000.000.000",
                            loaiHinh: ["Công ty cổ phần"],
                            linhVucChinh: "Cung cấp giải pháp FinTech",
                            trangThai: "Đang hoạt động",
                            diaChi: "Tầng 15, Tòa nhà Việt Tower, 88 Láng Hạ, Đống Đa, Hà Nội",
                            nguoiDaiDien: "Nguyễn Văn An",
                            chucVu: "Tổng Giám đốc",
                            nguoiDaiDienPhapLuat: "Nguyễn Văn An",
                            namThanhLap: "2019",
                            nganhNghe: "tai_chinh",
                            coQuanQuanLy: ["Sở KH&ĐT"],
                          }));
                        }}
                        className="flex flex-col items-center justify-center gap-3 p-6 rounded-xl border-2 border-dashed border-border hover:border-info hover:bg-info/5 transition-colors"
                      >
                        <div className="w-14 h-14 rounded-full bg-info/10 flex items-center justify-center">
                          <Icon className="w-7 h-7 text-info" />
                        </div>
                        <span className="font-medium text-foreground">{opt.label}</span>
                        <span className="text-xs text-muted-foreground">{opt.desc}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex justify-end pt-2">
                  <Button
                    onClick={() => {
                      if (!biz.tenDayDu) {
                        toast.error("Vui lòng chụp hoặc tải ảnh GCNĐKDN trước");
                        return;
                      }
                      setGcnOcrDone(true);
                    }}
                    className="h-11 px-6"
                  >
                    Tiếp tục <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {step === "info" && orgType === "doanh_nghiep" && (role === "ben_mua" || (role === "ben_ban" && useFormFlow)) && gcnOcrDone && (
              <div className="space-y-5 max-h-[60vh] overflow-y-auto pr-2">
                <p className="italic text-sm text-success">Đã xác thực thông tin Giấy chứng nhận đăng ký doanh nghiệp.</p>

                <div className="space-y-4">
                  <h3 className="font-semibold text-base text-info">Thông tin doanh nghiệp</h3>

                  <div className="space-y-1.5">
                    <Label>Tên doanh nghiệp</Label>
                    <Input value={biz.tenDayDu} disabled readOnly />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label>Tên tiếng nước ngoài</Label>
                      <Input value={biz.tenTiengAnh} onChange={(e) => setBiz({ ...biz, tenTiengAnh: e.target.value })} placeholder="Nhập tên tiếng nước ngoài" />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Tên viết tắt</Label>
                      <Input value={biz.tenTiengAnh} disabled readOnly />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Mã số thuế / Mã số doanh nghiệp</Label>
                    <Input value={biz.maSoThue} disabled readOnly />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Địa chỉ trụ sở</Label>
                    <Input value={biz.diaChi} disabled readOnly />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label>Người đại diện pháp luật</Label>
                      <Input value={biz.nguoiDaiDienPhapLuat} disabled readOnly />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Chức danh</Label>
                      <Input value={biz.chucVu} disabled readOnly />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Ngày thành lập</Label>
                      <Input type="date" value={biz.ngayCapPhep} disabled readOnly />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Tình trạng hoạt động</Label>
                      <Input value={biz.trangThai} disabled readOnly />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Vốn điều lệ (VNĐ)</Label>
                    <Input value={biz.vonDieuLe} disabled readOnly />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label>Loại hình doanh nghiệp</Label>
                      <Input value={biz.loaiHinh[0] ?? ""} disabled readOnly />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Cơ quan quản lý</Label>
                      <Input value={biz.coQuanQuanLy[0] ?? ""} disabled readOnly />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Lĩnh vực hoạt động</Label>
                      <Input value={biz.linhVucChinh} disabled readOnly />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Ngành nghề</Label>
                      <Input value={biz.nganhNghe} disabled readOnly />
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="font-semibold text-base text-info">Thông tin cá nhân người đăng ký</h3>
                  <div className="space-y-1.5">
                    <Label>Họ và tên *</Label>
                    <Input placeholder="Nguyễn Văn An" value={biz.nguoiDaiDien} onChange={(e) => setBiz({ ...biz, nguoiDaiDien: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label>Ngày sinh</Label>
                      <Input type="date" value={biz.ngaySinh} onChange={(e) => setBiz({ ...biz, ngaySinh: e.target.value })} />
                    </div>
                    <div className="space-y-1.5">
                      <Label>CCCD *</Label>
                      <Input placeholder="079200012345" value={biz.cccd} onChange={(e) => setBiz({ ...biz, cccd: e.target.value })} />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Email *</Label>
                      <Input type="email" placeholder="name@example.com" value={biz.emailDD} onChange={(e) => setBiz({ ...biz, emailDD: e.target.value })} />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Số điện thoại *</Label>
                      <Input placeholder="+84 912 345 678" value={biz.sdtDD} onChange={(e) => setBiz({ ...biz, sdtDD: e.target.value })} />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Chức vụ *</Label>
                    <Input placeholder="Tổng Giám đốc" value={biz.chucVu} onChange={(e) => setBiz({ ...biz, chucVu: e.target.value })} />
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="font-semibold text-base text-info">Thông tin tham gia sàn</h3>

                  <div className="space-y-2">
                    <Label>{role === "ben_ban" ? "Dịch vụ cung cấp *" : "Dịch vụ quan tâm *"}</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {services.map((s) => (
                        <label key={s} className="flex items-center gap-2 cursor-pointer">
                          <Checkbox
                            checked={biz.dichVuQuanTam.includes(s)}
                            onCheckedChange={(c) => setBiz({
                              ...biz,
                              dichVuQuanTam: c ? [...biz.dichVuQuanTam, s] : biz.dichVuQuanTam.filter((x) => x !== s),
                            })}
                          />
                          <span className="text-sm text-foreground">{s}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label>{role === "ben_ban" ? "Mục đích sử dụng sàn dữ liệu *" : "Mục đích khai thác dữ liệu *"}</Label>
                    <AutoResizeTextarea maxLength={500} placeholder={role === "ben_ban" ? "Mô tả mục đích sử dụng (tối đa 500 ký tự)" : "Mô tả mục đích khai thác (tối đa 500 ký tự)"} value={biz.mucDichKhaiThac} onChange={(e) => setBiz({ ...biz, mucDichKhaiThac: e.target.value })} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>{role === "ben_ban" ? "Quy mô dự kiến *" : "Kế hoạch khai thác dữ liệu *"}</Label>
                    <AutoResizeTextarea maxLength={1000} placeholder={role === "ben_ban" ? "Mô tả quy mô dự kiến (tối đa 1000 ký tự)" : "Mô tả kế hoạch khai thác (tối đa 1000 ký tự)"} value={biz.keHoachKhaiThac} onChange={(e) => setBiz({ ...biz, keHoachKhaiThac: e.target.value })} />
                  </div>
                </div>

                <Button onClick={() => setStep("account")} className="w-full h-11">
                  Tiếp tục <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}

            {step === "info" && orgType === "doanh_nghiep" && (role === "to_chuc_dinh_gia" || (role === "ben_ban" && !useFormFlow)) && (
              <div className="space-y-5 max-h-[60vh] overflow-y-auto pr-2">
                <CardTitle className="text-lg">Thông tin doanh nghiệp</CardTitle>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5 col-span-2">
                    <Label>Tên doanh nghiệp/tổ chức *</Label>
                    <Input placeholder="Công ty Cổ phần FinTech Việt Nam" value={biz.tenDayDu} onChange={(e) => setBiz({...biz, tenDayDu: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Tên viết tắt</Label>
                    <Input placeholder="FTV" value={biz.tenTiengAnh} onChange={(e) => setBiz({...biz, tenTiengAnh: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Mã số thuế / Mã doanh nghiệp *</Label>
                    <Input placeholder="0108234567" value={biz.maSoThue} onChange={(e) => setBiz({...biz, maSoThue: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Giấy chứng nhận ĐKKD *</Label>
                    <Input placeholder="0108234567-001" value={biz.soDKKD} onChange={(e) => setBiz({...biz, soDKKD: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Ngày cấp phép</Label>
                    <Input type="date" value={biz.ngayCapPhep} onChange={(e) => setBiz({...biz, ngayCapPhep: e.target.value})} />
                  </div>
                  <div className="space-y-1.5 col-span-2">
                    <Label>Nơi cấp phép</Label>
                    <Input placeholder="Sở KH&ĐT Hà Nội" value={biz.noiCapPhep} onChange={(e) => setBiz({...biz, noiCapPhep: e.target.value})} />
                  </div>
                  <div className="space-y-1.5 col-span-2">
                    <Label>Vốn điều lệ (VNĐ)</Label>
                    <Input placeholder="50.000.000.000" value={biz.vonDieuLe} onChange={(e) => setBiz({...biz, vonDieuLe: e.target.value})} />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label>Loại hình doanh nghiệp *</Label>
                  <Select
                    value={biz.loaiHinh[0] ?? ""}
                    onValueChange={(v) => setBiz({ ...biz, loaiHinh: [v] })}
                  >
                    <SelectTrigger><SelectValue placeholder="Chọn loại hình doanh nghiệp" /></SelectTrigger>
                    <SelectContent>
                      {[
                        "Công ty TNHH một thành viên",
                        "Công ty TNHH hai thành viên trở lên",
                        "Công ty cổ phần",
                        "Công ty hợp danh",
                        "Doanh nghiệp tư nhân",
                        "Hộ kinh doanh",
                        "Hợp tác xã",
                      ].map((lh) => (
                        <SelectItem key={lh} value={lh}>{lh}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>Ngành nghề *</Label>
                    <Select value={biz.nganhNghe} onValueChange={(v) => setBiz({...biz, nganhNghe: v, linhVucChinh: ""})}>
                      <SelectTrigger><SelectValue placeholder="Chọn ngành nghề" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tai_chinh">Tài chính - Ngân hàng</SelectItem>
                        <SelectItem value="cong_nghe">Công nghệ thông tin</SelectItem>
                        <SelectItem value="bat_dong_san">Bất động sản</SelectItem>
                        <SelectItem value="san_xuat">Sản xuất - Chế biến</SelectItem>
                        <SelectItem value="thuong_mai">Thương mại - Dịch vụ</SelectItem>
                        <SelectItem value="giao_duc">Giáo dục - Đào tạo</SelectItem>
                        <SelectItem value="y_te">Y tế - Dược phẩm</SelectItem>
                        <SelectItem value="khac">Khác</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Lĩnh vực hoạt động *</Label>
                    <Input placeholder="Cung cấp giải pháp FinTech..." value={biz.linhVucChinh} onChange={(e) => setBiz({...biz, linhVucChinh: e.target.value})} />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label>Cơ quan quản lý *</Label>
                  <Select
                    value={biz.coQuanQuanLy[0] ?? ""}
                    onValueChange={(v) => setBiz({ ...biz, coQuanQuanLy: [v] })}
                  >
                    <SelectTrigger><SelectValue placeholder="Chọn cơ quan quản lý" /></SelectTrigger>
                    <SelectContent>
                      {["Sở KH&ĐT", "Cơ quan đăng ký kinh doanh"].map((cq) => (
                        <SelectItem key={cq} value={cq}>{cq}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>Email doanh nghiệp *</Label>
                    <Input type="email" placeholder="contact@fintech.vn" value={biz.emailDN} onChange={(e) => setBiz({...biz, emailDN: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Số điện thoại *</Label>
                    <Input placeholder="024 1234 5678" value={biz.sdtDN} onChange={(e) => setBiz({...biz, sdtDN: e.target.value})} />
                  </div>
                  <div className="space-y-1.5 col-span-2">
                    <Label>Địa chỉ trụ sở *</Label>
                    <Input placeholder="Tầng 15, Tòa nhà Việt Tower, Số 88 Láng Hạ..." value={biz.diaChi} onChange={(e) => setBiz({...biz, diaChi: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Website</Label>
                    <Input placeholder="https://fintech.vn" value={biz.website} onChange={(e) => setBiz({...biz, website: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Số nhân viên</Label>
                    <Input placeholder="120" value={biz.soNhanVien} onChange={(e) => setBiz({...biz, soNhanVien: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Năm thành lập</Label>
                    <Input placeholder="2019" value={biz.namThanhLap} onChange={(e) => setBiz({...biz, namThanhLap: e.target.value})} />
                  </div>
                </div>

                <Separator />
                <h3 className="font-semibold text-base text-info">Người đại diện pháp luật</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>Họ và tên *</Label>
                    <Input placeholder="Nguyễn Văn An" value={biz.nguoiDaiDien} onChange={(e) => setBiz({...biz, nguoiDaiDien: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Chức vụ *</Label>
                    <Input placeholder="Tổng Giám đốc" value={biz.chucVu} onChange={(e) => setBiz({...biz, chucVu: e.target.value})} />
                  </div>
                  <div className="space-y-1.5 col-span-2">
                    <Label>Người đại diện pháp luật</Label>
                    <Input placeholder="Nguyễn Văn An" value={biz.nguoiDaiDienPhapLuat} onChange={(e) => setBiz({...biz, nguoiDaiDienPhapLuat: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Email *</Label>
                    <Input type="email" placeholder="an.nv@fintech.vn" value={biz.emailDD} onChange={(e) => setBiz({...biz, emailDD: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Số điện thoại *</Label>
                    <Input placeholder="+84 912 345 678" value={biz.sdtDD} onChange={(e) => setBiz({...biz, sdtDD: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Quốc tịch</Label>
                    <Select value={biz.quocTich} onValueChange={(v) => setBiz({...biz, quocTich: v})}>
                      <SelectTrigger><SelectValue placeholder="Chọn quốc tịch" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Việt Nam">Việt Nam</SelectItem>
                        <SelectItem value="Hoa Kỳ">Hoa Kỳ</SelectItem>
                        <SelectItem value="Nhật Bản">Nhật Bản</SelectItem>
                        <SelectItem value="Hàn Quốc">Hàn Quốc</SelectItem>
                        <SelectItem value="Trung Quốc">Trung Quốc</SelectItem>
                        <SelectItem value="Singapore">Singapore</SelectItem>
                        <SelectItem value="Khác">Khác</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>CCCD/CMND *</Label>
                    <Input placeholder="079...xxx" value={biz.cccd} onChange={(e) => setBiz({...biz, cccd: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Ngày sinh</Label>
                    <Input type="date" value={biz.ngaySinh} onChange={(e) => setBiz({...biz, ngaySinh: e.target.value})} />
                  </div>
                </div>

                <Separator />
                <h3 className="font-semibold text-base text-info">Hồ sơ đính kèm</h3>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    "Giấy chứng nhận đăng ký doanh nghiệp",
                    "Giấy ủy quyền",
                    "CCCD người đại diện",
                    "Văn bản đề nghị cấp tài khoản",
                  ].map((doc) => (
                    <div key={doc} className="flex items-center justify-between gap-2 p-3 border border-dashed border-border rounded-lg cursor-pointer hover:border-info/50 hover:bg-muted/30 transition-colors">
                      <div className="flex items-center gap-2 min-w-0">
                        <Upload className="w-4 h-4 text-muted-foreground shrink-0" />
                        <span className="text-sm text-foreground truncate">{doc}</span>
                      </div>
                      <span className="text-xs text-muted-foreground shrink-0">PDF, JPG, PNG (≤10MB)</span>
                    </div>
                  ))}
                </div>

                <Separator />

                {role === "to_chuc_dinh_gia" ? (
                  <div className="space-y-4">
                    <h3 className="font-semibold text-base text-info">Mục đích & kế hoạch khai thác</h3>
                    <div className="space-y-1.5">
                      <Label>Mục đích khai thác dữ liệu *</Label>
                      <AutoResizeTextarea maxLength={500} placeholder="Mô tả mục đích khai thác (tối đa 500 ký tự)" value={biz.mucDichKhaiThac} onChange={(e) => setBiz({...biz, mucDichKhaiThac: e.target.value})} />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Kế hoạch khai thác dữ liệu *</Label>
                      <AutoResizeTextarea maxLength={1000} placeholder="Mô tả kế hoạch khai thác (tối đa 1000 ký tự)" value={biz.keHoachKhaiThac} onChange={(e) => setBiz({...biz, keHoachKhaiThac: e.target.value})} />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <h3 className="font-semibold text-base text-info">Mục đích sử dụng</h3>
                    <div className="space-y-1.5">
                      <Label>Mục đích sử dụng Sàn DL</Label>
                      <AutoResizeTextarea placeholder="Tra cứu, xác thực thông tin công dân phục vụ giải quyết TTHC..." value={biz.mucDichKhaiThac} onChange={(e) => setBiz({...biz, mucDichKhaiThac: e.target.value})} />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Quy mô dự kiến</Label>
                      <Input placeholder="50.000-100.000 lượt/tháng" value={biz.keHoachKhaiThac} onChange={(e) => setBiz({...biz, keHoachKhaiThac: e.target.value})} />
                    </div>
                  </div>
                )}

                <Button onClick={() => setStep("account")} className="w-full h-11">
                  Tiếp tục <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}

            {step === "info" && orgType === "cqnn" && (role === "ben_mua" || (role === "ben_ban" && useFormFlow)) && !qdtlOcrDone && (
              <div className="space-y-6">
                <CardTitle className="text-lg">Xác thực thông tin cơ quan/đơn vị</CardTitle>

                <p className="italic text-sm text-muted-foreground">
                  Vui lòng chụp ảnh hoặc tải ảnh Quyết định thành lập/Văn bản pháp lý, hệ thống sẽ tự động điền thông tin cơ quan/đơn vị.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { icon: Camera, label: "Chụp QĐTL/VBPL", desc: "Dùng camera thiết bị" },
                    { icon: ImageUp, label: "Upload QĐTL/VBPL", desc: "PDF, JPG, PNG (≤10MB)" },
                  ].map((opt) => {
                    const Icon = opt.icon;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => {
                          toast.success(`${opt.label.startsWith("Chụp") ? "Đã chụp" : "Đã tải"} ảnh, đang nhận diện...`);
                          setAgency((a) => ({
                            ...a,
                            tenCoQuan: "Bộ Tài chính",
                            tenVietTat: "BTC",
                            loaiCoQuan: "Bộ",
                            coQuanChuQuan: "Chính phủ",
                            capHanhChinh: "Trung ương",
                            maCoQuan: "BTC-001",
                            diaChi: "Số 28 Trần Hưng Đạo, Hoàn Kiếm, Hà Nội",
                            soQuyetDinhThanhLap: "183/2017/NĐ-CP",
                            ngayThanhLap: "1945-08-28",
                          }));
                        }}
                        className="flex flex-col items-center justify-center gap-3 p-6 rounded-xl border-2 border-dashed border-border hover:border-info hover:bg-info/5 transition-colors"
                      >
                        <div className="w-14 h-14 rounded-full bg-info/10 flex items-center justify-center">
                          <Icon className="w-7 h-7 text-info" />
                        </div>
                        <span className="font-medium text-foreground">{opt.label}</span>
                        <span className="text-xs text-muted-foreground">{opt.desc}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex justify-end pt-2">
                  <Button
                    onClick={() => {
                      if (!agency.tenCoQuan) {
                        toast.error("Vui lòng chụp hoặc tải ảnh QĐTL/VBPL trước");
                        return;
                      }
                      setQdtlOcrDone(true);
                    }}
                    className="h-11 px-6"
                  >
                    Tiếp tục <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {step === "info" && orgType === "cqnn" && (role === "ben_mua" || (role === "ben_ban" && useFormFlow)) && qdtlOcrDone && (
              <div className="space-y-5 max-h-[60vh] overflow-y-auto pr-2">
                <p className="italic text-sm text-success">Đã xác thực thông tin cơ quan/đơn vị.</p>

                <div className="space-y-4">
                  <h3 className="font-semibold text-base text-info">Thông tin cơ quan/đơn vị</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5 col-span-2">
                      <Label>Tên cơ quan</Label>
                      <Input value={agency.tenCoQuan} disabled readOnly />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Tên viết tắt</Label>
                      <Input value={agency.tenVietTat} disabled readOnly />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Loại cơ quan</Label>
                      <Input value={agency.loaiCoQuan} disabled readOnly />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Cơ quan chủ quản</Label>
                      <Input value={agency.coQuanChuQuan} disabled readOnly />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Cấp hành chính</Label>
                      <Input value={agency.capHanhChinh} disabled readOnly />
                    </div>
                    <div className="space-y-1.5 col-span-2">
                      <Label>Mã cơ quan/đơn vị</Label>
                      <Input value={agency.maCoQuan} disabled readOnly />
                    </div>
                    <div className="space-y-1.5 col-span-2">
                      <Label>Địa chỉ trụ sở</Label>
                      <Input value={agency.diaChi} disabled readOnly />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Số quyết định thành lập</Label>
                      <Input value={agency.soQuyetDinhThanhLap} disabled readOnly />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Ngày thành lập</Label>
                      <Input type="date" value={agency.ngayThanhLap} disabled readOnly />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Số điện thoại cơ quan *</Label>
                      <Input placeholder="024.xxxx.xxxx" value={agency.sdt} onChange={(e) => setAgency({ ...agency, sdt: e.target.value })} />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Email công vụ *</Label>
                      <Input type="email" placeholder="contact@mof.gov.vn" value={agency.email} onChange={(e) => setAgency({ ...agency, email: e.target.value })} />
                    </div>
                    <div className="space-y-1.5 col-span-2">
                      <Label>Website cơ quan</Label>
                      <Input placeholder="https://mof.gov.vn" value={agency.website} onChange={(e) => setAgency({ ...agency, website: e.target.value })} />
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="font-semibold text-base text-info">Thông tin cá nhân người đăng ký</h3>
                  <div className="space-y-1.5">
                    <Label>Họ và tên *</Label>
                    <Input placeholder="Nguyễn Văn A" value={agency.hoTen} onChange={(e) => setAgency({ ...agency, hoTen: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label>Ngày sinh</Label>
                      <Input type="date" value={agency.ngaySinh} onChange={(e) => setAgency({ ...agency, ngaySinh: e.target.value })} />
                    </div>
                    <div className="space-y-1.5">
                      <Label>CCCD *</Label>
                      <Input placeholder="079xxxxxxxxx" value={agency.cccd} onChange={(e) => setAgency({ ...agency, cccd: e.target.value })} />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Email *</Label>
                      <Input type="email" placeholder="a.nguyen@mof.gov.vn" value={agency.emailCN} onChange={(e) => setAgency({ ...agency, emailCN: e.target.value })} />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Số điện thoại *</Label>
                      <Input placeholder="09xxxxxxxx" value={agency.sdtCN} onChange={(e) => setAgency({ ...agency, sdtCN: e.target.value })} />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Chức vụ *</Label>
                    <Input placeholder="Trưởng phòng" value={agency.chucVu} onChange={(e) => setAgency({ ...agency, chucVu: e.target.value })} />
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="font-semibold text-base text-info">Thông tin tham gia sàn</h3>

                  <div className="space-y-2">
                    <Label>{role === "ben_ban" ? "Dịch vụ cung cấp *" : "Dịch vụ quan tâm *"}</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {services.map((s) => (
                        <label key={s} className="flex items-center gap-2 cursor-pointer">
                          <Checkbox
                            checked={agency.dichVuQuanTam.includes(s)}
                            onCheckedChange={(c) => setAgency({
                              ...agency,
                              dichVuQuanTam: c ? [...agency.dichVuQuanTam, s] : agency.dichVuQuanTam.filter((x) => x !== s),
                            })}
                          />
                          <span className="text-sm text-foreground">{s}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label>{role === "ben_ban" ? "Mục đích sử dụng sàn dữ liệu *" : "Mục đích khai thác dữ liệu *"}</Label>
                    <AutoResizeTextarea maxLength={500} placeholder={role === "ben_ban" ? "Mô tả mục đích sử dụng (tối đa 500 ký tự)" : "Mô tả mục đích khai thác (tối đa 500 ký tự)"} value={agency.mucDichKhaiThac} onChange={(e) => setAgency({ ...agency, mucDichKhaiThac: e.target.value })} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>{role === "ben_ban" ? "Quy mô dự kiến *" : "Kế hoạch khai thác dữ liệu *"}</Label>
                    <AutoResizeTextarea maxLength={1000} placeholder={role === "ben_ban" ? "Mô tả quy mô dự kiến (tối đa 1000 ký tự)" : "Mô tả kế hoạch khai thác (tối đa 1000 ký tự)"} value={agency.keHoachKhaiThac} onChange={(e) => setAgency({ ...agency, keHoachKhaiThac: e.target.value })} />
                  </div>
                </div>

                <Button onClick={() => setStep("account")} className="w-full h-11">
                  Tiếp tục <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}

            {step === "info" && orgType === "cqnn" && role === "to_chuc_dinh_gia" && (
              <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
                <CardTitle className="text-lg">Thông tin đăng ký – Cơ quan nhà nước</CardTitle>

                <div className="space-y-4">
                  <h3 className="font-semibold text-base text-info">Thông tin cơ quan</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5 col-span-2">
                      <Label>Tên cơ quan *</Label>
                      <Input placeholder="Bộ Tài chính" />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Tên viết tắt *</Label>
                      <Input placeholder="BTC" />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Loại cơ quan *</Label>
                      <Select>
                        <SelectTrigger><SelectValue placeholder="Chọn loại" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bo">Bộ</SelectItem>
                          <SelectItem value="so">Sở</SelectItem>
                          <SelectItem value="ubnd">UBND</SelectItem>
                          <SelectItem value="cuc">Cục</SelectItem>
                          <SelectItem value="vu">Vụ</SelectItem>
                          <SelectItem value="khac">Khác</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <Label>Cơ quan chủ quản *</Label>
                      <Input placeholder="Chính phủ" />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Cấp hành chính *</Label>
                      <Select>
                        <SelectTrigger><SelectValue placeholder="Chọn cấp" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tw">Trung ương</SelectItem>
                          <SelectItem value="tinh">Tỉnh</SelectItem>
                          <SelectItem value="huyen">Huyện</SelectItem>
                          <SelectItem value="xa">Xã</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5 col-span-2">
                      <Label>Mã cơ quan/đơn vị *</Label>
                      <Input placeholder="BTC-001" />
                    </div>
                    <div className="space-y-1.5 col-span-2">
                      <Label>Địa chỉ trụ sở *</Label>
                      <Input placeholder="Số 28 Trần Hưng Đạo, Hoàn Kiếm, Hà Nội" />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Số điện thoại cơ quan *</Label>
                      <Input placeholder="024.xxxx.xxxx" />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Email công vụ *</Label>
                      <Input type="email" placeholder="contact@mof.gov.vn" />
                    </div>
                    <div className="space-y-1.5 col-span-2">
                      <Label>Website cơ quan *</Label>
                      <Input placeholder="https://mof.gov.vn" />
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="font-semibold text-base text-info">Thông tin người đại diện đăng ký</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label>Họ và tên *</Label>
                      <Input placeholder="Nguyễn Văn A" />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Chức vụ *</Label>
                      <Input placeholder="Trưởng phòng" />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Số CCCD/CMND *</Label>
                      <Input placeholder="079xxxxxxxxx" />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Số điện thoại *</Label>
                      <Input placeholder="09xxxxxxxx" />
                    </div>
                    <div className="space-y-1.5 col-span-2">
                      <Label>Email *</Label>
                      <Input type="email" placeholder="a.nguyen@mof.gov.vn" />
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="font-semibold text-base text-info">Hồ sơ đính kèm</h3>
                  <div className="grid grid-cols-1 gap-3">
                    {[
                      "Quyết định thành lập cơ quan *",
                      "Giấy giới thiệu/ủy quyền *",
                      "Văn bản đề nghị cấp tài khoản *",
                      "CCCD người đăng ký *",
                    ].map((doc) => (
                      <div key={doc} className="flex items-center justify-between gap-2 p-3 border border-dashed border-border rounded-lg cursor-pointer hover:border-info/50 hover:bg-muted/30 transition-colors">
                        <div className="flex items-center gap-2 min-w-0">
                          <Upload className="w-4 h-4 text-muted-foreground shrink-0" />
                          <span className="text-sm text-foreground truncate">{doc}</span>
                        </div>
                        <span className="text-xs text-muted-foreground shrink-0">PDF, JPG, PNG (≤10MB)</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="font-semibold text-base text-info">Mục đích & kế hoạch khai thác</h3>
                  <div className="space-y-1.5">
                    <Label>Mục đích khai thác dữ liệu *</Label>
                    <AutoResizeTextarea maxLength={500} placeholder="Mô tả mục đích khai thác (tối đa 500 ký tự)" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Kế hoạch khai thác dữ liệu *</Label>
                    <AutoResizeTextarea maxLength={1000} placeholder="Mô tả kế hoạch khai thác (tối đa 1000 ký tự)" />
                  </div>
                </div>

                <Button onClick={() => setStep("account")} className="w-full h-11">
                  Tiếp tục <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}

            {step === "info" && orgType === "cqnn" && role === "ben_ban" && !useFormFlow && (
              <div className="space-y-5 max-h-[60vh] overflow-y-auto pr-2">
                <CardTitle className="text-lg">Thông tin cơ quan nhà nước</CardTitle>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>Tên cơ quan *</Label>
                    <Input placeholder="Bộ Công an" value={gov.tenCoQuan} onChange={(e) => setGov({...gov, tenCoQuan: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Mã định danh *</Label>
                    <Input placeholder="BOCONGAN-001" value={gov.maDinhDanh} onChange={(e) => setGov({...gov, maDinhDanh: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Cấp cơ quan *</Label>
                    <Select value={gov.capCoQuan} onValueChange={(v) => setGov({...gov, capCoQuan: v})}>
                      <SelectTrigger><SelectValue placeholder="Chọn cấp" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bo">Bộ / Cơ quan ngang Bộ</SelectItem>
                        <SelectItem value="tinh">Cấp Tỉnh / Thành phố</SelectItem>
                        <SelectItem value="xa">Cấp Xã / Phường</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Lĩnh vực *</Label>
                    <Select value={gov.linhVuc} onValueChange={(v) => setGov({...gov, linhVuc: v})}>
                      <SelectTrigger><SelectValue placeholder="Chọn lĩnh vực" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="an_ninh">An ninh - Quốc phòng</SelectItem>
                        <SelectItem value="tai_chinh">Tài chính - Ngân sách</SelectItem>
                        <SelectItem value="giao_duc">Giáo dục - Đào tạo</SelectItem>
                        <SelectItem value="y_te">Y tế</SelectItem>
                        <SelectItem value="cong_thuong">Công Thương</SelectItem>
                        <SelectItem value="khcn">Khoa học - Công nghệ</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label>Địa chỉ *</Label>
                  <Input placeholder="Số 44 Yết Kiêu, Hoàn Kiếm, Hà Nội" value={gov.diaChi} onChange={(e) => setGov({...gov, diaChi: e.target.value})} />
                </div>

                <Separator />
                <h3 className="font-semibold text-base text-info">Người đại diện</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>Họ và tên *</Label>
                    <Input value={gov.nguoiDaiDien} onChange={(e) => setGov({...gov, nguoiDaiDien: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Chức vụ *</Label>
                    <Input value={gov.chucVu} onChange={(e) => setGov({...gov, chucVu: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Email công vụ *</Label>
                    <Input value={gov.email} onChange={(e) => setGov({...gov, email: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Số điện thoại</Label>
                    <Input value={gov.sdt} onChange={(e) => setGov({...gov, sdt: e.target.value})} />
                  </div>
                </div>

                <Separator />
                <h3 className="font-semibold text-base text-info">Mục đích sử dụng</h3>
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <Label>Mục đích sử dụng Sàn DL</Label>
                    <AutoResizeTextarea placeholder="Tra cứu, xác thực thông tin công dân phục vụ giải quyết TTHC..." value={gov.mucDichSuDung} onChange={(e) => setGov({...gov, mucDichSuDung: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Quy mô dự kiến</Label>
                    <Input placeholder="50.000-100.000 lượt/tháng" value={gov.quyMoDuKien} onChange={(e) => setGov({...gov, quyMoDuKien: e.target.value})} />
                  </div>
                </div>

                <Button onClick={() => setStep("account")} className="w-full h-11">
                  Tiếp tục <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}

            {/* Step 4: Account */}
            {step === "account" && (
              <div className="space-y-5">
                <CardTitle className="text-lg text-center">Tạo tài khoản đăng nhập</CardTitle>
                <p className="text-base text-muted-foreground text-center">Nhập email và mật khẩu. Hệ thống sẽ gửi mã OTP xác thực.</p>
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <Label>Email đăng nhập *</Label>
                    <Input type="email" placeholder="email@company.vn" value={account.email} onChange={(e) => setAccount({...account, email: e.target.value})} className="h-11" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Mật khẩu *</Label>
                    <Input type="password" placeholder="Tối thiểu 8 ký tự" value={account.password} onChange={(e) => setAccount({...account, password: e.target.value})} className="h-11" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Xác nhận mật khẩu *</Label>
                    <Input type="password" placeholder="Nhập lại mật khẩu" value={account.confirmPassword} onChange={(e) => setAccount({...account, confirmPassword: e.target.value})} className="h-11" />
                  </div>
                  <div className="flex items-start gap-2">
                    <Checkbox id="terms" />
                    <Label htmlFor="terms" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                      Tôi đồng ý với <span className="text-info font-medium">Điều khoản sử dụng</span> và <span className="text-info font-medium">Chính sách bảo mật</span> của Sàn Dữ liệu Quốc gia
                    </Label>
                  </div>
                </div>
                <Button onClick={handleSendOTP} className="w-full h-11" disabled={loading}>
                  {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  Gửi mã OTP xác thực
                </Button>
              </div>
            )}

            {/* Step 5: OTP */}
            {step === "otp" && (
              <div className="space-y-5 text-center">
                <CardTitle className="text-lg">Xác thực OTP</CardTitle>
                <p className="text-base text-muted-foreground">Nhập mã OTP 6 số đã gửi tới <strong>{account.email}</strong></p>
                <div className="flex justify-center">
                  <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                    <InputOTPGroup>
                      {[0,1,2,3,4,5].map(i => <InputOTPSlot key={i} index={i} className="w-11 h-11" />)}
                    </InputOTPGroup>
                  </InputOTP>
                </div>
                <Button onClick={handleVerifyOTP} className="w-full h-11" disabled={loading || otp.length !== 6}>
                  {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  Xác thực & Đăng ký
                </Button>
                <Button variant="ghost" className="w-full text-base text-muted-foreground" onClick={() => toast.info("Đã gửi lại mã OTP")}>
                  Gửi lại mã OTP
                </Button>
              </div>
            )}

            {/* Done */}
            {step === "done" && (
              <div className="text-center space-y-5 py-4">
                <div className="flex justify-center">
                  <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center">
                    <CheckCircle2 className="w-12 h-12 text-success" />
                  </div>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Đăng ký thành công!</h2>
                  <p className="text-base text-muted-foreground mt-2 max-w-sm mx-auto">
                    Hồ sơ của bạn đã được ghi nhận. Hệ thống sẽ xét duyệt và thông báo kết quả qua email.
                  </p>
                </div>
                <Button onClick={() => navigate("/login")} className="w-full h-11">
                  Quay lại đăng nhập
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {step === "type" && (
          <p className="text-center text-sm text-primary-foreground/50 mt-4">
            Đã có tài khoản? <Link to="/login" className="text-gold hover:underline">Đăng nhập</Link>
          </p>
        )}
      </div>
    </div>
  );
};

export default Register;
