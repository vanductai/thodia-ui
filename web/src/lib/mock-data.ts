export type Brand = {
  id: string;
  name: string;
  tagline: string;
  industry: string;
  color: string;
  verified: boolean;
  founded: number;
  agents: number;
  locations: number;
  products: number;
  rating: number;
  reviews: number;
  cover: string;
};

export type Agent = {
  id: string;
  name: string;
  title: string;
  brand: string | null;
  location: string;
  locationsCount: number;
  avatar: string;
  avatarColor: string;
  rating: number;
  reviewCount: number;
  yearsExp: number;
  sales: string;
  salesYTD: string;
  responseTime: string;
  responseRate: number;
  languages: string[];
  specialty: string[];
  certs: string[];
  badges: string[];
  followers: number;
  posts: number;
  verified: boolean;
  tagline: string;
  bio: string;
  products: number;
  freelance?: boolean;
};

export type Location = {
  id: string;
  name: string;
  brand: string;
  type: string;
  address: string;
  coords: string;
  phone: string;
  email: string;
  website: string;
  hours: Record<string, string>;
  openNow: boolean;
  rating: number;
  reviewCount: number;
  photos: number;
  agents: number;
  yearsAtLocation: number;
  categories: string[];
  attributes: string[];
  services: string[];
  verified: boolean;
  badges: string[];
  primaryPhotoBg: string;
};

export type Review = {
  id: string;
  agentId: string;
  author: string;
  authorAvatar: string;
  rating: number;
  date: string;
  verified: boolean;
  content: string;
  helpful: number;
};

export type Product = {
  id: string;
  agentId: string;
  brand: string | null;
  name: string;
  price: string;
  priceNum: number;
  type: string;
  area: string;
  location: string;
  status: string;
};

export type Category = {
  id: string;
  label: string;
  count: number;
};

export const BRANDS: Record<string, Brand> = {
  nhatot: {
    id: "nhatot",
    name: "Nhà Tốt Holdings",
    tagline: "Phân phối BĐS chính chủ từ 2014",
    industry: "Bất động sản",
    color: "#1e5a8a",
    verified: true,
    founded: 2014,
    agents: 248,
    locations: 12,
    products: 1840,
    rating: 4.8,
    reviews: 3120,
    cover: "linear-gradient(135deg, #1e5a8a 0%, #2a7fb8 100%)",
  },
  baoan: {
    id: "baoan",
    name: "Bảo An Group",
    tagline: "Bảo hiểm nhân thọ & sức khỏe",
    industry: "Bảo hiểm",
    color: "#0a6c4a",
    verified: true,
    founded: 2009,
    agents: 1240,
    locations: 38,
    products: 96,
    rating: 4.6,
    reviews: 8420,
    cover: "linear-gradient(135deg, #0a6c4a 0%, #14a072 100%)",
  },
  huongviet: {
    id: "huongviet",
    name: "Hương Việt F&B",
    tagline: "Chuỗi nhà hàng truyền thống Việt",
    industry: "F&B",
    color: "#b8451e",
    verified: true,
    founded: 2016,
    agents: 62,
    locations: 24,
    products: 184,
    rating: 4.7,
    reviews: 5680,
    cover: "linear-gradient(135deg, #b8451e 0%, #d96a3f 100%)",
  },
  anphu: {
    id: "anphu",
    name: "An Phú Capital",
    tagline: "Tư vấn tài chính & đầu tư",
    industry: "Tài chính",
    color: "#3a2e6c",
    verified: true,
    founded: 2011,
    agents: 420,
    locations: 8,
    products: 28,
    rating: 4.5,
    reviews: 1240,
    cover: "linear-gradient(135deg, #3a2e6c 0%, #5a4ba0 100%)",
  },
};

