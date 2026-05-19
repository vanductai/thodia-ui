// Extra entities for Option A v2: Orders, Contact entries, expanded Products.
// All fictional VN data. Keeps relationships from thodia-shared.jsx.

// More products (some assigned to agents, some to locations only, some
// brand-less). Price in millions VND for sorting.
const PRODUCTS_EXT = [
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
  { id: "p111", name: "Quỹ Mở An Phú Tăng Trưởng — đầu tư từ 10 triệu", brand: "anphu", agentId: "vanduc", locationId: null, category: "Tài chính", price: "Từ ₫10tr", priceNum: 10, type: "Quỹ mở", area: "—", location: "Toàn quốc", status: "Còn hàng", views: 3240, leads: 124 },
  { id: "p112", name: "Hoạch định hưu trí cá nhân (8 buổi)", brand: "anphu", agentId: "vanduc", locationId: null, category: "Tài chính", price: "₫18tr", priceNum: 18, type: "Tư vấn", area: "—", location: "Đà Nẵng", status: "Hot", views: 1240, leads: 48 },
  { id: "p113", name: "Nhà phố Bình Thạnh chính chủ — chưa thuộc brand", brand: null, agentId: "minhanh", locationId: null, category: "BĐS", price: "₫9.8 tỷ", priceNum: 9800, type: "Bán", area: "62m²", location: "Bình Thạnh", status: "Mới", views: 1840, leads: 24 },
  { id: "p114", name: "Brand campaign — F&B độc lập 6 tháng", brand: null, agentId: "thuha", locationId: null, category: "Dịch vụ", price: "₫48tr", priceNum: 48, type: "Marketing", area: "—", location: "TP.HCM", status: "Còn hàng", views: 620, leads: 12 },
];

// Orders — merchant-side ledger
const ORDERS = [
  { id: "ORD-2026-04812", date: "14/05/2026", time: "16:42", customer: "Trần Văn Khải", customerPhone: "090*** 4128", product: "Căn hộ Vinhomes Golden River 2PN", productId: "p101", agentId: "minhanh", locationId: "nhatot-q1", brand: "nhatot", amount: "₫7,800,000,000", amountNum: 7800000000, status: "completed", channel: "Direct call", paymentMethod: "Chuyển khoản · VCB" },
  { id: "ORD-2026-04811", date: "14/05/2026", time: "11:18", customer: "Nguyễn Thị Lan", customerPhone: "098*** 2840", product: "Cho thuê Thảo Điền 3PN", productId: "p103", agentId: "minhanh", locationId: "nhatot-q1", brand: "nhatot", amount: "₫48,000,000", amountNum: 48000000, status: "pending", channel: "Thodia inbox", paymentMethod: "Đang chờ cọc" },
  { id: "ORD-2026-04810", date: "13/05/2026", time: "09:24", customer: "Bùi Hoàng Phúc", customerPhone: "094*** 0712", product: "Penthouse Empire City 4PN", productId: "p102", agentId: "minhanh", locationId: "nhatot-q1", brand: "nhatot", amount: "₫32,000,000,000", amountNum: 32000000000, status: "negotiating", channel: "Walk-in", paymentMethod: "Chưa" },
  { id: "ORD-2026-04809", date: "13/05/2026", time: "08:02", customer: "Đặng Quốc Tuấn", customerPhone: "093*** 4012", product: "Nhà phố Phú Mỹ Hưng", productId: "p104", agentId: "kimoanh", locationId: "nhatot-q1", brand: "nhatot", amount: "₫14,500,000,000", amountNum: 14500000000, status: "completed", channel: "Direct call", paymentMethod: "Chuyển khoản · BIDV" },
  { id: "ORD-2026-04808", date: "12/05/2026", time: "17:36", customer: "Lê Thị Mai", customerPhone: "090*** 8412", product: "Căn hộ Vinhomes Golden River 2PN", productId: "p101", agentId: "minhanh", locationId: "nhatot-q1", brand: "nhatot", amount: "₫7,800,000,000", amountNum: 7800000000, status: "completed", channel: "Thodia inbox", paymentMethod: "Chuyển khoản · VCB" },
  { id: "ORD-2026-04807", date: "12/05/2026", time: "10:14", customer: "Phạm Anh Tuấn", customerPhone: "098*** 9012", product: "Nhà phố Bình Thạnh chính chủ", productId: "p113", agentId: "minhanh", locationId: null, brand: null, amount: "₫9,800,000,000", amountNum: 9800000000, status: "cancelled", channel: "Direct call", paymentMethod: "—" },
  { id: "ORD-2026-04806", date: "11/05/2026", time: "15:48", customer: "Vũ Thị Hằng", customerPhone: "091*** 2284", product: "Cho thuê Thảo Điền 3PN", productId: "p103", agentId: "minhanh", locationId: "nhatot-q1", brand: "nhatot", amount: "₫48,000,000", amountNum: 48000000, status: "completed", channel: "Zalo", paymentMethod: "Cọc 24tr" },
  { id: "ORD-2026-04805", date: "11/05/2026", time: "09:32", customer: "Hoàng Văn Quân", customerPhone: "094*** 4820", product: "Penthouse Empire City 4PN", productId: "p102", agentId: "minhanh", locationId: "nhatot-q1", brand: "nhatot", amount: "₫32,000,000,000", amountNum: 32000000000, status: "pending", channel: "Walk-in", paymentMethod: "Chưa cọc" },
];

