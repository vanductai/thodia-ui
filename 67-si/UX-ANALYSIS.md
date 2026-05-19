# UX Analysis & Improvement Proposal — Singleinterface Platform

> Ngày phân tích: 2026-05-19  
> Số màn hình: 21 screenshots  
> Client: Asterion Retail Group (~4.78K locations)  
> Branch: 67-si

---

## Tổng quan platform

**Singleinterface** là nền tảng quản lý đa địa điểm (multi-location) cho chuỗi bán lẻ, gồm 9 module chính:

| Module | Chức năng |
|--------|-----------|
| Insights AI | Dashboard tổng hợp toàn bộ modules |
| Presence AI | Quản lý hiện diện trên search/maps/directories |
| Competitor AI | Phân tích và benchmark đối thủ cạnh tranh |
| Reviews AI | Quản lý và phân tích đánh giá khách hàng |
| Pages AI | Tối ưu hiệu suất trang web hyperlocal |
| Interactions AI | Phân tích cuộc gọi và tương tác |
| Audience AI | Quản lý leads và phân khúc khách hàng |
| Tasks AI | Báo cáo tự động và cảnh báo |
| Next Best Actions | Gợi ý hành động AI cross-module |

**Layout chung**: Sidebar trái (navigation) → Content chính → AI Strategic Summary panel phải  
**Top bar**: Business name, Location selector, Credit counter, AI Mode toggle, Language, Help

---

## Mô tả chi tiết từng giao diện

### 1. InsightsAI — Dashboard tổng hợp

**Mục đích**: Trang chủ tổng hợp toàn bộ 9 module vào một view duy nhất.

**Nội dung**:
- Alert banner thông báo ở đầu trang
- Quick stats row: 45 (Discovery), 72, 58, 43 (Interactions)
- Traffic metrics: 86M sessions, 62.7M, 72.90%
- Total Leads: 26.8K
- Presence AI mini-section: Completeness 59, Strength 31
- AI Visibility section: trống (No Platform Data)
- Profile Protection stats
- Competitor AI, Pages AI mini-sections
- Interactions AI, Reviews AI, Tasks AI mini-sections
- Cột phải: AI Strategic Summary + Next Best Actions

**Vấn đề chính**: Trang cuộn rất dài, tất cả module hiển thị ngang nhau không có hierarchy ưu tiên.

---

### 2. Presence AI — Tổng quan hiện diện

**Mục đích**: Quản lý sự hiện diện của doanh nghiệp trên các công cụ tìm kiếm, bản đồ, và thư mục.

**Nội dung**:
- Completeness score: 45, Completeness: 59, Strength: 31
- Discovery/Engagement/Leads metrics
- AI Visibility section (trống)
- Publisher Management: Overall Strategy 100%
- Top Performers breakdown (Image, Blog, Promotions, etc.)
- Profile Protection summary stats
- Manage Business Information section
- Performance Insights với biểu đồ đường

---

### 3. Presence Score — Điểm sức khỏe hiện diện

**Mục đích**: Phân tích chi tiết điểm số hiện diện theo từng thành phần.

**Nội dung**:
- Overall Presence Score: **55/100**
- Phân rã theo 4 nhóm:
  - 0% — Off the Grid
  - 54.86% — Getting Noticed
  - 45.14% — Making Waves
  - 0% — Crusher 8
- Recent Activity (số lượng địa điểm di chuyển giữa các tier)
- **What's Affecting The Presence Score**:
  - Profile Completeness: **59** (Missing: Services, Cover Photo, Logo, Booking Link, Secondary Categories, Business Name)
  - Profile Strength: **51** (Reputation Score: 58, Issues impacting visibility)
  - Content Strength: **18** (Post Velocity, Media Velocity, Total Media)
  - Pages Score: **74**
- CTA cuối trang: Download App / Download QR Codes for Reviews

---

### 4. Listing Management — Quản lý danh sách địa điểm

**Mục đích**: Xem và quản lý thông tin tất cả địa điểm được liệt kê trên các nền tảng.