export const AGENTS: Agent[] = [
  {
    id: "minhanh",
    name: "Nguyễn Minh Anh",
    title: "Chuyên viên BĐS cao cấp",
    brand: "nhatot",
    location: "TP. Hồ Chí Minh · Quận 1",
    locationsCount: 2,
    avatar: "MA",
    avatarColor: "#1e5a8a",
    rating: 4.9,
    reviewCount: 287,
    yearsExp: 8,
    sales: "342 giao dịch",
    salesYTD: "₫48 tỷ doanh số 2025",
    responseTime: "~ 12 phút",
    responseRate: 98,
    languages: ["Tiếng Việt", "English"],
    specialty: ["Căn hộ cao cấp", "Nhà phố", "Đầu tư cho thuê"],
    certs: ["Chứng chỉ Môi giới BĐS · Bộ Xây dựng (2018)", "Real Estate Negotiation Expert · NAR", "VAR Member 2020"],
    badges: ["kyc", "license", "topagent2024"],
    followers: 12480,
    posts: 184,
    verified: true,
    tagline: "Tìm nhà cho gia đình bạn — không chỉ là giao dịch.",
    bio: "8 năm chuyên về phân khúc căn hộ cao cấp khu trung tâm TP.HCM. Đã hỗ trợ hơn 300 gia đình tìm được căn nhà phù hợp. Tốt nghiệp Đại học Kinh tế TP.HCM, certified bởi NAR Hoa Kỳ.",
    products: 24,
  },
  {
    id: "hoanglong",
    name: "Trần Hoàng Long",
    title: "Tư vấn bảo hiểm cấp cao",
    brand: "baoan",
    location: "Hà Nội · Cầu Giấy",
    locationsCount: 1,
    avatar: "HL",
    avatarColor: "#0a6c4a",
    rating: 4.8,
    reviewCount: 412,
    yearsExp: 11,
    sales: "1.240 hợp đồng",
    salesYTD: "₫22 tỷ phí bảo hiểm",
    responseTime: "~ 8 phút",
    responseRate: 99,
    languages: ["Tiếng Việt"],
    specialty: ["Bảo hiểm nhân thọ", "Sức khỏe gia đình", "Hưu trí"],
    certs: ["Chứng chỉ Đại lý Bảo hiểm · Bộ Tài chính", "MDRT Member 2021, 2022, 2023, 2024", "LIMRA Certified"],
    badges: ["kyc", "license", "mdrt"],
    followers: 8240,
    posts: 312,
    verified: true,
    tagline: "Bảo vệ tài chính cho gia đình Việt — 11 năm tận tâm.",
    bio: "Hỗ trợ hơn 1.200 gia đình thiết kế danh mục bảo hiểm phù hợp. MDRT 4 năm liên tiếp.",
    products: 18,
  },
  {
    id: "thuha",
    name: "Phạm Thu Hà",
    title: "Brand Ambassador · Freelance",
    brand: null,
    location: "TP. Hồ Chí Minh · Quận 3",
    locationsCount: 0,
    avatar: "TH",
    avatarColor: "#b8451e",
    rating: 4.7,
    reviewCount: 156,
    yearsExp: 5,
    sales: "84 chiến dịch",
    salesYTD: "12 thương hiệu F&B partner",
    responseTime: "~ 24 phút",
    responseRate: 94,
    languages: ["Tiếng Việt", "English"],
    specialty: ["F&B marketing", "Influencer", "Brand strategy"],
    certs: ["Digital Marketing · Google", "Brand Management · Coursera"],
    badges: ["kyc", "verified"],
    followers: 48200,
    posts: 620,
    verified: true,
    tagline: "Freelance — kể chuyện thương hiệu F&B Việt.",
    bio: "5 năm hợp tác với các thương hiệu F&B độc lập tại Sài Gòn. Không thuộc địa điểm cố định — làm việc theo dự án.",
    products: 0,
    freelance: true,
  },
  {
    id: "vanduc",
    name: "Lê Văn Đức",
    title: "Tư vấn tài chính cá nhân",
    brand: "anphu",
    location: "Đà Nẵng · Hải Châu",
    locationsCount: 3,
    avatar: "VD",
    avatarColor: "#3a2e6c",
    rating: 4.9,
    reviewCount: 198,
    yearsExp: 9,
    sales: "₫340 tỷ AUM",
    salesYTD: "186 khách hàng cá nhân",
    responseTime: "~ 18 phút",
    responseRate: 96,
    languages: ["Tiếng Việt", "English", "中文"],
    specialty: ["Đầu tư cá nhân", "Quỹ mở", "Lập kế hoạch hưu trí"],
    certs: ["CFA Level III Candidate", "Chứng chỉ Tư vấn Đầu tư · UBCKNN", "FRM Part I"],
    badges: ["kyc", "license", "topagent2024"],
    followers: 3240,
    posts: 92,
    verified: true,
    tagline: "Hoạch định tài chính dài hạn cho gia đình miền Trung.",
    bio: "Phụ trách 3 chi nhánh An Phú tại Đà Nẵng, Huế, Quảng Nam.",
    products: 12,
  },
];

