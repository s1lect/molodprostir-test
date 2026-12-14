/* Спільні помічники для сторінок сайту: запити до сервера, вікна, дати */
(function () {
  var D = window.DANI || {};
  var API = String((D.kapsula || {}).adresa || "").trim();
  var apiOk = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(API);
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function pl(n, a, b, c) { var m10 = n % 10, m100 = n % 100; return m10 === 1 && m100 !== 11 ? a : (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20) ? b : c); }
  function post(body) {
    if (!apiOk) return Promise.resolve({ ok: false, message: "Сервер ще не підключено" });
    var tk = window.AKAUNT && window.AKAUNT.token ? window.AKAUNT.token() : "";
    if (tk && !body.token) body.token = tk;
    return fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json(); }).catch(function () { return { ok: false, message: "Немає зв'язку. Перевірте інтернет" }; });
  }
  function get(a, extra) {
    if (!apiOk) return Promise.resolve(null);
    return fetch(API + "?a=" + a + (extra || "") + "&t=" + Date.now()).then(function (r) { return r.json(); }).catch(function () { return null; });
  }
  function koly(t, o) { return new Date(t).toLocaleString("uk-UA", Object.assign({ timeZone: "Europe/Kyiv" }, o || { day: "numeric", month: "long" })); }
  function tomu(t) {
    var s = Math.floor((Date.now() - t) / 1000);
    if (s < 60) return "щойно";
    if (s < 3600) { var m = Math.floor(s / 60); return m + " " + pl(m, "хвилину", "хвилини", "хвилин") + " тому"; }
    if (s < 86400) { var h = Math.floor(s / 3600); return h + " " + pl(h, "годину", "години", "годин") + " тому"; }
    var d = Math.floor(s / 86400); if (d < 8) return d + " " + pl(d, "день", "дні", "днів") + " тому";
    return koly(t);
  }
  function modal(title, build) {
    var m = el("div", "mdl"), c = el("div", "mdl-c");
    m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
    var x = el("button", "mdl-x", "×"); x.type = "button"; x.setAttribute("aria-label", "Закрити");
    function close() { m.classList.remove("on"); document.removeEventListener("keydown", k); setTimeout(function () { m.remove(); }, 300); }
    function k(e) { if (e.key === "Escape") close(); }
    x.addEventListener("click", close);
    m.addEventListener("pointerdown", function (e) { if (e.target === m) close(); });
    c.appendChild(x); c.appendChild(el("h2", "", title));
    build(c, close);
    m.appendChild(c); document.body.appendChild(m);
    document.addEventListener("keydown", k);
    requestAnimationFrame(function () { requestAnimationFrame(function () { m.classList.add("on"); }); });
    var f = c.querySelector("input,textarea,select"); if (f) setTimeout(function () { f.focus(); }, 100);
    return close;
  }
  function field(form, label, name, type, opts) {
    opts = opts || {};
    var l = el("label", "field"); l.appendChild(document.createTextNode(label));
    var i = type === "textarea" ? el("textarea") : type === "select" ? el("select") : el("input");
    if (type !== "textarea" && type !== "select") i.type = type || "text";
    i.name = name;
    if (opts.max) i.maxLength = opts.max;
    if (opts.ph) i.placeholder = opts.ph;
    if (opts.req) i.required = true;
    if (opts.options) opts.options.forEach(function (o) { var op = el("option", "", o[1]); op.value = o[0]; i.appendChild(op); });
    l.appendChild(i);
    if (opts.hint) l.appendChild(el("em", "", opts.hint));
    form.appendChild(l);
    return i;
  }
  function honey(form) { var l = el("label", "hp"); l.setAttribute("aria-hidden", "true"); l.appendChild(document.createTextNode("Не заповнюйте")); var i = el("input"); i.name = "_honey"; i.tabIndex = -1; i.autocomplete = "off"; l.appendChild(i); form.appendChild(l); return i; }
  function ic(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ((window.IKONKY || {})[n] || "") + "</svg>"; }
  function prystrii() { return window.PASHALKY ? window.PASHALKY.prystrii() : ""; }
  window.S = { API: API, apiOk: apiOk, el: el, pl: pl, post: post, get: get, koly: koly, tomu: tomu, modal: modal, field: field, honey: honey, ic: ic, prystrii: prystrii, D: D };
})();
