# My Symposium App — Intro + Login/OTP spec manifest

Figma file `KGAuBOEz1vBCq0AN6LjaSa`. Every frame is **412 x 917** with background `#F7F7F7` and Persian RTL text.
All coordinates are frame px as (x, y, w, h), with x measured from the **left** edge.
"centered" means horizontally centered in 412 (x = (412 − w) / 2).

---

## 1. Shared tokens

### Font
- Family: **"Yekan Bakh FaNum"** (not IRANYekanX). Weights used: Regular 400, SemiBold 600, Bold 700. It uses FaNum, so Latin digits render as Persian digits.
- Every text style uses **line-height 1.8** (unitless) and **letter-spacing 0**.
- Status bar text uses "IRArshia" Regular 14px. It is a system-style font; any sans font at 14px is fine.

| Token | Spec |
|---|---|
| Heading/H3/SemiBold | 24 / 600 (OTP digits) |
| Heading/H4/Bold | 20 / 700 (screen titles) |
| Heading/H5/Bold | 18 / 700 |
| Body/LG/SemiBold | 16 / 600 (descriptions) |
| Caption/XL/SemiBold | 16 / 600 (button labels) |
| Caption/LG/SemiBold | 14 / 600 (toasts) |
| Caption/MD/SemiBold | 12 / 600 (timer and edit links) |
| Caption/MD/Regular | 12 / 400 (terms, helper/error text, placeholder) |
| Splash version text | 14 / 400, line-height 20px |

### Colors
| Name | Hex |
|---|---|
| Primary/700 | `#0E549C` |
| Primary link variant (terms link, CTA-enabled frame only) | `#0040C1` |
| Active dot inner | `#1347AE` · ring `#C9E0F7` |
| Inactive dot | `#D8D8D8` |
| white (page bg) | `#F7F7F7` · button-white `#FFFFFF` |
| Gray/300 | `#D0D5DD` (borders, disabled button) |
| Gray/500 | `#667085` (the OTP frames name this token `#667685`, apparently a typo; both read the same) |
| Gray/600 | `#475467` |
| Gray/700 | `#344054` |
| Gray/800 | `#1D2939` |
| Neutral/Gray-7 | `#ADADAD` (checkbox border) |
| Placeholder | `#909090` |
| Error/600 | `#D92D20` · error glow `rgba(225,58,53,0.1)` |
| Success/700 | `#027A48` |
| Status bar gray | `#717171`; weak signal bars `#BEBEBE` |

### Shadows
- **Sahdow-Button/MD**: `0 2px 4px 0 rgba(0,0,0,0.05)` (all buttons).
- **Shadow/xs**: `0 1px 2px 0 rgba(16,24,40,0.05)`. The phone input uses it as `drop-shadow(0 1px 1px rgba(16,24,40,.05))`.

### Page edge gradients
Every screen except Splash and Onboarding has two full-width bands:
- **Top band:** (0, 0, 412, 206), `linear-gradient(to bottom, C@0.05 → C@0)`.
- **Bottom band:** (0, 868, 412, 49), `linear-gradient(to bottom, C@0 → C@X)`.

Values of C and X per screen:
- **Update screens:** C = `rgb(14,84,156)`. Top band starts at 0.05; bottom band ends at **0.10**.
- **Login screens and OTP empty/filled:** C = `rgb(14,84,156)`. Both bands use 0.05.
- **OTP success:** C = `rgb(3,152,85)` (green). Both bands use 0.05.
- **OTP error:** C = `rgb(255,10,6)` (red). Both bands use **0.04**.

### Status bar (every frame)
- Box: (24, 16, 364, 12), clipped. Internal positions are relative to this box.
- Time `13:36`: x 1, 14px `#717171`, on the left.
- `sb-wifi.svg`: left 81.04%, top 16.67%, right 15.66%, bottom 8.33%. That is about x 295, w 12, h 9.
- Signal bars 1: x 309, 7 x 9. Four 1px-wide bars at x 0/2/4/6 with heights 2/4/7/9, bottom-aligned. The tallest three are `#BEBEBE`; the shortest is `#717171`.
- Signal bars 2: x 318, same layout, all `#717171`.
- `100%`: x 326, 14px `#717171`.
- Battery: x 356, 7 x 11. Body (0, 1, 7, 10) `#717171` with radius 0.39. Nub (1, 0, 5, 1).
- There is **no home indicator** in any frame.

### Buttons
All buttons are 316 x 48 at x 48, with radius 6, shadow Button/MD and label Caption/XL/SemiBold 16/600 centered.