**Nội dung**:
- Tabs: Master Location Data | Platforms where they are live
- Search + Filters + Columns + Export
- Bảng: Store ID, Business Name, Address, Contact, Directory Coverage, Presence Score
- 148 địa điểm, phân trang 10/trang
- Directory Coverage: 100% cho tất cả
- Presence Score hiển thị dạng badge màu (xanh/vàng/đỏ)

---

### 5. Profile Protection — Bảo vệ hồ sơ doanh nghiệp

**Mục đích**: Theo dõi và ngăn chặn các thay đổi trái phép trên profile doanh nghiệp.

**Nội dung**:
- Summary stats: 141 Listing Protected, 8.9K Edits Monitored, 247 Ownership Attacks, 7.6K Fraud Edits Prevented
- Biểu đồ Protection Activity theo thời gian
- Protection Management tabs: Local Protection / Approve & Revert / Pending Protection
- Changes By Business Parameters (breakdown theo loại thay đổi: Address, Phone, Hours, etc.)
- Location-wise Protection Details table
- Ownership Attempts table (các tài khoản cố gắng chiếm quyền sở hữu)

---

### 6. Keyword Intelligence — Theo dõi từ khóa

**Mục đích**: Theo dõi thứ hạng từ khóa tìm kiếm địa phương.

**Nội dung**:
- Status banner: "1 of 1 keywords analyzed"
- Total Keywords: 1
- Keyword Types: Navigational, Informational, Transactional, Commercial
- Median Rank: **5.9** (Improving)
- Visibility Score: **59%** (Rising)
- Keyword Analysis Status table: Keyword, Type, Volume, @location, @500m, @1km, Avg Rank, Status

**Vấn đề**: Chỉ có 1 từ khóa, UI trống rỗng. Cần onboarding để thêm từ khóa.

---

### 7. Map Rank Tracker — Xếp hạng bản đồ

**Mục đích**: Trực quan hóa thứ hạng tìm kiếm địa phương theo lưới điểm trên bản đồ.

**Nội dung**:
- Cột trái: Ranking Insights
  - Business: Asterion Retail Group, No 114, Shop No 8, Al Naseem Tower
  - Median Rank: **20+**
  - Top Competitors: Samsung Store #1 (4.2★ 914 reviews), Samsung Store #2 (4.9★ 4204 reviews), Samsung #4, Jumbo Electronics #5, Carrefour #6
- Cột phải: Google Maps với lưới điểm scan bán kính 1.5km
- Tất cả điểm hiển thị "20+" (màu đen tối — xếp hạng kém)
- New Scan button + View Scan History

**Vấn đề**: Không có màu gradient để phân biệt mức độ xếp hạng, không có trend so sánh với lần scan trước.

---

### 8. Reviews AI — Tổng quan đánh giá

**Mục đích**: Overview quản lý và cải thiện danh tiếng qua đánh giá khách hàng.

**Nội dung**:
- Reputation Score: **58**
- Overall Rating: **3.1★** / 11.00K Total Reviews
- Breakdown: 2,786 (5★), 1,037 (4★), 2,004 (3★), 2,840 (2★), 2,338 (1★)
- Review Management Health:
  - NPR Score: 7.03 (Excellent)
  - Response Rate: 53.32% (Lagging)
  - Response Time: 0m (Excellent)
  - Review Velocity: 25.15K
  - Untagged Reviews: 5.13K
  - Replied with AI: 100%
- Quick actions: Templated Responder, AI Responder, Download QR Pack, Inbox
- Biểu đồ Reputation Trend (NPR Score + Response Time + Review Trends)
- Latest Signals: danh sách review gần đây
- Cột phải: AI Strategic Summary + Next Best Actions

---

### 9. Reviews Inbox — Hộp thư đánh giá

**Mục đích**: Xem và trả lời từng đánh giá riêng lẻ theo thời gian thực.

