// ===== Shared store cho module Hợp đồng điện tử =====

export type Party = {
  type: "Tổ chức" | "Cá nhân";
  name: string;
  taxCode: string;
  address: string;
  email: string;
  phone: string;
  representative: string;
};

export type ProductSnapshot = {
  productId: string;
  name: string;
  format: "API" | "File" | "DB";
  version: string;
  description: string;
  dataDictionary?: string;
  openApi?: string;
  quality: string;
  updateFrequency: string;
  exploitPolicy: string;
  versionPolicy: string;
  usageRights: string;
};

export type PricingSnapshot = {
  type: "Cố định" | "Theo mức sử dụng" | "Thương lượng";
  unit: string;
  value: number;
  vat: number;
  total: number;
};

export type LegalTerms = {
  confidentiality: string;
  ai: string;
  personalData: string;
  dispute: string;
  payment: string;
  handover: string;
  termination: string;
  sla: string;
  exportPolicy: string;
  redistribution: string;
  purpose: string;
};

export type TxnStatus =
  | "Chờ bên mua xác nhận"
  | "Bên mua đã xác nhận"
  | "Bị từ chối"
  | "Yêu cầu chỉnh sửa"
  | "Đã sinh hợp đồng";

export type Transaction = {
  id: string;
  ticketId: string;
  createdAt: string;
  createdBy: string;
  status: TxnStatus;
  seller: Party;
  buyer: Party;
  product: ProductSnapshot;
  pricing: PricingSnapshot;
  legal: LegalTerms;
  contractId?: string;
  frozenAt?: string;
};

export type ContractStatus =
  | "Nháp"
  | "Đang thương thảo"
  | "Chờ ký"
  | "Chờ thanh toán"
  | "Chờ bàn giao"
  | "Có hiệu lực"
  | "Hết hiệu lực";

export type ContractSubStatus =
  | "Buyer yêu cầu chỉnh sửa"
  | "Seller đã gửi lại"
  | "Buyer từ chối hợp đồng"
  | "Buyer đã ký"
  | "Seller đã ký"
  | "Chờ buyer xác nhận bàn giao"
  | "Sắp hết hiệu lực"
  | "Đang điều chỉnh"
  | "Đang đề nghị chấm dứt"
  | "Đã chấm dứt"
  | "Đang đề nghị thanh lý"
  | "Đã thanh lý";

export type SignatureRecord = {
  party: "Bên mua" | "Bên bán";
  signer: string;
  signedAt: string;
  ip: string;
  device: string;
  otpRef: string;
};

export type AuditEntry = {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  ip: string;
  device: string;
  note?: string;
};

export type AmendmentKind =
  | "Hợp đồng điều chỉnh"
  | "Phụ lục"
  | "Văn bản sửa đổi";

export type AmendmentAttachment = { name: string; size: number; type: string };

export type Amendment = {
  id: string;
  kind: AmendmentKind;
  title: string;
  reason: string;
  changes: string;
  createdAt: string;
  createdBy: string;
  status: "Nháp" | "Chờ bên mua ký" | "Chờ bên bán ký" | "Có hiệu lực";
  signatures: SignatureRecord[];
  hash?: string;
  timestamp?: string;
  attachments?: AmendmentAttachment[];
};

export type TerminationRequest = {
  id: string;
  initiator: "Bên bán" | "Bên mua";
  reason: string;
  detail: string;
  createdAt: string;
  status: "Đang đề nghị" | "Chờ bên mua ký" | "Chờ bên bán ký" | "Đã chấm dứt" | "Bị từ chối";
  signatures: SignatureRecord[];
  hash?: string;
  timestamp?: string;
};

export type Settlement = {
  id: string;
  contractId: string;
  effectiveFrom: string;
  effectiveTo: string;
  paymentStatus: string;
  handoverStatus: string;
  remainingObligations: string;
  completed: boolean;
  status: "Nháp" | "Chờ bên mua ký" | "Chờ bên bán ký" | "Đã thanh lý";
  signatures: SignatureRecord[];
  hash?: string;
  timestamp?: string;
};

