# Laylo's Night Sky

Laylo uchun sayt — to'liq reja (script)

1. Konsepsiya: "Laylo — tun degani"

Butun saytning yagona g'oyasi: tungi osmon. "Laylo" ismining ma'nosi — tun. Layli va Majnun hikoyasiga nozik ishora. Shuning uchun sayt qorong'i, yulduzli, iliq oltin nur bilan yoritilgan bo'ladi — bu arzon "qizil yurakchalar" dizaynidan ancha nafis va esda qoladigan.

Slogan varianti (hero uchun): "Tunning ismi Laylo ekan" yoki "Mening tunim, mening yorug'im".

Ton haqida muhim eslatma: siz 5 kun oldin tanishgansiz. Shuning uchun matnlar chiroyli, samimiy, lekin og'ir bo'lmasin — "sensiz yashay olmayman" emas, "seni tanishimga arziydi" darajasida. Bu ancha kuchliroq taassurot qoldiradi va uni noqulay ahvolga solmaydi.

2. Ranglar palitrasi

RolRangKodAsosiy fonChuqur tungi ko'k#0A0E27Ikkilamchi fonSiyoh binafsha#1A1035Urg'u (asosiy)Iliq oltin#E8B86DUrg'u (yumshoq)Pushti nur#E8A0A8Matn (asosiy)Sut krem#F5EFE6Matn (ikkilamchi)Kulrang-siyohrang#9B93B8

Qoida: oltin rangni faqat muhim narsalarga ishlating (tugmalar, ism, sanalar). Agar hamma joyda oltin bo'lsa — hech qayerda oltin bo'lmaydi.

Fon ustida juda yengil yulduz zarrachalari (particles) sekin harakatlansin — 0.3 opacity, sekin, ko'zni charchatmasin.

3. Tipografiya

Sarlavhalar: Cormorant Garamond yoki Playfair Display — nafis serif, katta o'lchamda ajoyib ko'rinadi

Matn: Manrope yoki Inter — o'qishga qulay

Aksent (ism, sana): Great Vibes yoki Parisienne — faqat 2-3 joyda, ko'p ishlatilsa arzonlashadi

⚠️ Muhim: shrift o', g', sh, ch harflarini qo'llab-quvvatlashini tekshiring (Latin Extended). Google Fonts'da yuqoridagilar ishlaydi.

4. Parol ekrani (birinchi taassurot)

Bu eng muhim ekran — sayt shu yerdan boshlanadi.

Ko'rinishi:

To'liq qora-ko'k ekran, markazda yulduzlar sekin miltillaydi

Yuqorida bitta jumla: "Bu sahifa faqat bitta odam uchun ochiladi"

Ostida kichik yozuv: "Kalit — biz bir-birimizni topgan kun"

Input maydoni: DD.MM.YYYY formatida placeholder bilan (14.08.2026 javobi)

Tugma: "Ochish"

Xatti-harakatlar:

Noto'g'ri parol → qutича yengil "silkinadi" (shake), qizil rang emas, yumshoq pushti xabar: "Yo'q... yana bir o'yla 🙂"

3-marta xato bo'lsa → maslahat chiqadi: "O'sha payshanba kuni esingdami?"

To'g'ri parol → ekran oq nurga to'ladi (1.5 soniya), yulduzlar tarqaladi, hero ochiladi

Texnik ogohlantirish: frontendagi parol — bu haqiqiy himoya emas, ramziy qulf. Kod ichidan uni ko'rish mumkin. Sizning holatingizda bu yetarli (maqsad — sirlilik hissi), lekin haqiqiy maxfiylik kerak bo'lsa, hosting darajasida himoya (masalan, Netlify password protection) qo'shish kerak.

5. Sahifa strukturasi (ketma-ketlik)

01 — Hero (birinchi ekran)

Fon: yulduzli tungi osmon

Markazda katta yozuv: Laylo

Ostida: "14.08.2026 — dunyom o'zgargan kun"

Pastda jonli hisoblagich: Biz tanishganimizga: 5 kun, 12 soat, 30 daqiqa (real vaqtda ishlaydi — bu juda kuchli effekt)

Eng pastda pastga qarab yo'naltiruvchi strelka + "pastga siljit"

02 — "Qanday boshlangan"

14-avgust kuni haqida qisqa hikoya (3-4 jumla, siz yozasiz)

Chapda matn, o'ngda bitta rasm (mobil'da ustma-ust)

