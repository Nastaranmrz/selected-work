# Figma spec manifest (file 3WL8XBk0uVkB4ttujg2XJO)

Font everywhere: IRANYekanXFaNum (Regular 400 / Medium 500 / DemiBold 600 / Bold 700), line-height 1.8 unless noted. RTL.
Tokens: Secoundry/50 #FCFCFC, /100 #F1F1F1, /300 #E6E6E6, /400 #CECECF, /500 #9D9D9F, /600 #7F7F81, /700 #535354, /800 #3E3D49, /900 #2A2932.
Primary/600 #DCD8FD, /700 #CBC4FF, /800 #614FEE. Success/600 #039855, Error/600 #D92D20, Button-Color #D9D9D9.
Shadows: Shadow-In `0 2px 5px rgba(90,70,245,.05)`; Shadow-02 `0 2px 10px rgba(90,70,245,.10)`; Shadow `0 4px 10px rgba(0,0,0,.10)`.
Geometry = x,y,w,h inside parent (LTR coords from parent's left edge).

---
## 1. Details page (content-box 747:20379, 1153x1028, at 30,24 in page)
Children: header 20,8,1113x64 · title 976,96,156x32 · subheader 20,146,773x118 · action-inputs 20,284,773x40 · tabletitle 20,348,773x42 · table 20,406,773x176 (rows 48h, gap 16 → y 0/64/128) · user box 813,146,320x852.

### 1.1 Breadcrumb header 747:20584 (1113x64)
- border-bottom 0.5px #7F7F81, no bg.
- Navigation-title at 928,21 (185x22), flex gap 4, row (RTL visual right→left): "مدیریت مشتریان" (12 Reg #7F7F81) · crumb-arrow16.svg (16, stroke #7F7F81) · "اطلاعات مشتری" (12 Reg #3E3D49).
- Left cluster "Frame" 0,12,183x40: name "امیرحسین باقری" (14 Medium #3E3D49) x0; profile 30x30 at 103,5 radius 36 border 0.5 #614FEE, img avatar.png; icon box 40x40 at 143,0 padding 10 → bell-head.svg 20x20; dot-red.svg 6x6 at 21,10 in icon box.

### 1.2 Page title 747:20397 (156x32)
flex gap 14: "اطلاعات مشتری" 18 Bold #2A2932 · arrow-right24.svg 24x24 (fill #3E3D49) on the right side (x132,y4).

### 1.3 Subheader tabs+chips 796:16210 (773x118)
- Tab "سفارشات جاری" (active) 593,0,180x56: border-bottom 2px #614FEE, radius 8 8 0 0; text 16 DemiBold #3E3D49 (right edge at x154); badge 22x22 at 25,17: bg #614FEE, border 1 #614FEE, radius 100, "6" 14 DemiBold #FCFCFC.
- Tab "سوابق فعالیت‌ها" (inactive) 397,0,180x56: flex center, padding 8/10, text 16 Medium #3E3D49, no badge.
- Divider tab-line.svg at y56 full width 773 (1px line; stroke #CECECF).
- Chip "محصولات" (active) 638,80,135x38: bg #CBC4FF, radius 8; text 14 Medium #3E3D49 at x52; count circle 18x18 at 26,10 border 1 #614FEE radius 100, "3" 12 DemiBold #614FEE.
- Chip "خدمات" (inactive) 491,80,135x38: border 1.5 #CBC4FF, radius 8, no bg; text 14 Regular #3E3D49 at x60; count circle 18x18 at 34,10 same as above "3".

### 1.4 Action inputs 796:16224 (773x40)
All: bg #FCFCFC, border 0.5 #CECECF, radius 6, Shadow-In.
- export 0,0,40x40 padding 12 → download.svg 16.
- filter 52,0,40x40 padding 12 → filter.svg 16.
- actioninput 104,0,252x40: arrow-down.svg 16 at 11.5,11.5 (left); "انجام عملیات" 12 Reg #3E3D49 right-aligned, right edge at x239.5 (12px from right).
- searchinput 368,0,405x40: search.svg 15x15 at 11.5,12 (left); placeholder "جست و جو" 12 Reg #9D9D9F right edge at 392.5.

### 1.5 Table title 747:20400 (773x42)
bg #E6E6E6, border 0.5 #CECECF, Shadow-In, no radius.
- checkbox 18x18 at 743,13: bg #FCFCFC border 0.5 #9D9D9F radius 4.
- Columns (flex gap 8: sort.svg 16 + label 14 DemiBold #2A2932), y centered:
  "عنوان سفارش" at x626 (w105) · "قیمت" at x431 (w58) · "تاریخ ثبت" at x245 (w81) · "عملیات" x90 (no icon).
- sort.svg = vuesax/bold/arrow-3 (16x16), sits LEFT of label.

### 1.6 Table row 747:20422 (773x48) — item01/02/03
bg #FCFCFC, border 0.5 #CECECF, Shadow-In.
- checkbox 743,15 18x18 (as above).
- name right-aligned, right edge x731, 14 Medium #535354: rows "گوشی موبایل" / "هندزفری" / "شارژر".
- Column dividers: row-divider.svg vertical 48h at x552, 378, 204 (0.5px #CECECF).
- price group at 423,12: "تومان" 10 Medium #535354 + gap 4 + "1.000.000" 14 DemiBold #535354 (unit visually left of number).
- date "1403/12/05" 14 Medium #535354 at 258,10.
- icon-buttons 28x28, padding 6, radius 30, y10: eye 132 (bg #DCD8FD, eye16.svg) · tick 88 (bg #DCD8FD, tick-green.svg 13x9.4 inside 16 box at inset 22%/9.5%) · close 44 (bg #F2E5E5, close16.svg fill #D92D20).

### 1.7 User info box 750:109321 (320x852)
bg #FCFCFC, radius 20, Shadow-02 (0 2 10 rgba(90,70,245,.1)), overflow clip.
**customer-info** 12,12,296x343: border 0.5 #614FEE radius 10, no fill.
- profile 116,25 64x64: profile-ring64.svg (ring stroke #614FEE, svg box inset -6.25%) + photo 58x58 at 3,3 radius 100 avatar.png + status-dot10.svg 10x10 at 43,54 (#039855 with #FCFCFC stroke).
- name "مهدی بابایی" 16 Bold #2A2932 centered, y102.
- info 12.5,156.5,258x54: 3 columns center-aligned flex-col gap 7: label 12 Reg #3E3D49, value 14 Bold #2A2932.
  Right→left: "کل سفارشات"/"10 عدد" (x195,w63) · "سفارش محصولات"/"8 عدد" (x91,w88) · "سفارش خدمات"/"2 عدد" (x0,w75). Dividers info-divider.svg 32h at x187 & x83, y5.
- icon-box centered at y223.5, flex gap 30, 4 buttons (left→right): messages (34x34 bg #DCD8FD radius 20, messages16.svg) · call (call-btn34.svg = full 34x34 button incl. #DCD8FD circle + phone stroke #2A2932) · notification (34x34, bell16-outline.svg) · edit (36x36 bg #DCD8FD radius 20 padding 10, edit16.svg).
- button 21,286,255x38: bg #614FEE radius 8, drop-shadow 0 4 5 rgba(0,0,0,.1), "مدیریت کیف ‌پول" 14 Bold #FCFCFC.
**chart** 12,365,296x475:
- header (tabletitle) 0,0,296x28: bg #F1F1F1 border 0.5 #CECECF radius 4; title "نمودار فعالیت‌های مشتری" 12 Reg #2A2932 right (right edge 287.5); left at x7.5: "1 سال اخیر" 10 DemiBold #3E3D49, gap 4, then [arrow-down10.svg 10x10 + gap 3 + "انتخاب بازه زمانی" 10 Reg #3E3D49].
- grid chart-grid.svg at 24,77 272x389.
- y-axis labels at 0,75 col flex gap 9, 6px Reg #535354: 2000..100 step 100.
- bars (Chart 24,88 272x378): 8px wide, radius 20, bg #D9D9D9 + inset shadow 0 4 5 rgba(0,0,0,.12); x/top/h: 0/0/378, 24/140/238, 48/103/275, 72/198/180, 96/114/264, 120/64/314, 144/198/180, 168/140/238, 192/81/297, 216/115/263, 240/228/150, 264/185/193.
- month labels y470, 4px Reg #535354, L→R: فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند.

### 1.8 History tab ("سوابق فعالیت‌ها") variant — frame 747:21190
Same header/title/user box. Differences:
- subheader 796:16212: active tab is now "سوابق فعالیت‌ها" (border-b 2px #614FEE, 16 DemiBold); "سفارشات جاری" inactive (16 Medium) but KEEPS badge "6" (22x22 #614FEE). Divider tab-line-b.svg (0.5px).
  Chips have NO count circles: "خرید محصولات" (active, bg #CBC4FF, 14 Medium, x638) · "سفارش خدمات" (inactive, border 1.5 #CBC4FF, 14 Regular, x491). Text centered-ish (right edge at 50%+44.5).
- action-inputs 796:16226: export(0) · filter(52) · searchinput 104,0,669x40 (no "انجام عملیات" select).
- tabletitle 747:21326 at y340: no checkbox, NO border (bg #E6E6E6 + Shadow-In only). Columns: "عنوان سفارش" x656 (sort.svg 16) · "تاریخ خرید" x421 (sort12.svg 12x12, gap 8) · "قیمت" x266 (sort12.svg 12) · "عملیات" x87.
- table at y398, 6 rows (y 0/64/128/192/256/320), names: گوشی موبایل / هندزفری / شارژر / گوشی موبایل / هندزفری / شارژر.
- row 747:21266: no checkbox. name right edge x761 (14 Medium #535354); date "1403/12/05" at x431 (14 Medium); price group at x247: "تومان" 12 Regular + gap 4 + "1.000.000" 14 Medium (#535354); single eye button 28x28 at 88 (bg #DCD8FD radius 30, eye16.svg); dividers row-divider.svg at 552/378/204.
- tablenavigation 750:110281 at 20,980 (308x24): arrow-square-left 24 at x0 (pg-left.svg) · "20" box 24x24 at x32 · "..." at x63 · page boxes 7..1 at x84+ (24x24, gap 4) · arrow-square-right 24 at x284 (pg-right.svg).

---
## 2. Wallet page ("مدیریت کیف‌پول")
### 2.1 Title 747:21822: "مدیریت کیف‌پول" 18 Bold #2A2932 + gap 14 + arrow-right24.svg (24).
### 2.2 Subheader tabs 796:16208 (773 wide)
- Divider tab-line.svg at y53 full width.
- Tabs (padding 12/10, radius 8 8 0 0, 16px #3E3D49): active "سوابق تراکنش‌های مشتری" at x577 (auto width, DemiBold, border-b 2px #614FEE) · "تاریخچه استفاده" x401 w156 (Medium) · "تاریخچه واریز" x225 w156 (Medium).
### 2.3 Table title 747:21903 (20,287,773x42) — same style as 1.5 (bg #E6E6E6), no checkbox.
Columns (sort.svg 16 + gap 8 + 14 DemiBold #2A2932): "نوع تراکنش" x670 · "تاریخ ثبت" x452 · "میزان مبلغ" x266 · "توسط" x74.
### 2.4 Row 747:21826 (table 747:21825 at 20,345; 7 rows 48h, step 64)
bg #FCFCFC border 0.5 #CECECF Shadow-In. Dividers row-divider.svg at x587, 401, 215.
- type cell at 654,9 (107x30) flex justify-end: arrow icon 30x30 box + label 14 Medium #535354.
  - "افزایش اعتبار": up-arrow.svg (13.75x10.5, green #039855, drawn pointing RIGHT → rotate(-90deg) to point UP), glyph box inset top25% bottom29.17% left/right 32.47% of 30px box.
  - "کاهش اعتبار": down-arrow-red.svg (same shape #D92D20; Figma rotates -90 then 180 → net rotate(90deg), points DOWN). frame at 657,9 104x30.
- date "1403/12/05" 14 Medium at x461 (right edge 527).
- amount group at x264: "تومان" 12 Regular + gap 4 + "1.000.000" 14 Medium.
- "توسط" cell at ~x86 (right edge 128): values row1→7: مشتری, فروشنده, مشتری, سیستم, مشتری, فروشنده, مشتری.
- Type per row 1→7: افزایش, افزایش, کاهش, افزایش, افزایش, کاهش, افزایش.
### 2.5 Wallet user box 747:21923 (320 wide, same card style as 1.7: bg #FCFCFC radius 20 Shadow-02)
- profile frame 12,12 (centered) 297x306, border 0.5 #614FEE radius 10.
  - avatar group 115.5,26.5 64x64 (profile-ring64.svg + avatar.png 58 at 3,3 + status-dot10.svg at 42,54).
  - name "مهدی بابایی" 16 Bold #2A2932 centered (top = 50%-49 → ~y104).
  - info 41.5,158.5,233x57: right col (x131,w102): "موجودی فعلی" 14 Regular #3E3D49 centered; value flex gap 4: "تومان" 12 Medium + "1.000.000" 14 Bold, #2A2932. left col (x0,w81): "اعتبار کیف‌پول" 14 Regular #3E3D49 / "1403/05/10" 14 Bold #2A2932. Vertical divider info-divider.svg 32h at center-10.5, y12.
  - icon-box centered at y228.5 gap 30: messages / call-btn34 / bell16-outline / edit (same as 1.7).
### 2.6 Wallet manager form 796:16207 (27,360 in box; 264x421)
- Toggle buttons y0, 123x40, radius 6, padding 8/30, 12px #3E3D49: "افزایش اعتبار" x141 (active: bg #DCD8FD, DemiBold) · "کاهش اعتبار" x2 (border 1 #DCD8FD, Regular).
- Label "میزان مبلغ" 14 Medium #3E3D49 right-aligned y68.
- selectbox 0,99,264x40: border 1 #CECECF radius 8, padding 10/10/9/12, placeholder "مبلغ (تومان)" 12 Regular #9D9D9F right.
- Label "توضیح علت تغییر" 14 Medium #3E3D49 y169.
- textarea 0,200,264x69: border 1 #CECECF radius 8, same padding, placeholder "بنویسید ..." top-right.
- Submit 0,379,264x42: bg #614FEE radius 8, drop-shadow 0 4 5 rgba(0,0,0,.1), "تغییر اعتبار" 14 Bold #FCFCFC.

---
## 3. Popups (all: popup-box 434 wide, bg #FCFCFC, radius 20, overflow clip, centered at x503 in 1440 frame; no shadow in node)
Shared: close icon 24x24 at 24,24 (top-LEFT) — close24.svg (#7F7F81) in edit/delete/change-credit/message; close24-b.svg (#535354) in confirm/success/call.
Title 18 DemiBold #2A2932 at y24 (centered). Buttons h48 radius 8 padding 16/15:
 primary = bg #614FEE border 1 #614FEE, text 14 Bold #FCFCFC; secondary = bg #FCFCFC border 1 #614FEE, text 14 Medium #614FEE.
Two-button rows: secondary at x49 (160w, LEFT), primary at x225 (160w, RIGHT).

### 3.1 Edit customer 910:13156 (434x353)
- Title "ویرایش مشتری".
- input 49,109,336x42 border 1 #CECECF radius 6, placeholder "لقب مشتری را بنویسید" 12 Reg #9D9D9F right (right pad 12).
- select 49,171,336x42 same style; label "سطح مشتری" 12 Reg #3E3D49 right; arrow-down14.svg 14x14 at x12 (left, centered vert).
- Buttons y273: "انصراف" (secondary, left) · "تایید" (primary, right).
### 3.2 Delete customer 910:13185 (434x~327)
- illus-delete.png 96x96 centered at y48 (red trash in circle; PNG export 192px @2x).
- Text "آیا از حذف این مشتری اطمینان دارید؟" 18 DemiBold #3E3D49 centered at y177.
- Buttons y247: LEFT secondary "حذف" · RIGHT primary "انصراف".
### 3.3 Change credit 910:13238 (434x531)
- Title "تغییر اعتبار".
- Toggle y91 (160x46 radius 6 padding 8/30, text 12 #3E3D49): "افزایش اعتبار" x226 active (bg #DCD8FD, DemiBold) · "کاهش اعتبار" x50 (bg #FCFCFC border 1 #DCD8FD, Regular).
- Label "میزان مبلغ" 14 Medium #3E3D49 right edge 385, y175; input 49,212,336x42 border 1 #CECECF radius 6 padding 10/10/9/12, placeholder "مبلغ (تومان)" 12 Reg #9D9D9F.
- Label "توضیح علت تغییر" y274; textarea 49,311,336x83 same style, placeholder "بنویسید ..." top-right.
- Buttons y451: LEFT secondary "حذف" (x50) · RIGHT primary "تغییر اعتبار" (x226).
### 3.4 Confirm credit 910:15142 (434x327)
- illus-question.png 96x96 centered (x≈168) at y48 (purple circle with "?").
- Text "برای تغییر اعتبار مطمئن هستید؟" 18 DemiBold #2A2932 centered y177.
- Buttons y247: LEFT secondary "انصراف" · RIGHT primary "تایید".
### 3.5 Success 910:15096 (434x327)
- illus-success.png 96x96 at 169,48 (green-check style circle).
- Text "تغییر اعتبار شما با موفقیت انجام شد" 18 DemiBold #2A2932 centered y177.
- Single primary button 48,247,337x48 "متوجه شدم".
### 3.6 Message to customer 910:13712 (434x353)
- Title "پیام به مشتری" centered.
- Hint "لطفاً پیام مورد نظر را در کادر زیر بنویسید." 14 Medium #535354, y123 (centered, offset +52 right-ish).
- textinput 49,156,336x42 border 1 #CECECF radius 6 padding 9/12, space-between: LEFT group gap 8: attach-circle24.svg, happyemoji24.svg (24 each); RIGHT: "پیام خود را بنویسید" 12 Reg #9D9D9F followed by caret-line.svg (23h vertical caret line).
- Buttons y273: secondary "انصراف" 100w at x≈49 (text 14 Regular #614FEE) · primary "ارسال" 220w at x≈165.
### 3.7 Call customer 910:14224 (434x353)
- Title "تماس با مشتری" centered.
- Text (2 lines, centered, 14 Medium #7F7F81, lh 1.8) at 59,114 w315: "جهت برقراری ارتباط با مشتری، لطفاً با شماره‌ی زیر تماس" / "حاصل فرمایید."
- Phone box 48,184,337x42: bg #F7F7F7 border 0.5 #CECECF radius 6; "0922 607 9676" 18 Medium #3E3D49 letter-spacing 0.9px centered.
- Primary button 49,273,336x48 "متوجه شدم".

---
## 4. Notifications dropdown 785:15677 (356x434, at 186,84 in 1440 frame → under header bell)
- bg #FCFCFC, radius 10, drop-shadow 0 0 10 rgba(0,0,0,.25).
- Caret notif-caret.svg 18x10 at 18,-10 (white triangle pointing up, on LEFT side).
- Title "اعلان ها" 16 DemiBold #2A2932, right edge 340, y16.
- Filter tabs at 52,53 flex gap 30, 14px: (L→R) "درخواست ها", "سفارشات", "پیام ها" (Regular #535354) · "همه" (active, DemiBold #2A2932) at far right.
- Underline notif-line.svg 324w at 16,82 (1px #CECECF) + notif-line-active.svg 37w at 303,82 (2px #614FEE under "همه").
- Items 16,{102,182,262,342} 324x68: bg #F4F4F4 border 0.5 #CECECF radius 8.
  - icon frame 30x30 at 290,19 (radius 30) → bell-bold22.svg 22x22 (#614FEE) at 4,4.
  - title 14 DemiBold #3E3D49 right edge 284 y8; time "20 ساعت پیش" 12 Reg #7F7F81 y35.
  - link "مشاهده جزئیات" 12 Medium #614FEE at 10,36 (left).
  - Titles: "صورت حساب پرداخت", "درخواست فعالسازی", "پیام جدید از طرف مشتری", "پیام جدید از طرف مشتری".

## 5. Filter panel 785:15732 (1113x74, at 20,210 inside content-box, just under action-inputs)
- bg #FFFFFF, radius 8, drop-shadow 0 0 10 rgba(0,0,0,.15). Caret filter-caret.svg 18x10 at 63,-10 (points up to the filter button).
- selects 248x42 y16, border 1 #CECECF radius 8: "سطح مشتری" at x853 · "وضعیت مشتری" at x585; label 12 Medium #7F7F81 right edge 231; arrow-down14.svg 14 at x16 (left).
- Buttons y16 h42 radius 8 padding 10: "اعمال" 118,160w bg #614FEE text 12 Bold #FCFCFC · "انصراف" 16,90w border 0.5 #614FEE text 12 Medium #614FEE.

---
## 6. Chat page (content-box children: chatbox 747:13262 at 20,210 723x794 · grouplist 747:13313 at 743,210 390x794)
### 6.1 Chat header 747:13291 (0,0,723x55)
bg #E7E7E7, border-bottom 1 #CECECF.
- Right group at 587,4 flex gap 8: text col (w80, right-aligned) "گروه تعمیرات" 14 Medium #3E3D49 / "200 عضو" 12 Reg #7F7F81; avatar placeholder 32x32 bg #F5F5F5 border 0.5 #7F7F81 radius 40 (right).
- Left group at 16,8 gap 8: video24.svg in 40x40 (icon at 8,8; stroke #535354) · chat-more24.svg 24 in 40x40 box padding 10 (stroke #535354).
### 6.2 Pattern background 747:13263 (0,55,723x650): chat-pattern.png (723x650 export, 1x). Use as background-image cover.
### 6.3 Date chip 747:13289 (322,76,80x24): bg #F5F5F5 radius 2 padding 2/8, "4 اسفند" 12 Bold #7F7F81, centered.
### 6.4 Received bubble (LEFT side) 747:13286 (40,118,364x114) / 747:13282 (40,244,364x86)
- bg #F8F8F8, radius 16 (13286) / 12 (13282); padding 12 top, 12 sides, 6 bottom; flex-col gap 18.
- Text 14 Medium #535354 line-height 2, width 340, right-aligned. Time 12 Reg #7F7F81 (e.g. "08:57", "08:58"), right-aligned at bottom.
- Tail bubble-tail-in.svg 25x15 (#F8F8F8), at left -8, top 71 (bottom-left corner), flipped horizontally (Figma: rotate180 + scaleY-1 ⇒ scaleX(-1)).
- Texts: "سلام خریدار عزیز جهت اطلاع خدمتتون خواستم اعلام کنم فروشگاه به دلیل سفر کاری تعطیل می باشد." (08:57) · "سلام خریدار عزیز جهت اطلاع خدمتتون خواستم اعلام کنم" (08:58).
### 6.5 Sent bubble (RIGHT side) 747:13274 (319,350,364x170) / 747:13266 (319,532,364x86)
- bg #CADCF2, radius 16. Text 14 Medium #535354 lh 2, justify, at 12,12 w340.
- Meta at 306,(h-28): "09:20" 12 Reg #7F7F81 + gap 3 + double tick 17x12 (two tick12-read.svg 12x12 at x0 and x6; #7F7F81).
- Tail bubble-tail.svg 25x15 (#CADCF2) at 347,(h-15) → bottom-right corner, sticks out 8px right.
- Texts: "سلام مشتری عزیز، وقتتون بخیر. خواستم به اطلاعتون برسونم که سفارش شما با موفقیت ثبت شده و در حال آماده‌سازیه. به‌زودی براتون ارسال میشه. ممنون از اعتماد و همراهیتون 🌷" · "سلام فروشنده عزیز جهت اطلاع خدمتتون خواستم اعلام کنم".
### 6.6 Composer 747:13303 (0,705,723x89)
bg #E0E0E0, border-top 1 #CECECF, padding 16/24, centered.
- textinput 610x42 (at 56.5,23.5): bg #FCFCFC border 1 #CECECF radius 10 padding 9/12, space-between.
  LEFT gap 8: attach-circle24-chat.svg, happyemoji24-chat.svg (#2A2932). RIGHT gap 10: placeholder "پیام خود را بنویسید" 14 Reg #9D9D9F + caret-line-chat.svg (23h) · send24.svg (bold, #2A2932) rightmost.
### 6.7 List header 747:13410 (0,0,390x55): bg #F7F7F7; checkbox 18x18 at 360,19 (bg #FCFCFC border 0.5 #9D9D9F radius 4); "لیست مکالمات" 14 Medium #3E3D49 right edge 348.
### 6.8 List item 747:13316 (390x85, items at y 55,140,225,...,565)
bg #FCFCFC, border-bottom 0.6 #CECECF.
- checkbox 18 at 360,34.
- avatar placeholder 42x42 at 306,22 (16+290): bg #F1F1F1 border 0.5 #7F7F81 radius 40.
- title block 99,16 197x53: "گروه خدمات" 14 DemiBold #3E3D49 right; preview at y31 flex gap 4 justify-end 12px: "سلام ممنون بابت پیگیری..." (Reg #7F7F81) + "خریدار:" (Medium #535354) at the right.
- left col at 16,14 w28: time "08:22" 12 Reg #7F7F81 top; below either unread badge 20x20 at y38 bg #D92D20 radius 16 "2" 14 Bold #FCFCFC, or read ticks (tick12-read.svg x2, 17x12) at y46. Pattern: items 1,3,5,7 unread "2"; 2,4,6 read.
### 6.9 FAB 747:13314 (24,706 in list, 64x64): bg #614FEE radius 64; edit2-bold24.svg 24 centered (#FCFCFC).

---
## 7. Add group panel (replaces grouplist; 747:13760 / 747:13962 at 743,210 390x794, bg as list = #FCFCFC)
### 7.1 Header 747:13761 (0,0,390x88) bg #FCFCFC
- 246,20 flex gap 14: "افزودن عضو" 16 Bold #2A2932 + arrow-right24-b.svg 24 (#2A2932) at right.
- "مجاز تا 200 عضو" 12 Reg #7F7F81 at 249,53 (under title).
(Step 2 header 855:9781 identical text.)
### 7.2 Step 1 search 747:13801 (24,112,342x34): bg #F1F1F1 border 0.5 #CECECF radius 6 padding 12, space-between; search.svg 15 left; "جست و جو مخاطب ..." 12 Reg #9D9D9F right.
### 7.3 Step 1 box 797:16373 (24,178,342x358)
- Selected chips row y0 h38 radius 38 bg #F1F1F1:
  - chip "امیرحسین باقری" 202,0 w140: name 12 Medium #2A2932; avatar 38x38 (avatar.png, border 1 #2A2932, radius 100) at right (x102).
  - chip "علی طاهری" 79,0 w113: name 12 Medium #2A2932; at right a 38x38 circle bg #614FEE with close20-white.svg 20 centered (remove state).
- Divider list-line342.svg at y54 (342w, 0.5 #CECECF); dividers list-line310.svg (310w) at y133, 208, 283, 358.
- Contact rows (51h, right-aligned, avatar 42x42 avatar.png border 1 #2A2932 radius 100 at the right of the text, gap ~12): name 14 DemiBold #3E3D49; phone "+989226079676" 12 Medium #7F7F81 letter-spacing 0.6 below (y29).
  y70 "امیرحسین باقری" (checked) · y145 "علی طاهری" (checked) · y220 "محمد جواد کریمی" (unchecked) · y295 "علی طاهری" (unchecked). Row's right edge at x310.
- Checkbox 20x20 at x322 (row centre): checked = bg #614FEE border 0.5 #614FEE radius 4 + tick.svg (white) in 16 box; unchecked = bg #FCFCFC border 0.5 #9D9D9F radius 4.
### 7.4 Step 1 next button 747:13815 (24,708,64x64): bg #614FEE radius 64; arrow-right30-white.svg 30 centered.
### 7.5 Step 2 profile photo 747:13966 (142,112,106x106): bg #F1F1F1 border 0.5 #CECECF radius 90; camera30.svg 30 centered (glyph inset 12.5%/8.33%, #2A2932); plus12.svg 12 at 31.5,35.5.
### 7.6 Step 2 name input 747:13969 (24,242,358x43): bg #F1F1F1 border 0.5 #CECECF radius 6 padding 9/10, placeholder "نام گروه را بنویسید" 14 Reg #9D9D9F right.
### 7.7 Step 2 box 797:16375 (24,310,342x195)
- "5 عضو" 16 Bold #614FEE right (y0). Divider list-line342.svg at y43; list-line310.svg at y120, 195.
- Rows: y57 "امیرحسین باقری", y132 "علی طاهری" (both checked, same row style as 7.3).
### 7.8 Step 2 confirm button 747:13963 (24,705,64x64): bg #614FEE radius 64; tick30-white.svg (glyph in 30 box, inset 22%/9.5%).

---
## 8. Collapsed sidebar 855:10071 (86x1076, at x1354 in 1440 frame = right edge), bg #080330
(Built by shifting the expanded menu -118px left and clipping; only icons visible.)
- Expand toggle 0,42 24x33 (radius 0 10 10 0): side-open-arrow-left.svg 24 at y4 (#FCFCFC, vuesax/bold/arrow-left).
- Mini logo box 25,40 37x56: logo ≈30x29 at 3.5,3.4 built from side-logo-mini-1.svg + side-logo-mini-2.svg (Layer_1 rotated -90.25° & flipped in Figma; glyph parts inset: part1 -0.03%/22.21%/30.58%/-0.01%, part2 30.55%/-0.01%/0.01%/22.21%); divider side-line-mini.svg 37w at y56 (0.5 #FCFCFC).
- Icon column (all 20x20, x = 36): home y230.5 (side-home.svg) · edit y289.5 (side-edit.svg) · customers y348.5 (side-user2.svg = linear profile-2user, #FCFCFC) · team y407.5 (side-team.svg) · shop y466.5 (side-shop.svg) · category y525.5 (side-category.svg) · messages ACTIVE 24x24 at 32,582.5 (side-messages-bold.svg #614FEE) · notification y643.5 (side-notification.svg) · account y702.5 (side-user.svg).
- Active pill: bg #F1F1F1, x-163..70 (visible 0..70), y567 h55, radius 0 100 100 0. Concave corner pieces side-active-curve.svg 31x42 (#F1F1F1) at x0: y567 (flipped vertically) and y622.
- Bottom: settings 20 at 36,970.5 (side-setting.svg) · logout 20 at 36,1029.5 (side-logout.svg).
- Texts exist but are off-canvas (not visible): "سلام!" etc.

---
## 9. Login / signup (1440x1076 frame; left half form, right half background)
### 9.1 Right background 753:10154 (730,0,710x1076): bg-login.png (1420x2152 @2x export of whole frame, logo included). Logo group at 242,434 (226x208); logo-big.png = logo 753:10156 alone (341x329 @2x → 170.4x164 at 1x), at 33.26,0 inside that group.
### 9.2 OTP box common (805:109597 etc., 390 wide, at 170,340; height 396)
- Title (y0, right-aligned) 20 Bold #2A2932: "کد تایید را وارد کنید".
- Sub-text (y76, right, 2 lines) 18 Medium #535354: "کد تایید " / "به شماره موبایل 09226079676 پیامک شد."
- OTP inputs at 20,172 (350 wide) flex gap 20: 5 boxes 54x54, no bg, border-bottom 1px only. Digit 24 Bold #3E3D49 centered, top 5.
- Timer row centered y256 gap 6: "مانده تا دریافت مجدد کد" 16 Regular #3E3D49 + "01:20" 18 Medium #3E3D49 (timer on the left).
- Button 0,336,390x60: bg #614FEE radius 10 drop-shadow 0 4 5 rgba(0,0,0,.1), "تایید" 18 Bold #FCFCFC.
- States:
  - empty 805:109597: box border #9D9D9F, no digits.
  - filled 805:109611: border #614FEE, digits (L→R) 2 5 1 6 8.
  - error 805:109630: border #D92D20, digits 2 5 1 6 8; title replaced by "کد وارد شده نامعتبر است!" 20 Bold #D92D20, horizontally CENTERED (right edge at 303); NO sub-text.
  - locked 805:109648: borders #9D9D9F empty; title "تعداد کد وارد شده بیش از حد مجاز است!" 20 Bold #2A2932 CENTERED (right edge 364); centered sub "لطفا چند دقیقه دیگر امتحان کنید." 18 Medium #535354 (y≈44); instead of timer: "ارسال مجدد کد" 16 Medium #9D9D9F centered (y≈256); button disabled bg #E6E6E6, text #9D9D9F, shadow 0 4 2.5 rgba(0,0,0,.05).
### 9.3 Signup box 805:109660 (390x474 at 170,340)
- Title "ثبت نام" 20 Bold #2A2932 right, y0. Sub (y76, 2 lines) 18 Medium #535354: "سلام! " / "لطفا اطلاعات زیر را تکمیل کنید."
- input-name 0,172,390x54: border 1 #CECECF radius 10; icon user 20x20 at 358,17 (user20-head.svg 7.78x7.78 at inset top5.56% left30.78%; user20-body.svg 14.63x8.89 at top50% left13.63%; stroke #7F7F81); placeholder "نام و نام‌خانوادگی" 16 Reg #7F7F81 right edge 349; red "*" 14 Reg #D92D20 at x236,y7 (left of placeholder, superscript).
- input-email 0,250,390x54: border 1 #CECECF radius 8; sms20.svg 20 at 358,17 (#7F7F81); placeholder "ایمیل" 16 Reg #7F7F81 right edge 349.
- Button 0,414,390x60 same as OTP "تایید".

---
## 10. Asset index (new files from this pass; native SVG colors in brackets)
Lines/dividers: tab-line.svg (773w, 1px #CECECF) · tab-line-b.svg (0.5px variant) · row-divider.svg (48h vertical) · info-divider.svg (32h vertical) · list-line310.svg / list-line342.svg · notif-line.svg / notif-line-active.svg [#614FEE, 2px] · caret-line.svg [#3E3D49] / caret-line-chat.svg [#2A2932] (23h text caret) · side-line-mini.svg.
Icons 10–16: arrow-down10.svg · arrow-down14.svg [#3E3D49] · sort12.svg · close16.svg [#D92D20] · messages16.svg [#2A2932] · bell16-outline.svg [#2A2932] · crumb-arrow16.svg [#7F7F81] · tick-green.svg [#039855] · tick12-read.svg [#7F7F81] · plus12.svg.
Icons 20–30: sms20.svg · user20-head.svg + user20-body.svg · close20-white.svg · bell-bold22.svg [#614FEE] · arrow-right24.svg [#3E3D49] · arrow-right24-b.svg [#2A2932] · close24.svg [#7F7F81] · close24-b.svg [#535354] · attach-circle24(.svg [#3E3D49] / -chat.svg [#2A2932]) · happyemoji24(.svg / -chat.svg) · video24.svg · chat-more24.svg [#535354] · send24.svg [#2A2932] · edit2-bold24.svg [white] · arrow-right30-white.svg · tick30-white.svg · camera30.svg [#2A2932].
Composite: call-btn34.svg (whole 34px call button incl. #DCD8FD circle) · profile-ring64.svg · status-dot10.svg · chart-grid.svg (272x389) · up-arrow.svg [#039855] / down-arrow-red.svg [#D92D20] (both drawn pointing right; rotate) · bubble-tail.svg [#CADCF2] / bubble-tail-in.svg [#F8F8F8] · notif-caret.svg / filter-caret.svg (18x10 white triangles).
Sidebar: side-user2.svg · side-messages-bold.svg [#614FEE] · side-active-curve.svg [#F1F1F1] · side-logo-mini-1/2.svg · side-open-arrow-left.svg.
Raster: illus-delete.png / illus-question.png / illus-success.png (192px = 96@2x) · chat-pattern.png (723x650 @1x) · bg-login.png (1420x2152 @2x) · logo-big.png (341x329 @2x).
Reused existing (identical content found): sort.svg, eye16.svg, download.svg, filter.svg, arrow-down.svg, search.svg, edit16.svg, bell-head.svg, dot-red.svg, tick.svg (white tick), avatar.png, side-*.svg, side-toggle.svg (= collapse arrow-right).
Not captured: modal overlay/backdrop color (not part of popup nodes); delete/confirm popup heights inferred as 327 from button y247 (+48+32).
