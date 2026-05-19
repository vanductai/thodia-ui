// Thodia data v4 — Vehicle category, Blog/News, Cart/Checkout, Cities.

// ─── Vehicle category with subcategories ──────────────────────────
const VEHICLE_SUBCATEGORIES = [
  { id: "car-new", label: "Ô tô mới", parent: "vehicle" },
  { id: "car-used", label: "Ô tô đã qua sử dụng", parent: "vehicle" },
  { id: "motorbike-new", label: "Xe máy mới", parent: "vehicle" },
  { id: "motorbike-used", label: "Xe máy cũ", parent: "vehicle" },
  { id: "vehicle-rent", label: "Cho thuê xe", parent: "vehicle" },
  { id: "vehicle-garage", label: "Garage · Bảo dưỡng", parent: "vehicle" },
  { id: "ev", label: "Xe điện · Hybrid", parent: "vehicle" },
];

const VEHICLE_PRODUCTS = [
  { id: "v1", brand: "toyota", name: "Toyota Camry 2.5Q 2026", price: "₫1.45 tỷ", priceNum: 1450, subcategory: "car-new", type: "Sedan · Mới", year: 2026, color: "Trắng ngọc trai", km: 0, stock: 8, image: "linear-gradient(135deg, #a82828, #d44848)", status: "Mới về" },
  { id: "v2", brand: "toyota", name: "Toyota Vios E CVT 2024 · 1 chủ", price: "₫495tr", priceNum: 495, subcategory: "car-used", type: "Sedan · Đã qua SD", year: 2024, km: 18000, color: "Bạc", image: "linear-gradient(135deg, #57534E, #a8a29e)", status: "Còn 1 xe", popular: true },
  { id: "v3", brand: null, name: "Honda Lead 125 ABS 2025", price: "₫43tr", priceNum: 43, subcategory: "motorbike-new", type: "Tay ga · Mới", year: 2025, km: 0, color: "Đen mờ", image: "linear-gradient(135deg, #1c2c5b, #57534E)", status: "Sẵn hàng" },
  { id: "v4", brand: null, name: "Yamaha Exciter 155 VVA · cũ 2 tháng", price: "₫48tr", priceNum: 48, subcategory: "motorbike-used", type: "Côn tay · Đã qua SD", year: 2025, km: 1200, color: "Xanh GP", image: "linear-gradient(135deg, #1E40AF, #2a7fb8)", status: "Như mới" },
  { id: "v5", brand: null, name: "Cho thuê Mazda CX5 · ngày", price: "₫1.4tr/ngày", priceNum: 1.4, subcategory: "vehicle-rent", type: "SUV cho thuê", year: 2024, km: 22000, color: "Đỏ", image: "linear-gradient(135deg, #9F1239, #D97706)", status: "Còn xe" },
  { id: "v6", brand: null, name: "VinFast VF8 Plus 2025", price: "₫1.42 tỷ", priceNum: 1420, subcategory: "ev", type: "SUV điện", year: 2025, km: 0, color: "Trắng", image: "linear-gradient(135deg, #1c2c5b, #2a7fb8)", status: "Mới về", popular: true },
];

