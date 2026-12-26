/* ============================================================
   شاشات: الإعدادات + الدعم + لوحة الأدمن + مساعد خطوة
   ============================================================ */

function screenSettings() {
  return `<div class="page">
    <div class="sec-h" style="margin-top:12px"><div class="sec-t">${L("المظهر", "Appearance")}</div></div>
    <div class="list">
      <div class="row">
        <span class="row-ic">${icon("moon", "", 18)}</span>
        <div class="row-main"><div class="row-t">${L("الوضع الليلي", "Dark mode")}</div>
          <div class="row-s">${L("بيتبع لون الأكسنت", "Follows the accent")}</div></div>
        <button class="switch ${S.theme === "dark" ? "on" : ""}" data-act="theme"><i></i></button>
      </div>
      <div class="row" style="display:block">
        <div class="rowflex" style="gap:10px;margin-bottom:10px">
          <span class="row-ic">${icon("sparkles", "", 18)}</span>
          <div class="row-main"><div class="row-t">${L("لون الأكسنت", "Accent colour")}</div></div>
        </div>
        <div class="swatches">
          ${ACCENTS.map((c) => `<button class="sw ${S.accent === c ? "on" : ""}" data-act="acc:${c}" aria-label="${c}">
            <i style="background:${c}"></i></button>`).join("")}
        </div>
      </div>
    </div>

    <div class="sec-h"><div class="sec-t">${L("اللغة", "Language")}</div></div>
    <div class="seg">
      <button class="${!isEn() ? "on" : ""}" data-act="lang:ar">العربية</button>
      <button class="${isEn() ? "on" : ""}" data-act="lang:en">English</button>
    </div>

    <div class="sec-h"><div class="sec-t">${L("الحساب", "Account")}</div></div>
    <div class="list">
      <button class="row" data-act="editprofile">
        <span class="row-ic">${icon("user", "", 18)}</span>
        <div class="row-main"><div class="row-t">${L("الاسم", "Name")}</div><div class="row-s">${esc(userName())}</div></div>
        ${icon("chev", "chev", 18)}
      </button>
      <button class="row" data-act="editprofile">
        <span class="row-ic">${icon("phone", "", 18)}</span>
        <div class="row-main"><div class="row-t">${L("رقم الموبايل", "Mobile")}</div><div class="row-s">${esc((S.user && S.user.phone) || "01012345678")}</div></div>
        ${icon("chev", "chev", 18)}
      </button>
    </div>

    <div class="sec-h"><div class="sec-t">${L("عن التطبيق", "About")}</div></div>
    <div class="list">
      <div class="row"><span class="row-ic">${icon("shield", "", 18)}</span>
        <div class="row-main"><div class="row-t">${L("الإصدار", "Version")}</div></div>
        <span class="tiny">1.0 (prototype)</span></div>
      <button class="row" data-act="soon"><span class="row-ic">${icon("note", "", 18)}</span>
        <div class="row-main"><div class="row-t">${L("سياسة الخصوصية", "Privacy policy")}</div></div>${icon("chev", "chev", 18)}</button>
      <button class="row" data-act="soon"><span class="row-ic">${icon("check", "", 18)}</span>
        <div class="row-main"><div class="row-t">${L("الشروط والأحكام", "Terms")}</div></div>${icon("chev", "chev", 18)}</button>
    </div>

    <div class="list" style="margin-top:14px">
      <button class="row" data-act="reset">
        <span class="row-ic" style="background:#FDEDED;color:#C0392B">${icon("x", "", 18)}</span>
        <div class="row-main"><div class="row-t" style="color:#C0392B">${L("مسح بيانات النموذج", "Reset demo data")}</div>
          <div class="row-s">${L("بيرجع كل حاجة زي الأول", "Restores defaults")}</div></div>
      </button>
    </div>
    ${footerHTML()}
  </div>`;
}

