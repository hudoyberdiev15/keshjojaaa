// Kesh Joʻja buyurtma serveri (Node.js 18+, tashqi kutubxonasiz).
// Buyurtma -> sizning Telegramingizga keladi -> "Qabul qilish" bosilsa -> mijozga xabar ketadi.
const http = require("http"), fs = require("fs"), path = require("path"), crypto = require("crypto");
const {
  BOT_TOKEN, OWNER_CHAT_ID, WEBHOOK_SECRET,
  BOT_USERNAME = "", PUBLIC_URL = "", ALLOWED_ORIGIN = "*",
  PORT = 3000, DATA_FILE = path.join(__dirname, "orders.json"),
  TELEGRAM_API = "https://api.telegram.org",
} = process.env;

if (!BOT_TOKEN || !OWNER_CHAT_ID || !WEBHOOK_SECRET) {
  console.error("BOT_TOKEN, OWNER_CHAT_ID va WEBHOOK_SECRET majburiy (.env.example ga qarang).");
  process.exit(1);
}

// ---------- saqlash (oddiy JSON fayl) ----------
let db = { last: 1000, orders: {} };
try { db = JSON.parse(fs.readFileSync(DATA_FILE, "utf8")); } catch (e) {}
function save() {
  const tmp = DATA_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(db));
  fs.renameSync(tmp, DATA_FILE);
}

// ---------- yordamchilar ----------
const esc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const money = n => Math.round(n).toLocaleString("ru-RU") + " soʻm";
const kg = q => (q % 1 ? q.toFixed(1).replace(".", ",") : q) + " kg";
const same = (a, b) => { a = Buffer.from(String(a)); b = Buffer.from(String(b)); return a.length === b.length && crypto.timingSafeEqual(a, b); };

async function tg(method, body) {
  try {
    const r = await fetch(`${TELEGRAM_API}/bot${BOT_TOKEN}/${method}`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
    });
    return await r.json();
  } catch (e) { return { ok: false, description: String(e) }; }
}

const ACCEPTED = {
  uz: id => `✅ Buyurtmangiz №${id} qabul qilindi. Tez orada siz bilan bogʻlanamiz.`,
  ru: id => `✅ Ваш заказ №${id} принят. Мы скоро с вами свяжемся.`,
  en: id => `✅ Your order #${id} has been accepted. We will contact you soon.`,
};
const TRACKING = {
  uz: id => `Buyurtma №${id} kuzatilmoqda. Qabul qilinishi bilan shu yerga xabar yuboramiz.`,
  ru: id => `Заказ №${id} отслеживается. Как только его примут, мы напишем сюда.`,
  en: id => `Order #${id} is being tracked. We will message you here once it is accepted.`,
};
const lang = o => (ACCEPTED[o.lang] ? o.lang : "uz");

function orderText(o) {
  const lines = o.items.map(i => `• ${esc(i.name)}: ${kg(i.qty)} × ${money(i.price)} = ${money(i.qty * i.price)}`);
  return [
    `🆕 <b>Yangi buyurtma №${o.id}</b>`, "",
    `👤 Kimga: ${esc(o.who)}`, `📞 Telefon: ${esc(o.phone)}`, `📍 Manzil: ${esc(o.addr)}`,
    `🕒 Vaqt: ${esc(o.when || "—")}`, o.note ? `💬 Izoh: ${esc(o.note)}` : null, "",
    ...lines, "", `💰 <b>Jami: ${money(o.total)}</b>`,
  ].filter(x => x !== null).join("\n");
}

// ---------- tekshiruv ----------
const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
function validate(b) {
  if (!b || !Array.isArray(b.items) || b.items.length < 1 || b.items.length > 50) return null;
  const items = [];
  for (const i of b.items) {
    const name = str(i && i.name, 80), qty = Number(i && i.qty), price = Number(i && i.price);
    if (!name || !(qty > 0 && qty <= 1000) || !(price >= 0 && price <= 1e9)) return null;
    items.push({ name, qty, price });
  }
  const o = { who: str(b.who, 100), phone: str(b.phone, 40), addr: str(b.addr, 300), when: str(b.when, 60), note: str(b.note, 300), lang: str(b.lang, 3), items };
  if (!o.who || !o.phone || !o.addr) return null;
  o.total = items.reduce((s, i) => s + i.qty * i.price, 0);
  return o;
}

const hits = new Map();
function limited(ip) {
  const now = Date.now(), L = (hits.get(ip) || []).filter(t => now - t < 60000);
  L.push(now); hits.set(ip, L); return L.length > 8;
}

