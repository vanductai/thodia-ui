# Thodia — Design System & Decisions

> Danh bạ thương hiệu & uy tín cho sales agents và locations. Multi-sided platform: customers · agents · merchants. Tuân thủ 100% Google Local SEO schema.

Bản này là **source of truth** cho design decisions của project. Khi sửa code, đối chiếu lại đây — và update file này khi quyết định thay đổi.

---

## 1. Bối cảnh & người dùng

**Đa ngành** (general directory) — BĐS, Bảo hiểm, F&B, Tài chính, Giáo dục, Spa…

**3 đối tượng chính** (multi-sided):
- **Customers** — tìm agent / location / sản phẩm / brand uy tín
- **Sales agents** — xây personal brand, lead-gen, hồ sơ uy tín
- **Merchants** — quản lý mạng lưới brands · locations · agents · đơn hàng · leads

**Ngôn ngữ:** Tiếng Việt 100%.

---

## 2. Mô hình entity & quan hệ

```
Merchant ──┬─→ 0+ Brand
           └─→ 0+ Location (có thể thuộc brand hoặc không)

Brand   ───→ 0+ Location
         └─→ 0+ Product

Location ──→ thuộc 0-1 Brand
         └─→ 0+ Agent thường trực

Agent   ───→ thuộc 0-N Location (= 0 → freelance)
         └─→ phụ trách 0+ Product

Product ───→ thuộc 0-1 Brand
         └─→ phụ trách bởi 1+ Agent
         └─→ gắn vào 0-1 Location

Review  ───→ về 1 Agent hoặc 1 Location · KHÁCH THẬT bắt buộc
Order   ───→ Product × Agent × (Location hoặc null) × Customer
Lead    ───→ Contact form entry, gắn nguồn (profile agent / location / product / brand hub)
```

**Edge cases được hỗ trợ:**
- Agent freelance (locationsCount = 0) — không cố định địa điểm
- Product chưa thuộc brand — "chính chủ" / standalone
- Location không thuộc brand — independent business
- Brand không có agent — chỉ bán qua location

---

## 3. Compliance Local SEO (Google)

Mọi profile (Agent, Location, Brand) **bắt buộc** có đủ:

| Trường | Schema field | Hiển thị |
|---|---|---|
| Tên đầy đủ | `name` | Hero title |
| Loại hình | `@type` (Person · LocalBusiness) | Tag header |
| Địa chỉ chính xác (NAP) | `address.PostalAddress` | Sidebar/Info tab |
| Tọa độ GPS | `geo.GeoCoordinates` | Map section |
| Điện thoại | `telephone` | Contact |
| Email | `email` | Contact |
| Website | `url` | Contact |
| Giờ mở cửa | `openingHoursSpecification` | Hours block (7 ngày) |
| Danh mục chính + phụ | `category`, `additionalType` | Pill list |
| Thuộc tính | `amenityFeature` | Pill list |
| Đánh giá tổng hợp | `aggregateRating` | Hero KPI |
| Đánh giá đơn lẻ | `review` × N | Reviews tab |
| Sản phẩm | `makesOffer` | Products tab |
| Ngôn ngữ phục vụ | `knowsLanguage` | Pill |
| Chứng chỉ | `hasCredential` | Verified list |
| Liên kết MXH | `sameAs[]` | Footer |

Mỗi profile có **tab "Local SEO" / "Thông tin"** phô bày toàn bộ schema fields dưới dạng key-value (JSON-LD friendly). Status badges: `JSON-LD valid` · `Rich Results eligible` · `Crawled Nh ago`.

---

## 4. Aesthetic — 3 directions

Đây là 3 hướng vẫn giữ lại trên canvas để so sánh. **Direction chính được dùng là A.**

### A · Thodia Registry (chính)
- **Device:** Desktop + Mobile companion
- **Tone:** Minimal, professional, list-first, schema-heavy
- **Reference:** Stripe Dashboard · Linear · Notion
- **Phù hợp với:** B2B users, merchants, power users, hồ sơ chính thức

### B · Thodia Local (reference)
- **Device:** Mobile-first
- **Tone:** Warm, social, map-first
- **Reference:** Airbnb · Google Maps · Foody

### C · Thodia Editorial (reference)
- **Device:** Desktop
- **Tone:** Magazine, trust-heavy, long-form
- **Reference:** NYT Magazine · Stripe Press · Substack

---

## 5. Design tokens (Option A — chính)

### Colors

```
Background    #F5F5F4   (stone-100 — chính)
Surface       #FFFFFF
Border        #E7E5E4   (stone-200)
Border strong #D6D3D1   (stone-300)
Text          #1C1917   (stone-900)
Text 2        #57534E   (stone-600)
Text 3        #A8A29E   (stone-400)

Accent        #1E40AF   (blue-800)
Accent soft   #EFF6FF   (blue-50)

Success/green #15803D   (emerald-700)  · soft #F0FDF4
Warning/amber #D97706                  · soft #FEF3C7
Danger/rose   #9F1239
Brand purple  #5B21B6                  · soft #F5F3FF
```

**Brand colors (mỗi merchant tự định nghĩa):**
- Nhà Tốt (BĐS) — `#1E5A8A`
- Bảo An (Bảo hiểm) — `#0A6C4A`
- Hương Việt (F&B) — `#B8451E`
- An Phú (Tài chính) — `#3A2E6C`

### Typography

| Role | Font | Note |
|---|---|---|
| Body & UI | **Inter** | Web safe fallback: system-ui |
| VN body | **Be Vietnam Pro** | Khi cần dấu tiếng Việt chuẩn |
| Mono / IDs / codes | **JetBrains Mono** | IDs, schema keys, timestamps, status |