Fon rangi biroz ochroq (#1A1035) — bo'limlar ajralib tursin

03 — Galereya

6-9 ta rasm, masonry (turli balandlikdagi) grid

Rasm ustiga bosilsa — lightbox ochiladi, kattalashadi

Har bir rasmga kichik izoh (sana yoki bitta jumla)

Rasmlar skroll paytida pastdan yumshoq "suzib" chiqsin (fade-up animatsiya)

04 — Video bo'limi

1-2 ta video, katta ko'rinishda

Autoplay qilmang — o'zi bosib ko'rsin. Lekin chiroyli preview (poster) rasm qo'ying

Video ramkasi oltin chiziq bilan o'ralgan bo'lsin

05 — "Sen haqingda" (eng shaxsiy bo'lim)

Bu yerda uning o'ziga xos jihatlarini sanang. Masalan:

"Jingalak sochlaring — har bir halqasi alohida bir hikoya"

Kulgusi, ovozi, ko'zlari, biror odati haqida

Format: 4-5 ta karta, har biri kichik ikonka + bitta jumla

Kartalar sichqoncha tekkanda yengil ko'tarilsin (hover lift)

06 — Xat

Butun ekranni egallagan bitta bo'lim, boshqa hech narsa yo'q

Fon qorong'i, faqat matn

Sizning qo'lyozma xatingiz — 100-150 so'z, ortiqcha emas

Yozuv sekin, harfma-harf chiqsin (typewriter effekt) — bu juda ta'sirli

Ostida imzo: sizning ismingiz + sana

07 — Yakun

Bitta savol yoki jumla: "Bu faqat boshlanishi, Laylo."

Kichik tugma: "Menga javob yoz" → bosilsa Telegram/WhatsApp'ingiz ochiladi tayyor matn bilan

Pastda kichkina: 14.08.2026 → ∞

6. Animatsiyalar (me'yorida!)

ElementEffektBo'lim ochilishiFade + pastdan 30px ko'tarilish, 0.6sYulduzlarSekin parallaks, sichqoncha harakatiga biroz javob beradiTugmalarHover'da oltin nur (glow)RasmlarHover'da 1.03 kattalashadi, 0.4sXatTypewriter, 40ms/harf

Qoida: har bir animatsiya 0.3-0.8 soniya. Undan uzun bo'lsa — odam zerikadi va sahifa "sekin" tuyuladi.

7. Musiqa

Fon musiqasi avtomatik yoqilmasin (brauzerlar bloklaydi + qo'rqitib yuborishi mumkin)

O'ng yuqori burchakda kichik nota ikonkasi → bosilsa musiqa yoqiladi

Yonida bitta jumla: "Ovozni yoqsang yaxshi bo'lardi"

Musiqa: instrumental yoki u yoqtiradigan qo'shiq. Hajmi kichik bo'lsin (<3MB)

8. Mobil versiya (eng muhim!)

U buni telefonda ochadi — 90% ehtimol. Shuning uchun:

Mobile-first ishlang, keyin kompyuterga moslashtiring

Sarlavhalar mobil'da 32-40px, matn 16-18px

Galereya mobil'da 2 ustun

Barcha tugmalar kamida 44x44px (barmoq bilan bosish uchun)

Video vertikal formatda bo'lsa yaxshi

Sahifa umumiy og'irligi 5MB dan oshmasin — aks holda internet sekin bo'lsa ochilmaydi

9. Texnik reja

Stack: oddiy HTML + CSS + JavaScript yetarli. React shart emas — bu bir sahifali sayt.

Fayl strukturasi:

/index.html
/style.css
/script.js
/assets/
   /images/   (WebP formatda, har biri <300KB)
   /video/    (MP4, H.264, <10MB)
   /audio/

Rasm optimizatsiyasi: barcha rasmlarni WebP'ga o'tkazing (squoosh.app), o'lchamini 1600px enlikdan oshirmang. Bu tezlikni 3-4 barobar oshiradi.

Hosting: Netlify yoki Vercel — bepul, 5 daqiqada tayyor, HTTPS bor. Domen: laylo.uz yoki laylo.netlify.app.

Ochib berish usuli: havolani shunchaki tashlamang. QR kod yasang, chiroyli qog'ozga chop eting, ostiga yozing: "Kalit — biz uchrashgan kun". Qo'liga bering.

10. Sizdan kerak bo'ladigan kontent

Kod yozishdan oldin shularni tayyorlang:

 6-9 ta rasm (sifatli, xira emas)

 1-2 ta qisqa video (15-40 soniya)

 Tanishuv hikoyasi — 3-4 jumla

 "Sen haqingda" uchun 4-5 ta jumla

 Xat matni — 100-150 so'z

 Musiqa fayli

 Har bir rasmga qisqa izoh

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/aed558a6-9bea-4c72-b77b-779040080a2e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