**Nội dung**:
- Stats bar: 11.00K Total, 3.1 Rating, 5.86K Replied, 5.13K Unread, 4.86K Positive, 4.08K Negative
- Grid 2 cột hiển thị review cards
- Mỗi card: tên reviewer, số sao, nội dung review, địa điểm + ngày, trạng thái reply
- Filter: Recent First, Filters, Bulk Actions
- "Automate review replies" toggle góc trên phải
- Load More Reviews button

---

### 10. Reviews Deep Dive — Phân tích sâu đánh giá

**Mục đích**: Phân tích AI về chất lượng trải nghiệm khách hàng từ reviews.

**Nội dung**:
- Tabs: Experience Analysis | Leaderboards
- **Experience Grader**: 87/100, biểu đồ radar 5 chiều (Service, Staff, Experience, Offer, Management)
- **Customer Emotion Analysis**: Happiness 79.5% (911 reviews), Surprise 10%, Anger 7%, Sadness 4%
- Top phrases for Happiness: helpful staff, good service, accessibility, helpfulness, excellent service
- **Customer Feedback Analysis**:
  - What customers love: Customer Service & Support (443), Policy & Process (221), Staff & Employee Conduct (83), Product Range & Availability (31), Store & Shopping Experience (204), Staff Knowledge & Guidance (90), Location, Parking & Accessibility (12), Feedback, Suggestions & General Sentiment (4)
  - What needs improvement: tương tự breakdown
- **Product Mentions in Reviews** (Positive/Neutral/Negative)
- **Common Review Reasons** table
- **Review Phrase Cloud** (positive tags màu xanh, negative tags màu hồng)

---

### 11. Pages AI — Hiệu suất trang web

**Mục đích**: Tối ưu hóa trang web hyperlocal cho SEO và AI discoverability.

**Nội dung**:
- Pages Score: **72**
- Key Performance: 5.0K Indexed Pages, 1.25s Load Time, 61% SEO Health
- AI Visibility: trống (No Platform Data Available)
- Engagement Drivers: Page Views, Customer Actions, Traffic, Top Locations
- Chart 85.3M Impressions (Store Locator vs. Hyperlocal Pages)
- **Bulk Operations**:
  - Banners: Upload promotional content
  - Publish FAQs: Answer high-intent questions
  - Featured Products: Keep featured products up to date
  - Social Media Timeline: Keep pages fresh with social content
- Cột phải: AI Strategic Summary + Next Best Actions

---

### 12. Pages Deep Dive — Chi tiết hiệu suất trang

**Mục đích**: Bảng chi tiết hiệu suất từng địa điểm trên hyperlocal pages.

**Nội dung**:
- Summary: 4,977 Hyperlocal Pages, 61% SEO Health, Mobile Friendly: Yes
- Store Locator Performance (URL + metrics)
- **Location Performance table**:
  - Location name + ID
  - Page Views (+ % change)
  - CTR
  - Avg Engagement (time)
  - AI Visibility (High/Medium/Low badge)
  - Hyperlocal FAQs (số lượng)
  - Last Updated
- 148 địa điểm, phân trang

---

### 13. Interactions AI — Tổng quan tương tác

**Mục đích**: Phân tích tổng hợp cuộc gọi và tương tác khách hàng.

**Nội dung**:
- Performance Overview: 26.9K calls, 4.1K forms, 50, 15.3K, 93 min
- **Needs Attention**: Danh sách địa điểm có vấn đề (missed calls cao)
- **Calls Funnel**: 26.9K → 8.1K → 6.9K → 6K → 5.9K, 4.1K forms
- **Call Patterns By Day**: Bar chart stacked (Answered/Missed/Declined)
- **Call Patterns By Hour**: Bar chart theo giờ trong ngày
- **Office vs After Office Hours**: Pie chart 26.8K total
- **Top Locations** table
- **Recent Calls** list

---

### 14. Interactions Management — Quản lý cuộc gọi

**Mục đích**: Xem và quản lý từng bản ghi cuộc gọi riêng lẻ.

