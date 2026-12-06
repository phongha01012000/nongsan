---
name: "Nông Sản Tú Đức — Design System"
description: "Hệ thống thiết kế mộc mạc, tươi tắn và bền vững cho nền tảng nông sản sạch và dịch vụ nông nghiệp Tây Nguyên & Nam Bộ."
---

## Overview

**Nông Sản Tú Đức** mang hơi thở thiên nhiên, sang trọng và tinh khiết của nông nghiệp bền vững hai miền Tây Nguyên và Nam Bộ. Giao diện kết hợp **Premium Glassmorphism** (bề mặt kính mờ đa tầng, viền sáng tinh tế, độ sâu không gian) với **Modern Nature** (hình ảnh nông trại, vườn cây và thảo mộc riêng biệt cho từng phân khu) cùng **Immersive Scroll Experience** mượt mà.

Phong cách thiết kế giữ trọn bảng màu thương hiệu (`#2D6A4F`, `#52B788`, `#1B4332`, `#F4A261`, `#F9FBF9`) kết hợp lớp nền kính mờ (`backdrop-filter: blur(16px–24px)`), đảm bảo độ tương phản cao giữa chữ và nền trên mọi thiết bị.

## Colors

Bảng màu lấy cảm hứng từ đất đỏ bazan Tây Nguyên, đồi cà phê, vườn cây ăn trái và phù sa miệt vườn Nam Bộ. The color system is designed to support WCAG 2.2 Level AA. All text and interface combinations must be verified against their final rendered backgrounds, particularly when using translucent glass surfaces and photographic backgrounds.

- **Nền chính (`cream-canvas` / `surface`):** Trắng kem tự nhiên `#F9FBF9` giúp ảnh nông sản nổi bật, dịu mắt khi lướt lâu.
- **Màu chủ đạo (`forest-green` & `leaf-green`):** Xanh rừng `#2D6A4F` (chữ trắng `#FFFFFF`) cho nút chính và điều hướng; xanh lá `#52B788` (chữ xanh đậm `#0B291C`, không dùng chữ trắng) cho điểm nhấn và nhãn phụ.
- **Màu chữ (`deep-forest` & `body-slate`):** Xanh đen đậm `#1B4332` cho tiêu đề và nội dung ưu tiên; xám đậm `#374151` cho mô tả và thông tin phụ.
- **Màu nút hành động (`cta-amber`):** Cam vàng ấm `#F4A261` kết hợp chữ xanh đen đậm `#1B4332` (`on-cta-amber`) dành riêng cho hành động chuyển đổi và mua sắm; không dùng cho văn bản thường hoặc nền mảng lớn.
- **Màu trạng thái & cảnh báo:** Thành công dùng `#2D6A4F`; cảnh báo ở chế độ sáng dùng `#D97706` cho biểu tượng/chỉ báo trang trí và `#B45309` cho chữ cảnh báo (không dùng `#D97706` làm chữ cảnh báo nhỏ trên nền Cream Canvas `#F9FBF9`); ở chế độ tối dùng `#FBBF24` cho cả biểu tượng và chữ cảnh báo.
- **Tương phản Glassmorphism:** Thẻ kính chứa nội dung dùng độ đục đủ cao hoặc lớp phủ chuyển sắc nền để hỗ trợ độ tương phản chữ trên ảnh chụp; chế độ tối dùng nền xanh đen sâu `#111814` thay vì đen thuần `#000000`.

