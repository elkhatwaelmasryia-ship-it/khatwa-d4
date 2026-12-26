/* ============================================================
   شاشات: الحساب + كورساتي + المحفوظات + الإشعارات + المحفظة
   ============================================================ */

function screenAccount() {
  const roleLabel = S.role === "parent" ? L("ولي أمر", "Parent") : S.role === "teacher" ? L("محاضر", "Teacher") : L("طالب · الثالث الثانوي", "Student · Grade 12");
  const unread = DB.notifications.filter((n) => n.unread && !S.notifRead).length;
  const mine = S.subs.length;

  const rows = [
    ["/my-courses", "grid", L("كورساتي", "My courses"), `${mine} ${L("كورس", "courses")}`, ""],
    ["/saved", "bookmark", L("المحفوظات", "Saved"), `${S.bookmarks.length} ${L("كورس", "courses")}`, ""],
    ["/notifications", "bell", L("الإشعارات", "Notifications"), "", unread ? `${unread}` : ""],
    ["/wallet", "wallet", L("المحفظة", "Wallet"), moneyTxt(S.wallet), ""],
    ["/settings", "settings", L("الإعدادات", "Settings"), "", ""],
    ["/support", "headset", L("الدعم الفني", "Support"), "", ""],
    ["/admin", "shield", L("لوحة الأدمن", "Admin dashboard"), L("نسخة خفيفة", "Light"), ""]
  ];

  return `<div class="page">
    <div class="card pad-card" style="margin:8px 0 16px">
      <div class="rowflex" style="gap:14px">
        <span class="avatar" style="width:58px;height:58px;--tint:var(--acc-soft);--tint-ink:var(--acc-ink);font-size:20px">${esc(initials(userName()))}</span>
        <div style="flex:1">
          <div class="h3">${esc(userName())}</div>
          <div class="tiny">${roleLabel}</div>
          <div class="tiny" style="margin-top:2px">${esc((S.user && S.user.phone) || "01012345678")}</div>
        </div>
        <button class="btn-icon" data-act="editprofile" aria-label="${L("تعديل", "Edit")}">${icon("edit", "", 18)}</button>
      </div>
      <div class="rowflex" style="gap:10px;margin-top:16px">
        <div style="flex:1;text-align:center">
          <div class="strong" style="font-size:17px">${mine}</div><div class="tiny">${L("كورس", "courses")}</div>
        </div>
        <div style="width:1px;height:26px;background:var(--sep)"></div>
        <div style="flex:1;text-align:center">
          <div class="strong" style="font-size:17px">${nf(S.points)}</div><div class="tiny">${L("خطوة", "steps")}</div>
        </div>
        <div style="width:1px;height:26px;background:var(--sep)"></div>
        <div style="flex:1;text-align:center">
          <div class="strong" style="font-size:17px">${nf(S.wallet)}</div><div class="tiny">${L("ج.م", "EGP")}</div>
        </div>
      </div>
    </div>

    <div class="list">
      ${rows.map(([href, ic, t, s, badge]) => `<a class="row" href="#${href}">
        <span class="row-ic">${icon(ic, "", 18)}</span>
        <div class="row-main"><div class="row-t">${t}</div>${s ? `<div class="row-s">${s}</div>` : ""}</div>
        <div class="row-end">
          ${badge ? `<span class="tagx">${badge}</span>` : ""}
          ${icon("chev", "chev", 18)}
        </div>
      </a>`).join("")}
    </div>

    <div class="list" style="margin-top:14px">
      <button class="row" data-act="logout">
        <span class="row-ic" style="background:#FDEDED;color:#C0392B">${icon("logout", "", 18)}</span>
        <div class="row-main"><div class="row-t" style="color:#C0392B">${L("تسجيل الخروج", "Sign out")}</div></div>
      </button>
    </div>
    ${footerHTML()}
  </div>`;
}

