# Handoff: Thodia — Multi-sided Directory Platform

> Danh bạ thương hiệu & uy tín cho **customers · sales agents · merchants · platform ops**, tuân thủ 100% Google Local-SEO schema. Bộ UI hoàn chỉnh, sẵn sàng đưa vào phase coding.

---

## Overview

Thodia là **multi-sided directory platform** cho thị trường Việt Nam (tất cả copy bằng tiếng Việt), phục vụ 4 đối tượng:

1. **Customer** — tìm agent / location / product / brand uy tín
2. **Sales agent** — xây personal brand, lead-gen, hồ sơ uy tín
3. **Merchant** — quản lý mạng lưới brands · locations · agents · đơn hàng · leads
4. **Platform ops (Thodia staff)** — KYC review, fraud, merchant applications, platform brands

Áp dụng cho **nhiều ngành** (general directory): Bất động sản, Bảo hiểm, F&B, Tài chính, Giáo dục, Spa, Xe cộ, Tech…

Mọi profile (Agent / Location / Brand) **bắt buộc** schema-complete cho Google Local SEO (JSON-LD valid, Rich Results eligible).

---

## About the design files

Các file trong bundle này là **design references created in HTML** — đây là **interactive prototypes** thể hiện look & feel + behavior, **không phải production code để copy trực tiếp**.

Nhiệm vụ của developer là **recreate các HTML designs này** trong codebase đích (Next.js, Vite + React, Remix, Vue, native…) bằng các pattern & component library đã có ở đó. Nếu chưa có codebase, chọn stack phù hợp — gợi ý:

- **Next.js 14+ (App Router) + TypeScript** — SEO yêu cầu SSR/SSG (Local-SEO là core), Next.js là lựa chọn mặc định
- **Tailwind CSS** hoặc CSS Modules — tokens trong README này map thẳng vào `tailwind.config.ts`
- **shadcn/ui** hoặc **Radix UI** cho primitives (Tabs, Dialog, Dropdown, Popover…)
- **TanStack Query** cho server state
- **Zod** + **react-hook-form** cho forms

Các file `.jsx` ở đây dùng **inline JSX qua Babel standalone** + plain React 18 — đây là format prototype, **không phải production setup**. Convert sang TypeScript + module bundler khi implement.

---

## Fidelity

**High-fidelity (hifi).** Mọi mockup đều có:
- Final colors (exact hex)
- Final typography (Inter / Be Vietnam Pro / JetBrains Mono)
- Final spacing scale
- Final copy (tiếng Việt thật, không lorem ipsum)
- Hover/active/focus states ở các trọng yếu (buttons, list rows, tabs)
- Realistic data (agents, brands, locations, products, orders, reviews)

Developer nên recreate **pixel-perfectly** trong codebase đích.

---

## Quick start — chạy prototype

```bash
# Mở Thodia.html bằng browser (cần internet để load Babel + fonts từ CDN)
open Thodia.html
```

Prototype render bằng **DesignCanvas** — toàn bộ ~50 artboards xếp theo zone (A–M), có thể pan/zoom, fullscreen từng artboard.

---

## Design tokens

### Colors

```css
/* Neutrals — stone palette */
--bg:            #F5F5F4;  /* stone-100 — body background */
--surface:       #FFFFFF;
--border:        #E7E5E4;  /* stone-200 — default border */
--border-strong: #D6D3D1;  /* stone-300 — emphasized border */
--text:          #1C1917;  /* stone-900 — primary text */
--text-2:        #57534E;  /* stone-600 — secondary text */
--text-3:        #A8A29E;  /* stone-400 — tertiary / placeholder */

/* Accent — single primary */
--accent:        #1E40AF;  /* blue-800 — primary CTA, links, focus */
--accent-soft:   #EFF6FF;  /* blue-50 — accent backgrounds */

/* Semantic */
--success:       #15803D;  /* emerald-700 */
--success-soft:  #F0FDF4;
--warning:       #D97706;  /* amber-600 */
--warning-soft:  #FEF3C7;
--danger:        #9F1239;  /* rose-800 */
--brand-purple:  #5B21B6;  /* violet-800 — for "license" badges, platform brand markers */
--brand-purple-soft: #F5F3FF;

/* Star rating */
--star:          #F59E0B;  /* amber-500 */
```