export const LOCATIONS: Location[] = [
  {
    id: "nhatot-q1",
    name: "Nhà Tốt Holdings · Văn phòng Quận 1",
    brand: "nhatot",
    type: "Văn phòng môi giới BĐS",
    address: "142 Lê Lợi, P. Bến Thành, Q.1, TP.HCM",
    coords: "10.7717, 106.6986",
    phone: "+84 28 3823 1240",
    email: "q1@nhatot.vn",
    website: "nhatot.vn/q1",
    hours: {
      mon: "08:30 – 18:00",
      tue: "08:30 – 18:00",
      wed: "08:30 – 18:00",
      thu: "08:30 – 18:00",
      fri: "08:30 – 18:00",
      sat: "09:00 – 17:00",
      sun: "Đóng cửa",
    },
    openNow: true,
    rating: 4.8,
    reviewCount: 412,
    photos: 84,
    agents: 18,
    yearsAtLocation: 6,
    categories: ["Văn phòng môi giới BĐS", "Tư vấn đầu tư BĐS", "Cho thuê BĐS"],
    attributes: ["Có chỗ đậu xe", "Wifi miễn phí", "Tiếp khách bằng tiếng Anh", "Thanh toán điện tử", "Wheelchair accessible"],
    services: ["Tư vấn mua bán", "Định giá miễn phí", "Hỗ trợ pháp lý", "Vay ngân hàng partner"],
    verified: true,
    badges: ["business-verified", "google-trusted", "kyc"],
    primaryPhotoBg: "linear-gradient(135deg, #1e5a8a 0%, #2a7fb8 60%, #f0e8d8 100%)",
  },
  {
    id: "huongviet-hk",
    name: "Hương Việt F&B · Chi nhánh Hoàn Kiếm",
    brand: "huongviet",
    type: "Nhà hàng ẩm thực Việt",
    address: "28 Hàng Bè, Q. Hoàn Kiếm, Hà Nội",
    coords: "21.0341, 105.8532",
    phone: "+84 24 3926 1824",
    email: "hoankiem@huongviet.vn",
    website: "huongviet.vn/hoankiem",
    hours: {
      mon: "10:00 – 22:00",
      tue: "10:00 – 22:00",
      wed: "10:00 – 22:00",
      thu: "10:00 – 22:00",
      fri: "10:00 – 22:00",
      sat: "10:00 – 22:30",
      sun: "10:00 – 22:00",
    },
    openNow: true,
    rating: 4.7,
    reviewCount: 824,
    photos: 120,
    agents: 12,
    yearsAtLocation: 8,
    categories: ["Nhà hàng ẩm thực Việt", "Phở gia truyền", "Tiệc F&B"],
    attributes: ["Có máy lạnh", "Wifi miễn phí", "Thanh toán ví điện tử", "Chỗ đỗ xe máy"],
    services: ["Đặt bàn trước", "Giao hàng tận nơi", "Tiệc gia đình"],
    verified: true,
    badges: ["business-verified", "michelin-bib", "kyc"],
    primaryPhotoBg: "linear-gradient(135deg, #b8451e 0%, #d96a3f 60%, #f59e0b 100%)",
  },
  {
    id: "baoan-q3",
    name: "Bảo An Group · Văn phòng giao dịch Quận 3",
    brand: "baoan",
    type: "Văn phòng bảo hiểm",
    address: "84 Cao Thắng, Quận 3, TP.HCM",
    coords: "10.7745, 106.6821",
    phone: "+84 28 3930 2480",
    email: "q3@baoan.vn",
    website: "baoan.vn/q3",
    hours: {
      mon: "08:00 – 17:30",
      tue: "08:00 – 17:30",
      wed: "08:00 – 17:30",
      thu: "08:00 – 17:30",
      fri: "08:00 – 17:30",
      sat: "08:00 – 12:00",
      sun: "Đóng cửa",
    },
    openNow: true,
    rating: 4.6,
    reviewCount: 312,
    photos: 45,
    agents: 32,
    yearsAtLocation: 5,
    categories: ["Đại lý bảo hiểm", "Tư vấn tài chính", "Bồi thường bảo hiểm"],
    attributes: ["Sảnh tiếp khách lớn", "Phòng họp riêng", "Nước uống miễn phí"],
    services: ["Tư vấn gói BH", "Tiếp nhận bồi thường", "Khám sức khỏe đối tác"],
    verified: true,
    badges: ["business-verified", "kyc"],
    primaryPhotoBg: "linear-gradient(135deg, #0a6c4a 0%, #14a072 60%, #a7f3d0 100%)",
  },
  {
    id: "anphu-q1",
    name: "An Phú Capital · Trụ sở chính Quận 1",
    brand: "anphu",
    type: "Văn phòng quản lý quỹ",
    address: "Tầng 24, Lim Tower, 9-11 Tôn Đức Thắng, Q.1, TP.HCM",
    coords: "10.7789, 106.7056",
    phone: "+84 28 3824 9900",
    email: "info@anphucapital.vn",
    website: "anphucapital.vn",
    hours: {
      mon: "08:30 – 17:30",
      tue: "08:30 – 17:30",
      wed: "08:30 – 17:30",
      thu: "08:30 – 17:30",
      fri: "08:30 – 17:30",
      sat: "Đóng cửa",
      sun: "Đóng cửa",
    },
    openNow: true,
    rating: 4.9,
    reviewCount: 184,
    photos: 32,
    agents: 24,
    yearsAtLocation: 7,
    categories: ["Quản lý quỹ đầu tư", "Tư vấn tài chính", "Quản lý gia sản"],
    attributes: ["View sông Sài Gòn", "Bảo mật cao", "Đỗ xe ô tô"],
    services: ["Mở tài khoản quỹ", "Tư vấn danh mục đầu tư", "Private banking"],
    verified: true,
    badges: ["business-verified", "google-trusted", "kyc"],
    primaryPhotoBg: "linear-gradient(135deg, #1E40AF 0%, #3B82F6 60%, #EFF6FF 100%)",
  }
];

