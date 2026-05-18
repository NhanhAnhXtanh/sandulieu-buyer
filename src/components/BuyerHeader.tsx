import { Search, Bell, HelpCircle, Settings } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import TopContactBar from "./TopContactBar";

const BuyerHeader = () => {
  return (
    <div className="shrink-0">
      <TopContactBar />
      <header className="h-14 border-b border-border bg-card flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="text-xs font-semibold border-info text-info">
            BÊN MUA
          </Badge>
          <span className="text-sm text-muted-foreground">Sàn Dữ liệu Quốc gia</span>
        </div>

        <div className="flex-1 max-w-lg mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Tìm dịch vụ, bộ dữ liệu, giao dịch..."
              className="pl-9 h-9 text-sm"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 rounded-md hover:bg-muted transition-colors">
            <HelpCircle className="w-4 h-4 text-muted-foreground" />
          </button>
          <button className="p-2 rounded-md hover:bg-muted transition-colors relative">
            <Bell className="w-4 h-4 text-muted-foreground" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
          </button>
          <button className="p-2 rounded-md hover:bg-muted transition-colors">
            <Settings className="w-4 h-4 text-muted-foreground" />
          </button>

          <div className="flex items-center gap-2 ml-2">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-info text-info-foreground text-xs">NA</AvatarFallback>
            </Avatar>
            <div className="text-right">
              <p className="text-sm font-medium leading-none">Nguyễn Văn An</p>
              <p className="text-xs text-muted-foreground">Công ty TNHH FinTech Việt</p>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default BuyerHeader;