export type NegotiationRound = {
  id: string;
  by: "Bên mua" | "Bên bán";
  type: "Yêu cầu chỉnh sửa" | "Gửi thương thảo" | "Gửi lại";
  sections?: string[];
  comment: string;
  createdAt: string;
};

export type PaymentInfo = {
  paid: boolean;
  paidAt?: string;
  method?: string;
  txnRef?: string;
};

export type HandoverInfo = {
  delivered: boolean;
  deliveredAt?: string;
  tokens?: string[];
  buyerConfirmed: boolean;
  buyerConfirmedAt?: string;
};

export type EContract = {
  id: string;
  txnId: string;
  createdAt: string;
  status: ContractStatus;
  subStatus?: ContractSubStatus;
  effectiveType: "Có thời hạn" | "Không thời hạn";
  effectiveFrom: string;
  effectiveTo?: string;
  seller: Party;
  buyer: Party;
  product: ProductSnapshot;
  pricing: PricingSnapshot;
  legal: LegalTerms;
  signatures: SignatureRecord[];
  hash?: string;
  timestamp?: string;
  pdfUrl?: string;
  negotiation: NegotiationRound[];
  payment?: PaymentInfo;
  handover?: HandoverInfo;
  amendments: Amendment[];
  termination?: TerminationRequest;
  settlement?: Settlement;
  revoked?: { at: string; tokens: string[] };
  audit: AuditEntry[];
};

const sellerParty: Party = {
  type: "Tổ chức",
  name: "CTCP Dữ liệu Tài chính Việt",
  taxCode: "0312345678",
  address: "Tầng 12, Tòa Sunwah, 115 Nguyễn Huệ, Q.1, TP.HCM",
  email: "contract@datafin.vn",
  phone: "028.3822.1234",
  representative: "Trần Thị Mai - Tổng Giám đốc",
};

const buyerParty1: Party = {
  type: "Tổ chức",
  name: "Công ty TNHH FinTech Việt Nam",
  taxCode: "0100111948",
  address: "108 Trần Hưng Đạo, Hoàn Kiếm, Hà Nội",
  email: "procurement@fintec.vn",
  phone: "024.3942.1030",
  representative: "Nguyễn Văn An - Phó TGĐ",
};

const productAPI: ProductSnapshot = {
  productId: "1",
  name: "Báo cáo tín dụng doanh nghiệp",
  format: "API",
  version: "v1.2.0",
  description: "API tra cứu báo cáo tín dụng doanh nghiệp theo MST.",
  openApi: "https://api.datafin.vn/credit/openapi.json",
  quality: "Đã kiểm định bởi Hội đồng thẩm định (4.7/5)",
  updateFrequency: "Realtime",
  exploitPolicy: "Phiên bản hiện tại và các phiên bản cập nhật",
  versionPolicy: "Bao gồm bản vá và bản nâng cấp tương thích ngược",
  usageRights: "Sử dụng nội bộ, không được chia sẻ ra bên thứ ba",
};

const pricingAPI: PricingSnapshot = {
  type: "Theo mức sử dụng",
  unit: "VND/1000 lượt gọi",
  value: 250_000,
  vat: 10,
  total: 275_000_000,
};

