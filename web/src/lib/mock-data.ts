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
  mindacademy: {
    id: "mindacademy",
    name: "Mind Academy",
    tagline: "Học viện Đào tạo Kỹ năng & Lập trình",
    industry: "Giáo dục",
    color: "#ca8a04",
    verified: true,
    founded: 2018,
    agents: 48,
    locations: 5,
    products: 15,
    rating: 4.6,
    reviews: 720,
    cover: "linear-gradient(135deg, #ca8a04 0%, #eab308 100%)",
  },
  lasante: {
    id: "lasante",
    name: "La Santé Spa & Clinic",
    tagline: "Liệu trình chăm sóc da chuẩn y khoa",
    industry: "Làm đẹp & Spa",
    color: "#db2777",
    verified: true,
    founded: 2015,
    agents: 84,
    locations: 6,
    products: 22,
    rating: 4.8,
    reviews: 1840,
    cover: "linear-gradient(135deg, #db2777 0%, #f472b6 100%)",
  },
  fastauto: {
    id: "fastauto",
    name: "FastAuto Việt Nam",
    tagline: "Mua bán ô tô & xe máy uy tín",
    industry: "Xe cộ",
    color: "#991b1b",
    verified: true,
    founded: 2017,
    agents: 85,
    locations: 12,
    products: 450,
    rating: 4.7,
    reviews: 2980,
    cover: "linear-gradient(135deg, #991b1b 0%, #dc2626 100%)",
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
  {
    id: "ngocmai",
    name: "Phan Ngọc Mai",
    title: "Chuyên viên tư vấn Spa & Clinic",
    brand: "lasante",
    location: "TP. Hồ Chí Minh · Quận 3",
    locationsCount: 2,
    avatar: "NM",
    avatarColor: "#db2777",
    rating: 4.6,
    reviewCount: 82,
    yearsExp: 4,
    sales: "482 khách hàng",
    salesYTD: "₫1.2 tỷ doanh số",
    responseTime: "~ 15 phút",
    responseRate: 95,
    languages: ["Tiếng Việt"],
    specialty: ["Điều trị mụn", "Chăm sóc da chuyên sâu", "Anti-aging"],
    certs: ["Chứng chỉ hành nghề Thẩm mỹ y khoa (2020)", "Laser Skin Treatment Certificate"],
    badges: ["kyc", "verified"],
    followers: 4200,
    posts: 48,
    verified: true,
    tagline: "Lấy lại sự tự tin cho làn da của bạn.",
    bio: "Hơn 4 năm làm việc tại La Santé Spa, chuyên môn về tư vấn phác đồ điều trị da liễu thẩm mỹ.",
    products: 8,
  },
  {
    id: "hoangnam",
    name: "Vũ Hoàng Nam",
    title: "Giảng viên Lập trình Senior",
    brand: "mindacademy",
    location: "Hà Nội · Cầu Giấy",
    locationsCount: 1,
    avatar: "HN",
    avatarColor: "#ca8a04",
    rating: 4.7,
    reviewCount: 110,
    yearsExp: 7,
    sales: "320 học viên",
    salesYTD: "12 khóa học hoàn tất",
    responseTime: "~ 30 phút",
    responseRate: 92,
    languages: ["Tiếng Việt", "English"],
    specialty: ["Lập trình React/Next.js", "Cấu trúc dữ liệu", "Full-stack Web"],
    certs: ["Google Certified Educator (2021)", "Professional Scrum Master I"],
    badges: ["kyc", "license"],
    followers: 6240,
    posts: 120,
    verified: true,
    tagline: "Biến code thành giải pháp thực tế.",
    bio: "Cựu kỹ sư phần mềm tại FPT Software, 3 năm giảng dạy tại Mind Academy.",
    products: 5,
  },
  {
    id: "myduyen",
    name: "Nguyễn Mỹ Duyên",
    title: "Chuyên viên môi giới BĐS Miền Trung",
    brand: "nhatot",
    location: "Đà Nẵng · Ngũ Hành Sơn",
    locationsCount: 2,
    avatar: "MD",
    avatarColor: "#1e5a8a",
    rating: 4.8,
    reviewCount: 145,
    yearsExp: 6,
    sales: "112 giao dịch",
    salesYTD: "₫24 tỷ doanh số",
    responseTime: "~ 10 phút",
    responseRate: 97,
    languages: ["Tiếng Việt", "English"],
    specialty: ["BĐS Nghỉ dưỡng", "Đất nền dự án", "Căn hộ condotel"],
    certs: ["Chứng chỉ Môi giới BĐS (2019)", "Đại lý BĐS Xuất sắc Đà Nẵng 2023"],
    badges: ["kyc", "license", "topagent2024"],
    followers: 5120,
    posts: 78,
    verified: true,
    tagline: "Đầu tư thông minh, sinh lời bền vững tại Đà Nẵng.",
    bio: "Chuyên phân khúc đất nền và biệt thự nghỉ dưỡng ven biển Đà Nẵng - Hội An.",
    products: 15,
  },
  {
    id: "quanghuy",
    name: "Phạm Quang Huy",
    title: "Chuyên viên hoạch định Bảo hiểm",
    brand: "baoan",
    location: "TP. Hồ Chí Minh · Quận 10",
    locationsCount: 1,
    avatar: "QH",
    avatarColor: "#0a6c4a",
    rating: 4.5,
    reviewCount: 95,
    yearsExp: 5,
    sales: "284 hợp đồng",
    salesYTD: "₫5.4 tỷ doanh số",
    responseTime: "~ 14 phút",
    responseRate: 96,
    languages: ["Tiếng Việt"],
    specialty: ["Bảo hiểm sức khỏe", "Bảo hiểm liên kết đơn vị", "An sinh giáo dục"],
    certs: ["Chứng chỉ Đại lý Bảo hiểm - Bộ Tài chính", "Bảo hiểm hưu trí nâng cao"],
    badges: ["kyc", "license"],
    followers: 1840,
    posts: 34,
    verified: true,
    tagline: "Chuẩn bị tương lai vững chắc cho con yêu.",
    bio: "Chuyên viên tư vấn tận tâm tại văn phòng Quận 10 Bảo An Group.",
    products: 6,
  },
  {
    id: "linhdan",
    name: "Trần Linh Đan",
    title: "Chuyên viên quản lý danh mục Đầu tư",
    brand: "anphu",
    location: "Hà Nội · Hoàn Kiếm",
    locationsCount: 1,
    avatar: "LD",
    avatarColor: "#3a2e6c",
    rating: 4.9,
    reviewCount: 210,
    yearsExp: 8,
    sales: "₫480 tỷ AUM",
    salesYTD: "142 khách hàng VIP",
    responseTime: "~ 5 phút",
    responseRate: 100,
    languages: ["Tiếng Việt", "English"],
    specialty: ["Quỹ cổ phiếu", "Ủy thác đầu tư", "Trái phiếu doanh nghiệp"],
    certs: ["CFA Charterholder (2022)", "Chứng chỉ Hành nghề Quản lý Quỹ - UBCKNN"],
    badges: ["kyc", "license", "mdrt"],
    followers: 9480,
    posts: 156,
    verified: true,
    tagline: "Gia tăng tài sản bền vững cho doanh nghiệp và gia đình.",
    bio: "Đại diện An Phú Capital chi nhánh Hà Nội. Nguyên Trưởng nhóm phân tích chứng khoán SSI.",
    products: 8,
  },
  {
    id: "khanhvy",
    name: "Lê Khánh Vy",
    title: "Quản lý chuỗi ẩm thực",
    brand: "huongviet",
    location: "TP. Hồ Chí Minh · Quận 1",
    locationsCount: 3,
    avatar: "KV",
    avatarColor: "#b8451e",
    rating: 4.7,
    reviewCount: 134,
    yearsExp: 6,
    sales: "120 sự kiện",
    salesYTD: "48 tiệc catering lớn",
    responseTime: "~ 20 phút",
    responseRate: 93,
    languages: ["Tiếng Việt", "English"],
    specialty: ["Catering tiệc cưới", "Sự kiện doanh nghiệp", "Menu thiết kế"],
    certs: ["Hospitality Management - Vatel (2018)", "HACCP Food Safety Certificate"],
    badges: ["kyc", "verified"],
    followers: 7800,
    posts: 84,
    verified: true,
    tagline: "Trải nghiệm ẩm thực Việt cao cấp trong mỗi sự kiện.",
    bio: "Quản lý vận hành & tiệc ngoài của Hương Việt F&B tại khu vực phía Nam.",
    products: 10,
  },
  {
    id: "quocanh",
    name: "Trần Quốc Anh",
    title: "Chuyên viên tư vấn ô tô",
    brand: "fastauto",
    location: "TP. Hồ Chí Minh · Quận 7",
    locationsCount: 1,
    avatar: "QA",
    avatarColor: "#991b1b",
    rating: 4.8,
    reviewCount: 142,
    yearsExp: 6,
    sales: "120+ xe đã bán",
    salesYTD: "₫42 tỷ doanh số 2025",
    responseTime: "~ 15 phút",
    responseRate: 98,
    languages: ["Tiếng Việt", "English"],
    specialty: ["Xe sang nhập khẩu", "Xe điện", "Định giá xe cũ"],
    certs: ["Chứng chỉ Định giá Xe cũ · Hiệp hội Ô tô VN", "Toyota Certified Advisor", "Chuyên viên Tài chính Ô tô"],
    badges: ["kyc", "license"],
    followers: 3820,
    posts: 84,
    verified: true,
    tagline: "Hỗ trợ khách hàng tìm chiếc xe ưng ý nhất với giá tốt nhất.",
    bio: "6 năm kinh nghiệm trong ngành ô tô, chuyên xe nhập khẩu và các dòng xe điện thông minh mới. Tư vấn nhiệt tình, hỗ trợ thủ tục trả góp 80% giá trị xe.",
    products: 8,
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
  },
  {
    id: "lasante-q3",
    name: "La Santé Spa · Chi nhánh Quận 3",
    brand: "lasante",
    type: "Thẩm mỹ viện & Spa y khoa",
    address: "182 Hai Bà Trưng, Phường 6, Quận 3, TP.HCM",
    coords: "10.7821, 106.6961",
    phone: "+84 28 3822 5599",
    email: "q3@lasante.vn",
    website: "lasante.vn",
    hours: {
      mon: "09:00 – 21:00",
      tue: "09:00 – 21:00",
      wed: "09:00 – 21:00",
      thu: "09:00 – 21:00",
      fri: "09:00 – 21:00",
      sat: "09:00 – 21:30",
      sun: "09:00 – 21:00",
    },
    openNow: true,
    rating: 4.8,
    reviewCount: 348,
    photos: 92,
    agents: 15,
    yearsAtLocation: 5,
    categories: ["Chăm sóc da mặt", "Trị liệu da liễu", "Massage thư giãn"],
    attributes: ["Có chỗ đỗ xe", "Wifi miễn phí", "Không gian sang trọng", "Nước uống thảo mộc"],
    services: ["Tư vấn soi da miễn phí", "Điều trị mụn/nám", "Liệu trình trẻ hóa"],
    verified: true,
    badges: ["business-verified", "kyc"],
    primaryPhotoBg: "linear-gradient(135deg, #db2777 0%, #f472b6 60%, #fdf2f8 100%)",
  },
  {
    id: "mind-cg",
    name: "Mind Academy · Cơ sở Cầu Giấy",
    brand: "mindacademy",
    type: "Trung tâm Đào tạo công nghệ",
    address: "26 Duy Tân, Dịch Vọng Hậu, Cầu Giấy, Hà Nội",
    coords: "21.0289, 105.7824",
    phone: "+84 24 3795 8899",
    email: "caugiay@mindacademy.edu.vn",
    website: "mindacademy.edu.vn",
    hours: {
      mon: "08:00 – 21:30",
      tue: "08:00 – 21:30",
      wed: "08:00 – 21:30",
      thu: "08:00 – 21:30",
      fri: "08:00 – 21:30",
      sat: "08:00 – 18:00",
      sun: "08:00 – 12:00",
    },
    openNow: true,
    rating: 4.6,
    reviewCount: 142,
    photos: 28,
    agents: 8,
    yearsAtLocation: 4,
    categories: ["Đào tạo Lập trình", "Dạy thiết kế UI/UX", "Tin học văn phòng"],
    attributes: ["Phòng máy thực hành", "Wifi tốc độ cao", "Thư viện mở"],
    services: ["Tư vấn lộ trình học", "Giới thiệu việc làm", "Học thử miễn phí"],
    verified: true,
    badges: ["business-verified", "kyc"],
    primaryPhotoBg: "linear-gradient(135deg, #ca8a04 0%, #eab308 60%, #fef9c3 100%)",
  },
  {
    id: "nhatot-dn",
    name: "Nhà Tốt Holdings · Chi nhánh Đà Nẵng",
    brand: "nhatot",
    type: "Văn phòng môi giới BĐS",
    address: "88 Võ Nguyên Giáp, Mỹ An, Ngũ Hành Sơn, Đà Nẵng",
    coords: "16.0524, 108.2458",
    phone: "+84 236 3848 1122",
    email: "danang@nhatot.vn",
    website: "nhatot.vn/danang",
    hours: {
      mon: "08:00 – 18:00",
      tue: "08:00 – 18:00",
      wed: "08:00 – 18:00",
      thu: "08:00 – 18:00",
      fri: "08:00 – 18:00",
      sat: "08:30 – 17:00",
      sun: "Đóng cửa",
    },
    openNow: true,
    rating: 4.7,
    reviewCount: 96,
    photos: 42,
    agents: 10,
    yearsAtLocation: 3,
    categories: ["Môi giới BĐS nghỉ dưỡng", "Ký gửi đất nền", "Cho thuê villa"],
    attributes: ["Gần biển", "Có chỗ đậu ô tô", "Tiếp khách nước ngoài"],
    services: ["Tư vấn đầu tư BĐS biển", "Làm thủ tục sang tên", "Định giá đất nền"],
    verified: true,
    badges: ["business-verified", "kyc"],
    primaryPhotoBg: "linear-gradient(135deg, #1e5a8a 0%, #2a7fb8 60%, #e0f2fe 100%)",
  },
  {
    id: "fastauto-q7",
    name: "FastAuto · Chi nhánh Quận 7",
    brand: "fastauto",
    type: "Showroom ô tô",
    address: "1024 Nguyễn Văn Linh, Tân Phong, Q.7, TP.HCM",
    coords: "10.7289, 106.7024",
    phone: "+84 28 5410 8822",
    email: "q7@fastauto.vn",
    website: "fastauto.vn",
    hours: {
      mon: "08:00 – 19:00",
      tue: "08:00 – 19:00",
      wed: "08:00 – 19:00",
      thu: "08:00 – 19:00",
      fri: "08:00 – 19:00",
      sat: "08:00 – 18:00",
      sun: "09:00 – 17:00",
    },
    openNow: true,
    rating: 4.7,
    reviewCount: 180,
    photos: 35,
    agents: 12,
    yearsAtLocation: 4,
    categories: ["Showroom ô tô", "Ký gửi xe cũ", "Bảo dưỡng ô tô"],
    attributes: ["Có chỗ đậu xe", "Phòng chờ VIP", "Lái thử xe"],
    services: ["Thu mua xe cũ", "Tư vấn trả góp", "Làm thủ tục đăng ký"],
    verified: true,
    badges: ["business-verified", "kyc"],
    primaryPhotoBg: "linear-gradient(135deg, #991b1b 0%, #dc2626 60%, #fee2e2 100%)",
  }
];

