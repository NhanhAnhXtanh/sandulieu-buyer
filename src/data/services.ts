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
}

export const services: ServiceData[] = [
  {
    id: "DV-DC-001",
    name: "Xác thực định danh công dân qua VNeID",
    nameEn: "Citizen Identity Verification via VNeID",
    provider: "Cục Cảnh sát QLHC về TTXH",
    description: "Dịch vụ xác thực định danh công dân thông qua hệ thống VNeID, hỗ trợ eKYC, xác minh CCCD và đối chiếu khuôn mặt theo chuẩn quốc gia.",
    category: "Dân cư",
    categoryColor: "bg-info",
    linhVuc: "Dân cư - An ninh",
    danhMuc: "Xác thực định danh",
    formats: ["API"],
    tags: ["Chính thống", "FAPI 2.0", "Real-time", "Yêu cầu consent"],
    rating: 4.9,
    reviewCount: 48,
    sold: 142,
    price: "200 đ",
    priceUnit: "VND/lượt gọi API",
    priceType: "per_call",
    status: "Đang bán",
    ngayDang: "12/01/2025",
    capNhatLanCuoi: "02/04/2026",
    tanSuatCapNhat: "Hàng tuần",
    soBanGhi: "N/A",
    noiDung: [
      "842.000 doanh nghiệp đang hoạt động",
      "Xếp hạng AAA → CCC theo chuẩn S&P",
      "Nợ xấu nhóm 1-5 (nếu có)",
      "Điểm tín dụng 0-1000 (cập nhật hàng tuần)",
      "Lịch sử thanh toán 5 năm gần nhất",
      "Doanh thu & lợi nhuận 3 năm",
    ],
    qualityScore: 94.2,
    qualityDetails: [
      { label: "Tính chính xác", score: 96 },
      { label: "Tính nhất quán", score: 95 },
      { label: "Hợp lệ (validity)", score: 98 },
      { label: "Độ đầy đủ", score: 92 },
      { label: "Tính kịp thời", score: 88 },
      { label: "Tính độc nhất", score: 96 },
    ],
    reviews: [
      { name: "Nguyễn Văn Hùng", org: "VietinBank", rating: 5, date: "05/04/2026", comment: "Dữ liệu rất chi tiết và chính xác." },
      { name: "Trần Thị Lan", org: "SSI", rating: 5, date: "01/04/2026", comment: "Cập nhật kịp thời, schema rõ ràng." },
      { name: "Lê Minh Đức", org: "Techcombank", rating: 4, date: "28/03/2026", comment: "Nhìn chung tốt, tuy nhiên một số doanh nghiệp mới thành lập chưa có đủ dữ liệu lịch sử." },
      { name: "Phạm Quốc Bảo", org: "MB Bank", rating: 5, date: "20/03/2026", comment: "Chất lượng dữ liệu vượt trội." },
      { name: "Hoàng Thị Mai", org: "BIDV", rating: 4, date: "15/03/2026", comment: "Tốt cho phân tích rủi ro." },
    ],
  },
  {
    id: "DV-DN-042",
    name: "Tra cứu thông tin doanh nghiệp & ngành nghề",
    nameEn: "Business Information Lookup",
    provider: "Cục Quản lý Đăng ký Kinh doanh",
    description: "Tra cứu thông tin chi tiết về doanh nghiệp, ngành nghề kinh doanh, người đại diện pháp luật và lịch sử thay đổi.",
    category: "Doanh nghiệp",
    categoryColor: "bg-warning",
    linhVuc: "Doanh nghiệp",
    danhMuc: "Tra cứu doanh nghiệp",
    formats: ["API", "File"],
    tags: ["Chính thống", "Cập nhật hàng ngày"],
    rating: 4.8,
    reviewCount: 35,
    sold: 98,
    price: "500 đ",
    priceUnit: "VND/lượt gọi API",
    priceType: "per_call",
    status: "Đang bán",
    ngayDang: "05/03/2025",
    capNhatLanCuoi: "01/04/2026",
    tanSuatCapNhat: "Hàng ngày",
    soBanGhi: "842.000",
    noiDung: [
      "Thông tin đăng ký kinh doanh",
      "Ngành nghề kinh doanh",
      "Người đại diện pháp luật",
      "Vốn điều lệ",
      "Lịch sử thay đổi đăng ký",
      "Trạng thái hoạt động",
    ],
    qualityScore: 92.5,
    qualityDetails: [
      { label: "Tính chính xác", score: 94 },
      { label: "Tính nhất quán", score: 93 },
      { label: "Hợp lệ (validity)", score: 96 },
      { label: "Độ đầy đủ", score: 90 },
      { label: "Tính kịp thời", score: 87 },
      { label: "Tính độc nhất", score: 95 },
    ],
    reviews: [
      { name: "Nguyễn Văn Hùng", org: "VietinBank", rating: 5, date: "05/04/2026", comment: "Rất hữu ích cho việc đánh giá đối tác." },
    ],
  },
  {
    id: "DV-TC-118",
    name: "Mã số thuế cá nhân & tình trạng",
    nameEn: "Personal Tax ID & Status",
    provider: "Tổng cục Thuế",
    description: "Tra cứu mã số thuế cá nhân, tình trạng nộp thuế, nghĩa vụ thuế hiện hành.",
    category: "Tài chính",
    categoryColor: "bg-success",
    linhVuc: "Tài chính - Thuế",
    danhMuc: "Thuế cá nhân",
    formats: ["API"],
    tags: ["Chính thống", "Consent bắt buộc", "Yêu cầu consent"],
    rating: 4.7,
    reviewCount: 62,
    sold: 215,
    price: "150 đ",
    priceUnit: "VND/lượt gọi API",
    priceType: "per_call",
    status: "Đang bán",
    ngayDang: "20/02/2025",
    capNhatLanCuoi: "28/03/2026",
    tanSuatCapNhat: "Hàng tuần",
    soBanGhi: "N/A",
    noiDung: [
      "Mã số thuế cá nhân",
      "Tình trạng đăng ký thuế",
      "Nghĩa vụ thuế hiện hành",
      "Lịch sử nộp thuế",
    ],
    qualityScore: 91.0,
    qualityDetails: [
      { label: "Tính chính xác", score: 95 },
      { label: "Tính nhất quán", score: 92 },
      { label: "Hợp lệ (validity)", score: 94 },
      { label: "Độ đầy đủ", score: 88 },
      { label: "Tính kịp thời", score: 86 },
      { label: "Tính độc nhất", score: 91 },
    ],
    reviews: [],
  },
  {
    id: "DV-BHXH-007",
    name: "Quá trình tham gia BHXH, BHYT, BHTN",
    nameEn: "Social Insurance Participation History",
    provider: "Bảo hiểm Xã hội Việt Nam",
    description: "Tra cứu quá trình tham gia BHXH, BHYT, BHTN của người lao động.",
    category: "Y tế",
    categoryColor: "bg-purple-600",
    linhVuc: "Y tế - Bảo hiểm",
    danhMuc: "Bảo hiểm xã hội",
    formats: ["API"],
    tags: ["Consent bắt buộc", "PII", "Yêu cầu consent"],
    rating: 4.6,
    reviewCount: 28,
    sold: 76,
    price: "300 đ",
    priceUnit: "VND/lượt gọi API",
    priceType: "per_call",
    status: "Đang bán",
    ngayDang: "15/01/2025",
    capNhatLanCuoi: "25/03/2026",
    tanSuatCapNhat: "Hàng tháng",
    soBanGhi: "N/A",
    noiDung: [
      "Quá trình đóng BHXH",
      "Quá trình đóng BHYT",
      "Quá trình đóng BHTN",
      "Mã số BHXH",
    ],
    qualityScore: 89.5,
    qualityDetails: [
      { label: "Tính chính xác", score: 93 },
      { label: "Tính nhất quán", score: 90 },
      { label: "Hợp lệ (validity)", score: 92 },
      { label: "Độ đầy đủ", score: 86 },
      { label: "Tính kịp thời", score: 85 },
      { label: "Tính độc nhất", score: 91 },
    ],
    reviews: [],
  },
  {
    id: "DV-GT-051",
    name: "Dữ liệu giao thông thông minh theo thời gian thực",
    nameEn: "Real-time Smart Traffic Data",
    provider: "Cục Đường bộ Việt Nam",
    description: "Dữ liệu giao thông thời gian thực: mật độ xe, tốc độ, sự cố trên các tuyến đường quốc gia.",
    category: "Giao thông",
    categoryColor: "bg-info",
    linhVuc: "Giao thông vận tải",
    danhMuc: "Giao thông thông minh",
    formats: ["API", "DB"],
    tags: ["Real-time", "Streaming"],
    rating: 4.5,
    reviewCount: 12,
    sold: 34,
    price: "5.000.000 đ",
    priceUnit: "VND/bộ/tháng",
    priceType: "fixed",
    status: "Đang bán",
    ngayDang: "01/06/2025",
    capNhatLanCuoi: "05/04/2026",
    tanSuatCapNhat: "Realtime",
    soBanGhi: "12.500.000",
    noiDung: [
      "Mật độ giao thông theo tuyến",
      "Tốc độ trung bình",
      "Sự cố giao thông realtime",
      "Dữ liệu camera giám sát",
    ],
    qualityScore: 88.0,
    qualityDetails: [
      { label: "Tính chính xác", score: 90 },
      { label: "Tính nhất quán", score: 88 },
      { label: "Hợp lệ (validity)", score: 91 },
      { label: "Độ đầy đủ", score: 84 },
      { label: "Tính kịp thời", score: 92 },
      { label: "Tính độc nhất", score: 83 },
    ],
    reviews: [],
  },
  {
    id: "DV-GD-089",
    name: "Danh mục trường học & chất lượng giáo dục",
    nameEn: "School Directory & Education Quality",
    provider: "Bộ Giáo dục & Đào tạo",
    description: "Danh mục trường học toàn quốc, thông tin chất lượng giáo dục, xếp hạng.",
    category: "Giáo dục",
    categoryColor: "bg-emerald-600",
    linhVuc: "Giáo dục",
    danhMuc: "Danh mục trường học",
    formats: ["File", "DB"],
    tags: ["Open Data", "DCAT-VN"],
    rating: 4.4,
    reviewCount: 18,
    sold: 52,
    price: "Miễn phí",
    priceUnit: "",
    priceType: "fixed",
    free: true,
    status: "Đang bán",
    ngayDang: "10/04/2025",
    capNhatLanCuoi: "01/04/2026",
    tanSuatCapNhat: "Hàng quý",
    soBanGhi: "65.000",
    noiDung: [
      "Danh mục trường học toàn quốc",
      "Thông tin cơ bản trường học",
      "Chỉ số chất lượng giáo dục",
      "Xếp hạng theo vùng miền",
    ],
    qualityScore: 85.0,
    qualityDetails: [
      { label: "Tính chính xác", score: 88 },
      { label: "Tính nhất quán", score: 85 },
      { label: "Hợp lệ (validity)", score: 90 },
      { label: "Độ đầy đủ", score: 82 },
      { label: "Tính kịp thời", score: 78 },
      { label: "Tính độc nhất", score: 87 },
    ],
    reviews: [],
  },
];

export const getServiceById = (id: string): ServiceData => {
  return services.find((s) => s.id === id) || services[0];
};

export const linhVucOptions = ["Dân cư", "Doanh nghiệp", "Tài chính", "Y tế", "Giao thông", "Giáo dục", "Đất đai", "Năng lượng"];
export const donViOptions = ["Cục Cảnh sát QLHC về TTXH", "Cục Quản lý Đăng ký Kinh doanh", "Tổng cục Thuế", "Bảo hiểm Xã hội Việt Nam", "Cục Đường bộ Việt Nam", "Bộ Giáo dục & Đào tạo"];
export const tanSuatOptions = ["Realtime", "Hàng giờ", "Hàng ngày", "Hàng tuần", "Hàng tháng", "Hàng quý", "Hàng năm"];
export const formatOptions = ["File", "DB", "API"];