**Per-merchant brand colors** (do merchant tự định nghĩa, lưu trong DB):

| Merchant | Industry | Color |
|---|---|---|
| Nhà Tốt | Bất động sản | `#1E5A8A` |
| Bảo An | Bảo hiểm | `#0A6C4A` |
| Hương Việt | F&B | `#B8451E` |
| An Phú | Tài chính | `#3A2E6C` |

Áp dụng làm: avatar background, brand hub header, primary CTA của brand hub. **Không** override accent toàn cục.

### Typography

```css
/* Body & UI — fallback chain */
font-family: "Inter", "Be Vietnam Pro", system-ui, sans-serif;

/* Vietnamese — khi cần dấu chuẩn (body dài, hero titles) */
font-family: "Be Vietnam Pro", "Inter", system-ui, sans-serif;

/* Mono — IDs, schema keys, timestamps, status labels, KPI labels */
font-family: "JetBrains Mono", ui-monospace, Menlo, monospace;
```

Google Fonts URL (đã có trong `Thodia.html`):
```
https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap
```

**Scale (px):**

| Size | Use | Weight | Letter-spacing |
|---|---|---|---|
| 10–11 | Mono labels, badges, meta | 500–600 | +0.6 to +1.5 (uppercase) |
| 12–13 | Body default, captions | 400–500 | 0 |
| 14–15 | Body emphasis, buttons | 500–600 | 0 to -0.1 |
| 18–22 | H2 / H3 | 600–700 | -0.3 |
| 24–28 | H1 | 700 | -0.4 to -0.6 |
| 32+ | Hero (brief, dashboards) | 700 | -0.9 |

### Spacing scale

| Token | px | Use |
|---|---|---|
| tight-1 | 4 | inside-component gaps |
| tight-2 | 6 | tight list rows |
| tight-3 | 8 | small gaps between siblings |
| default-1 | 12 | card padding (small) |
| default-2 | 16 | card padding (default), gap between cards |
| default-3 | 20 | section internal padding |
| loose-1 | 24 | between sections (within page) |
| loose-2 | 28 | large card padding |
| loose-3 | 32 | between major sections |

### Radius

| Token | px | Use |
|---|---|---|
| xs | 3–4 | badges, mono chips |
| sm | 5–6 | inputs, small buttons |
| md | 8 | cards, list rows |
| lg | 10–12 | hero cards, modals |
| pill | 9999 | pills, avatars |

### Shadows

**No resting shadow.** Shadows only appear on hover or for floating frames:

```css
--shadow-hover:    0 2px 8px rgba(0,0,0,.04);
--shadow-frame:    0 1px 3px rgba(0,0,0,.08), 0 4px 16px rgba(0,0,0,.06);  /* artboard / modal */
```

---