| State | Fill | Border | Label |
|---|---|---|---|
| Primary / enabled | `#0E549C` | none | `#FFFFFF` |
| Disabled | `#D0D5DD` | none | `#FFFFFF` |
| Secondary (outline) | `#F7F7F7` | 0.5px `#0E549C` | `#0E549C` |
| Onboarding "next" | `#0E549C` | 1px `#0E549C` | `#FFFFFF` |

The onboarding "next" button is 129 x 42 at (259, 807).
The icon button (download) holds a 24px icon and the label in a row with gap 8. The group is centered, and the icon sits visually to the **right** of the label.

### Phone input
- Outer box: (48, 521, 316, 46). Fill `#F7F7F7`, border 1px `#D0D5DD`, radius 8, Shadow/xs.
  - **Add-on (left part):** 77 wide, transparent. Holds `flag-ir.png` at 20 x 20 (inner x 14, y 13). Next to it, `+۹۸` in 16/600 `#667085` at inner x 38, vertically centered.
  - **Text input (right part):** inner x 76, w 239, h 46. Fill `#F7F7F7`, border 1px `#D0D5DD`, radius 0 6 6 0 (right corners only). Text sits at inner x 11 (left-aligned, LTR number).
- **Placeholder:** `۰۰۰ ۰۰۰ ۰۰۰0`, 12/400 `#909090`. Copy it exactly, including the final Latin "0".
- **Filled:** value text 16/600 `#475467`.
- **Error:** text-input border becomes 1px `#D92D20`. Add a 4px glow ring `rgba(225,58,53,0.1)` around the text-input part only, as a box (inner x 72, y −5, 247 x 54) with radius 0 10 10 0. A CSS equivalent is `box-shadow: 0 0 0 4px rgba(225,58,53,.1)`.

### Terms row
- Frame: (46, 583, 318, 22). In the error state it is at y 607.
- Checkbox: 18 x 18 at inner x 300, y 2 (the right end). Border 1px `#ADADAD`, radius 4, empty. It is unchecked in **all** login frames.
- Text: inner x 0, w 296, 12/400 `#667085`, RTL (right-aligned next to the checkbox).
  - Content: `با قوانین و شرایط استفاده از ` + **`سمپوزیوم من`** + ` موافق هستم.`
  - The middle span is 12/600 `#0E549C` (`#0040C1` in the CTA-enabled frame).

### OTP boxes
- Row: 4 boxes of 58 x 58 with gap 24, total width 304. Centered at x 54 (success frame x 55), y 521.
- Each box: radius 6, transparent fill, border 1px.
- Digit: 24/600, centered.
- DOM order is left→right `2 5 1 6`, displayed as `۲ ۵ ۱ ۶`.

| State | Border | Digit color |
|---|---|---|
| empty | `#D0D5DD` | (none) |
| filled | `#0E549C` | `#0E549C` |
| success | `#027A48` | `#027A48` |
| error | `#D92D20` | `#D92D20` |

### Toast
- Box: (48, 737, 316, 36), radius 4.
- Text: 14/600, centered.
- Close icon: 16 x 16 on the right at inner x ≈ 292 (left 92.41%, right 2.53%), vertically centered.

| Variant | Background | Text color | Icon |
|---|---|---|---|
| Success | `rgba(2,122,72,0.06)` | `#027A48` | `ic-close-success.svg` |
| Error | `rgba(217,45,32,0.06)` | `#D92D20` | `ic-close-error.svg` |

### Hero icons (login / OTP)
- Slot: node box 142 x 142 at x 135, y 133 (centered).
- The image overflows the slot. Render it at **281.6 x 281.6** placed at **(65, 63)**, which is the slot inset by −70 px on each side.
- PNGs are exported at 2x (564 px) and include the concentric rings, the glow and a soft halo. The `.svg` versions are also saved, but they use Figma filters (blur/noise), so prefer the PNG.

---

## 2. Splash Screen — 798:6743
- Background `#F7F7F7` with no gradient. Status bar is present.
- `logo.png` (282 x 286 source): 209 x 212, centered at frame center (x 101.5, y 352.5). Uses object-fit cover.
- `loading.svg`: 32 x 32 at (190, 685). It is a spinner ring, so rotate it with CSS.
- Text `نسخه 01.1`: 14/400 `#1D2939`, line-height 20, centered (center x 205.5), y 870. Digits show as Persian.

