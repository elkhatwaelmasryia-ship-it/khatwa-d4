/* ============================================================
   النواة: الحالة، الثيم، الراوتر، الهيدر، التاب بار، الشيت، الأفعال
   ============================================================ */

const LSKEY = "khatwa.d4.v1";
const ACCENTS = ["#0B63CE", "#1E9E6A", "#6E56CF", "#E08A00", "#D6336C", "#2AA1AF", "#4A4A4F"];

const DEF = {
  user: null,
  role: "student",
  theme: "light",
  accent: "#0B63CE",
  lang: "ar",
  subs: ["anatomy"],
  bookmarks: ["python"],
  progress: { anatomy: 62 },
  notes: {},
  quiz: {},
  wallet: 640,
  points: 275,
  ratings: {},
  lastRoute: "/home",
  notifRead: false,
  teacherView: "list",
  filterCat: "all",
  query: "",
  sort: "rate",
  splashDone: false,
  played: {},
  chat: null
};

let S = load();
function load() {
  try {
    const raw = localStorage.getItem(LSKEY);
    return raw ? Object.assign({}, DEF, JSON.parse(raw)) : Object.assign({}, DEF);
  } catch (e) { return Object.assign({}, DEF); }
}
function save() { try { localStorage.setItem(LSKEY, JSON.stringify(S)); } catch (e) {} }

/* ---------- helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const L = (ar, en) => (S.lang === "en" ? en : ar);
const isEn = () => S.lang === "en";
const nf = (n) => Number(n).toLocaleString("en-US");
const money = (n) => (n === 0 ? L("مجاني", "Free") : `<span class="price">${nf(n)}<span class="cur">ج.م</span></span>`);
const moneyTxt = (n) => (n === 0 ? L("مجاني", "Free") : nf(n) + " ج.م");

function hexToRgb(h) {
  const s = h.replace("#", "");
  return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)];
}
function mix(hex, base, amount) {
  const a = hexToRgb(hex), b = hexToRgb(base);
  const c = a.map((v, i) => Math.round(v * (1 - amount) + b[i] * amount));
  return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
}

function applyTheme() {
  const root = document.documentElement;
  root.setAttribute("data-theme", S.theme);
  root.setAttribute("dir", isEn() ? "ltr" : "rtl");
  root.setAttribute("lang", isEn() ? "en" : "ar");
  root.style.setProperty("--acc", S.accent);
  root.style.setProperty("--acc-ink", S.theme === "dark" ? mix(S.accent, "#ffffff", 0.34) : S.accent);
  root.style.setProperty("--acc-soft", mix(S.accent, S.theme === "dark" ? "#000000" : "#ffffff", S.theme === "dark" ? 0.86 : 0.92));
  root.style.setProperty("--acc-line", mix(S.accent, S.theme === "dark" ? "#000000" : "#ffffff", S.theme === "dark" ? 0.72 : 0.82));
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", S.theme === "dark" ? "#000000" : "#F2F2F7");
}

/* ---------- الراوتر ---------- */
const ROUTES = {
  "": { fn: "screenSplash", title: "", chrome: false, tab: false },
  auth: { fn: "screenAuth", title: "", chrome: false, tab: false },
  home: { fn: "screenHome", title: "", chrome: true, tab: "home", logo: true },
  courses: { fn: "screenCourses", title: "الكورسات", en: "Courses", chrome: true, tab: "courses" },
  course: { fn: "screenCourse", title: "", chrome: true, tab: false },
  lesson: { fn: "screenLesson", title: "", chrome: true, tab: false },
  quiz: { fn: "screenQuiz", title: "الكويز", en: "Quiz", chrome: true, tab: false },
  teachers: { fn: "screenTeachers", title: "المحاضرين", en: "Teachers", chrome: true, tab: "teachers" },
  teacher: { fn: "screenTeacher", title: "", chrome: true, tab: false },
  packages: { fn: "screenPackages", title: "الباقات والعروض", en: "Packages", chrome: true, tab: false },
  store: { fn: "screenStore", title: "المتجر", en: "Store", chrome: true, tab: "store" },
  account: { fn: "screenAccount", title: "حسابي", en: "Account", chrome: true, tab: "account" },
  "my-courses": { fn: "screenMyCourses", title: "كورساتي", en: "My courses", chrome: true, tab: false },
  saved: { fn: "screenSaved", title: "المحفوظات", en: "Saved", chrome: true, tab: false },
  notifications: { fn: "screenNotif", title: "الإشعارات", en: "Notifications", chrome: true, tab: false },
  wallet: { fn: "screenWallet", title: "المحفظة", en: "Wallet", chrome: true, tab: false },
  settings: { fn: "screenSettings", title: "الإعدادات", en: "Settings", chrome: true, tab: false },
  support: { fn: "screenSupport", title: "الدعم الفني", en: "Support", chrome: true, tab: false },
  admin: { fn: "screenAdmin", title: "لوحة الأدمن", en: "Admin", chrome: true, tab: false },
  ask: { fn: "screenAsk", title: "مساعد خطوة", en: "Khatwa Assistant", chrome: true, tab: "ask" }
};