const legalDefault: LegalTerms = {
  confidentiality:
    "Hai bên có nghĩa vụ bảo mật toàn bộ thông tin trao đổi trong quá trình thực hiện hợp đồng theo Luật Dữ liệu và Luật Bảo vệ dữ liệu cá nhân.",
  ai: "Bên mua không được sử dụng dữ liệu để huấn luyện mô hình AI sinh nội dung công khai trừ khi có thỏa thuận riêng bằng phụ lục.",
  personalData:
    "Việc xử lý dữ liệu cá nhân phải tuân thủ Nghị định 13/2023/NĐ-CP và các quy định liên quan.",
  dispute:
    "Mọi tranh chấp phát sinh sẽ được giải quyết thông qua thương lượng. Nếu không thành sẽ đưa ra Trung tâm Trọng tài Quốc tế Việt Nam (VIAC) tại TP.HCM.",
  payment: "Thanh toán 100% trong vòng 7 ngày kể từ ngày hợp đồng có hiệu lực qua chuyển khoản.",
  handover: "Bên bán bàn giao API key/dữ liệu trong vòng 02 ngày làm việc sau khi xác nhận thanh toán.",
  termination:
    "Hai bên có quyền đề nghị chấm dứt khi vi phạm điều khoản, vi phạm bảo mật hoặc theo thỏa thuận.",
  sla: "Uptime tối thiểu 99.5%/tháng. Thời gian phản hồi sự cố ≤ 4 giờ làm việc.",
  exportPolicy: "Cho phép xuất báo cáo nội bộ, không xuất bản công khai.",
  redistribution: "Không được phân phối lại cho bên thứ ba.",
  purpose: "Phục vụ hoạt động nghiệp vụ nội bộ của bên mua.",
};

export const transactions: Transaction[] = [];

const seller = (name: string, taxCode: string, rep: string): Party => ({
  ...sellerParty, name, taxCode, representative: rep,
});

const mkBase = (id: string, txnId: string, s: Party, status: ContractStatus, opts: Partial<EContract> = {}): EContract => ({
  id, txnId,
  createdAt: opts.createdAt || "01/05/2026 09:00",
  status,
  effectiveType: opts.effectiveType || "Có thời hạn",
  effectiveFrom: opts.effectiveFrom || "01/05/2026",
  effectiveTo: opts.effectiveTo || "30/04/2027",
  seller: s,
  buyer: buyerParty1,
  product: opts.product || productAPI,
  pricing: opts.pricing || pricingAPI,
  legal: legalDefault,
  signatures: opts.signatures || [],
  negotiation: opts.negotiation || [],
  amendments: opts.amendments || [],
  payment: opts.payment,
  handover: opts.handover,
  termination: opts.termination,
  settlement: opts.settlement,
  revoked: opts.revoked,
  hash: opts.hash,
  timestamp: opts.timestamp,
  pdfUrl: opts.pdfUrl,
  subStatus: opts.subStatus,
  audit: opts.audit || [
    { id: "x1", user: "system", action: `Khởi tạo bản ghi (${status})`, timestamp: opts.createdAt || "01/05/2026 09:00", ip: "-", device: "-" },
  ],
});

const sigBuyer = (t: string): SignatureRecord => ({ party: "Bên mua", signer: buyerParty1.representative, signedAt: t, ip: "203.113.152.10", device: "Chrome / Windows", otpRef: `OTP-${Math.floor(Math.random()*900000+100000)}` });
const sigSeller = (rep: string, t: string): SignatureRecord => ({ party: "Bên bán", signer: rep, signedAt: t, ip: "118.69.42.18", device: "Safari / macOS", otpRef: `OTP-${Math.floor(Math.random()*900000+100000)}` });