```yaml
colors:
  cream-canvas: "#F9FBF9"
  forest-green: "#2D6A4F"
  leaf-green: "#52B788"
  deep-forest: "#1B4332"
  body-slate: "#374151"
  cta-amber: "#F4A261"
  on-cta-amber: "#1B4332"
  on-leaf-green: "#0B291C"
  success: "#2D6A4F"
  warning:
    light:
      icon: "#D97706"
      text: "#B45309"
    dark:
      icon: "#FBBF24"
      text: "#FBBF24"
  light:
    primary: "#2D6A4F"
    on-primary: "#FFFFFF"
    primary-container: "#52B788"
    on-primary-container: "#0B291C"
    secondary: "#52B788"
    on-secondary: "#0B291C"
    secondary-container: "#D8F3DC"
    on-secondary-container: "#1B4332"
    tertiary: "#F4A261"
    on-tertiary: "#1B4332"
    tertiary-container: "#FFE8D6"
    on-tertiary-container: "#4E2600"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F9FBF9"
    on-background: "#1B4332"
    surface: "#F9FBF9"
    surface-dim: "#E4ECE6"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F1F6F2"
    surface-container: "#E8F0EA"
    surface-container-high: "#DCE7DF"
    surface-container-highest: "#D0DDD4"
    on-surface: "#1B4332"
    surface-variant: "#DBE5DD"
    on-surface-variant: "#374151"
    outline: "#6B7280"
    outline-variant: "#C7D6CB"
    focus-ring: "#2D6A4F"
  dark:
    primary: "#95D4B3"
    on-primary: "#003824"
    primary-container: "#2D6A4F"
    on-primary-container: "#D8F3DC"
    secondary: "#75DAA8"
    on-secondary: "#003823"
    secondary-container: "#1B4332"
    on-secondary-container: "#D8F3DC"
    tertiary: "#F4A261"
    on-tertiary: "#1B4332"
    tertiary-container: "#6F3800"
    on-tertiary-container: "#FFDCC4"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#111814"
    on-background: "#E8F0EA"
    surface: "#111814"
    surface-dim: "#0B100D"
    surface-bright: "#243029"
    surface-container-lowest: "#0A0E0C"
    surface-container-low: "#16201B"
    surface-container: "#1C2822"
    surface-container-high: "#25342C"
    surface-container-highest: "#2F4037"
    on-surface: "#E8F0EA"
    surface-variant: "#2A3830"
    on-surface-variant: "#BFC9C1"
    outline: "#8A938C"
    outline-variant: "#37473E"
    focus-ring: "#95D4B3"
```

## Typography

Hệ thống chữ kết hợp **Crimson Pro** (serif ấm áp, giàu tính biên tập cho tiêu đề lớn và câu chuyện nông trại), **Commissioner** (sans-serif hiện đại, tròn nét, hỗ trợ đầy đủ dấu tiếng Việt ở kích thước nhỏ) và **Spline Sans Mono** (cho mã vùng trồng, giá VNĐ `tabular-nums` và định lượng).

```yaml
typography:
  display-lg:
    fontFamily: "Crimson Pro"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 60px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Crimson Pro"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Crimson Pro"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Commissioner"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Commissioner"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Commissioner"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Commissioner"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Bố cục sử dụng kiến trúc **Fixed-Maximum-Width (`1280px`)** căn giữa trên màn hình lớn và tự động co giãn **Fluid Grid** trên thiết bị nhỏ, giữ khoảng thở hào phóng, phân cấp nội dung rõ ràng và nhịp điệu thị giác tự nhiên:

- **Container & Lề trang:** Chiều rộng nội dung tối đa `1280px` (`centered: true`); ảnh nền toàn chiều rộng hiển thị độc lập phía sau container. Lề trang thống nhất: `16px` (mobile), `24px` (tablet & desktop), `32px` (wide `>= 1280px`).
- **Hệ thống lưới (Grid):** Mobile `4` cột (gutter `16px`), Tablet `8` cột (gutter `20px`), Desktop & Wide `12` cột (gutter `24px`). Lưới sản phẩm thích ứng: `1` cột (`320–359px`), `2` cột (`360–767px`, gap `12px`), `2–3` cột (tablet), `3–4` cột (desktop/wide).
- **Thang khoảng cách (`8px` base, bước `4px`):** `gutter-xs: 4px`, `gutter-sm: 8px`, `gutter-md: 16px`, `gutter-lg: 24px`, `gutter-xl: 32px`. Khoảng cách giữa các phần lớn (`section`): `40px` (mobile), `48px` (tablet), `64px` (desktop).
- **Căn lề nội dung:** Căn trái cho hầu hết nội dung thông tin; căn giữa cho tiêu đề hero và thông điệp nổi bật; bất đối xứng có kiểm soát cho bố cục ảnh và văn bản biên tập.

```yaml
container:
  max-width: "1280px"
  width: "100%"
  centered: true

grid:
  mobile:
    columns: 4
    gutter: "16px"
  tablet:
    columns: 8
    gutter: "20px"
  desktop:
    columns: 12
    gutter: "24px"
  wide:
    columns: 12
    gutter: "24px"
    max-width: "1280px"

spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  section-mobile: 40px
  section-tablet: 48px
  section-desktop: 64px
  page-margin: 24px
  page-margin-mobile: 16px
  page-margin-tablet: 24px
  page-margin-desktop: 24px
  page-margin-wide: 32px
