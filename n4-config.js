// n4-config.js
// إعداد مستوى N4 - مشترك بين: n4.html / kanji.html / lessons_lesson.html

// false = N4 مقفول (ما عدا العينة المجانية). غيّرها لـ true لما تفتح N4 كامل (بعد الدفع).
const N4_UNLOCKED = false;

const N4_FREE_LESSONS    = 3;    // عدد الدروس المجانية (أول 3 في الترتيب: 26 و 27 و 28)
const N4_FREE_KANJI      = 20;   // عدد الكانجي المجانية (أول 20)
const N4_KANJI_TOTAL     = 126;  // إجمالي كانجي N4
const N4_PRICE_TEXT      = "قريباً"; // غيّره لسعر النص لما تحدد السعر

// مسارات الصفحات: بتتظبط تلقائي حسب مكان الصفحة اللي بتحمّل الملف ده
// (دروس N4 بتفتح في Lessons/lesson.html، وصفحة N4 في الجذر جنب index.html)
const N4_IN_LESSONS  = /\/lessons\//i.test(location.pathname);
const N4_LESSON_PAGE = (N4_IN_LESSONS ? "" : "Lessons/") + "lesson.html"; // صفحة الدرس
const N4_HUB_PAGE    = (N4_IN_LESSONS ? "../" : "") + "n4.html";          // صفحة N4

// ترتيب دروس N4 (الأرقام هي ids في الدروس): دروس 66-73 الجديدة قبل المراجعة الشاملة (50)
const N4_ORDER = [26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49, 66,67,68,69,70,71,72,73, 50];
function n4Index(id){ return N4_ORDER.indexOf(id); }
function n4Next(id){ const i = N4_ORDER.indexOf(id); return (i >= 0 && i + 1 < N4_ORDER.length) ? N4_ORDER[i + 1] : null; }
function n4Prev(id){ const i = N4_ORDER.indexOf(id); return i > 0 ? N4_ORDER[i - 1] : null; }
function n4LessonOpen(id){ const i = N4_ORDER.indexOf(id); return i >= 0 && (N4_UNLOCKED || i < N4_FREE_LESSONS); }
function n4KanjiOpen(index){ return N4_UNLOCKED || index < N4_FREE_KANJI; }
