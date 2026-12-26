/* ============================================================
   شاشات: مشغل الدرس + الكويز
   ============================================================ */

const LSN = { tab: "files", playing: false, timer: null, sec: 0 };

function lessonKey(cid, lid) { return cid + ":" + lid; }

function screenLesson(cid, lid) {
  const c = DB.courseById(cid) || DB.courses[0];
  const [ci, li] = (lid || "0-0").split("-").map(Number);
  const ch = c.chapters[ci] || c.chapters[0];
  const les = ch.lessons[li] || ch.lessons[0];
  const flat = [];
  c.chapters.forEach((x, i) => x.lessons.forEach((l, j) => flat.push({ ch: x.t, l, key: i + "-" + j })));
  const pos = flat.findIndex((f) => f.key === ci + "-" + li);
  const next = flat[pos + 1];
  const watched = !!S.played[lessonKey(cid, ci + "-" + li)];
  const notes = (S.notes[cid] || []);

  const tabs = [["files", L("مرفقات", "Files"), "download"], ["quiz", L("الكويز", "Quiz"), "quiz"],
    ["notes", L("ملاحظات", "Notes"), "note"], ["rate", L("تقييم", "Rate"), "star"], ["support", L("دعم", "Support"), "headset"]];

  let panel = "";
  if (LSN.tab === "files") {
    panel = `<div class="list">
      ${[["ملف الدرس (PDF)", "2.4 MB"], ["سلايدات الشرح", "5.1 MB"], ["ورقة تمارين", "640 KB"]].map(([n, s]) =>
        `<button class="row" data-act="dl">
          <span class="row-ic">${icon("download", "", 18)}</span>
          <div class="row-main"><div class="row-t">${n}</div><div class="row-s">${s}</div></div>
          <span class="row-end">${icon("chev", "chev", 18)}</span></button>`).join("")}
    </div>`;
  } else if (LSN.tab === "quiz") {
    panel = `<div class="card pad-card">
      <div class="rowflex" style="gap:12px">
        <span class="row-ic" style="width:44px;height:44px">${icon("quiz", "", 22)}</span>
        <div style="flex:1">
          <div class="h3">${esc(DB.quiz.title)}</div>
          <div class="tiny">${DB.quiz.questions.length} ${L("أسئلة", "questions")} · ${L("5 دقايق", "5 min")}</div>
        </div>
      </div>
      <button class="btn btn-p btn-block" style="margin-top:14px" data-nav="/quiz/${cid}">${L("ابدأ الكويز", "Start quiz")}</button>
    </div>`;
  } else if (LSN.tab === "notes") {
    panel = `<div class="field" style="margin-bottom:10px">
        <div class="field-wrap"><label>${L("ملاحظة على الدرس", "Lesson note")}</label>
        <textarea id="note-in" placeholder="${L("اكتب ملاحظتك هنا…", "Write your note…")}"></textarea></div>
      </div>
      <button class="btn btn-s btn-block" data-act="savenote:${cid}">${icon("check", "", 16)}${L("حفظ الملاحظة", "Save note")}</button>
      <div style="margin-top:16px">
        ${notes.length ? notes.map((n) => `<div class="card pad-card" style="margin-bottom:8px">
          <div class="tiny">${esc(n.d)}</div><div style="font-size:13.5px">${esc(n.t)}</div></div>`).join("")
          : `<div class="tiny center">${L("مفيش ملاحظات لسه", "No notes yet")}</div>`}
      </div>`;
  } else if (LSN.tab === "rate") {
    const cur = S.ratings[cid] || 0;
    panel = `<div class="card pad-card center">
      <div class="h3" style="margin-bottom:6px">${L("قيّم الدرس", "Rate this lesson")}</div>
      <div class="tiny" style="margin-bottom:12px">${L("رأيك يساعدنا نحسّن المحتوى", "Your feedback helps us improve")}</div>
      <div class="stars" style="justify-content:center">
        ${[1, 2, 3, 4, 5].map((n) => `<button class="${cur >= n ? "on" : ""}" data-act="rate:${cid}:${n}">${icon("star", "", 28)}</button>`).join("")}
      </div>
    </div>`;
  } else {
    panel = `<div class="list">
      <button class="row" data-nav="/support"><span class="row-ic">${icon("headset", "", 18)}</span>
        <div class="row-main"><div class="row-t">${L("كلّم الدعم الفني", "Contact support")}</div><div class="row-s">${L("رد خلال دقايق", "Replies in minutes")}</div></div>
        <span class="row-end">${icon("chev", "chev", 18)}</span></button>
      <button class="row" data-act="soon"><span class="row-ic">${icon("whatsapp", "", 18)}</span>
        <div class="row-main"><div class="row-t">${L("واتساب", "WhatsApp")}</div><div class="row-s" dir="ltr" style="text-align:right">0100 000 0000</div></div>
        <span class="row-end">${icon("chev", "chev", 18)}</span></button>
      <button class="row" data-act="soon"><span class="row-ic">${icon("mail", "", 18)}</span>
        <div class="row-main"><div class="row-t">${L("إيميل", "Email")}</div><div class="row-s">support@alkhotwa.com</div></div>
        <span class="row-end">${icon("chev", "chev", 18)}</span></button>
    </div>`;
  }

  return `<div class="page">
    <div class="player" id="player">
      <div class="player-art">
        <button class="p-ic" data-act="play">${icon(LSN.playing ? "pause" : "play", "", 24)}</button>
      </div>
      <span class="p-chip">${esc(ch.t)}</span>
      <div class="p-meta">
        <span class="p-time" id="p-cur">00:00</span>
        <div class="p-track"><i id="p-bar" style="width:${LSN.sec ? Math.min(96, LSN.sec * 2) : 0}%"></i></div>
        <span class="p-time">${les[1]}</span>
      </div>
    </div>

    <div style="margin-top:14px">
      <div class="tiny">${L("الدرس", "Lesson")} ${pos + 1} · ${esc(ch.t)}</div>
      <div class="h1" style="font-size:20px;margin:2px 0 6px">${esc(les[0])}</div>
      <div class="rowflex" style="gap:10px">
        ${watched ? `<span class="tagx green">${L("تمت المشاهدة", "Watched")}</span>` : `<span class="tagx gray">${L("لم تُشاهد", "Not watched")}</span>`}
        <span class="meta">${icon("clock", "", 13)}${les[1]}</span>
      </div>
    </div>

    ${next ? `<a class="card pad-card" style="display:block;margin-top:14px" href="#/lesson/${cid}/${next.key}">
      <div class="between">
        <div>
          <div class="tiny">${L("التالي", "Up next")}</div>
          <div style="font-size:14px;font-weight:600">${esc(next.l[0])}</div>
        </div>
        <span class="btn btn-s btn-sm" style="width:38px;height:38px;padding:0;border-radius:50%">${icon("play", "", 14)}</span>
      </div>
    </a>` : `<div class="card pad-card" style="margin-top:14px"><div class="tiny">${L("مفيش دروس تانية بعد كده", "No more lessons")}</div></div>`}

    <div class="sec">
      <div class="tabs" style="margin-bottom:12px">
        ${tabs.map(([id, label, ic]) => `<button class="${LSN.tab === id ? "on" : ""}" data-act="lsntab:${id}">${label}</button>`).join("")}
      </div>
      ${panel}
    </div>
    ${footerHTML()}
  </div>`;
}