```

## Responsive Design

Giao diện được thiết kế có chủ đích cho từng nhóm kích thước màn hình (`320px` đến `1920px+`), không đơn thuần thu nhỏ bản desktop:

- **Breakpoints:** Mobile (`320px–767px`, 4 cột), Tablet (`768px–1023px`, 8 cột), Desktop (`1024px–1279px`, 12 cột), Wide (`1280px+`, 12 cột, max-width `1280px`).
- **Điều hướng & Thành phần:** Desktop dùng thanh điều hướng đầy đủ, lưới sản phẩm 3–4 cột, modal căn giữa; Tablet thu gọn điều hướng, lưới 2–3 cột, bộ lọc gập gọn; Mobile dùng menu drawer/panel, lưới sản phẩm 1 cột (`320–359px`) hoặc 2 cột (`360–767px`, gap `12px`), bottom sheet / drawer cho bộ lọc và modal, form 1 cột, footer xếp dọc.
- **Responsive Glassmorphism:** Desktop giữ nguyên kính đa tầng (`blur(16px–24px)`); Tablet giảm tầng kính chồng lấn; Mobile ưu tiên khả năng đọc bằng cách giảm lớp kính lồng nhau, tăng độ đục bề mặt (`0.86` sáng / `0.88` tối) và hạ `backdrop-filter` xuống `blur(12px)` để đảm bảo hiệu năng và độ tương phản.
- **Ảnh nền thích ứng:** Desktop dùng ảnh ngang toàn cảnh; Tablet căn lại điểm hội tụ (`object-position`); Mobile ưu tiên chủ thể chính và tăng cường lớp phủ chuyển sắc để chữ luôn đạt chuẩn dễ đọc.
- **Tương tác chạm:** Nút và vùng bấm tối thiểu `44 × 44px`, khoảng cách giữa các nút lân cận rõ ràng, không phụ thuộc vào trạng thái hover.

```yaml
breakpoints:
  mobile:
    min: "320px"
    max: "767px"
    columns: 4
    gutter: "16px"
    page-margin: "16px"
  tablet:
    min: "768px"
    max: "1023px"
    columns: 8
    gutter: "20px"
    page-margin: "24px"
  desktop:
    min: "1024px"
    max: "1279px"
    columns: 12
    gutter: "24px"
    page-margin: "24px"
  wide:
    min: "1280px"
    max: "infinity"
    columns: 12
    gutter: "24px"
    page-margin: "32px"
    max-content-width: "1280px"

mobile_product_grid:
  narrow: "320px - 359px (1 column)"
  standard: "360px - 767px (2 columns)"
  gap: "12px"
```

## Glassmorphism, Elevation & Depth

Sử dụng **Premium Layered Glassmorphism** trên nền ảnh thiên nhiên với 4 cấp độ bề mặt kính rõ ràng (cân bằng giữa độ sâu không gian và khả năng đọc):
- **Level 1 — Subtle Glass (`.glass-card-subtle`, `.glass-header`):** Dùng cho thanh điều hướng nổi, nút tiện ích, badge nguồn gốc (`rgba(255, 255, 255, 0.55)`, `blur(16px)`, viền `rgba(255, 255, 255, 0.45)`, bóng nhẹ `0 2px 8px rgba(27, 67, 50, 0.06)`).
- **Level 2 — Standard Glass (`.glass-card`):** Dùng cho thẻ sản phẩm, thẻ dịch vụ, thẻ đánh giá, khung nội dung (`rgba(255, 255, 255, 0.78)`, `blur(20px)`, viền `rgba(255, 255, 255, 0.55)`, ánh sáng viền trên `rgba(255, 255, 255, 0.65)`).
- **Level 3 — Elevated Glass (`.glass-modal`):** Dùng cho hộp thoại modal, ngăn kéo giỏ hàng, bảng thanh toán (`rgba(255, 255, 255, 0.88)`, `blur(24px)`, viền `rgba(255, 255, 255, 0.65)`, bóng nổi `0 16px 40px rgba(27, 67, 50, 0.14)`).
- **Level 4 — Dark Glass (`html.dark`):** Kính khói xanh rừng (`rgba(17, 24, 20, 0.58)` cho subtle, `rgba(22, 32, 27, 0.82)` cho standard, `rgba(28, 40, 34, 0.92)` cho elevated) với viền trắng mờ `0.12–0.18`, tuyệt đối không dùng kính trắng hay đen thuần `#000000`.
- **Fallback:** Khi `backdrop-filter` không được hỗ trợ, chuyển sang nền bán đặc giữ nguyên bảng màu và tương phản chữ.

