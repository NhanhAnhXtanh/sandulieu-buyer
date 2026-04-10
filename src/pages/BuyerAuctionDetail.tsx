import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft, FileText, ShieldCheck, TrendingUp, Clock, Gavel, Eye, Trophy, Medal,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

/* ── Auction data by status ── */
interface AuctionData {
  status: "live" | "upcoming" | "won" | "lost";
  title: string;
  description: string;
  id: string;
  startPrice: string;
  currentPrice: string;
  stepPrice: string;
  reservePrice: string;
  totalBids: number;
  participants: number;
  viewers: number;
  timeLeft: string;
  timeProgress: number;
  startTime: string;
  endTime: string;
  deposit: string;
  productCode: string;
  productName: string;
  seller: string;
  records: string;
  winner?: string;
  winPrice?: string;
}

const auctionDataMap: Record<string, AuctionData> = {
  "AUC-2026-0412": {
    status: "live", title: "Bộ dữ liệu lịch sử giao dịch CK 2020-2025",
    description: "Dữ liệu lịch sử giao dịch chứng khoán giai đoạn 2020-2025, bao gồm giá, khối lượng, biến động.",
    id: "AUC-2026-0412", startPrice: "500.000.000", currentPrice: "1.240.000.000",
    stepPrice: "50.000.000", reservePrice: "800.000.000", totalBids: 15, participants: 8,
    viewers: 124, timeLeft: "2d 14h 32m", timeProgress: 75,
    startTime: "08:00 - 01/04/2026", endTime: "20:00 - 10/04/2026", deposit: "50.000.000 đ",
    productCode: "SP-TC-005", productName: "Bộ dữ liệu lịch sử giao dịch CK 2020-2025",
    seller: "CTCP Dữ liệu Tài chính Việt", records: "1.200.000",
  },
  "AUC-2026-0418": {
    status: "live", title: "Báo cáo tín dụng SME toàn quốc Q1/2026",
    description: "Dữ liệu báo cáo tín dụng doanh nghiệp vừa và nhỏ toàn quốc quý 1/2026.",
    id: "AUC-2026-0418", startPrice: "300.000.000", currentPrice: "680.000.000",
    stepPrice: "50.000.000", reservePrice: "500.000.000", totalBids: 10, participants: 5,
    viewers: 89, timeLeft: "5d 2h 11m", timeProgress: 55,
    startTime: "08:00 - 03/04/2026", endTime: "20:00 - 10/04/2026", deposit: "Không",
    productCode: "SP-TC-008", productName: "Báo cáo tín dụng SME toàn quốc Q1/2026",
    seller: "CTCP Dữ liệu Tài chính Việt", records: "85.000",
  },
  "AUC-2026-0415": {
    status: "live", title: "Dữ liệu quy hoạch đô thị TP.HCM 5 năm",
    description: "Bộ dữ liệu quy hoạch đô thị TP.HCM giai đoạn 2025-2030.",
    id: "AUC-2026-0415", startPrice: "800.000.000", currentPrice: "920.000.000",
    stepPrice: "50.000.000", reservePrice: "1.000.000.000", totalBids: 6, participants: 4,
    viewers: 56, timeLeft: "7d 0h 8m", timeProgress: 25,
    startTime: "08:00 - 05/04/2026", endTime: "20:00 - 15/04/2026", deposit: "50.000.000 đ",
    productCode: "SP-XD-003", productName: "Dữ liệu quy hoạch đô thị TP.HCM 5 năm",
    seller: "Viện Quy hoạch Xây dựng", records: "450.000",
  },
  "AUC-2026-0420": {
    status: "upcoming", title: "Dữ liệu giao dịch TMĐT Shopee/Lazada Q1/2026",
    description: "Dataset giao dịch thương mại điện tử từ các sàn Shopee, Lazada quý 1/2026.",
    id: "AUC-2026-0420", startPrice: "400.000.000", currentPrice: "—",
    stepPrice: "50.000.000", reservePrice: "600.000.000", totalBids: 0, participants: 0,
    viewers: 0, timeLeft: "Bắt đầu sau 3d", timeProgress: 0,
    startTime: "08:00 - 12/04/2026", endTime: "16:00 - 19/04/2026", deposit: "50.000.000 đ",
    productCode: "SP-TM-012", productName: "Dữ liệu giao dịch TMĐT Shopee/Lazada Q1/2026",
    seller: "CTCP Phân tích Dữ liệu Việt", records: "2.100.000",
  },
  "AUC-2026-0401": {
    status: "won", title: "Dữ liệu giao dịch thẻ tín dụng 2024-2025",
    description: "Dữ liệu giao dịch thẻ tín dụng từ các ngân hàng lớn giai đoạn 2024-2025.",
    id: "AUC-2026-0401", startPrice: "1.000.000.000", currentPrice: "2.150.000.000",
    stepPrice: "50.000.000", reservePrice: "1.500.000.000", totalBids: 18, participants: 6,
    viewers: 0, timeLeft: "Đã kết thúc", timeProgress: 100,
    startTime: "08:00 - 15/03/2026", endTime: "20:00 - 22/03/2026", deposit: "100.000.000 đ",
    productCode: "SP-TC-010", productName: "Dữ liệu giao dịch thẻ tín dụng 2024-2025",
    seller: "Ngân hàng TMCP Á Châu", records: "3.200.000",
    winner: "Bạn", winPrice: "2.150.000.000",
  },
  "AUC-2026-0389": {
    status: "won", title: "Bộ dữ liệu logistics Bắc-Nam 2025",
    description: "Dữ liệu vận tải, logistics tuyến Bắc-Nam năm 2025.",
    id: "AUC-2026-0389", startPrice: "300.000.000", currentPrice: "680.000.000",
    stepPrice: "50.000.000", reservePrice: "400.000.000", totalBids: 12, participants: 7,
    viewers: 0, timeLeft: "Đã kết thúc", timeProgress: 100,
    startTime: "08:00 - 01/03/2026", endTime: "20:00 - 08/03/2026", deposit: "30.000.000 đ",
    productCode: "SP-GT-001", productName: "Bộ dữ liệu logistics Bắc-Nam 2025",
    seller: "Cục Đường bộ", records: "520.000",
    winner: "Bạn", winPrice: "680.000.000",
  },
  "AUC-2026-0395": {
    status: "lost", title: "Dữ liệu y tế khu vực phía Nam 2025",
    description: "Dữ liệu y tế tổng hợp từ các cơ sở y tế khu vực phía Nam năm 2025.",
    id: "AUC-2026-0395", startPrice: "600.000.000", currentPrice: "1.800.000.000",
    stepPrice: "50.000.000", reservePrice: "900.000.000", totalBids: 22, participants: 9,
    viewers: 0, timeLeft: "Đã kết thúc", timeProgress: 100,
    startTime: "08:00 - 10/03/2026", endTime: "20:00 - 17/03/2026", deposit: "60.000.000 đ",
    productCode: "SP-YT-004", productName: "Dữ liệu y tế khu vực phía Nam 2025",
    seller: "Bộ Y tế", records: "1.800.000",
    winner: "CTCP Phân tích Dữ liệu Việt", winPrice: "1.800.000.000",
  },
};

