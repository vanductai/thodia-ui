// Thodia data v2 — workspace model, auth, platform brands, projects.
// New core entities introduced in this iteration.

// ─── User accounts ────────────────────────────────────────────────
const USERS = [
  {
    id: "u-quan",
    email: "quan.pham@gmail.com",
    name: "Phạm Quân",
    avatar: "Q",
    avatarColor: "#1E40AF",
    phone: "+84 90 *** 4128",
    joinedAt: "03/2024",
    twoFactorEnabled: true,
    lastSignIn: "Hôm nay · 09:14",
  },
];

// ─── Workspaces (Notion-style) ────────────────────────────────────
// Mỗi user có 1 Personal workspace + N merchant workspaces (qua invite hoặc tự tạo).
const WORKSPACES = [
  {
    id: "ws-personal-quan",
    type: "personal",
    name: "Cá nhân · Phạm Quân",
    icon: "Q",
    color: "#1E40AF",
    ownerId: "u-quan",
    members: 1,
    role: "owner",
    description: "Không gian cá nhân — saved items, reviews đã đăng, lịch sử contact.",
  },
  {
    id: "ws-nhatot",
    type: "merchant",
    merchantId: "nhatot",
    name: "Nhà Tốt Holdings",
    icon: "NT",
    color: "#1e5a8a",
    ownerId: "u-other",
    members: 248,
    role: "agent",
    description: "Merchant workspace · BĐS · 248 agents · 12 locations",
  },
  {
    id: "ws-baoan",
    type: "merchant",
    merchantId: "baoan",
    name: "Bảo An Group",
    icon: "BA",
    color: "#0a6c4a",
    ownerId: "u-other",
    members: 1240,
    role: "agent",
    description: "Merchant workspace · Bảo hiểm · 1240 agents · 38 locations",
  },
  {
    id: "ws-thodia-platform",
    type: "platform",
    name: "Thodia Platform Ops",
    icon: "T",
    color: "#1C1917",
    ownerId: "u-other",
    members: 24,
    role: "admin",
    description: "Đội vận hành Thodia — KYC, fraud review, schema health, brand management.",
  },
];

// ─── Agent profiles (User × Merchant — multi-profile possible) ───
const AGENT_PROFILES = [
  { id: "ap-1", userId: "u-quan", workspaceId: "ws-nhatot", agentId: "minhanh", role: "Chuyên viên BĐS · Căn hộ", isPrimary: true },
  { id: "ap-2", userId: "u-quan", workspaceId: "ws-nhatot", agentId: "minhanh-rent", role: "Chuyên viên BĐS · Cho thuê thương mại", isPrimary: false, customLabel: "Mảng cho thuê B2B" },
  { id: "ap-3", userId: "u-quan", workspaceId: "ws-baoan", agentId: "minhanh-bh", role: "Tư vấn bảo hiểm liên kết", isPrimary: true, customLabel: "Cross-sell BH cho khách BĐS" },
];

// ─── Platform brands (Thodia maintains, all merchants can map) ────
// "Catalog brands" — như Apple, Vinhomes, Toyota. Có vô số merchant resell.
const PLATFORM_BRANDS = {
  vinhomes: {
    id: "vinhomes", ownership: "platform",
    name: "Vinhomes",
    legalName: "Công ty CP Vinhomes",
    tagline: "Chủ đầu tư khu đô thị tích hợp · Vingroup Holding",
    industry: "Bất động sản",
    type: "developer", // developer | manufacturer | franchise
    color: "#1c2c5b",
    cover: "linear-gradient(135deg, #1c2c5b 0%, #2a3f7d 100%)",
    founded: 2008,
    headquartersCity: "TP. Hồ Chí Minh",
    projects: 142, // total projects
    products: 84200, // total products across all merchants
    mappedMerchants: 184, // số merchant phân phối Vinhomes
    verified: true,
    rating: 4.7,
    reviews: 28400,
  },
  apple: {
    id: "apple", ownership: "platform",
    name: "Apple",
    legalName: "Apple Inc.",
    tagline: "Think different · Maker of iPhone, Mac, Watch.",
    industry: "Công nghệ",
    type: "manufacturer",
    color: "#1C1917",
    cover: "linear-gradient(135deg, #1C1917 0%, #57534E 100%)",
    founded: 1976,
    headquartersCity: "Cupertino, USA",
    projects: 0,
    products: 184,
    mappedMerchants: 1842,
    verified: true,
    rating: 4.9,
    reviews: 184200,
  },
  toyota: {
    id: "toyota", ownership: "platform",
    name: "Toyota",
    legalName: "Toyota Motor Corporation",
    tagline: "Mobility for all · Nhà sản xuất ô tô số 1 thế giới.",
    industry: "Ô tô",
    type: "manufacturer",
    color: "#a82828",
    cover: "linear-gradient(135deg, #a82828 0%, #d44848 100%)",
    founded: 1937,
    headquartersCity: "Aichi, Japan",
    projects: 0,
    products: 42,
    mappedMerchants: 624,
    verified: true,
    rating: 4.6,
    reviews: 42800,
  },
};