## Entity model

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
Q&A     ───→ 1 question targeted Location/Brand · merchant trả lời
Post    ───→ Google-Posts-like updates · owner: merchant hoặc agent
```

**Edge cases (BẮT BUỘC hỗ trợ):**

- Agent freelance (`locationsCount = 0`) — không cố định địa điểm
- Product chưa thuộc brand — "chính chủ" / standalone
- Location không thuộc brand — independent business
- Brand không có agent — chỉ bán qua location

**Account model — 1 user · N workspace:**

- 1 user (email) thuộc về N workspace
- Workspace types: `personal` · `merchant` · `platform`
- Mỗi merchant workspace có thể có **nhiều Agent profile** (vd: 1 profile chuyên căn hộ + 1 profile chuyên cho thuê thương mại trong cùng Nhà Tốt)
- Đơn hàng xuất hiện **đồng thời** ở 2 workspace với KPI khác nhau (agent: hoa hồng / merchant: doanh thu)

---

## Brand ownership — 2 loại (CRITICAL)

| Type | Maintained by | Examples | Rule |
|---|---|---|---|
| **Platform brand** | Thodia | Vinhomes · Apple · Toyota · Samsung | Không thuộc merchant nào. Mọi merchant đều mapping được. Merchant **KHÔNG** tạo brand riêng trùng tên platform brand. |
| **Merchant brand** | Merchant | Nhà Tốt · Hương Việt · Bảo An | 1 merchant duy nhất quản lý. Có thể có sub-brands. |

UI khác biệt: Platform brand hub có badge tím `PLATFORM BRAND · MAINTAINED BY THODIA` + section "Merchants selling this brand". Merchant brand hub có badge xanh `MERCHANT BRAND` + owner info.

---

## Google Local-SEO compliance (CORE FEATURE)

Mọi profile (Agent · Location · Brand) **bắt buộc** có đủ schema fields. Render `<script type="application/ld+json">` ở mỗi profile page, đồng thời expose ở **tab "Thông tin" / "Local SEO"** dưới dạng key-value cho user thấy.

| Trường | Schema field | Hiển thị |
|---|---|---|
| Tên đầy đủ | `name` | Hero title |
| Loại hình | `@type` (Person · LocalBusiness · Organization) | Tag header |
| Địa chỉ NAP | `address.PostalAddress` | Sidebar/Info tab |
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

Status badges trên tab Schema: `JSON-LD valid` · `Rich Results eligible` · `Crawled Nh ago`.

---

## Screens / Zones

Prototype được tổ chức thành **13 zones (A–M)** trên DesignCanvas. Mỗi zone là một feature area; mỗi artboard là một state/breakpoint.

Layout chính: **Desktop 1280×860**, **Mobile 390×780**.

### Zone 0 · Brief & zones map (intro)
- `brief` — Brief card (decisions log, consistency notes)
- `zones-map` — Zone & entity map diagram

### Zone A · Auth (Đăng nhập / Đăng ký)
**Pattern:** Email + OTP 6 số. Email gửi có magic link auto-login (Slack/Notion-style) **hoặc** copy OTP về tab cũ. 1 user · N workspace.

| Artboard | Label | Viewport |
|---|---|---|
| `a-email` | A1 · Nhập email | 1280×860 |
| `a-otp` | A2 · OTP + magic link callout | 1280×860 |
| `a-complete` | A3 · Hoàn tất profile (tên + phone) | 1280×860 |
| `am-auth` | A·m · Mobile auth | 390×780 |

### Zone B · Public search (category-first)
**Pattern:** Category là filter chính (sidebar pills · visible). Entity loại phụ. City dropdown searchable.

| Artboard | Label | Viewport |
|---|---|---|
| `b-search-all` | B1 · Tất cả category | 1280×860 |
| `b-search-vehicle` | B2 · Xe cộ category (active + subcategories) | 1280×860 |
| `bm-mixed` | B·m · Mobile search | 390×780 |

### Zone C · Entity profiles
**Pattern:** Agent (hero v2: cover + 180px avatar + trust badges + social proof + video intro) · Location · Brand · Product · Project.

| Artboard | Label | Viewport |
|---|---|---|
| `c-agent` | C1 · Agent profile (hero v2) | 1280×860 |
| `c-location-bds` | C2 · Location · BĐS | 1280×860 |
| `c-location-fb` | C3 · Location · F&B (có Menu tab) | 1280×860 |
| `c-product` | C4 · Product detail · BĐS (lead-gen CTA) | 1280×860 |
| `c-product-fb` | C4b · Product detail · F&B (Add to cart) | 1280×860 |
| `cm-agent` | C·m1 · Mobile agent | 390×780 |
| `cm-location` | C·m2 · Mobile location | 390×780 |
| `cm-product-fb` | C·m3 · Mobile product F&B (sticky qty + Add) | 390×780 |

### Zone D · Brand · 2 loại ownership
**Pattern:** Platform brand (Vinhomes) Thodia maintain · Merchant brand (Nhà Tốt) riêng. BĐS có Projects tab · BH có Plans comparison.

| Artboard | Label | Viewport |
|---|---|---|
| `d-merchant` | D1 · Merchant brand · Nhà Tốt | 1280×860 |
| `d-platform` | D2 · Platform brand · Vinhomes | 1280×860 |
| `d-bh-plans` | D3 · BH brand · Plans comparison | 1280×860 |

### Zone E · Project (BĐS development)
**Pattern:** Vinhomes Grand Park style · cross-merchant agents · 8 tabs (tổng quan / căn / mặt bằng / tiến độ / tiện ích / agents / reviews / schema).

| Artboard | Label | Viewport |
|---|---|---|
| `e-project-vh` | E1 · Vinhomes Grand Park | 1280×860 |
| `em-project` | E·m · Mobile project | 390×780 |

### Zone F · Onboarding · 1 step
**Pattern:** Cá nhân/Agent: email + tên + phone. Merchant: tên + email + MST. Mọi việc khác làm sau trong Settings. KYC + giấy phép + brand làm sau.

| Artboard | Label | Viewport |
|---|---|---|
| `f-onb-customer` | F1 · Customer/User · 1 step | 1280×860 |
| `f-onb-agent` | F2 · Agent · 1 step (hint: KYC sau) | 1280×860 |
| `f-onb-merchant` | F3 · Merchant · 1 step (GPKD sau) | 1280×860 |

### Zone G · Workspace · Personal
**Pattern:** Notion-style sidebar · saved · history · my agent profiles (multi-merchant).

| Artboard | Label | Viewport |
|---|---|---|
| `g-personal-saved` | G1 · Đã lưu | 1280×860 |
| `g-personal-search` | G2 · Search trong workspace | 1280×860 |
| `g-personal-profiles` | G3 · Agent profiles của tôi | 1280×860 |
| `gm-personal` | G·m · Mobile personal | 390×780 |

### Zone H · Workspace · Merchant
**Pattern:** 9 sections: Tổng quan · Orders · Inbox · Reviews mod · Q&A · Posts · Brands mgmt · Projects · Members.

| Artboard | Label | Viewport |
|---|---|---|
| `h-overview` | H1 · Tổng quan | 1280×860 |
| `h-reviews-mod` | H2 · Reviews moderation | 1280×860 |
| `h-qa` | H3 · Q&A | 1280×860 |
| `h-posts` | H4 · Posts composer | 1280×860 |
| `h-brands` | H5 · Brands quản lý (riêng + platform mapping) | 1280×860 |
| `h-projects` | H6 · Projects (BĐS) | 1280×860 |
| `h-members` | H7 · Members & multi-agent-profile | 1280×860 |
| `hm-merchant` | H·m · Mobile merchant workspace | 390×780 |

### Zone I · Workspace · Platform admin (Thodia ops)
**Pattern:** KYC review · fraud · merchant applications · platform brands · schema health.

| Artboard | Label | Viewport |
|---|---|---|
| `i-apps` | I1 · Applications | 1280×860 |
| `i-kyc` | I2 · KYC queue | 1280×860 |
| `i-fraud` | I3 · Fraud detection | 1280×860 |
| `i-platform-brands` | I4 · Platform brands management | 1280×860 |
| `im-platform` | I·m · Mobile platform ops | 390×780 |

### Zone J · Order · 1 đơn · 2 góc nhìn
**Pattern:** Cùng `ORD-2026-04812` · agent view (Hoa hồng dự kiến ₫78M) vs merchant view (Doanh thu ₫7.8B). Timeline có marker A/M/·.

| Artboard | Label | Viewport |
|---|---|---|
| `j-agent` | J1 · Agent perspective | 1280×860 |
| `j-merchant` | J2 · Merchant perspective | 1280×860 |

### Zone K · Cart & Checkout (sản phẩm vật thể)
**Pattern:** Áp dụng Xe cộ · Tech · F&B delivery. BĐS/BH/TC vẫn dùng contact agent (KHÔNG cart). Top nav có icon 🛒.

| Artboard | Label | Viewport |
|---|---|---|
| `k-cart` | K1 · Cart (mixed: xe + F&B) | 1280×860 |
| `k-checkout` | K2 · Checkout · payment + legal upload | 1280×860 |

### Zone L · Blog & News · 3 owner types
**Pattern:** Platform editorial (Thodia) · Merchant blog · Agent posts. SEO content + category filter.

| Artboard | Label | Viewport |
|---|---|---|
| `l-list` | L1 · Blog list · featured + grid | 1280×860 |
| `l-post` | L2 · Blog post reader | 1280×860 |

### Zone M · Industry-specific tabs · library
**Pattern:** Modular tabs plug vào Brand hub hoặc Location: BĐS Projects · F&B Menu · BH Plans · TC Portfolio · Spa Services · Edu Courses.

| Artboard | Label | Viewport |
|---|---|---|
| `m-tc` | M1 · Tài chính · Portfolio (An Phú) | 1280×860 |
| `m-fnb` | M2 · F&B · Menu + Reservation | 680×860 |
| `m-spa` | M3 · Spa · Service menu | 680×860 |
| `m-edu` | M4 · Education · Course catalog | 680×860 |

---

## Component patterns (reusable)

### Badge variants

```ts
type BadgeKind = 'kyc' | 'license' | 'top' | 'verified' | 'neutral';
```

| Kind | Color | Use |
|---|---|---|
| `kyc` | blue `#1E40AF` on `#EFF6FF` | KYC status verified |
| `license` | purple `#5B21B6` on `#F5F3FF` | License number (Agent BĐS, BH, TC) |
| `top` | amber `#D97706` on `#FEF3C7` | Top-agent năm |
| `verified` | green `#15803D` on `#F0FDF4` | Verified merchant, response % |
| `neutral` | stone `#57534E` on `#F5F5F4` | Default |