export const REVIEWS: Review[] = [
  { id: "r1", agentId: "minhanh", author: "Trần Văn Khải", authorAvatar: "VK", rating: 5, date: "12/05/2026", verified: true, content: "Mua căn hộ Vinhomes Central Park qua chị Minh Anh. Tư vấn rất tâm lý, không ép cọc, hỗ trợ pháp lý kỹ.", helpful: 24 },
  { id: "r2", agentId: "minhanh", author: "Nguyễn Thị Lan", authorAvatar: "NL", rating: 5, date: "08/05/2026", verified: true, content: "Tìm nhà cho thuê khu Thảo Điền, chị Minh Anh đưa đi xem 6 căn trong 2 ngày, rất chuyên nghiệp.", helpful: 18 },
];

export const PRODUCTS: Product[] = [
  { id: "p1", agentId: "minhanh", brand: "nhatot", name: "Căn hộ Vinhomes Golden River 2PN", price: "₫7.8 tỷ", priceNum: 7800, type: "Bán", area: "78m²", location: "Quận 1", status: "Còn hàng" },
  { id: "p2", agentId: "minhanh", brand: "nhatot", name: "Penthouse Empire City", price: "₫32 tỷ", priceNum: 32000, type: "Bán", area: "220m²", location: "Thủ Đức", status: "Còn hàng" },
  { id: "p121", agentId: "quocanh", brand: "fastauto", name: "VinFast VF9 Plus - 6 chỗ ngồi", price: "₫1.87 tỷ", priceNum: 1870, type: "Xe mới", area: "—", location: "Quận 7", status: "Còn hàng" },
  { id: "p122", agentId: "quocanh", brand: "fastauto", name: "Tesla Model Y Standard Range 2024", price: "₫2.1 tỷ", priceNum: 2100, type: "Nhập khẩu", area: "—", location: "Quận 7", status: "Bestseller" },
];