/* ---------- الكويز ---------- */
function screenQuiz(cid) {
  const c = DB.courseById(cid) || DB.courses[0];
  const st = S.quiz[cid] || { i: 0, answers: {}, done: false };
  const qs = DB.quiz.questions;
  const total = qs.length;

  if (st.done) {
    const score = Object.keys(st.answers).reduce((n, k) => n + (st.answers[k] === qs[k].a ? 1 : 0), 0);
    const pct = Math.round((score / total) * 100);
    const passed = pct >= 60;
    return `<div class="page">
      <div class="card pad-card center" style="padding:24px 18px">
        <div style="width:92px;height:92px;border-radius:50%;margin:0 auto;display:grid;place-items:center;
          background:${passed ? "var(--ok-soft)" : "var(--acc-soft)"};color:${passed ? "var(--ok)" : "var(--acc-ink)"};font-size:26px;font-weight:700">
          ${pct}%</div>
        <div class="h2" style="margin-top:14px">${passed ? L("نجحت", "You passed") : L("محاولة كويسة", "Good try")}</div>
        <div class="sub">${L("جاوبت", "You answered")} ${score} ${L("من", "of")} ${total} ${L("صح", "correct")}</div>
        <div class="rowflex" style="justify-content:center;gap:10px;margin-top:16px">
          <button class="btn btn-g btn-sm" data-act="quizreset:${cid}">${L("إعادة", "Retry")}</button>
          <button class="btn btn-p btn-sm" data-nav="/course/${cid}">${L("رجوع للكورس", "Back to course")}</button>
        </div>
      </div>

      <div class="sec">
        ${secHead(L("مراجعة الإجابات", "Review"))}
        ${qs.map((q, i) => {
          const ans = st.answers[i];
          const ok = ans === q.a;
          return `<div class="card pad-card" style="margin-bottom:10px">
            <div class="rowflex" style="gap:8px;align-items:flex-start">
              <span class="chap-n" style="background:${ok ? "var(--ok-soft)" : "#FDEDED"};color:${ok ? "var(--ok)" : "#C0392B"}">${i + 1}</span>
              <div style="flex:1"><div style="font-size:13.5px;font-weight:600;line-height:1.5">${esc(q.q)}</div>
                <div class="tiny" style="margin-top:4px">${L("إجابتك", "Your answer")}: ${esc(q.opts[ans == null ? 0 : ans])}</div>
                ${ok ? "" : `<div class="tiny" style="color:var(--ok)">${L("الصح", "Correct")}: ${esc(q.opts[q.a])}</div>`}
                <div class="tiny" style="margin-top:4px">${esc(q.why)}</div>
              </div>
            </div>
          </div>`;
        }).join("")}
      </div>
      ${footerHTML()}
    </div>`;
  }

  const q = qs[st.i];
  const sel = st.answers[st.i];
  return `<div class="page">
    <div class="between" style="margin:6px 0 10px">
      <div class="tiny">${L("سؤال", "Question")} ${st.i + 1} ${L("من", "of")} ${total}</div>
      <div class="tiny">${esc(c.t)}</div>
    </div>
    <div class="prog" style="margin-bottom:18px"><i style="width:${Math.round(((st.i + 1) / total) * 100)}%"></i></div>

    <div class="h2" style="line-height:1.5;margin-bottom:16px">${esc(q.q)}</div>

    ${q.opts.map((o, i) => `<button class="q-opt ${sel === i ? "sel" : ""}" data-act="ans:${cid}:${i}">
      <span class="q-k">${i + 1}</span><span style="flex:1;font-size:14px">${esc(o)}</span>
      ${sel === i ? icon("check", "", 18) : ""}
    </button>`).join("")}

    <button class="btn btn-p btn-block" style="margin-top:10px" ${sel == null ? "disabled" : ""} data-act="qnext:${cid}">
      ${st.i + 1 === total ? L("إظهار النتيجة", "See result") : L("السؤال التالي", "Next question")}
    </button>
    <div class="center tiny" style="margin-top:10px">${L("الكويز تجريبي — النتيجة مش بتتحفظ في الشهادة", "Demo quiz — result not certified")}</div>
    ${footerHTML()}
  </div>`;
}

