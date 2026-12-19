/* Kesh Joʻja: oflayn ishlash (service worker) */
var V="kj-v3";
var FILES=["./","index.html","css/style.css","js/app.js","manifest.webmanifest","assets/logo.webp","assets/icon-192.png","assets/icon-512.png","assets/apple-touch-icon.png","assets/favicon-64.png","assets/splash-bg.webp","assets/splash-chicken.png","assets/splash-wink.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==V}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
 if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.match(e.request).then(function(r){
  var net=fetch(e.request).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(e.request,cp)})}return res}).catch(function(){return r});
  return r||net;
 }));
});
