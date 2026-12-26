/* ============================================================
   شاشات: المحاضرين + صفحة محاضر + الباقات + المتجر
   ============================================================ */

function screenTeachers() {
  const grid = S.teacherView === "grid";
  return `<div class="page">
    <div class="between" style="margin:8px 0 14px">
      <div class="tiny">${DB.teachers.length} ${L("محاضر", "teachers")}</div>
      <div class="seg" style="width:110px">
        <button class="${grid ? "" : "on"}" data-act="tview:list">${icon("list", "", 16)}</button>
        <button class="${grid ? "on" : ""}" data-act="tview:grid">${icon("gridView", "", 16)}</button>
      </div>
    </div>

    ${grid ? `<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      ${DB.teachers.map((t) => `<a class="card" style="padding:14px;text-align:center" href="#/teacher/${t.id}">
        <div style="display:flex;justify-content:center">${avatarHTML(t, 56)}</div>
        <div style="font-size:13px;font-weight:700;margin-top:8px;line-height:1.35">${esc(t.name)}</div>
        <div class="tiny" style="margin-top:2px">${esc(t.job.split("·")[0])}</div>
        <div style="margin-top:6px">${ratingHTML(t.rating)}</div>
      </a>`).join("")}
    </div>` : `<div class="list">
      ${DB.teachers.map((t) => `<a class="row" href="#/teacher/${t.id}" style="align-items:flex-start;padding-top:12px;padding-bottom:12px">
        ${avatarHTML(t, 44)}
        <div class="row-main">
          <div class="row-t" style="display:flex;align-items:center;gap:5px">${esc(t.name)} <span class="badge-v">${icon("verified", "", 13)}</span></div>
          <div class="row-s">${esc(t.job)}</div>
          <div class="rowflex" style="gap:8px;margin-top:4px">
            ${ratingHTML(t.rating)}<span class="dot"></span><span class="tiny">${nf(t.students)} ${L("طالب", "students")}</span>
          </div>
        </div>
        ${icon("chev", "chev", 18)}
      </a>`).join("")}
    </div>`}
    ${footerHTML()}
  </div>`;
}

function screenTeacher(id) {
  const t = DB.teacherById(id) || DB.teachers[0];
  const courses = DB.courses.filter((c) => c.teacher === t.id);
  return `<div class="page">
    <div class="card pad-card center" style="padding:22px 18px">
      <div style="display:flex;justify-content:center">${avatarHTML(t, 84)}</div>
      <div class="h2" style="margin-top:12px;display:flex;align-items:center;justify-content:center;gap:6px">
        ${esc(t.name)} <span class="badge-v">${icon("verified", "", 16)}</span></div>
      <div class="sub">${esc(t.job)}</div>
      <div class="rowflex" style="justify-content:center;gap:22px;margin-top:16px">
        <div><div class="strong">${t.rating}</div><div class="tiny">${L("تقييم", "rating")}</div></div>
        <div style="width:1px;height:26px;background:var(--sep)"></div>
        <div><div class="strong">${nf(t.students)}</div><div class="tiny">${L("طالب", "students")}</div></div>
        <div style="width:1px;height:26px;background:var(--sep)"></div>
        <div><div class="strong">${courses.length}</div><div class="tiny">${L("كورس", "courses")}</div></div>
      </div>
    </div>

    <div class="sec">
      ${secHead(L("نبذة", "About"))}
      <div class="card pad-card"><div class="sub" style="margin:0">${esc(t.bio)}</div></div>
    </div>

    <div class="sec">
      ${secHead(L("كورسات المحاضر", "Courses"))}
      ${courses.length ? courses.map(courseRow).join("") : `<div class="empty"><div class="e-ic">${icon("grid", "", 26)}</div>${L("مفيش كورسات لسه", "No courses yet")}</div>`}
    </div>
    ${footerHTML()}
  </div>`;
}

function screenPackages() {
  return `<div class="page">
    <div class="tiny" style="margin:8px 0 12px">${L("باقات بتجمع أكتر من كورس بسعر أقل", "Bundles that save you money")}</div>

    ${DB.packages.map((p) => `<div class="card" style="padding:12px;margin-bottom:14px">
      ${artHTML(p, { tag: false, ic: 40 })}
      <div style="padding:4px 4px 0">
        <div class="h3" style="margin-top:10px">${esc(p.t)}</div>
        <div class="rowflex" style="gap:6px;flex-wrap:wrap;margin:8px 0 10px">
          ${p.courses.map((cid) => {
            const c = DB.courseById(cid);
            return `<span class="chip" style="height:26px;font-size:11px;padding:0 10px">${esc(c ? c.t : cid)}</span>`;
          }).join("")}
        </div>
        <div style="display:grid;gap:6px;margin-bottom:12px">
          ${p.features.map((f) => `<div class="rowflex" style="gap:8px;color:var(--label-2);font-size:12.5px">
            <span style="color:var(--ok)">${icon("check", "", 14)}</span>${esc(f)}</div>`).join("")}
        </div>
        <div class="between" style="margin-bottom:12px">
          <div class="rowflex" style="gap:8px">
            <span class="price" style="font-size:18px">${nf(p.price)}<span class="cur">ج.م</span></span>
            <span class="tiny" style="text-decoration:line-through">${nf(p.old)}</span>
            <span class="tagx green">${L("وفّر", "Save")} ${nf(p.old - p.price)}</span>
          </div>
        </div>
        <button class="btn btn-p btn-block" data-act="pkg:${p.id}">${L("اشترك في الباقة", "Subscribe to package")}</button>
      </div>
    </div>`).join("")}

    <div class="sec">
      ${secHead(L("عروض", "Offers"))}
      <div class="card pad-card" style="border-color:var(--acc-line);background:var(--acc-soft)">
        <div class="between">
          <div>
            <div class="tagx">${L("عرض محدود", "Limited")}</div>
            <div class="h3" style="margin-top:8px">${L("خصم إضافي 10٪ على باقة الثانوية", "Extra 10% off the secondary package")}</div>
            <div class="tiny" style="margin-top:4px">${L("العرض ينتهي 31 ديسمبر", "Ends Dec 31")}</div>
          </div>
        </div>
        <button class="btn btn-p btn-block" style="margin-top:12px" data-act="pkg:p-sec">${L("استخدم العرض", "Use offer")}</button>
      </div>
    </div>
    ${footerHTML()}
  </div>`;
}

