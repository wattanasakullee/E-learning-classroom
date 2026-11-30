import { CONFIG } from "./config.js";
import { getStore, isDemo, clearDataCache } from "./store.js";
import { enableFastLoad } from "./common.js";
import { sceneDesk } from "./illust.js";
enableFastLoad();
import { $, $$, esc, loginKey, semLabel, semShort, semId, semCompare, loginTerms, resultId, fmtTime, fmtNum, toast, confirmBox, LEVELS, demoBanner, safeStorage, courseType, TYPE_LABEL, finalFullOf, hasFinalExam, midFulls, finalWindow, finalStatus, fmtThaiDT, examWindow, examStatus, coverHTML } from "./common.js";
import { createPlayer, runInteractive } from "./player.js";

const ICON_CAP = `<img src="assets/img/logo.png" alt="ตราสัญลักษณ์ ${esc(CONFIG.schoolName)}">`;
const SKEY = "itw51:session";
const app = $("#app");
const LS = safeStorage("local"), SS = safeStorage("session");
let store, login, settings, activePlayer, activeRun, activeTimer, activeGuard;
const stopTimer = () => {
  if (activeTimer) { clearInterval(activeTimer); activeTimer = null; }
  if (activeGuard) { activeGuard(); activeGuard = null; }
};

function getSession() {
  try { return JSON.parse(LS.get(SKEY) || SS.get(SKEY) || "null"); } catch { return null; }
}
function setSession(s, remember) {
  LS.remove(SKEY); SS.remove(SKEY);
  if (s) (remember ? LS : SS).set(SKEY, JSON.stringify(s));
}

function topbar(user) {
  return `<header class="topbar"><div class="in">
    <div class="logo">${ICON_CAP}</div>
    <div><div class="brand-name">${esc(CONFIG.schoolName)}</div><div class="brand-sub">${esc(CONFIG.schoolSub)}</div></div>
    <div class="spacer"></div>
    ${user ? `<div class="user"><div>${esc(user.name)}</div><div style="opacity:.7">${esc(user.sid)}</div></div>
      <button class="btn ghost sm" id="logout">ออก</button>` : ""}
  </div></header>`;
}