function screenSupport() {
  return `<div class="page">
    <div class="card pad-card" style="margin:8px 0 16px;text-align:center">
      <span class="row-ic" style="width:52px;height:52px;margin:0 auto">${icon("headset", "", 26)}</span>
      <div class="h3" style="margin-top:12px">${L("إحنا معاك", "We're here")}</div>
      <div class="tiny">${L("من 9ص لـ 11م · كل أيام الأسبوع", "9am–11pm · every day")}</div>
    </div>

    <div class="list">
      <a class="row" href="https://wa.me/201000000000" target="_blank" rel="noopener">
        <span class="row-ic">${icon("whatsapp", "", 18)}</span>
        <div class="row-main"><div class="row-t">${L("واتساب", "WhatsApp")}</div><div class="row-s">${L("أسرع طريقة للرد", "Fastest reply")}</div></div>
        ${icon("chev", "chev", 18)}
      </a>
      <a class="row" href="tel:+201000000000">
        <span class="row-ic">${icon("phone", "", 18)}</span>
        <div class="row-main"><div class="row-t">${L("اتصال", "Call")}</div><div class="row-s" dir="ltr" style="text-align:right">0100 000 0000</div></div>
        ${icon("chev", "chev", 18)}
      </a>
      <a class="row" href="mailto:support@alkhotwa.com">
        <span class="row-ic">${icon("mail", "", 18)}</span>
        <div class="row-main"><div class="row-t">${L("إيميل", "Email")}</div><div class="row-s">support@alkhotwa.com</div></div>
        ${icon("chev", "chev", 18)}
      </a>
    </div>

    <div class="sec-h"><div class="sec-t">${L("ابعتلنا رسالة", "Send a message")}</div></div>
    <div class="field" style="margin-bottom:10px"><div class="field-wrap"><label>${L("الموضوع", "Subject")}</label>
      <input id="s-sub" placeholder="${L("مثال: مشكلة في الاشتراك", "e.g. subscription issue")}"></div></div>
    <div class="field" style="margin-bottom:12px"><div class="field-wrap"><label>${L("الرسالة", "Message")}</label>
      <textarea id="s-msg" placeholder="${L("اكتب تفاصيل المشكلة…", "Describe the issue…")}"></textarea></div></div>
    <button class="btn btn-p btn-block" data-act="sendmsg">${icon("send", "", 16)}${L("إرسال", "Send")}</button>
    <div class="center tiny" style="margin-top:10px">${L("النموذج تجريبي — الرسالة مش بتتبعت فعليًا", "Demo form — nothing is actually sent")}</div>
    ${footerHTML()}
  </div>`;
}

function screenAdmin() {
  const a = DB.admin;
  const max = Math.max.apply(null, a.weeks);
  return `<div class="page">
    <div class="tiny" style="margin:8px 0 12px">${L("نظرة عامة · آخر 7 أيام", "Overview · last 7 days")}</div>

    <div class="stats">
      ${a.stats.map((s) => `<div class="stat">
        <div class="s-l">${esc(s.l)}</div>
        <div class="s-v">${s.v}<small>${esc(s.s)}</small></div>
      </div>`).join("")}
    </div>

    <div class="card pad-card" style="margin-top:12px">
      <div class="between" style="margin-bottom:8px">
        <div class="h3">${L("الاشتراكات", "Enrollments")}</div>
        <span class="tagx green">${icon("trend", "", 12)} +18%</span>
      </div>
      <div class="bars">
        ${a.weeks.map((v) => `<div class="b"><i style="height:${Math.round((v / max) * 100)}%"></i></div>`).join("")}
      </div>
      <div class="bar-lbls">${a.labels.map((l) => `<span>${l}</span>`).join("")}</div>
    </div>

    <div class="sec-h"><div class="sec-t">${L("آخر الاشتراكات", "Recent")}</div>
      <button class="sec-more" data-act="soon">${L("الكل", "All")}${icon("chev", "", 14)}</button></div>
    <div class="list">
      ${a.enrolls.map((e) => `<div class="row">
        <span class="avatar" style="width:34px;height:34px;--tint:#EEF0F4;--tint-ink:#48505E;font-size:12px">${esc(initials(e.n))}</span>
        <div class="row-main"><div class="row-t">${esc(e.n)}</div><div class="row-s">${esc(e.c)} · ${esc(e.t)}</div></div>
        <span class="strong" style="font-size:13px">${nf(e.p)}</span>
      </div>`).join("")}
    </div>

    <div class="sec-h"><div class="sec-t">${L("الكورسات", "Courses")}</div>
      <button class="sec-more" data-act="soon">${L("إضافة", "Add")}${icon("plus", "", 14)}</button></div>
    <div class="list">
      ${a.courses.map((c) => `<div class="row">
        <span class="row-ic">${icon("grid", "", 18)}</span>
        <div class="row-main"><div class="row-t">${esc(c.t)}</div><div class="row-s">${c.s} ${L("طالب", "students")}</div></div>
        <span class="tagx ${c.st === "منشور" ? "green" : "gray"}">${esc(c.st)}</span>
      </div>`).join("")}
    </div>
    ${footerHTML()}
  </div>`;
}

