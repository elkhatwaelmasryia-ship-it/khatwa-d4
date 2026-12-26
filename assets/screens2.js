/* ============================================================
   شاشات: الكورسات (فلاتر) + صفحة الكورس
   ============================================================ */

function courseRow(c) {
  const enrolled = S.subs.includes(c.id);
  const sub = c.price === 0 ? `<span class="price free">${L("مجاني", "Free")}</span>` : money(c.price);
  return `<a class="card" style="display:flex;gap:12px;padding:10px;margin-bottom:10px;align-items:center" href="#/course/${c.id}">
    <div style="width:104px;flex:0 0 auto">${artHTML(c, { tag: false, lbl: false, ic: 26 })}</div>
    <div style="flex:1;min-width:0">
      <div class="tiny" style="margin-bottom:1px">${esc(DB.catLabel(c.cat))}</div>
      <div style="font-size:14px;font-weight:700;line-height:1.4">${esc(c.t)}</div>
      <div class="rowflex" style="gap:8px;margin-top:4px">
        ${ratingHTML(c.rating)}<span class="dot"></span><span class="meta">${lessonsLabel(DB.lessonCount(c))}</span>
      </div>
      <div class="between" style="margin-top:6px">
        ${sub}
        ${enrolled ? `<span class="tagx green">${L("مشترك", "Enrolled")}</span>` : ""}
      </div>
    </div>
  </a>`;
}

function screenCourses() {
  const cats = DB.cats;
  const q = (S.query || "").trim();
  let list = DB.courses.filter((c) => (S.filterCat === "all" || c.cat === S.filterCat));
  if (q) list = list.filter((c) => (c.t + " " + c.en + " " + DB.catLabel(c.cat)).includes(q));
  if (S.sort === "price") list = list.slice().sort((a, b) => a.price - b.price);
  if (S.sort === "lessons") list = list.slice().sort((a, b) => DB.lessonCount(b) - DB.lessonCount(a));
  if (S.sort === "rate") list = list.slice().sort((a, b) => b.rating - a.rating);
  const sortLabel = S.sort === "price" ? L("الأقل سعرًا", "Lowest price") : S.sort === "lessons" ? L("الأكثر دروسًا", "Most lessons") : L("الأعلى تقييمًا", "Top rated");

  return `<div class="page">
    <div class="searchbar" style="margin-bottom:12px">
      ${icon("search", "", 17)}
      <input id="q" placeholder="${L("ابحث في الكورسات", "Search courses")}" value="${esc(q)}" data-act="noop">
    </div>
    <div class="chips">
      ${cats.map((c) => `<button class="chip ${S.filterCat === c.id ? "on" : ""}" data-act="cat:${c.id}">${esc(isEn() ? c.en : c.ar)}</button>`).join("")}
    </div>
    <div class="between" style="margin:14px 0 10px">
      <div class="tiny">${list.length} ${L("كورسات", "courses")}</div>
      <button class="chip" data-act="sortsheet">${icon("filter", "", 15)}${sortLabel}</button>
    </div>
    ${list.length ? list.map(courseRow).join("") : `<div class="empty"><div class="e-ic">${icon("search", "", 26)}</div>
      ${L("مفيش نتائج للبحث ده", "No results for this search")}</div>`}
    ${footerHTML()}
  </div>`;
}