## 3. Home / auto update — 798:7916 (two buttons)
- Gradients: top band blue 0.05→0; bottom band 0→**0.10**.
- `logo.png`: 163 x 165 at (125, 85).
- Title `به‌روزرسانی`: 20/700 `#1D2939`, centered, y 307.
- Paragraph box (48, 384, 316, 87): 16/600 `#667085`, right-aligned, wraps to 3 lines. It has three runs:
  - `نــسـخـه جــدیــد `
  - **`ســمــپــوزیـوم مــن`** in 16/700 `#475467`
  - ` مـوجـود اســت. بــرای دسـترسی بـه عـمـلـکرد بـهتـر و قـابـلیـت‌هـای جدیدتـر به آخـرین نسـخه به‌روزرسـانی کـنیـد.`
  - The kashida (ـ) characters are intentional. Copy them exactly.
- Subheading `تغییرات نسخه جدید :`: 18/700 `#344054`, right-aligned with its right edge at x 364, y 495.
- Checklist: container (171, 539, 193, 107), right-aligned rows, each row 29px high with item tops 39px apart. Each row is the text (16/600 `#667085`), then gap 10, then the checkbox on the right.
  - y 539: `افزودن رویداد‌های بیشتر`
  - y 578: `رابط کاربری بهینه شده`
  - y 617: `رفع باگ‌های موجود`
  - Checkbox: 16 x 16, fill `#0E549C`, radius 2, with `ic-check-small.svg` (8 x 8, stroke `#F7F7F7`) centered.
- Primary button (48, 737): `دانلود مستقیم` with `ic-download.svg` 24px (fill `#F7F7F7`).
- Secondary outline button (48, 801): `بعداً به‌روزرسانی می‌کنم`.

## 4. Home / auto update force — 798:7889
Identical to section 3, except:
- There is only one button: primary `دانلود مستقیم` + download icon at **(48, 801)**.
- Logo x is 124 (a 0.5px shift; ignore it).

## 5. Onboarding 01–04 — 798:6750 / 7025 / 7307 / 7588
Shared layout:
- No edge gradients. Background `#F7F7F7`. Status bar is present.
- Illustration `onbN-illus.png` (676 x 968 at 2x): render at **338 x 484** at **(37, 0)**.
  - It already includes the arch background: a 338 x 444/452 shape with a straight top and a semicircle bottom, gradient `#E3EDFC` at 0 opacity → `#E3EDFC`, plus a dashed white curve, the phone and the decorations.
  - `onb-back.svg` is the bare arch on its own, for reference only.
- Title: 20/700 `#1D2939`, centered, y 535, height 36.
- Description: box (16, 583, 380, 58), 16/600 `#667085`, center-aligned, 2 lines.
- Page dots: row centered at (184, 694, 44 x 14), gap 3, items vertically centered.
  - Inactive dot: 7 x 7, `#D8D8D8`, fully rounded.
  - Active dot: 14 x 14 circle `#C9E0F7` with an 8 x 8 circle `#1347AE` centered inside.
  - The active dot is **1st from the LEFT on 01, 2nd on 02, 3rd on 03, 4th on 04**. The progression runs left→right even though the UI is RTL.
- Button `بعدی`: (259, 807, 129 x 42), primary, sitting on the right side. All 4 frames use `بعدی`, including 04.
- There is no skip or back button.

| # | Title | Description |
|---|---|---|
| 01 | `ثبت نام در رویداد` | `در اپلیکیشن سمپوزیوم من می‌توانید ثبت نام خود و همکارانتان در رویداد را با چند کلیک ساده انجام دهید.` |
| 02 | `اعلام حضور در رویداد` | `در روز برگزاری رویداد با QR کد درون اپلیکیشن می‌توانید حضور خود را به ثبت برسانید.` |
| 03 | `دسترسی به اطلاعات و محتوای رویداد` | `می‌توانید جزئیات برنامه رویداد، اطلاعات سخنرانان، حامیان و محتوای ارائه‌ها و ورکشاپ‌ها را مشاهده و دانلود کنید.` |
| 04 | `و چندین قابلیت دیگر` | `اطلاع رسانی‌ها و سایر قابلیت‌های ضروری دیگر نیز در اپلیکیشن سمپوزیوم من در اختیار شما خواهد بود.` |

## 6. Login / sign up screens (common)
- Hero: `hero-lock.png` (see hero spec above).
- Title `ورود یا ثبت‌نام`: 20/700 `#1D2939`, centered, y 374.
- Subtitle `لطفا شماره موبایل خود را وارد کنید.`: 16/600 `#667085`, centered, y 420.
- Phone input at y 521.
- Terms row at y 583.
- Button `تایید` at (48, 801).

### 6a. inactive — 798:6532
- Input is empty, showing the placeholder.
- Button is disabled (`#D0D5DD`).

