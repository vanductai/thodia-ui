// Thodia — Q&A + Posts + Customer activity mock data.
// These are 2 Google-Local-SEO entities not yet covered.

// ─── Questions & Answers (gắn vào Location hoặc Agent) ────────────
const QUESTIONS = [
  {
    id: "qa-9128", entityType: "location", entityId: "nhatot-q1",
    author: "Nguyễn Văn Phú", authorAvatar: "VP", askedAt: "2 ngày trước · 18:24",
    question: "Văn phòng có hỗ trợ khách nước ngoài bằng tiếng Anh không ạ? Mình expat ở Q.2.",
    answers: [
      { id: "ans-1", author: "Nhà Tốt Q.1 · Official", isBusiness: true, authorAvatar: "NT", repliedAt: "1 ngày trước · 09:12", content: "Chào anh Phú, văn phòng có 6 nhân viên giao tiếp tiếng Anh thành thạo. Anh có thể đặt lịch qua hotline +84 28 3823 1240. Trân trọng." },
    ],
    helpful: 18,
  },
  {
    id: "qa-9127", entityType: "location", entityId: "nhatot-q1",
    author: "Trần Khả Vy", authorAvatar: "KV", askedAt: "4 ngày trước · 14:08",
    question: "Có chỗ đậu xe ô tô không? Mình đi xe 7 chỗ.",
    answers: [
      { id: "ans-2", author: "Nhà Tốt Q.1 · Official", isBusiness: true, authorAvatar: "NT", repliedAt: "4 ngày trước · 14:52", content: "Có hầm gửi xe của tòa, miễn phí 2 tiếng đầu cho khách. Hầm có lối vào riêng cho xe 7 chỗ." },
    ],
    helpful: 24,
  },
  {
    id: "qa-9126", entityType: "location", entityId: "nhatot-q1",
    author: "Lê Hoàng Yến", authorAvatar: "HY", askedAt: "1 tuần trước",
    question: "Cuối tuần có làm việc không? Mình rảnh chỉ T7-CN.",
    answers: [
      { id: "ans-3", author: "Nhà Tốt Q.1 · Official", isBusiness: true, authorAvatar: "NT", repliedAt: "6 ngày trước", content: "T7 mở 09:00-17:00, CN nghỉ. Nếu chị cần xem nhà CN có thể hẹn agent riêng, hỗ trợ ngoài giờ." },
    ],
    helpful: 12,
  },
  {
    id: "qa-9125", entityType: "location", entityId: "nhatot-q1",
    author: "Đỗ Thanh Tùng", authorAvatar: "TT", askedAt: "2 tuần trước",
    question: "Phí môi giới bao nhiêu? Có công khai không?",
    answers: [],
    helpful: 8,
    pendingFlag: true,
  },
  {
    id: "qa-9124", entityType: "agent", entityId: "minhanh",
    author: "Phan Thị Hoa", authorAvatar: "PH", askedAt: "3 ngày trước",
    question: "Chị có nhận tư vấn căn hộ Vinhomes Grand Park Q.9 không? Ngân sách 4 tỷ.",
    answers: [
      { id: "ans-4", author: "Nguyễn Minh Anh", isBusiness: false, isAgent: true, authorAvatar: "MA", repliedAt: "2 ngày trước", content: "Có em ạ, chị chuyên Q.1 nhưng cũng có portfolio Grand Park. Em gọi 0903.xxx để hẹn xem 3-4 căn cùng tầm giá." },
    ],
    helpful: 9,
  },
  {
    id: "qa-9123", entityType: "agent", entityId: "minhanh",
    author: "Nguyễn Hồng Vân", authorAvatar: "HV", askedAt: "5 ngày trước",
    question: "Chị có giúp khâu vay ngân hàng không hay chỉ môi giới?",
    answers: [
      { id: "ans-5", author: "Nguyễn Minh Anh", isBusiness: false, isAgent: true, authorAvatar: "MA", repliedAt: "5 ngày trước", content: "Em sẽ kết nối em với 3 ngân hàng partner (VCB, TCB, BIDV) để so sánh lãi suất, không tính phí riêng." },
    ],
    helpful: 6,
  },
];

// ─── Posts (Google Posts-style updates) ───────────────────────────
const POSTS = [
  {
    id: "post-2841", entityType: "location", entityId: "nhatot-q1",
    type: "offer", title: "Tư vấn pháp lý miễn phí 30 phút",
    body: "Đặt lịch xem nhà trong tháng 5 nhận voucher tư vấn pháp lý 30 phút từ Luật sư Trần Quang Minh. Áp dụng cho khách hàng mới.",
    cta: "Đặt lịch ngay", validUntil: "31/05/2026",
    cover: "linear-gradient(135deg, #1e5a8a 0%, #2a7fb8 100%)",
    publishedAt: "12/05/2026 · 09:00", views: 4820, clicks: 184,
  },
  {
    id: "post-2840", entityType: "location", entityId: "nhatot-q1",
    type: "update", title: "Mở thêm phòng tư vấn riêng cho khách VIP",
    body: "Nhà Tốt Q.1 vừa khai trương phòng tư vấn riêng tầng 3, có không gian yên tĩnh cho các giao dịch lớn. Đặt lịch trước qua hotline.",
    cta: "Xem ảnh phòng mới", validUntil: null,
    cover: "linear-gradient(135deg, #57534E 0%, #1C1917 100%)",
    publishedAt: "08/05/2026 · 14:30", views: 2820, clicks: 64,
  },
  {
    id: "post-2839", entityType: "location", entityId: "nhatot-q1",
    type: "event", title: "Hội thảo: Đầu tư BĐS 2026 — Cơ hội & rủi ro",
    body: "Diễn giả: Ông Nguyễn Văn Đại — chuyên gia kinh tế. Thời gian: 25/05/2026, 19:00. Địa điểm: Tầng 5, 142 Lê Lợi.",
    cta: "Đăng ký tham dự", validUntil: "25/05/2026",
    cover: "linear-gradient(135deg, #1E40AF 0%, #5B21B6 100%)",
    publishedAt: "05/05/2026 · 10:00", views: 8240, clicks: 412,
  },
  {
    id: "post-2838", entityType: "location", entityId: "huongviet-hk",
    type: "menu", title: "Menu mới mùa hè — đặc sản miền Bắc",
    body: "Bún chả Hà Nội, phở bò tái lăn, chả cá Lã Vọng. Đặt bàn online giảm 10% tuần đầu.",
    cta: "Đặt bàn", validUntil: "20/05/2026",
    cover: "linear-gradient(135deg, #b8451e 0%, #d96a3f 100%)",
    publishedAt: "10/05/2026 · 11:00", views: 12480, clicks: 824,
  },
];