export const REVIEWS: Review[] = [
  { id: "r1", agentId: "minhanh", author: "Trần Văn Khải", authorAvatar: "VK", rating: 5, date: "12/05/2026", verified: true, content: "Mua căn hộ Vinhomes Central Park qua chị Minh Anh. Tư vấn rất tâm lý, không ép cọc, hỗ trợ pháp lý kỹ.", helpful: 24 },
  { id: "r2", agentId: "minhanh", author: "Nguyễn Thị Lan", authorAvatar: "NL", rating: 5, date: "08/05/2026", verified: true, content: "Tìm nhà cho thuê khu Thảo Điền, chị Minh Anh đưa đi xem 6 căn trong 2 ngày, rất chuyên nghiệp.", helpful: 18 },
];

export const PRODUCTS: Product[] = [
  { id: "p1", agentId: "minhanh", brand: "nhatot", name: "Căn hộ Vinhomes Golden River 2PN", price: "₫7.8 tỷ", priceNum: 7800, type: "Bán", area: "78m²", location: "Quận 1", status: "Còn hàng" },
  { id: "p2", agentId: "minhanh", brand: "nhatot", name: "Penthouse Empire City", price: "₫32 tỷ", priceNum: 32000, type: "Bán", area: "220m²", location: "Thủ Đức", status: "Còn hàng" },
];

export const CATEGORIES: Category[] = [
  { id: "bds", label: "Bất động sản", count: 1840 },
  { id: "baohiem", label: "Bảo hiểm", count: 96 },
  { id: "fnb", label: "F&B", count: 240 },
  { id: "taichinh", label: "Tài chính", count: 84 },
  { id: "education", label: "Giáo dục", count: 142 },
  { id: "beauty", label: "Làm đẹp & Spa", count: 386 },
];

export const CITIES = ["Tất cả", "TP. Hồ Chí Minh", "Hà Nội", "Đà Nẵng", "Hải Phòng", "Cần Thơ"];

export function fmtRating(n: number) { return n.toFixed(1); }
export function fmtNum(n: number) {
  if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 0 : 1) + "K";
  return String(n);
}

// ────────────────────────────────────────────────────────────
// Extra Data (PRODUCTS_EXT, ORDERS, CONTACTS)
// ────────────────────────────────────────────────────────────

export type ProductExt = {
  id: string;
  name: string;
  brand: string | null;
  agentId: string | null;
  locationId: string | null;
  category: string;
  price: string;
  priceNum: number;
  type: string;
  area: string;
  location: string;
  status: string;
  views: number;
  leads: number;
};