// ─── Projects (Vinhomes Grand Park style — product cluster) ──────
// Belongs to platform brand · located in 1 region · contains N products · staffed by N agents
const PROJECTS = [
  {
    id: "vh-grand-park",
    name: "Vinhomes Grand Park",
    type: "Khu đô thị tích hợp",
    brandId: "vinhomes", // platform brand
    developer: "Vinhomes (chủ đầu tư)",
    cover: "linear-gradient(135deg, #1c2c5b 0%, #2a7fb8 60%, #f0e8d8 100%)",
    address: "Long Bình, Long Thạnh Mỹ, TP. Thủ Đức (Q.9 cũ), TP.HCM",
    coords: "10.8412°N, 106.8324°E",
    cityArea: "Quận 9 · Đông Sài Gòn",
    landArea: "271 ha",
    totalUnits: 44000,
    soldUnits: 38400,
    status: "Đang hoàn thiện · Phase 4",
    handoverFrom: "Q3 2024",
    handoverTo: "Q4 2027",
    productTypes: ["Căn hộ The Rainbow", "Căn hộ The Manhattan", "Căn hộ The Origami", "Shophouse", "Biệt thự The Beverly"],
    priceRange: { min: 2800, max: 38000 }, // triệu VND
    amenities: ["Công viên 36 ha", "Hồ Trung tâm", "Vincom Mega Mall", "Vinschool", "Vinmec", "Sân golf 18 lỗ", "BRT trung tâm"],
    agents: 184, // tổng agents đang bán dự án này (cross-merchant)
    photos: 1840,
    verified: true,
    rating: 4.8,
    reviews: 12480,
    keyMerchants: ["nhatot", "baoan-bds"], // top merchant đang phân phối
    progress: 78, // % construction complete
  },
  {
    id: "empire-city",
    name: "Empire City Thủ Thiêm",
    type: "Khu phức hợp căn hộ cao cấp",
    brandId: "empire-developer", // merchant brand
    brandOwnership: "merchant",
    developer: "Keppel Land · Tiến Phước · Trần Thái",
    cover: "linear-gradient(135deg, #5b21b6 0%, #8b5cf6 60%, #f0e8d8 100%)",
    address: "KĐT Thủ Thiêm, P. Thủ Thiêm, TP. Thủ Đức, TP.HCM",
    coords: "10.7758°N, 106.7195°E",
    cityArea: "Thủ Thiêm · Q.2",
    landArea: "14.5 ha",
    totalUnits: 3420,
    soldUnits: 1840,
    status: "Đang xây dựng · Phase 2",
    handoverFrom: "Q2 2025",
    handoverTo: "Q4 2028",
    productTypes: ["Linden Residences", "Tilia Residences", "Penthouse"],
    priceRange: { min: 8400, max: 60000 },
    amenities: ["Empire 88 Tower", "Saigon River view", "Skybar 60th", "Pool 3 tầng", "Mega Mall", "Trường quốc tế"],
    agents: 62,
    photos: 420,
    verified: true,
    rating: 4.9,
    reviews: 1240,
    keyMerchants: ["nhatot"],
    progress: 42,
  },
];