### 6b. Error states — 798:6648
- Input value: `922 607 ` (16/600 `#475467`).
- Text-input border is `#D92D20`, with the 4px red glow.
- Outer input radius in this frame: 6 on the left corners, 8 on the right corners.
- Error text `شماره موبایل وارد شده نادرست است!`: 12/400 `#D92D20`, starts at x 174, y 577, right-aligned to about x 364.
- Terms row moves down to **y 607**.
- Button is disabled.

### 6c. Finished / CTA enabled — 798:6497
- Input value: `922 607 9676` (16/600 `#475467`), normal gray border.
- Terms link color is `#0040C1`.
- Button is enabled (`#0E549C`).
- The checkbox is still drawn **unchecked**, which is a design oddity.

## 7. OTP screens — 1609:2646 empty, 1609:2607 filled, 1649:2800 success, 1649:2836 error
Common to all four:
- Title `ورود یا ثبت‌نام` at y 374.
- Subtitle box (48, 420, 316): 16/600 `#667085`, centered, 2 lines.
  - Line 1: `کد تایید `
  - Line 2: `به شماره موبایل 09226079676 ارسال شد.`
- OTP row at y 521.
- Edit link frame (226, 637, 132 x 22):
  - Text `ویرایش شماره موبایل`: 12/600 `#0E549C`, at inner x 0.
  - `ic-edit.svg` (pen, fill `#0E549C`): 16 x 16 at inner x 116, vertically centered, so it sits on the right of the text.
- Button at (48, 801).

| Frame | Hero | OTP boxes | Timer row (y 601, h 22) | Toast | Button | Gradient |
|---|---|---|---|---|---|---|
| empty 1609:2646 | `hero-mail.png` | empty | countdown (A) | none | disabled | blue |
| filled 1609:2607 | `hero-mail-open.png` (envelope with a message bubble) | filled blue | countdown (A) | none | **enabled** | blue |
| success 1649:2800 | `hero-check.png` (green) | green | countdown (A) | success `شما با موفقیت وارد شدید.` | enabled | green |
| error 1649:2836 | `hero-x.png` (red) | red | resend link (B) | error `کد وارد شده نامعتبر است!` | disabled | red |

Timer row variants:
- **(A) countdown:** frame (215, 601, 143 x 22).
  - `تا دریافت مجدد کد`: 12/600 `#667085`, at inner x 0.
  - `۱:۵۹`: 12/600 `#0E549C`, at inner x 99.
  - `ic-clock.svg`: 16 x 16, stroke `#0E549C`, at inner x 127.
  - Read right→left, the row shows: clock icon, `۱:۵۹`, then the text.
- **(B) resend:** frame (252, 601, 106 x 22).
  - `دریافت مجدد کد`: 12/600 `#0E549C`, right edge at inner x 84.
  - `ic-time-past.svg`: 16 x 16, fill `#0E549C`, at inner x 90.

---

## 8. Asset index (this folder)

| File | Used in | CSS size |
|---|---|---|
| logo.png | Splash (209 x 212 centered); Update screens (163 x 165 at 125,85) | as noted |
| loading.svg | Splash spinner (190,685) | 32 x 32 |
| sb-wifi.svg | Status bar wifi | about 12 x 9 |
| ic-download.svg | Update download button | 24 x 24 |
| ic-check-small.svg | Update checklist checkbox tick | 8 x 8 (inside 16px blue box) |
| onb1-illus.png … onb4-illus.png | Onboarding 01–04 (37,0) | 338 x 484 |
| onb-back.svg | Arch background only (reference; already in the illus PNGs) | 338 x 444 |
| flag-ir.png | Phone input add-on | 20 x 20 |
| hero-lock.png / .svg | Login screens | 281.6 x 281.6 at (65,63) |
| hero-mail.png / .svg | OTP empty | same |
| hero-mail-open.png / .svg | OTP filled | same |
| hero-check.png / .svg | OTP success | same |
| hero-x.png / .svg | OTP error | same |
| ic-edit.svg | OTP "edit number" link (pen) | 16 x 16 |
| ic-clock.svg | OTP countdown | 16 x 16 |
| ic-time-past.svg | OTP error "resend" | 16 x 16 |
| ic-close-success.svg | Success toast close (`#027A48`) | 16 x 16 |
| ic-close-error.svg | Error toast close (`#D92D20`) | 16 x 16 |

Drawn in CSS, so they have no asset files: signal bars, battery, page dots, empty checkbox (terms), the blue checklist box, OTP boxes, inputs, buttons and gradients.