export const eContracts: EContract[] = [
  {
    id: "HĐĐT-2026-0001",
    txnId: "GD-240428",
    createdAt: "30/04/2026 10:15",
    status: "Có hiệu lực",
    effectiveType: "Có thời hạn",
    effectiveFrom: "01/05/2026",
    effectiveTo: "30/04/2027",
    seller: sellerParty,
    buyer: buyerParty1,
    product: { ...productAPI, name: "API xếp hạng tín nhiệm", productId: "3" },
    pricing: { ...pricingAPI, value: 300_000, total: 330_000_000 },
    legal: legalDefault,
    signatures: [
      { party: "Bên mua", signer: buyerParty1.representative, signedAt: "30/04/2026 11:02", ip: "203.113.152.10", device: "Chrome 124 / Windows", otpRef: "OTP-481209" },
      { party: "Bên bán", signer: "Trần Thị Mai", signedAt: "30/04/2026 11:18", ip: "118.69.42.18", device: "Safari 17 / macOS", otpRef: "OTP-481215" },
    ],
    negotiation: [
      { id: "n1", by: "Bên bán", type: "Gửi thương thảo", comment: "Đã hoàn thiện điều khoản, mời bên mua xem xét.", createdAt: "30/04/2026 10:25" },
    ],
    payment: { paid: true, paidAt: "30/04/2026 14:30", method: "Chuyển khoản", txnRef: "FT26041122" },
    handover: { delivered: true, deliveredAt: "01/05/2026 09:00", tokens: ["API key #ak_42c1", "Quota 2,000,000/tháng"], buyerConfirmed: true, buyerConfirmedAt: "01/05/2026 10:30" },
    amendments: [],
    audit: [
      { id: "1", user: buyerParty1.representative, action: "Bên mua xác nhận giao dịch", timestamp: "30/04/2026 10:10", ip: "203.113.152.10", device: "Chrome / Windows" },
      { id: "2", user: "system", action: "Freeze snapshot giao dịch", timestamp: "30/04/2026 10:10", ip: "-", device: "-" },
      { id: "3", user: "system", action: "Tạo nháp hợp đồng điện tử", timestamp: "30/04/2026 10:15", ip: "-", device: "-" },
      { id: "4", user: "Trần Thị Mai", action: "Gửi thương thảo hợp đồng", timestamp: "30/04/2026 10:25", ip: "118.69.42.18", device: "Safari / macOS" },
      { id: "5", user: buyerParty1.representative, action: "Bên mua xác nhận hợp đồng", timestamp: "30/04/2026 10:55", ip: "203.113.152.10", device: "Chrome / Windows" },
      { id: "6", user: buyerParty1.representative, action: "Ký OTP bên mua", timestamp: "30/04/2026 11:02", ip: "203.113.152.10", device: "Chrome / Windows" },
      { id: "7", user: "Trần Thị Mai", action: "Ký OTP bên bán", timestamp: "30/04/2026 11:18", ip: "118.69.42.18", device: "Safari / macOS" },
      { id: "8", user: "system", action: "Sinh trusted timestamp + integrity hash + PDF bất biến", timestamp: "30/04/2026 11:18", ip: "-", device: "-" },
      { id: "9", user: buyerParty1.representative, action: "Thanh toán hợp đồng (FT26041122)", timestamp: "30/04/2026 14:30", ip: "203.113.152.10", device: "Chrome / Windows" },
      { id: "10", user: "Trần Thị Mai", action: "Bàn giao API key + quota", timestamp: "01/05/2026 09:00", ip: "118.69.42.18", device: "Safari / macOS" },
      { id: "11", user: buyerParty1.representative, action: "Xác nhận đã nhận bàn giao — hợp đồng có hiệu lực", timestamp: "01/05/2026 10:30", ip: "203.113.152.10", device: "Chrome / Windows" },
    ],
  },
  mkBase("HĐĐT-2026-0002", "GD-240501",
    seller("CTCP Dữ liệu Quốc gia", "0100283873", "Lê Văn Sơn - TGĐ"),
    "Có hiệu lực", {
      createdAt: "10/04/2026 09:00",
      effectiveFrom: "15/04/2026", effectiveTo: "01/06/2026",
      product: { ...productAPI, name: "API tra cứu lịch sử tín dụng cá nhân", productId: "5" },
      pricing: { ...pricingAPI, value: 180_000, total: 198_000_000 },
      signatures: [sigBuyer("10/04/2026 10:20"), sigSeller("Lê Văn Sơn", "10/04/2026 10:35")],
      payment: { paid: true, paidAt: "10/04/2026 14:00", method: "Chuyển khoản", txnRef: "FT26041045" },
      handover: { delivered: true, deliveredAt: "11/04/2026 09:00", tokens: ["API key #ak_b921", "Quota 1,500,000/tháng"], buyerConfirmed: true, buyerConfirmedAt: "11/04/2026 10:00" },
      hash: "0x" + "B".repeat(40), timestamp: "10/04/2026 10:35:00",
    }),
  mkBase("HĐĐT-2026-0003", "GD-240502",
    seller("CTCP Chứng khoán SSI", "0301051721", "Nguyễn Hồng Nam - TGĐ"),
    "Nháp", { createdAt: "05/05/2026 10:00", product: { ...productAPI, name: "Báo cáo tài chính niêm yết", format: "File", productId: "8" }, pricing: { ...pricingAPI, type: "Cố định", unit: "Trọn gói", value: 120_000_000, total: 132_000_000 } }),
  mkBase("HĐĐT-2026-0004", "GD-240503",
    seller("Tổng công ty Bảo hiểm BIDV (BIC)", "0100942235", "Phan Quang Tuấn"),
    "Nháp", { createdAt: "06/05/2026 11:30" }),
  mkBase("HĐĐT-2026-0005", "GD-240504",
    seller("CTCP FPT", "0101248141", "Nguyễn Văn Khoa - TGĐ"),
    "Đang thương thảo", {
      createdAt: "04/05/2026 14:00", subStatus: "Buyer yêu cầu chỉnh sửa",
      negotiation: [
        { id: "n1", by: "Bên bán", type: "Gửi thương thảo", comment: "Mời bên mua xem xét điều khoản.", createdAt: "04/05/2026 14:10" },
        { id: "n2", by: "Bên mua", type: "Yêu cầu chỉnh sửa", sections: ["SLA", "Thanh toán"], comment: "Đề nghị nâng SLA lên 99.9% và gia hạn thanh toán 30 ngày.", createdAt: "05/05/2026 09:00" },
      ],
    }),
  mkBase("HĐĐT-2026-0006", "GD-240505",
    seller("CTCP Dữ liệu ACB", "0301452948", "Trần Hùng Huy"),
    "Đang thương thảo", {
      createdAt: "06/05/2026 09:00",
      negotiation: [{ id: "n1", by: "Bên bán", type: "Gửi thương thảo", comment: "Bên bán gửi hợp đồng để bên mua xem xét.", createdAt: "06/05/2026 09:10" }],
    }),
  mkBase("HĐĐT-2026-0007", "GD-240506",
    seller("CTCP VNG", "0303490464", "Lê Hồng Minh"),
    "Chờ ký", { createdAt: "03/05/2026 15:00" }),
  mkBase("HĐĐT-2026-0008", "GD-240507",
    seller("Tập đoàn Vingroup Data", "0101245486", "Nguyễn Việt Quang"),
    "Chờ ký", {
      createdAt: "04/05/2026 10:00", subStatus: "Buyer đã ký",
      signatures: [sigBuyer("04/05/2026 11:20")],
    }),
  mkBase("HĐĐT-2026-0009", "GD-240508",
    seller("CTCP Dữ liệu TPBank", "0102744865", "Đỗ Minh Phú"),
    "Chờ thanh toán", {
      createdAt: "01/05/2026 10:00",
      signatures: [sigBuyer("01/05/2026 11:00"), sigSeller("Đỗ Minh Phú", "01/05/2026 11:15")],
      hash: "0x" + "C".repeat(40), timestamp: "01/05/2026 11:15:00",
    }),
  mkBase("HĐĐT-2026-0010", "GD-240509",
    seller("CTCP Thế Giới Di Động Data", "0303217354", "Đoàn Văn Hiểu Em"),
    "Chờ thanh toán", {
      createdAt: "02/05/2026 09:00",
      product: { ...productAPI, name: "Dữ liệu khách hàng B2C ngành bán lẻ", format: "File", productId: "9" },
      pricing: { ...pricingAPI, type: "Cố định", unit: "Trọn gói", value: 80_000_000, total: 88_000_000 },
      signatures: [sigBuyer("02/05/2026 10:00"), sigSeller("Đoàn Văn Hiểu Em", "02/05/2026 10:10")],
      hash: "0x" + "D".repeat(40), timestamp: "02/05/2026 10:10:00",
    }),
  mkBase("HĐĐT-2026-0011", "GD-240510",
    seller("CTCP Dữ liệu VPBank", "0100233583", "Nguyễn Đức Vinh"),
    "Chờ bàn giao", {
      createdAt: "28/04/2026 10:00",
      signatures: [sigBuyer("28/04/2026 11:00"), sigSeller("Nguyễn Đức Vinh", "28/04/2026 11:10")],
      payment: { paid: true, paidAt: "29/04/2026 10:00", method: "Chuyển khoản", txnRef: "FT26042901" },
      hash: "0x" + "E".repeat(40), timestamp: "28/04/2026 11:10:00",
    }),
  mkBase("HĐĐT-2026-0012", "GD-240511",
    seller("CTCP Thanh toán Quốc gia (NAPAS)", "0101470749", "Nguyễn Quang Hưng"),
    "Chờ bàn giao", {
      createdAt: "27/04/2026 09:00", subStatus: "Chờ buyer xác nhận bàn giao",
      signatures: [sigBuyer("27/04/2026 10:00"), sigSeller("Nguyễn Quang Hưng", "27/04/2026 10:10")],
      payment: { paid: true, paidAt: "27/04/2026 14:00", method: "Chuyển khoản", txnRef: "FT26042740" },
      handover: { delivered: true, deliveredAt: "28/04/2026 09:00", tokens: ["API key #ak_n4p1", "Quota 5,000,000/tháng"], buyerConfirmed: false },
      hash: "0x" + "F".repeat(40), timestamp: "27/04/2026 10:10:00",
    }),
  mkBase("HĐĐT-2025-0099", "GD-230999",
    seller("CTCP Dữ liệu Agribank", "0100686174", "Phạm Đức Ấn"),
    "Hết hiệu lực", {
      createdAt: "01/03/2025 09:00", effectiveFrom: "10/03/2025", effectiveTo: "10/03/2026",
      signatures: [sigBuyer("01/03/2025 10:00"), sigSeller("Phạm Đức Ấn", "01/03/2025 10:10")],
      payment: { paid: true, paidAt: "02/03/2025 09:00", method: "Chuyển khoản", txnRef: "FT25030201" },
      handover: { delivered: true, deliveredAt: "03/03/2025 09:00", tokens: ["API key #ak_agr1"], buyerConfirmed: true, buyerConfirmedAt: "03/03/2025 10:00" },
      hash: "0x" + "1".repeat(40), timestamp: "01/03/2025 10:10:00",
    }),
];