const defaultAuction: AuctionData = auctionDataMap["AUC-2026-0418"];

/* ── Bid history (STT 1 = newest on top) ── */
const liveBidHistory = [
  { stt: 1, bidder: "CTCP Phân tích Dữ liệu Việt", time: "14:32:15", amount: "1.240.000.000", amountNum: 1240000000, isHighest: true },
  { stt: 2, bidder: "Ngân hàng TMCP Á Châu", time: "14:31:48", amount: "1.180.000.000", amountNum: 1180000000 },
  { stt: 3, bidder: "MoMo Data Lab", time: "14:28:10", amount: "1.150.000.000", amountNum: 1150000000 },
  { stt: 4, bidder: "FPT Data Services", time: "14:25:33", amount: "1.100.000.000", amountNum: 1100000000 },
  { stt: 5, bidder: "Bạn", time: "14:22:08", amount: "1.050.000.000", amountNum: 1050000000, isYou: true },
  { stt: 6, bidder: "VinBigdata", time: "14:18:30", amount: "1.000.000.000", amountNum: 1000000000 },
  { stt: 7, bidder: "Tổng Công ty Viễn thông MobiFone", time: "14:12:08", amount: "950.000.000", amountNum: 950000000 },
  { stt: 8, bidder: "Bạn", time: "13:58:22", amount: "900.000.000", amountNum: 900000000, isYou: true },
  { stt: 9, bidder: "VNPT Data", time: "13:48:05", amount: "800.000.000", amountNum: 800000000 },
  { stt: 10, bidder: "Viettel Solutions", time: "13:42:18", amount: "750.000.000", amountNum: 750000000 },
];

const wonBidHistory = [
  { stt: 1, bidder: "Bạn", time: "19:55:42", amount: "2.150.000.000", amountNum: 2150000000, isHighest: true, isYou: true, isWinner: true },
  { stt: 2, bidder: "FPT Data Services", time: "19:52:10", amount: "2.100.000.000", amountNum: 2100000000 },
  { stt: 3, bidder: "Bạn", time: "19:48:33", amount: "2.050.000.000", amountNum: 2050000000, isYou: true },
  { stt: 4, bidder: "MoMo Data Lab", time: "19:40:15", amount: "1.900.000.000", amountNum: 1900000000 },
  { stt: 5, bidder: "Ngân hàng TMCP Á Châu", time: "19:35:08", amount: "1.800.000.000", amountNum: 1800000000 },
  { stt: 6, bidder: "VinBigdata", time: "19:28:50", amount: "1.650.000.000", amountNum: 1650000000 },
];