/* ---------- أفعال ---------- */
ACTS.lsntab = (t) => { LSN.tab = t; render(); };
ACTS.dl = () => toast(L("الملف مش متاح في النموذج التجريبي", "Files unavailable in this demo"));
ACTS.play = () => {
  LSN.playing = !LSN.playing;
  const [, lid] = CURRENT.args;
  S.played[lessonKey(CURRENT.args[0], lid || "0-0")] = true;
  S.progress[CURRENT.args[0]] = Math.min(100, (S.progress[CURRENT.args[0]] || 0) + 4);
  save(); render();
};
ACTS.savenote = (cid) => {
  const el = $("#note-in");
  const v = el && el.value.trim();
  if (!v) return toast(L("اكتب ملاحظة الأول", "Write a note first"));
  S.notes[cid] = (S.notes[cid] || []).concat([{ t: v, d: L("النهاردة", "Today") }]);
  save(); render(); toast(L("اتحفظت الملاحظة", "Note saved"));
};
ACTS.rate = (cid, n) => { S.ratings[cid] = Number(n); save(); render(); toast(L("شكرًا على تقييمك", "Thanks for rating")); };
ACTS.ans = (cid, i) => {
  const st = S.quiz[cid] || { i: 0, answers: {}, done: false };
  st.answers[st.i] = Number(i);
  S.quiz[cid] = st; save(); render();
};
ACTS.qnext = (cid) => {
  const st = S.quiz[cid];
  if (!st) return;
  if (st.i + 1 >= DB.quiz.questions.length) { st.done = true; }
  else st.i += 1;
  save(); render();
};
ACTS.quizreset = (cid) => { S.quiz[cid] = { i: 0, answers: {}, done: false }; save(); render(); };
ACTS.soon = () => toast(L("قريبًا", "Coming soon"));

/* مؤقت المشغل الوهمي */
function afterRenderLesson() {
  clearInterval(LSN.timer);
  if (!LSN.playing) return;
  LSN.timer = setInterval(() => {
    LSN.sec += 1;
    const bar = $("#p-bar"), cur = $("#p-cur");
    if (!bar) { clearInterval(LSN.timer); return; }
    bar.style.width = Math.min(100, LSN.sec * 2) + "%";
    const m = String(Math.floor(LSN.sec / 60)).padStart(2, "0");
    const s = String(LSN.sec % 60).padStart(2, "0");
    if (cur) cur.textContent = m + ":" + s;
  }, 1000);
}