/* ---------- صفحة الكورس ---------- */
function screenCourse(id) {
  const c = DB.courseById(id) || DB.courses[0];
  const t = DB.teacherById(c.teacher);
  const enrolled = S.subs.includes(c.id) || c.price === 0;
  const reviews = [
    { n: "سلمى محمد", r: 5, t: "شرح منظم جدًا، والرسومات بتخلي الفهم أسهل بكتير.", d: "قبل 5 أيام" },
    { n: "كريم عادل", r: 5, t: "أحسن حاجة إن كل درس وراه ملف ملخص.", d: "قبل أسبوع" },
    { n: "مي حسن", r: 4, t: "محتاجة فيديوهات أقصر شوية، غير كده ممتاز.", d: "قبل أسبوعين" }
  ];

  return `<div class="page" style="padding-bottom:112px">
    <div style="margin:6px 0 14px">${artHTML(c, { bm: true, ic: 54 })}</div>
    <div class="tiny">${esc(DB.catLabel(c.cat))}</div>
    <div class="h1" style="font-size:23px;margin:2px 0 8px">${esc(c.t)}</div>

    <a class="rowflex" href="#/teacher/${t.id}" style="gap:10px;margin-bottom:10px">
      ${avatarHTML(t, 36)}
      <div style="flex:1">
        <div style="font-size:13.5px;font-weight:600;display:flex;align-items:center;gap:5px">
          ${esc(t.name)} <span class="badge-v">${icon("verified", "", 14)}</span></div>
        <div class="tiny">${esc(t.job)}</div>
      </div>
      ${icon("chev", "chev", 18)}
    </a>

    <div class="rowflex" style="gap:10px;flex-wrap:wrap;margin-bottom:14px">
      ${ratingHTML(c.rating, c.reviews)}
      <span class="dot"></span>
      <span class="meta">${icon("play", "", 13)}${lessonsLabel(DB.lessonCount(c))}</span>
      <span class="dot"></span>
      <span class="meta">${icon("clock", "", 13)}${c.hours} ${L("ساعة", "hours")}</span>
      <span class="dot"></span>
      <span class="meta">${icon("certificate", "", 13)}${L("شهادة", "Certificate")}</span>
    </div>

    <div class="card pad-card" style="margin-bottom:18px">
      <div class="h3" style="margin-bottom:6px">${L("عن الكورس", "About")}</div>
      <div class="sub" style="margin:0">${esc(c.about)}</div>
    </div>

    <div class="sec-h"><div class="sec-t">${L("المحتوى", "Content")}</div>
      <div class="tiny">${c.chapters.length} ${L("فصول", "chapters")} · ${lessonsLabel(DB.lessonCount(c))}</div></div>
    <div class="list">
      ${c.chapters.map((ch, i) => {
        const free = ch.lessons.some((l) => l[2] === 1);
        const open = enrolled || free;
        return `<div class="chap">
          <div class="chap-h">
            <span class="chap-n">${i + 1}</span>
            <div class="chap-t">${esc(ch.t)}<div class="chap-s">${ch.lessons.length} ${L("دروس", "lessons")}</div></div>
            ${open ? `<span class="tiny" style="color:var(--ok)">${L("مفتوح", "Open")}</span>` : `<span style="color:var(--label-3)">${icon("lock", "", 16)}</span>`}
          </div>
          <div class="chap-body">
            ${ch.lessons.map((l, j) => {
              const unlocked = enrolled || l[2] === 1;
              return `<button class="lesson ${unlocked ? "" : "locked"}" ${unlocked ? `data-nav="/lesson/${c.id}/${i}-${j}"` : `data-act="locked"`}>
                <span class="lesson-ic">${unlocked ? icon("play", "", 13) : icon("lock", "", 13)}</span>
                <span class="lesson-t">${esc(l[0])}</span>
                <span class="lesson-d">${l[1]}</span>
              </button>`;
            }).join("")}
          </div>
        </div>`;
      }).join("")}
    </div>

    <div class="sec">
      ${secHead(L("التقييمات", "Reviews"))}
      <div class="card pad-card" style="margin-bottom:12px">
        <div class="rowflex" style="gap:14px">
          <div style="text-align:center">
            <div style="font-size:30px;font-weight:700;line-height:1">${c.rating}</div>
            <div style="margin-top:4px">${ratingHTML(c.rating)}</div>
            <div class="tiny" style="margin-top:2px">${c.reviews} ${L("تقييم", "reviews")}</div>
          </div>
          <div style="flex:1">
            ${[5, 4, 3, 2, 1].map((n) => {
              const w = n === 5 ? 78 : n === 4 ? 16 : n === 3 ? 4 : n === 2 ? 1 : 1;
              return `<div class="rowflex" style="gap:8px;margin-bottom:4px">
                <span class="tiny" style="width:8px">${n}</span>
                <div class="prog" style="flex:1;height:5px"><i style="width:${w}%;background:var(--star)"></i></div>
                <span class="tiny" style="width:22px">${w}%</span></div>`;
            }).join("")}
          </div>
        </div>
      </div>
      ${reviews.map((r) => `<div class="card pad-card" style="margin-bottom:10px">
        <div class="between" style="margin-bottom:4px">
          <div class="rowflex" style="gap:8px"><span class="avatar" style="width:28px;height:28px;--tint:#EEF0F4;--tint-ink:#48505E;font-size:11px">${esc(initials(r.n))}</span>
            <span style="font-size:13px;font-weight:600">${esc(r.n)}</span></div>
          <span class="tiny">${r.d}</span>
        </div>
        <div style="margin-bottom:4px">${ratingHTML(r.r)}</div>
        <div class="sub" style="margin:0;font-size:13px">${esc(r.t)}</div>
      </div>`).join("")}
    </div>

    <div class="sec">
      ${secHead(L("المحاضر", "Instructor"))}
      <a class="card pad-card" style="display:block" href="#/teacher/${t.id}">
        <div class="rowflex" style="gap:12px">
          ${avatarHTML(t, 52)}
          <div style="flex:1">
            <div style="font-size:15px;font-weight:700;display:flex;align-items:center;gap:5px">${esc(t.name)} <span class="badge-v">${icon("verified", "", 14)}</span></div>
            <div class="tiny">${esc(t.job)}</div>
            <div class="rowflex" style="gap:10px;margin-top:4px">
              ${ratingHTML(t.rating)}<span class="meta">${nf(t.students)} ${L("طالب", "students")}</span>
            </div>
          </div>
          ${icon("chev", "chev", 18)}
        </div>
      </a>
    </div>
    ${footerHTML()}

    <div class="buybar">
      <div class="between" style="gap:12px">
        <div>
          <div class="tiny">${enrolled ? L("الكورس مفتوح لك", "Full access") : L("سعر الكورس", "Price")}</div>
          <div style="font-size:18px;font-weight:700">${enrolled ? `<span style="color:var(--ok)">${L("أنت مشترك", "Enrolled")}</span>` : money(c.price)}</div>
        </div>
        ${enrolled
          ? `<button class="btn btn-p" data-nav="/lesson/${c.id}/0">${icon("play", "", 16)}${L("ابدأ الدرس", "Start")}</button>`
          : `<button class="btn btn-p" data-act="sub:${c.id}">${L("اشترك في الكورس", "Subscribe")}</button>`}
      </div>
    </div>
  </div>`;
}

