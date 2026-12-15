/* 토스(토익스피킹) 준비 탭: 파트별 학습 + 실전 시간 모의고사 + 녹음·자가 채점 */
window.TOSS = (() => {
const D = window.TOSS_DATA;
const R = () => window.RUDA;
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const SPD = /[?&]fast\b/.test(location.search) ? 25 : 1; // 테스트용 빠른 진행
const SPK = '<svg class="i" viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L13 19V5L7.5 9.5z"/><path d="M16.5 9a4.5 4.5 0 0 1 0 6"/></svg>';
const XI = '<svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const MIC = '<svg class="i" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>';

/* ---------- 저장 상태 ---------- */
function st() { const S = R().S; if (!S.toss) S.toss = {}; const t = S.toss; t.date = t.date || '2026-12-22'; t.mocks = t.mocks || []; t.done = t.done || {}; if (t.rec === undefined) t.rec = true; return t; }
const pad = n => String(n).padStart(2, '0');
const localISO = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
function dLeft() { const t = st(); const a = new Date(localISO(new Date()) + 'T00:00:00'), b = new Date(t.date + 'T00:00:00'); return Math.round((b - a) / 864e5); }
const dateKo = iso => { const d = new Date(iso + 'T00:00:00'); return `${d.getMonth() + 1}월 ${d.getDate()}일 (${'일월화수목금토'[d.getDay()]})`; };
function gradeOf(score) { if (score >= 200) return 'AH'; if (score >= 180) return 'AM'; if (score >= 160) return 'AL'; if (score >= 140) return 'IH'; if (score >= 130) return 'IM3'; if (score >= 120) return 'IM2'; if (score >= 110) return 'IM1'; if (score >= 90) return 'IL'; if (score >= 60) return 'NH'; return 'NM 이하'; }
const estimate = raw => Math.round(raw / 35 * 20) * 10;

/* ---------- 소리 ---------- */
let AC = null;
function beep(f = 880, d = .22) { try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; o.connect(g); g.connect(AC.destination); g.gain.setValueAtTime(.0001, AC.currentTime); g.gain.exponentialRampToValueAtTime(.35, AC.currentTime + .02); g.gain.exponentialRampToValueAtTime(.0001, AC.currentTime + d); o.start(); o.stop(AC.currentTime + d + .02) } catch (e) { } }
function unlockAudio() { R().setSession('playback'); try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); AC.resume() } catch (e) { } }
/* 마이크: 녹음할 때만 켜고 바로 끔 (켜 둔 채로는 아이폰 소리가 막히거나 작아짐) */
const MIC_OK = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
async function micPermit() { if (!MIC_OK()) return false; try { R().setSession('play-and-record'); const s = await navigator.mediaDevices.getUserMedia({ audio: true }); s.getTracks().forEach(x => x.stop()); return true } catch (e) { return false } finally { R().setSession('playback') } }
function micRelease(r) { if (r.stream) r.stream.getTracks().forEach(x => x.stop()); r.stream = null; R().setSession('playback') }
function recStart() {
  const r = { chunks: [], stream: null, mr: null, stopped: false };
  r.ready = (async () => {
    try {
      R().setSession('play-and-record'); r.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (r.stopped) { micRelease(r); return false }
      const mt = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find(m => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m));
      r.mr = new MediaRecorder(r.stream, mt ? { mimeType: mt } : undefined);
      r.mr.ondataavailable = e => { if (e.data && e.data.size) r.chunks.push(e.data) }; r.mr.start(); return true;
    } catch (e) { micRelease(r); return false }
  })();
  return r;
}
function recStop(r) {
  if (r.done) return r.done; r.stopped = true;
  return r.done = r.ready.then(ok => new Promise(res => {
    if (!ok || !r.mr || r.mr.state === 'inactive') { micRelease(r); return res(null) }
    r.mr.onstop = () => { const b = new Blob(r.chunks, { type: r.mr.mimeType || 'audio/mp4' }); micRelease(r); setTimeout(() => res(b.size ? b : null), 250) };
    try { r.mr.stop() } catch (e) { micRelease(r); res(null) }
  }));
}
function sayOne(text) { R().say(text) }

/* ---------- 메인 화면 ---------- */
function view(main, hash) {
  const sub = (hash || '').split('/')[1];
  if (sub && D.PARTS.some(p => p.id === sub)) return vPart(main, D.PARTS.find(p => p.id === sub));
  if (sub === 'info') return vInfo(main);
  if (sub === 'w') return vWordCats(main);
  if (sub && sub.startsWith('w-')) return vWordList(main, sub.slice(2));
  return vHome(main);
}