**Nội dung**:
- Stats: 8.1K Answered, 18.8K Missed Calls, 6.8K Missed by Person, 5.9K Dropped during IVR, 6K Declined by IVR, 7m 41s Avg Call Duration
- Tabs: Calls | Locations
- Search + Filters + Sort (Start Time Newest) + Download CSV
- **Bảng**: Caller No. (VM), Color Number, Call Recording (player), Start Time
- 2,003 trang records, phân trang 25/trang

**Vấn đề**: Cột "Color Number" không rõ nghĩa. Không có bulk action. 2,003 trang không có group-by.

---

### 15. Customer Call Insights — Phân tích cuộc gọi AI

**Mục đích**: Phân tích AI chiều sâu về nội dung và chất lượng cuộc gọi.

**Nội dung**:
- Calls Funnel + Key Stats + Opportunity Score
- **Inbound Call Breakdown**: Phân loại cuộc gọi theo chủ đề (112 Product, 82 Booking, 78 Complaint, 76 Unanswered)
- **Product Intends by Category**: (dữ liệu trống/loading)
- **Overall Sentiment/Emotion Analysis**: Positive 6.5%, Negative 14.3%, Neutral 79.2%
- **Market NPS**: biểu đồ (trống/loading)
- **Customer Demographics**: tỷ lệ giới tính/loại 1:3.4 và 1:1.5
- Avg per call metrics, Life Rate call chart
- **Potential Customer Segments for Marketing & Targeting**
- **Existing Customers Repeating Needs & Intents**
- **Existing Risky Customers with Negative Sentiment**

---

### 16. Audience AI — Quản lý khách hàng tiềm năng

**Mục đích**: Intelligent lead management và customer intelligence platform.

**Nội dung**:
- Hero state: "You've generated 0 leads in last 90 days"
- Via Calls: 0%, Via Forms: 0%, Top Zones: N/A
- Channel Distribution: trống ("Turn Channel Distribution" — cần connect VMNs)
- Recent Leads: trống ("Turn Recent Leads")
- **Recent Segments** (AI-identified archetypes by conversion readiness):
  - Samsung New T123 — 0 leads
  - Hindi Female Audience — 0 leads
  - Missed calls — 8 leads
  - New Customer — 0 leads
  - xyz — 0 leads
  - Lead Source-Oneofleads — 108,992 leads
- Cột phải: AI Strategic Summary + Next Best Actions

---

### 17. Leads — Danh sách leads

**Mục đích**: Xem chi tiết từng lead được capture.

**Nội dung**:
- Audience Summary: **No Audience Data Available** (empty state với icon cảnh báo)
- Bảng: Phone Number, Store, Last Updated, Lifecycle Stage, Channel Type
- No leads found matching your criteria
- Search + Filters + Customize + Analysed Calls toggle + Sort + Download CSV

---

### 18. Audience Segmentation — Phân khúc đối tượng

**Mục đích**: Tạo và quản lý các phân khúc khách hàng cho targeted marketing.

**Nội dung**:
- Stats: 53 Total Segments, 48 Active, 109K Total Leads, +0% Avg Growth (MoM)
- Search + Tab filter: All / Active / Inactive
- **Segment cards grid** (3 cột):
  - Samsung New T123 — Dynamic — Active — 0 leads
  - Hindi Female Audience — Dynamic — Active — 0 leads
  - Missed Calls — Dynamic — Active — 0 leads
  - New Customer — Dynamic — Active — 0 leads
  - Xyz — Dynamic — Active — 0 leads
  - Lead Source-Oneofleads — Static — Inactive — 109K leads
- 53 tổng, phân trang
- "+ Create New Segment" button góc trên phải

---

### 19. Next Best Actions — Gợi ý hành động AI

**Mục đích**: Tổng hợp toàn bộ gợi ý AI cross-module, ưu tiên hóa hành động.

