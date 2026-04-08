import { useState } from "react";
import BuyerSidebar from "@/components/BuyerSidebar";
import BuyerHeader from "@/components/BuyerHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import {
  Search, Zap, Link2, Code2, Shield, Package, Globe,
  ExternalLink, Copy, Terminal
} from "lucide-react";

const categories = [
  { icon: Zap, label: "Bắt đầu nhanh", count: 12, color: "bg-blue-600" },
  { icon: Link2, label: "Xác thực & Token", count: 8, color: "bg-green-600" },
  { icon: Code2, label: "API Reference", count: 662, color: "bg-orange-500" },
  { icon: Shield, label: "Bảo mật & Compliance", count: 18, color: "bg-red-500" },
  { icon: Package, label: "SDK & Libraries", count: 6, color: "bg-purple-600" },
  { icon: Globe, label: "Webhooks & Events", count: 14, color: "bg-teal-600" },
];

const sdks = [
  { name: "Node.js / TypeScript", pkg: "@sdl/node-sdk", version: "v2.4.1" },
  { name: "Python", pkg: "sdl-python", version: "v2.3.8" },
  { name: "Java", pkg: "vn.sdl:sdl-java", version: "v2.4.0" },
  { name: ".NET / C#", pkg: "SDL.VietNam", version: "v2.3.5" },
  { name: "Go", pkg: "github.com/sdl/go-sdk", version: "v2.4.2" },
  { name: "PHP", pkg: "sdl/php-sdk", version: "v2.3.1" },
];

const endpoints = [
  { method: "POST", path: "/api/v1/vneid/verify", desc: "Xác thực danh tính qua VNeID", service: "DV-DC-001" },
  { method: "GET", path: "/api/v1/company/{mst}", desc: "Tra cứu thông tin doanh nghiệp", service: "DV-DN-042" },
  { method: "POST", path: "/api/v1/tax/lookup", desc: "Tra cứu mã số thuế cá nhân", service: "DV-TC-118" },
  { method: "GET", path: "/api/v1/bhxh/history", desc: "Lịch sử tham gia BHXH", service: "DV-BHXH-007" },
  { method: "GET", path: "/api/v1/resident/info", desc: "Thông tin cư trú theo CCCD", service: "DV-DC-002" },
];

const codeStep1 = `# Vào trang /buyer/api-keys và nhấn "Tạo API Key mới"
# Lưu key an toàn - chỉ hiển thị 1 lần
SDL_API_KEY=sdl_live_7f4a8b2c9d3e1f5a6b8c9d0e1f2a3b4c`;

const codeStep2 = `curl -X POST https://api.sdl.gov.vn/v1/vneid/verify \\
  -H "Authorization: Bearer $SDL_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "cccd": "079123456789",
    "purpose": "KYC"
  }'`;

const codeStep3 = `{
  "verified": true,
  "data": {
    "ho_ten": "NGUYEN VAN AN",
    "ngay_sinh": "1990-05-15",
    "quoc_tich": "Việt Nam"
  },
  "consent_receipt": "CR-2026-04-0124",
  "rate_limit_remaining": 982
}`;

const methodColor = (m: string) => {
  if (m === "POST") return "bg-amber-500 text-white";
  if (m === "GET") return "bg-green-500 text-white";
  if (m === "PUT") return "bg-blue-500 text-white";
  return "bg-gray-500 text-white";
};