function vHome(main) {
  const t = st(), dl = dLeft();
  const dTxt = dl > 0 ? `D-${dl}` : dl === 0 ? 'D-DAY' : '시험 끝';
  const planKey = dl >= 6 ? 6 : dl;
  const plan = D.PLAN[planKey];
  const planRows = [6, 5, 4, 3, 2, 1, 0].map(k => { const p = D.PLAN[k]; const d = new Date(new Date(t.date + 'T00:00:00').getTime() - k * 864e5); return `<li class="${k === planKey ? 'now' : k > dl ? 'past' : ''}"><span>${d.getMonth() + 1}/${d.getDate()}</span><b>${esc(p[0])}</b><em>${esc(p[1])}</em></li>` }).join('');
  const last = {}; t.mocks.forEach(m => { last[m.set] = m });
  const doneCount = p => D.SETS.flatMap(s => s.items).filter(i => i.part === p.id && t.done[i.id]).length;
  main.innerHTML = `<div class="stack">
  <section class="glass pad tdday">
    <div class="tdhead"><div><p class="sub">토익스피킹 시험</p><h2 style="margin:2px 0 0">${dateKo(t.date)}</h2></div><strong>${dTxt}</strong></div>
    ${dl >= 0 && plan ? `<div class="todayplan"><span class="badge new">오늘 할 일</span><p><b>${esc(plan[0])}</b> · ${esc(plan[1])}</p></div>` : ''}
    <details class="how" style="margin-top:12px"><summary class="sub">7일 계획 전체 보기</summary><ol class="tplan">${planRows}</ol></details>
    <details class="how"><summary class="sub">시험 날짜 바꾸기</summary><div style="display:flex;gap:10px;margin-top:10px"><input class="field" type="date" id="tdate" value="${t.date}"><button class="btn sm" id="tdsave">저장</button></div></details>
  </section>

  ${wordCard()}

  <section class="glass pad">
    <div class="maphead"><h2 style="margin:0">실전 모의고사</h2><span class="sub">11문항 · 약 20분</span></div>
    <p class="sub" style="margin-bottom:12px">실제 시험처럼 문제를 읽어 주고, 준비·답변 시간이 자동으로 흘러가요. 답변은 녹음돼서 끝난 뒤 모범 답안과 비교해 들을 수 있어요.</p>
    <div class="mocks">${D.SETS.map((s, i) => { const m = last[i]; return `<button class="mock" data-mock="${i}"><b>${esc(s.name)}</b><span>${m ? (m.est != null ? `${m.d.slice(5).replace('-', '/')} · 추정 ${m.est}점 ${esc(m.g)}` : `${m.d.slice(5).replace('-', '/')} 응시`) : '아직 안 봤어요'}</span></button>` }).join('')}</div>
    <label class="set" style="padding:14px 2px 0;border:0"><span class="lab">답변 녹음하기<small>아이폰에서 처음 한 번 마이크 허용을 눌러 주세요</small></span><input type="checkbox" class="tog" id="trec" ${t.rec ? 'checked' : ''}></label>
  </section>

  <section class="glass pad">
    <h2>파트별 학습</h2>
    <div class="parts">${D.PARTS.map(p => `<a class="partcard" href="#toss/${p.id}"><span class="pno">${p.no}</span><div><b>${esc(p.name)}</b><small>${p.qs} · 준비 ${p.prep}${typeof p.prep === 'number' ? '초' : ''} · 답변 ${p.ans}초</small></div><em>${doneCount(p)}/${D.SETS.length * (p.id === 'p3' || p.id === 'p4' ? 3 : p.id === 'p5' ? 1 : 2)}</em></a>`).join('')}</div>
  </section>

  <a class="glass pad infolink" href="#toss/info"><div><h2 style="margin:0">시험 구성 · 등급표</h2><p class="sub">문항별 시간, 배점, 점수별 등급</p></div><span aria-hidden="true">›</span></a>
  </div>`;
  bindWordCard();
  $$('[data-mock]').forEach(b => b.onclick = () => startRun(D.SETS[+b.dataset.mock].items, 'mock', +b.dataset.mock));
  $('#trec').onchange = e => { st().rec = e.target.checked; R().save() };
  $('#tdsave').onclick = () => { const v = $('#tdate').value; if (!v) return; st().date = v; R().save(); R().toast('시험 날짜를 저장했어요'); vHome(main) };
}

function vInfo(main) {
  main.innerHTML = `<div class="stack">
  <a class="back" href="#toss">‹ 토스 준비</a>
  <section class="glass pad"><h2>시험 구성</h2>
   <div class="tscroll"><table class="ttable"><thead><tr><th>파트</th><th>문항</th><th>유형</th><th>준비</th><th>답변</th><th>배점</th></tr></thead><tbody>
   ${D.PARTS.map(p => `<tr><td>${p.no}</td><td>${p.qs}</td><td>${esc(p.name)}</td><td>${p.prep}${typeof p.prep === 'number' ? '초' : ''}</td><td>${p.ans}초</td><td>0–${p.max}</td></tr>`).join('')}
   </tbody></table></div>
   <ul class="tips"><li>컴퓨터 화면을 보고 헤드셋 마이크에 답변을 녹음하는 시험이에요. 총 11문항, 약 20분.</li><li>1–10번은 문항당 0–3점, 11번은 0–5점. 합계가 0–200점으로 환산돼요.</li><li>뒤 파트로 갈수록 평가 요소가 늘어나요: 발음 → 문법·어휘 → 내용의 완성도.</li><li>8–10번 자료는 45초 동안 읽고, 10번 질문은 두 번 들려줘요.</li></ul>
  </section>
  <section class="glass pad"><h2>등급표</h2>
   <div class="tscroll"><table class="ttable"><thead><tr><th>점수</th><th>등급</th><th>수준</th><th>예전 표기</th></tr></thead><tbody>
   ${D.GRADES.map(g => `<tr class="${['IM2', 'IM3', 'IH'].includes(g[1]) ? 'hl' : ''}"><td>${g[0]}</td><td><b>${g[1]}</b></td><td>${g[2]}</td><td>${g[3]}</td></tr>`).join('')}
   </tbody></table></div>
   <p class="note">2022년 6월부터 Level 숫자 대신 ACTFL 등급(AH~NL)으로 표기해요. 공고의 "Level 6 이상"은 IH(140점) 이상이에요. 이번 시험의 현실적인 목표는 IM2~IM3(120~130점)이에요.</p>
  </section>
  <section class="glass pad"><h2>시험 당일</h2><ul class="tips"><li>신분증을 꼭 챙기세요.</li><li>시험 시각 전에 도착하세요. 정해진 입실 시간이 지나면 들어갈 수 없어요.</li><li>장비 점검과 안내까지 합치면 약 50분이 걸려요.</li><li>옆 사람 목소리에 휩쓸리지 말고 평소보다 조금 크게 말하세요.</li><li>한 문항을 망쳐도 바로 잊고 다음 문항에 집중하세요.</li></ul></section>
  </div>`;
}