// ─── Customer activity (cho Customer Dashboard) ───────────────────
const SAVED_AGENTS = ["minhanh", "vanduc", "hoanglong"];
const SAVED_LOCATIONS = ["nhatot-q1", "huongviet-hk"];
const SAVED_BRANDS = ["nhatot", "baoan"];

const CONTACT_HISTORY = [
  { id: "ch-1", type: "call", targetType: "agent", targetId: "minhanh", date: "Hôm nay · 14:22", duration: "8 phút", note: "Hẹn xem nhà T7" },
  { id: "ch-2", type: "message", targetType: "agent", targetId: "minhanh", date: "Hôm qua · 18:14", note: "Gửi yêu cầu báo giá Vinhomes 2PN" },
  { id: "ch-3", type: "form", targetType: "location", targetId: "nhatot-q1", date: "12/05/2026", note: "Đăng ký nhận tin căn hộ dưới 5 tỷ Q.2" },
  { id: "ch-4", type: "view", targetType: "product", targetId: "p101", date: "11/05/2026 · 22:08", note: "Xem chi tiết · ở lại 4m20s" },
  { id: "ch-5", type: "call", targetType: "agent", targetId: "vanduc", date: "08/05/2026 · 10:30", duration: "14 phút", note: "Tư vấn quỹ mở An Phú" },
  { id: "ch-6", type: "form", targetType: "agent", targetId: "hoanglong", date: "05/05/2026 · 16:42", note: "Đăng ký gói Bảo An Sống Khỏe" },
  { id: "ch-7", type: "view", targetType: "brand", targetId: "nhatot", date: "01/05/2026", note: "Xem brand hub · 6 phút" },
];

// ─── Review moderation queue (cho merchant moderation panel) ──────
const REVIEW_QUEUE = [
  {
    id: "rev-mod-1", agentId: "minhanh", author: "Nguyễn Văn Hiệp", authorAvatar: "VH",
    rating: 5, date: "Hôm nay · 09:14", verified: true,
    content: "Chị Minh Anh tư vấn rất kỹ, mình đã chốt mua căn hộ Vinhomes 2PN. Đặc biệt hỗ trợ pháp lý tận tâm.",
    transactionId: "ORD-2026-04812", status: "pending-merchant-reply",
  },
  {
    id: "rev-mod-2", agentId: "minhanh", author: "anonymous_user_8294", authorAvatar: "?",
    rating: 1, date: "Hôm qua · 22:48", verified: false,
    content: "Lừa đảo!!! Tránh xa!!! Không nên tin agent này!!!",
    transactionId: null, status: "flagged",
    flagReasons: ["Không có giao dịch xác minh", "Ngôn ngữ tiêu cực bất thường", "Account < 7 ngày"],
    flagScore: 87,
  },
  {
    id: "rev-mod-3", agentId: "minhanh", author: "Bùi Hoàng Phúc", authorAvatar: "HP",
    rating: 4, date: "2 ngày trước", verified: true,
    content: "Tư vấn ổn, làm việc chuyên nghiệp. Hơi muộn 20 phút lần đầu nhưng đã xin lỗi.",
    transactionId: "ORD-2026-04788", status: "auto-published",
  },
  {
    id: "rev-mod-4", agentId: "kimoanh", author: "Trần Thị Phượng", authorAvatar: "TP",
    rating: 2, date: "3 ngày trước", verified: true,
    content: "Hẹn xem nhà 3 lần thì 2 lần bị dời. Mình hiểu nhưng cảm thấy không được tôn trọng thời gian.",
    transactionId: null, status: "pending-merchant-reply", priority: "high",
  },
  {
    id: "rev-mod-5", agentId: "minhanh", author: "competitor_account", authorAvatar: "?",
    rating: 1, date: "4 ngày trước", verified: false,
    content: "Có chỗ rẻ hơn, đừng mua qua agent này. Liên hệ Zalo 0987xxx để biết.",
    transactionId: null, status: "flagged",
    flagReasons: ["Chứa thông tin liên hệ bên thứ ba", "IP trùng với 3 review tiêu cực khác", "Account vừa tạo"],
    flagScore: 94,
  },
];

Object.assign(window, { QUESTIONS, POSTS, SAVED_AGENTS, SAVED_LOCATIONS, SAVED_BRANDS, CONTACT_HISTORY, REVIEW_QUEUE });