export const PRODUCTS_EXT: ProductExt[] = [
  { id: "p101", name: "Căn hộ Vinhomes Golden River 2PN", brand: "nhatot", agentId: "minhanh", locationId: "nhatot-q1", category: "BĐS", price: "₫7.8 tỷ", priceNum: 7800, type: "Bán", area: "78m²", location: "Quận 1", status: "Hot", views: 4820, leads: 84 },
  { id: "p102", name: "Penthouse Empire City 4PN view sông", brand: "nhatot", agentId: "minhanh", locationId: "nhatot-q1", category: "BĐS", price: "₫32 tỷ", priceNum: 32000, type: "Bán", area: "220m²", location: "Thủ Đức", status: "Mới", views: 2140, leads: 28 },
  { id: "p103", name: "Cho thuê Thảo Điền 3PN nội thất cao cấp", brand: "nhatot", agentId: "minhanh", locationId: "nhatot-q1", category: "BĐS", price: "₫48tr/tháng", priceNum: 48, type: "Cho thuê", area: "120m²", location: "Thủ Đức", status: "Còn hàng", views: 1820, leads: 42 },
  { id: "p104", name: "Nhà phố Phú Mỹ Hưng chính chủ", brand: "nhatot", agentId: "kimoanh", locationId: "nhatot-q1", category: "BĐS", price: "₫14.5 tỷ", priceNum: 14500, type: "Bán", area: "85m²", location: "Q.7", status: "Còn hàng", views: 1240, leads: 18 },
  { id: "p105", name: "Bảo An Sống Khỏe — Gói cao cấp 30 năm", brand: "baoan", agentId: "hoanglong", locationId: "baoan-cg", category: "Bảo hiểm", price: "₫32tr/năm", priceNum: 32, type: "Bảo hiểm nhân thọ", area: "—", location: "Toàn quốc", status: "Bestseller", views: 8420, leads: 312 },
  { id: "p106", name: "Bảo An Hưu Trí Vàng", brand: "baoan", agentId: "hoanglong", locationId: "baoan-cg", category: "Bảo hiểm", price: "₫18tr/năm", priceNum: 18, type: "Hưu trí", area: "—", location: "Toàn quốc", status: "Mới", views: 2420, leads: 84 },
  { id: "p107", name: "Bảo An Sức Khỏe Gia Đình 4 người", brand: "baoan", agentId: "hoanglong", locationId: "baoan-cg", category: "Bảo hiểm", price: "₫24tr/năm", priceNum: 24, type: "Sức khỏe", area: "—", location: "Toàn quốc", status: "Còn hàng", views: 4120, leads: 196 },
  { id: "p108", name: "Phở bò đặc biệt — bàn 4 người", brand: "huongviet", agentId: "quangminh", locationId: "huongviet-hk", category: "F&B", price: "₫480k", priceNum: 0.48, type: "Combo nhà hàng", area: "—", location: "Hà Nội", status: "Còn hàng", views: 1820, leads: 240 },
  { id: "p109", name: "Tiệc cưới Hương Việt — gói 10 bàn", brand: "huongviet", agentId: "quangminh", locationId: "huongviet-hk", category: "F&B", price: "₫48tr", priceNum: 48, type: "Tiệc B2C", area: "—", location: "Hà Nội", status: "Booking", views: 820, leads: 62 },
  { id: "p110", name: "Catering doanh nghiệp 50 suất", brand: "huongviet", agentId: "quangminh", locationId: "huongviet-hk", category: "F&B", price: "₫12tr", priceNum: 12, type: "B2B", area: "—", location: "Hà Nội", status: "Còn hàng", views: 1240, leads: 84 },
  { id: "p111", name: "Quỹ Mở An Phú Tăng Trưởng", brand: "anphu", agentId: "vanduc", locationId: null, category: "Tài chính", price: "Từ ₫10tr", priceNum: 10, type: "Quỹ mở", area: "—", location: "Toàn quốc", status: "Còn hàng", views: 3240, leads: 124 },
  { id: "p112", name: "Hoạch định hưu trí cá nhân", brand: "anphu", agentId: "vanduc", locationId: null, category: "Tài chính", price: "₫18tr", priceNum: 18, type: "Tư vấn", area: "—", location: "Đà Nẵng", status: "Hot", views: 1240, leads: 48 },
  { id: "p113", name: "Nhà phố Bình Thạnh chính chủ", brand: null, agentId: "minhanh", locationId: null, category: "BĐS", price: "₫9.8 tỷ", priceNum: 9800, type: "Bán", area: "62m²", location: "Bình Thạnh", status: "Mới", views: 1840, leads: 24 },
  { id: "p114", name: "Brand campaign — F&B độc lập", brand: null, agentId: "thuha", locationId: null, category: "Dịch vụ", price: "₫48tr", priceNum: 48, type: "Marketing", area: "—", location: "TP.HCM", status: "Còn hàng", views: 620, leads: 12 },
];

export type Order = {
  id: string;
  date: string;
  time: string;
  customer: string;
  customerPhone: string;
  product: string;
  productId: string;
  agentId: string;
  locationId: string | null;
  brand: string | null;
  amount: string;
  amountNum: number;
  status: string;
  channel: string;
  paymentMethod: string;
};