function vPart(main, p) {
  const t = st();
  const items = D.SETS.flatMap(s => s.items).filter(i => i.part === p.id);
  const label = it => it.t === 'read' ? it.text.split(/(?<=[.?!])\s/)[0] : it.t === 'pic' ? (it.hint.slice(0, 3).map(h => h[1]).join(', ') + ' 사진') : it.q;
  main.innerHTML = `<div class="stack">
  <a class="back" href="#toss">‹ 토스 준비</a>
  <section class="glass pad">
    <span class="badge new">${p.no} · ${p.qs}</span>
    <h2 style="margin:10px 0 4px;font-size:24px">${esc(p.name)}</h2><p class="sub" style="margin-bottom:12px">${p.en}</p>
    <p>${esc(p.what)}</p>
    <div class="facts"><div><b>${p.prep}${typeof p.prep === 'number' ? '초' : ''}</b><span>준비</span></div><div><b>${p.ans}초</b><span>답변</span></div><div><b>0–${p.max}</b><span>문항당 점수</span></div></div>
    <p class="sub" style="margin-top:14px">채점 포인트</p><div style="margin-top:6px">${p.score.map(s => `<span class="pill">${esc(s)}</span>`).join('')}</div>
  </section>
  <section class="glass pad"><h2>공부 방법</h2><ul class="tips">${p.tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>
  <section class="glass pad"><h2>답변 틀</h2><p class="sub" style="margin-bottom:10px">문장을 누르면 발음을 들을 수 있어요. 소리 내어 3번씩 따라 하세요.</p>
    <div class="frames">${p.frame.map(f => `<button class="frame" data-say="${esc(f[0].replace(/[↗↘]/g, '').replace(/___/g, 'something'))}"><span class="en">${esc(f[0])}</span><span class="ko">${esc(f[1])}</span></button>`).join('')}</div></section>
  <section class="glass pad"><h2>핵심 표현</h2><div class="tchips">${p.words.map(w => `<button class="tchip" data-say="${esc(w[0])}"><b>${esc(w[0])}</b><span>${esc(w[1])}</span></button>`).join('')}</div></section>
  <section class="glass pad"><h2>연습 문제</h2><p class="sub" style="margin-bottom:6px">실전과 같은 시간으로 진행되고, 끝나면 내 녹음과 모범 답안을 비교해요.</p>
    <div class="prac">${items.map(it => `<div class="pq"><div class="pqt"><span class="tag ${t.done[it.id] ? 'learn' : ''}">${t.done[it.id] ? '연습함' : D.SETS[it.set].name.replace('모의고사 ', '세트 ') + ' · ' + it.no + '번'}</span><p>${esc(label(it))}</p></div><div class="pqa"><button class="btn sm" data-run="${it.id}">연습</button><button class="btn sm ghost" data-shd="${it.id}">따라 읽기</button><button class="btn sm ghost" data-model="${it.id}">모범 답안</button></div><div class="pqm" id="m-${it.id}" hidden></div></div>`).join('')}</div>
    <div class="acts"><button class="btn" id="runall">${items.length}문제 이어서 연습</button><button class="btn ghost" id="shall">모범 답안 전체 따라 읽기</button></div></section>
  </div>`;
  $$('#main [data-say]').forEach(b => b.onclick = () => sayOne(b.dataset.say));
  const byId = id => items.find(i => i.id === id);
  $$('[data-run]').forEach(b => b.onclick = () => startRun([byId(b.dataset.run)], 'part'));
  $$('[data-model]').forEach(b => b.onclick = () => { const el = $('#m-' + b.dataset.model); if (!el.hidden) { el.hidden = true; return } el.innerHTML = modelBlock(byId(b.dataset.model)); el.hidden = false; bindModel(el, byId(b.dataset.model), () => R().exit()) });
  $('#runall').onclick = () => startRun(items, 'part');
  $('#shall').onclick = () => shadow(items, () => R().exit());
  $$('[data-shd]').forEach(b => b.onclick = () => shadow([byId(b.dataset.shd)], () => R().exit()));
}


/* ---------- 토스 빈출 단어장 ---------- */
const TW = () => window.TOSS_WORDS;
function wstat(cat) {
  const r = R(), t = r.today(), pool = r.W.filter(x => x.deck === 't' && (!cat || x.cat === cat));
  let learned = 0, master = 0, due = 0;
  pool.forEach(w => { const c = r.card(w); if (c) { learned++; if (c.i >= 21) master++; if (c.d <= t) due++ } });
  return { total: pool.length, learned, master, due, fresh: pool.length - learned };
}
function wordCard() {
  if (!TW()) return '';
  const s = wstat(), n = Math.min(20, s.fresh);
  return `<section class="glass pad">
    <div class="maphead"><h2 style="margin:0">토스 빈출 단어장</h2><span class="sub">${s.total}개 · 9개 묶음</span></div>
    <p class="sub" style="margin-bottom:12px">파트별로 자주 나오는 단어와 표현이에요. 오픽 단어와 따로, 망각 곡선에 맞춰 복습돼요.</p>
    <div class="facts" style="margin-top:0;border:0;padding-top:0"><div><b>${s.learned}</b><span>학습함</span></div><div><b>${s.due}</b><span>오늘 복습</span></div><div><b>${s.master}</b><span>마스터</span></div></div>
    <div class="meter" style="margin:14px 0 4px"><i style="width:${s.total ? s.learned / s.total * 100 : 0}%"></i></div>
    <div class="acts"><button class="btn" id="twgo" ${n + s.due ? '' : 'disabled'}>${n ? `새 ${n}개` : ''}${n && s.due ? ' + ' : ''}${s.due ? `복습 ${s.due}개` : ''}${!n && !s.due ? '오늘 몫 끝' : ' 학습'}</button><a class="btn ghost" href="#toss/w" style="display:grid;place-items:center;text-decoration:none">묶음별로 보기</a></div>
  </section>`;
}
function bindWordCard() { const b = $('#twgo'); if (b) b.onclick = () => R().startToss(null, 20) }

function vWordCats(main) {
  main.innerHTML = `<div class="stack">
  <a class="back" href="#toss">‹ 토스 준비</a>
  ${wordCard()}
  <section class="glass pad"><h2>묶음별 단어</h2><p class="sub" style="margin-bottom:10px">시험 직전에는 내가 약한 파트 묶음만 골라 학습하세요.</p>
   <div class="parts">${TW().cats.map(c => { const s = wstat(c.id); return `<div class="wcat"><a href="#toss/w-${c.id}"><b>${esc(c.name)}</b><small>${esc(c.desc)}</small><span class="meter"><i style="width:${s.total ? s.learned / s.total * 100 : 0}%"></i></span><em>${s.learned}/${s.total} 학습 · 복습 ${s.due}</em></a><button class="btn sm" data-wc="${c.id}">학습</button></div>` }).join('')}</div>
  </section></div>`;
  bindWordCard();
  $$('[data-wc]').forEach(b => b.onclick = () => R().startToss(b.dataset.wc, 10));
}