// Contact form entries — leads inbox
const CONTACTS = [
  { id: "LEAD-12480", time: "14:22 hôm nay", name: "Đỗ Trung Hiếu", phone: "0938 *** 412", email: "hieudt@gmail.com", source: "Profile agent · Nguyễn Minh Anh", agentId: "minhanh", productId: "p101", brand: "nhatot", message: "Em đang quan tâm căn 2PN Vinhomes Golden River. Có thể hẹn xem nhà cuối tuần này không ạ? Em tiện T7 chiều.", status: "new", priority: "high" },
  { id: "LEAD-12479", time: "13:48 hôm nay", name: "Nguyễn Hồng Vân", phone: "0908 *** 2240", email: "vannh.real@yahoo.com", source: "Location · Nhà Tốt Q.1", agentId: null, productId: null, brand: "nhatot", message: "Tôi muốn được tư vấn đầu tư căn hộ cho thuê dưới 5 tỷ. Khu vực ưu tiên Quận 2, Q.4. Vui lòng gọi lại sau 18h.", status: "new", priority: "medium" },
  { id: "LEAD-12478", time: "11:15 hôm nay", name: "Trần Thanh Loan", phone: "0911 *** 8024", email: "loan.tt@outlook.com", source: "Product · Penthouse Empire City", agentId: "minhanh", productId: "p102", brand: "nhatot", message: "Penthouse này còn không? Có thể gửi report pháp lý chi tiết không?", status: "responded", priority: "high" },
  { id: "LEAD-12477", time: "09:42 hôm nay", name: "Phạm Đức Anh", phone: "0902 *** 1180", email: "ducanh.pham@gmail.com", source: "Brand hub · Nhà Tốt Holdings", agentId: null, productId: null, brand: "nhatot", message: "Cty mình đang cần thuê văn phòng 200m2 khu Q.1, ngân sách 80tr/tháng. Có support thuê doanh nghiệp không?", status: "responded", priority: "medium" },
  { id: "LEAD-12476", time: "Hôm qua · 18:24", name: "Lê Quang Hưng", phone: "0976 *** 4012", email: "hungquang@hotmail.com", source: "Profile agent · Đỗ Kim Oanh", agentId: "kimoanh", productId: null, brand: "nhatot", message: "Cần thuê căn hộ 1PN Phú Mỹ Hưng cho expat. Có nội thất.", status: "in-progress", priority: "low" },
  { id: "LEAD-12475", time: "Hôm qua · 15:08", name: "Vũ Hoàng Phương", phone: "0966 *** 8820", email: "phuongvh@gmail.com", source: "Product · Nhà phố Phú Mỹ Hưng", agentId: "kimoanh", productId: "p104", brand: "nhatot", message: "Em cần đặt cọc nhà phố PMH. Khi nào có thể ký hợp đồng?", status: "won", priority: "high" },
  { id: "LEAD-12474", time: "Hôm qua · 10:48", name: "Nguyễn Văn Đức", phone: "0908 *** 4280", email: "ducnv1990@gmail.com", source: "Profile agent · Nguyễn Minh Anh", agentId: "minhanh", productId: null, brand: "nhatot", message: "Tôi đang ở nước ngoài, muốn được tư vấn online qua video call. Có thể giúp được không?", status: "in-progress", priority: "medium" },
  { id: "LEAD-12473", time: "12/05 · 16:24", name: "Trần Thị Hà", phone: "0901 *** 2840", email: "ha.tran@kpmg.com", source: "Location · Nhà Tốt Q.1", agentId: null, productId: null, brand: "nhatot", message: "Muốn được giới thiệu agent chuyên về nhà cho thuê dài hạn cho expat.", status: "responded", priority: "low" },
];

const ORDER_STATUS = {
  completed: { label: "Hoàn thành", fg: "#15803D", bg: "#F0FDF4" },
  pending: { label: "Chờ xử lý", fg: "#D97706", bg: "#FEF3C7" },
  negotiating: { label: "Đang đàm phán", fg: "#1E40AF", bg: "#EFF6FF" },
  cancelled: { label: "Đã hủy", fg: "#9F1239", bg: "#FEF2F2" },
};
const LEAD_STATUS = {
  new: { label: "Mới", fg: "#1E40AF", bg: "#EFF6FF" },
  "in-progress": { label: "Đang xử lý", fg: "#D97706", bg: "#FEF3C7" },
  responded: { label: "Đã phản hồi", fg: "#5B21B6", bg: "#F5F3FF" },
  won: { label: "Chốt đơn", fg: "#15803D", bg: "#F0FDF4" },
};

Object.assign(window, { PRODUCTS_EXT, ORDERS, CONTACTS, ORDER_STATUS, LEAD_STATUS });
