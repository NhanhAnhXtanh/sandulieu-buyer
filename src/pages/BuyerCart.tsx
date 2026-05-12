import { useNavigate, useSearchParams } from "react-router-dom";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  ShoppingCart, Trash2, FileText, CreditCard, Building2, Wallet, Shield,
  Plus, Search, Database, X, Check, Copy, QrCode, ArrowRight, ArrowLeft,
  ChevronRight, AlertCircle,
} from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useCart, CartItem } from "@/contexts/CartContext";
import { services } from "@/data/services";

const formatCurrency = (amount: number) => amount.toLocaleString("vi-VN") + " đ";

const WALLET_BALANCE = 52400000;

const bankAccounts = [
  { id: "1", bank: "Vietcombank", number: "0021000123456", name: "CÔNG TY TNHH FINTECH VIỆT", isDefault: true },
  { id: "2", bank: "Techcombank", number: "19038888123456", name: "CÔNG TY TNHH FINTECH VIỆT", isDefault: false },
];

const BuyerCart = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isBuyMode = searchParams.get("mode") === "buy";
  const buySid = searchParams.get("sid");
  const { items, removeItem, clearAll, addItem, isInCart } = useCart();
  const [selectedIds, setSelectedIds] = useState<string[]>(buySid ? [buySid] : []);
  const [currentStep, setCurrentStep] = useState(isBuyMode && buySid ? 2 : 1); // 1=cart, 2=summary, 3=payment, 4=consent

  useEffect(() => {
    if (isBuyMode && buySid && !selectedIds.includes(buySid)) {
      setSelectedIds([buySid]);
      setCurrentStep((s) => (s === 1 ? 2 : s));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isBuyMode, buySid]);
  const [addServiceOpen, setAddServiceOpen] = useState(false);
  const [serviceSearch, setServiceSearch] = useState("");

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState("wallet");
  const [selectedBankId, setSelectedBankId] = useState(bankAccounts.find(b => b.isDefault)?.id || "1");
  const [useOtherBank, setUseOtherBank] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("");

  // Consent
  const [agreeData, setAgreeData] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreeReport, setAgreeReport] = useState(false);

  const selectedItems = items.filter(i => selectedIds.includes(i.serviceId));
  const fixedItems = selectedItems.filter(i => i.priceType === "fixed");
  const perCallItems = selectedItems.filter(i => i.priceType === "per_call");

  // Only fixed items count toward total
  const fixedSubtotal = fixedItems.reduce((s, i) => s + i.priceNumeric, 0);
  const vat = Math.round(fixedSubtotal * 0.08);
  const total = fixedSubtotal + vat;

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const toggleAll = () => {
    if (selectedIds.length === items.length) setSelectedIds([]);
    else setSelectedIds(items.map(i => i.serviceId));
  };

  const filteredServices = services.filter(s =>
    !isInCart(s.id) &&
    (serviceSearch === "" || s.name.toLowerCase().includes(serviceSearch.toLowerCase()) || s.id.toLowerCase().includes(serviceSearch.toLowerCase()))
  );

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Đã sao chép");
  };

  const steps = ["Chọn dịch vụ", "Tóm tắt đơn hàng", "Phương thức thanh toán", "Cam kết"];
  const walletSufficient = WALLET_BALANCE >= total;

  const handlePlaceOrder = () => {
    toast.success("Đã đặt hàng thành công!");
    const orderId = `ORD-${Date.now()}`;
    navigate(`/buyer/orders/${orderId}`);
  };

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">{isBuyMode ? "Mua hàng" : "Giỏ hàng"}</h1>
            <p className="text-muted-foreground mt-1">Xem xét và thanh toán các dịch vụ dữ liệu bạn đã chọn</p>
          </div>

          {/* Step indicator - always show when items selected */}
          {selectedIds.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-2">
                {steps.map((step, idx) => (
                  <div key={step} className="flex items-center gap-2">
                    <div
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium cursor-pointer transition-colors ${
                        currentStep === idx + 1 ? "bg-primary text-primary-foreground"
                        : currentStep > idx + 1 ? "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]"
                        : "bg-muted text-muted-foreground"
                      }`}
                      onClick={() => { if (idx + 1 < currentStep) setCurrentStep(idx + 1); }}
                    >
                      {currentStep > idx + 1 ? <Check className="w-3.5 h-3.5" /> : <span>{idx + 1}</span>}
                      <span>{step}</span>
                    </div>
                    {idx < steps.length - 1 && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep === 1 ? (
            /* Step 1: Cart view with checkboxes */
            <div className="space-y-6">
              <Card className="overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      checked={items.length > 0 && selectedIds.length === items.length}
                      onCheckedChange={toggleAll}
                    />
                    <h2 className="font-semibold text-foreground flex items-center gap-2">
                      <ShoppingCart className="w-4 h-4" />
                      {items.length} dịch vụ trong giỏ
                    </h2>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setAddServiceOpen(true)}>
                      <Plus className="w-4 h-4" /> Thêm dịch vụ
                    </Button>
                    {items.length > 0 && (
                      <button onClick={() => { clearAll(); setSelectedIds([]); }} className="text-sm text-destructive hover:underline">Xóa tất cả</button>
                    )}
                  </div>
                </div>

                {items.length === 0 ? (
                  <div className="p-10 text-center text-muted-foreground">
                    <ShoppingCart className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p>Giỏ hàng trống</p>
                  </div>
                ) : (
                  <div className="divide-y">
                    {items.map((item) => (
                      <CartItemRow
                        key={item.serviceId}
                        item={item}
                        selected={selectedIds.includes(item.serviceId)}
                        checked={selectedIds.includes(item.serviceId)}
                        onToggle={() => toggleSelect(item.serviceId)}
                        onRemove={() => { removeItem(item.serviceId); setSelectedIds(prev => prev.filter(x => x !== item.serviceId)); }}
                      />
                    ))}
                  </div>
                )}
              </Card>

              {selectedIds.length > 0 && (
                <div className="flex justify-end">
                  <Button className="gap-2" onClick={() => setCurrentStep(2)}>
                    Tiến hành thanh toán ({selectedIds.length} dịch vụ) <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
          ) : (
            /* Steps 2-4 */
            <div className="space-y-6">
              {currentStep === 2 && (
                <Card className="p-5">
                  <h3 className="font-semibold text-foreground mb-4">Tóm tắt đơn hàng</h3>
                  {fixedItems.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-muted-foreground mb-2">Dịch vụ giá cố định ({fixedItems.length})</h4>
                      <div className="space-y-2">
                        {fixedItems.map(item => (
                          <div key={item.serviceId} className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2 min-w-0 flex-1">
                              <span className="text-xs font-mono text-muted-foreground">{item.serviceId}</span>
                              <span className="truncate text-foreground">{item.name}</span>
                            </div>
                            <span className="font-medium text-foreground shrink-0 ml-2">
                              {item.free ? "Miễn phí" : `${item.price} (${item.priceUnit})`}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {perCallItems.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-muted-foreground mb-2">Dịch vụ trả theo lượt dùng ({perCallItems.length})</h4>
                      <div className="space-y-2">
                        {perCallItems.map(item => (
                          <div key={item.serviceId} className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2 min-w-0 flex-1">
                              <span className="text-xs font-mono text-muted-foreground">{item.serviceId}</span>
                              <span className="truncate text-foreground">{item.name}</span>
                            </div>
                            <span className="font-medium text-muted-foreground shrink-0 ml-2 italic">
                              Đơn giá: {item.price} ({item.priceUnit})
                            </span>
                          </div>
                        ))}
                        <p className="text-xs text-muted-foreground italic mt-1">
                          * Dịch vụ trả theo lượt dùng chỉ tính phí khi sử dụng, chưa tính vào tổng đơn hàng.
                        </p>
                      </div>
                    </div>
                  )}
                  <Separator className="my-3" />
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-muted-foreground">Tạm tính (giá cố định)</span><span>{formatCurrency(fixedSubtotal)}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">VAT (8%)</span><span>{formatCurrency(vat)}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Phí nền tảng</span><span className="text-[hsl(var(--success))]">Miễn phí</span></div>
                    <Separator />
                    <div className="flex justify-between pt-1">
                      <span className="font-semibold">Tổng cộng</span>
                      <span className="text-xl font-bold text-[hsl(var(--info))]">{formatCurrency(total)}</span>
                    </div>
                  </div>
                  <div className="mt-4 p-3 bg-[hsl(var(--warning))]/10 rounded-md text-xs text-[hsl(var(--warning))]">
                    Xuất hóa đơn VAT: Công ty TNHH FinTech Việt · MST: 0108234567
                  </div>
                </Card>
              )}

              {currentStep === 3 && (
                <Card className="p-5">
                  <h3 className="font-semibold text-foreground mb-4">Phương thức thanh toán</h3>
                  <div className="space-y-3">
                    {/* Wallet */}
                    <label className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${paymentMethod === "wallet" ? "border-[hsl(var(--info))] bg-[hsl(var(--info))]/5" : "border-border hover:border-muted-foreground/30"}`}>
                      <input type="radio" name="payment" value="wallet" checked={paymentMethod === "wallet"} onChange={(e) => setPaymentMethod(e.target.value)} className="accent-[hsl(var(--info))]" />
                      <Wallet className="w-4 h-4 text-muted-foreground" />
                      <div className="flex-1">
                        <span className="text-sm text-foreground">Ví điện tử SDL</span>
                        <span className="text-xs text-muted-foreground ml-2">({formatCurrency(WALLET_BALANCE)})</span>
                      </div>
                    </label>
                    {paymentMethod === "wallet" && (
                      <div className={`ml-8 p-3 rounded-md text-sm ${walletSufficient ? "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]" : "bg-destructive/10 text-destructive"}`}>
                        {walletSufficient ? (
                          <div className="flex items-center gap-2"><Check className="w-4 h-4" /> Số dư đủ để thanh toán</div>
                        ) : (
                          <div className="flex items-center gap-2"><AlertCircle className="w-4 h-4" /> Số dư không đủ. Vui lòng nạp thêm {formatCurrency(total - WALLET_BALANCE)}</div>
                        )}
                      </div>
                    )}

                    {/* Bank */}
                    <label className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${paymentMethod === "bank" ? "border-[hsl(var(--info))] bg-[hsl(var(--info))]/5" : "border-border hover:border-muted-foreground/30"}`}>
                      <input type="radio" name="payment" value="bank" checked={paymentMethod === "bank"} onChange={(e) => { setPaymentMethod(e.target.value); setUseOtherBank(false); }} className="accent-[hsl(var(--info))]" />
                      <Building2 className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-foreground">Chuyển khoản ngân hàng</span>
                    </label>
                    {paymentMethod === "bank" && (
                      <div className="ml-8 space-y-3">
                        {!useOtherBank && (
                          <div className="space-y-2">
                            <Label className="text-xs font-medium text-muted-foreground">Chọn tài khoản đã lưu</Label>
                            {bankAccounts.map(acc => (
                              <label key={acc.id} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer text-sm ${selectedBankId === acc.id ? "border-[hsl(var(--info))] bg-[hsl(var(--info))]/5" : "border-border"}`}>
                                <input type="radio" name="bankAcc" value={acc.id} checked={selectedBankId === acc.id} onChange={() => setSelectedBankId(acc.id)} className="accent-[hsl(var(--info))]" />
                                <div>
                                  <span className="font-medium text-foreground">{acc.bank}</span>
                                  <span className="text-muted-foreground ml-2">{acc.number}</span>
                                  {acc.isDefault && <Badge variant="secondary" className="ml-2 text-[10px]">Mặc định</Badge>}
                                </div>
                              </label>
                            ))}
                          </div>
                        )}
                        <Button variant="ghost" size="sm" className="text-[hsl(var(--info))]" onClick={() => setUseOtherBank(!useOtherBank)}>
                          {useOtherBank ? "Chọn tài khoản đã lưu" : "Sử dụng tài khoản khác"}
                        </Button>
                        {useOtherBank && (
                          <div className="border rounded-lg p-4 space-y-3 bg-muted/30">
                            <div className="flex items-center justify-center mb-3">
                              <div className="w-40 h-40 bg-muted rounded-lg flex items-center justify-center border">
                                <QrCode className="w-20 h-20 text-muted-foreground" />
                              </div>
                            </div>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Ngân hàng thụ hưởng</span>
                                <span className="font-medium text-foreground">Vietcombank</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Số tài khoản</span>
                                <div className="flex items-center gap-1">
                                  <span className="font-mono font-medium text-foreground">0021000999888</span>
                                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => copyToClipboard("0021000999888")}><Copy className="w-3 h-3" /></Button>
                                </div>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Chủ tài khoản</span>
                                <span className="font-medium text-foreground">SÀN DỮ LIỆU QUỐC GIA</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Số tiền</span>
                                <span className="font-bold text-[hsl(var(--info))]">{formatCurrency(total)}</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Nội dung CK</span>
                                <div className="flex items-center gap-1">
                                  <span className="font-mono text-foreground text-xs">FTV 0108234567 THANHTOAN</span>
                                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => copyToClipboard("FTV 0108234567 THANHTOAN")}><Copy className="w-3 h-3" /></Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Credit Card */}
                    <label className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${paymentMethod === "card" ? "border-[hsl(var(--info))] bg-[hsl(var(--info))]/5" : "border-border hover:border-muted-foreground/30"}`}>
                      <input type="radio" name="payment" value="card" checked={paymentMethod === "card"} onChange={(e) => setPaymentMethod(e.target.value)} className="accent-[hsl(var(--info))]" />
                      <CreditCard className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-foreground">Thẻ tín dụng / Visa / MC</span>
                    </label>
                    {paymentMethod === "card" && (
                      <div className="ml-8 space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <Label className="text-xs">Số thẻ</Label>
                            <Input placeholder="0000 0000 0000 0000" value={cardNumber} onChange={e => setCardNumber(e.target.value)} />
                          </div>
                          <div>
                            <Label className="text-xs">Tên chủ thẻ (viết hoa)</Label>
                            <Input placeholder="NGUYEN VAN A" value={cardName} onChange={e => setCardName(e.target.value.toUpperCase())} className="uppercase" />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <Label className="text-xs">Ngày hết hạn</Label>
                            <Input placeholder="MM/YY" value={cardExpiry} onChange={e => setCardExpiry(e.target.value)} />
                          </div>
                          <div>
                            <Label className="text-xs">CVV</Label>
                            <Input placeholder="***" type="password" value={cardCvv} onChange={e => setCardCvv(e.target.value)} />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              )}

              {currentStep === 4 && (
                <Card className="p-5">
                  <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                    <Shield className="w-4 h-4" />
                    Xác nhận đồng ý dữ liệu
                  </h3>
                  <div className="space-y-3">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <Checkbox checked={agreeData} onCheckedChange={(v) => setAgreeData(!!v)} className="mt-0.5" />
                      <span className="text-sm text-foreground">
                        Tôi cam kết sử dụng dữ liệu đúng mục đích đã đăng ký, tuân thủ{" "}
                        <span className="text-[hsl(var(--info))] font-medium">Nghị định 13/2023/NĐ-CP</span>{" "}
                        về bảo vệ dữ liệu cá nhân và{" "}
                        <span className="text-[hsl(var(--info))] font-medium">Luật Bảo vệ Dữ liệu Cá nhân 2025</span>.
                      </span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <Checkbox checked={agreeTerms} onCheckedChange={(v) => setAgreeTerms(!!v)} className="mt-0.5" />
                      <span className="text-sm text-foreground">
                        Tôi đồng ý với{" "}
                        <span className="text-[hsl(var(--info))] font-medium">Thỏa thuận cấp phép dữ liệu</span>{" "}
                        và các điều khoản{" "}
                        <span className="text-[hsl(var(--info))] font-medium">Usage Control</span>: không chuyển tiếp cho bên thứ ba, tự động xóa khi hết hạn hợp đồng.
                      </span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <Checkbox checked={agreeReport} onCheckedChange={(v) => setAgreeReport(!!v)} className="mt-0.5" />
                      <span className="text-sm text-muted-foreground">
                        Đăng ký nhận báo cáo tháng về lưu lượng khai thác và hóa đơn điện tử qua email.
                      </span>
                    </label>
                  </div>
                </Card>
              )}

              <div className="flex items-center justify-between">
                <Button variant="outline" className="gap-2" onClick={() => setCurrentStep(prev => prev - 1)}>
                  <ArrowLeft className="w-4 h-4" /> {currentStep === 2 ? "Quay lại giỏ hàng" : "Quay lại"}
                </Button>
                {currentStep < 4 ? (
                  <Button className="gap-2" onClick={() => setCurrentStep(prev => prev + 1)}>
                    Tiếp theo <ArrowRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button
                    className="gap-2"
                    disabled={!agreeData || !agreeTerms}
                    onClick={handlePlaceOrder}
                  >
                    <CreditCard className="w-5 h-5" /> Xác nhận thanh toán
                  </Button>
                )}
              </div>
            </div>
          )}

          {/* Add Service Dialog */}
          <Dialog open={addServiceOpen} onOpenChange={setAddServiceOpen}>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Thêm dịch vụ vào giỏ hàng</DialogTitle>
              </DialogHeader>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Tìm theo mã hoặc tên dịch vụ..." className="pl-9" value={serviceSearch} onChange={e => setServiceSearch(e.target.value)} />
              </div>
              <div className="space-y-3">
                {filteredServices.length === 0 ? (
                  <p className="text-center text-muted-foreground py-6">Không tìm thấy dịch vụ</p>
                ) : filteredServices.map(svc => (
                  <div key={svc.id} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-muted/30 transition-colors">
                    <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center shrink-0">
                      <Database className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-muted-foreground">{svc.id}</span>
                        <Badge className={`${svc.categoryColor} text-white text-[10px] px-1.5 py-0`}>{svc.category}</Badge>
                      </div>
                      <h4 className="text-sm font-medium text-foreground truncate">{svc.name}</h4>
                      <p className="text-xs text-muted-foreground">{svc.provider}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-medium text-foreground">{svc.price}</p>
                      {svc.priceUnit && <p className="text-[10px] text-muted-foreground">{svc.priceUnit}</p>}
                    </div>
                    <Button size="sm" className="shrink-0 gap-1" onClick={() => { addItem(svc); toast.success("Đã thêm", { description: svc.name }); }}>
                      <Plus className="w-3 h-3" /> Thêm
                    </Button>
                  </div>
                ))}
              </div>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
};

const CartItemRow = ({ item, selected, checked, onToggle, onRemove }: {
  item: CartItem;
  selected: boolean;
  checked: boolean;
  onToggle: () => void;
  onRemove: () => void;
}) => (
  <div className={`px-5 py-4 flex items-start gap-4 ${selected ? "bg-primary/5" : ""}`}>
    <Checkbox checked={checked} onCheckedChange={onToggle} className="mt-3" />
    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0 mt-1">
      <FileText className="w-5 h-5 text-muted-foreground" />
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xs text-muted-foreground font-mono">{item.serviceId}</span>
        <Badge className={`${item.categoryColor} text-white text-[10px] px-1.5 py-0`}>{item.category}</Badge>
        {item.formats.map(f => (
          <Badge key={f} variant="outline" className="text-[10px] px-1.5 py-0">{f}</Badge>
        ))}
      </div>
      <h3 className="font-semibold text-foreground">{item.name}</h3>
      <p className="text-xs text-muted-foreground mt-0.5">{item.provider}</p>
    </div>
    <div className="text-right shrink-0">
      <p className={`font-semibold ${item.free ? "text-[hsl(var(--success))]" : "text-foreground"}`}>
        {item.free ? "Miễn phí" : item.price}
      </p>
      {item.priceUnit && !item.free && (
        <p className="text-[10px] text-muted-foreground">{item.priceUnit}</p>
      )}
      <button onClick={onRemove} className="text-xs text-destructive hover:underline mt-2 flex items-center gap-1 ml-auto">
        <Trash2 className="w-3 h-3" /> Xóa
      </button>
    </div>
  </div>
);

export default BuyerCart;