function parseHash() {
  const raw = (location.hash || "").replace(/^#\/?/, "");
  const parts = raw.split("/").filter((p) => p.length);
  return { name: parts[0] || "", args: parts.slice(1) };
}

let CURRENT = { name: "", args: [] };

function render() {
  const { name, args } = parseHash();
  const route = ROUTES[name] || ROUTES.home;
  CURRENT = { name: name || "home", args };
  if (name !== "" && name !== "auth") { S.lastRoute = "/" + [name].concat(args).join("/"); save(); }
  applyTheme();
  const sr = document.getElementById('sheet-root');
  if (sr) { sr.classList.remove('open'); sr.innerHTML = ''; }
  const fn = window[route.fn];
  const body = fn ? fn.apply(null, args) : `<div class="page"><p class="muted">${L("الصفحة غير موجودة", "Page not found")}</p></div>`;
  $("#hdr").innerHTML = route.chrome === false ? "" : headerHTML(route, args);
  $("#hdr").style.display = route.chrome === false ? "none" : "";
  $("#view").className = "view" + (route.tab ? "" : " no-tab");
  $("#view").innerHTML = body;
  $("#tabbar").innerHTML = route.tab ? tabbarHTML(route.tab) : "";
  $("#tabbar").style.display = route.tab ? "" : "none";
  window.scrollTo(0, 0);
  document.body.dataset.route = name || "splash";
  if (typeof afterRender === "function") afterRender(name, args);
}

function headerHTML(route, args) {
  const title = isEn() && route.en ? route.en : (route.title || "");
  let start = "";
  if (route.logo) {
    start = `<a class="logo-chip" href="#/home" aria-label="الخطوة">${logoImg(26)}</a>`;
  } else if (route.tab) {
    start = "";
  } else {
    start = `<button class="hdr-btn" data-act="back" aria-label="${L("رجوع", "Back")}">${icon("chev", "", 20)}</button>`;
  }
  const ctx = currentContext(name0(route, args));
  const end = route.logo
    ? `<button class="avatar-btn" data-nav="/account" aria-label="${L("حسابي", "Account")}">${initials(userName())}</button>`
    : `<button class="hdr-btn" data-nav="/notifications" aria-label="${L("الإشعارات", "Notifications")}">${icon("bell", "", 21)}</button>`;
  return `<div class="hdr-in">${start}<div class="hdr-title">${esc(title)}${ctx}</div>${end}</div>`;
}
function name0(route, args) { return route.title || ""; }

/* سياق الهيدر (بعد الريفريش): عنوان فرعي يوضح فين المستخدم */
function currentContext() {
  const n = CURRENT.name;
  if (n === "course") { const c = DB.courseById(CURRENT.args[0]); return c ? `<small>${esc(c.t)}</small>` : ""; }
  if (n === "lesson") { const c = DB.courseById(CURRENT.args[0]); return c ? `<small>${esc(c.t)}</small>` : ""; }
  if (n === "teacher") { const t = DB.teacherById(CURRENT.args[0]); return t ? `<small>${esc(t.name)}</small>` : ""; }
  return "";
}

function tabbarHTML(active) {
  const tabs = [
    ["home", "/home", "home", L("الرئيسية", "Home")],
    ["courses", "/courses", "grid", L("الكورسات", "Courses")],
    ["ask", "/ask", "", ""],
    ["teachers", "/teachers", "users", L("المحاضرين", "Teachers")],
    ["account", "/account", "user", L("حسابي", "Account")]
  ];
  return `<div class="tb-in">` + tabs.map(([id, href, ic, label]) => {
    if (id === "ask") {
      return `<a class="tab tab-center ${active === "ask" ? "on" : ""}" href="#${href}" aria-label="مساعد خطوة">
        <span class="logo-chip">${logoImg(30)}</span></a>`;
    }
    return `<a class="tab ${active === id ? "on" : ""}" href="#${href}">
      ${icon(ic, "", 23)}<span>${label}</span></a>`;
  }).join("") + `</div>`;
}

function logoImg(h) {
  return `<img src="assets/logo.png" alt="الخطوة أكاديمي" style="height:${h}px;width:auto;object-fit:contain">`;
}
function userName() { return (S.user && S.user.name) || L("أحمد محمود", "Ahmed Mahmoud"); }
function initials(name) {
  const HON = ["د.", "د", "م.", "م", "أ.", "أ", "Ms.", "Mr.", "Dr."];
  const parts = String(name).trim().split(/\s+/).filter((w) => !HON.includes(w));
  const a = parts[0] || "أ";
  return a.slice(0, 1) + (parts[1] ? parts[1].slice(0, 1) : "");
}

/* ---------- sheet / toast ---------- */
function openSheet(html) {
  const root = $("#sheet-root");
  root.innerHTML = `<div class="sheet-bd" data-act="close-sheet"></div>
    <div class="sheet" role="dialog" aria-modal="true"><div class="sheet-grip"></div>${html}</div>`;
  requestAnimationFrame(() => root.classList.add("open"));
}
function closeSheet() {
  const root = $("#sheet-root");
  root.classList.remove("open");
  setTimeout(() => { if (!root.classList.contains("open")) root.innerHTML = ""; }, 320);
}
let toastTimer = null;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2100);
}