export const ORDERS: Order[] = [
  { id: "ORD-2026-04812", date: "14/05/2026", time: "16:42", customer: "Trần Văn Khải", customerPhone: "090*** 4128", product: "Căn hộ Vinhomes Golden River 2PN", productId: "p101", agentId: "minhanh", locationId: "nhatot-q1", brand: "nhatot", amount: "₫7,800,000,000", amountNum: 7800000000, status: "completed", channel: "Direct call", paymentMethod: "Chuyển khoản · VCB" },
  { id: "ORD-2026-04811", date: "14/05/2026", time: "11:18", customer: "Nguyễn Thị Lan", customerPhone: "098*** 2840", product: "Cho thuê Thảo Điền 3PN", productId: "p103", agentId: "minhanh", locationId: "nhatot-q1", brand: "nhatot", amount: "₫48,000,000", amountNum: 48000000, status: "pending", channel: "Thodia inbox", paymentMethod: "Đang chờ cọc" },
  { id: "ORD-2026-04810", date: "13/05/2026", time: "09:24", customer: "Bùi Hoàng Phúc", customerPhone: "094*** 0712", product: "Penthouse Empire City 4PN", productId: "p102", agentId: "minhanh", locationId: "nhatot-q1", brand: "nhatot", amount: "₫32,000,000,000", amountNum: 32000000000, status: "negotiating", channel: "Walk-in", paymentMethod: "Chưa" },
];

export type Contact = {
  id: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  source: string;
  agentId: string | null;
  productId: string | null;
  brand: string | null;
  message: string;
  status: string;
  priority: string;
};

export const CONTACTS: Contact[] = [
  { id: "LEAD-12480", time: "14:22 hôm nay", name: "Đỗ Trung Hiếu", phone: "0938 *** 412", email: "hieudt@gmail.com", source: "Profile agent · Nguyễn Minh Anh", agentId: "minhanh", productId: "p101", brand: "nhatot", message: "Em đang quan tâm căn 2PN Vinhomes Golden River. Có thể hẹn xem nhà cuối tuần này không ạ?", status: "new", priority: "high" },
  { id: "LEAD-12479", time: "13:48 hôm nay", name: "Nguyễn Hồng Vân", phone: "0908 *** 2240", email: "vannh.real@yahoo.com", source: "Location · Nhà Tốt Q.1", agentId: null, productId: null, brand: "nhatot", message: "Tôi muốn được tư vấn đầu tư căn hộ cho thuê dưới 5 tỷ. Khu vực ưu tiên Quận 2, Q.4. Vui lòng gọi lại sau 18h.", status: "new", priority: "medium" },
];

export const ORDER_STATUS: Record<string, { label: string; fg: string; bg: string }> = {
  completed: { label: "Hoàn thành", fg: "#15803D", bg: "#F0FDF4" },
  pending: { label: "Chờ xử lý", fg: "#D97706", bg: "#FEF3C7" },
  negotiating: { label: "Đang đàm phán", fg: "#1E40AF", bg: "#EFF6FF" },
  cancelled: { label: "Đã hủy", fg: "#9F1239", bg: "#FEF2F2" },
};

export const LEAD_STATUS: Record<string, { label: string; fg: string; bg: string }> = {
  new: { label: "Mới", fg: "#1E40AF", bg: "#EFF6FF" },
  "in-progress": { label: "Đang xử lý", fg: "#D97706", bg: "#FEF3C7" },
  responded: { label: "Đã phản hồi", fg: "#5B21B6", bg: "#F5F3FF" },
  won: { label: "Chốt đơn", fg: "#15803D", bg: "#F0FDF4" },
};


