import { Building2, Globe, Phone, Mail } from "lucide-react";

const TopContactBar = () => {
  return (
    <div className="w-full bg-primary text-primary-foreground text-xs">
      <div className="container mx-auto px-4 py-2 flex flex-wrap items-center justify-center gap-x-8 gap-y-1">
        <span className="flex items-center gap-1.5">
          <Building2 className="w-3.5 h-3.5 opacity-80" />
          Cơ quan chủ quản: <span className="font-medium">Văn phòng Chính phủ</span>
        </span>
        <a
          href="https://www.dichvucong.gov.vn"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 hover:underline"
        >
          <Globe className="w-3.5 h-3.5 opacity-80" />
          www.dichvucong.gov.vn
        </a>
        <span className="flex items-center gap-1.5">
          <Phone className="w-3.5 h-3.5 opacity-80" />
          Tổng đài hỗ trợ: <span className="font-medium">18001096</span>
        </span>
        <a href="mailto:dichvucong@chinhphu.vn" className="flex items-center gap-1.5 hover:underline">
          <Mail className="w-3.5 h-3.5 opacity-80" />
          Email: dichvucong@chinhphu.vn
        </a>
      </div>
    </div>
  );
};

export default TopContactBar;
