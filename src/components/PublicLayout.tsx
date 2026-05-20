import { ReactNode } from "react";
import PublicHeader from "./PublicHeader";
import TopContactBar from "./TopContactBar";
import { Link } from "react-router-dom";

const PublicLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <PublicHeader />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border bg-muted/30 pt-6 mt-12">
        <div className="container mx-auto px-4 pb-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Sàn Dữ liệu Quốc gia. Khu vực công khai dành cho khách tham khảo.</p>
          <div className="flex gap-3 flex-wrap">
            <Link to="/public/news" className="hover:text-foreground">Tin tức</Link>
            <Link to="/public/faq" className="hover:text-foreground">FAQ</Link>
            <Link to="/public/contact" className="hover:text-foreground">Liên hệ</Link>
            <Link to="/login" className="hover:text-foreground">Đăng nhập</Link>
          </div>
        </div>
        <TopContactBar />
      </footer>
    </div>
  );
};

export default PublicLayout;