export const WORKSPACES = [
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

export const AGENT_PROFILES = [
  { id: "ap-1", userId: "u-quan", workspaceId: "ws-nhatot", agentId: "minhanh", role: "Chuyên viên BĐS · Căn hộ", isPrimary: true },
  { id: "ap-2", userId: "u-quan", workspaceId: "ws-nhatot", agentId: "minhanh-rent", role: "Chuyên viên BĐS · Cho thuê thương mại", isPrimary: false, customLabel: "Mảng cho thuê B2B" },
  { id: "ap-3", userId: "u-quan", workspaceId: "ws-baoan", agentId: "minhanh-bh", role: "Tư vấn bảo hiểm liên kết", isPrimary: true, customLabel: "Cross-sell BH cho khách BĐS" },
];

export const PLATFORM_BRANDS: Record<string, any> = {
  vinhomes: {
    id: "vinhomes",
    name: "Vinhomes",
    type: "Chủ đầu tư",
    ownership: "platform",
    color: "#2563EB",
    logo: "VH",
  },
};

export const PROJECTS = [
  {
    id: "vh-grand-park",
    brandId: "vinhomes",
    name: "Vinhomes Grand Park",
    type: "Khu đô thị",
    cityArea: "TP. Thủ Đức, HCM",
    address: "Nguyễn Xiển, P. Long Thạnh Mỹ",
    coords: "10.8415, 106.8407",
    developer: "Vingroup",
    status: "Đang mở bán",
    progress: 75,
    cover: "linear-gradient(135deg, #1e3a8a, #3b82f6)",
    photos: 42,
    verified: true,
    rating: 4.6,
    reviews: 1284,
    landArea: "271 ha",
    totalUnits: 44000,
    soldUnits: 31500,
    handoverFrom: "2020",
    handoverTo: "2027",
    priceRange: { min: 2500, max: 18000 },
    productTypes: ["The Rainbow", "The Origami", "The Beverly", "Glory Heights"],
    amenities: ["Vincom Mega Mall", "Bệnh viện Vinmec", "Trường Vinschool", "Công viên 36ha", "Bến du thuyền", "Tháp văn phòng", "Sân tập golf", "Biển nhân tạo"],
    agents: 3450,
    keyMerchants: ["nhatot", "khaihuy", "saigonreal"],
  }
];

export const SHARED_ORDER_PERSPECTIVES: Record<string, any> = {
  "ORD-2026-04812": {
    agentView: {
      highlight: "HOA HỒNG NHẬN",
      value: "₫78M",
      subValue: "1.0% / giá HĐ ₫7.8B",
      nextAction: "Cần follow khách ký HĐMB trong 30 ngày."
    },
    merchantView: {
      highlight: "DOANH THU ĐƠN",
      value: "₫7.8B",
      subValue: "Hoa hồng môi giới: ₫78M (1.0%)",
      nextAction: "Đã xuất phiếu thu cọc 5%. Chờ kế toán clear VAT."
    }
  }
};

export type BlogPost = {
  id: string;
  owner: "platform" | "merchant" | "agent";
  ownerId: string;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  authorAvatar: string;
  publishedAt: string;
  readTime: number;
  views: number;
  cover: string;
  featured?: boolean;
  tags: string[];
};

export type BlogCategory = {
  id: string;
  label: string;
  count: number;
};

export const BLOG_POSTS: BlogPost[] = [
  { id: "b1", owner: "platform", ownerId: "thodia", category: "Tin thị trường", title: "Thị trường BĐS Q.1 TP.HCM tháng 5/2026: Giá cho thuê tăng 8% so với quý trước", excerpt: "Phân tích từ dữ liệu Thodia: nguồn cung căn hộ cao cấp khu vực trung tâm vẫn khan hiếm trong khi nhu cầu thuê từ expat tăng mạnh sau Q1.", author: "Thodia Research", authorAvatar: "TR", publishedAt: "14/05/2026", readTime: 6, views: 8420, cover: "linear-gradient(135deg, #1E40AF, #1c2c5b)", featured: true, tags: ["BĐS", "Cho thuê", "TP.HCM"] },
  { id: "b2", owner: "platform", ownerId: "thodia", category: "Tutorial", title: "Cách viết tiểu sử agent thu hút khách hàng trong 5 phút", excerpt: "Tổng hợp 12 ví dụ bio chuyên nghiệp từ top 1% agent trên Thodia. Cấu trúc 3 phần: chuyên môn · cách làm việc · cam kết.", author: "Thodia Editorial", authorAvatar: "TE", publishedAt: "12/05/2026", readTime: 4, views: 4820, cover: "linear-gradient(135deg, #15803D, #5B21B6)", tags: ["Agent", "Tips"] },
  { id: "b3", owner: "platform", ownerId: "thodia", category: "Pháp luật", title: "Quy định mới về môi giới BĐS 2026: Những điểm doanh nghiệp cần biết", excerpt: "Tổng hợp các thay đổi của Luật Kinh doanh BĐS sửa đổi 2024 — hiệu lực từ 01/01/2026. Tập trung vào nghĩa vụ kê khai và phí môi giới.", author: "Luật sư Trần Đông", authorAvatar: "LS", publishedAt: "08/05/2026", readTime: 12, views: 12480, cover: "linear-gradient(135deg, #5B21B6, #9F1239)", tags: ["Pháp luật", "BĐS"] },
  { id: "b4", owner: "merchant", ownerId: "huongviet", category: "Ẩm thực", title: "Câu chuyện bát phở 28 Hàng Bè: 8 năm gìn giữ vị phở Hà Nội cổ", excerpt: "Từ một quán nhỏ năm 2018 đến chuỗi 24 chi nhánh trên toàn quốc, hương vị truyền thống vẫn là kim chỉ nam của Hương Việt.", author: "Hương Việt F&B", authorAvatar: "HV", publishedAt: "10/05/2026", readTime: 5, views: 6240, cover: "linear-gradient(135deg, #b8451e, #d97706)", tags: ["F&B", "Hương Việt"] },
  { id: "b5", owner: "merchant", ownerId: "nhatot", category: "Hướng dẫn mua nhà", title: "Pháp lý căn hộ Vinhomes: Checklist 12 điểm trước khi đặt cọc", excerpt: "Đội ngũ pháp chế Nhà Tốt chia sẻ checklist đầy đủ để khách hàng tự verify hồ sơ pháp lý của một căn hộ Vinhomes trước khi xuống tiền.", author: "Nhà Tốt Legal Team", authorAvatar: "NT", publishedAt: "06/05/2026", readTime: 8, views: 18420, cover: "linear-gradient(135deg, #1e5a8a, #2a7fb8)", featured: true, tags: ["BĐS", "Pháp lý"] },
  { id: "b6", owner: "agent", ownerId: "minhanh", category: "Kinh nghiệm cá nhân", title: "5 sai lầm tôi thường thấy ở khách mua căn hộ lần đầu", excerpt: "Sau 8 năm bán hàng và 342 giao dịch thành công, đây là những bài học tôi muốn chia sẻ với khách hàng để tránh bị mất tiền oan.", author: "Nguyễn Minh Anh", authorAvatar: "MA", publishedAt: "11/05/2026", readTime: 7, views: 3240, cover: "linear-gradient(135deg, #1e5a8a, #5B21B6)", tags: ["BĐS", "Tips", "First-buyer"] },
  { id: "b7", owner: "agent", ownerId: "vanduc", category: "Đầu tư cá nhân", title: "Tại sao tôi khuyên khách hàng Miền Trung nên có ít nhất 30% danh mục là quỹ trái phiếu", excerpt: "Phân tích từ 9 năm tư vấn tài chính cá nhân tại Đà Nẵng — Quảng Nam.", author: "Lê Văn Đức", authorAvatar: "VD", publishedAt: "09/05/2026", readTime: 6, views: 1840, cover: "linear-gradient(135deg, #3a2e6c, #5B21B6)", tags: ["Tài chính", "Đầu tư"] },
];

export const BLOG_CATEGORIES: BlogCategory[] = [
  { id: "market", label: "Tin thị trường", count: 124 },
  { id: "tutorial", label: "Tutorial · Tips", count: 84 },
  { id: "legal", label: "Pháp luật", count: 48 },
  { id: "food", label: "Ẩm thực", count: 92 },
  { id: "buy-guide", label: "Hướng dẫn mua", count: 62 },
  { id: "experience", label: "Kinh nghiệm cá nhân", count: 218 },
  { id: "investment", label: "Đầu tư", count: 142 },
];

export type InsurancePlan = {
  id: string;
  brand: string;
  category: string;
  name: string;
  monthlyPrice: number;
  coverage: number;
  term: string;
  features: {
    health: boolean;
    accident: boolean;
    critical: boolean;
    hospital: number;
    deathBenefit: number;
    savings: boolean;
    [key: string]: boolean | number;
  };
  popular?: boolean;
};

export type MenuItem = {
  id: string;
  locationId: string;
  category: string;
  name: string;
  price: number;
  popular?: boolean;
  image: string;
};

export const INSURANCE_PLANS: InsurancePlan[] = [
  { id: "ip-1", brand: "baoan", category: "Bảo hiểm nhân thọ", name: "Bảo An Sống Khỏe — Cơ bản", monthlyPrice: 1.2, coverage: 500, term: "10 năm", features: { health: true, accident: true, critical: false, hospital: 800, deathBenefit: 500, savings: false } },
  { id: "ip-2", brand: "baoan", category: "Bảo hiểm nhân thọ", name: "Bảo An Sống Khỏe — Tiêu chuẩn", monthlyPrice: 2.4, coverage: 1200, term: "20 năm", features: { health: true, accident: true, critical: true, hospital: 1500, deathBenefit: 1200, savings: false }, popular: true },
  { id: "ip-3", brand: "baoan", category: "Bảo hiểm nhân thọ", name: "Bảo An Sống Khỏe — Cao cấp", monthlyPrice: 4.8, coverage: 3000, term: "30 năm", features: { health: true, accident: true, critical: true, hospital: 3000, deathBenefit: 3000, savings: true } },
  { id: "ip-4", brand: "baoan", category: "Hưu trí", name: "Bảo An Hưu Trí Vàng", monthlyPrice: 1.8, coverage: 0, term: "Đến 60 tuổi", features: { health: false, accident: true, critical: false, hospital: 0, deathBenefit: 0, savings: true } },
];

export const MENU_ITEMS: MenuItem[] = [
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