**Nội dung**:
- Tab filter: All (31) / Presence AI (12) / Reviews AI (4) / Pages AI (3) / Interactions AI (2) / Audience AI (1)
- Grid recommendation cards với icon + tiêu đề + mô tả + CTA button
- Các action tiêu biểu:
  - Enable AI Replies (Activate)
  - Add Backlinks (Raise a ticket)
  - Improve Hyperlocal FAQs (Update FAQs)
  - Missed Leads (View all)
  - Add Key Services (Update Now)
  - No Call Leads (Check now)
  - Segment Women Shoppers (Create segment)
  - Get More Reviews (Request Now)
  - Update Products (Update Now)
  - Key Recent Posts (Create Now)
  - Improve Page Performance (Improve Now)
  - Add Brand Logo (Upload Now)
  - Add Cover Photo (Upload Now)
  - Very Delayed Replies (Enable Responder)
  - Enable Smart Replies (Enable Responder)
  - Very Low Reviews (Review Now)
  - Richer Content (Update Now)
  - Add Categories (Update Now)
  - Add Booking Link (Raise a ticket)

---

### 20. Reports & Alerts — Báo cáo tự động

**Mục đích**: Subscribe vào các báo cáo tự động theo lịch.

**Nội dung**:
- Tabs: Reports | Alerts | My Subscriptions
- **Report Catalog** (6 templates):
  - Negative Reviews Summary — Channels: Email — Formats: PDF, XLS
  - Inbound Call Performance — Channels: Email — Formats: PDF, XLS
  - Daily Protection Scan — Channels: Email — Formats: PDF, XLS
  - Negative Call Insights — Channels: Email — Formats: PDF, XLS
  - Customer Interaction Tracker — Channels: Email — Formats: PDF, XLS
  - Business Performance Summary — Channels: Email — Formats: PDF, XLS
- Mỗi card: "+ Subscribe" button

---

### 21. Competitor AI (Local Competitors) — Phân tích đối thủ

**Mục đích**: Benchmark doanh nghiệp so với đối thủ cạnh tranh gần nhất.

**Nội dung**:
- Competitor selector row (tabs cho từng đối thủ)
- **Competitor Map**: Bản đồ vệ tinh/đường phố, Your Business (xanh) vs. Đối thủ (xanh nhạt)
- **Map Rank Tracker** section (link sang module đầy đủ)
- **Performance Comparison**:
  - Your Business Score: **80**
  - Competitor Score: **70**
  - Bảng: Review Count, Average Rating, Review Richness, Response Rate, Review Velocity, Response Time
  - Cột màu: xanh = bạn đang thắng, vàng = cần cải thiện, đỏ = đang thua
- **Who's Missing Where** section (blurred — cần data)
- **Experience Grader** (blurred — cần data)

---

## Vấn đề UX được phát hiện

### Vấn đề hệ thống (cross-module)

| # | Vấn đề | Mức độ | Mô tả |
|---|--------|--------|-------|
| 1 | Information overload trên InsightsAI | Cao | Toàn bộ 9 module thu nhỏ thành mini-cards cuộn dài, không có hierarchy ưu tiên. User không biết bắt đầu từ đâu. |
| 2 | Empty states thiếu hướng dẫn hành động | Cao | Audience AI, Leads, AI Visibility, Keyword Intelligence đều hiển thị icon cảnh báo + text mô tả nhưng CTA không nổi bật, không có checklist step-by-step. |
| 3 | AI Strategic Summary panel chiếm 25% viewport | Trung bình | Hiển thị trên mọi trang, nội dung gần như giống nhau (icon + Generate Summary button). Lãng phí không gian khi chưa được generate. |
| 4 | Sidebar navigation 3 cấp độ | Trung bình | Presence AI > Score / Listing / Protection / Keyword Intelligence gây mất orientation. Breadcrumb có nhưng sidebar không highlight toàn bộ path. |
| 5 | Định dạng số credit không nhất quán | Thấp | Hiển thị "4,78,480" theo định dạng Ấn Độ, gây nhầm lẫn cho user UAE/quốc tế. Không có tooltip giải thích credit là gì. |
| 6 | "Last X days" không nhất quán vị trí | Thấp | Xuất hiện ở góc trên phải, trong header card, và trong body — không thống nhất. |
| 7 | Charts thiếu axis labels rõ ràng | Trung bình | Biểu đồ Call Patterns by Hour/Day, Reputation Trend không có nhãn trục Y dễ đọc ở scale nhỏ. |
| 8 | Nhiều section bị blur/loading không có trạng thái rõ | Trung bình | Call Insights, Competitor AI có nhiều section hiển thị dạng skeleton blur. User không biết đang chờ load hay cần action gì. |