/* ---------- أفعال ---------- */
ACTS.cat = (id) => { S.filterCat = id; save(); render(); };
ACTS.locked = () => toast(L("الفصل مقفول — اشترك للوصول", "Locked — subscribe to unlock"));
ACTS.sortsheet = () => {
  const opts = [["rate", L("الأعلى تقييمًا", "Top rated")], ["price", L("الأقل سعرًا", "Lowest price")], ["lessons", L("الأكثر دروسًا", "Most lessons")]];
  openSheet(`<h3>${L("ترتيب الكورسات", "Sort courses")}</h3>
    <div class="list" style="margin-top:12px">
      ${opts.map(([v, l]) => `<button class="row" data-act="sort:${v}">
        <div class="row-main"><div class="row-t">${l}</div></div>
        ${S.sort === v ? `<span style="color:var(--acc-ink)">${icon("check", "", 18)}</span>` : ""}
      </button>`).join("")}
    </div>`);
};
ACTS.sort = (v) => { S.sort = v; save(); closeSheet(); render(); };

ACTS.sub = (id) => {
  const c = DB.courseById(id);
  if (!c) return;
  openSheet(`<h3>${L("الاشتراك في الكورس", "Enroll")}</h3>
    <div class="sub">${esc(c.t)}</div>
    <div class="card pad-card" style="margin-bottom:14px">
      <div class="between"><span class="muted">${L("السعر", "Price")}</span><span class="strong">${moneyTxt(c.price)}</span></div>
      <div class="between" style="margin-top:6px"><span class="muted">${lessonsLabel(DB.lessonCount(c))}</span><span class="tiny">${L("وصول دائم", "Lifetime")}</span></div>
    </div>
    <div class="tiny" style="margin-bottom:8px">${L("طريقة الدفع", "Payment method")}</div>
    <div class="list" style="margin-bottom:14px">
      ${[["credit", "فيزا / ماستركارد", "Visa / Mastercard"], ["wallet", "فودافون كاش", "Vodafone Cash"], ["wallet", "إنستاباي", "InstaPay"], ["wallet", "محفظة الخطوة", "Khatwa Wallet"], ["bag", "فوري", "Fawry"]]
        .map(([ic, ar, en], i) => `<button class="row" data-act="pay:${i}">
          <span class="row-ic">${icon(ic, "", 18)}</span>
          <div class="row-main"><div class="row-t">${isEn() ? en : ar}</div></div>
          ${icon("chev", "chev", 18)}
        </button>`).join("")}
    </div>
    <button class="btn btn-p btn-block" data-act="confirm:${id}">${L("تأكيد الاشتراك", "Confirm")} · ${moneyTxt(c.price)}</button>
    <div class="center tiny" style="margin-top:10px">${L("دفع تجريبي — مفيش أي مبلغ حقيقي", "Demo payment — no real charge")}</div>`);
};
ACTS.pay = (i) => toast(L("طريقة دفع تجريبية", "Demo payment method"));
ACTS.confirm = (id) => {
  if (!S.subs.includes(id)) S.subs.push(id);
  S.progress[id] = S.progress[id] || 0;
  save(); closeSheet();
  toast(L("تم الاشتراك — بالنجاح", "Enrolled successfully"));
  render();
};
