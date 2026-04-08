import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  ShoppingCart,
  Trash2,
  FileText,
  CreditCard,
  Building2,
  Wallet,
  Shield,
} from "lucide-react";
import { useState } from "react";

interface CartItem {
  id: string;
  code: string;
  title: string;
  provider: string;
  plan: string;
  calls: string;
  duration: string;
  price: number;
  isFree: boolean;
  hasConsent: boolean;
}

const initialCartItems: CartItem[] = [
  {
    id: "1",
    code: "DV-DC-001",
    title: "Xác thực định danh công dân qua VNeID",
    provider: "Cục Cảnh sát QLHC về TTXH",
    plan: "Doanh nghiệp",
    calls: "100.000 calls/tháng",
    duration: "12 tháng",
    price: 18000000,
    isFree: false,
    hasConsent: true,
  },
  {
    id: "2",
    code: "DV-DN-042",
    title: "Tra cứu thông tin doanh nghiệp",
    provider: "Cục QLĐKKD",
    plan: "Tiêu chuẩn",
    calls: "50.000 calls/tháng",
    duration: "12 tháng",
    price: 9500000,
    isFree: false,
    hasConsent: false,
  },
  {
    id: "3",
    code: "DV-GD-089",
    title: "Danh mục trường học toàn quốc",
    provider: "Bộ Giáo dục & Đào tạo",
    plan: "Open Data",
    calls: "Tải về định kỳ",
    duration: "Không thời hạn",
    price: 0,
    isFree: true,
    hasConsent: false,
  },
];

const formatCurrency = (amount: number) => {
  return amount.toLocaleString("vi-VN") + " đ";
};