function screenMyCourses() {
  const mine = DB.courses.filter((c) => S.subs.includes(c.id));
  const active = mine.filter((c) => (S.progress[c.id] || 0) < 100);
  const done = mine.filter((c) => (S.progress[c.id] || 0) >= 100);
  const tab = S.myTab || "active";
  const list = tab === "active" ? active : done;

  return `<div class="page">
    <div class="seg" style="margin:8px 0 14px">
      <button class="${tab === "active" ? "on" : ""}" data-act="mytab:active">${L("الجارية", "In progress")} (${active.length})</button>
      <button class="${tab === "done" ? "on" : ""}" data-act="mytab:done">${L("المكتملة", "Completed")} (${done.length})</button>
    </div>
    ${list.length ? list.map((c) => {
      const pct = S.progress[c.id] || 0;
      return `<a class="card pad-card" style="display:block;margin-bottom:10px" href="#/course/${c.id}">
        <div class="rowflex" style="gap:12px">
          <div style="width:92px;flex:0 0 auto">${artHTML(c, { tag: false, lbl: false, ic: 24 })}</div>
          <div style="flex:1;min-width:0">
            <div style="font-size:14px;font-weight:700;line-height:1.4">${esc(c.t)}</div>
            <div class="tiny" style="margin-top:2px">${esc(DB.teacherById(c.teacher).name)}</div>
            <div class="rowflex" style="gap:8px;margin-top:8px">
              <div class="prog" style="flex:1"><i style="width:${pct}%"></i></div><span class="tiny">${pct}%</span>
            </div>
          </div>
        </div>
      </a>`;
    }).join("") : `<div class="empty"><div class="e-ic">${icon("grid", "", 26)}</div>
      ${L("مفيش كورسات هنا لسه", "Nothing here yet")}
      <div style="margin-top:14px"><a class="btn btn-s btn-sm" href="#/courses">${L("اتفرج على الكورسات", "Browse courses")}</a></div></div>`}
    ${footerHTML()}
  </div>`;
}

function screenSaved() {
  const list = DB.courses.filter((c) => S.bookmarks.includes(c.id));
  return `<div class="page">
    <div class="tiny" style="margin:8px 0 12px">${list.length} ${L("كورس محفوظ", "saved courses")}</div>
    ${list.length ? list.map(courseRow).join("") : `<div class="empty"><div class="e-ic">${icon("bookmark", "", 26)}</div>
      ${L("مفيش كورسات محفوظة", "No saved courses")}
      <div style="margin-top:14px"><a class="btn btn-s btn-sm" href="#/courses">${L("اتفرج على الكورسات", "Browse courses")}</a></div></div>`}
    ${footerHTML()}
  </div>`;
}

function screenNotif() {
  return `<div class="page">
    <div class="between" style="margin:8px 0 12px">
      <div class="tiny">${L("آخر التحديثات", "Latest updates")}</div>
      <button class="chip" data-act="readall">${icon("check", "", 14)}${L("تحديد الكل كمقروء", "Mark all read")}</button>
    </div>
    <div class="list">
      ${DB.notifications.map((n) => {
        const unread = n.unread && !S.notifRead;
        return `<div class="row">
          <span class="row-ic">${icon(n.ic, "", 18)}</span>
          <div class="row-main">
            <div class="row-t" style="display:flex;align-items:center;gap:6px">${esc(n.t)}
              ${unread ? `<span style="width:6px;height:6px;border-radius:50%;background:var(--acc);display:inline-block"></span>` : ""}</div>
            <div class="row-s">${esc(n.s)}</div>
          </div>
          <span class="tiny" style="flex:0 0 auto">${esc(n.time)}</span>
        </div>`;
      }).join("")}
    </div>
    ${footerHTML()}
  </div>`;
}

