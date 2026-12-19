# Kesh Joʻja buyurtma serveri

Nima qiladi:
1. Mijoz ilovadan buyurtma beradi, buyurtma **sizning Telegramingizga** keladi.
2. Xabar tagida **"Qabul qilish"** tugmasi bor. Bossangiz, mijozga **"Buyurtmangiz qabul qilindi. Tez orada siz bilan bogʻlanamiz."** xabari boradi (ilovada oyna chiqadi; mijoz Telegram'da botni ulagan boʻlsa, Telegramga ham keladi).

Faqat Node.js 18+ kerak, qoʻshimcha kutubxona yoʻq.

## 1. Telegram bot yaratish
1. Telegramda **@BotFather** ga yozing → `/newbot` → bot nomi va username (oxiri `bot` bilan tugasin).
2. BotFather bergan **TOKEN**ni saqlang. Uni hech kimga bermang va ilova kodiga yozmang.
3. Yangi botingizni qidirib toping va **START** tugmasini bosing. Shundan keyingina bot sizga yoza oladi.

## 2. Chat ID ni topish
Telegramda **@userinfobot** ga `/start` yozing. U `Id: 123456789` deb javob beradi. Bu `OWNER_CHAT_ID`.

## 3. Serverni internetga joylash (masalan Render.com)
1. Shu `server` papkasini GitHub'ga yuklang.
2. Render.com → **New → Web Service** → repozitoriyni tanlang.
3. Start Command: `node server.js`
4. **Environment** boʻlimida `.env.example` dagi oʻzgaruvchilarni kiriting:
   `BOT_TOKEN`, `OWNER_CHAT_ID`, `WEBHOOK_SECRET`, `BOT_USERNAME`, `PUBLIC_URL`, `ALLOWED_ORIGIN`.
5. Server ishga tushganda Telegram webhook oʻzi ulanadi (logda "Webhook: ulandi" chiqadi).

## 4. Ilovani serverga ulash
`js/app.js` faylining **birinchi qatorida**:
```js
var KJ_API="https://sizning-server.onrender.com";
```
Ilovani (index.html, css, js, assets) oddiy hosting'ga joylang (Netlify, GitHub Pages va h.k.) va `ALLOWED_ORIGIN` ga shu sayt manzilini yozing.

## 5. Sinash
Ilovadan buyurtma bering → Telegramga keladi → "Qabul qilish" ni bosing → ilovada "Buyurtmangiz qabul qilindi" oynasi chiqadi.
Kompyuterda soxta Telegram bilan tekshirish: `npm test`.

## Muhim
- `orders.json` serverdagi oddiy fayl. Render bepul tarifida server qayta ishga tushsa fayl oʻchadi: shunda eski buyurtmalarning holati ilovada yangilanmay qolishi mumkin. Jiddiy ishlash uchun doimiy disk yoki baza ulang.
- Telegram xabarlari sizda saqlanib qoladi, shuning uchun buyurtmalar yoʻqolmaydi.
- Server soʻrovlarni cheklaydi (bir IP dan daqiqasiga 8 ta) va faqat sizning Telegram akkauntingiz "Qabul qilish" ni bosa oladi.