Visual: 4–5px radius · 4–8px horizontal padding · 11px JetBrains Mono · uppercase · letter-spacing 0.6.

### Verified dot
14×14 blue `#1E40AF` circle, white checkmark — hiển thị bên cạnh tên agent/location đã xác minh đầy đủ.

### Star ratings
12px amber `#F59E0B` · 5 sao filled/outlined · luôn đi kèm con số `fmtRating(n)` (vd `4.9`) và `(reviewCount)`.

### KPI tile
- Mono uppercase label (10–11px, letter-spacing 0.6, color `--text-3`)
- Big value (20–28px, weight 700, letter-spacing -0.4)
- Optional delta (mono 11px, green `--success` / rose `--danger`)
- Sub-label (11px `--text-3`)

### Schema row
Grid `200px 1fr` — key in `--accent` mono · value in `--text`. Alternating row background (`--surface` / `--bg`).

### Row card (list item)
- Avatar block (52×52 desktop / 44×44 mobile, radius 8, brand color background, initials in white)
- Title + verified dot + mono ID (`#agt-abc12`)
- Subtitle (title · brand link)
- Specialty pills (stone-50 bg, 11px, radius 5)
- Meta row (location · response % · years)
- Right column: rating + badge stack

### Top nav (56px)
Logo (left) · screen tabs · global search bar · 🛒 cart icon · user menu (right). Border-bottom `1px --border`.

