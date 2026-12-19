# Kesh Joʻja

Xom tovuq mahsulotlari buyurtma ilovasi. Oddiy HTML, CSS va JavaScript, hech qanday kutubxonasiz.

## WebStorm'da ochish
1. WebStorm → **File → Open** → shu papkani tanlang.
2. `index.html` ustida oʻng tugma → **Open in → Browser**.
3. Yoki terminalda: `npm start`

## Tuzilishi
- `index.html`, `css/style.css`, `js/app.js`: ilova
- `assets/`: logo, ikonkalar, mahsulot rasmlari
- `server/`: buyurtmalarni Telegramga yuboruvchi server (`server/README.md` ga qarang)

## Telegramga buyurtma
Admin panel → **Aloqa** boʻlimida Telegram nomingizni yozing. Mijoz "Buyurtma berish" ni bosganda Telegram ochiladi va tayyor matn yoziladi, mijoz faqat "Yuborish" ni bosadi.
Avtomatik "Qabul qilish" tugmasi uchun `server/` ni joylab, `js/app.js` birinchi qatoridagi `KJ_API` ga manzilini yozing.

## Admin panel
Pastdagi **Asosiy** tugmasini 4 marta bosing, kod: `5711`. Bu loyihada oʻzgarishlar faqat shu brauzerda saqlanadi.

## Muhim
- Google va Apple orqali kirish hozircha namuna: haqiqiy tekshiruv yoʻq.
- Shriftlar Google Fonts'dan yuklanadi (internet kerak).


## Ilovani yuklab olish (PWA)
Manifest (`manifest.webmanifest`), service worker (`sw.js`) va ikonkalar tayyor. Telefon va kompyuterda oʻrnatish tugmasi ishlashi uchun sayt **HTTPS** orqali joylanishi kerak (Netlify, Vercel, GitHub Pages). Lokal sinash: `npm start`.
