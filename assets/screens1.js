/* ============================================================
   شاشات: السبليش، الدخول، الرئيسية  + مكوّنات مشتركة
   ============================================================ */

/* ---------- مكوّنات مشتركة ---------- */
function bookmarkBtn(id) {
  const on = S.bookmarks.includes(id);
  return `<button class="bm ${on ? "on" : ""}" data-act="bm:${id}" aria-label="${L("حفظ", "Save")}"
    style="${on ? "color:var(--acc-ink)" : ""}">${icon("bookmark", "", 16)}</button>`;
}
function artHTML(o, opts) {
  const o2 = opts || {};
  return `<div class="art" style="--tint:${o.tint};--tint-ink:${o.ink}">
    ${o2.tag !== false && o.cat ? `<span class="tag">${esc(DB.catLabel(o.cat))}</span>` : ""}
    ${o2.bm ? bookmarkBtn(o.id) : ""}
    <span class="art-ic">${icon(o.icon || "book", "", o2.ic || 46)}</span>
    ${o2.lbl !== false && o.en ? `<span class="art-lbl">${esc(o.en)}</span>` : ""}
  </div>`;
}
function lessonsLabel(n) {
  if (isEn()) return n + (n === 1 ? " lesson" : " lessons");
  return n + " " + (n <= 1 ? "درس" : n <= 2 ? "درسان" : n <= 10 ? "دروس" : "درس");
}
function ratingHTML(v, n) {
  return `<span class="rating">${icon("star", "", 13)}${v}${n ? ` <span class="muted" style="font-weight:500">(${n})</span>` : ""}</span>`;
}
function avatarHTML(t, size) {
  const s = size || 40;
  return `<span class="avatar" style="width:${s}px;height:${s}px;--tint:${t.tint};--tint-ink:${t.ink};font-size:${Math.round(s * .36)}px">
    ${esc(initials(t.name))}</span>`;
}
function secHead(title, href, moreLabel) {
  return `<div class="sec-h"><div class="sec-t">${esc(title)}</div>
    ${href ? `<a class="sec-more" href="#${href}">${esc(moreLabel || L("عرض الكل", "See all"))}${icon("chev", "", 14)}</a>` : ""}</div>`;
}
function courseCard(c, w) {
  const sub = c.price === 0 ? `<span class="price free">${L("مجاني", "Free")}</span>` : money(c.price);
  return `<a class="ccard" style="${w ? "width:" + w + "px" : ""}" href="#/course/${c.id}">
    ${artHTML(c, { bm: true })}
    <div class="ccard-t">${esc(c.t)}</div>
    <div class="ccard-m">${ratingHTML(c.rating)}<span class="dot"></span><span>${lessonsLabel(DB.lessonCount(c))}</span></div>
    <div class="ccard-b">${sub}<span class="meta">${icon("clock", "", 13)}${c.hours}${L("س", "h")}</span></div>
  </a>`;
}
function footerHTML() {
  return `<div class="footer"><div class="divider"></div>
    <div class="logo-chip">${logoImg(44)}</div>
    <div class="f-t">${L("الخطوة أكاديمي — منصة تعليمية", "Al-Khotwa Academy — Learning platform")}</div>
    <div class="f-l">${L("نسخة تجريبية · بيانات وهمية", "Prototype · demo data")}</div>
  </div>`;
}

/* ---------- 1) السبليش ---------- */
function screenSplash() {
  setTimeout(() => {
    if (CURRENT.name === "") location.hash = S.user ? "#/home" : "#/auth";
  }, 1500);
  return `<div class="splash"><div class="splash-in">
    <div class="logo-chip" style="box-shadow:0 22px 60px -34px rgba(0,0,0,.55)">${logoImg(112)}</div>
    <div class="slogan">${L("كل خطوة بتبني مستقبلك", "Every step builds your future")}</div>
    <div class="s-sub">AL-KHOTWA ACADEMY</div>
    <div class="s-bar"><i></i></div>
  </div></div>`;
}

/* ---------- 2) الدخول / إنشاء حساب ---------- */
const AUTH = { mode: "login", role: "student", pw: "" };

