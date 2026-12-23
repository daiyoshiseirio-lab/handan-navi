// 警防判断ナビ：一度開いたら、電波がなくても動くようにする
var CACHE='handan-navi-d75cc00f9b';
var FILES=['./'].concat(["index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable.png", "apple-touch-icon.png"].map(function(f){return './'+f}));
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('handan-navi-')===0&&k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(r){
  return r||fetch(e.request).catch(function(){return e.request.mode==='navigate'?caches.match('./index.html'):Response.error()})}))});