/* ---------- الأفعال ---------- */
const ACTS = {};
function act(name, arg) {
  const f = ACTS[name];
  if (f) { f(arg); return; }
  toast(L("قريبًا", "Coming soon"));
}

document.addEventListener("click", (e) => {
  const nav = e.target.closest("[data-nav]");
  if (nav) { e.preventDefault(); location.hash = "#" + nav.dataset.nav; return; }
  const el = e.target.closest("[data-act]");
  if (!el) return;
  const [name, ...rest] = el.dataset.act.split(":");
  act(name, rest.join(":"));
});

/* ---------- سلوك التمرير ---------- */
let lastY = 0;
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  const bar = $("#tabbar");
  const hdr = $("#hdr");
  if (hdr) hdr.classList.toggle("scrolled", y > 6);
  if (bar && bar.style.display !== "none") {
    if (y > lastY + 8 && y > 90) bar.classList.add("hide");
    else if (y < lastY - 8 || y < 60) bar.classList.remove("hide");
  }
  lastY = y;
}, { passive: true });

/* ---------- الإقلاع ---------- */
function boot() {
  applyTheme();
  const h = (location.hash || "").replace(/^#/, "");
  if (!h) {
    if (S.user && S.lastRoute && S.lastRoute !== "/") location.hash = "#" + S.lastRoute;
    else location.hash = S.user ? "#/home" : "#/auth";
  }
  window.addEventListener("hashchange", render);
  render();
}