// ─── Blog/News entity ─────────────────────────────────────────────
const BLOG_POSTS = [
  // Platform blog
  { id: "b1", owner: "platform", ownerId: "thodia", category: "Tin thị trường", title: "Thị trường BĐS Q.1 TP.HCM tháng 5/2026: Giá cho thuê tăng 8% so với quý trước", excerpt: "Phân tích từ dữ liệu Thodia: nguồn cung căn hộ cao cấp khu vực trung tâm vẫn khan hiếm trong khi nhu cầu thuê từ expat tăng mạnh sau Q1.", author: "Thodia Research", authorAvatar: "TR", publishedAt: "14/05/2026", readTime: 6, views: 8420, cover: "linear-gradient(135deg, #1E40AF, #1c2c5b)", featured: true, tags: ["BĐS", "Cho thuê", "TP.HCM"] },
  { id: "b2", owner: "platform", ownerId: "thodia", category: "Tutorial", title: "Cách viết tiểu sử agent thu hút khách hàng trong 5 phút", excerpt: "Tổng hợp 12 ví dụ bio chuyên nghiệp từ top 1% agent trên Thodia. Cấu trúc 3 phần: chuyên môn · cách làm việc · cam kết.", author: "Thodia Editorial", authorAvatar: "TE", publishedAt: "12/05/2026", readTime: 4, views: 4820, cover: "linear-gradient(135deg, #15803D, #5B21B6)", tags: ["Agent", "Tips"] },
  { id: "b3", owner: "platform", ownerId: "thodia", category: "Pháp luật", title: "Quy định mới về môi giới BĐS 2026: Những điểm doanh nghiệp cần biết", excerpt: "Tổng hợp các thay đổi của Luật Kinh doanh BĐS sửa đổi 2024 — hiệu lực từ 01/01/2026. Tập trung vào nghĩa vụ kê khai và phí môi giới.", author: "Luật sư Trần Đông", authorAvatar: "LS", publishedAt: "08/05/2026", readTime: 12, views: 12480, cover: "linear-gradient(135deg, #5B21B6, #9F1239)", tags: ["Pháp luật", "BĐS"] },
  // Merchant blog
  { id: "b4", owner: "merchant", ownerId: "huongviet", category: "Ẩm thực", title: "Câu chuyện bát phở 28 Hàng Bè: 8 năm gìn giữ vị phở Hà Nội cổ", excerpt: "Từ một quán nhỏ năm 2018 đến chuỗi 24 chi nhánh trên toàn quốc, hương vị truyền thống vẫn là kim chỉ nam của Hương Việt.", author: "Hương Việt F&B", authorAvatar: "HV", publishedAt: "10/05/2026", readTime: 5, views: 6240, cover: "linear-gradient(135deg, #b8451e, #d97706)", tags: ["F&B", "Hương Việt"] },
  { id: "b5", owner: "merchant", ownerId: "nhatot", category: "Hướng dẫn mua nhà", title: "Pháp lý căn hộ Vinhomes: Checklist 12 điểm trước khi đặt cọc", excerpt: "Đội ngũ pháp chế Nhà Tốt chia sẻ checklist đầy đủ để khách hàng tự verify hồ sơ pháp lý của một căn hộ Vinhomes trước khi xuống tiền.", author: "Nhà Tốt Legal Team", authorAvatar: "NT", publishedAt: "06/05/2026", readTime: 8, views: 18420, cover: "linear-gradient(135deg, #1e5a8a, #2a7fb8)", featured: true, tags: ["BĐS", "Pháp lý"] },
  // Agent blog
  { id: "b6", owner: "agent", ownerId: "minhanh", category: "Kinh nghiệm cá nhân", title: "5 sai lầm tôi thường thấy ở khách mua căn hộ lần đầu", excerpt: "Sau 8 năm bán hàng và 342 giao dịch thành công, đây là những bài học tôi muốn chia sẻ với khách hàng để tránh bị mất tiền oan.", author: "Nguyễn Minh Anh", authorAvatar: "MA", publishedAt: "11/05/2026", readTime: 7, views: 3240, cover: "linear-gradient(135deg, #1e5a8a, #5B21B6)", tags: ["BĐS", "Tips", "First-buyer"] },
  { id: "b7", owner: "agent", ownerId: "vanduc", category: "Đầu tư cá nhân", title: "Tại sao tôi khuyên khách hàng Miền Trung nên có ít nhất 30% danh mục là quỹ trái phiếu", excerpt: "Phân tích từ 9 năm tư vấn tài chính cá nhân tại Đà Nẵng — Quảng Nam.", author: "Lê Văn Đức", authorAvatar: "VD", publishedAt: "09/05/2026", readTime: 6, views: 1840, cover: "linear-gradient(135deg, #3a2e6c, #5B21B6)", tags: ["Tài chính", "Đầu tư"] },
];

const BLOG_CATEGORIES = [
  { id: "market", label: "Tin thị trường", count: 124 },
  { id: "tutorial", label: "Tutorial · Tips", count: 84 },
  { id: "legal", label: "Pháp luật", count: 48 },
  { id: "food", label: "Ẩm thực", count: 92 },
  { id: "buy-guide", label: "Hướng dẫn mua", count: 62 },
  { id: "experience", label: "Kinh nghiệm cá nhân", count: 218 },
  { id: "investment", label: "Đầu tư", count: 142 },
];