const lostBidHistory = [
  { stt: 1, bidder: "CTCP Phân tích Dữ liệu Việt", time: "19:58:30", amount: "1.800.000.000", amountNum: 1800000000, isHighest: true, isWinner: true },
  { stt: 2, bidder: "Bạn", time: "19:55:18", amount: "1.500.000.000", amountNum: 1500000000, isYou: true },
  { stt: 3, bidder: "CTCP Phân tích Dữ liệu Việt", time: "19:50:42", amount: "1.450.000.000", amountNum: 1450000000 },
  { stt: 4, bidder: "Ngân hàng TMCP Á Châu", time: "19:45:10", amount: "1.350.000.000", amountNum: 1350000000 },
  { stt: 5, bidder: "Bạn", time: "19:38:22", amount: "1.200.000.000", amountNum: 1200000000, isYou: true },
  { stt: 6, bidder: "FPT Data Services", time: "19:30:05", amount: "1.100.000.000", amountNum: 1100000000 },
  { stt: 7, bidder: "VinBigdata", time: "19:22:48", amount: "950.000.000", amountNum: 950000000 },
  { stt: 8, bidder: "VNPT Data", time: "19:15:33", amount: "800.000.000", amountNum: 800000000 },
  { stt: 9, bidder: "Viettel Solutions", time: "19:10:15", amount: "700.000.000", amountNum: 700000000 },
];

/* ── Chart data ── */
const chartData = [
  { time: "13:42", price: 750 },
  { time: "13:48", price: 800 },
  { time: "13:58", price: 900 },
  { time: "14:12", price: 950 },
  { time: "14:18", price: 1000 },
  { time: "14:22", price: 1050 },
  { time: "14:25", price: 1100 },
  { time: "14:28", price: 1150 },
  { time: "14:31", price: 1180 },
  { time: "14:32", price: 1240 },
];

const quickBids = [
  "+50M (min) → 1.290.000.000 đ",
  "+100M → 1.340.000.000 đ",
  "+200M → 1.440.000.000 đ",
  "+500M → 1.740.000.000 đ",
];

/* ── Top bidders ── */
const topBidders = [
  { rank: 1, name: "CTCP Phân tích Dữ liệu Việt", bids: 3, highest: "1.240.000.000 đ" },
  { rank: 2, name: "Ngân hàng TMCP Á Châu", bids: 2, highest: "1.180.000.000 đ" },
  { rank: 3, name: "MoMo Data Lab", bids: 2, highest: "1.150.000.000 đ" },
  { rank: 4, name: "Bạn", bids: 2, highest: "1.050.000.000 đ", isYou: true },
  { rank: 5, name: "FPT Data Services", bids: 1, highest: "1.100.000.000 đ" },
];

