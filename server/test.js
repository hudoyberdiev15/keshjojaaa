// Oddiy tekshiruv: soxta Telegram serveri bilan butun jarayonni sinaydi (internet kerak emas).
const http = require("http"), { spawn } = require("child_process"), assert = require("assert");
const calls = [];
const mock = http.createServer((req, res) => {
  let s = ""; req.on("data", d => s += d); req.on("end", () => {
    calls.push({ method: req.url.split("/").pop(), body: JSON.parse(s) });
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ ok: true, result: { message_id: 77 } }));
  });
});
const sleep = ms => new Promise(r => setTimeout(r, ms));
const call = (path, opt) => fetch("http://127.0.0.1:4002" + path, opt).then(async r => ({ s: r.status, j: await r.json() }));
mock.listen(4001, async () => {
  const srv = spawn("node", ["server.js"], { env: { ...process.env, BOT_TOKEN: "T", OWNER_CHAT_ID: "555", WEBHOOK_SECRET: "sec", BOT_USERNAME: "bot", PORT: "4002", TELEGRAM_API: "http://127.0.0.1:4001", DATA_FILE: "/tmp/kj-test-orders.json" }, stdio: "inherit" });
  try {
    await sleep(700);
    const order = { items: [{ name: "Tovuq", qty: 1.5, price: 42000 }], who: "Ali", phone: "+998 90 111 22 33", addr: "Toshkent", when: "Imkon qadar tezroq", note: "", lang: "ru" };
    let r = await call("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(order) });
    assert.equal(r.s, 200); const { id, token, botLink } = r.j;
    assert(botLink.includes(`start=${id}_${token}`));
    const sent = calls.find(c => c.method === "sendMessage");
    assert.equal(sent.body.chat_id, "555"); assert(sent.body.text.includes("Yangi buyurtma"));
    assert.equal(sent.body.reply_markup.inline_keyboard[0][0].callback_data, "acc:" + id);
    r = await call(`/api/orders/${id}?k=${token}`); assert.equal(r.j.status, "new");
    r = await call(`/api/orders/${id}?k=wrong`); assert.equal(r.s, 404);
    r = await call("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items: [] }) }); assert.equal(r.s, 400);
    const hook = u => call("/telegram/webhook", { method: "POST", headers: { "Content-Type": "application/json", "x-telegram-bot-api-secret-token": "sec" }, body: JSON.stringify(u) });
    r = await call("/telegram/webhook", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" }); assert.equal(r.s, 403);
    await hook({ message: { text: `/start ${id}_${token}`, chat: { id: 999 } } }); await sleep(200);
    await hook({ callback_query: { id: "c1", from: { id: 111 }, data: "acc:" + id } }); await sleep(200);
    r = await call(`/api/orders/${id}?k=${token}`); assert.equal(r.j.status, "new");
    await hook({ callback_query: { id: "c2", from: { id: 555 }, data: "acc:" + id } }); await sleep(300);
    r = await call(`/api/orders/${id}?k=${token}`); assert.equal(r.j.status, "accepted");
    const toCustomer = calls.filter(c => c.method === "sendMessage" && c.body.chat_id === 999).pop();
    assert(toCustomer.body.text.includes("принят"));
    assert(calls.some(c => c.method === "editMessageText"));
    console.log("HAMMASI YAXSHI");
  } catch (e) { console.error("XATO:", e.message); process.exitCode = 1; }
  srv.kill(); mock.close();
});