```yaml
glass:
  light:
    subtle:
      background: "rgba(255, 255, 255, 0.55)"
      blur: "16px"
      border: "rgba(255, 255, 255, 0.45)"
      highlight: "rgba(255, 255, 255, 0.70)"
    standard:
      background: "rgba(255, 255, 255, 0.78)"
      blur: "20px"
      border: "rgba(255, 255, 255, 0.55)"
      highlight: "rgba(255, 255, 255, 0.65)"
    elevated:
      background: "rgba(255, 255, 255, 0.88)"
      blur: "24px"
      border: "rgba(255, 255, 255, 0.65)"
      highlight: "rgba(255, 255, 255, 0.80)"
  dark:
    subtle:
      background: "rgba(17, 24, 20, 0.58)"
      blur: "16px"
      border: "rgba(255, 255, 255, 0.12)"
      highlight: "rgba(255, 255, 255, 0.08)"
    standard:
      background: "rgba(22, 32, 27, 0.82)"
      blur: "20px"
      border: "rgba(255, 255, 255, 0.14)"
      highlight: "rgba(255, 255, 255, 0.10)"
    elevated:
      background: "rgba(28, 40, 34, 0.92)"
      blur: "24px"
      border: "rgba(255, 255, 255, 0.18)"
      highlight: "rgba(255, 255, 255, 0.12)"

elevation:
  flat:
    light: "none"
    dark: "none"
  subtle:
    light: "0 2px 8px rgba(27, 67, 50, 0.06)"
    dark: "0 2px 8px rgba(0, 0, 0, 0.18)"
  floating:
    light: "0 8px 24px rgba(27, 67, 50, 0.10)"
    dark: "0 8px 24px rgba(0, 0, 0, 0.24)"
  elevated:
    light: "0 16px 40px rgba(27, 67, 50, 0.14)"
    dark: "0 16px 40px rgba(0, 0, 0, 0.34)"
```

## Shapes