// ─── BH gói sản phẩm (Insurance plan comparison) ──────────────────
const INSURANCE_PLANS = [
  { id: "ip-1", brand: "baoan", category: "Bảo hiểm nhân thọ", name: "Bảo An Sống Khỏe — Cơ bản", monthlyPrice: 1.2, coverage: 500, term: "10 năm", features: { health: true, accident: true, critical: false, hospital: 800, deathBenefit: 500, savings: false } },
  { id: "ip-2", brand: "baoan", category: "Bảo hiểm nhân thọ", name: "Bảo An Sống Khỏe — Tiêu chuẩn", monthlyPrice: 2.4, coverage: 1200, term: "20 năm", features: { health: true, accident: true, critical: true, hospital: 1500, deathBenefit: 1200, savings: false }, popular: true },
  { id: "ip-3", brand: "baoan", category: "Bảo hiểm nhân thọ", name: "Bảo An Sống Khỏe — Cao cấp", monthlyPrice: 4.8, coverage: 3000, term: "30 năm", features: { health: true, accident: true, critical: true, hospital: 3000, deathBenefit: 3000, savings: true } },
  { id: "ip-4", brand: "baoan", category: "Hưu trí", name: "Bảo An Hưu Trí Vàng", monthlyPrice: 1.8, coverage: 0, term: "Đến 60 tuổi", features: { health: false, accident: true, critical: false, hospital: 0, deathBenefit: 0, savings: true } },
];

// ─── F&B Menu items (for industry-specific tab) ───────────────────
const MENU_ITEMS = [
  { id: "mi-1", locationId: "huongviet-hk", category: "Phở", name: "Phở bò tái nạm", price: 95, popular: true, image: "linear-gradient(135deg, #b8451e, #d96a3f)" },
  { id: "mi-2", locationId: "huongviet-hk", category: "Phở", name: "Phở gà ta", price: 85, image: "linear-gradient(135deg, #d97706, #f59e0b)" },
  { id: "mi-3", locationId: "huongviet-hk", category: "Phở", name: "Phở đặc biệt", price: 125, popular: true, image: "linear-gradient(135deg, #92400e, #b8451e)" },
  { id: "mi-4", locationId: "huongviet-hk", category: "Bún", name: "Bún chả Hà Nội", price: 110, popular: true, image: "linear-gradient(135deg, #b8451e, #d97706)" },
  { id: "mi-5", locationId: "huongviet-hk", category: "Bún", name: "Bún thang", price: 95, image: "linear-gradient(135deg, #d97706, #fbbf24)" },
  { id: "mi-6", locationId: "huongviet-hk", category: "Cơm", name: "Cơm tấm sườn nướng", price: 85, image: "linear-gradient(135deg, #92400e, #d97706)" },
  { id: "mi-7", locationId: "huongviet-hk", category: "Cơm", name: "Cơm gà Hội An", price: 95, image: "linear-gradient(135deg, #d97706, #f59e0b)" },
  { id: "mi-8", locationId: "huongviet-hk", category: "Cơm", name: "Cơm chiên dương châu", price: 80, image: "linear-gradient(135deg, #b8451e, #f59e0b)" },
  { id: "mi-9", locationId: "huongviet-hk", category: "Khác", name: "Chả cá Lã Vọng", price: 165, popular: true, image: "linear-gradient(135deg, #d97706, #fbbf24)" },
  { id: "mi-10", locationId: "huongviet-hk", category: "Khác", name: "Bánh mì nướng muối ớt", price: 35, image: "linear-gradient(135deg, #b8451e, #92400e)" },
];

// ─── Order cross-account (shared agent ↔ merchant view) ──────────
const SHARED_ORDER_PERSPECTIVES = {
  "ORD-2026-04812": {
    agentView: { highlight: "Hoa hồng dự kiến", value: "₫78,000,000", subValue: "1% × ₫7.8 tỷ", nextAction: "Hoàn tất pháp lý" },
    merchantView: { highlight: "Doanh thu", value: "₫7,800,000,000", subValue: "Nhà Tốt Q.1 · Agent Minh Anh", nextAction: "Xuất hóa đơn" },
  },
};

Object.assign(window, { USERS, WORKSPACES, AGENT_PROFILES, PLATFORM_BRANDS, PROJECTS, INSURANCE_PLANS, MENU_ITEMS, SHARED_ORDER_PERSPECTIVES });
