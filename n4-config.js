// n4-config.js : إعدادات N4 (مشتركة بين n4.html و n4-lesson.html و kanji.html)
// كل ملفات N4 في نفس الفولدر (جذر الموقع على GitHub، أو Assets في كودلار).

// false = N4 مقفول ما عدا العينة المجانية. غيّرها لـ true لما تفتح N4 كامل (بعد الدفع).
// الفتح بيتحدد من الشراء: كودلار بينادي n4SetUnlocked(true) فيتخزّن "n4_unlocked" في الصفحة.
const N4_DEV_UNLOCK = false;   // true للتجربة بس (بتفتح N4 من غير شراء). رجّعها false قبل النشر.
const N4_UNLOCKED = N4_DEV_UNLOCK || (function () { try { return localStorage.getItem("n4_unlocked") === "1"; } catch (e) { return false; } })();

const N4_FREE_LESSONS = 3;    // عدد الدروس المجانية (أول 3 في الترتيب)
const N4_FREE_KANJI   = 20;   // عدد الكانجي المجانية (النسخة الأونلاين بس)
const N4_KANJI_TOTAL  = 126;  // إجمالي كانجي N4
const N4_PRICE_TEXT   = (function () { try { return localStorage.getItem("n4_price") || ""; } catch (e) { return ""; } })();  // كودلار بيبعته من Google Play

// أماكن الصفحات
const N4_HUB_PAGE    = "n4.html";
const N4_LESSON_PAGE = "n4-lesson.html";
const N4_HOME_PAGE   = "index.html";

// خصائص النسخة
const N4_HAS_KANJI = true;            // فيه صفحة كانجي؟
const N4_USE_RECORDED_AUDIO = true;   // فيه ملفات صوت مسجّلة؟ (لو false بيقرا بصوت التليفون)

// ترتيب دروس N4 (الأرقام هي ids): دروس 66-73 قبل المراجعة الشاملة (50)
const N4_ORDER = [26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49, 66,67,68,69,70,71,72,73, 50];
function n4Index(id){ return N4_ORDER.indexOf(id); }
function n4Next(id){ const i = N4_ORDER.indexOf(id); return (i >= 0 && i + 1 < N4_ORDER.length) ? N4_ORDER[i + 1] : null; }
function n4Prev(id){ const i = N4_ORDER.indexOf(id); return i > 0 ? N4_ORDER[i - 1] : null; }
function n4LessonOpen(id){ const i = N4_ORDER.indexOf(id); return i >= 0 && (N4_UNLOCKED || i < N4_FREE_LESSONS); }
function n4KanjiOpen(index){ return N4_UNLOCKED || index < N4_FREE_KANJI; }