Scale:
- 11px — meta, badges, small mono labels
- 13px — body default
- 14–15px — emphasis body
- 18–22px — H2/H3 (-0.3 letter-spacing)
- 24–28px — H1 (-0.4 to -0.6 letter-spacing, weight 700)

### Spacing

- Tight (4·6·8) — bên trong card, between siblings
- Default (12·16·20) — card padding, section internal
- Loose (24·28·32) — between sections, large cards

### Radius

- 3–4 — badges, mono chips
- 5–6 — inputs, small buttons
- 8 — cards, list rows
- 10–12 — hero cards
- 100 — pills

### Shadows

Hover only — không dùng resting shadow:
- `0 2px 8px rgba(0,0,0,.04)` — hover state
- `0 1px 3px rgba(0,0,0,.08), 0 4px 16px rgba(0,0,0,.06)` — artboard frame

---

## 6. Component patterns (Option A)

### Badge variants
`kyc` (blue) · `license` (purple) · `top` (amber) · `verified` (green) · `neutral` (stone)

Dùng cho: KYC status, license number, top-agent năm, verified merchant, response %.

### Verified dot
14×14 blue circle với checkmark — hiển thị bên cạnh tên agent/location đã xác minh đầy đủ.

### Star ratings
12px amber (#F59E0B), 5 sao filled/outlined. Luôn đi kèm con số `fmtRating(n)` và `(reviewCount)`.

### KPI tile
- Mono uppercase label (10–11px, letter-spacing 0.6)
- Big value (20–28px, -0.4 letter-spacing)
- Optional delta (mono, green/rose)
- Sub-label (11px stone-400)

### Schema row
Grid `200px 1fr` — key in accent blue mono · value in stone-900. Alternating row background.

### Row card (list row)
- Avatar block (52×52, rounded 8, brand color background)
- Title + verified dot + mono ID
- Subtitle (title · brand link)
- Specialty pills (stone-50 bg)
- Meta row (location · response · years)
- Right column: rating + badge stack

---

## 7. Layouts

### Desktop search (1280×860)
- Top nav (56px) · logo · screen tabs · search bar · user
- Left sidebar (248px) · filters (category · city · rating · verified · **brand**)
- Main: entity tabs strip · header (sort/view toggle) · scrollable list

### Desktop profile (1280×860)
- Breadcrumb bar
- Hero card: avatar · title block · CTA stack · KPI strip
- Tabs (Overview · Products · Reviews · Schema)
- 2-col body: content + sticky right sidebar (contact · brand · trust)

### Desktop merchant (1280×860)
- Workspace header + 6-tab nav: **Tổng quan · Đơn hàng · Inbox · Sản phẩm · Agents · Locations**

### Mobile (390×780)
- Status bar (36px) · top bar (48px) · content · bottom tabbar (60px)
- Bottom tabbar: Tra cứu · Profile · Workspace · Tôi
- Filter drawer (expand từ search bar)
- Card list dày đặc, vuốt dọc

---

## 8. Files

```
Thodia.html                — entry, loads React + scripts
design-canvas.jsx          — DesignCanvas/DCSection/DCArtboard (starter)
thodia-shared.jsx          — BRANDS, AGENTS, LOCATIONS, REVIEWS, fmtRating/fmtNum
thodia-data-extra.jsx      — PRODUCTS_EXT, ORDERS, CONTACTS, status maps
option-a-registry.jsx      — Option A desktop: nav, search, agent profile, merchant
option-a-extras.jsx        — Products/Locations/Brands results + Orders + Inbox panels
option-a-mobile.jsx        — Option A mobile shell + screens
option-b-local.jsx         — Option B reference (mobile, warm, map-first)
option-c-editorial.jsx     — Option C reference (desktop, magazine)
thodia-app.jsx             — design canvas wiring + brief card
```

**Quy ước token sharing:** mỗi option có `X_TOKENS` riêng tránh collision. Option A expose `A_TOKENS, AStars, ABadge, ACard, ACheck, ADashKpi` qua `window` để các file phụ (option-a-extras, option-a-mobile) dùng chung.

---

## 9. Decisions log

| Ngày | Quyết định | Lý do |
|---|---|---|
| 15/05/2026 | Chọn Option A làm direction chính | Phù hợp B2B + power users; schema-heavy là lợi thế cạnh tranh; trust-first |
| 15/05/2026 | Giữ B và C trên canvas | Reference cho ideas (warm/map từ B, editorial pull-quote từ C có thể remix vào A sau) |
| 15/05/2026 | Search entity-typed (Agents/Products/Locations/Brands) | Multi-sided platform cần 4 entry point bình đẳng, không ép user đi qua 1 mặt |
| 15/05/2026 | Brand filter checkbox + "Chưa thuộc brand" | Support edge case freelance products & standalone locations |
| 15/05/2026 | Merchant 6 tabs riêng (không gộp) | Mỗi tab = một use case riêng (Orders ≠ Inbox ≠ Locations); gộp sẽ làm UI loãng |
| 15/05/2026 | Mobile dùng cùng aesthetic A | Một design system, hai layouts — tránh user phải học lại |

---

## 10. Open questions

- **Dark mode** — có cần không? (chưa thiết kế)
- **Q&A entity** — Google Local SEO có Q&A; chưa thêm vào model
- **Posts entity** — như Google Posts; merchant đăng updates
- **Reviews moderation** — flow merchant respond + report fake
- **Onboarding** — agent self-onboarding flow chưa thiết kế
- **Customer dashboard** — saved agents/locations, lịch sử contact (chưa)
- **Pricing / billing** — merchant subscription, chưa scope
- **API key & developer docs** — public API cho schema export?

---

_Last updated: 15/05/2026 · Update file này mỗi khi đưa ra quyết định mới._