function screenAuth() {
  const roles = [
    ["student", "user", L("طالب", "Student")],
    ["parent", "users", L("ولي أمر", "Parent")],
    ["teacher", "headset", L("محاضر", "Teacher")]
  ];
  return `<div class="page">
    <div class="auth-hero">
      <div class="logo-chip">${logoImg(46)}</div>
      <div class="h1">${L("أهلاً بيك في الخطوة", "Welcome to Al-Khotwa")}</div>
      <div class="sub">${L("اختار نوع حسابك وابدأ التعلّم", "Choose your account type to start")}</div>
    </div>

    <div class="roles">
      ${roles.map(([id, ic, label]) => `<button class="role ${AUTH.role === id ? "on" : ""}" data-act="role:${id}">
        <span class="r-ic">${icon(ic, "", 20)}</span><span class="r-t">${label}</span></button>`).join("")}
    </div>

    <div style="margin:18px 0 12px">
      <div class="seg">
        <button class="${AUTH.mode === "login" ? "on" : ""}" data-act="authmode:login">${L("دخول", "Sign in")}</button>
        <button class="${AUTH.mode === "signup" ? "on" : ""}" data-act="authmode:signup">${L("حساب جديد", "Sign up")}</button>
      </div>
    </div>

    ${AUTH.mode === "signup" ? `<div class="field" style="margin-bottom:10px">
      <div class="field-wrap"><label>${L("الاسم", "Name")}</label><input id="f-name" placeholder="${L("اسمك بالكامل", "Your full name")}"></div>
    </div>` : ""}

    <div class="field" style="margin-bottom:10px">
      <div class="field-wrap"><label>${L("رقم الموبايل", "Mobile number")}</label>
        <input id="f-phone" inputmode="numeric" placeholder="01xxxxxxxxx" value="${S.user ? esc(S.user.phone) : ""}"></div>
    </div>

    <div class="field">
      <div class="field-wrap"><label>${L("كلمة السر", "Password")}</label>
        <input id="f-pass" type="password" placeholder="••••••••" data-act="noop"></div>
    </div>

    <ul class="crit" id="crit">
      <li data-r="len">${icon("check", "", 13)}${L("8 أحرف على الأقل", "At least 8 characters")}</li>
      <li data-r="num">${icon("check", "", 13)}${L("رقم واحد على الأقل", "At least one number")}</li>
      <li data-r="match">${icon("check", "", 13)}${L("كلمتا السر متطابقتان", "Passwords match")}</li>
    </ul>

    <button class="btn btn-p btn-block" style="margin-top:20px" data-act="login">
      ${AUTH.mode === "login" ? L("دخول", "Sign in") : L("إنشاء الحساب", "Create account")}
    </button>

    <div class="center tiny" style="margin-top:14px">
      ${L("نسخة تجريبية — الدخول وهمي ومفيش دفع حقيقي", "Prototype — demo sign-in, no real payments")}
    </div>
    ${footerHTML()}
  </div>`;
}