### Vấn đề theo module

| Module | Vấn đề cụ thể |
|--------|---------------|
| Map Rank Tracker | Tất cả grid points "20+" màu đen tối — không có color gradient. Không hiển thị trend vs. lần scan trước. |
| Reviews Inbox | Không có quick filter theo platform (Google/Facebook/TripAdvisor). Cards không có sentiment badge. Không có keyboard shortcuts. |
| Interactions Management | Cột "Color Number" không rõ nghĩa. 2,003 trang records không có bulk action. Không có group-by location. |
| Call Insights | 10+ section trên 1 trang scroll dài, phần lớn trống hoặc blur. |
| Audience AI | "0 leads" state với 2 empty sections liên tiếp gây demotivation, không có clear onboarding path. |
| Next Best Actions | 20+ recommendation cards đồng đều visual weight, thiếu priority score. User không biết bắt đầu từ card nào. |
| Presence Score | 4 tier names (Off the Grid, Getting Noticed, Making Waves, Crusher 8) không có tooltip giải thích ngưỡng và ý nghĩa. |
| Reports & Alerts | Chỉ có 6 report templates cố định, thiếu custom report builder. |

---

## Đề xuất cải thiện UX

### A. Redesign InsightsAI Dashboard

**Vấn đề**: Trang hiện tại scroll dài, không có focus point, tất cả module ngang hàng nhau.

**Giải pháp**: Chia thành 3 vùng ưu tiên rõ ràng:

```
┌─────────────────────────────────────────────────────────┐
│  CRITICAL NOW (màu đỏ/cam — cần action ngay)            │
│  • 18.8K Missed Calls   • 0 Leads 90 days              │
│  • 5.13K Unread Reviews                                 │
├─────────────────────────────────────────────────────────┤
│              MODULE HEALTH OVERVIEW                      │
│  Presence 55 ●●●○○  Reviews 58 ●●●○○  Pages 72 ●●●●○  │
│  Interactions 43 ●●○○○  Audience -- ●○○○○              │
├─────────────────────────────────────────────────────────┤
│  TOP 3 NEXT BEST ACTIONS  (AI-curated, high impact)     │
│  [Impact: 9/10] Enable AI Replies → Activate            │
│  [Impact: 8/10] Segment Women Shoppers → Create segment │
│  [Impact: 8/10] Respond to 5.13K unread reviews         │
└─────────────────────────────────────────────────────────┘
```

**Chi tiết thực hiện**:
- Section "Critical Now": chỉ hiển thị các chỉ số vượt ngưỡng warning (missed calls > X%, response rate < 60%, etc.)
- Section "Module Health": progress bars thay vì số thô, click để vào module
- Section "Top 3 Next Best Actions": AI tự chọn 3 action cao impact nhất, rotate hàng ngày

---

### B. Cải thiện Empty States

**Vấn đề**: Empty states hiện tại chỉ có icon + text mô tả, thiếu bước hướng dẫn cụ thể.

**Giải pháp — Inline onboarding checklist**:

```
┌─────────────────────────────────────────────────────────┐
│  Bắt đầu thu thập Leads                                 │
│                                                         │
│  ✅ Bước 1: Kết nối Virtual Numbers (VMNs)  → Đã xong  │
│  ⬜ Bước 2: Bật Call Insights              → Bật ngay  │
│  ⬜ Bước 3: Thiết lập Form Tracking        → Thiết lập  │
│                                                         │
│  Thời gian ước tính: 10 phút                            │
│  Sau khi hoàn thành: Leads sẽ xuất hiện trong 24h       │
└─────────────────────────────────────────────────────────┘
```