export const CATEGORIES: Category[] = [
  { id: "bds", label: "Bất động sản", count: 1840 },
  { id: "baohiem", label: "Bảo hiểm", count: 96 },
  { id: "fnb", label: "F&B", count: 240 },
  { id: "taichinh", label: "Tài chính", count: 84 },
  { id: "education", label: "Giáo dục", count: 142 },
  { id: "beauty", label: "Làm đẹp & Spa", count: 386 },
  { id: "xeco", label: "Xe cộ", count: 450 },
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
  { id: "p115", name: "Khóa học Full-stack Web Developer 6 tháng", brand: "mindacademy", agentId: "hoangnam", locationId: "mind-cg", category: "Giáo dục", price: "₫24tr/khóa", priceNum: 24, type: "Khóa học", area: "—", location: "Hà Nội", status: "Bestseller", views: 2840, leads: 96 },
  { id: "p116", name: "Khóa học React Native & Mobile App", brand: "mindacademy", agentId: "hoangnam", locationId: "mind-cg", category: "Giáo dục", price: "₫18tr/khóa", priceNum: 18, type: "Khóa học", area: "—", location: "Hà Nội", status: "Mới", views: 1240, leads: 38 },
  { id: "p117", name: "Liệu trình trị mụn chuyên sâu AcneCare 5 buổi", brand: "lasante", agentId: "ngocmai", locationId: "lasante-q3", category: "Làm đẹp & Spa", price: "₫4.5tr", priceNum: 4.5, type: "Liệu trình", area: "—", location: "TP.HCM", status: "Hot", views: 3120, leads: 140 },
  { id: "p118", name: "Liệu trình trẻ hóa da căng bóng SkinGlow", brand: "lasante", agentId: "ngocmai", locationId: "lasante-q3", category: "Làm đẹp & Spa", price: "₫8.2tr", priceNum: 8.2, type: "Liệu trình", area: "—", location: "TP.HCM", status: "Còn hàng", views: 1980, leads: 64 },
  { id: "p119", name: "Biệt thự nghỉ dưỡng ven biển Mỹ An Đà Nẵng", brand: "nhatot", agentId: "myduyen", locationId: "nhatot-dn", category: "BĐS", price: "₫42 tỷ", priceNum: 42000, type: "Bán", area: "350m²", location: "Đà Nẵng", status: "Hot", views: 1560, leads: 22 },
  { id: "p120", name: "Gói An Sinh Giáo Dục vững tương lai", brand: "baoan", agentId: "quanghuy", locationId: null, category: "Bảo hiểm", price: "₫15tr/năm", priceNum: 15, type: "An sinh", area: "—", location: "TP.HCM", status: "Còn hàng", views: 980, leads: 34 },
  { id: "p121", name: "VinFast VF9 Plus - 6 chỗ ngồi", brand: "fastauto", agentId: "quocanh", locationId: "fastauto-q7", category: "Xe cộ", price: "₫1.87 tỷ", priceNum: 1870, type: "Xe mới", area: "—", location: "Quận 7", status: "Còn hàng", views: 4120, leads: 92 },
  { id: "p122", name: "Tesla Model Y Standard Range 2024", brand: "fastauto", agentId: "quocanh", locationId: "fastauto-q7", category: "Xe cộ", price: "₫2.1 tỷ", priceNum: 2100, type: "Nhập khẩu", area: "—", location: "Quận 7", status: "Bestseller", views: 3240, leads: 64 },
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
