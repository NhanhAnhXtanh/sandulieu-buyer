export interface ServiceData {
  id: string;
  name: string;
  nameEn: string;
  provider: string;
  description: string;
  category: string;
  categoryColor: string;
  linhVuc: string;
  danhMuc: string;
  formats: string[];
  tags: string[];
  rating: number;
  reviewCount: number;
  sold: number;
  price: string;
  priceUnit: string;
  priceType: "fixed" | "per_call";
  free?: boolean;
  status: string;
  ngayDang: string;
  capNhatLanCuoi: string;
  tanSuatCapNhat: string;
  soBanGhi: string;
  noiDung: string[];
  qualityScore: number;
  qualityDetails: { label: string; score: number }[];
  reviews: { name: string; org: string; rating: number; date: string; comment: string }[];
  thumbnail?: string;
  productType?: string;
}

const PROVIDER = "CTCP Dữ liệu Tài chính Việt";

const defaultQuality = (score: number) => [
  { label: "Tính chính xác", score: Math.min(100, score + 2) },
  { label: "Tính nhất quán", score: score },
  { label: "Hợp lệ (validity)", score: Math.min(100, score + 4) },
  { label: "Độ đầy đủ", score: score - 2 },
  { label: "Tính kịp thời", score: score - 4 },
  { label: "Tính độc nhất", score: score + 1 },
];