// ---------- HTTP ----------
function send(res, code, obj) {
  res.writeHead(code, {
    "Content-Type": "application/json", "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(JSON.stringify(obj));
}
function body(req) {
  return new Promise((ok, no) => {
    let s = ""; req.on("data", d => { s += d; if (s.length > 60000) { no(new Error("big")); req.destroy(); } });
    req.on("end", () => { try { ok(JSON.parse(s || "{}")); } catch (e) { no(e); } });
  });
}

async function createOrder(req, res) {
  const ip = (req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim();
  if (limited(ip)) return send(res, 429, { error: "koʻp urinish" });
  let data; try { data = await body(req); } catch (e) { return send(res, 400, { error: "notoʻgʻri soʻrov" }); }
  const o = validate(data);
  if (!o) return send(res, 400, { error: "maʼlumot notoʻgʻri" });
  o.id = ++db.last; o.token = crypto.randomBytes(8).toString("hex"); o.status = "new"; o.created = Date.now();
  const r = await tg("sendMessage", {
    chat_id: OWNER_CHAT_ID, text: orderText(o), parse_mode: "HTML",
    reply_markup: { inline_keyboard: [[{ text: "✅ Qabul qilish", callback_data: "acc:" + o.id }]] },
  });
  if (!r.ok) { db.last--; console.error("Telegram xatosi:", r.description); return send(res, 502, { error: "telegram" }); }
  o.msgId = r.result.message_id;
  db.orders[o.id] = o; save();
  send(res, 200, { id: o.id, token: o.token, botLink: BOT_USERNAME ? `https://t.me/${BOT_USERNAME}?start=${o.id}_${o.token}` : "" });
}

function getOrder(req, res, id, url) {
  const o = db.orders[id];
  if (!o || !same(url.searchParams.get("k") || "", o.token)) return send(res, 404, { error: "topilmadi" });
  send(res, 200, { status: o.status });
}

async function onUpdate(u) {
  const cb = u.callback_query;
  if (cb) {
    if (String(cb.from.id) !== String(OWNER_CHAT_ID)) return tg("answerCallbackQuery", { callback_query_id: cb.id, text: "Ruxsat yoʻq" });
    const m = /^acc:(\d+)$/.exec(cb.data || ""), o = m && db.orders[m[1]];
    if (!o) return tg("answerCallbackQuery", { callback_query_id: cb.id, text: "Buyurtma topilmadi" });
    if (o.status !== "accepted") {
      o.status = "accepted"; o.acceptedAt = Date.now(); save();
      if (o.customerChat) await tg("sendMessage", { chat_id: o.customerChat, text: ACCEPTED[lang(o)](o.id) });
    }
    await tg("editMessageText", {
      chat_id: OWNER_CHAT_ID, message_id: o.msgId, parse_mode: "HTML", reply_markup: { inline_keyboard: [] },
      text: orderText(o) + "\n\n✅ <b>Qabul qilindi</b>\n" + (o.customerChat ? "Mijozga Telegram orqali xabar yuborildi." : "Mijoz ilovada koʻradi."),
    });
    return tg("answerCallbackQuery", { callback_query_id: cb.id, text: "Qabul qilindi" });
  }
  const msg = u.message;
  if (msg && typeof msg.text === "string" && msg.text.startsWith("/start")) {
    const m = /^\/start\s+(\d+)_([a-f0-9]+)$/.exec(msg.text.trim()), o = m && db.orders[m[1]];
    if (o && same(m[2], o.token)) {
      o.customerChat = msg.chat.id; save();
      await tg("sendMessage", { chat_id: msg.chat.id, text: TRACKING[lang(o)](o.id) });
      if (o.status === "accepted") await tg("sendMessage", { chat_id: msg.chat.id, text: ACCEPTED[lang(o)](o.id) });
    } else {
      await tg("sendMessage", { chat_id: msg.chat.id, text: "Salom! Buyurtma berish uchun Kesh Joʻja ilovasidan foydalaning." });
    }
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  if (req.method === "OPTIONS") return send(res, 204, {});
  if (req.method === "GET" && url.pathname === "/health") return send(res, 200, { ok: true });
  if (req.method === "POST" && url.pathname === "/api/orders") return createOrder(req, res);
  let m;
  if (req.method === "GET" && (m = /^\/api\/orders\/(\d+)$/.exec(url.pathname))) return getOrder(req, res, m[1], url);
  if (req.method === "POST" && url.pathname === "/telegram/webhook") {
    if (!same(req.headers["x-telegram-bot-api-secret-token"] || "", WEBHOOK_SECRET)) return send(res, 403, {});
    let u; try { u = await body(req); } catch (e) { return send(res, 400, {}); }
    send(res, 200, { ok: true });
    onUpdate(u).catch(e => console.error(e));
    return;
  }
  send(res, 404, { error: "yoʻq" });
});

server.listen(PORT, async () => {
  console.log("Server ishga tushdi, port " + PORT);
  if (PUBLIC_URL) {
    const r = await tg("setWebhook", { url: PUBLIC_URL.replace(/\/$/, "") + "/telegram/webhook", secret_token: WEBHOOK_SECRET, allowed_updates: ["message", "callback_query"] });
    console.log("Webhook:", r.ok ? "ulandi" : r.description);
  }
});