const BuyerDocs = () => {
  const { toast } = useToast();
  const [search, setSearch] = useState("");

  const copyText = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Đã sao chép!" });
  };

  return (
    <div className="flex min-h-screen w-full bg-muted/30">
      <BuyerSidebar />
      <div className="flex-1 flex flex-col">
        <BuyerHeader />
        <main className="flex-1 p-6 space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Tài liệu & API Documentation</h1>
              <p className="text-muted-foreground mt-1">
                Hướng dẫn tích hợp, API reference (OpenAPI 3.0), SDK và code samples đầy đủ
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => toast({ title: "Mở Swagger UI" })}>
                <ExternalLink className="h-4 w-4 mr-2" /> Swagger UI
              </Button>
              <Button className="bg-primary text-primary-foreground" onClick={() => toast({ title: "Mở Interactive API Console" })}>
                <Terminal className="h-4 w-4 mr-2" /> Interactive API
              </Button>
            </div>
          </div>

          {/* Search */}
          <Card className="border">
            <CardContent className="p-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Tìm trong 760+ trang tài liệu, endpoints, SDK..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-12 h-12 text-base"
                />
              </div>
            </CardContent>
          </Card>

          {/* Categories */}
          <Card className="border">
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {categories.map((cat) => (
                  <button key={cat.label} className="text-left p-3 rounded-lg hover:bg-accent/50 transition-colors">
                    <div className={`${cat.color} text-white p-2.5 rounded-lg w-fit mb-3`}>
                      <cat.icon className="h-5 w-5" />
                    </div>
                    <p className="font-semibold text-sm text-foreground">{cat.label}</p>
                    <p className="text-xs text-muted-foreground">{cat.count} bài viết</p>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick start + SDK */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Quick start */}
            <div className="lg:col-span-2">
              <Card className="border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Zap className="h-5 w-5 text-amber-500" /> Bắt đầu trong 5 phút
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">3 bước đơn giản để gọi API đầu tiên</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Step 1 */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary text-sm font-bold">1</span>
                      <h3 className="font-semibold text-foreground">Tạo API Key</h3>
                    </div>
                    <div className="bg-[#1e293b] rounded-lg p-4 font-mono text-sm text-green-400 overflow-x-auto">
                      <pre className="whitespace-pre-wrap">{codeStep1}</pre>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary text-sm font-bold">2</span>
                      <h3 className="font-semibold text-foreground">Gọi API đầu tiên (cURL)</h3>
                    </div>
                    <div className="bg-[#1e293b] rounded-lg p-4 font-mono text-sm overflow-x-auto">
                      <pre className="whitespace-pre-wrap">
                        <span className="text-green-400">curl</span>
                        <span className="text-gray-300"> -X POST https://api.sdl.gov.vn/v1/vneid/verify \</span>
                        {"\n"}
                        <span className="text-gray-300">  -H </span><span className="text-amber-400">"Authorization: Bearer $SDL_API_KEY"</span><span className="text-gray-300"> \</span>
                        {"\n"}
                        <span className="text-gray-300">  -H </span><span className="text-amber-400">"Content-Type: application/json"</span><span className="text-gray-300"> \</span>
                        {"\n"}
                        <span className="text-gray-300">  -d </span><span className="text-amber-400">{"'{"}</span>
                        {"\n"}
                        <span className="text-amber-400">    "cccd": "079123456789",</span>
                        {"\n"}
                        <span className="text-amber-400">    "purpose": "KYC"</span>
                        {"\n"}
                        <span className="text-amber-400">{"  }'"}</span>
                      </pre>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary text-sm font-bold">3</span>
                      <h3 className="font-semibold text-foreground">Nhận response</h3>
                    </div>
                    <div className="bg-[#1e293b] rounded-lg p-4 font-mono text-sm overflow-x-auto">
                      <pre className="whitespace-pre-wrap">
                        <span className="text-gray-300">{"{"}</span>
                        {"\n"}
                        <span className="text-amber-400">  "verified"</span><span className="text-gray-300">: </span><span className="text-green-400">true</span><span className="text-gray-300">,</span>
                        {"\n"}
                        <span className="text-amber-400">  "data"</span><span className="text-gray-300">: {"{"}</span>
                        {"\n"}
                        <span className="text-amber-400">    "ho_ten"</span><span className="text-gray-300">: </span><span className="text-amber-400">"NGUYEN VAN AN"</span><span className="text-gray-300">,</span>
                        {"\n"}
                        <span className="text-amber-400">    "ngay_sinh"</span><span className="text-gray-300">: </span><span className="text-amber-400">"1990-05-15"</span><span className="text-gray-300">,</span>
                        {"\n"}
                        <span className="text-amber-400">    "quoc_tich"</span><span className="text-gray-300">: </span><span className="text-amber-400">"Việt Nam"</span>
                        {"\n"}
                        <span className="text-gray-300">  {"}"},</span>
                        {"\n"}
                        <span className="text-amber-400">  "consent_receipt"</span><span className="text-gray-300">: </span><span className="text-amber-400">"CR-2026-04-0124"</span><span className="text-gray-300">,</span>
                        {"\n"}
                        <span className="text-amber-400">  "rate_limit_remaining"</span><span className="text-gray-300">: </span><span className="text-green-400">982</span>
                        {"\n"}
                        <span className="text-gray-300">{"}"}</span>
                      </pre>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* SDK sidebar */}
            <div>
              <Card className="border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Package className="h-5 w-5" /> SDK chính thức
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">Được bảo trì bởi Trung tâm Dữ liệu Quốc gia</p>
                </CardHeader>
                <CardContent className="space-y-1 p-0">
                  {sdks.map((sdk) => (
                    <div key={sdk.name} className="flex items-center justify-between px-6 py-3 hover:bg-accent/30 transition-colors border-t first:border-t-0">
                      <div>
                        <p className="font-semibold text-sm text-foreground">{sdk.name}</p>
                        <p className="text-xs text-muted-foreground">{sdk.pkg}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs font-mono">{sdk.version}</Badge>
                        <button
                          onClick={() => copyText(`npm install ${sdk.pkg}`)}
                          className="p-1 hover:bg-muted rounded"
                        >
                          <Copy className="h-4 w-4 text-muted-foreground" />
                        </button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Popular endpoints */}
          <Card className="border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Globe className="h-5 w-5" /> API Endpoints phổ biến
              </CardTitle>
              <p className="text-sm text-muted-foreground">Top 5 endpoints được sử dụng nhiều nhất · Full reference trong Swagger UI</p>
            </CardHeader>
            <CardContent className="space-y-2">
              {endpoints.map((ep) => (
                <div key={ep.path} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <Badge className={`${methodColor(ep.method)} text-xs font-mono px-2.5 py-1`}>{ep.method}</Badge>
                    <span className="font-mono text-sm text-foreground">{ep.path}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-muted-foreground hidden md:inline">{ep.desc}</span>
                    <Badge variant="outline" className="font-mono text-xs">{ep.service}</Badge>
                    <button className="p-1 hover:bg-muted rounded">
                      <ExternalLink className="h-4 w-4 text-muted-foreground" />
                    </button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default BuyerDocs;