### Sidebar filter (248px wide, sticky)
- Category pills (visible, not in dropdown)
- City dropdown (searchable)
- Rating (4+ / 3+ / any)
- Verified toggle
- Brand checkbox list (+ "Chưa thuộc brand" option)

### Bottom tabbar (mobile, 60px)
Tabs: Tra cứu · Profile · Workspace · Tôi. Active tab: blue accent. Icon + label.

### Form inputs
- Height 36–40
- Border 1px `--border`, radius 6
- Focus: border `--accent`, ring `0 0 0 3px rgba(30,64,175,.12)`
- Label 12px mono uppercase, color `--text-2`

### Buttons
| Variant | Background | Text | Border |
|---|---|---|---|
| primary | `#1E40AF` | white | none |
| secondary | white | `#1C1917` | `1px #D6D3D1` |
| ghost | transparent | `#1C1917` | none |
| danger | white | `#9F1239` | `1px #9F1239` |

Height 36 (default) / 32 (small) / 44 (large/mobile). Radius 6. Font Inter 13–14 weight 500.

---

## Layouts (canonical)

### Desktop search (1280×860)
- Top nav (56px)
- Left sidebar (248px) — filters
- Main: entity tabs strip · header (sort/view toggle) · scrollable list

### Desktop profile (Agent / Location / Brand / Product) (1280×860)
- Top nav (56px)
- Breadcrumb bar (40px)
- Hero card: avatar · title block · CTA stack · KPI strip
- Tabs (Overview · Products · Reviews · Schema · …industry-specific)
- 2-col body: content (1fr) + sticky right sidebar (320px: contact · brand · trust)