function screenWallet() {
  return `<div class="page">
    <div class="card pad-card" style="margin:8px 0 12px;background:var(--acc);color:#fff;border:0">
      <div class="tiny" style="color:rgba(255,255,255,.75)">${L("رصيد المحفظة", "Wallet balance")}</div>
      <div style="font-size:32px;font-weight:700;margin:4px 0 12px">${nf(S.wallet)} <span style="font-size:14px;opacity:.8">ج.م</span></div>
      <div class="rowflex" style="gap:10px">
        <button class="btn btn-sm" style="background:rgba(255,255,255,.18);color:#fff" data-act="topup">${icon("plus", "", 16)}${L("إضافة رصيد", "Add credit")}</button>
        <button class="btn btn-sm" style="background:rgba(255,255,255,.18);color:#fff" data-act="soon">${icon("send", "", 16)}${L("تحويل", "Transfer")}</button>
      </div>
    </div>

    <div class="card pad-card" style="margin-bottom:16px">
      <div class="between">
        <div>
          <div class="tiny">${L("نقاط الخطوة", "Khatwa steps")}</div>
          <div class="strong" style="font-size:20px">${nf(S.points)}</div>
        </div>
        <div style="text-align:left">
          <div class="tiny">${L("باقي", "Remaining")}</div>
          <div class="strong">${365 - S.points} ${L("لكورس مجاني", "to a free course")}</div>
        </div>
      </div>
      <div class="prog" style="margin-top:12px"><i style="width:${Math.min(100, Math.round((S.points / 365) * 100))}%"></i></div>
    </div>

    <div class="sec-h"><div class="sec-t">${L("العمليات", "Transactions")}</div></div>
    <div class="list">
      ${DB.txns.map((x) => `<div class="row">
        <span class="row-ic" style="background:${x.v > 0 ? "var(--ok-soft)" : "var(--sep)"};color:${x.v > 0 ? "var(--ok)" : "var(--label-2)"}">
          ${icon(x.v > 0 ? "plus" : "credit", "", 18)}</span>
        <div class="row-main"><div class="row-t">${esc(x.t)}</div><div class="row-s">${esc(x.time)}</div></div>
        <span class="strong" dir="ltr" style="color:${x.v > 0 ? "var(--ok)" : "var(--label)"}">${x.v > 0 ? "+" : ""}${nf(x.v)}</span>
      </div>`).join("")}
    </div>
    ${footerHTML()}
  </div>`;
}

/* ---------- أفعال ---------- */
ACTS.logout = () => {
  S.user = null; save();
  toast(L("تم تسجيل الخروج", "Signed out"));
  location.hash = "#/auth";
};
ACTS.readall = () => { S.notifRead = true; save(); render(); toast(L("كل الإشعارات اتقريت", "All marked read")); };
ACTS.mytab = (t) => { S.myTab = t; save(); render(); };
ACTS.editprofile = () => openSheet(`<h3>${L("تعديل البيانات", "Edit profile")}</h3>
  <div class="sub">${L("البيانات هنا تجريبية ومش بتتحفظ على سيرفر", "Demo data, not stored on a server")}</div>
  <div class="field" style="margin-bottom:10px"><div class="field-wrap"><label>${L("الاسم", "Name")}</label>
    <input id="p-name" value="${esc(userName())}"></div></div>
  <div class="field" style="margin-bottom:14px"><div class="field-wrap"><label>${L("رقم الموبايل", "Mobile")}</label>
    <input id="p-phone" value="${esc((S.user && S.user.phone) || "01012345678")}"></div></div>
  <button class="btn btn-p btn-block" data-act="saveprofile">${L("حفظ", "Save")}</button>`);
ACTS.saveprofile = () => {
  const n = $("#p-name"), p = $("#p-phone");
  S.user = Object.assign({}, S.user, { name: (n && n.value.trim()) || userName(), phone: (p && p.value.trim()) || "" });
  save(); closeSheet(); render(); toast(L("اتحفظت البيانات", "Profile saved"));
};
ACTS.topup = () => openSheet(`<h3>${L("إضافة رصيد", "Add credit")}</h3>
  <div class="sub">${L("اختار المبلغ وطريقة الدفع", "Choose an amount")}</div>
  <div class="rowflex" style="gap:8px;margin-bottom:14px">
    ${[100, 200, 500].map((v) => `<button class="chip" data-act="topupamt:${v}">${v} ${L("ج.م", "EGP")}</button>`).join("")}
  </div>
  <div class="list">
    ${["فودافون كاش", "إنستاباي", "فيزا / ماستركارد"].map((m, i) => `<button class="row" data-act="topupok:${100 + i * 100}">
      <span class="row-ic">${icon("wallet", "", 18)}</span>
      <div class="row-main"><div class="row-t">${m}</div></div>${icon("chev", "chev", 18)}</button>`).join("")}
  </div>`);
ACTS.topupamt = (v) => { S.wallet += Number(v); save(); closeSheet(); render(); toast(L("تمت إضافة ", "Added ") + v + L(" ج.م", " EGP")); };
ACTS.topupok = (v) => { S.wallet += Number(v); save(); closeSheet(); render(); toast(L("تمت إضافة ", "Added ") + v + L(" ج.م", " EGP")); };