export const generateOtp = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

export const generateHash = () => {
  const hex = "0123456789ABCDEF";
  let s = "0x";
  for (let i = 0; i < 40; i++) s += hex[Math.floor(Math.random() * 16)];
  return s;
};

export const trustedTimestamp = () => {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())} UTC+7`;
};

const parseDate = (s: string) => {
  const [d, m, y] = s.split("/").map(Number);
  return new Date(y, m - 1, d);
};

export const computeLifecycle = (c: EContract): { status: ContractStatus; subStatus?: ContractSubStatus } => {
  if (c.status !== "Có hiệu lực" && c.status !== "Hết hiệu lực") {
    return { status: c.status, subStatus: c.subStatus };
  }
  if (c.subStatus === "Đã chấm dứt" || c.subStatus === "Đã thanh lý") {
    return { status: "Hết hiệu lực", subStatus: c.subStatus };
  }
  if (c.effectiveType === "Không thời hạn") return { status: "Có hiệu lực", subStatus: c.subStatus };
  const now = new Date();
  const to = c.effectiveTo ? parseDate(c.effectiveTo) : null;
  if (to && now > to) return { status: "Hết hiệu lực", subStatus: c.subStatus };
  if (to) {
    const days = (to.getTime() - now.getTime()) / 86_400_000;
    if (days <= 30) return { status: "Có hiệu lực", subStatus: "Sắp hết hiệu lực" };
  }
  return { status: "Có hiệu lực", subStatus: c.subStatus };
};

export const findTransaction = (id: string) => transactions.find(t => t.id === id);
export const findContract = (id: string) => eContracts.find(c => c.id === id);

export const formatVND = (n: number) =>
  n.toLocaleString("vi-VN") + " ₫";