export const services: ServiceData[] = [
  {
    id: "SP-TC-001",
    name: "Báo cáo tín dụng doanh nghiệp toàn diện",
    nameEn: "Comprehensive Enterprise Credit Report",
    provider: PROVIDER,
    description: "Báo cáo tín dụng 200K SME · cập nhật hàng quý · phù hợp cho ngân hàng & tổ chức cho vay.",
    category: "Tài chính",
    categoryColor: "bg-success",
    linhVuc: "Tài chính - Ngân hàng",
    danhMuc: "Tín dụng doanh nghiệp",
    formats: ["File"],
    tags: ["Credit Scoring", "SME", "Ngân hàng"],
    rating: 4.9,
    reviewCount: 48,
    sold: 142,
    price: "48.000.000 ₫",
    priceUnit: "VND/bộ/quý",
    priceType: "fixed",
    status: "Đang bán",
    productType: "Gói sản phẩm",
    ngayDang: "12/01/2025",
    capNhatLanCuoi: "02/04/2026",
    tanSuatCapNhat: "Hàng quý",
    soBanGhi: "842.000",
    noiDung: [
      "842.000 doanh nghiệp đang hoạt động",
      "Xếp hạng AAA → CCC theo chuẩn S&P",
      "Nợ xấu nhóm 1-5 (nếu có)",
      "Điểm tín dụng 0-1000 (cập nhật hàng tuần)",
      "Lịch sử thanh toán 5 năm gần nhất",
      "Doanh thu & lợi nhuận 3 năm",
    ],
    qualityScore: 94.2,
    qualityDetails: defaultQuality(94),
    reviews: [
      { name: "Nguyễn Văn Hùng", org: "VietinBank", rating: 5, date: "05/04/2026", comment: "Dữ liệu rất chi tiết và chính xác. Hỗ trợ tốt cho việc đánh giá tín dụng doanh nghiệp SME." },
      { name: "Trần Thị Lan", org: "SSI", rating: 5, date: "01/04/2026", comment: "Cập nhật kịp thời, schema rõ ràng. Đã tích hợp vào hệ thống scoring nội bộ thành công." },
      { name: "Lê Minh Đức", org: "Techcombank", rating: 4, date: "28/03/2026", comment: "Nhìn chung tốt, tuy nhiên một số doanh nghiệp mới thành lập chưa có đủ dữ liệu lịch sử." },
    ],
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=240&fit=crop",
  },
  {
    id: "SP-TC-002",
    name: "Chỉ số thị trường chứng khoán realtime",
    nameEn: "Realtime Stock Market Indices",
    provider: PROVIDER,
    description: "API streaming chỉ số thị trường realtime · 50ms latency · phục vụ trading & risk monitoring.",
    category: "Tài chính",
    categoryColor: "bg-success",
    linhVuc: "Tài chính - Chứng khoán",
    danhMuc: "Chỉ số thị trường",
    formats: ["API"],
    tags: ["Realtime", "Chứng khoán"],
    rating: 4.8,
    reviewCount: 32,
    sold: 89,
    price: "15.000.000 ₫",
    priceUnit: "VND/tháng",
    priceType: "fixed",
    status: "Đang bán",
    productType: "Dịch vụ khai thác dữ liệu (API)",
    ngayDang: "20/02/2025",
    capNhatLanCuoi: "05/04/2026",
    tanSuatCapNhat: "Realtime",
    soBanGhi: "Streaming",
    noiDung: [
      "VN-Index, HNX-Index, UPCoM-Index realtime",
      "50ms latency end-to-end",
      "WebSocket & REST API",
      "Lịch sử intraday 30 ngày",
      "OHLCV theo phút/giờ/ngày",
    ],
    qualityScore: 92.0,
    qualityDetails: defaultQuality(92),
    reviews: [
      { name: "Phạm Quốc Bảo", org: "MB Securities", rating: 5, date: "20/03/2026", comment: "Latency thấp, ổn định cho hệ thống trading." },
    ],
    thumbnail: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=240&fit=crop",
  },
  {
    id: "SP-TC-003",
    name: "Dữ liệu tỷ giá ngoại tệ 28 cặp",
    nameEn: "FX Rates Data - 28 Pairs",
    provider: PROVIDER,
    description: "API tỷ giá 28 cặp ngoại tệ chính · cập nhật theo phút · ổn định 99.9% uptime.",
    category: "Tài chính",
    categoryColor: "bg-success",
    linhVuc: "Tài chính - Ngoại hối",
    danhMuc: "Tỷ giá ngoại tệ",
    formats: ["API"],
    tags: ["Ngoại tệ", "Realtime"],
    rating: 4.7,
    reviewCount: 24,
    sold: 124,
    price: "8.000.000 ₫",
    priceUnit: "VND/tháng",
    priceType: "fixed",
    status: "Đang bán",
    productType: "Dịch vụ khai thác dữ liệu (API)",
    ngayDang: "15/03/2025",
    capNhatLanCuoi: "06/04/2026",
    tanSuatCapNhat: "Hàng phút",
    soBanGhi: "28 cặp",
    noiDung: [
      "28 cặp ngoại tệ chính (USD, EUR, JPY, GBP, ...)",
      "Cập nhật theo phút",
      "Uptime 99.9%",
      "Lịch sử 5 năm",
      "API REST & WebSocket",
    ],
    qualityScore: 90.5,
    qualityDetails: defaultQuality(90),
    reviews: [],
    thumbnail: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=400&h=240&fit=crop",
  },
  {
    id: "SP-TC-009",
    name: "Bộ dữ liệu lịch sử giao dịch CK 2020-2025",
    nameEn: "Historical Stock Trading Data 2020-2025",
    provider: PROVIDER,
    description: "Lịch sử giao dịch chứng khoán 2020-2025 · 5 năm · OHLCV + corporate actions.",
    category: "Tài chính",
    categoryColor: "bg-success",
    linhVuc: "Tài chính - Chứng khoán",
    danhMuc: "Lịch sử giao dịch",
    formats: ["File", "DB"],
    tags: ["Chứng khoán", "OHLCV"],
    rating: 4.8,
    reviewCount: 18,
    sold: 32,
    price: "85.000.000 ₫",
    priceUnit: "VND/bộ",
    priceType: "fixed",
    status: "Đang bán",
    productType: "Gói sản phẩm",
    ngayDang: "10/05/2025",
    capNhatLanCuoi: "01/01/2026",
    tanSuatCapNhat: "Hàng năm",
    soBanGhi: "5.200.000",
    noiDung: [
      "Toàn bộ mã CK niêm yết 2020-2025",
      "OHLCV theo ngày",
      "Corporate actions (chia tách, cổ tức)",
      "Khối lượng & giá trị giao dịch",
      "Định dạng CSV/Parquet",
    ],
    qualityScore: 93.0,
    qualityDetails: defaultQuality(93),
    reviews: [
      { name: "Hoàng Thị Mai", org: "BIDV Securities", rating: 5, date: "15/03/2026", comment: "Bộ dữ liệu đầy đủ, chất lượng cao cho backtesting." },
    ],
    thumbnail: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=400&h=240&fit=crop",
  },
];

export const getServiceById = (id: string): ServiceData => {
  return services.find((s) => s.id === id) || services[0];
};

export const linhVucOptions = ["Tài chính", "Kinh tế", "Bất động sản", "Y tế", "Giáo dục", "Doanh nghiệp"];
export const donViOptions = [PROVIDER, "Cục Quản lý Đăng ký Kinh doanh", "Tổng cục Thuế", "Bảo hiểm Xã hội Việt Nam", "Cục Đường bộ Việt Nam", "Bộ Giáo dục & Đào tạo"];
export const tanSuatOptions = ["Realtime", "Hàng giờ", "Hàng ngày", "Hàng tuần", "Hàng tháng", "Hàng quý", "Hàng năm"];
export const formatOptions = ["File", "DB", "API"];
