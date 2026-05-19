import { Building2, Globe, Phone, Mail } from "lucide-react";

const TopContactBar = () => {
  return (
    <div className="w-full bg-[#8b2424] text-white text-xs">
      <div className="container mx-auto px-4 py-2 flex flex-wrap items-center justify-center gap-x-8 gap-y-1">
        <span className="flex items-center gap-1.5">
          <Building2 className="w-3.5 h-3.5 opacity-80" />
          Đơn vị vận hành: <span className="font-medium">Trung tâm Dữ liệu Quốc gia - Bộ Công An</span>
        </span>
        <a
          href="https://sandulieu.gov.vn"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 hover:underline"
        >
          <Globe className="w-3.5 h-3.5 opacity-80" />
          sandulieu.gov.vn
        </a>
        <span className="flex items-center gap-1.5">
          <Phone className="w-3.5 h-3.5 opacity-80" />
          Tổng đài hỗ trợ: <span className="font-medium">1900 xxxx</span>
        </span>
        <a href="mailto:support@sandulieu.gov.vn" className="flex items-center gap-1.5 hover:underline">
          <Mail className="w-3.5 h-3.5 opacity-80" />
          Email: support@sandulieu.gov.vn
        </a>
      </div>
    </div>
  );
};

export default TopContactBar;
