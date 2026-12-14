/*
  ТЕСТОВА КОПІЯ САЙТУ. Цей файл є лише на тестовій адресі:
  усі запити до сервера позначаються як тестові (env=test) і йдуть у тестову таблицю,
  а вгорі сторінки видно стрічку «Тестова версія». На живий сайт цей файл не переносимо.
*/
(function () {
  var orig = window.fetch;
  if (orig) {
    window.fetch = function (url, opts) {
      try {
        var u = typeof url === "string" ? url : (url && url.url) || "";
        if (/^https:\/\/script\.google\.com\/macros\//.test(u)) {
          if (opts && typeof opts.body === "string" && /^\s*\{/.test(opts.body)) {
            var b = JSON.parse(opts.body); b.env = "test";
            opts = Object.assign({}, opts, { body: JSON.stringify(b) });
          } else if (!opts || !opts.method || opts.method === "GET") {
            u += (u.indexOf("?") >= 0 ? "&" : "?") + "env=test";
            url = u;
          }
        }
      } catch (e) {}
      return orig.call(this, url, opts);
    };
  }
  var meta = document.createElement("meta"); meta.name = "robots"; meta.content = "noindex, nofollow";
  document.head.appendChild(meta);
  function ribbon() {
    var r = document.createElement("div");
    r.textContent = "Тестова версія · дані тут не потрапляють на справжній сайт";
    r.setAttribute("style", "position:fixed;left:50%;bottom:.6rem;transform:translateX(-50%);z-index:300;padding:.35rem .9rem;border-radius:999px;background:#FF5C8A;color:#fff;font:600 .75rem/1.2 'Golos Text',Arial,sans-serif;box-shadow:0 8px 20px -8px rgba(0,0,0,.5);pointer-events:none;white-space:nowrap;opacity:.92");
    document.body.appendChild(r);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ribbon); else ribbon();
})();