### Desktop workspace (Merchant / Personal / Platform) (1280×860)
- Workspace switcher (top, 48px)
- Left sidebar (240px) — Notion-style item list
- Main: section content (header + body)

### Mobile (390×780)
- Status bar (36px)
- Top bar (48px)
- Content (scroll)
- Bottom tabbar (60px, fixed)
- Filter drawer (expand từ search bar)

---

## Interactions & behavior

### Auth flow (Zone A)
1. User nhập email → submit
2. Backend gửi email với (a) magic link `?token=…` và (b) OTP 6 số
3. User có **2 cách**:
   - Click magic link trong email → auto-login (new tab)
   - Copy OTP → paste vào tab cũ → verify
4. First-time: hiện step "Hoàn tất profile" (tên + phone)
5. After login: redirect về screen họ đang xem (hoặc Personal workspace nếu fresh)

### Search (Zone B)
- Category sidebar = primary filter, persisted in URL `?category=vehicle&sub=oto-cu`
- Entity tab strip (Agents / Locations / Products / Brands) = secondary filter
- City dropdown searchable
- Vehicle category có sub-categories (Ô tô cũ / Ô tô mới / Xe máy / Phụ tùng)
- Results virtualized > 50 items
- Click row → entity profile (preserve back state)

### Cart (Zone K) — chỉ SP vật thể
- Allowed industries: `vehicle`, `tech`, `fnb-delivery`
- Forbidden: `real-estate`, `insurance`, `finance` → ẩn nút "Add to cart", show "Liên hệ agent"
- Cart icon trong top nav chỉ visible khi có item
- Mixed cart OK (xe + F&B trong cùng đơn)
- Checkout có legal upload (CCCD scan) cho industries cần định danh

### Reviews moderation (Zone H2)
- Merchant không xóa được review tiêu cực — chỉ flag báo cáo (with reason) + reply public
- Auto-flag: dùng từ cấm, đăng nhiều review giống nhau, account < 7 ngày
- Platform ops (Zone I) tier 2: approve/deny merchant flag

### Workspace switching
- Top-left workspace switcher (Notion-style)
- Cmd+K opens command palette across all workspaces user belongs to
- URL pattern: `/w/{workspace-slug}/{item}` (ví dụ `/w/nhatot/orders/ORD-2026-04812`)

### Agent profile multi-merchant
- 1 user có thể có **N agent profile** ở **N merchant**
- Mỗi profile có hồ sơ riêng, KPI riêng, license riêng
- Public sees mỗi profile như 1 entity độc lập (URL: `/agent/{profile-id}`)
- Workspace G3 ("Agent profiles của tôi") list tất cả profiles của user

### Order cross-account (Zone J)
- Cùng `orderId` xuất hiện ở **agent workspace** (KPI: hoa hồng dự kiến) và **merchant workspace** (KPI: doanh thu)
- Timeline events có marker `A` (agent action) · `M` (merchant action) · `·` (system)
- Status transitions: `lead → contacted → quoted → contracted → completed | lost`

### Animations
- Transitions: 150ms ease-out (most), 200ms ease for tabs
- Hover: opacity / background tween 100ms
- Modal: scale 0.96 → 1.0 + opacity 0 → 1, 180ms
- **No** parallax, no scroll-jacking. Respect `prefers-reduced-motion`.

---

## State management

Recommend **TanStack Query** cho server state · **Zustand** hoặc Context cho UI state (current workspace, modal stack, cart).

Key state slices:
- `currentWorkspace` — slug + role + permissions
- `cart` — items[] + industry guard (validate addable)
- `searchFilters` — category + sub + city + rating + verified + brands[] (URL-synced)
- `modalStack` — for nested modals (review report, KYC review)

---

## Data shapes (informal — confirm with backend)

