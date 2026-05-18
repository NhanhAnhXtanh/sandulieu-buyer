import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Database, LogIn, UserPlus } from "lucide-react";
import TopContactBar from "./TopContactBar";

const PublicHeader = () => {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <TopContactBar />
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
            <Database className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-bold text-foreground">Sàn Dữ liệu Quốc gia</p>
            <p className="text-[11px] text-muted-foreground">Khu vực công khai</p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          <Link to="/public/news"><Button variant="ghost" size="sm">Tin tức</Button></Link>
          <Link to="/public/catalog"><Button variant="ghost" size="sm">Catalog dịch vụ</Button></Link>
          <Link to="/public/auctions"><Button variant="ghost" size="sm">Đấu giá</Button></Link>
          <Link to="/public/demands"><Button variant="ghost" size="sm">Nhu cầu mua/bán</Button></Link>
          <Link to="/public/faq"><Button variant="ghost" size="sm">FAQ</Button></Link>
          <Link to="/public/contact"><Button variant="ghost" size="sm">Liên hệ</Button></Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-1.5" onClick={() => navigate("/register")}>
            <UserPlus className="w-4 h-4" /> Đăng ký
          </Button>
          <Button size="sm" className="gap-1.5" onClick={() => navigate("/login")}>
            <LogIn className="w-4 h-4" /> Đăng nhập
          </Button>
        </div>
      </div>
    </header>
  );
};

export default PublicHeader;
