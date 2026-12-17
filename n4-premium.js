// n4-premium.js : تحميل دروس وكانجي N4 المدفوعة من الـ Worker وتخزينها على الجهاز (بتشتغل أوفلاين بعد أول تحميل)
// حمّله بعد n4-config.js، وفي n4-lesson.html و kanji.html بعد ملفات الداتا نفسها.
// املا القيم التلاتة اللي تحت بالقيم الحقيقية.
const N4_WORKER_URL = "https://nihongo-gate.gsayed95.workers.dev";   // رابط الـ Worker بتاع التطبيق الياباني (من غير / في الآخر)
const N4_APP_KEY    = "16031983";                        APP_KEY اللي في الـ Worker
const N4_PRODUCT_ID = "full_bundlejp";                           // Product ID لمنتج N4 في Play Console

const N4Premium = (function () {
  var FILES = ["n4-lessons-data.js", "n4-kanji-data.js"];
  var PFX = "n4_paid_cache:";
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function read(name) { try { return JSON.parse(get(PFX + name) || "null"); } catch (e) { return null; } }
  function hasCache() { return FILES.every(function (f) { return !!read(f); }); }
  function run(text) { try { (0, eval)(text); } catch (e) { console.error("n4 premium", e); } }
  function applyCache() { FILES.forEach(function (f) { var c = read(f); if (c && c.text) run(c.text); }); }
  function clear() { FILES.forEach(function (f) { try { localStorage.removeItem(PFX + f); } catch (e) {} }); }
  function headers() {
    var h = { "X-App-Key": N4_APP_KEY };
    var tok = get("n4_token"), dev = get("n4_dev_key");
    if (tok) { h["X-Purchase-Token"] = tok; h["X-Product-Id"] = get("n4_product") || N4_PRODUCT_ID; }
    if (dev) h["X-Dev-Key"] = dev;
    return h;
  }
  function fetchAll() {
    return Promise.all(FILES.map(function (f) {
      return fetch(N4_WORKER_URL + "/data/" + f, { headers: headers() }).then(function (r) {
        if (r.status === 402) { var e = new Error("payment"); e.code = 402; throw e; }
        if (!r.ok) throw new Error("http " + r.status);
        return r.text();
      }).then(function (text) { set(PFX + f, JSON.stringify({ t: Date.now(), text: text })); });
    }));
  }
  function ensure() {
    if (typeof N4_UNLOCKED !== "undefined" && !N4_UNLOCKED) return Promise.resolve(false);
    if (hasCache()) return Promise.resolve(true);
    return fetchAll().then(function () { return true; }).catch(function (e) {
      if (e && e.code === 402) set("n4_unlocked", "0");   // الشراء مش صالح
      throw e;
    });
  }
  // تحديث هادي لو الكاش أقدم من days يوم (بيتجاهل أي فشل)
  function warm(days) {
    ensure().then(function () {
      var c = read(FILES[0]);
      if (c && Date.now() - c.t > (days || 7) * 86400000) fetchAll().catch(function () {});
    }).catch(function () {});
  }
  return { ensure: ensure, hasCache: hasCache, warm: warm, clear: clear, applyCache: applyCache };
})();

// كودلار ينادي دي بعد الشراء/الاسترجاع وقبل n4SetUnlocked(true)
window.n4SetPurchase = function (token, productId) {
  try { localStorage.setItem("n4_token", String(token)); localStorage.setItem("n4_product", String(productId || N4_PRODUCT_ID)); } catch (e) {}
};

// لو المستخدم مفتوح عنده N4 والداتا متخزنة: حمّلها فوراً (بالتزامن) قبل ما الصفحة تقرا الداتا
if (typeof N4_UNLOCKED !== "undefined" && N4_UNLOCKED) N4Premium.applyCache();