function vWordList(main, cat) {
  const c = TW().cats.find(x => x.id === cat); if (!c) return vWordCats(main);
  const r = R(), list = r.W.filter(x => x.deck === 't' && x.cat === cat), s = wstat(cat);
  main.innerHTML = `<div class="stack">
  <a class="back" href="#toss/w">‹ 토스 단어장</a>
  <section class="glass pad"><span class="badge new">${s.learned}/${s.total} 학습</span><h2 style="margin:10px 0 4px;font-size:24px">${esc(c.name)}</h2><p class="sub">${esc(c.desc)}</p>
   <div class="acts"><button class="btn" id="wcgo">${s.fresh ? `새 ${Math.min(10, s.fresh)}개` : '복습'} 학습</button><button class="btn ghost" id="wcsay">전체 듣기</button></div></section>
  <p class="sub" style="margin:0 4px">단어를 누르면 예문이 열려요</p>
  <div class="glass rows" id="wcl">${list.map(r.rowHtml).join('')}</div></div>`;
  r.bindRows($('#wcl'));
  $('#wcgo').onclick = () => r.startToss(cat, 10);
  $('#wcsay').onclick = () => r.say(list.map(w => w.w));
}

/* 모범 답안 블록 */
function modelText(it) { return it.t === 'read' ? it.text : it.model }
function splitEn(s) { return s.replace(/\b([ap])\.m\./g, '$1§m§').replace(/\b(Mr|Ms|Mrs|Dr)\./g, '$1§').split(/(?<=[.?!]|[ap]§m§)\s+(?=[A-Z"'])/).map(x => x.replace(/§/g, '.')) }
function sentsOf(it) { const en = splitEn(modelText(it)), ko = it.ko.split(/(?<=[.?!])\s+/); return en.map((e, k) => ({ en: e, ko: en.length === ko.length ? ko[k] : (k === 0 ? it.ko : '') })) }
function modelBlock(it) {
  const tip = it.t === 'read' ? `<p class="note">읽기 포인트: ${esc(it.focus)}</p>` : '';
  const pic = it.t === 'pic' ? `<div class="tpic sm">${D.PICS[it.pic]}</div>` : '';
  const tbl = it.t === 'info' ? infoTable(it.grp) : '';
  const q = it.q ? `<p class="mq">Q. ${esc(it.q)}</p>` : '';
  const ss = sentsOf(it);
  return `${pic}${tbl}${q}<div class="model"><div class="mhead"><span class="sub">${it.t === 'read' ? '지문' : '모범 답안'} · ${ss.length}문장</span><button class="iconbtn t" data-ms aria-label="전체 듣기">${SPK} 전체 듣기</button></div>
   <ol class="sents">${ss.map((s, k) => `<li><button data-s="${k}"><span class="en">${esc(s.en)}</span>${s.ko ? `<span class="ko">${esc(s.ko)}</span>` : ''}</button></li>`).join('')}</ol>
   <button class="btn sm shbtn" data-sh>${MIC} 한 문장씩 따라 읽기</button></div>${tip}`;
}
function bindModel(el, it, back) {
  const b = el.querySelector('[data-ms]'); if (b) b.onclick = () => sayOne(modelText(it));
  const ss = sentsOf(it);
  el.querySelectorAll('[data-s]').forEach(x => x.onclick = () => { el.querySelectorAll('[data-s]').forEach(y => y.classList.toggle('on', y === x)); sayOne(ss[+x.dataset.s].en) });
  const s = el.querySelector('[data-sh]'); if (s) s.onclick = () => shadow([it], back || (() => R().exit()));
}
function infoTable(g) {
  return `<div class="infobox"><p class="it">${esc(g.title)}</p><p class="is">${esc(g.sub)}</p><table>${g.rows.map(r => `<tr${/CANCEL|MOVED/.test(r.join(' ')) ? ' class="x"' : ''}><td>${esc(r[0])}</td><td>${esc(r[1])}${r[2] ? `<small>${esc(r[2])}</small>` : ''}</td></tr>`).join('')}</table></div>`;
}


/* ---------- 한 문장씩 따라 읽기 ---------- */
let SH = null;
const PLAY = '<svg class="i" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
const PAUSE = '<svg class="i" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>';
const PREV = '<svg class="i" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>';
const NEXT = '<svg class="i" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
const AGAIN = '<svg class="i" viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v5h5"/></svg>';

async function shadow(items, back) {
  unlockAudio();
  const t = st();
  if (t.shReps == null) t.shReps = 1; if (t.shAuto == null) t.shAuto = true;
  const sents = []; items.forEach(it => sentsOf(it).forEach((s, k, a) => sents.push({ it, en: s.en, ko: s.ko, k, n: a.length })));
  if (SH) shStop();
  SH = { items, sents, back, i: 0, token: 0, recs: {}, micOk: false, rec: null, skip: null, playing: false, state: 'idle' };
  if (!document.body.classList.contains('studying')) R().openStudy();
  shRender();
  if (t.rec) { const ok = await micPermit(); if (SH) SH.micOk = ok }
  if (SH) shPlay(0);
}

function shStop() {
  if (!SH) return; SH.token++; R().hush();
  if (SH.skip) SH.skip();
  if (SH.rec) recStop(SH.rec);
  if (SH.audio) try { SH.audio.pause() } catch (e) { }
  Object.values(SH.recs).forEach(u => URL.revokeObjectURL(u));
}
function shClose() { const b = SH && SH.back; shStop(); SH = null; if (b) b() }

function shRender() {
  const s = SH.sents[SH.i], t = st(), n = SH.sents.length, multi = SH.items.length > 1;
  const it = s.it, head = `${D.SETS[it.set].name.replace('모의고사', '세트')} · ${it.no}번 · ${PART_NAME[it.t]}`;
  const hide = t.shHide;
  $('#sw').innerHTML = `<div class="sbar"><button class="iconbtn" id="shx" aria-label="닫기">${XI}</button><div class="meter"><i style="width:${(SH.i + 1) / n * 100}%"></i></div><span class="cnt">${SH.i + 1} / ${n}</span></div>
  <div class="stage"><div class="glass tq shcard">
    <div class="tqh"><span class="badge new">${multi ? esc(head) : '따라 읽기'}</span><span class="sub">${s.k + 1} / ${s.n} 문장</span></div>
    ${!multi ? `<p class="tdir">${esc(head)}</p>` : ''}
    <p class="shen ${hide ? 'hid' : ''}" id="shen">${esc(s.en)}</p>
    ${hide ? `<button class="peek" id="shpeek">영어 보기</button>` : ''}
    <p class="shko">${esc(s.ko)}</p>
    <div class="shs" id="shs"></div>
    <div class="shctl">
      <button class="iconbtn" id="shp" aria-label="이전 문장" ${SH.i === 0 ? 'disabled' : ''}>${PREV}</button>
      <button class="iconbtn big" id="shplay" aria-label="${SH.playing ? '멈춤' : '재생'}">${SH.playing ? PAUSE : PLAY}</button>
      <button class="iconbtn" id="shn" aria-label="다음 문장" ${SH.i === n - 1 ? 'disabled' : ''}>${NEXT}</button>
    </div>
    <div class="shmine">${SH.recs[SH.i] ? `<button class="btn sm ghost" id="shmy">${SPK} 내 발음 듣기</button><button class="btn sm ghost" id="shorig">${SPK} 원어민 다시</button>` : `<button class="btn sm ghost" id="shorig">${AGAIN} 다시 듣기</button>`}</div>
  </div></div>
  <div class="glass pad shopts">
    <div class="shopt"><span>반복</span><div class="seg">${[1, 2, 3].map(r => `<button data-rep="${r}" class="${t.shReps === r ? 'on' : ''}">${r}회</button>`).join('')}</div></div>
    <label class="shopt"><span>자동으로 다음 문장</span><input type="checkbox" class="tog" id="shauto" ${t.shAuto ? 'checked' : ''}></label>
    <label class="shopt"><span>느리게 읽기</span><input type="checkbox" class="tog" id="shslow" ${t.shSlow ? 'checked' : ''}></label>
    <label class="shopt"><span>영어 가리기 <small>한글만 보고 말하기</small></span><input type="checkbox" class="tog" id="shhide" ${hide ? 'checked' : ''}></label>
  </div>
  <div class="glass shlist"><p class="sub" style="padding:14px 18px 6px">전체 문장 · 눌러서 이동</p><ol>${SH.sents.map((x, k) => `<li class="${k === SH.i ? 'on' : ''}${SH.recs[k] ? ' done' : ''}"><button data-j="${k}"><span class="en">${hide && k >= SH.i ? '••••••' : esc(x.en)}</span><span class="ko">${esc(x.ko)}</span></button></li>`).join('')}</ol></div>`;
  $('#shx').onclick = shClose;
  $('#shp').onclick = () => shPlay(SH.i - 1);
  $('#shn').onclick = () => shPlay(SH.i + 1);
  $('#shplay').onclick = () => { if (SH.playing) { SH.token++; R().hush(); if (SH.skip) SH.skip(); SH.playing = false; shStatus('idle'); shRender() } else shPlay(SH.i) };
  $('#shorig').onclick = () => { SH.token++; if (SH.skip) SH.skip(); SH.playing = false; shRender(); sayOne(SH.sents[SH.i].en) };
  if ($('#shmy')) $('#shmy').onclick = () => { SH.token++; R().hush(); if (SH.skip) SH.skip(); SH.playing = false; shRender(); try { R().setSession('playback'); SH.audio = new Audio(SH.recs[SH.i]); SH.audio.play() } catch (e) { } };
  if ($('#shpeek')) $('#shpeek').onclick = () => { $('#shen').classList.remove('hid'); $('#shpeek').remove() };
  $$('[data-rep]').forEach(b => b.onclick = () => { t.shReps = +b.dataset.rep; R().save(); $$('[data-rep]').forEach(x => x.classList.toggle('on', x === b)) });
  $('#shauto').onchange = e => { t.shAuto = e.target.checked; R().save() };
  $('#shslow').onchange = e => { t.shSlow = e.target.checked; R().save() };
  $('#shhide').onchange = e => { t.shHide = e.target.checked; R().save(); const keep = SH.playing; shRender(); if (keep) shStatus(SH.state) };
  $$('[data-j]').forEach(b => b.onclick = () => shPlay(+b.dataset.j));
  shStatus(SH.state);
  const on = document.querySelector('.shlist li.on'); if (on && on.scrollIntoView) { /* 목록 위치만 맞춤 */ }
}

function shStatus(kind, sec, left) {
  SH.state = kind; const el = $('#shs'); if (!el) return;
  if (kind === 'listen') el.innerHTML = `<span class="ph listen">${SPK} 원어민 듣기${st().shReps > 1 ? ` · ${SH.rep + 1}/${st().shReps}회` : ''}</span>`;
  else if (kind === 'say') { sec = sec != null ? sec : SH.gapSec || 3; const C = 2 * Math.PI * 44; el.innerHTML = `<div class="ring ans sm"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" class="trk"/><circle cx="50" cy="50" r="44" class="bar" id="shbar" stroke-dasharray="${C}" stroke-dashoffset="0"/></svg><b id="shsec">${Math.ceil(sec)}</b></div><span class="ph ans">${SH.micOk ? MIC + ' ' : ''}따라 말하세요</span><button class="btn sm ghost" id="shok">다 말했어요</button>`; $('#shok').onclick = () => SH.skip && SH.skip() }
  else if (kind === 'done') el.innerHTML = `<span class="ph read">잘했어요! 다음 문장으로 가거나 다시 들어 보세요</span>`;
  else el.innerHTML = `<span class="sub">▶를 누르면 듣고 따라 말하기가 시작돼요</span>`;
}

function shSpeak(text, my) {
  return new Promise(res => {
    let done = false; const fin = () => { if (done) return; done = true; clearTimeout(to); if (SH) SH.skip = null; res() };
    const to = setTimeout(fin, (text.split(/\s+/).length * (st().shSlow ? 800 : 520) + 2500) / SPD);
    SH.skip = () => { R().hush(); fin() };
    if (SPD > 1) { setTimeout(fin, 200); return }
    R().speak(text, { rate: st().shSlow ? .6 : Math.min(R().S.settings.rate || .9, 1), onend: fin });
  });
}

function shGap(sec, idx) {
  return new Promise(res => {
    const total = sec * 1000 / SPD, t0 = Date.now(); let done = false, iv;
    const sh = SH, rec = sh.micOk ? (sh.rec = recStart()) : null;
    const fin = () => {
      if (done) return; done = true; clearInterval(iv); if (SH) SH.skip = null;
      if (rec) recStop(rec).then(b => { if (b && SH === sh) { if (sh.recs[idx]) URL.revokeObjectURL(sh.recs[idx]); sh.recs[idx] = URL.createObjectURL(b) } if (sh.rec === rec) sh.rec = null; res() });
      else res();
    };
    SH.skip = fin;
    SH.gapSec = sec; shStatus('say', sec);
    const C = 2 * Math.PI * 44;
    iv = setInterval(() => { if (!SH) { clearInterval(iv); return } const el = Date.now() - t0, left = Math.max(0, total - el); const s = $('#shsec'), b = $('#shbar'); if (s) s.textContent = Math.ceil(left * SPD / 1000); if (b) b.setAttribute('stroke-dashoffset', String(C * el / total)); if (left <= 0) fin() }, 100);
  });
}

async function shPlay(i) {
  if (!SH) return; const n = SH.sents.length; if (i < 0 || i >= n) return;
  R().hush(); if (SH.skip) SH.skip();
  const my = ++SH.token; SH.i = i; SH.playing = true; SH.state = 'listen'; shRender();
  const ok = () => SH && SH.token === my;
  while (ok()) {
    const s = SH.sents[SH.i], t = st();
    const words = s.en.split(/\s+/).length, gap = Math.min(14, Math.max(3, words * (t.shSlow ? .75 : .55) + 1.5));
    for (SH.rep = 0; SH.rep < t.shReps; SH.rep++) {
      shStatus('listen'); await shSpeak(s.en, my); if (!ok()) return;
      await shGap(gap, SH.i); if (!ok()) return;
    }
    if (t.shAuto && SH.i < n - 1) { SH.i++; SH.state = 'listen'; shRender(); continue }
    SH.playing = false;
    if (SH.i === n - 1 && t.shAuto) { shDone(); return }
    SH.state = 'done'; shRender(); return;
  }
}

function shDone() {
  const t = st(), n = SH.sents.length, rec = Object.keys(SH.recs).length;
  $('#sw').innerHTML = `<div class="sbar"><button class="iconbtn" id="shx" aria-label="닫기">${XI}</button><div class="meter"><i style="width:100%"></i></div><span class="cnt">완료</span></div>
   <div class="glass pad" style="text-align:center"><h2 style="font-size:24px">${n}문장 다 따라 읽었어요</h2>
   <p class="sub">${t.shHide ? '영어를 가리고도 끝까지 말했어요. 이제 연습 문제로 실전처럼 답해 보세요.' : '이번엔 영어를 가리고 한글만 보고 말해 보세요. 그게 되면 실전에서도 말이 나와요.'}</p>
   ${rec ? `<p class="sub" style="margin-top:8px">아래 목록에서 문장마다 내 발음을 다시 들을 수 있어요.</p>` : ''}
   <div class="acts"><button class="btn" id="shre">${t.shHide ? '처음부터 다시' : '영어 가리고 다시'}</button><button class="btn ghost" id="shcl">닫기</button></div></div>
   <div class="glass shlist" style="margin-top:14px"><ol>${SH.sents.map((x, k) => `<li class="${SH.recs[k] ? 'done' : ''}"><button data-my="${k}"><span class="en">${esc(x.en)}</span><span class="ko">${SH.recs[k] ? '▶ 내 발음 듣기 · ' : ''}${esc(x.ko)}</span></button></li>`).join('')}</ol></div>`;
  $('#shx').onclick = shClose; $('#shcl').onclick = shClose;
  $('#shre').onclick = () => { if (!t.shHide) { t.shHide = true; R().save() } shPlay(0) };
  $$('[data-my]').forEach(b => b.onclick = () => { const u = SH.recs[+b.dataset.my]; if (u) { try { if (SH.audio) SH.audio.pause(); R().setSession('playback'); SH.audio = new Audio(u); SH.audio.play() } catch (e) { } } else sayOne(SH.sents[+b.dataset.my].en) });
}

/* ---------- 실전 진행 엔진 ---------- */
let RUN = null;
const DIR = {
  read: '화면의 글을 소리 내어 읽으세요. 준비 45초, 답변 45초.',
  pic: '사진을 최대한 자세히 묘사하세요. 준비 45초, 답변 30초.',
  q: '전화 인터뷰 질문에 답하세요. 질문마다 준비 3초.',
  info: '자료를 보고 질문에 답하세요. 자료 읽기 45초, 질문마다 준비 3초. 10번 질문은 두 번 들려줘요.',
  op: '질문에 대한 의견을 이유와 예시를 들어 말하세요. 준비 45초, 답변 60초.',
};
const PART_NAME = { read: '지문 읽기', pic: '사진 묘사', q: '질문에 답하기', info: '정보 보고 답하기', op: '의견 말하기' };

async function startRun(items, mode, setIdx) {
  unlockAudio();
  RUN = { items, mode, setIdx, i: 0, recs: {}, scores: {}, micOk: false, rec: null, skip: null, dead: false, shownGroup: null, wake: null };
  R().openStudy();
  if (st().rec) { const ok = await micPermit(); if (RUN) RUN.micOk = ok; if (!ok) R().toast('마이크를 쓸 수 없어 녹음 없이 진행해요') }
  try { if (navigator.wakeLock) RUN.wake = await navigator.wakeLock.request('screen') } catch (e) { }
  const run = RUN;
  try {
    for (run.i = 0; run.i < items.length; run.i++) { alive(run); await runItem(run, items[run.i]) }
    finishRun(run);
  } catch (e) { if (e !== 'abort') { console.error(e); stopAll(run); R().toast('진행 중 문제가 생겼어요') } }
}
const alive = run => { if (run.dead || RUN !== run) throw 'abort' };
function stopAll(run) {
  run.dead = true; R().hush();
  if (run.rec) recStop(run.rec);
  if (run.wake) try { run.wake.release() } catch (e) { }
  if (run.skip) run.skip();
}
function quit() {
  const run = RUN; if (!run) return;
  const really = () => { stopAll(run); Object.values(run.recs).forEach(u => URL.revokeObjectURL(u)); RUN = null; R().exit() };
  if (run.mode === 'mock' && !run.reviewing) R().ask('모의고사를 그만할까요?', '지금까지 녹음한 답변은 저장되지 않아요.', really, '그만하기'); else really();
}

function shell(run, it, content) {
  const n = run.items.length, pos = run.i;
  const title = run.mode === 'mock' ? `Question ${it.no} of 11` : `${D.SETS[it.set].name.replace('모의고사', '세트')} · ${it.no}번`;
  $('#sw').innerHTML = `<div class="sbar"><button class="iconbtn" id="tx" aria-label="그만하기">${XI}</button><div class="meter"><i style="width:${pos / n * 100}%"></i></div><span class="cnt">${pos + 1} / ${n}</span></div>
  <div class="stage"><div class="glass tq">
   <div class="tqh"><span class="badge new">${title}</span><span class="sub">${PART_NAME[it.t]}</span></div>
   <p class="tdir">${esc(DIR[it.t])}</p>
   <div id="tc">${content}</div>
  </div></div>
  <div class="tz glass" id="tz"></div>`;
  $('#tx').onclick = quit;
}

function contentFor(run, it, opts = {}) {
  if (it.t === 'read') return `<p class="rtext">${esc(it.text)}</p>`;
  if (it.t === 'pic') return `<div class="tpic">${D.PICS[it.pic]}</div>`;
  if (it.t === 'op') return `<p class="qtext">${esc(it.q)}</p>`;
  if (it.t === 'q') return `<p class="gintro">${esc(it.grp.intro)}</p>${opts.showQ ? `<p class="qtext">${esc(it.q)}</p>` : ''}`;
  if (it.t === 'info') return infoTable(it.grp) + (opts.showQ ? `<p class="qtext sm">${esc(it.q)}</p>` : '');
  return '';
}

function speakP(run, text) {
  return new Promise(res => {
    let done = false; const fin = () => { if (done) return; done = true; clearTimeout(to); run.skip = null; res() };
    const words = text.split(/\s+/).length; const to = setTimeout(fin, (words * 520 + 2500) / SPD);
    run.skip = () => { R().hush(); fin() };
    setTZ(`<div class="tzrow"><span class="ph listen">${SPK} 듣기</span><button class="btn sm ghost" id="tskip">건너뛰기</button></div>`);
    $('#tskip').onclick = () => run.skip && run.skip();
    if (SPD > 1) { setTimeout(fin, 300); return }
    R().speak(text, { rate: Math.min(R().S.settings.rate || .9, 1), onend: fin });
  });
}

function setTZ(h) { const z = $('#tz'); if (z) z.innerHTML = h }

function phase(run, kind, sec, recKey) {
  // kind: 'prep' | 'ans' | 'read'
  return new Promise(res => {
    const total = sec * 1000 / SPD, t0 = Date.now(); let done = false, iv;
    const lab = { prep: '준비 시간', ans: '답변 시간', read: '자료 읽기' }[kind];
    const canRec = kind === 'ans' && run.micOk && recKey;
    const rec = canRec ? (run.rec = recStart()) : null;
    const fin = () => {
      if (done) return; done = true; clearInterval(iv); run.skip = null;
      if (rec) recStop(rec).then(b => { if (b) { if (run.recs[recKey]) URL.revokeObjectURL(run.recs[recKey]); run.recs[recKey] = URL.createObjectURL(b) } if (run.rec === rec) run.rec = null; res() });
      else res();
    };
    run.skip = fin;
    if (kind === 'ans') beep(880, .25); else if (kind === 'prep') beep(620, .18);
    const C = 2 * Math.PI * 44;
    setTZ(`<div class="tzrow"><div class="ring ${kind}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" class="trk"/><circle cx="50" cy="50" r="44" class="bar" id="tbar" stroke-dasharray="${C}" stroke-dashoffset="0"/></svg><b id="tsec">${sec}</b></div>
      <div class="tzinfo"><span class="ph ${kind}">${kind === 'ans' && canRec ? MIC + ' ' : ''}${lab}</span><small>${kind === 'ans' ? (canRec ? '녹음 중 · 끝까지 말하세요' : '소리 내어 끝까지 말하세요') : kind === 'read' ? '제목·날짜·시간·장소·취소 표시를 찾으세요' : '답변 틀을 떠올리세요'}</small></div>
      <button class="btn sm ghost" id="tskip">${kind === 'ans' ? '답변 끝' : '바로 시작'}</button></div>`);
    $('#tskip').onclick = fin;
    iv = setInterval(() => {
      if (run.dead) { clearInterval(iv); return }
      const el = Date.now() - t0, left = Math.max(0, total - el);
      const s = $('#tsec'), b = $('#tbar'); if (s) s.textContent = Math.ceil(left * SPD / 1000); if (b) b.setAttribute('stroke-dashoffset', String(C * (el / total)));
      if (left <= 0) fin();
    }, 100);
  });
}

async function runItem(run, it) {
  const mock = run.mode === 'mock';
  if (it.t === 'read' || it.t === 'pic') {
    shell(run, it, contentFor(run, it));
    await phase(run, 'prep', 45); alive(run);
    await phase(run, 'ans', it.t === 'read' ? 45 : 30, it.id); alive(run);
  } else if (it.t === 'op') {
    shell(run, it, contentFor(run, it));
    await speakP(run, it.q); alive(run);
    await phase(run, 'prep', 45); alive(run);
    await phase(run, 'ans', 60, it.id); alive(run);
  } else if (it.t === 'q') {
    const first = run.shownGroup !== it.grp;
    shell(run, it, contentFor(run, it));
    if (first) { run.shownGroup = it.grp; await speakP(run, it.grp.intro); alive(run) }
    $('#tc').innerHTML = contentFor(run, it, { showQ: true });
    await speakP(run, it.q); alive(run);
    await phase(run, 'prep', 3); alive(run);
    await phase(run, 'ans', it.sec, it.id); alive(run);
  } else if (it.t === 'info') {
    const first = run.shownGroup !== it.grp;
    shell(run, it, contentFor(run, it, { showQ: !mock }));
    if (first) {
      run.shownGroup = it.grp;
      if (!mock) $('#tc').innerHTML = contentFor(run, it);
      await phase(run, 'read', 45); alive(run);
      await speakP(run, it.grp.caller); alive(run);
      if (!mock) $('#tc').innerHTML = contentFor(run, it, { showQ: true });
    }
    await speakP(run, it.q); alive(run);
    if (it.no === 10) { await speakP(run, it.q); alive(run) }
    await phase(run, 'prep', 3); alive(run);
    await phase(run, 'ans', it.sec, it.id); alive(run);
  }
  st().done[it.id] = (st().done[it.id] || 0) + 1;
}

/* ---------- 결과 보기 ---------- */
function finishRun(run) {
  if (run.rec) recStop(run.rec);
  if (run.wake) try { run.wake.release() } catch (e) { }
  run.reviewing = true; beep(660, .3);
  if (run.mode === 'mock') { const t = st(); t.mocks.push({ d: localISO(new Date()), set: run.setIdx, raw: null, est: null, g: '' }); run.mockRec = t.mocks[t.mocks.length - 1] }
  R().save();
  renderReview(run);
}

function renderReview(run) {
  const mock = run.mode === 'mock';
  const rows = run.items.map((it, k) => {
    const rec = run.recs[it.id];
    const sc = run.scores[it.id];
    const chips = Array.from({ length: it.max + 1 }, (_, v) => `<button class="sc ${sc === v ? 'on' : ''}" data-sc="${it.id}" data-v="${v}">${v}</button>`).join('');
    return `<article class="glass rv"><div class="tqh"><span class="badge new">${it.no}번 · ${PART_NAME[it.t]}</span><span class="sub">0–${it.max}점</span></div>
      ${rec ? `<p class="sub" style="margin:10px 0 6px">내 답변</p><audio controls preload="metadata" src="${rec}"></audio>` : `<p class="sub" style="margin-top:10px">${run.micOk ? '녹음된 소리가 없어요' : '녹음하지 않았어요'}</p>`}
      <details class="how" ${run.items.length === 1 ? 'open' : ''}><summary><span>모범 답안 보기</span></summary><div class="mb" data-mb="${it.id}">${modelBlock(it)}</div></details>
      <p class="sub" style="margin:12px 0 6px">자가 채점</p><div class="scs">${chips}</div></article>`;
  }).join('');
  const raw = Object.values(run.scores).reduce((a, b) => a + b, 0), allScored = run.items.every(i => run.scores[i.id] != null);
  const est = estimate(raw);
  $('#sw').innerHTML = `<div class="sbar"><button class="iconbtn" id="tx" aria-label="닫기">${XI}</button><div class="meter"><i style="width:100%"></i></div><span class="cnt">완료</span></div>
   <div class="glass pad" style="text-align:center"><h2 style="font-size:24px">${mock ? esc(D.SETS[run.setIdx].name) + ' 끝!' : '연습 끝!'}</h2>
    <p class="sub">${Object.keys(run.recs).length ? '내 답변을 듣고 모범 답안과 비교해 보세요. 그다음 기준표를 보고 점수를 매겨 보세요.' : '모범 답안을 소리 내어 따라 읽고, 기준표를 보고 점수를 매겨 보세요.'}</p>
    ${mock ? `<div class="sumgrid"><div><strong id="rraw">${raw}</strong><span class="sub">원점수 / 35</span></div><div><strong id="rest">${allScored ? est : '–'}</strong><span class="sub">추정 점수</span></div><div><strong id="rg">${allScored ? gradeOf(est) : '–'}</strong><span class="sub">추정 등급</span></div></div><p class="note">자가 채점으로 계산한 참고용 추정치예요. ETS 공식 환산표가 아니에요.</p>` : ''}
   </div>
   <details class="glass pad how rub" style="margin-top:14px"><summary>채점 기준 보기</summary><p class="sub" style="margin-top:10px">1–10번</p><ul class="tips">${D.RUBRIC[3].map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="sub" style="margin-top:10px">11번</p><ul class="tips">${D.RUBRIC[5].map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>
   <div class="stack" style="margin-top:14px">${rows}</div>
   <div class="acts" style="margin-top:16px">${mock ? `<button class="btn" id="rsave" ${allScored ? '' : 'disabled'}>점수 저장</button>` : `<button class="btn ghost" id="ragain">다시 하기</button>`}<button class="btn ${mock ? 'ghost' : ''}" id="rdone">닫기</button></div>`;
  $('#tx').onclick = quit; $('#rdone').onclick = quit;
  $$('[data-mb]').forEach(el => bindModel(el, run.items.find(i => i.id === el.dataset.mb), () => renderReview(run)));
  $$('[data-sc]').forEach(b => b.onclick = () => {
    run.scores[b.dataset.sc] = +b.dataset.v;
    $$(`[data-sc="${b.dataset.sc}"]`).forEach(x => x.classList.toggle('on', x === b));
    if (mock) {
      const raw = Object.values(run.scores).reduce((a, c) => a + c, 0), all = run.items.every(i => run.scores[i.id] != null), e = estimate(raw);
      $('#rraw').textContent = raw; $('#rest').textContent = all ? e : '–'; $('#rg').textContent = all ? gradeOf(e) : '–'; $('#rsave').disabled = !all;
    }
  });
  if (mock) $('#rsave').onclick = () => { const raw = Object.values(run.scores).reduce((a, c) => a + c, 0), e = estimate(raw); Object.assign(run.mockRec, { raw, est: e, g: gradeOf(e) }); R().save(); R().toast(`추정 ${e}점 ${gradeOf(e)}로 저장했어요`) };
  else $('#ragain').onclick = () => { const items = run.items; stopAll(run); RUN = null; startRun(items, 'part') };
  $('#sw').parentElement.scrollTo(0, 0);
}

return { view };
})();