function screenAsk() {
  const chat = S.chat || (S.chat = [
    { me: false, t: L("أهلاً " + userName().split(" ")[0] + " أنا مساعد خطوة. أقدر أساعدك تختار كورس، تفتكر ميعاد درس، أو تفهم حاجة في المحتوى.", "Hi " + userName().split(" ")[0] + " I'm the Khatwa assistant. I can help you pick a course or explain content.") }
  ]);
  return `<div class="page" style="display:flex;flex-direction:column;min-height:calc(100vh - 170px)">
    <div class="chat" id="chat" style="flex:1">
      ${chat.map((m) => `<div class="msg ${m.me ? "me" : "bot"}">${esc(m.t)}</div>`).join("")}
    </div>
    <div class="chat-input" style="position:static;background:none">
      <div class="rowflex" style="gap:8px">
        <div class="searchbar" style="flex:1;height:44px">
          ${icon("sparkles", "", 17)}
          <input id="ask-in" placeholder="${L("اسأل عن أي حاجة…", "Ask me anything…")}">
        </div>
        <button class="btn btn-p" style="width:44px;height:44px;padding:0;border-radius:50%" data-act="asksend">${icon("send", "", 18)}</button>
      </div>
      <div class="rowflex" style="gap:8px;margin-top:10px;overflow-x:auto">
        ${[L("رشحلي كورس", "Recommend a course"), L("فاضل كام على الكورس المجاني؟", "Steps to free course?"), L("إيه مواعيد الدعم؟", "Support hours?")]
          .map((q) => `<button class="chip" data-act="askq:${esc(q)}">${esc(q)}</button>`).join("")}
      </div>
    </div>
    <div class="center tiny" style="margin-top:16px">${L("ردود تجريبية — المساعد مش متوصل بذكاء اصطناعي في النموذج", "Demo replies — not connected to an AI model")}</div>
  </div>`;
}

/* ---------- أفعال ---------- */
ACTS.theme = () => { S.theme = S.theme === "dark" ? "light" : "dark"; save(); applyTheme(); render(); };
ACTS.acc = (c) => { S.accent = c; save(); applyTheme(); render(); };
ACTS.lang = (l) => { S.lang = l; save(); applyTheme(); render(); };
ACTS.reset = () => {
  localStorage.removeItem(LSKEY);
  S = Object.assign({}, DEF);
  save(); applyTheme(); toast(L("تم مسح البيانات", "Demo data reset"));
  location.hash = "#/auth";
};
ACTS.sendmsg = () => {
  const s = $("#s-sub"), m = $("#s-msg");
  if (!(m && m.value.trim())) return toast(L("اكتب رسالتك الأول", "Write your message first"));
  if (s) s.value = ""; m.value = "";
  toast(L("تم إرسال رسالتك — هنتواصل معاك", "Message sent — we'll get back to you"));
};
ACTS.asksend = () => {
  const el = $("#ask-in");
  const v = el && el.value.trim();
  if (!v) return;
  askPush(v);
};
ACTS.askq = (q) => askPush(q);
function askPush(text) {
  S.chat.push({ me: true, t: text });
  const low = text.toLowerCase();
  let reply = L("تمام، سؤال حلو. في النموذج التجريبي الردود جاهزة، لكن في النسخة الكاملة هيكون فيه مساعد ذكي بيقرا محتوى الكورسات.", "In the full version this will be an AI assistant reading the course content.");
  if (low.includes("كورس") || low.includes("course") || low.includes("رشح")) reply = L("أنصحك تبدأ بكورس «التشريح ووظائف الأعضاء» لو تمريض، أو «أساسيات البرمجة» لو بتحب الكود. تحب أفتحلك واحد منهم؟", "I'd start with Anatomy for nursing or Python basics for coding. Want me to open one?");
  if (low.includes("مجاني") || low.includes("free") || low.includes("خطوة")) reply = L("معاك " + nf(S.points) + " خطوة، وباقي " + (365 - S.points) + " خطوة وتاخد كورس مجاني.", "You have " + nf(S.points) + " steps; " + (365 - S.points) + " more unlock a free course.");
  if (low.includes("دعم") || low.includes("مواعيد") || low.includes("support")) reply = L("الدعم متاح من 9ص لـ 11م كل يوم. تقدر تكلمنا من صفحة الدعم الفني.", "Support is 9am–11pm daily via the Support page.");
  S.chat.push({ me: false, t: reply });
  save(); render();
  setTimeout(() => {
    const el = $("#ask-in"); if (el) el.value = "";
    const c = $("#chat"); if (c) c.scrollIntoView({ block: "end" });
  }, 30);
}
function afterRenderAsk() {
  const el = $("#ask-in");
  if (el) el.addEventListener("keydown", (e) => { if (e.key === "Enter") askPush(el.value.trim()); });
}