/* ---------- 3) الرئيسية ---------- */
function screenHome() {
  const cont = DB.courseById("anatomy");
  const pct = S.progress[cont.id] || 0;
  const flat = [];
  cont.chapters.forEach((ch) => ch.lessons.forEach((l) => flat.push([ch.t, l])));
  const idx = Math.min(flat.length - 1, Math.round((pct / 100) * flat.length));
  const nextLesson = flat[idx];

  return `<div class="page">
    <div style="margin:10px 0 16px">
      <div class="tiny">${L("صباح الخير", "Good morning")}</div>
      <div class="h1" style="margin:0">${esc(userName().split(" ")[0])}</div>
      <div class="sub">${L("الثالث الثانوي · مدارس لغات", "Grade 12 · Language school")}</div>
    </div>

    <a class="searchbar" href="#/courses">
      ${icon("search", "", 17)}<span style="flex:1;font-size:14px">${L("دوّر على كورس أو محاضر", "Search courses or teachers")}</span>
    </a>

    <div class="sec">
      ${secHead(L("أكمل المشاهدة", "Continue watching"))}
      <a class="card pad-card" style="display:block" href="#/lesson/${cont.id}/0">
        <div class="rowflex" style="gap:12px">
          <div style="width:104px;flex:0 0 auto">${artHTML(cont, { tag: false, lbl: false, ic: 30 })}</div>
          <div style="flex:1;min-width:0">
            <div class="tiny" style="margin-bottom:2px">${L("الدرس", "Lesson")} ${idx + 1} · ${esc(nextLesson[0])}</div>
            <div class="h3" style="font-size:15px;line-height:1.4">${esc(cont.t)}</div>
            <div class="rowflex" style="margin-top:8px;gap:8px">
              <div class="prog" style="flex:1"><i style="width:${pct}%"></i></div>
              <span class="tiny">${pct}%</span>
            </div>
          </div>
          <span class="btn btn-p btn-sm" style="width:38px;height:38px;padding:0;border-radius:50%">${icon("play", "", 14)}</span>
        </div>
      </a>
    </div>

    <div class="rowflex" style="gap:10px;margin-top:14px">
      <a class="card-flat" style="flex:1;padding:12px 14px" href="#/wallet">
        <div class="tiny">${L("نقاطك", "Points")}</div>
        <div class="strong" style="font-size:16px">${nf(S.points)} ${L("خطوة", "steps")}</div>
      </a>
      <a class="card-flat" style="flex:1;padding:12px 14px" href="#/wallet">
        <div class="tiny">${L("المحفظة", "Wallet")}</div>
        <div class="strong" style="font-size:16px">${nf(S.wallet)} <span class="tiny">ج.م</span></div>
      </a>
    </div>

    <div class="sec">
      ${secHead(L("الكورسات", "Courses"), "/courses")}
      <div class="hscroll" style="display:flex;gap:12px;overflow-x:auto;padding:4px 16px 10px;margin:0 -16px;scroll-snap-type:x mandatory">
        ${DB.courses.slice(0, 5).map((c) => courseCard(c)).join("")}
      </div>
    </div>

    <div class="sec">
      ${secHead(L("الباقات", "Packages"), "/packages")}
      <div class="hscroll" style="display:flex;gap:12px;overflow-x:auto;padding:4px 16px 10px;margin:0 -16px;scroll-snap-type:x mandatory">
        ${DB.packages.map((p) => `<a class="ccard" href="#/packages">
          ${artHTML(p, { tag: false })}
          <div class="ccard-t">${esc(p.t)}</div>
          <div class="ccard-b"><span class="price">${nf(p.price)}<span class="cur">ج.م</span></span>
            <span class="tiny" style="text-decoration:line-through">${nf(p.old)}</span></div>
        </a>`).join("")}
      </div>
    </div>

    <div class="sec">
      ${secHead(L("المحاضرين", "Teachers"), "/teachers")}
      <div class="hscroll" style="display:flex;gap:14px;overflow-x:auto;padding:4px 16px 6px;margin:0 -16px">
        ${DB.teachers.map((t) => `<a href="#/teacher/${t.id}" style="text-align:center;width:76px;flex:0 0 auto">
          ${avatarHTML(t, 58)}
          <div style="font-size:11.5px;font-weight:600;margin-top:6px;line-height:1.35">${esc(t.name.split(" ").slice(0, 2).join(" "))}</div>
        </a>`).join("")}
      </div>
    </div>

    <div class="sec">
      <div class="between" style="margin-bottom:12px">
        <div class="rowflex" style="gap:8px">
          <span class="logo-chip" style="padding:3px 5px">${logoImg(16)}</span>
          <div class="sec-t">${L("المتجر", "Store")}</div>
        </div>
        <a class="sec-more" href="#/store">${L("عرض الكل", "See all")}${icon("chev", "", 14)}</a>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        ${DB.products.slice(0, 4).map((p) => `<div class="card" style="padding:10px">
          ${artHTML(p, { tag: false, ic: 34 })}
          <div style="font-size:13px;font-weight:600;margin:8px 2px 4px;line-height:1.4">${esc(p.t)}</div>
          <div class="between" style="margin:0 2px">
            <span class="price" style="font-size:13.5px">${nf(p.price)}<span class="cur">ج.م</span></span>
          </div>
          <button class="btn btn-gray btn-block btn-sm" style="margin-top:8px" data-act="product:${p.id}">
            ${p.kind === "book" ? L("احجز", "Book") : L("اشتري", "Buy")}</button>
        </div>`).join("")}
      </div>
    </div>
    ${footerHTML()}
  </div>`;
}

/* ---------- أفعال مشتركة ---------- */
ACTS.role = (r) => { AUTH.role = r; S.role = r; render(); };
ACTS.authmode = (m) => { AUTH.mode = m; render(); };
ACTS.login = () => {
  const nameEl = $("#f-name");
  const phoneEl = $("#f-phone");
  const name = (nameEl && nameEl.value.trim()) || L("أحمد محمود", "Ahmed Mahmoud");
  const phone = (phoneEl && phoneEl.value.trim()) || "01012345678";
  S.user = { name, role: AUTH.role, phone };
  save();
  toast(L("أهلاً بيك يا ", "Welcome, ") + name.split(" ")[0]);
  location.hash = "#/home";
};
ACTS.bm = (id) => {
  const i = S.bookmarks.indexOf(id);
  if (i > -1) { S.bookmarks.splice(i, 1); toast(L("اتشال من المحفوظات", "Removed from saved")); }
  else { S.bookmarks.push(id); toast(L("اتحفظ في المحفوظات", "Saved")); }
  save(); render();
};
ACTS.back = () => {
  if (history.length > 1) history.back();
  else location.hash = "#/home";
};
ACTS["close-sheet"] = () => closeSheet();
ACTS.noop = () => {};

/* فحص كلمة السر لحظيًا */
function afterRenderAuth() {
  const pass = $("#f-pass");
  if (!pass) return;
  pass.addEventListener("input", () => {
    const v = pass.value;
    const rules = { len: v.length >= 8, num: /\d/.test(v), match: v.length >= 8 };
    document.querySelectorAll("#crit li").forEach((li) => {
      li.classList.toggle("ok", !!rules[li.dataset.r]);
    });
  });
}
function afterRender(name) {
  if (name === "auth") afterRenderAuth();
  if (name === "lesson") afterRenderLesson();
  if (name === "ask") afterRenderAsk();
}