Ngôn ngữ hình khối bo tròn mềm mại, thân thiện như đường nét tự nhiên của lá và trái cây. Nút bấm và thẻ sử dụng bo góc `12px–16px`, riêng các thẻ cam kết, nhãn nguồn gốc (badge) và thanh tìm kiếm dùng bo tròn `full` (`9999px`) hoặc `lg` (`16px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Hệ thống chuyển động tạo trải nghiệm cuộn nhập vai mượt mà, giàu chiều sâu điện ảnh nhưng luôn tôn trọng khả năng đọc, hiệu năng và khả năng tiếp cận:
- **Triết lý 4 trụ cột:** Mượt mà (*Smoothness*), Chiều sâu (*Depth*), Kể chuyện tuần tự (*Storytelling*), và Phản hồi tự nhiên (*Responsiveness*). Tránh nảy quá mức, parallax gắt hay scroll-jacking.
- **Immersive Section Reveal:** Dùng `IntersectionObserver` kích hoạt hiệu ứng vào khung hình (`opacity: 0 -> 1`, `translateY(24px -> 0)`, `600ms cubic-bezier(0.22, 1, 0.36, 1)`) với độ trễ tuần tự (`100ms`) theo thứ tự: tiêu đề -> mô tả -> ảnh chính -> thẻ nội dung -> nút CTA.
- **Section Exit tinh tế:** Khi cuộn qua, nội dung chính giữ nguyên hiển thị (`opacity: 1`) để người dùng không bao giờ bị mất chữ khi cuộn lên/xuống; chỉ lớp ảnh nền và lớp phủ chuyển sắc dịu nhẹ.
- **Tab & Navigation Active:** Dùng `font-weight: 700` kèm nền kính sáng nhẹ và focus ring rõ ràng; tuyệt đối không dùng gạch chân (`underline` / `border-bottom`).
- **Responsive & Reduced Motion:** Mobile giảm cường độ parallax và rút ngắn thời gian chuyển tiếp. Khi `prefers-reduced-motion: reduce` bật:
  - Tắt hiệu ứng parallax không thiết yếu và các biến đổi kích hoạt khi cuộn (scroll-triggered transforms).
  - Giảm hoặc loại bỏ hiệu ứng xuất hiện tuần tự (staggered animations).
  - Giữ toàn bộ nội dung quan trọng hiển thị ngay lập tức, đồng thời bảo toàn chỉ báo focus bàn phím và phản hồi trạng thái tương tác thiết yếu (không tắt bừa bãi mọi transition/transform nếu làm mất phản hồi tương tác).

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
  section-enter:
    duration: 600ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  section-exit:
    duration: 250ms
    delay: 0ms
    timingFunction: ease-out
  content-enter:
    duration: 400ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  stagger:
    duration: 350ms
    delay: 100ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  component-hover:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
```

## Voice & Content Strategy

- **Giọng văn:** Chân thành, mộc mạc, am hiểu nông nghiệp và minh bạch nguồn gốc.
- **Nhãn nút hành động:** Dùng động từ rõ nghĩa như "Thêm vào giỏ", "Đặt lịch tư vấn", "Khám phá nông sản", "Gửi đơn qua Zalo".
- **Định dạng số liệu:** Giá bán hiển thị theo chuẩn Việt Nam (ví dụ: `145.000đ / kg`, `280.000đ / chai 500ml`) với `tabular-nums`.
- **Cảnh báo đồ uống có cồn:** Các sản phẩm rượu thảo mộc / rượu truyền thống luôn gắn nhãn lưu ý rõ ràng: `"Dành cho người trên 18 tuổi"`.

## Background Image & Visual Asset System

Nhiếp ảnh là trụ cột kể chuyện của **Nông Sản Tú Đức**, kết hợp ba hướng thị giác đồng nhất về ánh sáng tự nhiên và cân bằng màu sắc: **Cinematic Nature** (cảnh quan nông nghiệp rộng lớn, ánh sáng ban mai/giờ vàng), **Documentary Agricultural** (nông dân Việt Nam thật, canh tác & thu hoạch), và **Premium Editorial Product** (cận cảnh nông sản tươi, hạt cà phê, thảo mộc rõ nét).

- **Bản sắc 2 vùng nguyên liệu:** *Tây Nguyên* (đồi cà phê, đất đỏ bazan, sương sớm, xanh rừng sâu & nâu đất ấm) và *Nam Bộ* (vườn cây ăn trái nhiệt đới, sông nước phù sa, ánh nắng chan hòa). Không đánh tráo hình ảnh giữa hai vùng.
- **Kiến trúc 4 lớp:** Layer 1 (Ảnh nền độc lập từng phân khu) -> Layer 2 (Lớp phủ chuyển sắc giữ tương phản) -> Layer 3 (Bề mặt kính mờ Glassmorphism) -> Layer 4 (Nội dung tiền cảnh). Ảnh sản phẩm bên trong thẻ giữ nguyên độ sắc nét, không phủ blur hay trong suốt quá mức lên ảnh sản phẩm.
- **Phân bổ định hướng ảnh theo phân khu:**
  - **Hero:** Cinematic Central Highlands coffee plantation landscape with natural morning light.
  - **Featured Products:** Individual high-quality images for each agricultural product.
  - **Regional Agriculture:** Authentic Central Highlands and Southern Vietnamese landscapes.
  - **Farming Story:** Vietnamese farmers and realistic agricultural activities.
  - **Agricultural Services:** Professional agricultural consulting and farming activities.
  - **Sustainability:** Green landscapes, soil, water, and agricultural ecosystems.
  - **Testimonials:** Minimal neutral background prioritizing readable content.
  - **Final CTA:** Emotionally engaging natural landscape photography.
  - **Footer:** Deep Forest Green `#1B4332` or a subtle natural texture.
  - *Lưu ý:* All image descriptions are visual direction and image-generation references. They are not references to existing asset filenames or confirmed image files.
- **Chỉnh màu & Tính chân thực:** Xanh thực vật tự nhiên, nắng ấm, tông đất chân thực; tránh HDR giả, teal-orange gắt hay làm tối quá mức. Không gắn nhãn chứng nhận hay nguồn gốc sai sự thật.
- **Khả năng tiếp cận & Hiệu năng:** Đầy đủ `alt` mô tả cho ảnh thông tin (`aria-hidden="true"` cho nền trang trí), không nhúng chữ quan trọng vào ảnh nền, ưu tiên ảnh hero (`fetchpriority="high"`) và `loading="lazy"` cho ảnh ngoài khung nhìn đầu.

```yaml
image_aspect_ratios:
  hero:
    desktop: "16:9 or wider"
    mobile: "4:5 or 3:4"
  section_background:
    desktop: "16:9"
    mobile: "4:5"
  editorial_image:
    landscape: "3:2"
    portrait: "4:5"
  product_card:
    standard: "1:1"
    editorial: "4:5"
  product_gallery:
    primary: "1:1"
    secondary: "4:5"
  profile_and_testimonial:
    portrait: "1:1 or 4:5"

image_overlays:
  hero_dark: "left-to-right Deep Forest gradient for light hero typography"
  hero_bottom: "top-to-bottom gradient for bottom-positioned content"
  light_glass: "soft cream/white gradient supporting frosted glass over nature photography"
  dark_glass: "deep smoked forest-green gradient for dark glass surfaces"
  section_transition: "soft edge blend between adjacent section backgrounds"

visual_assets:
  hero:
    - central_highlands
    - southern_vietnam
    - agricultural_landscapes
  regional:
    - coffee_plantations
    - tropical_orchards
    - farming_communities
    - rural_landscapes
  agriculture:
    - cultivation
    - harvesting
    - processing
    - sustainable_farming
  products:
    - coffee
    - fruits
    - cashew
    - macadamia
    - pepper
    - honey
    - herbs
    - regional_specialties
  lifestyle:
    - farmers
    - agricultural_consulting
    - farming_activities
  supporting:
    - botanical_textures
    - natural_patterns
    - soil_and_leaves
```

## Accessibility & Interaction States

Giao diện **Nông Sản Tú Đức** hướng tới chuẩn **WCAG 2.2 Level AA** trên mọi trang và thiết bị, đảm bảo mọi trạng thái tương tác đều rõ ràng, dự đoán được và không bị ảnh hưởng bởi hiệu ứng kính mờ:

- **Vùng chạm & Bàn phím:** Kích thước nút và điều khiển tương tác tối thiểu `44 × 44px`; hỗ trợ điều hướng Tab theo thứ tự hợp lý, Enter/Space để kích hoạt, Escape để đóng modal/drawer (và trả focus về nút mở). Mọi phần tử tương tác đều có focus ring `2px` (`#2D6A4F` sáng / `#95D4B3` tối, `offset: 2px`) nổi bật trên nền kính mờ.
- **Trạng thái toàn cục:** Đầy đủ trạng thái *Default*, *Hover*, *Focus*, *Active/Pressed*, *Selected* (kết hợp độ đậm chữ + màu nhấn, không chỉ dựa vào màu), *Disabled* (giảm nhấn, không hover/pressed), *Loading* (giữ nguyên kích thước nút, chống bấm trùng), *Error*, *Success*, và *Empty* (luôn kèm hướng dẫn hành động tiếp theo).
- **Biểu mẫu & Xác thực:** Luôn có nhãn `<label>` hiển thị rõ (không dùng placeholder thay thế nhãn), giữ lại dữ liệu người dùng đã nhập khi có lỗi, thông báo tiếng Việt cụ thể gần trường nhập (ví dụ: `"Vui lòng nhập họ và tên."`, `"Số điện thoại không đúng định dạng."`, `"Vui lòng nhập địa chỉ giao hàng."`, `"Gửi yêu cầu thành công."`).
- **Thông báo & Trạng thái trống:** Toast/Alert luôn kết hợp biểu tượng và văn bản rõ nghĩa (`"Đã thêm sản phẩm vào giỏ hàng."`, `"Giỏ hàng của bạn đang trống."`); không tự động ẩn thông báo lỗi quan trọng trước khi người dùng kịp đọc.

```yaml
interaction:
  focus:
    ring-width: "2px"
    ring-offset: "2px"
    light-color: "#2D6A4F"
    dark-color: "#95D4B3"
  touch-target:
    minimum-width: "44px"
    minimum-height: "44px"
  border:
    default: "1px"
    focus: "2px"
    error: "1px"
  transition:
    fast: "150ms"
    standard: "180ms"
    surface: "250ms"
  feedback:
    success: "#2D6A4F"
    error: "#BA1A1A"
    warning-light: "#B45309"
    warning-dark: "#FBBF24"
```

## Component & Page Pattern System

Hệ thống thành phần và mẫu trang của **Nông Sản Tú Đức** xây dựng kiến trúc giao diện tái sử dụng đồng bộ trên toàn bộ website, tuân thủ chặt chẽ bảng màu thương hiệu, hệ chữ, thang khoảng cách 8px, bề mặt kính mờ 4 tầng, chuyển động và chuẩn tiếp cận WCAG 2.2 AA.

### 1. Kiến trúc 7 nhóm thành phần (Component Architecture)

- **01 — Navigation:** Desktop Header, Sticky Glass Navbar, Mobile Navigation, Mobile Menu Drawer, Mega Menu, Breadcrumb, Search Bar, Footer Navigation, Floating Contact Navigation.
- **02 — Product:** Product Card, Featured Product Card, Compact Product Card, Product Gallery, Product Badge, Product Price, Product Rating, Product Origin Badge, Product Filter, Product Sorting, Product Detail Information, Related Product Card.
- **03 — Content:** Hero Section, Section Header (tùy chọn eyebrow + heading + mô tả + action), Feature Card, Service Card, Story Card, Editorial Image Card, Statistics Card, Testimonial Card, Image Gallery, Category Card, Promotional Banner, Call-to-Action Panel.
- **04 — E-commerce:** Shopping Cart Item, Quantity Selector, Cart Summary, Order Summary, Checkout Form, Customer Information Panel, Delivery Information Panel, Payment Method Selector, Order Status, Order Confirmation.
- **05 — Agricultural:** Farm Origin Card (chỉ dùng thông tin địa lý/mùa vụ đã xác thực), Product Traceability Card, Harvest Information Panel, Farming Process Card, Certification Display, Farmer Profile, Agricultural Region Card, Sustainable Farming Feature, Production Information Panel.
- **06 — Form & Feedback:** Text Input, Search Input, Textarea, Select, Checkbox, Radio Button, Date Selector, Modal Dialog, Drawer, Toast Notification, Alert Banner, Loading Indicator, Skeleton Loader, Empty State, Error State, Success State.
- **07 — Utility:** Horizontal Tabs, Filter Chips, Pagination, Tooltip, Back-to-Top Button, Floating Action Button, Social Media Links, Icon Button, Divider, Status Badge.

### 2. Biến thể chuẩn & Quy tắc tái sử dụng

- **Button Variants:** Primary (`#2D6A4F`), Secondary (nền kính nhẹ, chữ `#2D6A4F`), Tertiary, CTA Amber (`#F4A261` / chữ `#1B4332`), Ghost, Outline, Icon Button, Button with Icon.
- **Card Variants:** Standard Glass Card, Elevated Glass Card, Interactive Card, Editorial Card, Product Card (ảnh, tên, xuất xứ xác thực, giá & đơn vị, badge, nút mua), Feature Card, Service Card, Information Card.
- **Navigation & Content Variants:** Desktop / Sticky / Compact / Mobile / Mobile Drawer; Centered Section Header, Left-Aligned Editorial Header, Image-and-Text Split, Full-Width Hero, Split Hero, Feature Grid.
- **Quy tắc nhất quán:** Dùng lại cùng cấu trúc hình học, tỷ lệ khoảng cách và trạng thái tương tác trên mọi trang; không thiết kế lại thành phần chỉ cho một trang đơn lẻ nếu không có lý do chức năng rõ ràng.

### 3. Hệ thống mẫu trang (Page Pattern System)

- **Trang chủ (Homepage):** Immersive Hero -> Danh mục nông sản -> Sản phẩm nổi bật -> Nông nghiệp vùng miền -> Câu chuyện nông trại -> Dịch vụ nông nghiệp -> Phát triển bền vững -> Đánh giá khách hàng -> Final CTA -> Footer.
- **Danh sách sản phẩm:** Category Hero -> Breadcrumb -> Tab danh mục -> Tìm kiếm & Lọc -> Sắp xếp -> Lưới sản phẩm thích ứng -> Phân trang / Xem thêm -> Footer.
- **Chi tiết sản phẩm:** Breadcrumb -> Thư viện ảnh -> Thông tin sản phẩm -> Giá & định lượng -> Bộ chọn số lượng -> Thêm vào giỏ -> Mô tả & Thông số -> Nguồn gốc & Truy xuất -> Sản phẩm liên quan.
- **Dịch vụ nông nghiệp:** Service Hero -> Tổng quan -> Danh sách dịch vụ -> Quy trình 3 bước -> Lợi ích -> Thông tin kỹ thuật -> Đánh giá -> CTA đặt lịch tư vấn.
- **Giới thiệu (About):** Brand Story Hero -> Giới thiệu -> Sứ mệnh & Giá trị -> Bản sắc Tây Nguyên & Nam Bộ -> Nông dân & Cộng đồng -> Triết lý nguồn gốc -> Cam kết bền vững -> Final CTA.
- **Liên hệ (Contact):** Contact Hero -> Thông tin liên hệ -> Form tư vấn -> Địa điểm -> Kênh liên hệ -> FAQ -> Footer.
- **Giỏ hàng & Thanh toán:** Cart Header -> Danh sách sản phẩm & Số lượng -> Tóm tắt đơn hàng -> Thông tin người nhận & Giao hàng -> Phương thức thanh toán -> Xác nhận đơn & Trạng thái thành công.

## Performance, SEO, Content Strategy & Final Quality Assurance

Thiết kế **Nông Sản Tú Đức** kết hợp chất lượng thị giác cao cấp với hiệu năng thực tế, khả năng tìm kiếm tự nhiên (SEO), tính minh bạch nội dung và tiêu chuẩn bàn giao lập trình:

### 1. Hiệu năng & Core Web Vitals
- **Mục tiêu đo lường (p75 thực tế khi triển khai frontend):** `LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.1`.
- **Tối ưu hình ảnh & Kính mờ:** Ưu tiên tải ảnh Hero (`fetchpriority="high"`), `loading="lazy"` cho ảnh ngoài khung nhìn đầu, giữ tỷ lệ khung hình cố định để chống giật bố cục (CLS); trên mobile giảm lớp kính chồng lấn và hạ blur xuống `12px`, chỉ animate `opacity` và `transform`.

### 2. Cấu trúc SEO & Dữ liệu có cấu trúc (Structured Data Readiness)
- **Phân cấp tiêu đề & URL:** Mỗi trang có đúng 1 `<h1>` chính, theo sau là `<h2>`/`<h3>` đúng thứ bậc; URL tiếng Việt dễ đọc (`/san-pham`, `/san-pham/ca-phe-tay-nguyen`, `/dich-vu`, `/ve-chung-toi`, `/nguon-goc-nong-san`, `/lien-he`, `/gio-hang`, `/thanh-toan`), kèm Breadcrumb rõ ràng trên trang con.
- **Metadata & Schema:** Chuẩn bị Title & Meta Description riêng cho từng trang (ví dụ: `Nông Sản Tú Đức | Nông Sản Sạch Tây Nguyên & Nam Bộ`) và sẵn sàng Schema (`Organization`, `WebSite`, `BreadcrumbList`, `Product`, `Offer`, `LocalBusiness`, `Article`) phản ánh chính xác giá bán, tồn kho và đánh giá thực tế.

### 3. Tiêu chuẩn thông tin sản phẩm, Minh bạch nông sản & Bản địa hóa
- **Thông tin sản phẩm bắt buộc:** Tên sản phẩm, hình ảnh đại diện rõ nét, danh mục, giá bán (`tabular-nums`), đơn vị đo lường, mô tả, thông số, xuất xứ đã xác thực, tình trạng còn hàng, quy cách đóng gói và chứng nhận (nếu đã xác thực). Không hiển thị giảm giá ảo hay đếm ngược khan hiếm giả tạo.
- **Minh bạch nguồn gốc & Truy xuất:** Phân biệt rõ thông tin đã xác thực với mô tả chung hoặc ảnh minh họa đại diện. Không bịa đặt tên nông trại, địa điểm sản xuất, danh tính nông dân, tổ chức chứng nhận, ngày thu hoạch hay kết quả kiểm nghiệm. Với sản phẩm có cồn, tuân thủ nhãn `"Dành cho người trên 18 tuổi"` và không đưa ra công dụng y tế chưa kiểm chứng (xem tóm tắt giọng văn tại `## Voice & Content Strategy`).
- **Bản địa hóa tiếng Việt:** Bảo toàn đầy đủ dấu tiếng Việt, cấu trúc câu tự nhiên, viết hoa nhất quán, tránh lạm dụng chữ in hoa và kiểm tra hiển thị dấu trên `Crimson Pro`, `Commissioner`, `Spline Sans Mono`.

### 4. Tiêu chuẩn bàn giao & Kiểm duyệt cuối (Final QA Checklist)
- Đồng nhất thương hiệu **Nông Sản Tú Đức**, bảng màu, hệ chữ (`Crimson Pro`, `Commissioner`, `Spline Sans Mono`), thang khoảng cách 8px, bề mặt kính mờ 4 cấp độ và hệ thống định hướng ảnh 2 vùng.
- Không tràn ngang, không cắt chữ, không chồng lấn trên `320px–1920px+`; đầy đủ trạng thái tương tác, `44 × 44px` touch target, focus ring `2px` và tuân thủ `prefers-reduced-motion`.
- Sẵn sàng bàn giao lập trình frontend gồm: bản thiết kế các trang đã duyệt, mẫu thành phần tái sử dụng, token màu/chữ/khoảng cách/chuyển động, quy tắc ảnh, yêu cầu tiếp cận WCAG 2.2 AA và cấu trúc SEO/metadata.

## Component Design Reference

All components are defined as reusable visual design patterns within Google Stitch.

This Design System serves as the single source of truth for component appearance, layout, typography, spacing, colors, Glassmorphism, and interaction states.

No HTML component files or frontend implementations are required during the Google Stitch design phase.

All website pages must reuse the approved visual patterns to maintain consistent branding and user experience.
