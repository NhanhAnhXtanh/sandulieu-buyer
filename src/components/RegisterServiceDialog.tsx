import { useState } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { ServiceData } from "@/data/services";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Database } from "lucide-react";

const unitOptions = ["VND/bộ/tháng", "VND/bộ/quý", "VND/bộ/năm", "VND/bộ (1 lần)"];

interface RegisterServiceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  service: ServiceData;
}

const RegisterServiceDialog = ({ open, onOpenChange, service }: RegisterServiceDialogProps) => {
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState("1");
  const [autoRenew, setAutoRenew] = useState(false);
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [selectedUnit, setSelectedUnit] = useState(service.priceUnit || unitOptions[0]);

  const getUsageDuration = () => {
    if (service.priceType === "fixed") {
      const qty = parseInt(quantity) || 1;
      const unitMap: Record<string, string> = {
        "VND/bộ/tháng": `${qty} tháng`,
        "VND/bộ/quý": `${qty} quý`,
        "VND/bộ/năm": `${qty} năm`,
        "VND/bộ (1 lần)": "Vĩnh viễn",
      };
      return unitMap[selectedUnit] || `${qty} kỳ`;
    }
    if (dateFrom && dateTo) return `${dateFrom} → ${dateTo}`;
    return "Không giới hạn";
  };

  const handleRegister = () => {
    onOpenChange(false);
    toast.success("Đăng ký thành công! Dịch vụ đang chờ duyệt.", {
      description: "Bạn có thể theo dõi tại Dịch vụ đã đăng ký",
    });
    navigate("/buyer/subscriptions");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px]">
        <DialogHeader>
          <DialogTitle>Đăng ký sử dụng dịch vụ</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          {/* Service info */}
          <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-primary" />
              <span className="font-semibold text-foreground text-sm">{service.name}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-muted-foreground">Mã dịch vụ:</span>{" "}
                <span className="font-medium text-foreground">{service.id}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Nhà cung cấp:</span>{" "}
                <span className="font-medium text-foreground">{service.provider}</span>
              </div>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">Giá:</span>{" "}
              <span className="font-bold text-primary">{service.price}</span>{" "}
              {service.priceUnit && <span className="text-muted-foreground">({service.priceUnit})</span>}
            </div>
          </div>

          {service.priceType === "fixed" ? (
            <>
              <div>
                <Label>Đơn vị tính *</Label>
                <Select value={selectedUnit} onValueChange={setSelectedUnit}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {unitOptions.map((u) => (
                      <SelectItem key={u} value={u}>{u}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Số lượng *</Label>
                <Input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Thời gian sử dụng</Label>
                <p className="text-sm text-foreground mt-1 font-medium">
                  {getUsageDuration()} kể từ ngày hoàn thành bàn giao đơn hàng
                </p>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Thành tiền</span>
                <span className="text-lg font-bold text-primary">
                  {service.price} × {quantity}
                </span>
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="text-sm font-medium text-foreground">Tự động gia hạn</p>
                  <p className="text-xs text-muted-foreground">Tự động gia hạn khi hết hạn sử dụng</p>
                </div>
                <Switch checked={autoRenew} onCheckedChange={setAutoRenew} />
              </div>
            </>
          ) : (
            <>
              <div>
                <Label>Thời gian sử dụng (không bắt buộc)</Label>
                <p className="text-xs text-muted-foreground mt-0.5 mb-2">
                  Nếu nhập, hết ngày này sẽ tự động dừng cung cấp dịch vụ
                </p>
                <div className="flex items-center gap-2">
                  <Input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="flex-1" />
                  <span className="text-muted-foreground">→</span>
                  <Input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="flex-1" />
                </div>
              </div>
            </>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Hủy
          </Button>
          <Button onClick={handleRegister}>
            Xác nhận đăng ký
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default RegisterServiceDialog;