Xem các file `thodia-shared.jsx`, `thodia-data-extra.jsx`, `thodia-data-v2.jsx`, `thodia-data-v4.jsx`, `thodia-qa-posts-data.jsx` để xem mock data đầy đủ. TL;DR:

```ts
type Agent = {
  id: string;
  name: string;
  title: string;
  avatar?: string;            // URL or null → use initials + brandColor bg
  brandColor: string;         // hex
  merchantIds: string[];      // multi-merchant
  locationIds: string[];      // 0 → freelance
  categories: string[];       // ['vehicle','real-estate']
  rating: number;             // 0–5
  reviewCount: number;
  badges: Badge[];            // kyc | license | top | verified
  licenseNumber?: string;
  yearsActive: number;
  responseRate: number;       // 0–100
  responseTime: string;       // "Phản hồi trong 10 phút"
  languages: string[];
  bio: string;
  socialLinks: { type: string; url: string }[];
  schema: SchemaPersonLD;     // JSON-LD
};

type Location = {
  id: string;
  name: string;
  type: 'LocalBusiness' | 'Restaurant' | 'RealEstateAgent' | ...;
  brandId?: string;
  address: { street, ward, district, city, postalCode };
  geo: { lat, lng };
  phone: string;
  email: string;
  url?: string;
  openingHours: OpeningHourSpec[];  // 7 days
  category: string;
  additionalType: string[];
  amenities: string[];
  rating: number;
  reviewCount: number;
  industryTabs: ('menu' | 'plans' | 'services' | 'projects' | 'portfolio' | 'courses')[];
};

type Brand = {
  id: string;
  name: string;
  ownership: 'platform' | 'merchant';
  merchantId?: string;        // null if platform
  industry: string;
  description: string;
  logo?: string;
  brandColor: string;
  locationCount: number;
  agentCount: number;
  productCount: number;
  schema: SchemaOrganizationLD;
};

type Product = {
  id: string;
  name: string;
  brandId?: string;
  category: string;
  price?: number;             // null if "liên hệ"
  currency: 'VND';
  inCart: boolean;            // computed; false for non-cart industries
  cartable: boolean;          // industry allows cart?
  agentIds: string[];
  locationIds: string[];
  images: string[];
  description: string;
};

type Order = {
  id: string;                 // ORD-2026-04812
  customer: { name, phone, email };
  items: OrderItem[];
  agent: { id, name, commission };  // hoa hồng dự kiến
  merchant: { id, name, revenue };  // doanh thu
  status: 'lead'|'contacted'|'quoted'|'contracted'|'completed'|'lost';
  timeline: { ts, actor: 'A'|'M'|'·', message }[];
};
```

---

## Open questions (chưa scope)

- **Dark mode** — chưa thiết kế. Recommend tokens-via-CSS-vars để dễ thêm sau.
- **Pricing / billing** — merchant subscription tier (free / standard / pro)?
- **API & developer docs** — public schema export endpoint cho merchant tự host SEO?
- **Notifications** — email/push pattern (chưa designed; chỉ có Inbox)
- **Reviews moderation deeper flow** — tier 2 escalation (Zone I) chỉ ở mức wireframe
- **i18n** — hiện 100% tiếng Việt. Nếu mở rộng (EN, KO) cần plan strings extraction.

---

## File index (trong bundle này)

### Source HTML / JSX (design references)
- `Thodia.html` — entry, loads React + Babel + all script files
- `design-canvas.jsx` — DesignCanvas / DCSection / DCArtboard (starter component)
- `thodia-app.jsx` — root: wires up DesignCanvas + brief card + zones map + all artboards
- `thodia-shared.jsx` — shared mock data: BRANDS, AGENTS, LOCATIONS, REVIEWS + helpers fmtRating/fmtNum
- `thodia-data-extra.jsx` — PRODUCTS_EXT, ORDERS, CONTACTS, status maps
- `thodia-data-v2.jsx`, `thodia-data-v4.jsx` — additional mock data
- `thodia-qa-posts-data.jsx` — Q&A and Posts mock data