/* ── Policy tabs content ── */
const policyTabs = [
  {
    key: "rules", label: "Quy định",
    content: (
      <div className="space-y-5 text-sm text-foreground">
        <div><h3 className="font-bold text-base mb-2">1. Quy định chung</h3><p>Phiên đấu giá dữ liệu được tổ chức trên nền tảng nhằm đảm bảo tính minh bạch, công bằng và hiệu quả cho tất cả các bên tham gia.</p></div>
        <div><h3 className="font-bold text-base mb-2">2. Điều kiện tham gia</h3><ul className="list-disc pl-5 space-y-1"><li>Người tham gia phải có tài khoản đã xác minh trên nền tảng.</li><li>Đối với phiên có yêu cầu đặt cọc, phải thực hiện đặt cọc trước khi tham gia.</li></ul></div>
        <div><h3 className="font-bold text-base mb-2">3. Quy định về đăng ký & đặt cọc</h3><ul className="list-disc pl-5 space-y-1"><li>Phiên đang/sắp diễn ra cần đăng ký tham gia và được chủ phiên duyệt.</li><li>Phiên yêu cầu đặt cọc: tiền cọc trừ từ ví khi chủ phiên duyệt đăng ký.</li><li>Phiên không yêu cầu đặt cọc: không bị trừ tiền.</li><li>Hủy đăng ký trước khi phiên diễn ra → hoàn cọc về ví (nếu đã trừ).</li><li>Không thắng hoặc không đặt giá → tự động hoàn cọc về ví.</li><li>Khấu trừ vào tổng thanh toán nếu chiến thắng.</li></ul></div>
        <div><h3 className="font-bold text-base mb-2">4. Quy định đặt giá</h3><ul className="list-disc pl-5 space-y-1"><li>Mỗi lần đặt giá phải cao hơn giá hiện tại và tuân theo bước giá.</li><li>Không thể rút lại sau khi đã đặt.</li></ul></div>
      </div>
    ),
  },
  {
    key: "terms", label: "Điều khoản",
    content: (
      <div className="space-y-5 text-sm text-foreground">
        <div><h3 className="font-bold text-base mb-2">1. Phạm vi áp dụng</h3><p>Điều khoản này áp dụng cho tất cả người dùng tham gia các phiên đấu giá dữ liệu, bao gồm cả người bán và người mua.</p></div>
        <div><h3 className="font-bold text-base mb-2">2. Quyền và nghĩa vụ của người bán</h3><ul className="list-disc pl-5 space-y-1"><li>Đảm bảo tính chính xác và hợp pháp của sản phẩm dữ liệu.</li><li>Bàn giao dữ liệu đầy đủ sau khi người mua thanh toán.</li><li>Không tự đặt giá hoặc nhờ bên thứ ba nâng giá ảo.</li></ul></div>
        <div><h3 className="font-bold text-base mb-2">3. Quyền và nghĩa vụ của người mua</h3><ul className="list-disc pl-5 space-y-1"><li>Thanh toán đầy đủ trong 48 giờ kể từ khi phiên kết thúc.</li><li>Có 7 ngày kiểm tra chất lượng dữ liệu.</li><li>Mỗi lần đặt giá là cam kết mua có ràng buộc pháp lý.</li></ul></div>
        <div><h3 className="font-bold text-base mb-2">4. Giải quyết tranh chấp</h3><p>Mọi tranh chấp được giải quyết qua bộ phận hỗ trợ. Nếu không hòa giải được, giải quyết tại Tòa án theo pháp luật Việt Nam.</p></div>
      </div>
    ),
  },
  {
    key: "security", label: "Chính sách bảo mật",
    content: (
      <div className="space-y-5 text-sm text-foreground">
        <div><h3 className="font-bold text-base mb-2">1. Thu thập thông tin</h3><p>Nền tảng thu thập thông tin tài khoản, lịch sử đặt giá, thông tin giao dịch, IP và dữ liệu thiết bị để đảm bảo an toàn phiên đấu giá.</p></div>
        <div><h3 className="font-bold text-base mb-2">2. Bảo vệ thông tin cá nhân</h3><ul className="list-disc pl-5 space-y-1"><li>Thông tin được mã hóa theo tiêu chuẩn bảo mật quốc tế.</li><li>Danh tính hiển thị dưới dạng tên tổ chức/doanh nghiệp.</li><li>Không chia sẻ với bên thứ ba mà không có đồng ý.</li></ul></div>
        <div><h3 className="font-bold text-base mb-2">3. Bảo mật giao dịch</h3><ul className="list-disc pl-5 space-y-1"><li>Giao dịch qua kênh SSL/TLS bảo mật.</li><li>Mọi thay đổi được ghi nhận trong nhật ký audit.</li></ul></div>
        <div><h3 className="font-bold text-base mb-2">4. Lưu trữ dữ liệu</h3><p>Dữ liệu giao dịch được lưu trữ tối thiểu 5 năm theo quy định pháp luật.</p></div>
      </div>
    ),
  },
  {
    key: "quality", label: "Cam kết chất lượng",
    content: (
      <div className="space-y-5 text-sm text-foreground">
        <div><h3 className="font-bold text-base mb-2">1. Cam kết về sản phẩm</h3><ul className="list-disc pl-5 space-y-1"><li>Tất cả sản phẩm được thẩm định chất lượng trước khi đấu giá.</li><li>Dữ liệu phải đáp ứng tiêu chuẩn về tính chính xác và đầy đủ.</li><li>Sản phẩm không đạt sẽ bị từ chối.</li></ul></div>
        <div><h3 className="font-bold text-base mb-2">2. Quy trình thẩm định</h3><ul className="list-disc pl-5 space-y-1"><li>Ít nhất 2 vòng kiểm duyệt: kỹ thuật và nội dung.</li></ul></div>
        <div><h3 className="font-bold text-base mb-2">3. Bảo hành sau mua</h3><ul className="list-disc pl-5 space-y-1"><li>7 ngày kiểm tra chất lượng sau bàn giao.</li><li>Hỗ trợ giải quyết khiếu nại trong 5 ngày làm việc.</li></ul></div>
        <div><h3 className="font-bold text-base mb-2">4. Tuân thủ pháp luật</h3><p>Tuân thủ Luật An toàn thông tin mạng và Nghị định bảo vệ dữ liệu cá nhân Việt Nam.</p></div>
      </div>
    ),
  },
];

