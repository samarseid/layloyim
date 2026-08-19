# Laylo — "Tunning ismi Laylo ekan"

Yulduzli tungi osmon uslubida bitta shaxsiy sahifa, parol bilan ochiladi. Siz yuklagan 7 rasm va 2 videodan foydalanamiz.

## Dizayn tizimi

- Fon: #0A0E27, ikkilamchi bo'limlar #1A1035
- Oltin urg'u #E8B86D (faqat tugmalar, ism, sanalar), yumshoq pushti #E8A0A8
- Matn: #F5EFE6, ikkilamchi #9B93B8
- Sarlavha: Playfair Display · Matn: Manrope · Aksent: Great Vibes (faqat 2-3 joyda) — Latin Extended (o', g', sh, ch) qo'llaydi
- Yengil yulboz zarrachalari (canvas, 0.3 opacity, sekin parallaks)
- Mobile-first: sarlavha 32-40px, matn 16-18px, tugmalar ≥44px

## Ekranlar

**Parol ekrani** — "Bu sahifa faqat bitta odam uchun ochiladi" / "Kalit — biz bir-birimizni topgan kun", DD.MM.YYYY input, javob 14.08.2026. Xato → yumshoq shake + "Yo'q... yana bir o'yla 🙂"; 3-marta xato → "O'sha payshanba kuni esingdami?". To'g'ri → oq nurga to'lish (1.5s) va hero ochiladi. Ochilgani sessiyada saqlanadi.

**01 Hero** — katta "Laylo", ostida "14.08.2026 — dunyom o'zgargan kun", jonli hisoblagich (kun/soat/daqiqa/sekund), pastga strelka.

**02 Qanday boshlangan** — chapda 3-4 jumla hikoya, o'ngda bitta rasm; mobil'da ustma-ust; fon #1A1035.

**03 Galereya** — yuklangan rasmlar masonry grid (mobil'da 2 ustun), izohlar bilan, bosilsa lightbox, scrollda fade-up, hover 1.03.

**04 Video** — 2 video, oltin ramka, autoplay yo'q, poster rasm bilan.

**05 Sen haqingda** — 5 karta (jingalak sochlar, kulgu, ko'zlar, ovoz, odat), ikonka + bitta jumla, hover lift.

**06 Xat** — to'liq ekran, faqat matn, typewriter effekt (40ms/harf, scrollda boshlanadi), ostida imzo + sana.

**07 Yakun** — "Bu faqat boshlanishi, Laylo.", "Menga javob yoz" tugmasi (Telegram havolasi, tayyor matn bilan), pastda `14.08.2026 → ∞`.

**Musiqa** — o'ng yuqorida nota ikonkasi + "Ovozni yoqsang yaxshi bo'lardi", faqat bosilganda yonadi (fayl siz berganda ulanadi).

## Texnik tomoni

- Bu loyiha TanStack Start (React + Tailwind) da ishlaydi — oddiy HTML o'rniga shu stack ishlatiladi, natija bir xil bitta sahifa bo'ladi. Barcha bo'limlar `src/routes/index.tsx` ichida komponentlar sifatida.
- Ranglar/shriftlar `src/styles.css` da semantik token qilib yoziladi; shriftlar `__root.tsx` ichida `<link>` bilan.
- Rasm/video CDN assetlarga (lovable-assets) yuklanadi, kod ichida binar fayl qolmaydi.
- Parol — ramziy qulf, kod ichidan ko'rinadi (haqiqiy himoya emas).
- SEO: sahifa `noindex`, betaraf title (sir saqlanishi uchun).

## Sizdan kerak (hozircha o'rniga chiroyli placeholder matn qo'yiladi, keyin almashtiramiz)

Tanishuv hikoyasi, "Sen haqingda" 5 jumla, xat matni (100-150 so'z), imzo ismi, Telegram username, musiqa fayli, rasm izohlari.