function screenStore() {
  return `<div class="page">
    <div class="tiny" style="margin:8px 0 12px">${L("كتب ومذكرات ومنتجات الأكاديمية", "Books, notes and academy merch")}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      ${DB.products.map((p) => `<div class="card" style="padding:10px;display:flex;flex-direction:column">
        ${artHTML(p, { tag: false, ic: 36 })}
        <div style="font-size:13.5px;font-weight:700;margin:8px 2px 2px;line-height:1.4">${esc(p.t)}</div>
        <div class="tiny" style="margin:0 2px 8px;flex:1">${esc(p.note)}</div>
        <div class="between" style="margin:0 2px 8px">
          <span class="price" style="font-size:14px">${nf(p.price)}<span class="cur">ج.م</span></span>
        </div>
        <button class="btn btn-gray btn-block btn-sm" data-act="product:${p.id}">
          ${p.kind === "book" ? L("احجز", "Book") : L("اشتري", "Buy")}</button>
      </div>`).join("")}
    </div>
    ${footerHTML()}
  </div>`;
}

/* ---------- أفعال ---------- */
ACTS.tview = (v) => { S.teacherView = v; save(); render(); };
ACTS.product = (id) => {
  const p = DB.productById(id);
  if (!p) return;
  openSheet(`<h3>${esc(p.t)}</h3>
    <div class="sub">${esc(p.note)}</div>
    <div style="margin:4px 0 14px">${artHTML(p, { tag: false, ic: 40 })}</div>
    <div class="card pad-card" style="margin-bottom:14px">
      <div class="between"><span class="muted">${L("السعر", "Price")}</span><span class="strong">${moneyTxt(p.price)}</span></div>
      <div class="between" style="margin-top:6px"><span class="muted">${L("التوصيل", "Delivery")}</span><span class="tiny">${L("2–4 أيام عمل", "2–4 working days")}</span></div>
    </div>
    <button class="btn btn-p btn-block" data-act="productok:${p.id}">
      ${p.kind === "book" ? L("تأكيد الحجز", "Confirm booking") : L("إتمام الشراء", "Complete purchase")} · ${moneyTxt(p.price)}</button>
    <div class="center tiny" style="margin-top:10px">${L("طلب تجريبي — مفيش دفع حقيقي", "Demo order — no real payment")}</div>`);
};
ACTS.productok = (id) => {
  const p = DB.productById(id);
  closeSheet();
  toast((p.kind === "book" ? L("تم الحجز — هنتواصل معاك", "Booked — we'll contact you") : L("تم الطلب — شكرًا لك", "Order placed")));
};
ACTS.pkg = (id) => {
  const p = DB.packageById(id);
  if (!p) return;
  openSheet(`<h3>${esc(p.t)}</h3>
    <div class="sub">${p.courses.length} ${L("كورسات", "courses")} · ${L("توفير", "saving")} ${moneyTxt(p.old - p.price)}</div>
    <div class="list" style="margin-bottom:14px">
      ${p.courses.map((cid) => {
        const c = DB.courseById(cid);
        return `<div class="row"><span class="row-ic">${icon(c.icon, "", 18)}</span>
          <div class="row-main"><div class="row-t">${esc(c.t)}</div><div class="row-s">${DB.lessonCount(c)} ${L("درس", "lessons")}</div></div></div>`;
      }).join("")}
    </div>
    <div class="card pad-card" style="margin-bottom:14px">
      <div class="between"><span class="muted">${L("الإجمالي", "Total")}</span><span class="strong">${moneyTxt(p.price)}</span></div>
    </div>
    <button class="btn btn-p btn-block" data-act="pkgok:${p.id}">${L("تأكيد الاشتراك", "Confirm")} · ${moneyTxt(p.price)}</button>
    <div class="center tiny" style="margin-top:10px">${L("دفع تجريبي", "Demo payment")}</div>`);
};
ACTS.pkgok = (id) => {
  const p = DB.packageById(id);
  p.courses.forEach((cid) => { if (!S.subs.includes(cid)) S.subs.push(cid); });
  save(); closeSheet(); toast(L("تم تفعيل الباقة", "Package activated"));
  render();
};