/* ── Guide content ── */
const guideContent = (
  <div className="space-y-5 text-sm text-foreground">
    <div>
      <h3 className="font-bold text-base mb-2">📋 Bước 1: Đăng ký tham gia</h3>
      <ul className="list-disc pl-5 space-y-1">
        <li><strong>Đăng ký:</strong> Chọn phiên → Click "Đăng ký tham gia" → Gửi đăng ký.</li>
        <li><strong>Chờ duyệt:</strong> Chủ phiên xem xét và duyệt đăng ký của bạn.</li>
        <li><strong>Hủy đăng ký:</strong> Có thể hủy trước khi phiên diễn ra.</li>
      </ul>
    </div>
    <div>
      <h3 className="font-bold text-base mb-2">💰 Bước 2: Đặt cọc (nếu có)</h3>
      <ul className="list-disc pl-5 space-y-1">
        <li>Phiên yêu cầu đặt cọc: tiền cọc tự động trừ từ ví khi chủ phiên <strong>duyệt đăng ký</strong>.</li>
        <li>Phiên không yêu cầu đặt cọc: không bị trừ tiền.</li>
        <li>Hủy đăng ký trước khi phiên diễn ra → <strong>hoàn cọc về ví</strong>.</li>
      </ul>
    </div>
    <div>
      <h3 className="font-bold text-base mb-2">🔨 Bước 3: Đặt giá</h3>
      <ul className="list-disc pl-5 space-y-1">
        <li>Sau khi được duyệt → vào phiên đấu giá → Click "Đặt giá".</li>
        <li>Số tiền phải là bội số bước giá và lớn hơn giá hiện tại.</li>
      </ul>
    </div>
    <div>
      <h3 className="font-bold text-base mb-2">👤 Bước 4: Thanh toán & Hoàn cọc</h3>
      <ul className="list-disc pl-5 space-y-1">
        <li>Chiến thắng → đơn hàng tự động tạo, thanh toán = Giá đặt − Đặt cọc.</li>
        <li>Không thắng / không đặt giá → <strong>tự động hoàn cọc về ví</strong>.</li>
      </ul>
    </div>
  </div>
);

/* ── Custom tooltip ── */
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-popover border border-border rounded-lg p-3 shadow-md">
        <p className="text-xs text-muted-foreground mb-1">{label}</p>
        <p className="text-sm font-bold text-foreground">{payload[0].value.toLocaleString("vi-VN")}M đ</p>
      </div>
    );
  }
  return null;
};

const BuyerAuctionDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [policyOpen, setPolicyOpen] = useState(false);
  const [policyTab, setPolicyTab] = useState("rules");
  const [guideOpen, setGuideOpen] = useState(false);

  const auction = auctionDataMap[id || ""] || defaultAuction;
  const isLive = auction.status === "live";
  const isUpcoming = auction.status === "upcoming";
  const isWon = auction.status === "won";
  const isLost = auction.status === "lost";
  const isEnded = isWon || isLost;

  const bidHistory = isWon ? wonBidHistory : isLost ? lostBidHistory : liveBidHistory;

  return (
    <div className="min-h-screen flex bg-background">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <BuyerHeader />
        <main className="flex-1 p-6 overflow-auto">
          <Button variant="ghost" className="gap-2 mb-4 text-muted-foreground" onClick={() => navigate("/buyer/auctions")}>
            <ArrowLeft className="w-4 h-4" /> Quay lại
          </Button>

          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                {isLive && (
                  <Badge className="bg-destructive text-destructive-foreground border-0 text-xs gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-destructive-foreground animate-pulse" />
                    LIVE
                  </Badge>
                )}
                {isUpcoming && <Badge className="bg-[hsl(var(--info))]/10 text-[hsl(var(--info))] border-0 text-xs">Sắp diễn ra</Badge>}
                {isWon && <Badge className="bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-0 text-xs">🏆 Đã thắng</Badge>}
                {isLost && <Badge className="bg-destructive/10 text-destructive border-0 text-xs">Đã thua</Badge>}
                <span className="text-sm text-muted-foreground">{auction.id}</span>
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-1">{auction.title}</h1>
              <p className="text-sm text-muted-foreground">{auction.description}</p>
              {isLive && (
                <p className="text-sm text-muted-foreground mt-2">
                  Khi tham gia vào phiên đấu giá là đồng ý với{" "}
                  <button className="underline text-foreground font-medium" onClick={() => setPolicyOpen(true)}>Chính sách đấu giá</button>
                </p>
              )}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2" onClick={() => setPolicyOpen(true)}>
                <ShieldCheck className="w-4 h-4" /> Chính sách
              </Button>
              <Button variant="outline" className="gap-2" onClick={() => setGuideOpen(true)}>
                <FileText className="w-4 h-4" /> Hướng dẫn
              </Button>
            </div>
          </div>

          {/* Winner banner for won/lost */}
          {isEnded && auction.winner && (
            <Card className={`p-5 mb-6 ${isWon ? "border-[hsl(var(--success))]/30 bg-[hsl(var(--success))]/5" : "border-destructive/30 bg-destructive/5"}`}>
              <div className="flex items-center gap-3">
                <Trophy className={`w-6 h-6 ${isWon ? "text-[hsl(var(--success))]" : "text-destructive"}`} />
                <div>
                  <p className="font-semibold text-foreground">
                    {isWon ? "🎉 Chúc mừng! Bạn đã chiến thắng phiên đấu giá này" : `Người chiến thắng: ${auction.winner}`}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Giá chiến thắng: <strong className="text-destructive text-lg">{auction.winPrice} đ</strong>
                  </p>
                </div>
              </div>
            </Card>
          )}

          {/* Upcoming: Description + Price config + Product (like image 6) */}
          {isUpcoming ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                {/* Description */}
                <Card className="p-6">
                  <h2 className="font-semibold text-foreground mb-3">Mô tả phiên đấu giá</h2>
                  <p className="text-sm text-muted-foreground">{auction.description}</p>
                </Card>

                {/* Price config */}
                <Card className="p-6">
                  <h2 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                    <span className="text-foreground">$</span> Cấu hình giá
                  </h2>
                  <div className="grid grid-cols-3 gap-4">
                    <Card className="p-4 text-center bg-muted/30">
                      <p className="text-xs text-muted-foreground mb-1">Giá khởi điểm</p>
                      <p className="text-lg font-bold text-foreground">{auction.startPrice} đ</p>
                    </Card>
                    <Card className="p-4 text-center bg-muted/30">
                      <p className="text-xs text-muted-foreground mb-1">Bước giá</p>
                      <p className="text-lg font-bold text-foreground">{auction.stepPrice} đ</p>
                    </Card>
                    <Card className="p-4 text-center bg-muted/30">
                      <p className="text-xs text-muted-foreground mb-1">Giá bán tối thiểu</p>
                      <p className="text-lg font-bold text-foreground">{auction.reservePrice} đ</p>
                    </Card>
                  </div>
                </Card>

                {/* Product */}
                <Card className="p-6">
                  <h2 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                    ⊕ Sản phẩm đấu giá
                  </h2>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between"><span className="text-muted-foreground">Mã sản phẩm</span><span className="font-medium text-foreground">{auction.productCode}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Tên sản phẩm</span><span className="font-medium text-foreground">{auction.productName}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Số bản ghi</span><span className="font-medium text-foreground">{auction.records}</span></div>
                  </div>
                  <Button variant="outline" className="w-full mt-4 gap-2" onClick={() => navigate("/buyer/catalog/SVC001")}>
                    <Eye className="w-4 h-4" /> Xem chi tiết sản phẩm
                  </Button>
                </Card>
              </div>

              {/* Right: Session Info */}
              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">📅 Thông tin phiên</h3>
                  <div className="space-y-3 text-sm">
                    {[
                      ["Mã phiên", auction.id],
                      ["Trạng thái", ""],
                      ["Bắt đầu", auction.startTime],
                      ["Kết thúc", auction.endTime],
                      ["Đặt cọc", auction.deposit],
                    ].map(([label, value]) => (
                      <div key={label} className="flex justify-between items-center">
                        <span className="text-muted-foreground">{label}</span>
                        {label === "Trạng thái" ? (
                          <Badge className="bg-[hsl(var(--info))]/10 text-[hsl(var(--info))] border-0 text-xs">Sắp diễn ra</Badge>
                        ) : (
                          <span className="font-semibold text-foreground">{value}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          ) : (
            <>
              {/* Stats Row 1 */}
              <div className="grid grid-cols-4 gap-4 mb-4">
                <Card className="p-4 text-center">
                  <p className="text-xs text-muted-foreground">{isEnded ? "Giá chiến thắng" : "Giá hiện tại"}</p>
                  <p className="text-2xl font-bold text-destructive">{auction.currentPrice} đ</p>
                </Card>
                <Card className="p-4 text-center">
                  <p className="text-xs text-muted-foreground">Giá khởi điểm</p>
                  <p className="text-xl font-bold text-foreground">{auction.startPrice} đ</p>
                </Card>
                <Card className="p-4 text-center">
                  <p className="text-xs text-muted-foreground">Tổng lượt đấu</p>
                  <p className="text-xl font-bold text-foreground">{auction.totalBids}</p>
                </Card>
                <Card className="p-4 text-center">
                  <p className="text-xs text-muted-foreground">Người tham gia</p>
                  <p className="text-xl font-bold text-foreground">{auction.participants}</p>
                </Card>
              </div>

              {/* Stats Row 2 */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                {!isEnded && (
                  <Card className="p-4 text-center">
                    <p className="text-xs text-muted-foreground flex items-center justify-center gap-1"><Eye className="w-3 h-3" /> Đang xem realtime</p>
                    <p className="text-xl font-bold text-[hsl(var(--success))]">{auction.viewers}</p>
                  </Card>
                )}
                <Card className="p-4 text-center">
                  <p className="text-xs text-muted-foreground">Bước giá</p>
                  <p className="text-xl font-bold text-foreground">{auction.stepPrice} đ</p>
                </Card>
                <Card className="p-4 text-center">
                  <p className="text-xs text-muted-foreground">Giá bán tối thiểu</p>
                  <p className="text-xl font-bold text-foreground">{auction.reservePrice} đ</p>
                  {Number(auction.currentPrice.replace(/\./g, "")) >= Number(auction.reservePrice.replace(/\./g, "")) && (
                    <p className="text-xs text-[hsl(var(--success))]">✓ Đã vượt giá tối thiểu</p>
                  )}
                </Card>
                <Card className={`p-4 text-center ${!isEnded ? "border-destructive/30" : ""}`}>
                  <p className="text-xs text-muted-foreground flex items-center justify-center gap-1"><Clock className="w-3 h-3" /> {isEnded ? "Trạng thái" : "Còn lại"}</p>
                  <p className={`text-xl font-bold ${isEnded ? "text-muted-foreground" : "text-destructive"}`}>{auction.timeLeft}</p>
                  {!isEnded && <Progress value={auction.timeProgress} className="h-1.5 mt-2" />}
                </Card>
                {isEnded && (
                  <Card className="p-4 text-center">
                    <p className="text-xs text-muted-foreground">Người chiến thắng</p>
                    <p className="text-lg font-bold text-[hsl(var(--success))]">{auction.winner}</p>
                  </Card>
                )}
              </div>

              {/* Chart */}
              {!isUpcoming && (
                <Card className="p-5 mb-6">
                  <h2 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                    <TrendingUp className="w-5 h-5" />
                    Diễn biến đấu giá {isLive && "(realtime)"}
                  </h2>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="time" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                        <YAxis
                          tick={{ fontSize: 12 }}
                          stroke="hsl(var(--muted-foreground))"
                          tickFormatter={(v) => `${v}M`}
                          domain={["dataMin - 50", "dataMax + 50"]}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Line
                          type="monotone"
                          dataKey="price"
                          stroke="hsl(var(--primary))"
                          strokeWidth={2}
                          dot={{ r: 4, fill: "hsl(var(--primary))" }}
                          activeDot={{ r: 6, fill: "hsl(var(--primary))" }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </Card>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Bid History */}
                  <Card className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="font-semibold text-foreground flex items-center gap-2">
                        <TrendingUp className="w-5 h-5" />
                        Lịch sử đấu giá {isLive && "trực tiếp"}
                      </h2>
                      <Badge variant="outline">{bidHistory.length} lượt</Badge>
                    </div>

                    <div className="space-y-1">
                      <div className="grid grid-cols-4 text-xs text-muted-foreground py-2 border-b border-border">
                        <span>#</span>
                        <span>Thời gian</span>
                        <span>Người đấu giá</span>
                        <span className="text-right">Mức giá</span>
                      </div>
                      {bidHistory.map((bid) => (
                        <div
                          key={bid.stt}
                          className={`grid grid-cols-4 items-center py-3 border-b border-border last:border-0 ${
                            bid.isHighest ? "bg-destructive/5" : ""
                          } ${(bid as any).isWinner ? "bg-[hsl(var(--success))]/5" : ""}`}
                        >
                          <span>
                            {bid.isHighest ? (
                              <span className="w-7 h-7 rounded-full bg-destructive text-destructive-foreground inline-flex items-center justify-center text-xs font-bold">{bid.stt}</span>
                            ) : (
                              <span className="text-sm text-muted-foreground ml-2">{bid.stt}</span>
                            )}
                          </span>
                          <span className="text-sm text-muted-foreground">{bid.time}</span>
                          <span className="text-sm font-medium text-foreground">
                            {bid.bidder}
                            {bid.isYou && <Badge className="ml-2 bg-[hsl(var(--info))]/20 text-[hsl(var(--info))] border-0 text-[10px]">Bạn</Badge>}
                            {(bid as any).isWinner && <Badge className="ml-2 bg-[hsl(var(--success))]/20 text-[hsl(var(--success))] border-0 text-[10px]">🏆 Thắng</Badge>}
                          </span>
                          <span className={`text-right font-semibold ${bid.isHighest ? "text-destructive text-base" : "text-sm text-foreground"}`}>
                            {bid.amount} đ {bid.isHighest && "↗"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </Card>

                  {/* Bid Form - only for live */}
                  {isLive && (
                    <Card className="p-6">
                      <h2 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-2">
                        <Gavel className="w-5 h-5" />
                        Đặt giá thầu
                      </h2>
                      <p className="text-sm text-muted-foreground mb-4">
                        Giá tối thiểu tiếp theo: <strong>1.290.000.000 đ</strong> (= giá hiện tại + bước giá)
                      </p>
                      <label className="text-sm font-medium text-foreground">Số tiền đặt (VND)</label>
                      <Input defaultValue="1.290.000.000" className="text-lg font-semibold mt-1 mb-3" />
                      <div className="flex flex-wrap gap-2 mb-4">
                        {quickBids.map((bid) => (
                          <Button key={bid} variant="outline" size="sm" className="text-xs">{bid}</Button>
                        ))}
                      </div>
                      <div className="bg-[hsl(var(--warning))]/10 rounded-lg p-3 mb-4 flex items-start gap-2">
                        <span className="text-[hsl(var(--warning))]">⚠️</span>
                        <p className="text-sm text-foreground">
                          <strong>Lưu ý:</strong> Sau khi xác nhận, giá thầu sẽ được ký số và ghi vào NDAChain. Bạn sẽ bị phạt 5% giá thầu nếu rút lại sau khi thắng cuộc.
                        </p>
                      </div>
                      <Button className="w-full gap-2 bg-sidebar text-sidebar-foreground hover:bg-sidebar/90">
                        <Gavel className="w-4 h-4" /> Xác nhận đặt giá
                      </Button>
                    </Card>
                  )}
                </div>

                {/* Right */}
                <div className="space-y-6">
                  {/* Session Info */}
                  <Card className="p-6">
                    <h3 className="font-semibold text-foreground mb-4">Thông tin phiên</h3>
                    <div className="space-y-3 text-sm">
                      {[
                        ["Bắt đầu", auction.startTime],
                        ["Kết thúc", auction.endTime],
                        ["Bước giá", `${auction.stepPrice} đ`],
                        ["Đặt cọc", auction.deposit],
                      ].map(([label, value]) => (
                        <div key={label} className="flex justify-between">
                          <span className="text-muted-foreground">{label}</span>
                          <span className="font-semibold text-foreground">{value}</span>
                        </div>
                      ))}
                    </div>
                  </Card>

                  {/* Product Info */}
                  <Card className="p-6">
                    <h3 className="font-semibold text-foreground mb-4">Sản phẩm đấu giá</h3>
                    <div className="space-y-3 text-sm">
                      <div><p className="text-muted-foreground">Mã sản phẩm</p><p className="font-medium text-foreground">{auction.productCode}</p></div>
                      <div><p className="text-muted-foreground">Tên</p><p className="font-medium text-foreground">{auction.productName}</p></div>
                      <div><p className="text-muted-foreground">Người bán</p><p className="font-medium text-foreground">{auction.seller}</p></div>
                      <div><p className="text-muted-foreground">Số bản ghi</p><p className="font-medium text-foreground">{auction.records}</p></div>
                    </div>
                    <Button variant="outline" className="w-full mt-4 gap-2" onClick={() => navigate("/buyer/catalog/SVC001")}>
                      <Eye className="w-4 h-4" /> Xem chi tiết sản phẩm
                    </Button>
                  </Card>

                  {/* Top Bidders (replaces Transparency) */}
                  <Card className="p-6">
                    <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                      <Trophy className="w-4 h-4" /> Top người đấu giá
                    </h3>
                    <div className="space-y-3">
                      {topBidders.map((b) => (
                        <div key={b.rank} className="flex items-center gap-3">
                          <span className={`w-6 h-6 rounded-full inline-flex items-center justify-center text-xs font-bold ${
                            b.rank === 1 ? "bg-[hsl(var(--warning))] text-[hsl(var(--warning-foreground))]" :
                            b.rank === 2 ? "bg-muted text-muted-foreground" :
                            b.rank === 3 ? "bg-[hsl(var(--warning))]/40 text-foreground" :
                            "bg-muted text-muted-foreground"
                          }`}>{b.rank}</span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-foreground truncate">
                              {b.name}
                              {b.isYou && <Badge className="ml-1 bg-[hsl(var(--info))]/20 text-[hsl(var(--info))] border-0 text-[10px]">Bạn</Badge>}
                            </p>
                            <p className="text-xs text-muted-foreground">{b.bids} lượt · Cao nhất: {b.highest}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>
            </>
          )}

          {/* Policy Dialog */}
          <Dialog open={policyOpen} onOpenChange={setPolicyOpen}>
            <DialogContent className="sm:max-w-[640px] max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5" /> Chính sách đấu giá
                </DialogTitle>
                <p className="text-sm text-muted-foreground">Chính sách, quy định và điều khoản đấu giá dữ liệu trên nền tảng</p>
              </DialogHeader>
              <div className="flex gap-2 border-b border-border mb-4">
                {policyTabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setPolicyTab(tab.key)}
                    className={`pb-3 px-3 text-sm font-medium transition-colors ${
                      policyTab === tab.key
                        ? "border-b-2 border-primary text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              {policyTabs.find((t) => t.key === policyTab)?.content}
              <div className="flex justify-end mt-4">
                <Button onClick={() => setPolicyOpen(false)} className="bg-sidebar text-sidebar-foreground hover:bg-sidebar/90">
                  Đã hiểu
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* Guide Dialog */}
          <Dialog open={guideOpen} onOpenChange={setGuideOpen}>
            <DialogContent className="sm:max-w-[580px] max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  ② Hướng dẫn tham gia
                </DialogTitle>
                <p className="text-sm text-muted-foreground">Hướng dẫn chi tiết quy trình tham gia đấu giá</p>
              </DialogHeader>
              {guideContent}
              <div className="flex justify-end mt-4">
                <Button onClick={() => setGuideOpen(false)} className="bg-sidebar text-sidebar-foreground hover:bg-sidebar/90">
                  Đã hiểu
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
};

export default BuyerAuctionDetail;