### Option A (chính — design direction được dùng)
- `option-a-cart-context.jsx` — cart provider + reducer
- `option-a-registry.jsx` — desktop shell, top nav, search, agent profile, merchant workspace
- `option-a-extras.jsx` — products/locations/brands results + orders + inbox panels
- `option-a-mobile.jsx` — mobile shell + screens
- `option-a-location.jsx`, `option-a-brand.jsx`, `option-a-product.jsx` — entity profiles
- `option-a-onboarding.jsx`, `option-a-merchant-onboarding.jsx` — onboarding flows
- `option-a-customer.jsx`, `option-a-moderation.jsx` — workspace screens
- `option-a-auth.jsx`, `option-a-auth-v2.jsx` — auth flows (v2 is current)
- `option-a-workspace.jsx`, `option-a-mobile-workspace.jsx` — workspace shells
- `option-a-search-v2.jsx`, `option-a-search-v3.jsx` — search (v3 is current)
- `option-a-project.jsx` — BĐS project screens
- `option-a-industry.jsx` — industry library tabs (Menu, Services, Courses, Plans, Portfolio)
- `option-a-platform-admin.jsx` — platform ops workspace
- `option-a-cross-account.jsx` — order detail (agent vs merchant perspective)
- `option-a-agent-hero-v2.jsx` — agent hero v2 (cover + 180px avatar + trust badges)
- `option-a-blog.jsx` — blog list + reader
- `option-a-cart-checkout.jsx` — cart + checkout
- `option-a-simplifications.jsx` — simplified flows (1-step onboarding, etc.)

### Documentation
- `DESIGN.md` — original Vietnamese design doc (source of truth for decisions log)
- `README.md` — this file (English-friendly handoff, expanded)

---

## Implementation checklist

Khuyến nghị thứ tự build cho developer:

1. **Foundation**
   - [ ] Set up Next.js 14 + TS + Tailwind
   - [ ] Load fonts (Inter, Be Vietnam Pro, JetBrains Mono)
   - [ ] Export design tokens vào `tailwind.config.ts`
   - [ ] Build primitives: `Badge`, `Button`, `Input`, `Star`, `KpiTile`, `SchemaRow`, `RowCard`, `VerifiedDot`
   - [ ] Layout shells: `TopNav`, `Sidebar`, `WorkspaceShell`, `EntityProfileShell`, `MobileShell`

2. **Public site (Zones B, C, D, E, L)**
   - [ ] Search (B1, B2) + mobile
   - [ ] Entity profiles (C1–C4) + mobile — focus on Local-SEO schema rendering
   - [ ] Brand hubs (D1–D3) — handle 2 ownership types
   - [ ] Project pages (E1) — BĐS-specific
   - [ ] Blog (L1, L2)

3. **Auth & onboarding (Zones A, F)**
   - [ ] Email + OTP + magic link
   - [ ] 1-step onboarding per user type

4. **Cart & checkout (Zone K)**
   - [ ] Industry guard for cart eligibility
   - [ ] Mixed cart support
   - [ ] Legal upload for high-stakes industries

5. **Personal workspace (Zone G)**
   - [ ] Saved entities
   - [ ] My agent profiles (multi-merchant)

6. **Merchant workspace (Zone H)**
   - [ ] Overview + Orders + Inbox
   - [ ] Reviews mod + Q&A + Posts
   - [ ] Brands mgmt + Projects + Members

7. **Platform ops (Zone I)**
   - [ ] KYC queue · Fraud · Applications · Platform brands

8. **Cross-cutting**
   - [ ] Order cross-account view (Zone J)
   - [ ] Industry tabs library (Zone M)

---

## Assets

Bundle **không** chứa raster image assets — tất cả mock avatars/covers trong prototype dùng **placeholder rectangles với màu brand + initials**. Khi implement, dùng:

- Real user-uploaded avatars (Cloudinary / S3 + image transform)
- Brand logos: merchant tự upload
- Cover photos: agent/location tự upload, recommend 1920×480 source
- Product images: 1200×900 recommended

Icons trong prototype dùng inline SVG (xem các file `option-a-*.jsx` cho exact paths). Khi implement, recommend **lucide-react** — đa số icons trong design map sang lucide names trực tiếp.

---

_Handoff prepared 17/05/2026 · Source design last updated 16/05/2026._