**Áp dụng cho**: Audience AI, Leads, AI Visibility, Keyword Intelligence (chỉ 1 keyword).

---

### C. Thu gọn AI Strategic Summary Panel

**Vấn đề**: Panel chiếm 25% viewport cố định, nội dung trùng lặp giữa các trang.

**Giải pháp**:
- Mặc định: panel collapsed, hiển thị dạng tab icon góc phải
- Khi có summary đã generate: hiển thị badge số action items (e.g., "5 insights")
- Click để expand
- Remember user preference (expanded/collapsed) per module

**Lợi ích**: Trả lại 25% màn hình cho content chính, giảm cognitive load.

---

### D. Map Rank Tracker — Color-coded grid

**Vấn đề**: Tất cả grid points màu đen tối "20+", không phân biệt được mức độ xếp hạng.

**Giải pháp — Color gradient system**:

| Rank | Màu | Label |
|------|-----|-------|
| 1–3 | Xanh đậm | Top |
| 4–7 | Xanh nhạt | Good |
| 8–15 | Vàng | Fair |
| 16–20 | Cam | Poor |
| 20+ | Đỏ | Critical |

**Tính năng bổ sung**:
- Overlay "vs. last scan": mũi tên ↑ (tăng rank) / ↓ (giảm rank) / → (giữ nguyên)
- Hover tooltip: "Rank 23, was 27 last week ↑4 positions"
- Legend ở góc bản đồ

---

### E. Reviews Inbox — Platform filter + Sentiment badge

**Vấn đề**: Không filter được theo nền tảng, cards không có visual indicator về sentiment.

**Giải pháp**:

**Filter bar bổ sung**:
```
[All Platforms ▾]  [Google] [Facebook] [TripAdvisor] [Apple Maps]
|  [All Sentiments ▾]  [⚠ Negative]  [✓ Unanswered]
```

**Sentiment badge trên mỗi card**:
- `Negative` — chip đỏ nhạt
- `Positive` — chip xanh nhạt
- `Neutral` — chip xám
- `Unread` — bold border

---

### F. Next Best Actions — Priority scoring

**Vấn đề**: 20+ cards đồng đều visual weight, user overwhelmed khi chọn action nào.

**Giải pháp**:
- Thêm **Impact Score** (1–10) hiển thị trên mỗi card: `Impact: 9/10`
- Default sort: Impact cao nhất trước
- Badge **"Quick Win"** cho action < 5 phút thực hiện
- Badge **"High ROI"** cho action có estimated revenue impact
- Nhóm cards theo urgency: Urgent (đỏ) / Recommended (xanh) / Optional (xám)

---

### G. Sidebar Navigation — Active state cải thiện

**Vấn đề**: Khi ở trang con (e.g., Keyword Intelligence), sidebar không highlight rõ toàn bộ path Presence AI > Keyword Intelligence.

**Giải pháp**:
- Highlight cả parent item (Presence AI) và child item (Keyword Intelligence) bằng màu khác nhau
- Parent: background nhạt + bold text
- Child: background đậm hơn + icon indicator
- Breadcrumb dưới page title luôn hiển thị đầy đủ path

---

### H. Interactions Management — Bulk actions & Column clarity

**Vấn đề**: 2,003 trang records, không có bulk action, "Color Number" không rõ nghĩa.

**Giải pháp**:
- Đổi tên "Color Number" → "Store Phone Number" (hoặc "Forwarding Number")
- Thêm checkbox bulk select
- Bulk actions toolbar: Download CSV (selected), Tag, Assign to team, Mark as reviewed
- Thêm Group By: Location / Date / Call Status
- Shortcut: Jump to page (input box thay vì chỉ Previous/Next)

---

### I. Presence Score — Tier tooltips

**Vấn đề**: "Off the Grid", "Getting Noticed", "Making Waves", "Crusher 8" không có giải thích.