const BuyerCart = () => {
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [paymentMethod, setPaymentMethod] = useState("wallet");
  const [agreeData, setAgreeData] = useState(true);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [agreeReport, setAgreeReport] = useState(false);

  const removeItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearAll = () => {
    setCartItems([]);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const vat = Math.round(subtotal * 0.08);
  const platformFee = 0;
  const total = subtotal + vat + platformFee;

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          {/* Title */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">Giỏ hàng</h1>
            <p className="text-muted-foreground mt-1">
              Xem xét và thanh toán các dịch vụ dữ liệu bạn đã chọn
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Cart Items + Consent */}
            <div className="lg:col-span-2 space-y-6">
              {/* Cart Items */}
              <Card className="overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b">
                  <h2 className="font-semibold text-foreground flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4" />
                    {cartItems.length} dịch vụ trong giỏ
                  </h2>
                  {cartItems.length > 0 && (
                    <button
                      onClick={clearAll}
                      className="text-sm text-destructive hover:underline"
                    >
                      Xóa tất cả
                    </button>
                  )}
                </div>

                {cartItems.length === 0 ? (
                  <div className="p-10 text-center text-muted-foreground">
                    <ShoppingCart className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p>Giỏ hàng trống</p>
                  </div>
                ) : (
                  <div className="divide-y">
                    {cartItems.map((item) => (
                      <div key={item.id} className="px-5 py-4 flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0 mt-1">
                          <FileText className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs text-muted-foreground font-mono">
                              {item.code}
                            </span>
                            {item.hasConsent && (
                              <Badge className="bg-[hsl(var(--success))] text-white border-0 text-xs px-1.5 py-0">
                                Consent
                              </Badge>
                            )}
                          </div>
                          <h3 className="font-semibold text-foreground">{item.title}</h3>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {item.provider}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            Gói: {item.plan} · {item.calls} · {item.duration}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className={`font-semibold ${item.isFree ? "text-[hsl(var(--success))]" : "text-foreground"}`}>
                            {item.isFree ? "Miễn phí" : formatCurrency(item.price)}
                          </p>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-xs text-destructive hover:underline mt-2 flex items-center gap-1 ml-auto"
                          >
                            <Trash2 className="w-3 h-3" />
                            Xóa
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>

              {/* Consent */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                  <Shield className="w-4 h-4" />
                  Xác nhận đồng ý dữ liệu
                </h3>
                <div className="space-y-3">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <Checkbox
                      checked={agreeData}
                      onCheckedChange={(v) => setAgreeData(!!v)}
                      className="mt-0.5"
                    />
                    <span className="text-sm text-foreground">
                      Tôi cam kết sử dụng dữ liệu đúng mục đích đã đăng ký, tuân thủ{" "}
                      <span className="text-[hsl(var(--info))] font-medium">
                        Nghị định 13/2023/NĐ-CP
                      </span>{" "}
                      về bảo vệ dữ liệu cá nhân và{" "}
                      <span className="text-[hsl(var(--info))] font-medium">
                        Luật Bảo vệ Dữ liệu Cá nhân 2025
                      </span>
                      .
                    </span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <Checkbox
                      checked={agreeTerms}
                      onCheckedChange={(v) => setAgreeTerms(!!v)}
                      className="mt-0.5"
                    />
                    <span className="text-sm text-foreground">
                      Tôi đồng ý với{" "}
                      <span className="text-[hsl(var(--info))] font-medium">
                        Thỏa thuận cấp phép dữ liệu
                      </span>{" "}
                      và các điều khoản{" "}
                      <span className="text-[hsl(var(--info))] font-medium">Usage Control</span>
                      : không chuyển tiếp cho bên thứ ba, tự động xóa khi hết hạn hợp đồng.
                    </span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <Checkbox
                      checked={agreeReport}
                      onCheckedChange={(v) => setAgreeReport(!!v)}
                      className="mt-0.5"
                    />
                    <span className="text-sm text-muted-foreground">
                      Đăng ký nhận báo cáo tháng về lưu lượng khai thác và hóa đơn điện tử qua email.
                    </span>
                  </label>
                </div>
              </Card>
            </div>

            {/* Right: Order Summary + Payment */}
            <div className="space-y-6">
              {/* Order Summary */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Tóm tắt đơn hàng</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Tạm tính</span>
                    <span className="text-foreground">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">VAT (8%)</span>
                    <span className="text-foreground">{formatCurrency(vat)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Phí nền tảng</span>
                    <span className="text-[hsl(var(--success))]">Miễn phí</span>
                  </div>
                  <div className="border-t pt-3 flex items-center justify-between">
                    <span className="font-semibold text-foreground">Tổng cộng</span>
                    <span className="text-2xl font-bold text-[hsl(var(--info))]">
                      {formatCurrency(total)}
                    </span>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-[hsl(var(--warning))]/10 rounded-md text-xs text-[hsl(var(--warning))]">
                  Xuất hóa đơn VAT: Công ty TNHH FinTech Việt · MST: 0108234567
                </div>
              </Card>

              {/* Payment Method */}
              <Card className="p-5">
                <h3 className="font-semibold text-foreground mb-4">Phương thức thanh toán</h3>
                <div className="space-y-3">
                  {[
                    {
                      value: "wallet",
                      icon: Wallet,
                      label: "Ví điện tử SDL (52.4M VND)",
                    },
                    {
                      value: "bank",
                      icon: Building2,
                      label: "Chuyển khoản ngân hàng",
                    },
                    {
                      value: "card",
                      icon: CreditCard,
                      label: "Thẻ tín dụng / Visa / MC",
                    },
                  ].map((method) => (
                    <label
                      key={method.value}
                      className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                        paymentMethod === method.value
                          ? "border-[hsl(var(--info))] bg-[hsl(var(--info))]/5"
                          : "border-border hover:border-muted-foreground/30"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.value}
                        checked={paymentMethod === method.value}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="accent-[hsl(var(--info))]"
                      />
                      <method.icon className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-foreground">{method.label}</span>
                    </label>
                  ))}
                </div>
              </Card>

              {/* Checkout Button */}
              <Button
                className="w-full gap-2 bg-[hsl(var(--primary))] hover:bg-[hsl(var(--primary))]/90 text-primary-foreground py-6 text-base"
                disabled={cartItems.length === 0 || !agreeData || !agreeTerms}
              >
                <CreditCard className="w-5 h-5" />
                Tiến hành thanh toán
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyerCart;