// ------------------------------------------------------------------ login
function renderLogin(msg = "") {
  stopVideo();
  const IC = {
    user: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="15.5" r="1.4" fill="currentColor"/></svg>`,
  };
  app.innerHTML = `<div class="lux-login"><div class="lux-col">
    <header class="lux-brand">
      <img class="lux-logo" src="assets/img/logo.png" alt="ตราสัญลักษณ์ ${esc(CONFIG.schoolName)}">
      <div class="lux-name"><span class="lux-star">★</span>${esc(CONFIG.schoolName)}</div>
      <div class="lux-sub">★ ห้องเรียนออนไลน์ ★</div>
    </header>

    <h1 class="lux-title">เข้าสู่ห้องเรียนออนไลน์</h1>
    <p class="lux-lead">เรียนได้ทุกที่ ทุกเวลา</p>
    <div class="lux-glass">
    <form class="lux-form" id="loginForm" autocomplete="on">
      <label class="lux-field"><span class="lx-ic">${IC.user}</span>
        <input type="text" id="sid" inputmode="numeric" autocomplete="username" placeholder="รหัสนักศึกษา 10 หลัก" aria-label="รหัสนักศึกษา" required></label>
      <label class="lux-field pw-wrap"><span class="lx-ic">${IC.lock}</span>
        <input type="password" id="pw" autocomplete="current-password" placeholder="เลขบัตรประชาชน 13 หลัก" aria-label="รหัสผ่าน" required>
        <button type="button" id="togglePw" aria-label="แสดงรหัสผ่าน">แสดง</button></label>
      <div class="lux-hint">นักศึกษาที่ไม่มีเลขบัตรประชาชน ใช้เลข G ตามที่ลงทะเบียนไว้</div>
      <label class="lux-remember"><input type="checkbox" id="remember" checked> จดจำการเข้าระบบในเครื่องนี้</label>
      <div class="err" id="err">${esc(msg)}</div>
      <button class="lux-btn" id="go">เข้าสู่ระบบ</button>
      <div class="lux-help">เข้าไม่ได้หรือลืมรหัสผ่าน? <b>ติดต่อครูประจำกลุ่ม</b></div>
    </form>
    ${isDemo && settings?.demo ? `<div class="lux-demo demo-acc">
      <div class="lux-or"><span>บัญชีทดลอง (นักศึกษาสมมติ)</span></div>
      <button type="button" data-u="6913999001" data-p="1100000000001">นายสมชาย ใจดี · ยังไม่เริ่มเรียน</button>
      <button type="button" data-u="6913999005" data-p="G100000000005">Mr. Aung Kyaw · ใช้เลข G</button>
      <button type="button" data-u="6913999002" data-p="1100000000002">นางสาวมาลี ศรีสุข · เรียนครบ ประกาศคะแนนแล้ว</button>
    </div>` : ""}
    </div>
    <footer class="lux-foot">© ${new Date().getFullYear() + 543} ${esc(CONFIG.schoolName)}</footer>
  </div></div>`;
  $$(".demo-acc [data-u]").forEach(b => b.onclick = () => { $("#sid").value = b.dataset.u; $("#pw").value = b.dataset.p; $("#go").focus(); });
  $("#togglePw").onclick = e => { const i = $("#pw"); i.type = i.type === "password" ? "text" : "password"; e.target.textContent = i.type === "password" ? "แสดง" : "ซ่อน"; };
  $("#loginForm").onsubmit = async e => {
    e.preventDefault();
    const btn = $("#go"); btn.disabled = true; btn.innerHTML = `<span class="spin"></span> กำลังตรวจสอบ`;
    try {
      const sid = $("#sid").value.trim(), pw = $("#pw").value.trim();
      const key = await loginKey(sid, pw);
      const doc = await store.get("logins/" + key);
      if (!doc) { $("#err").textContent = "รหัสนักศึกษาหรือรหัสผ่านไม่ถูกต้อง"; return; }
      setSession({ key }, $("#remember").checked);
      login = { key, ...doc };
      location.hash = "#/"; route();
    } catch (err) {
      console.error(err); $("#err").textContent = "เชื่อมต่อระบบไม่ได้: " + err.message;
    } finally { btn.disabled = false; btn.textContent = "เข้าสู่ระบบ"; }
  };
}

// ------------------------------------------------------------------ classroom
// ภาคเรียนที่นักศึกษาคนนี้มีข้อมูล (เฉพาะภาคเรียนที่ผู้ดูแลเปิดไว้ในระบบ)
function myTerms() {
  const terms = loginTerms(login);
  const open = settings?.semesters ? new Set(settings.semesters.map(semId)) : null;
  return Object.keys(terms).filter(id => !open || open.has(id)).sort(semCompare).map(id => ({ id, ...terms[id] }));
}
function pickTerm(list, wanted) {
  if (!list.length) return null;
  const want = wanted || SS.get("itw51:term") || semId(settings?.current || settings?.semester);
  return list.find(t => t.id === want) || list[list.length - 1];
}

// แสดงจากข้อมูลที่จำไว้ในเครื่องทันที · มีข้อมูลใหม่กว่าเมื่อไรจะแสดงใหม่ให้เอง (ครั้งเดียว)
let refreshTimer = null, lastTouch = 0, freshDone = null; // วาดใหม่จากข้อมูลสดได้ครั้งเดียวต่อการเปิดหน้า
for (const ev of ["touchstart", "touchmove", "wheel", "scroll"]) addEventListener(ev, () => { lastTouch = Date.now(); }, { passive: true });
async function renderClassroom(wanted) {
  stopVideo();
  const here = location.hash;
  const onFresh = () => { if (freshDone === here) return; clearTimeout(refreshTimer); const redraw = () => { if (location.hash !== here || !login) return;
      if (Date.now() - lastTouch < 1500) { refreshTimer = setTimeout(redraw, 800); return; }
      freshDone = here; const y = scrollY; renderClassroom(wanted).then(() => scrollTo(0, y)); };
    refreshTimer = setTimeout(redraw, 400); };
  try { settings = (await store.getFast("settings/app", onFresh)) || settings; } catch {}
  const list = myTerms();
  const term = pickTerm(list, wanted);
  if (term) SS.set("itw51:term", term.id);
  app.innerHTML = `${topbar(login)}<main class="wrap">
    <section class="welcome">
      <div class="wl-text">
        <div class="wl-hi">${greet()}</div>
        <h1>${esc(login.name)}</h1>
        ${term ? `<div class="wl-sub">${esc(LEVELS[term.level] || "")} · กลุ่ม ${esc(term.grp)}${term.grpName ? " " + esc(term.grpName) : ""}</div>
          <div class="adv-line" id="advLine"></div>` : ""}
        <div class="wl-stats" id="wlStats"></div>
      </div>
      <div class="wl-art">${sceneDesk}</div>
    </section>
    <h2 class="sec-title">ห้องเรียนของฉัน</h2>
    ${list.length ? `<nav class="term-tabs" aria-label="เลือกภาคเรียน">${list.map(t => `<a href="#/s/${t.id}" class="${t.id === term.id ? "on" : ""}">${esc(semShort(t.sem))}</a>`).join("")}</nav>` : ""}
    <div class="course-grid" id="grid"><div class="loading"><span class="spin"></span></div></div>
  </main>`;
  bindLogout();
  if (!term) { $("#grid").outerHTML = `<div class="notice warn">ยังไม่มีข้อมูลการลงทะเบียนของคุณในระบบ กรุณาติดต่อครู</div>`; return; }
  // ครูประจำกลุ่ม (ตามที่ผู้ดูแลมอบหมายกลุ่มไว้)
  store.getFast("pub/advisors").then(d => { const n = d?.map?.[term.grp], el = $("#advLine"); if (n && el) el.textContent = "ครูประจำกลุ่ม " + n; }).catch(() => {});
  const ids = term.courses || [];
  const [courses, results] = await Promise.all([
    Promise.all(ids.map(id => store.getFast("courses/" + id, onFresh).catch(() => null))),
    Promise.all(ids.map(id => store.getFast("results/" + resultId(login.key, id), onFresh).catch(() => null))),
  ]);
  // เรียง: วิชาบังคับก่อน แล้วตามด้วยวิชาเลือก (ภายในกลุ่มเรียงตามรหัสวิชา) พร้อมหัวข้อแต่ละกลุ่ม
  const tyOf = i => courseType(term.subj?.[ids[i]]?.code || courses[i]?.code, courses[i]?.type);
  const order = ids.map((_, i) => i).sort((a, b) => (tyOf(a) === "core" ? 0 : 1) - (tyOf(b) === "core" ? 0 : 1)
    || String(term.subj?.[ids[a]]?.code || "").localeCompare(String(term.subj?.[ids[b]]?.code || ""), "th"));
  const nCore = order.filter(i => tyOf(i) === "core").length, nElec = order.length - nCore;
  const head = (ty, n) => `<h2 class="grid-head"><span class="type-tag ${ty}">${TYPE_LABEL[ty]}</span>${n} รายวิชา</h2>`;
  $("#grid").innerHTML = order.map((i, k) => {
    const id = ids[i];
    const s = term.subj?.[id] || {}, c = courses[i], r = results[i] || {};
    const ty = tyOf(i);
    const sec = k === 0 ? head(ty, ty === "core" ? nCore : nElec) : k === nCore && nElec ? head("elective", nElec) : "";
    const ready = c && c.published;
    const vq = c?.video?.questions?.length || 0;
    const vDone = vq ? Object.keys(r.video || {}).filter(k => c.video.questions.some(q => q.id === k)).length : 0;
    let chips = "";
    if (!ready) chips = `<span class="chip">ครูยังไม่เปิดบทเรียน</span>`;
    else {
      if (c.video?.url) chips += `<span class="chip ${vq && vDone >= vq ? "ok" : ""}">วิดีโอ ${vq ? vDone + "/" + vq : ""}</span>`;
      if (c.article?.html) chips += `<span class="chip ${r.articleAt ? "ok" : ""}">ใบความรู้${r.articleAt ? " ✓" : ""}</span>`;
      if (c.quiz?.questions?.length) chips += `<span class="chip ${r.quizAt ? "ok" : ""}">${ty === "elective" ? "กลางภาค" : "แบบทดสอบ"}${r.quizAt ? " ✓" : ""}</span>`;
      if (hasFinalExam(c) && (r.finAt || finalStatus(c, settings) === "open")) chips += `<span class="chip ${r.finAt ? "ok" : "brand"}">${r.finAt ? "ปลายภาค ✓" : "เปิดสอบปลายภาค"}</span>`;
    }
    return `${sec}<a class="course-card has-cover ${ready ? "" : "empty"}" href="#/c/${encodeURIComponent(id)}">
      ${coverHTML(c, s.code, s.name)}
      <span class="cc-body">
      ${(() => { const sc = c ? myScore(c, r) : null; return sc && sc.complete && sc.midFull ? `<span class="score-pill">${fmtNum(sc.total)}/${fmtNum(sc.midFull)}</span>` : ""; })()}
      <div class="code"><span class="type-tag ${ty}">${TYPE_LABEL[ty]}</span>${esc(s.code)}${s.credit ? " · " + esc(s.credit) + " หน่วยกิต" : ""}</div>
      <div class="name">${esc(s.name || s.code)}</div>
      <div class="meta">${chips}</div></span></a>`;
  }).join("") || `<div class="notice">ไม่พบรายวิชาที่ลงทะเบียนในภาคเรียนนี้</div>`;
  // สรุปความก้าวหน้า: นับขั้นตอนที่ทำแล้ว (วิดีโอ ใบความรู้ แบบทดสอบ ปลายภาค) ของรายวิชาที่ครูเปิดแล้ว
  let all = 0, done = 0, fin = 0, open = 0;
  ids.forEach((id, i) => {
    const c = courses[i], r = results[i] || {}; if (!c?.published) return; open++;
    const vq = c.video?.questions || [], st = [];
    if (c.video?.url) st.push(vq.length ? vq.every(q => r.video?.[q.id] !== undefined) : !!r.videoDone);
    if (c.article?.html) st.push(!!r.articleAt);
    if (c.quiz?.questions?.length) st.push(!!r.quizAt);
    if (hasFinalExam(c) && (r.finAt || finalStatus(c, settings) === "open")) st.push(!!r.finAt);
    all += st.length; const d = st.filter(Boolean).length; done += d; if (st.length && d === st.length) fin++;
  });
  const pct = all ? Math.round(done / all * 100) : 0, wl = $("#wlStats");
  if (wl) wl.innerHTML = `<div class="ring" style="--p:${pct}"><b>${pct}%</b><span>สำเร็จ</span></div>
    <div class="wl-num"><b>${ids.length}</b><span>รายวิชา</span></div>
    <div class="wl-num"><b>${fin}</b><span>เรียนครบ</span></div>
    <div class="wl-num"><b>${Math.max(0, open - fin)}</b><span>รอเรียนต่อ</span></div>`;
}
function greet() {
  const h = new Date().getHours();
  return h < 11 ? "สวัสดีตอนเช้า 🌤" : h < 16 ? "สวัสดีตอนบ่าย ☀️" : h < 19 ? "สวัสดีตอนเย็น 🌇" : "สวัสดีตอนค่ำ 🌙";
}

// ------------------------------------------------------------------ course
// ข้อสอบ 2 ชุด: "quiz" = แบบทดสอบ/กลางภาค (ทุกวิชา) · "final" = ข้อสอบปลายภาค (เฉพาะวิชาเลือก)
const EXAMS = {
  quiz: { def: c => c.quiz, ans: "quiz", at: "quizAt", start: "quizStartAt", count: "qc", away: "qaway", n: 3 },
  final: { def: c => c.final, ans: "fin", at: "finAt", start: "finStartAt", count: "fc", away: "faway", n: 4 },
};

// ป้องกันระหว่างทำข้อสอบ: จอดำเมื่อกดปุ่มแคปหน้าจอ/สลับหน้าจอ/ออกจากหน้าข้อสอบ · ห้ามคัดลอก/คลิกขวา/พิมพ์
// · นับจำนวนครั้งที่ออกจากหน้าข้อสอบ (ครูเห็นในหน้าผลคะแนน)
// หมายเหตุ: หน้าเว็บห้ามการแคปหน้าจอได้ไม่ 100% (เช่น ปุ่มแคปของโทรศัพท์ เป็นการทำงานของเครื่อง)
function examGuard(card, { label, awayStart = 0, onAway }) {
  const ac = new AbortController(), on = (t, ev, fn, o) => t.addEventListener(ev, fn, { signal: ac.signal, ...o });
  document.body.classList.add("exam-guard");
  // ลายน้ำ
  // ม่านดำ
  const sh = document.createElement("div"); sh.className = "exam-shield"; sh.setAttribute("role", "dialog"); sh.setAttribute("aria-modal", "true");
  sh.innerHTML = `<div><div style="font-size:2.4rem">🔒</div><p><b>ซ่อนข้อสอบชั่วคราว</b></p>
    <p class="small" id="shmsg">ระบบซ่อนข้อสอบเมื่อออกจากหน้าข้อสอบหรือกดปุ่มแคปหน้าจอ<br>เวลายังเดินต่อ</p>
    <p class="small" id="shcnt"></p><button type="button" class="btn primary" id="shgo">กลับไปทำข้อสอบต่อ</button></div>`;
  document.body.appendChild(sh);
  let away = awayStart, hidden = false;
  const cnt = () => { sh.querySelector("#shcnt").textContent = away ? `ออกจากหน้าข้อสอบแล้ว ${away} ครั้ง (ครูเห็นจำนวนนี้)` : ""; };
  const show = (leave) => {
    sh.classList.add("on");
    if (leave && !hidden) { hidden = true; away++; cnt(); onAway?.(away); }
  };
  const hide = () => { hidden = false; sh.classList.remove("on"); };
  sh.querySelector("#shgo").onclick = hide;
  cnt();
  // ออกจากหน้า / สลับแอป / เปิดโปรแกรมแคปหน้าจอ
  on(document, "visibilitychange", () => { if (document.hidden) show(true); });
  on(window, "blur", () => show(true));
  on(window, "pagehide", () => show(true));
  // ปุ่มแคปหน้าจอบนคอมพิวเตอร์: PrintScreen, Win+Shift+S, Cmd+Shift+3/4/5 (ม่านดำขึ้นตั้งแต่กดปุ่ม Win/Cmd)
  const key = e => {
    const k = e.key || "";
    if (k === "PrintScreen" || e.code === "PrintScreen") {
      show(true);
      try { navigator.clipboard?.writeText?.("ไม่อนุญาตให้แคปหน้าจอข้อสอบ")?.catch?.(() => {}); } catch {}
      e.preventDefault?.();
    } else if (k === "Meta" || k === "OS" || (e.metaKey && e.shiftKey)) show(false);
    else if ((e.ctrlKey || e.metaKey) && /^[cxpsa]$/i.test(k)) { e.preventDefault(); show(false); } // คัดลอก/พิมพ์/บันทึก/เลือกทั้งหมด
  };
  on(document, "keydown", key, { capture: true }); on(document, "keyup", key, { capture: true });
  for (const ev of ["copy", "cut", "contextmenu", "dragstart", "selectstart"]) on(document, ev, e => { if (!e.target.closest?.("input,textarea")) e.preventDefault(); });
  on(window, "beforeprint", () => show(false));
  return () => { ac.abort(); sh.remove(); document.body.classList.remove("exam-guard"); };
}

async function renderCourse(cid, tab) {
  stopVideo();
  const term = myTerms().find(t => (t.courses || []).includes(cid));
  if (!term) { location.hash = "#/"; return; }
  const s = term.subj?.[cid] || {};
  app.innerHTML = `${topbar(login)}<main class="wrap narrow">
    <a class="back-btn" href="#/s/${term.id}"><span class="arr" aria-hidden="true">←</span><span>กลับห้องเรียนของฉัน<small>${esc(semShort(term.sem))}</small></span></a>
    <section class="course-hero"><div class="ch-cover" id="chCover"></div><div class="ch-text">
      <div class="ch-meta"><span class="type-tag ${courseType(s.code)}" id="ctype">${TYPE_LABEL[courseType(s.code)]}</span>${esc(s.code)}${s.credit ? " · " + esc(s.credit) + " หน่วยกิต" : ""}</div>
      <h1>${esc(s.name || s.code)}</h1>
      <div class="ch-sem">${esc(semLabel(term.sem))}</div></div></section>
    <div id="body"><div class="loading"><span class="spin"></span></div></div></main>`;
  bindLogout();
  const rid = resultId(login.key, cid);
  const [course, res0, st0] = await Promise.all([store.get("courses/" + cid), store.get("results/" + rid), store.get("settings/app").catch(() => null)]);
  if (st0) settings = st0;
  if ($("#chCover")) $("#chCover").innerHTML = coverHTML(course, s.code, s.name);
  let res = res0 || {};
  if (!course || !course.published) {
    $("#body").innerHTML = `<div class="card"><p>ครูยังไม่ได้เปิดบทเรียนของรายวิชานี้ กรุณากลับมาใหม่ภายหลัง</p></div>`;
    return;
  }
  const ctype = courseType(s.code || course.code, course.type);
  const elective = ctype === "elective";
  $("#ctype").className = "type-tag " + ctype; $("#ctype").textContent = TYPE_LABEL[ctype];
  const base = { sid: login.sid, courseId: cid, sem: term.sem };
  const save = async patch => {
    await store.set("results/" + rid, { ...base, ...patch, updatedAt: store.serverTime() }, true);
    res = (await store.get("results/" + rid)) || res;
  };
  const vqs = course.video?.questions || [];
  const hasVideo = !!course.video?.url, hasArticle = !!course.article?.html, hasQuiz = (course.quiz?.questions || []).length > 0;
  const hasFinal = hasFinalExam(course);
  // ปลายภาค: เปิด-ปิดตามช่วงเวลาที่ผู้ดูแลระบบกำหนด (ส่งแล้วยังดูคะแนนได้)
  const fStat = () => finalStatus(course, settings);
  const fWin = () => finalWindow(course, settings);
  const finalOpen = () => hasFinal && (fStat() === "open" || !!res.finAt);
  // กลางภาค: ถ้าผู้ดูแลตั้งช่วงเวลาไว้ ทำได้เฉพาะในช่วงนั้น (ไม่ได้ตั้ง = ทำได้ตลอด)
  const qStat = () => examStatus(course, "quiz", settings);
  const qWin = () => examWindow(course, "quiz", settings);
  const quizTimeOk = () => !!res.quizAt || qStat() === "always" || qStat() === "open";
  const finalSub = () => res.finAt ? "ส่งแล้ว" : ({ open: `เปิดถึง ${fmtThaiDT(fWin()?.closeAt, true)}`, before: `เปิด ${fmtThaiDT(fWin()?.openAt, true)}`, after: "ปิดสอบแล้ว", none: "ยังไม่เปิดสอบ" })[fStat()];
  const quizName = elective ? "สอบกลางภาค" : "แบบทดสอบ";
  const vAnswered = () => vqs.filter(q => res.video && res.video[q.id] !== undefined).length;
  const status = () => ({
    video: !hasVideo || (vqs.length ? vAnswered() >= vqs.length : !!res.videoDone),
    article: !hasArticle || !!res.articleAt,
    quiz: !hasQuiz || !!res.quizAt,
    final: !hasFinal || !!res.finAt,
  });
  const quizLocked = () => hasArticle && !res.articleAt;
  // ตรวจคะแนนทันที: วิดีโอเมื่อตอบครบ, ข้อสอบเมื่อส่งแล้ว
  const ensureCounts = async () => {
    try {
      if (hasVideo && vqs.length && vAnswered() >= vqs.length && res.vc === undefined)
        res.vc = await store.probeCount("results/" + rid, base, "vc", vqs.length);
      if (hasQuiz && res.quizAt && res.qc === undefined)
        res.qc = await store.probeCount("results/" + rid, base, "qc", course.quiz.questions.length);
      if (hasFinal && res.finAt && res.fc === undefined)
        res.fc = await store.probeCount("results/" + rid, base, "fc", course.final.questions.length);
    } catch (e) { console.error(e); }
  };
  await ensureCounts();
  const row = (label, val, full, detail) => `<div class="sc-row"><span>${label}</span><span class="muted small">${detail}</span><b>${val}</b><span class="muted">/ ${full}</span></div>`;
  const scoreCard = () => {
    const sc = myScore(course, res);
    return `<div class="card score-card">
      <div class="sc-head"><div><div class="small muted">${elective ? "คะแนนกลางภาค (ออนไลน์)" : "ผลคะแนนออนไลน์ของคุณ"}</div><div class="sc-total">${fmtNum(sc.total)}<span> / ${fmtNum(sc.midFull)}</span></div></div>
        <div class="sc-itw"><div class="small muted">คะแนนที่ส่งเข้า ITW51</div><b>${sc.itw}</b></div></div>
      ${sc.vFull ? row("วิดีโอ", sc.videoReady === false ? "—" : fmtNum(sc.video), fmtNum(sc.vFull),
        sc.vc !== undefined ? `ตอบถูก ${sc.vc} จาก ${sc.nV} ข้อ` : `ตอบแล้ว ${vAnswered()}/${sc.nV} ข้อ — ดูวิดีโอให้ครบเพื่อรับคะแนน`) : ""}
      ${sc.qFull ? row(quizName, sc.qc !== undefined ? fmtNum(sc.quiz) : "—", fmtNum(sc.qFull), sc.qc !== undefined ? `ตอบถูก ${sc.qc} จาก ${sc.nQ} ข้อ` : "") : ""}
    </div>`;
  };
  const finalCard = () => {
    const sc = myScore(course, res);
    return `<div class="card score-card">
      <div class="sc-head"><div><div class="small muted">คะแนนสอบปลายภาค (ออนไลน์)</div><div class="sc-total">${sc.fc !== undefined ? fmtNum(sc.final) : "—"}<span> / ${sc.finalFull}</span></div></div>
        <div class="sc-itw"><div class="small muted">คะแนนที่ส่งเข้า ITW51</div><b>${sc.fc !== undefined ? sc.finalItw : "—"}</b></div></div>
      ${row("ข้อสอบปลายภาค", sc.fc !== undefined ? fmtNum(sc.final) : "—", sc.finalFull, sc.fc !== undefined ? `ตอบถูก ${sc.fc} จาก ${sc.nF} ข้อ` : "กำลังตรวจคำตอบ")}
    </div>`;
  };
  const go = t => { tab = t; history.replaceState(null, "", `#/c/${encodeURIComponent(cid)}/${t}`); stopVideo(); draw(); scrollTo(0, 0); };
  if (!tab) {
    const st = status();
    tab = !st.video ? "video" : !st.article ? "article" : !st.quiz ? "quiz" : finalOpen() && !st.final ? "final" : "quiz";
  }
  if (!hasVideo && tab === "video") tab = "article";
  if (tab === "final" && !hasFinal) tab = "quiz";

  const draw = () => {
    stopTimer();
    const st = status();
    const exists = { video: hasVideo, article: hasArticle, quiz: hasQuiz, final: hasFinal };
    const stepBtn = (k, n, t, sub, locked) => `<button class="step ${exists[k] && st[k] ? "done" : ""} ${tab === k ? "active" : ""} ${locked || !exists[k] ? "locked" : ""}" data-tab="${k}">
      <span class="n">${!exists[k] ? "–" : st[k] ? "✓" : n}</span><span><span class="t">${t}</span><br><span class="s">${sub}</span></span></button>`;
    $("#body").innerHTML = `
      <div class="steps ${hasFinal ? "four" : ""}">
        ${stepBtn("video", 1, "วิดีโอ", hasVideo ? `ตอบคำถาม ${vAnswered()}/${vqs.length}` : "ไม่มี")}
        ${stepBtn("article", 2, "ใบความรู้", hasArticle ? (res.articleAt ? "อ่านแล้ว" : "ยังไม่อ่าน") : "ไม่มี")}
        ${stepBtn("quiz", 3, quizName, hasQuiz ? (res.quizAt ? "ส่งแล้ว" : !quizTimeOk() ? (qStat() === "before" ? `เปิด ${fmtThaiDT(qWin()?.openAt, true)}` : "ปิดสอบแล้ว") : quizLocked() ? "อ่านใบความรู้ก่อน" : qStat() === "open" ? `เปิดถึง ${fmtThaiDT(qWin()?.closeAt, true)}` : "พร้อมทำ") : "ไม่มี", quizLocked() || !quizTimeOk())}
        ${hasFinal ? stepBtn("final", 4, "สอบปลายภาค", finalSub(), !finalOpen()) : ""}
      </div>
      <div id="pane"></div>`;
    $$(".step").forEach(b => b.onclick = () => { const t = b.dataset.tab; if (t !== tab) go(t); });
    if (tab === "video") drawVideo(); else if (tab === "article") drawArticle(); else drawExam(tab);
  };

  // ---------- video
  const drawVideo = async () => {
    const pane = $("#pane");
    if (!hasVideo) { pane.innerHTML = `<div class="card"><p class="muted">รายวิชานี้ไม่มีวิดีโอ</p></div>`; return; }
    pane.innerHTML = `<div class="card">
      <h2><span class="num-badge">1</span>${esc(course.video.title || "วิดีโอบทเรียน")}</h2>
      ${course.video.desc ? `<p class="muted">${esc(course.video.desc)}</p>` : ""}
      <p class="small muted">วิดีโอจะหยุดเพื่อให้ตอบคำถาม ${vqs.length} ข้อ ตอบแล้ววิดีโอจะเล่นต่อ (ตอบได้ครั้งเดียว) · ส่วนนี้คิดเป็น ${fmtNum(midFulls(course).vFull)} คะแนน</p>
      <div class="video-box" id="vbox"><div id="vhost"></div></div>
      <div class="row between" style="margin-top:10px">
        <div class="vq-progress" id="vqp"></div>
        <button class="btn sm ghost" id="fsBtn">⛶ เต็มจอ</button>
      </div>
    </div>`;
    const drawDots = () => {
      $("#vqp").innerHTML = [...vqs].sort((a, b) => a.t - b.t).map((q, i) =>
        `<span class="vq-dot ${res.video?.[q.id] !== undefined ? "done" : ""}">ข้อ ${i + 1} · ${fmtTime(q.t)}</span>`).join("");
    };
    drawDots();
    const vbox = $("#vbox");
    // เต็มจอ: ขยายกล่องวิดีโอเต็มหน้าจอ (ใช้ได้ทุกเครื่อง รวม iPhone) + เต็มจอจริงและหมุนแนวนอน ถ้าเครื่องรองรับ
    const exitBtn = document.createElement("button");
    exitBtn.type = "button"; exitBtn.className = "fs-exit"; exitBtn.textContent = "✕ ออกจากเต็มจอ";
    vbox.appendChild(exitBtn);
    const isFs = () => vbox.classList.contains("pseudo-fs");
    const enterFs = async () => {
      vbox.classList.add("pseudo-fs"); document.body.classList.add("no-scroll");
      try { const req = vbox.requestFullscreen || vbox.webkitRequestFullscreen; if (req) await req.call(vbox); } catch {}
      try { await screen.orientation?.lock?.("landscape"); } catch {}
    };
    const exitFs = async () => {
      vbox.classList.remove("pseudo-fs"); document.body.classList.remove("no-scroll");
      try { screen.orientation?.unlock?.(); } catch {}
      try { if (document.fullscreenElement || document.webkitFullscreenElement) await (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch {}
    };
    $("#fsBtn").onclick = () => (isFs() ? exitFs() : enterFs());
    exitBtn.onclick = exitFs;
    const onFsChange = () => { if (!document.fullscreenElement && !document.webkitFullscreenElement && isFs() && fsWasReal) exitFs(); fsWasReal = !!(document.fullscreenElement || document.webkitFullscreenElement); };
    let fsWasReal = false;
    document.addEventListener("fullscreenchange", onFsChange); document.addEventListener("webkitfullscreenchange", onFsChange);
    try { activePlayer = await createPlayer($("#vhost"), course.video.url); }
    catch (e) { $("#vhost").innerHTML = `<div class="notice bad" style="margin:20px">${esc(e.message)}</div>`; return; }
    const ask = q => new Promise(resolve => {
      const ov = document.createElement("div");
      ov.className = "q-overlay";
      const idx = [...vqs].sort((a, b) => a.t - b.t).findIndex(x => x.id === q.id) + 1;
      ov.innerHTML = `<div class="q-panel">
        <div class="qtime">คำถามข้อ ${idx}/${vqs.length} · นาที ${fmtTime(q.t)}</div>
        <div class="qtext">${esc(q.text)}</div>
        <div class="choices">${q.choices.map((c, i) => `<label class="choice"><input type="radio" name="vq" value="${i}"><span>${esc(c)}</span></label>`).join("")}</div>
        <div class="row end" style="margin-top:12px"><button class="btn primary" id="vqok" disabled>ตอบและเล่นต่อ ▶</button></div></div>`;
      vbox.appendChild(ov);
      $$(".choice", ov).forEach(l => l.onclick = () => { $$(".choice", ov).forEach(x => x.classList.remove("sel")); l.classList.add("sel"); $("#vqok", ov).disabled = false; });
      $("#vqok", ov).onclick = async () => {
        const v = Number($("input[name=vq]:checked", ov).value);
        $("#vqok", ov).disabled = true;
        try {
          await save({ video: { [q.id]: v } });
          ov.remove(); drawDots(); updateSteps(); resolve();
          if (vAnswered() >= vqs.length) { await ensureCounts(); const sc = myScore(course, res); if (res.vc !== undefined) toast(`ตอบคำถามวิดีโอครบแล้ว ได้ ${fmtNum(sc.video)}/${fmtNum(sc.vFull)} คะแนน (ถูก ${res.vc}/${vqs.length} ข้อ)`, "ok"); }
        } catch (e) { toast("บันทึกคำตอบไม่สำเร็จ ลองอีกครั้ง", "bad"); $("#vqok", ov).disabled = false; }
      };
    });
    const answered = vqs.filter(q => res.video?.[q.id] !== undefined).map(q => q.id);
    activeRun = runInteractive(activePlayer, vqs, answered, ask, {});
    activePlayer.onEnded(async () => {
      if (vAnswered() >= vqs.length && !res.videoDone) { await save({ videoDone: true }).catch(() => {}); updateSteps(); toast("ดูวิดีโอจบแล้ว ไปอ่านใบความรู้ต่อได้เลย", "ok"); }
    });
  };
  const updateSteps = () => {
    const st = status();
    const ex = { video: hasVideo, article: hasArticle, quiz: hasQuiz, final: hasFinal };
    $$(".step").forEach(b => { const k = b.dataset.tab; if (!ex[k]) return; b.classList.toggle("done", !!st[k]); b.querySelector(".n").textContent = st[k] ? "✓" : ({ video: 1, article: 2, quiz: 3, final: 4 })[k]; });
    const vs = $('.step[data-tab="video"] .s'); if (vs && hasVideo) vs.textContent = `ตอบคำถาม ${vAnswered()}/${vqs.length}`;
  };

  // ---------- article
  const drawArticle = () => {
    const pane = $("#pane");
    if (!hasArticle) { pane.innerHTML = `<div class="card"><p class="muted">รายวิชานี้ไม่มีใบความรู้</p></div>`; return; }
    pane.innerHTML = `<div class="card">
      <h2><span class="num-badge">2</span>${esc(course.article.title || "ใบความรู้")}</h2>
      <div class="article">${course.article.html}</div>
      ${course.article.attach ? `<p><a class="btn" href="${esc(course.article.attach)}" target="_blank" rel="noopener">📄 เปิดเอกสารประกอบ</a></p>` : ""}
      <hr style="border:0;border-top:1px solid var(--line);margin:20px 0">
      <div class="row between"><span class="muted small">${res.articleAt ? "คุณอ่านใบความรู้นี้แล้ว" : `อ่านให้จบแล้วกดปุ่มเพื่อไป${quizName}`}</span>
      <button class="btn primary" id="readDone">${res.articleAt ? `ไป${quizName} →` : `อ่านจบแล้ว ไป${quizName} →`}</button></div>
    </div>`;
    $("#readDone").onclick = async () => {
      try { if (!res.articleAt) await save({ articleAt: store.serverTime() }); } catch { toast("บันทึกไม่สำเร็จ", "bad"); return; }
      go("quiz");
    };
  };

  // ---------- ข้อสอบ (แบบทดสอบ/กลางภาค และ ปลายภาค ใช้หน้าจอเดียวกัน)
  const drawExam = kind => {
    const X = EXAMS[kind], def = X.def(course) || {};
    const isFinal = kind === "final";
    const pane = $("#pane");
    const qs = def.questions || [];
    const name = isFinal ? "ข้อสอบปลายภาค" : (def.title || quizName);
    const full = fmtNum(isFinal ? finalFullOf(course) : midFulls(course).qFull);
    if (!qs.length) { pane.innerHTML = `<div class="card"><p class="muted">รายวิชานี้ไม่มี${isFinal ? "ข้อสอบปลายภาค" : "แบบทดสอบ"}</p></div>`; return; }
    if (!isFinal && !quizTimeOk()) {
      const w = qWin(), s = qStat();
      pane.innerHTML = `<div class="card final-closed"><h2><span class="num-badge">3</span>${esc(quizName)}</h2>
        <p><b>${s === "after" ? `ปิด${quizName}แล้ว` : `ยังไม่ถึงเวลา${quizName}`}</b></p>
        ${w ? `<p>เปิดสอบ: <b>${fmtThaiDT(w.openAt)}</b><br>ปิดสอบ: <b>${fmtThaiDT(w.closeAt)}</b></p>` : ""}
        ${s === "after" ? `<p class="muted small">ไม่ได้ส่งภายในเวลาที่กำหนด กรุณาติดต่อครูประจำกลุ่ม</p>` : ""}</div>`;
      return;
    }
    if (!isFinal && quizLocked()) { pane.innerHTML = `<div class="card"><p>กรุณาอ่าน <b>ใบความรู้</b> ให้จบก่อน แล้วกดปุ่ม "อ่านจบแล้ว" เพื่อเปิด${quizName}</p><button class="btn primary" id="toArt">ไปที่ใบความรู้</button></div>`; $("#toArt").onclick = () => go("article"); return; }
    if (isFinal && !finalOpen()) {
      const w = fWin(), s = fStat();
      pane.innerHTML = `<div class="card final-closed"><h2><span class="num-badge">4</span>สอบปลายภาค</h2>
        <p><b>${s === "after" ? "ปิดสอบปลายภาคแล้ว" : s === "before" ? "ยังไม่ถึงเวลาสอบปลายภาค" : "ยังไม่เปิดสอบปลายภาค"}</b></p>
        ${w ? `<p>เปิดสอบ: <b>${fmtThaiDT(w.openAt)}</b><br>ปิดสอบ: <b>${fmtThaiDT(w.closeAt)}</b></p>` : `<p class="muted">ผู้ดูแลระบบยังไม่ได้กำหนดวันสอบ กรุณาติดตามประกาศจากครูประจำกลุ่ม</p>`}
        ${s === "after" ? `<p class="muted small">ไม่ได้ส่งข้อสอบภายในเวลาที่กำหนด กรุณาติดต่อครูประจำกลุ่ม</p>` : ""}
        <p class="muted small">ข้อสอบ ${qs.length} ข้อ · คะแนนเต็ม ${full} คะแนน</p></div>`;
      return;
    }
    if (res[X.at]) {
      pane.innerHTML = `<div class="notice ok-notice">✓ ส่ง${isFinal ? "ข้อสอบปลายภาค" : quizName}เรียบร้อยแล้ว เมื่อ ${new Date(res[X.at]).toLocaleString("th-TH")}</div>${isFinal ? finalCard() : scoreCard()}
        ${!isFinal && finalOpen() && !res.finAt ? `<div class="row end" style="margin-top:12px"><button class="btn primary" id="toFin">ไปสอบปลายภาค →</button></div>` : ""}`;
      if ($("#toFin")) $("#toFin").onclick = () => go("final");
      return;
    }
    const limitMin = Number(def.timeLimit) || 0;
    const skewKey = (isFinal ? "finskew:" : "quizskew:") + rid, draftKey = (isFinal ? "findraft:" : "quizdraft:") + rid;
    // จับเวลา: ต้องกด "เริ่มทำ" ก่อน (บันทึกเวลาเริ่มไว้ในระบบ รีเฟรชแล้วเวลาไม่รีเซ็ต)
    if (limitMin && !res[X.start]) {
      pane.innerHTML = `<div class="card result-box">
        <h2 style="justify-content:center">${esc(name)}</h2>
        <p>${qs.length} ข้อ · คิดเป็น ${full} คะแนน · ส่งได้ครั้งเดียว</p>
        <div class="big" style="font-size:2.2rem">⏱ ${limitMin} นาที</div>
        ${(isFinal ? fWin() : qWin()) ? `<p class="small">ปิดสอบ ${fmtThaiDT((isFinal ? fWin() : qWin()).closeAt)}</p>` : ""}
        <p class="muted small" style="margin-top:10px">เมื่อกดเริ่ม ระบบจะนับเวลาถอยหลัง และ<b>ส่งคำตอบอัตโนมัติเมื่อหมดเวลา</b><br>ถ้าทำเสร็จก่อน กดส่งเองได้ · ออกจากหน้านี้แล้วเวลายังเดินต่อ</p>
        <button class="btn primary" id="qstart" style="margin-top:8px">เริ่มทำ${isFinal ? "ข้อสอบปลายภาค" : quizName}</button></div>`;
      $("#qstart").onclick = async () => {
        if (!(await confirmBox(`เริ่มทำ${isFinal ? "ข้อสอบปลายภาค" : quizName}? มีเวลา ${limitMin} นาที`, "เริ่มเลย"))) return;
        if (isFinal ? fStat() !== "open" : !quizTimeOk()) { toast("ไม่อยู่ในช่วงเวลาสอบ", "bad"); draw(); return; }
        $("#qstart").disabled = true;
        try { const t0 = Date.now(); await save({ [X.start]: store.serverTime() }); SS.set(skewKey, String(new Date(res[X.start]).getTime() - t0)); drawExam(kind); }
        catch (err) { console.error(err); toast("เริ่มไม่สำเร็จ ลองอีกครั้ง", "bad"); $("#qstart").disabled = false; }
      };
      return;
    }
    const draft = (() => { try { return JSON.parse(SS.get(draftKey) || "{}"); } catch { return {}; } })();
    pane.innerHTML = `<div class="card">
      ${limitMin ? `<div class="quiz-timer" id="qtimer" role="timer" aria-live="off"><span>⏱ เวลาที่เหลือ</span><b id="qtleft">--:--</b></div>` : ""}
      <h2><span class="num-badge">${X.n}</span>${esc(name)}</h2>
      <p class="small muted">${qs.length} ข้อ · คิดเป็น ${full} คะแนน · ส่งได้ครั้งเดียว${limitMin ? ` · เวลา ${limitMin} นาที ส่งอัตโนมัติเมื่อหมดเวลา` : ""}${(isFinal ? fWin() : qWin()) && !limitMin ? ` · ส่งภายใน ${fmtThaiDT((isFinal ? fWin() : qWin()).closeAt)}` : ""}</p>
      <form id="qf">${qs.map((q, i) => `<div class="quiz-q"><div class="qn">${i + 1}. ${esc(q.text)}</div>
        <div class="choices">${q.choices.map((c, j) => `<label class="choice ${draft[q.id] === j ? "sel" : ""}"><input type="radio" name="${q.id}" value="${j}" ${draft[q.id] === j ? "checked" : ""}><span>${esc(c)}</span></label>`).join("")}</div></div>`).join("")}
      <div class="row between" style="margin-top:14px"><span class="muted small" id="qcount"></span><button class="btn primary" id="qsend">ส่งคำตอบ</button></div></form></div>`;
    const count = () => { const n = qs.filter(q => $(`input[name="${q.id}"]:checked`)).length; $("#qcount").textContent = `ตอบแล้ว ${n}/${qs.length} ข้อ`; return n; };
    count();
    // ป้องกันการแคปหน้าจอ/ออกจากหน้าข้อสอบ
    activeGuard = examGuard(pane.querySelector(".card"), {
      label: `${login.sid} ${login.name || ""}`.trim(), awayStart: Number(res[X.away]) || 0,
      onAway: n => save({ [X.away]: n }).catch(() => {}),
    });
    const answers = () => { const d = {}; qs.forEach(q => { const c = $(`input[name="${q.id}"]:checked`); if (c) d[q.id] = Number(c.value); }); return d; };
    $$(".choice", pane).forEach(l => l.addEventListener("change", () => {
      $$(`.choice input[name="${l.querySelector("input").name}"]`).forEach(i => i.closest(".choice").classList.toggle("sel", i.checked));
      SS.set(draftKey, JSON.stringify(answers())); count();
    }));
    let sending = false;
    const submit = async (auto) => {
      if (sending || res[X.at]) return;
      sending = true; stopTimer();
      $("#qsend").disabled = true; $("#qsend").innerHTML = `<span class="spin"></span> กำลังตรวจคำตอบ`;
      $$("#qf input").forEach(i => i.disabled = true);
      try {
        await save({ [X.ans]: answers(), [X.at]: store.serverTime() }); SS.remove(draftKey);
        await ensureCounts(); toast(auto ? "หมดเวลา ระบบส่งคำตอบให้แล้ว" : "ส่งคำตอบเรียบร้อย", "ok"); draw(); scrollTo(0, 0);
      } catch (err) {
        console.error(err); sending = false;
        toast("ส่งไม่สำเร็จ: " + err.message + (auto ? " — ตรวจอินเทอร์เน็ตแล้วกดส่งอีกครั้ง" : ""), "bad");
        $("#qsend").disabled = false; $("#qsend").textContent = "ส่งคำตอบ"; $$("#qf input").forEach(i => i.disabled = false);
      }
    };
    $("#qf").onsubmit = async e => {
      e.preventDefault();
      const n = count();
      const ok = await confirmBox(n < qs.length ? `ยังตอบไม่ครบ (${n}/${qs.length} ข้อ) ต้องการส่งเลยหรือไม่? ส่งแล้วแก้ไขไม่ได้` : "ยืนยันการส่งคำตอบ? ส่งแล้วแก้ไขไม่ได้", "ส่งคำตอบ");
      if (ok) submit(false);
    };
    // นับเวลาถอยหลัง (อ้างอิงเวลาเริ่มที่บันทึกในระบบ)
    if (limitMin && res[X.start]) {
      const skew = Number(SS.get(skewKey) || 0);
      const end = new Date(res[X.start]).getTime() + limitMin * 60000;
      const tick = () => {
        const left = Math.max(0, end - (Date.now() + skew));
        const m = Math.floor(left / 60000), sec = Math.floor((left % 60000) / 1000);
        const el = $("#qtleft"); if (!el) { stopTimer(); return; }
        el.textContent = `${m}:${String(sec).padStart(2, "0")}`;
        $("#qtimer").classList.toggle("warn", left <= 60000);
        if (left <= 0) { el.textContent = "หมดเวลา"; submit(true); }
      };
      tick(); activeTimer = setInterval(tick, 500);
    }
  };
  draw();
}

// คะแนนของนักศึกษา: กลางภาค = วิดีโอ 5 + แบบทดสอบ 5 = 10 · ปลายภาค (วิชาเลือก) ตามคะแนนเต็มที่ครูตั้ง
// (ใช้คะแนนที่ประกาศแล้ว ถ้ามี)
function myScore(course, r) {
  r = r || {};
  const nV = course?.video?.url ? (course.video.questions || []).length : 0, nQ = (course?.quiz?.questions || []).length;
  const nF = hasFinalExam(course) ? course.final.questions.length : 0, finalFull = finalFullOf(course);
  const { vFull, qFull, midFull } = midFulls(course);
  const ps = r.score || {};
  const fc = ps.finalCorrect ?? r.fc;
  const final = ps.final ?? (nF && fc !== undefined ? (fc / nF) * finalFull : 0);
  const fin = { nF, fc, finalFull, final, finalItw: ps.finalItw ?? Math.round(final + 1e-9) };
  if (r.score) return { vFull, qFull, midFull, ...r.score, ...fin, nV, nQ, vc: r.vc, qc: r.score.quizCorrect ?? r.qc, complete: true };
  const video = nV && r.vc !== undefined ? (r.vc / nV) * vFull : 0;
  const quiz = nQ && r.qc !== undefined ? (r.qc / nQ) * qFull : 0;
  const total = video + quiz;
  return { video, quiz, total, itw: Math.round(total + 1e-9), nV, nQ, vc: r.vc, qc: r.qc, vFull, qFull, midFull, ...fin,
    videoReady: !nV || r.vc !== undefined, quizReady: !nQ || r.qc !== undefined,
    complete: (!nV || r.vc !== undefined) && (!nQ || r.qc !== undefined) };
}

function stopVideo() {
  stopTimer();
  if (activeRun) { activeRun.stop(); activeRun = null; }
  if (activePlayer) { activePlayer.destroy(); activePlayer = null; }
}
function bindLogout() {
  const b = $("#logout");
  if (b) b.onclick = () => { setSession(null); login = null; clearDataCache(); location.hash = ""; renderLogin(); };
}

async function route() {
  if (!login) return renderLogin();
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
  const m = h.match(/^c\/([^/]+)(?:\/(video|article|quiz|final))?$/);
  if (m) return renderCourse(m[1], m[2]);
  const t = h.match(/^s\/(\d{2}-\d)$/);
  freshDone = null; clearTimeout(refreshTimer);
  return renderClassroom(t ? t[1] : null);
}

(async function init() {
  try {
    store = await getStore({ student: true });
    demoBanner(isDemo, { page: "student", onReset: async () => { await store.reset(); setSession(null); location.hash = ""; location.reload(); } });
    settings = await store.get("settings/app").catch(() => null);
  } catch (e) {
    app.innerHTML = `<div class="wrap"><div class="notice bad">เชื่อมต่อระบบไม่ได้: ${esc(e.message)}</div></div>`; return;
  }
  const s = getSession();
  if (s?.key) {
    const doc = await store.get("logins/" + s.key).catch(() => null);
    if (doc) login = { key: s.key, ...doc }; else setSession(null);
  }
  window.addEventListener("hashchange", route);
  route();
})();