**Giải pháp — Tooltip khi hover mỗi tier**:
```
Off the Grid (Score 0–20)
Locations have minimal online presence.
They rarely appear in search results.
→ Focus: Add basic business information

Getting Noticed (Score 21–55)
Locations appear in some searches but
are not fully optimized for discovery.
→ Focus: Complete profile & add content

Making Waves (Score 56–80)
Locations are well-optimized and
appearing consistently in local searches.
→ Focus: Reputation & engagement

Crusher 8 (Score 81–100)
Top-performing locations dominating
local search in their area.
→ Maintain: Keep content fresh & respond fast
```

---

### J. Credit Counter — Redesign & Contextualization

**Vấn đề**: "4,78,480" dùng định dạng Ấn Độ, không rõ credits là gì.

**Giải pháp**:
- Định dạng quốc tế: `478,480 credits`
- Thêm usage indicator: `[●●●●●●●●○○] 478K / 500K`
- Tooltip: "Credits are used for AI scans, keyword analysis, and report generation. Resets monthly."
- Khi credits < 20%: hiển thị cảnh báo màu cam

---

### K. Loading/Blur States — Trạng thái rõ ràng

**Vấn đề**: Nhiều section blur/loading trong Call Insights, Competitor AI — user không biết đang chờ load hay cần action.

**Giải pháp**:
- **Đang load**: Skeleton animation + "Analyzing your data..." với estimated time
- **Cần action để unlock**: Icon khóa + "Connect X to unlock this section" với CTA button
- **Không đủ data**: "Insufficient data — need at least 100 calls to generate this report"
- Không dùng blur mờ chung chung cho cả 3 trường hợp

---

## Ma trận Ưu tiên (Effort × Impact)

| # | Cải thiện | Effort | Impact | Ưu tiên |
|---|-----------|--------|--------|---------|
| B | Empty states với onboarding checklist | Thấp | Cao | 🔴 P1 |
| D | Map Rank Tracker color-coded grid | Thấp | Cao | 🔴 P1 |
| A | InsightsAI dashboard redesign | Cao | Cao | 🔴 P1 |
| K | Loading/Blur states rõ ràng | Thấp | Cao | 🔴 P1 |
| F | Next Best Actions priority scoring | Trung bình | Cao | 🟡 P2 |
| C | AI Panel collapse-by-default | Thấp | Trung bình | 🟡 P2 |
| E | Reviews Inbox platform filter + sentiment | Thấp | Trung bình | 🟡 P2 |
| H | Interactions Management bulk actions | Trung bình | Trung bình | 🟡 P2 |
| G | Sidebar active state cải thiện | Thấp | Trung bình | 🟡 P2 |
| I | Presence Score tier tooltips | Thấp | Thấp | 🟢 P3 |
| J | Credit counter redesign | Thấp | Thấp | 🟢 P3 |

---

## Tóm tắt vấn đề cốt lõi

**Platform có bộ tính năng rất phong phú nhưng 3 vấn đề cốt lõi cần giải quyết trước:**

1. **Information overload không có hierarchy** — InsightsAI và Next Best Actions hiển thị quá nhiều thông tin đồng đều, user không biết nên làm gì trước.

2. **Empty states không dẫn dắt** — Nhiều module quan trọng (Audience AI, Leads, AI Visibility) hiển thị trạng thái rỗng nhưng thiếu onboarding step-by-step rõ ràng, làm user bỏ cuộc.

3. **Visual feedback thiếu phân cấp** — Map Rank Tracker, Next Best Actions, Reviews Inbox đều cần visual cues mạnh hơn để phân biệt mức độ quan trọng/tốt/xấu của dữ liệu.

Tập trung giải quyết 3 vấn đề này sẽ cải thiện đáng kể **first-time-user experience**, **task completion rate**, và **time-to-value** cho người dùng mới.

---

*Tài liệu này được tạo từ phân tích 21 screenshots chụp ngày 2026-05-19. Cần cập nhật khi có thay đổi giao diện.*