// ─── Cart / Checkout ─────────────────────────────────────────────
const CART_ITEMS = [
  { id: "ci1", productId: "v1", productName: "Toyota Camry 2.5Q 2026", brand: "Toyota", agentId: null, qty: 1, unitPrice: 1450, priceLabel: "₫1.45 tỷ", subcategory: "Ô tô mới", image: "linear-gradient(135deg, #a82828, #d44848)", note: "Yêu cầu báo giá kèm options" },
  { id: "ci2", productId: "v6", productName: "VinFast VF8 Plus 2025", brand: "VinFast", agentId: null, qty: 1, unitPrice: 1420, priceLabel: "₫1.42 tỷ", subcategory: "Xe điện", image: "linear-gradient(135deg, #1c2c5b, #2a7fb8)", note: null },
  { id: "ci3", productId: "p108", productName: "Phở bò đặc biệt — bàn 4 người", brand: "Hương Việt", agentId: "quangminh", qty: 2, unitPrice: 0.48, priceLabel: "₫480k", subcategory: "F&B · Delivery", image: "linear-gradient(135deg, #b8451e, #d97706)", note: "Giao 18:30 thứ Bảy" },
];

// ─── Cities (Vietnamese provinces, top 30 expanded) ──────────────
const CITIES_FULL = [
  "TP. Hồ Chí Minh", "Hà Nội", "Đà Nẵng", "Hải Phòng", "Cần Thơ", "Biên Hòa", "Vũng Tàu", "Nha Trang", "Đà Lạt", "Huế",
  "Quy Nhơn", "Buôn Ma Thuột", "Long Xuyên", "Mỹ Tho", "Phan Thiết", "Pleiku", "Thái Nguyên", "Vinh", "Nam Định", "Hạ Long",
  "Việt Trì", "Thanh Hóa", "Bắc Ninh", "Hải Dương", "Bắc Giang", "Cẩm Phả", "Rạch Giá", "Sóc Trăng", "Bến Tre", "Phú Quốc",
  "Côn Đảo", "Tam Kỳ", "Tuy Hòa", "Hà Tĩnh", "Đồng Hới", "Quảng Ngãi", "Cao Bằng", "Lạng Sơn", "Lào Cai", "Yên Bái",
  "Điện Biên", "Sơn La", "Hòa Bình", "Ninh Bình", "Hưng Yên", "Vĩnh Phúc", "Phú Yên", "Bình Định", "Quảng Trị", "Hà Giang",
];

// ─── Master category list (with vehicles) ────────────────────────
const CATEGORIES_FULL = [
  { id: "all", label: "Tất cả", count: 12840, icon: "✨", color: "#57534E" },
  { id: "bds", label: "Bất động sản", count: 1840, icon: "🏠", color: "#1e5a8a" },
  { id: "vehicle", label: "Xe cộ", count: 2840, icon: "🚗", color: "#a82828", hot: true, subcategories: VEHICLE_SUBCATEGORIES },
  { id: "baohiem", label: "Bảo hiểm", count: 96, icon: "🛡", color: "#0a6c4a" },
  { id: "fnb", label: "F&B", count: 240, icon: "🍜", color: "#b8451e" },
  { id: "taichinh", label: "Tài chính", count: 84, icon: "💰", color: "#3a2e6c" },
  { id: "education", label: "Giáo dục", count: 142, icon: "📚", color: "#1E40AF" },
  { id: "beauty", label: "Spa & Làm đẹp", count: 386, icon: "💆", color: "#9F1239" },
  { id: "tech", label: "Công nghệ", count: 1240, icon: "📱", color: "#1C1917" },
  { id: "health", label: "Y tế · Sức khỏe", count: 184, icon: "⚕", color: "#0a6c4a" },
];

Object.assign(window, { VEHICLE_SUBCATEGORIES, VEHICLE_PRODUCTS, BLOG_POSTS, BLOG_CATEGORIES, CART_ITEMS, CITIES_FULL, CATEGORIES_FULL });
