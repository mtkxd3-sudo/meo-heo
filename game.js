{
const $ = i => document.getElementById(i);
const now = () => performance.now(), sleep = ms => new Promise(r => setTimeout(r, ms));
const pick = a => a[Math.floor(Math.random() * a.length)];
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- kho từ ---------- */
const LV = ['b1', 'b2', 'c1'], LVN = { b1: 'B1 vừa', b2: 'B2 khá', c1: 'C1 cao' };
const BANK = new Map();
for (const t of TOPICS) for (const l of LV) for (const w of t[l]) BANK.set(w[0], { w, lv: l });
const parseCustom = s => { const seen = new Set(), out = []; for (const l of s.split('\n')) { const m = l.split(/\s*[=:]\s*/); if (m.length < 2) continue; const a = m[0].trim().slice(0, 28), b = m.slice(1).join(' ').trim().slice(0, 32); if (!a || !b || seen.has(a.toLowerCase()) || seen.has('=' + b.toLowerCase())) continue; seen.add(a.toLowerCase()).add('=' + b.toLowerCase()); out.push([a, '', b]); } return out; };

/* ---------- miệng độc ---------- */
const WRONG = ['Vừa mới chiếu xong đó. M coi bằng đầu gối hả?', 'Cú này m đấm trúng không khí.', 'Tiếng Anh thấy m còn né.', 'Bấm nhanh để sai sớm hơn. Chiến thuật hay.', 'Não đang tải, vui lòng không tắt máy.', 'Bốc thăm còn trúng hơn m chọn.', 'Tự tin dữ, mà sai dữ.', 'Con thằn lằn như t còn biết từ này.', 'Đứa kia gửi lời cảm ơn chân thành.', 'Tay nhanh hơn não. Khoảng cách khá xa.', 'M học từ này lúc đang ngủ đúng không?', 'Ít ra m sai rất dứt khoát.'];
const STREAK = { 2: 'Sai hai phát liền. Kiên định ghê.', 3: 'Ba cú sai liên tiếp. Hat-trick rồi đó, ăn mừng đi.', 4: 'Bốn. T hết lời, mà t là đứa nhiều lời.', 5: 'Năm cú sai liên tục. Đưa máy cho con mèo bấm giùm đi.' };
const COMBO = { 3: 'Combo 3. Ăn may, đừng vênh.', 6: 'Combo 6. Ủa, m học bài thiệt hả?', 10: 'Combo 10. Khai mau, mở từ điển bên kia đúng không?', 15: 'Combo 15. T bắt đầu thấy chán vì không khịa được.' };
const OPEN = ['Nối từ với nghĩa. Nối đúng là đấm, nối sai là t nói.', 'Vô trận. Bấm sai thì đừng đổ tại mạng.', 'T ngồi đây canh m sai. Rảnh lắm.'];

WRONG.push('Trời ơi, nối kiểu gì vậy má? Hai từ đó có quen nhau đâu.', 'Dở. T nói thẳng cho nhanh.', 'Nối bừa mà cũng không trúng, xui tận mạng.', 'Đồ não cá vàng! Mới học ba giây trước.', 'Từ điển nó khóc kìa, m thấy không?');
const OPENQ = ['Trắc nghiệm. Chọn đúng là đấm, chọn sai là tèo.', 'Bốn đáp án, một cái đúng. Đừng có bốc thăm.', 'Level thấp thì làm trắc nghiệm đã, từ từ rồi nối.'];
const TEO = ['Tèo tèo tèo tèoo.', 'Nhạc này t mở riêng tặng m.', 'Nhìn cái ô xanh cho kỹ, lát t hỏi lại.', 'Bốn chọn một mà cũng trượt.'];
const SHOUT = ['SAI BÉT!', 'DỞ!', 'TRẬT LẤT!', 'TRỜI ƠI!'];
const MATCH = 2; // từ bậc này (level 3) mới được nối từ, thấp hơn thì chơi trắc nghiệm

const OPENS = { c: ['Đọc hết câu rồi hẵng chọn, đừng đoán mò.', 'Điền từ. Câu có gợi ý hết rồi đó, mở mắt ra.'], v: ['Nói to lên, mic không cắn đâu.', 'Nhìn nghĩa, nói tiếng Anh. Lí nhí là t không nghe.'] };
const KIND = [['auto', 'Tự động theo level'], ['q', 'Trắc nghiệm'], ['c', 'Điền từ vào câu'], ['v', 'Nói bằng mic'], ['n', `Nối từ (từ level ${MATCH + 1})`]];

/* ---------- hồ sơ (XP, streak, sổ nợ, tỉ số) ---------- */
const KEY = 'meoheo1';
let P = { uid: Math.random().toString(36).slice(2, 12), xp: 0, streak: 0, best: 0, last: '', free: 1, debts: {}, vs: {}, own: {}, wear: {}, spent: 0, slog: '', name: '', c: 'cat', mute: false, cfg: { t: 'tinh', l: 'b1', w: 8, s: 60 }, custom: '' };
try { P = { ...P, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
function fixP() { // bản cũ: mũ mở theo bậc. Đổi sang đồ đã mua, tặng luôn mấy món từng mở
  if ('hat' in P) { const old = [null, ['head', 'nonla'], ['eye', 'ram'], ['head', 'khan'], ['head', 'mien'], ['head', 'thienthan']]; for (let i = 1; i <= rank(P.xp); i++) P.own[old[i].join('/')] = 1; if (old[P.hat] && !Object.keys(P.wear).length) P.wear[old[P.hat][0]] = old[P.hat][1]; delete P.hat; }
  for (const k in P.wear) if (!ITEM(k, P.wear[k]) || !P.own[k + '/' + P.wear[k]]) delete P.wear[k];
}
const wallet = () => Math.max(0, P.xp - P.spent), say = (w = P.wear) => w.say === 'tu' ? P.slog.trim() : ITEM('say', w.say)?.n || '';
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch {} };
let cloud = null, cloudBusy = Promise.resolve();
const save = () => { keep(); if (cloud) { const d = JSON.parse(JSON.stringify(P)); cloudBusy = cloudBusy.then(() => cloud.set(d)).catch(() => {}); } };
const RANK = [[0, 'Tay mơ'], [50, 'Dân tập tễnh'], [160, 'Võ sĩ vỉa hè'], [360, 'Đại ca xóm'], [700, 'Trùm khu phố'], [1200, 'Từ điển biết đấm']];
const rank = xp => RANK.reduce((r, x, i) => xp >= x[0] ? i : r, 0);
fixP();
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const gap = () => P.last ? Math.round((new Date(ymd(new Date()) + 'T12:00') - new Date(P.last + 'T12:00')) / 864e5) : 99;
const liveStreak = () => { const g = gap(); return g <= 1 || (g === 2 && P.free > 0) ? P.streak : 0; };
const touchDay = () => { const g = gap(); if (g === 0) return ''; let m = ''; if (g === 1) P.streak++; else if (g === 2 && P.free > 0) { P.free--; P.streak++; m = 'Hôm qua m trốn, t trừ một ngày phép. Chuỗi còn sống.'; } else P.streak = 1; P.last = ymd(new Date()); P.best = Math.max(P.best, P.streak); if (P.streak % 7 === 0) P.free = Math.min(2, P.free + 1); return m; };

function paintProfile() {
  const r = rank(P.xp), nx = RANK[r + 1], owe = Object.keys(P.debts).length, st = liveStreak();
  for (const s of ['', '2']) {
    $('prof' + s).replaceChildren(el('span', '', `Level ${r + 1}: ${RANK[r][1]}`), el('span', '', `${P.xp} XP`), el('span', '', st ? `Chuỗi ${st} ngày, còn ${P.free} ngày phép` : 'Chưa có chuỗi ngày nào'), el('span', '', owe ? `Sổ nợ: ${owe} từ` : 'Sổ nợ sạch'));
    $('xpbar' + s).style.width = nx ? 100 * (P.xp - RANK[r][0]) / (nx[0] - RANK[r][0]) + '%' : '100%';
    $('xpnote' + s).textContent = (nx ? `Còn ${nx[0] - P.xp} XP nữa lên level ${r + 2} “${nx[1]}”${r + 1 === MATCH ? ', tới đó là được nối từ' : ''}. ` : 'Hết bậc để leo. M rảnh thiệt. ') + tease();
  }
  $('toshop').textContent = `Tiệm (${wallet()} XP)`; $('toshop3').textContent = `Tiêu ${wallet()} XP ở tiệm đồ`;
}
function tease() {
  const all = SHOP.flatMap(s => s.items.filter(i => !P.own[s.id + '/' + i.id])).sort((a, b) => a.p - b.p), can = all.filter(i => i.p <= wallet() && i.p >= 40).pop(), next = all.find(i => i.p > wallet());
  return can ? `Ví đủ mua “${can.n}” rồi đó, ngứa tay chưa?` : next ? `Thiếu ${next.p - wallet()} XP nữa là mua được “${next.n}”.` : 'Mua sạch tiệm rồi, chủ tiệm xin đóng cửa.';
}

/* ---------- âm thanh ---------- */
let ac = null, out = null, noise = null;
function unlock() {
  if (ac) { if (ac.state !== 'running') ac.resume().catch(() => {}); return; }
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = P.mute ? 0 : 1; out.connect(ac.destination);
    noise = ac.createBuffer(1, ac.sampleRate * .3, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  } catch { ac = null; }
  if ('speechSynthesis' in window) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); }
}
addEventListener('pointerdown', unlock, true); addEventListener('keydown', unlock, true);
const tone = (f, g, d, type = 'square', v = .12, at = 0) => { if (!ac) return; const t = ac.currentTime + at, o = ac.createOscillator(), a = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(g, t + d); a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(a).connect(out); o.start(t); o.stop(t + d); };
const thud = v => { if (!ac) return; const s = ac.createBufferSource(), a = ac.createGain(), f = ac.createBiquadFilter(); s.buffer = noise; f.type = 'lowpass'; f.frequency.value = 900; a.gain.value = v; s.connect(f).connect(a).connect(out); s.start(); tone(170, 50, .18, 'sine', v); };
const hiss = (type, f, v, d, at = 0) => { if (!ac) return; const t = ac.currentTime + at, s = ac.createBufferSource(), a = ac.createGain(), b = ac.createBiquadFilter(); s.buffer = noise; s.loop = true; b.type = type; b.frequency.value = f; a.gain.setValueAtTime(.001, t); a.gain.linearRampToValueAtTime(v, t + d * .25); a.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(b).connect(a).connect(out); s.start(t); s.stop(t + d); };
const sfx = {
  hura: () => { [523, 659, 784, 1046].forEach((f, i) => tone(f, f, .16, 'triangle', .15, i * .07)); hiss('bandpass', 1300, .16, .6, .05); },
  teo: () => [[392, 372], [370, 350], [349, 330], [330, 235]].forEach(([f, g], i) => tone(f, g, i === 3 ? .7 : .2, 'sawtooth', .1, i * .23)),
  boom: () => { tone(500, 1700, .13, 'sine', .07); setTimeout(() => thud(.4), 130); hiss('highpass', 3500, .12, .5, .14); hiss('highpass', 5000, .08, .3, .34); },
  beep: () => tone(520, 520, .14), go: () => tone(520, 1040, .35), ok: () => { tone(660, 660, .07, 'triangle', .16); tone(990, 990, .12, 'triangle', .16, .07); },
  no: () => tone(220, 90, .32, 'sawtooth', .1), bell: () => [0, .16, .32].forEach(t => tone(1500, 1480, .5, 'sine', .12, t)),
  cat: () => { tone(620, 980, .12, 'sawtooth', .06); tone(980, 520, .26, 'sawtooth', .06, .12); }, pig: () => { tone(150, 95, .12, 'sawtooth', .14); tone(170, 80, .16, 'sawtooth', .14, .15); },
  win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, f, .2, 'triangle', .16, i * .12)), lose: () => [392, 349, 311, 196].forEach((f, i) => tone(f, f * .97, .28, 'triangle', .14, i * .2))
};

// Giọng: Anh-Anh có sẵn trong máy, máy nào không có mới tải giọng Anh-Anh dự phòng (voice.js)
const synth = 'speechSynthesis' in window ? speechSynthesis : null;
let voices = [], synthBad = false, clipsAsked = null, lastU = null, speakNo = 0;
const loadVoices = () => { voices = synth ? synth.getVoices() : []; };
loadVoices(); if (synth) synth.addEventListener?.('voiceschanged', loadVoices);
const gbVoice = () => { const g = voices.filter(v => /^en[-_]GB/i.test(v.lang)); return g.find(v => /natural|google|sonia|libby|ryan|daniel|kate|serena|martha|arthur/i.test(v.name)) || g[0]; };
const enVoice = () => voices.find(v => /^en/i.test(v.lang));
const clips = () => window.VOICE ? Promise.resolve(window.VOICE) : clipsAsked ||= new Promise(r => { const s = el('script'); s.src = 'voice.js'; s.onload = () => r(window.VOICE || {}); s.onerror = () => { clipsAsked = null; r({}); }; document.head.append(s); });
const bufs = new Map();
async function clip(w) { if (!ac) return null; if (bufs.has(w)) return bufs.get(w); const b = (await clips())[w]; if (!b) return null; let buf = await ac.decodeAudioData(Uint8Array.from(atob(b), c => c.charCodeAt(0)).buffer).catch(() => null); const ms = window.VOICE_CUT?.[w]; if (buf && ms) buf = trimTail(buf, ms, /[dɡb]\/$/.test(BANK.get(w)?.w[1] || '')); bufs.set(w, buf); return buf; }
// Giọng dự phòng hay kéo thêm “ơ” sau phụ âm cuối (confident-ơ). VOICE_CUT ghi mốc bật phụ âm cuối (ms):
// sau mốc đó lọc bỏ phần có thanh, chỉ chừa hơi bật rồi tắt nhanh. Phụ âm hữu thanh (d, g, b) thì giữ tiếng, chỉ tắt nhanh.
function trimTail(buf, ms, voiced) {
  const sr = buf.sampleRate, d = buf.getChannelData(0), b = Math.round(ms / 1000 * sr), n = Math.min(d.length, b + Math.round(.13 * sr)); if (b < sr * .05 || b >= d.length) return buf;
  const o = ac.createBuffer(1, n, sr), x = o.getChannelData(0), k = 1 / (1 + 2 * Math.PI * 1800 / sr), s = b - Math.round(.03 * sr); x.set(d.subarray(0, n));
  let y1 = 0, y2 = 0, p1 = d[s - 1], p2 = 0;
  for (let i = s; i < n; i++) {
    y1 = k * (y1 + d[i] - p1); p1 = d[i]; y2 = k * (y2 + y1 - p2); p2 = y1; const t = (i - b) / sr - .012; if (t < 0) continue;
    const m = Math.min(1, t / .01); x[i] = voiced ? d[i] * Math.max(0, 1 - t / .06) : (d[i] * (1 - m) + y2 * m) * Math.max(0, 1 - t / .105) ** 1.5;
  }
  return o;
}
const sayDevice = (w, v) => new Promise(res => {
  const u = lastU = new SpeechSynthesisUtterance(w); u.voice = v; u.lang = v.lang; u.rate = .9; let started = false, done = false;
  const end = ok => { if (!done) { done = true; clearTimeout(a); clearTimeout(b); res(ok); } };
  u.onstart = () => started = true; u.onend = () => end(true); u.onerror = e => end(/interrupted|canceled/.test(e.error));
  const a = setTimeout(() => { if (!started) { synth.cancel(); end(false); } }, 1800), b = setTimeout(() => end(true), 4500);
  synth.speak(u);
});
let curSrc = null;
async function speak(w) {
  const n = ++speakNo; if (synth && (synth.speaking || synth.pending)) synth.cancel(); try { curSrc?.stop(); } catch {}
  if (P.mute) return void await sleep(900);
  let v = !synthBad && gbVoice();
  if (v) { if (await sayDevice(w, v)) return; synthBad = true; }
  const b = await clip(w); if (n !== speakNo) return;
  if (b) { const s = curSrc = ac.createBufferSource(); s.buffer = b; s.connect(out); s.start(); return void await sleep(b.duration * 1000); }
  if (synth && (v = enVoice()) && await sayDevice(w, v)) return;
  await sleep(900);
}

/* ---------- mạng: chỉ gửi trạng thái tuyệt đối, rớt gói vẫn tự khớp lại ---------- */
const hooks = { opp() {}, opens() {}, full() {}, missing() {}, taken() {}, dead() {}, net() {}, bye() {}, swap() {} };
function roomNet(room) {
  let me = {}, role = null, code = null, mate = null;
  const api = {
    kind: 'room',
    set(p) { Object.assign(me, p); room.presence(p).catch(() => {}); },
    open(r, c) { role = r; code = c; mate = null; api.set({ r: c, role: r, g: null }); scan(room.peers()); },
    free() { mate = null; if (role === 'h') { api.set({ g: null }); scan(room.peers()); } },
    leave() { const p = {}; for (const k in me) p[k] = null; me = {}; role = code = mate = null; room.presence(p).catch(() => {}); }
  };
  function scan(peers) {
    const self = peers.find(p => p.sameTab), rest = peers.filter(p => !p.sameTab && p.kind === 'viewer');
    hooks.opens(rest.filter(p => p.presence.role === 'h' && p.presence.r && !p.presence.g).map(p => p.presence));
    if (!role) return;
    let o;
    if (role === 'h') { const g = rest.filter(p => p.presence.r === code && p.presence.role === 'g'); o = mate ? g.find(p => p.peer === mate) : g[0]; if (o && !mate) { mate = o.peer; api.set({ g: mate }); } }
    else { o = rest.find(p => p.presence.r === code && p.presence.role === 'h' && (!p.presence.g || p.presence.g === self?.peer)); if (!o && rest.some(p => p.presence.r === code && p.presence.role === 'h')) return hooks.full(); if (o && !o.presence.g) o = null; }
    hooks.opp(o ? o.presence : null);
  }
  room.onPeers(c => scan(c.peers), () => hooks.dead());
  return api;
}
/* Trạm trung chuyển công cộng (MQTT qua WebSocket). Hai máy khác mạng vẫn gặp nhau vì không cần nối thẳng.
   Dùng nhiều trạm cùng lúc, chỉ cần một trạm chạy là chơi được. */
const HUBS = window.HUBS || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://mqtt.eclipseprojects.io:443/mqtt'];
function hub(url, topic, onMsg, onUp) {
  let ws = null, up = false, over = false, wait = 1000, ping = 0, again = 0, buf = new Uint8Array(0);
  const enc = new TextEncoder(), dec = new TextDecoder(), txt = t => { const b = enc.encode(t); return [b.length >> 8, b.length & 255, ...b]; };
  const out = (head, body) => { const len = []; let n = body.length; do { const x = n & 127; n >>= 7; len.push(n ? x | 128 : x); } while (n); if (ws?.readyState === 1) ws.send(new Uint8Array([head, ...len, ...body])); };
  function drop(ms) { const w = ws; ws = null; up = false; clearInterval(ping); clearTimeout(again); if (w) { w.onopen = w.onmessage = w.onclose = w.onerror = null; try { w.close(); } catch {} } if (!over) again = setTimeout(dial, ms); }
  function dial() {
    if (over) return; buf = new Uint8Array(0);
    try { ws = new WebSocket(url, 'mqtt'); } catch { return drop(15000); }
    ws.binaryType = 'arraybuffer'; const lost = () => { drop(wait); wait = Math.min(wait * 2, 15000); }; ws.onclose = ws.onerror = lost; again = setTimeout(lost, 9000);
    ws.onopen = () => out(0x10, [...txt('MQTT'), 4, 2, 0, 40, ...txt('mh' + rid())]);
    ws.onmessage = e => {
      const b = new Uint8Array(buf.length + e.data.byteLength); b.set(buf); b.set(new Uint8Array(e.data), buf.length); buf = b;
      while (buf.length > 1) { // một khung WebSocket có thể chứa nửa gói hoặc nhiều gói
        let n = 0, i = 1, k = 0; do { if (i >= buf.length) return; n |= (buf[i] & 127) << 7 * k++; } while (buf[i++] & 128 && k < 4); if (buf.length < i + n) return;
        const type = buf[0] >> 4, p = buf.slice(i, i + n); buf = buf.slice(i + n);
        if (type === 2) { if (p[1]) return lost(); out(0x82, [0, 1, ...txt(topic), 0]); }
        else if (type === 9) { up = true; wait = 1000; clearTimeout(again); ping = setInterval(() => out(0xc0, []), 20000); onUp(); }
        else if (type === 3) onMsg(dec.decode(p.slice(2 + (p[0] << 8 | p[1]))));
      }
    };
  }
  dial();
  return { up: () => up, pub: t => { if (up) out(0x30, [...txt(topic), ...enc.encode(t)]); }, wake: () => drop(0), end: () => { over = true; setTimeout(() => drop(0), 300); } };
}
const rid = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), x => x.toString(36).padStart(2, '0')).join('');
function hubNet() {
  let me = {}, role = null, sid = '', mate = null, mateUid = '', last = 0, n = 0, seen = 0, beat = 0, beatAt = 0, born = 0, fullAt = 0, hidAt = 0, hubs = [];
  const send = x => { if (!role) return; const t = JSON.stringify({ f: sid, r: role, i: ++n, a: Math.round(now() - born), to: mate, m: me, ...x }); hubs.forEach(h => h.pub(t)); };
  const pair = d => { mate = d.f; mateUid = str(d.m?.uid, 24); last = 0; fullAt = 0; };
  function got(t) {
    let d; try { d = JSON.parse(t); } catch { return; }
    if (!role || !d || typeof d.f !== 'string' || d.f === sid || !d.m) return;
    if (d.r === role) { if (role === 'h' && !mate && !d.bye && now() - born < d.a) hooks.taken(); return; } // trùng mã, phòng mở sau thì đổi mã
    if (d.bye) { if (d.f === mate) { mate = null; hooks.bye(); } return; }
    if (role === 'g' && d.to !== sid) { if (d.to && d.f !== mate) { fullAt ||= now(); if (now() - fullAt > 6000) hooks.full(); } else fullAt = 0; return; }
    if (d.f !== mate) { // người mới, hoặc đứa kia vừa tải lại trang
      if (mate) { if (role === 'h' && str(d.m.uid, 24) !== mateUid) return; hooks.swap(); if (!role) return; }
      pair(d); send();
    }
    seen = now(); if (!(d.i > last)) return; last = d.i; hooks.opp(d.m); // hai trạm cùng gửi nên bỏ gói trùng và gói cũ
  }
  const api = {
    kind: 'hub', live: () => hubs.some(h => h.up()),
    set(p) { for (const k in p) if (p[k] === null) delete me[k]; else me[k] = p[k]; send(); },
    open(r, c) {
      role = r; const s0 = sid = rid(); mate = null; n = 0; born = beatAt = now(); fullAt = 0; hubs = HUBS.map(u => hub(u, 'meoheo-dc/2/' + c, t => { if (s0 === sid) got(t); }, () => { send(); hooks.net(); }));
      beat = setInterval(() => { const t = now(); if (t - beatAt > 6000) seen = t; beatAt = t; send(); if (mate && t - seen > 7000) hooks.opp(null); }, 2000);
    },
    free() { mate = null; fullAt = 0; send(); },
    leave() { clearInterval(beat); send({ bye: 1 }); role = null; mate = null; me = {}; hubs.forEach(h => h.end()); hubs = []; }
  };
  // điện thoại ngủ hoặc qua app khác thì mạng bị cắt ngầm, quay lại là nối lại liền
  document.addEventListener('visibilitychange', () => { if (document.hidden) hidAt = now(); else { seen = now(); if (now() - hidAt > 4000) hubs.forEach(h => h.wake()); else send(); } });
  addEventListener('online', () => hubs.forEach(h => h.wake()));
  return api;
}
const dmg = (combo, hp) => 5 + Math.min(combo - 1, 5) + (hp <= 30 ? 3 : 0); // hấp hối thì đấm đau hơn
function botNet(i) {
  const [name, pace, miss] = [['Máy gà', 5000, .25], ['Máy thường', 3400, .12], ['Máy trâu', 2200, .05]][i];
  const me = {}, o = { uid: 'bot', n: name, w: [{}, { eye: 'pixel', neck: 'buom' }, { head: 'mien', neck: 'vang', aura: 'lua', name: 'lua', ammo: 'saurieng' }][i], sl: ['Cục tác?', 'Đang nạp từ điển…', 'Khóc trước đi cho quen.'][i], s: 0, k: 0, d: [0, 0, 0, 0, 0, 0] }; let next = 0, combo = 0, t0 = 0;
  const wait = () => now() + pace * ({ v: 1.6, c: 1.4, x: 1.2 }[S.mode] || 1) * (.6 + Math.random() * .8);
  return {
    kind: 'bot', set(p) { Object.assign(me, p); }, open() { setTimeout(() => hooks.opp(o), 300); }, free() {}, leave() {},
    tick() {
      if (o.s !== me.s && me.s) { o.s = me.s; hooks.opp(o); }
      if (me.rd && o.k !== me.rd.no) { o.k = me.rd.no; o.d = [me.rd.no, 0, 0, 0, 0, 0]; combo = 0; next = 0; hooks.opp(o); }
      if (S.phase !== 'fight' || S.lock || me.go !== me.rd?.no) return;
      if (!next) { t0 = now(); next = wait() + 800; }
      if (now() < next) return; next = wait(); const d = [...o.d];
      if (Math.random() < miss) { combo = 0; d[3]++; next += 1200; } else { combo++; d[1] += dmg(combo, 100 - me.d[1]); d[2]++; d[4] = Math.max(d[4], combo); if (d[1] >= 100) d[5] = Math.round(now() - t0); }
      o.d = d; hooks.opp(o);
    }
  };
}

/* ---------- trạng thái trận ---------- */
const S = { phase: 'home', role: null, code: '', net: null, opp: null, no: 0, nx: 1, lastS: 0, me: {}, words: [], tk: 0, used: new Set(), lock: false };
let online = null;
const set = p => { Object.assign(S.me, p); S.net?.set(p); };
const int = (v, m = 1e6) => Number.isFinite(v) ? Math.max(0, Math.min(m, Math.floor(v))) : 0, str = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';
const cleanCfg = c => ({ t: str(c?.t, 10), l: LV.includes(c?.l) ? c.l : 'b1', w: int(c?.w, 12) || 8, s: int(c?.s, 90) || 60, k: KIND.some(x => x[0] === c?.k) ? c.k : 'auto' });
const clean = o => ({ uid: str(o.uid, 24), n: str(o.n, 14).trim() || 'Đứa kia', c: o.c === 'pig' ? 'pig' : 'cat', w: Object.fromEntries(SHOP.filter(s => s.id !== 'say' && typeof o.w?.[s.id] === 'string' && ITEM(s.id, o.w[s.id])).map(s => [s.id, o.w[s.id]])), sl: str(o.sl, 44).trim(), s: int(o.s), k: int(o.k), nx: int(o.nx) || 1, go: int(o.go), rk: int(o.rk, 5), d: Array.from({ length: 6 }, (_, i) => int(o.d?.[i])), q: (Array.isArray(o.q) ? o.q : []).filter(w => BANK.has(w)).slice(0, 3), cfg: cleanCfg(o.cfg),
  rd: o.rd && Array.isArray(o.rd.ws) ? { no: int(o.rd.no), s: int(o.rd.s, 90) || 60, m: ['q', 'c', 'v', 'x'].includes(o.rd.m) ? o.rd.m : 'n', ws: o.rd.ws.slice(0, 12).map(w => Array.isArray(w) ? [str(w[0], 28), '', str(w[1], 32)] : BANK.get(w)?.w).filter(w => w && w[0] && w[2]) } : null, v: o.v ? { no: int(o.v.no), win: str(o.v.win, 1), hh: int(o.v.hh, 100), hg: int(o.v.hg, 100) } : null });
const other = c => c === 'cat' ? 'pig' : 'cat', idle = () => S.phase === 'room' || S.phase === 'result' || (S.phase === 'shop' && !!S.role), host = () => S.role === 'h';
const debtTop = () => Object.keys(P.debts).filter(w => BANK.has(w)).slice(0, 3);

/* ---------- vẽ võ sĩ ---------- */
const mood = (f, m, back) => { f.dataset.m = m; clearTimeout(f.mt); if (back) f.mt = setTimeout(() => f.dataset.m = 'n', back); };
const nameInto = (e, t, fx) => { fx = fx && ITEM('name', fx) ? fx : ''; e.classList.toggle('fx', !!fx); e.replaceChildren(el('b', 'nm' + (fx ? ' fx-' + fx : ''), t), ...(fx === 'kc' || fx === 'cv' ? [el('i', 'spk'), el('i', 'spk'), el('i', 'spk')] : [])); };
function fighter(f, c, w, tag) { const k = c + ['skin', 'aura', 'head', 'eye', 'neck'].map(s => w[s] || '').join(); if (f.k !== k) { f.k = k; f.firstElementChild.innerHTML = ART[c](w); } f.c = c; f.w = w; nameInto(f.lastElementChild, tag, w.name); }
function bubble(f, t, ms = 2700) { if (!t) return; const sc = $('scene').getBoundingClientRect(), r = f.getBoundingClientRect(), b = el('div', 'bub ' + (f.id === 'fA' ? 'lf' : 'rt'), t), solo = f.classList.contains('solo'); $('scene').querySelectorAll('.bub.' + b.classList[1]).forEach(x => x.remove()); b.style.bottom = Math.min(sc.bottom - r.top + 2, sc.height - 66) + 'px'; const x = r.left - sc.left + r.width / 2; if (solo) { b.style.left = x + 'px'; b.style.translate = '-50% 0'; } $('scene').append(b); if (!solo) { const lf = b.classList.contains('lf'), side = lf ? x : sc.width - x; b.style[lf ? 'left' : 'right'] = Math.max(8, Math.min(side - 60, sc.width / 2 - 5 - b.offsetWidth)) + 'px'; } run(b, [{ transform: 'scale(.3)' }, { transform: 'scale(1.06)', offset: .7 }, { transform: 'scale(1)' }], { duration: 260 }); setTimeout(() => b.remove(), ms); }
function homeFighters() { const a = $('fA'), b = $('fB'); fighter(a, 'cat', P.c === 'cat' ? P.wear : {}, P.c === 'cat' ? 'Mèo (m đó)' : 'Mèo'); fighter(b, 'pig', P.c === 'pig' ? P.wear : {}, P.c === 'pig' ? 'Heo (m đó)' : 'Heo'); for (const f of [a, b]) { f.className = (f === a ? 'f me' : 'f op') + ' pick' + (f.c === P.c ? ' on' : ''); f.disabled = false; mood(f, 'n'); } }
$('fA').onclick = $('fB').onclick = e => { if (S.phase !== 'home') return; P.c = e.currentTarget.c; keep(); homeFighters(); (P.c === 'cat' ? sfx.cat : sfx.pig)(); };
function roomFighters() {
  const o = S.opp, a = $('fA'), b = $('fB'), wait = idle();
  fighter(a, S.me.c, S.me.w, S.me.n); fighter(b, other(S.me.c), o ? o.w : {}, o ? o.n : 'Đang chờ');
  a.className = 'f me' + (wait && S.me.s === S.nx ? ' ready' : ''); b.className = 'f op' + (o ? '' : ' ghost') + (wait && o && o.s === S.nx ? ' ready' : ''); a.disabled = b.disabled = true;
}
const run = (e, k, o) => calm ? { finished: Promise.resolve() } : e.animate(k, o);
function hit(from, to, n, combo) {
  const sc = $('scene').getBoundingClientRect(), A = from.getBoundingClientRect(), B = to.getBoundingClientRect(), dir = from.id === 'fA' ? 1 : -1;
  run(from, [{ transform: 'none' }, { transform: `translateX(${dir * 26}px) rotate(${dir * 9}deg)` }, { transform: 'none' }], { duration: 300, easing: 'ease-out' });
  const s = el('div', 'shot'); s.innerHTML = ART.ammo(from.w || {}, from.c);
  const y = A.top - sc.top + A.height * .5, x0 = A.left - sc.left + A.width * .5, x1 = B.left - sc.left + B.width * .4; s.style.left = s.style.top = 0; $('scene').append(s);
  const fly = calm ? null : s.animate([{ transform: `translate(${x0}px,${y}px) rotate(0)` }, { transform: `translate(${(x0 + x1) / 2}px,${y - A.height * .45}px) rotate(${dir * 320}deg)`, easing: 'ease-in' }, { transform: `translate(${x1}px,${y - A.height * .12}px) rotate(${dir * 700}deg)` }], { duration: 340 });
  setTimeout(() => {
    s.remove(); fly?.cancel(); thud(.35 + Math.min(combo, 6) * .06); bars(); if (S.phase === 'fight') mood(to, 'h', 420); if (to.id === 'fA') (to.c === 'cat' ? sfx.cat : sfx.pig)();
    run(to, [{ transform: 'none' }, { transform: `translateX(${dir * 20}px) rotate(${dir * 8}deg) scaleX(.93)` }, { transform: `translateX(${-dir * 7}px) scaleX(1.05)` }, { transform: 'none' }], { duration: 360 });
    const p = el('div', 'pop', `-${n}`); p.style.left = B.left - sc.left + B.width * .3 + 'px'; p.style.top = B.top - sc.top - 6 + 'px'; $('scene').append(p);
    run(p, [{ transform: 'scale(.4)' }, { transform: 'scale(1.15)', offset: .25 }, { transform: 'translateY(-26px)', opacity: 0 }], { duration: 800, fill: 'forwards' }); setTimeout(() => p.remove(), 780);
  }, calm ? 0 : 330);
}
const oppDealt = () => S.opp && S.opp.d[0] === S.no ? S.opp.d[1] : S.od;
function bars() { const a = Math.max(0, 100 - S.od), b = Math.max(0, 100 - (S.me.d?.[1] || 0)); $('hpA').style.width = a + '%'; $('hpB').style.width = b + '%'; $('pA').textContent = a; $('pB').textContent = b; }
function big(t, ms = 700) { const b = $('big'); b.textContent = t; b.className = String(t).length > 5 ? 'sm' : ''; b.hidden = false; run(b, [{ transform: 'scale(1.7)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: .3 }, { transform: 'scale(.95)', opacity: 1 }], { duration: ms }); clearTimeout(b.t); b.t = setTimeout(() => b.hidden = true, ms); }
function toast(t, ms = 3800) { const b = $('toast'); b.textContent = t; b.hidden = false; clearTimeout(b.t); b.t = setTimeout(() => b.hidden = true, ms); }
function gecko(head, line, bad) { const s = $('say'); s.className = 'say' + (bad ? ' bad' : ''); s.replaceChildren(...(head ? [el('b', '', head)] : []), el('span', '', line)); }

/* ---------- chuyển màn ---------- */
function phase(p) {
  S.phase = p; $('app').dataset.phase = p;
  $('home').hidden = p !== 'home'; $('room').hidden = p !== 'room'; $('learn').hidden = !['count', 'learn', 'wait'].includes(p); $('board').hidden = p !== 'fight' || S.mode !== 'n'; $('quiz').hidden = p !== 'fight' || S.mode === 'n'; if (p !== 'fight') stopMic(); $('gk').hidden = p !== 'fight' && p !== 'result'; $('result').hidden = p !== 'result'; $('shop').hidden = p !== 'shop';
  $('logo').hidden = p !== 'home'; $('hud').hidden = p === 'home' || p === 'room' || p === 'shop'; $('panel').scrollTop = 0;
}
const mkCode = () => String(1000 + Math.floor(Math.random() * 9000));
// nhớ phòng đang ở: qua Messenger gửi mã xong quay lại, trình duyệt có tải lại trang thì vẫn vô đúng phòng cũ
const stash = () => { try { if (S.role && S.net?.kind === 'hub') sessionStorage.setItem('mhphong', JSON.stringify({ r: S.role, c: S.code, nx: S.nx, t: Date.now() })); else sessionStorage.removeItem('mhphong'); } catch {} };
function enter(net, role, code, nx = 1) {
  unlock(); P.name = $('name').value.trim(); keep();
  Object.assign(S, { net, role, code, opp: null, no: 0, nx, lastS: 0, me: {}, used: new Set() }); clearTimeout(S.gone); S.gone = 0; stash();
  S.net.open(role, code);
  set({ uid: P.uid, n: P.name || 'Vô danh', c: P.c, w: { ...P.wear }, sl: say(), rk: rank(P.xp), s: 0, k: 0, d: [0, 0, 0, 0, 0, 0], q: debtTop(), ...(role === 'h' ? { cfg: P.cfg, nx, go: 0 } : {}) });
  phase('room'); mood($('fA'), 'n'); mood($('fB'), 'n'); paintRoom();
  clearTimeout(S.find); S.slow = false;
  if (net.kind === 'hub') S.find = setTimeout(() => { if (S.opp || !S.role) return; S.slow = true; paintRoom(); if (S.role === 'g') S.find = setTimeout(() => { if (!S.opp) hooks.missing(); }, 100000); }, 10000);
  else if (role === 'g') S.find = setTimeout(() => { if (!S.opp && S.role === 'g') hooks.missing(); }, 12000);
}
hooks.net = () => { if (S.phase === 'room') paintRoom(); };
hooks.bye = () => { if (S.opp) { clearTimeout(S.gone); oppGone(); } };
hooks.swap = () => { clearTimeout(S.gone); S.gone = 0; if (S.opp && !idle()) oppGone(); };
function roomStat() { // chưa có đối thủ: nói rõ đang kẹt ở đâu
  const net = S.net.kind !== 'hub' || S.net.live();
  if (!net) return S.slow ? 'Không nối được mạng. Đổi giữa wifi và 4G, hoặc mở link bằng Chrome, Safari thử.' : 'Đang nối mạng…';
  if (host()) return 'Đọc mã này cho đứa kia, nó vô là đánh.';
  return S.slow ? `Chưa thấy phòng ${S.code}. Coi lại mã, rồi kêu đứa kia mở game lên màn hình. T vẫn đang tìm.` : `Đang tìm phòng ${S.code}…`;
}
function quit(msg) { S.tk++; clearTimeout(S.gone); clearTimeout(S.find); S.gone = 0; S.net?.leave(); S.net = null; S.role = null; S.opp = null; stash(); phase('home'); homeFighters(); paintProfile(); if (msg) toast(msg, 6000); }
hooks.full = () => { if (S.role === 'g' && !S.opp) quit('Phòng này đủ hai đứa rồi. M tới trễ.'); };
hooks.missing = () => { if (S.role === 'g' && !S.opp) quit('Không thấy phòng nào mã này. Gõ sai hay đứa kia chưa tạo?'); };
hooks.taken = () => { const c = mkCode(); S.net.leave(); enter(S.net, 'h', c); };
hooks.dead = why => { if (S.net && S.net === online && !S.opp) quit('Rớt kết nối phòng online' + (why ? ` (${why})` : '') + '. Tải lại trang rồi thử lại.'); if (online?.kind === 'room') { online = null; netReady(false); } };
hooks.opens = list => { const b = $('opens'); b.hidden = !list.length; b.replaceChildren(...list.slice(0, 4).map(o => { const k = str(o.r, 4), x = el('button', 'b go', `Vào đấm ${str(o.n, 14) || 'đứa lạ'}`); x.style.marginBottom = '10px'; x.onclick = () => enter(online, 'g', k); return x; })); };
hooks.opp = raw => {
  if (!S.role) return;
  if (!raw) { if (S.opp && !S.gone) S.gone = setTimeout(oppGone, idle() ? 25000 : 10000); return; }
  clearTimeout(S.gone); S.gone = 0; const first = !S.opp; S.opp = clean(raw);
  if (first) { clearTimeout(S.find); sfx.bell(); if (S.net.kind !== 'bot') toast(`${S.opp.n} đã vô. Sắp có đứa khóc.`, 2200); setTimeout(() => { if (S.phase === 'room' && S.opp) bubble($('fB'), S.opp.sl); }, S.net.kind === 'bot' ? 500 : 2300); }
  step();
};
function oppGone() {
  S.gone = 0; const n = S.opp?.n || 'Đứa kia', mid = !idle(); S.tk++;
  if (S.role === 'g') return quit(`${n} rớt mạng hoặc chạy mất dép. Tính m thắng tinh thần.`);
  S.opp = null; S.net.free(); S.no = 0; S.nx = S.me.nx; set({ s: 0 }); if (S.phase !== 'shop') { phase('room'); mood($('fA'), 'n'); mood($('fB'), 'n'); } paintRoom(); toast(mid ? `${n} chạy mất dép giữa trận. Coi như m thắng tinh thần.` : `${n} rời phòng.`, 6000);
}

/* ---------- sảnh ---------- */
const seg = (id, opts, get, fn) => { $(id).replaceChildren(...opts.map(([v, t]) => { const b = el('button', '', t); b.dataset.v = v; b.onclick = () => { fn(v); paintRoom(); }; return b; })); $(id).get = get; };
const cfgSet = p => { P.cfg = { ...P.cfg, ...p }; keep(); set({ cfg: P.cfg }); };
const TOP = [...TOPICS.map(t => [t.id, t.name]), ['mix', 'Trộn hết chủ đề'], ['tu', 'Tự nhập từ của tụi m']];
$('topic').append(...TOP.map(([v, t]) => { const o = el('option', '', t); o.value = v; return o; }));
$('kind').append(...KIND.map(([v, t]) => { const o = el('option', '', t); o.value = v; return o; })); $('kind').onchange = e => { cfgSet({ k: e.target.value }); paintRoom(); };
$('topic').onchange = e => { cfgSet({ t: e.target.value }); paintRoom(); };
seg('lv', LV.map(l => [l, LVN[l]]), c => c.l, l => cfgSet({ l })); seg('wc', [6, 8, 10, 12].map(n => [n, n]), c => c.w, w => cfgSet({ w })); seg('tm', [45, 60, 90].map(n => [n, n]), c => c.s, s => cfgSet({ s }));
$('custom').value = P.custom; $('custom').oninput = e => { P.custom = e.target.value; keep(); };
function paintRoom() {
  if (S.phase === 'result') return paintAgain(); if (S.phase !== 'room') return;
  const o = S.opp, bot = S.net.kind === 'bot', c = host() ? P.cfg : o?.cfg || P.cfg, rdy = S.me.s === S.nx;
  roomFighters(); $('rlabel').hidden = bot; $('roomcode').textContent = bot ? 'Đấm máy' : S.code; $('cp').hidden = bot || !!o;
  const r = o && !bot && P.vs[o.uid];
  $('rstat').textContent = bot ? 'Máy không biết buồn. M thì có.' : !o ? roomStat() : o.s === S.nx ? `${o.n} sẵn sàng rồi, chờ mỗi m.` : r ? `Sổ thù: m ${r.w}, ${o.n} ${r.l}${r.d ? `, hòa ${r.d}` : ''}.` : `${o.n} đang lề mề chưa bấm Start.`;
  $('st').disabled = !o; $('st').textContent = rdy ? 'Sẵn sàng, chờ đứa kia' : 'Start'; $('st').classList.toggle('set', rdy);
  $('topic').value = TOP.some(t => t[0] === c.t) ? c.t : 'mix'; $('topic').disabled = !host(); $('cusbox').hidden = !(host() && c.t === 'tu'); $('lv').parentElement.hidden = c.t === 'tu';
  for (const id of ['lv', 'wc', 'tm']) for (const b of $(id).children) { b.setAttribute('aria-pressed', b.dataset.v === String($(id).get(c))); b.disabled = !host(); }
  $('swap').hidden = !host();
  const low = lowLevel(), m = o && modeOf(c); $('kind').value = c.k || 'auto'; $('kind').disabled = !host(); for (const x of $('kind').options) if (x.value === 'n') x.disabled = low;
  $('mode').hidden = !o; $('mode').textContent = !o ? '' : {
    n: 'Round này nối từ. Đủ level rồi, hết đường xin trắc nghiệm.', q: 'Round này trắc nghiệm.', c: 'Round này điền từ vào câu.',
    v: micBad ? 'Round này bài nói, mà trình duyệt của m không nghe được mic nên m làm trắc nghiệm thay.' : 'Round này nhìn nghĩa, nói từ tiếng Anh vô mic. Bấm Start thì cho phép dùng mic nha. Giọng nói do trình duyệt gửi cho Google hoặc Apple nhận dạng.',
    x: `Round này trắc nghiệm trộn điền từ. ${bot ? 'M' : 'Cả hai đứa'} lên level ${MATCH + 1} (${RANK[MATCH][0]} XP) là được nối từ.`
  }[m];
}
const lowLevel = () => Math.min(rank(P.xp), S.net?.kind === 'bot' ? 9 : S.opp?.rk ?? 0) < MATCH; // theo đứa level thấp hơn cho công bằng
const modeOf = c => { const k = c?.k || 'auto'; return k === 'auto' || k === 'n' ? (lowLevel() ? 'x' : 'n') : k; };
$('swap').onclick = () => { P.c = other(P.c); keep(); set({ c: P.c }); paintRoom(); };
$('cp').onclick = () => navigator.clipboard.writeText(S.code).then(() => toast('Chép rồi. Gửi cho nạn nhân đi.')).catch(() => toast('Máy không cho chép. 4 số thôi, gõ tay đi.'));
$('st').onclick = $('again').onclick = () => {
  if (!S.opp) return;
  if (host() && P.cfg.t === 'tu' && parseCustom(P.custom).length < 6) { phase('room'); paintRoom(); return toast('Nhập ít nhất 6 cặp từ khác nhau đã, đừng lười.'); }
  const s = S.me.s === S.nx ? 0 : S.nx; if (s) S.lastS = s; if (s && modeOf(host() ? P.cfg : S.opp.cfg) === 'v') warmMic(); sfx.beep(); set({ s, q: debtTop() }); step();
};
$('out').onclick = $('out2').onclick = () => quit();
$('cfgb').onclick = () => { phase('room'); mood($('fA'), 'n'); mood($('fB'), 'n'); paintRoom(); };
$('mk').onclick = () => enter(online, 'h', mkCode());
$('jn').onclick = () => { const c = $('code').value.replace(/\D/g, ''); if (c.length !== 4) return toast('Mã phòng là 4 số. Đếm lại coi.'); enter(online, 'g', c); };
$('code').onkeydown = e => { if (e.key === 'Enter' && !$('jn').disabled) $('jn').click(); };
$('name').value = P.name; $('name').oninput = e => { P.name = e.target.value.trim(); keep(); };
$('bots').append(...['Gà', 'Thường', 'Trâu'].map((t, i) => { const b = el('button', 'b s', t); b.onclick = () => enter(botNet(i), 'h', '----'); return b; }));
$('mute').onclick = () => { P.mute = !P.mute; keep(); if (out) out.gain.value = P.mute ? 0 : 1; if (P.mute) synth?.cancel(); $('mute').setAttribute('aria-pressed', P.mute); }; $('mute').setAttribute('aria-pressed', P.mute);

/* ---------- máy trạng thái ---------- */
function step() {
  const o = S.opp; if (!o || !S.role) return;
  if (S.role === 'g') {
    if (idle()) { S.nx = o.nx; if (S.me.c !== other(o.c)) set({ c: other(o.c) }); }
    if (idle() && o.rd && o.rd.no > S.no && o.rd.no === S.lastS && o.v?.no !== o.rd.no) return begin(o.rd);
  } else if (idle() && S.me.s === S.nx && o.s === S.nx) return deal();
  if (S.phase === 'learn' || S.phase === 'wait') { if (host() ? S.me.k === S.no && o.k === S.no : o.go === S.no) fight(); }
  if (S.phase === 'fight') {
    const d = oppDealt(); if (d > S.od) { const n = d - S.od; S.od = d; hit($('fB'), $('fA'), n, 3); if (d >= 100) lockBoard(); }
    if (S.role === 'g' && o.v?.no === S.no) finish(o.v);
  }
  paintRoom();
}
function deal() { // chủ phòng chia từ: tối đa 3 từ trong sổ nợ của hai đứa, còn lại là từ mới
  const c = P.cfg, no = S.nx; let ws;
  if (c.t === 'tu') ws = mix(parseCustom(P.custom)).slice(0, c.w).map(w => [w[0], w[2]]);
  else {
    const pool = TOPICS.filter(t => c.t === 'mix' || t.id === c.t).flatMap(t => t[c.l]).map(w => w[0]), owe = mix([...new Set([...debtTop(), ...S.opp.q])]).slice(0, 3);
    let fresh = pool.filter(w => !S.used.has(w) && !owe.includes(w)); if (fresh.length < c.w - owe.length) { pool.forEach(w => S.used.delete(w)); fresh = pool.filter(w => !owe.includes(w)); }
    ws = mix([...owe, ...mix(fresh).slice(0, c.w - owe.length)]); ws.forEach(w => S.used.add(w));
  }
  const rd = { no, s: c.s, m: modeOf(c), ws }; S.nx = no + 1; set({ rd, nx: no + 1, go: 0, v: null }); begin(clean({ rd }).rd);
}
async function begin(rd) {
  stash(); const tk = ++S.tk; Object.assign(S, { no: rd.no, words: rd.ws, secs: rd.s, mode: rd.m, od: 0, combo: 0, badRun: 0, wrong: new Set(), right: new Set(), paid: [], gain: 0, lock: false, grace: 0, saw: new Set() });
  set({ d: [rd.no, 0, 0, 0, 0, 0] }); phase('count'); $('toast').hidden = true; roomFighters(); mood($('fA'), 'n'); mood($('fB'), 'n'); nameInto($('nA'), S.me.n, S.me.w.name); nameInto($('nB'), S.opp?.n || '', S.opp?.w.name); bars(); $('clock').textContent = S.secs; $('clock').className = '';
  $('lw').textContent = `Round ${rd.no}`; $('li').textContent = `${rd.ws.length} từ. Mở loa lên, nhìn cho kỹ.`; $('lm').textContent = ''; $('dots').replaceChildren(...rd.ws.map(() => el('i')));
  if (!gbVoice()) clips();
  bubble($('fA'), S.me.sl); setTimeout(() => { if (tk === S.tk) bubble($('fB'), S.opp?.sl); }, 500);
  for (const n of [3, 2, 1]) { big(n, 850); sfx.beep(); await sleep(900); if (tk !== S.tk) return; }
  sfx.go(); phase('learn');
  for (let i = 0; i < rd.ws.length; i++) { // hiện từ, đọc, nghỉ 1 giây, qua từ tiếp
    const w = rd.ws[i]; $('lw').textContent = w[0]; $('li').textContent = w[1]; $('lm').textContent = w[2]; $('dots').children[i].className = 'x'; $('wave').className = 'a';
    run($('lw'), [{ transform: 'scale(.8)' }, { transform: 'scale(1)' }], { duration: 160, easing: 'ease-out' });
    await speak(w[0]); $('wave').className = ''; if (tk !== S.tk) return; await sleep(1000); if (tk !== S.tk) return;
  }
  phase('wait'); $('lw').textContent = 'Vô!'; $('li').textContent = 'Chờ đứa kia nghe nốt…'; $('lm').textContent = ''; S.kAt = now(); set({ k: rd.no }); step();
}
/* ---------- PK ---------- */
const tiles = { L: [], R: [] };
for (const side of ['L', 'R']) for (let i = 0; i < 5; i++) { const b = el('button', 't gone'); b.append(el('span'), el('kbd', '', side === 'L' ? i + 1 : 'QWERT'[i])); b.onclick = () => tap(side, i); if (side === 'L') b.lang = 'en-GB'; document.querySelector('.col.' + side).append(b); tiles[side].push(b); }
const B = { L: [], R: [], q: [], sel: null };
function put(side, i, w) { B[side][i] = w; const t = tiles[side][i]; t.classList.toggle('gone', w == null); if (w != null) { const s = S.words[w][side === 'L' ? 0 : 2]; t.firstChild.textContent = s; t.classList.toggle('long', s.length > 13); run(t, [{ transform: 'scale(.6)' }, { transform: 'scale(1)' }], { duration: 180 }); } }
function refill() { // chỉ thêm khi trống từ 3 ô, không thì nhìn ô mới là biết đáp án
  const e = s => mix([0, 1, 2, 3, 4].filter(i => B[s][i] == null)), l = e('L'); let r = e('R'), n = 40; const on = new Set(B.L.filter(w => w != null));
  while (n-- && l.some((x, i) => x === r[i])) r = mix(r); // không để cặp đúng nằm thẳng hàng
  while (l.length) { const k = B.q.findIndex(w => !on.has(w)); if (k < 0) break; const w = B.q.splice(k, 1)[0]; on.add(w); put('L', l.pop(), w); put('R', r.pop(), w); }
}
function fight() {
  S.tk++; if (host()) set({ go: S.no }); phase('fight'); S.t0 = now(); S.lock = false; B.sel = null; B.q = mix(S.words.map((_, i) => i)); for (const s of ['L', 'R']) for (let i = 0; i < 5; i++) { put(s, i, null); tiles[s][i].classList.remove('sel', 'no'); }
  $('board').className = ''; big('PK!', 800); sfx.bell(); gecko('', pick(S.mode === 'n' ? OPEN : OPENS[S.mode] || OPENQ));
  if (S.mode !== 'n') { Q.q = []; Q.w = null; ask(); } else refill();
}
const paintSel = () => { for (const s of ['L', 'R']) tiles[s].forEach((t, i) => t.classList.toggle('sel', B.sel?.side === s && B.sel.i === i)); };
const lockBoard = () => { S.lock = true; stopMic(); $('board').className = $('quiz').className = 'lock'; };
function tap(side, i) {
  if (S.phase !== 'fight' || S.mode !== 'n' || S.lock || now() < (S.stun || 0) || B[side][i] == null) return;
  if (side === 'L') speak(S.words[B.L[i]][0]);
  if (!B.sel || B.sel.side === side) { B.sel = B.sel?.i === i && B.sel.side === side ? null : { side, i }; return paintSel(); }
  const l = side === 'L' ? i : B.sel.i, r = side === 'R' ? i : B.sel.i, w = B.L[l], p = B.R[r]; B.sel = null; paintSel(); w === p ? right(l, r, w) : wrong(l, r, w, p);
}
function right(l, r, w) {
  sfx.boom(); fireworks(tiles.L[l], tiles.R[r]); put('L', l, null); put('R', r, null); B.q.push(w);
  if (scored(w)) lockBoard(); else if (B.L.filter(x => x != null).length <= 2) refill();
}
function scored(w, bonus = 0) { // đúng, dùng chung cho nối từ và trắc nghiệm. Trả về true nếu đấm gục luôn
  const d = [...S.me.d], en = S.words[w][0], n = dmg(++S.combo, 100 - S.od) + bonus; S.badRun = 0; d[1] += n; d[2]++; d[4] = Math.max(d[4], S.combo); if (d[1] >= 100) d[5] = Math.round(now() - S.t0); set({ d });
  S.right.add(en); hit($('fA'), $('fB'), n, S.combo); S.gain += 1 + LV.indexOf(BANK.get(en)?.lv ?? 'b1');
  if (P.debts[en] && !S.wrong.has(en) && !S.saw.has(en)) { S.saw.add(en); if (--P.debts[en] <= 0) { delete P.debts[en]; S.paid.push(en); S.gain += 3; gecko('', `Trả xong nợ từ “${en}”. Lâu lâu cũng được việc.`); } keep(); }
  else if (COMBO[S.combo]) gecko('', COMBO[S.combo]);
  return d[1] >= 100;
}
function missed(w) { const d = [...S.me.d], en = S.words[w][0], again = S.wrong.has(en); S.combo = 0; S.badRun++; d[3]++; set({ d }); S.wrong.add(en); if (BANK.has(en)) { P.debts[en] = 2; keep(); } mood($('fA'), 'h', 700); return again; }
function wrong(l, r, w, p) { // sai: dạy trước, khịa sau
  const W = S.words[w], R = S.words[p], en = W[0], again = missed(w);
  sfx.no(); big(pick(SHOUT), 800); gecko(`${en} là “${W[2]}”, còn “${R[2]}” là ${R[0]}.`, STREAK[S.badRun] || (S.badRun > 5 ? STREAK[5] : !again && W[3] || pick(WRONG)), true);
  S.stun = now() + 1200; $('board').className = 'lock'; const t = [tiles.L[l], tiles.R[r]]; t.forEach(x => x.classList.add('no')); setTimeout(() => { t.forEach(x => x.classList.remove('no')); if (!S.lock) $('board').className = ''; }, 1200);
}
/* ---------- câu hỏi: q Anh ra Việt, r Việt ra Anh, c điền từ vào câu, v nói bằng mic ---------- */
const Q = { q: [], w: null, opts: [], busy: false, kind: 'q', tries: 0 };
const qb = [0, 1, 2, 3].map(i => { const b = el('button', 't'); b.append(el('span'), el('kbd', '', i + 1)); b.onclick = () => answer(i); $('qo').append(b); return b; });
const fillIn = (c, w) => c.replace('___', c.startsWith('___') ? w[0].toUpperCase() + w.slice(1) : w);
function ask() { // đáp án nhiễu lấy từ chính các từ vừa học
  if (S.phase !== 'fight' || S.mode === 'n' || S.lock) return;
  stopMic(); if (!Q.q.length) { Q.q = mix(S.words.map((_, i) => i)); if (Q.q[0] === Q.w && Q.q.length > 1) Q.q.push(Q.q.shift()); }
  Q.w = Q.q.shift(); Q.busy = false; Q.tries = 0;
  const W = S.words[Q.w], line = window.CLOZE?.[W[0]], o = [Q.w]; let k = S.mode === 'x' ? pick(['c', 'q']) : S.mode;
  if (k === 'v' && micBad) k = 'r'; if (k === 'c' && !line) k = 'q'; if (k === 'q' && Math.random() < .4) k = 'r'; Q.kind = k;
  for (const i of mix(S.words.map((_, i) => i))) if (o.length < 4 && o.every(j => S.words[j][0] !== S.words[i][0] && S.words[j][2] !== S.words[i][2])) o.push(i);
  Q.opts = k === 'v' ? [] : mix(o); $('quiz').className = ''; $('quiz').dataset.k = k;
  $('qw').textContent = k === 'c' ? line.replace('___', '_____') : W[k === 'q' ? 0 : 2]; $('qw').lang = k === 'q' || k === 'c' ? 'en-GB' : 'vi';
  $('qi').textContent = k === 'c' ? 'Chọn từ điền vào chỗ trống' : k === 'r' ? 'Tiếng Anh là từ nào?' : k === 'v' ? 'Nói từ này bằng tiếng Anh' : W[1] ? `${W[1]} nghĩa là gì?` : 'Nghĩa là gì?';
  qb.forEach((b, i) => { const x = Q.opts[i], s = x == null ? '' : S.words[x][k === 'q' ? 2 : 0]; b.className = 't' + (x == null ? ' gone' : '') + (s.length > 13 ? ' long' : ''); b.lang = k === 'q' ? 'vi' : 'en-GB'; b.firstChild.textContent = s; });
  run($('qw'), [{ transform: 'scale(.8)' }, { transform: 'scale(1)' }], { duration: 160 }); if (k === 'q') speak(W[0]);
  if (k === 'v' && micOk) { const w = Q.w, tk = S.tk; setTimeout(() => { if (tk === S.tk && w === Q.w) listen(true); }, 250); }
}
function answer(i) { if (S.phase === 'fight' && S.mode !== 'n' && !S.lock && !Q.busy && Q.opts[i] != null) settle(Q.opts[i] === Q.w, i); }
function settle(ok, i) {
  if (Q.busy || S.lock) return;
  Q.busy = true; stopMic(); const w = Q.w, W = S.words[w], k = Q.kind, tk = S.tk; $('quiz').className = 'lock'; qb[Q.opts.indexOf(w)]?.classList.add('yes');
  if (k === 'c') { $('qw').textContent = fillIn(window.CLOZE[W[0]], W[0]); $('qi').textContent = `${W[0]}: ${W[2]}`; } else if (k === 'v') $('qi').textContent = `${W[0]} ${W[1]}`;
  if (ok) { sfx.hura(); big('HURA!', 650); confetti(); if (k !== 'q') speak(W[0]); if (scored(w, k === 'v' ? 3 : 0)) return lockBoard(); }
  else { qb[i]?.classList.add('no'); const again = missed(w); sfx.teo(); gecko(`${W[0]} là “${W[2]}”.`, STREAK[Math.min(S.badRun, 5)] || !again && W[3] || pick(TEO), true); Q.q.splice(2, 0, w); if (k !== 'q') setTimeout(() => { if (tk === S.tk) speak(W[0]); }, 1300); }
  setTimeout(() => { if (tk === S.tk) ask(); }, ok ? (k === 'q' || k === 'r' ? 750 : 1200) : k === 'q' ? 2000 : 2600);
}

/* ---------- mic: trình duyệt tự nhận dạng giọng nói, máy nào không có thì đổi sang trắc nghiệm ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition; let rec = null, micBad = !SR, micOk = false;
const LIKE = { raw: ['roar', 'row'], peel: ['peal', 'pill'], chew: ['choo', 'to'], stir: ['sir', 'stare'], prawn: ['porn', 'brawn'], perk: ['park', 'pork'], dose: ['those', 'doors'], debt: ['dead', 'dept'], chop: ['shop'], faint: ['feint'], petty: ['betty'] };
const plain = s => s.toLowerCase().replace(/[^a-z ]/g, ' ').replace(/our\b/g, 'or').replace(/our(?=[a-z])/g, 'or').replace(/([iy])s(e|ed|ing)\b/g, '$1z$2').replace(/ +/g, ' ').trim();
function far(a, b) { let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[b.length]; }
function said(heard, word) { // cho phép lệch 1-2 chữ với từ dài vì máy nghe cũng không chuẩn
  const h = plain(heard), t = plain(word), hs = h.split(' '), n = t.split(' ').length, tol = t.length >= 9 ? 2 : t.length >= 6 ? 1 : 0;
  return hs.some((x, i) => { const g = hs.slice(i, i + n).join(' '); return far(g, t) <= tol || LIKE[word]?.includes(x); }) || (t.length >= 6 && h.replace(/ /g, '').includes(t.replace(/ /g, '')));
}
const micUI = () => { $('mic').classList.toggle('on', !!rec); $('mic').firstChild.textContent = rec ? 'Đang nghe, nói đi' : 'Bấm rồi nói'; };
function stopMic() { const r = rec; rec = null; if (r) { try { r.abort(); } catch {} } micUI(); }
function listen(auto) {
  if (S.phase !== 'fight' || Q.kind !== 'v' || Q.busy || S.lock || rec || micBad) return;
  const w = Q.w, tk = S.tk, W = S.words[w], r = new SR(); let last = ''; rec = r; r.lang = 'en-GB'; r.interimResults = true; r.maxAlternatives = 5;
  r.onstart = () => { micOk = true; };
  r.onresult = e => { if (rec !== r) return; const all = Array.from(e.results, x => Array.from(x, a => a.transcript)); if (all.flat().some(x => said(x, W[0]))) return settle(true); last = all.map(x => x[0]).join(' ').trim() || last; if (last) $('qi').textContent = `Nghe được: “${last}”`; };
  r.onerror = e => { if (/not-allowed|audio-capture|network|language/.test(e.error)) { if (auto && e.error === 'not-allowed') micOk = false; else micBad = true; } };
  r.onend = () => {
    if (rec !== r) return; rec = null; micUI(); if (tk !== S.tk || w !== Q.w || Q.busy) return;
    if (micBad) { toast('Mic hoặc trình duyệt này không nghe được. Đổi sang trắc nghiệm cho m.', 5000); Q.q.unshift(w); return ask(); }
    if (!last) { $('qi').textContent = 'Chưa nghe thấy gì. Bấm nút rồi nói lại.'; return; }
    if (++Q.tries >= 2) settle(false); else gecko(`T nghe ra “${last}”.`, 'Chưa trúng. Còn một lần nữa, nói rõ lên.');
  };
  try { r.start(); micUI(); } catch { rec = null; micUI(); }
}
function warmMic() { // xin quyền mic từ lúc bấm Start, khỏi kẹt giữa trận
  if (micBad || micOk || rec) return; try { const r = new SR(); r.lang = 'en-GB'; r.onstart = () => { micOk = true; r.abort(); }; r.onerror = e => { if (/not-allowed|audio-capture/.test(e.error)) micBad = true; }; r.start(); } catch {}
}
$('mic').onclick = () => rec ? stopMic() : listen(); $('skip').onclick = () => { if (S.phase === 'fight' && Q.kind === 'v') settle(false); };

/* ---------- pháo giấy, pháo hoa ---------- */
const fxc = $('fx'), fg = fxc.getContext('2d'), COL = ['#ffcf33', '#d92b22', '#0f8a9a', '#ffffff', '#ff8a3d', '#ff9ec4']; let ps = [], fxOn = false, fxT = 0;
function fxGo(add) { if (calm || document.hidden) return; if (fxc.width !== innerWidth || fxc.height !== innerHeight) { fxc.width = innerWidth; fxc.height = innerHeight; } ps = ps.concat(add).slice(-700); if (!fxOn) { fxOn = true; fxT = now(); requestAnimationFrame(fxDraw); } }
function fxDraw() {
  const t = now(), dt = Math.min(.05, (t - fxT) / 1000); fxT = t; fg.clearRect(0, 0, fxc.width, fxc.height); ps = ps.filter(p => (p.l -= dt) > 0);
  for (const p of ps) {
    if (p.w > 0) { p.w -= dt; p.l += dt; continue; } const k = Math.pow(p.k, dt * 60); p.vx *= k; p.vy = p.vy * k + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; fg.globalAlpha = Math.min(1, p.l / .35); fg.fillStyle = fg.strokeStyle = p.c;
    if (p.r != null) { p.r += p.s * dt; fg.save(); fg.translate(p.x, p.y); fg.rotate(p.r); fg.scale(1, Math.cos(p.r * 1.7)); fg.fillRect(-5, -3.5, 10, 7); fg.restore(); }
    else { fg.lineWidth = 3.5; fg.lineCap = 'round'; fg.beginPath(); fg.moveTo(p.x, p.y); fg.lineTo(p.x - p.vx * .045, p.y - p.vy * .045); fg.stroke(); }
  }
  fg.globalAlpha = 1; if (ps.length) requestAnimationFrame(fxDraw); else { fxOn = false; fg.clearRect(0, 0, fxc.width, fxc.height); }
}
function confetti() { const h = $('scene').getBoundingClientRect().bottom, W = innerWidth; fxGo(Array.from({ length: 90 }, (_, i) => { const lf = i % 2, v = 420 + Math.random() * 620, a = (50 + Math.random() * 35) * Math.PI / 180; return { x: lf ? 0 : W, y: h, vx: (lf ? 1 : -1) * v * Math.cos(a) * Math.max(.7, W / 900), vy: -v * Math.sin(a), g: 950, k: .985, l: 1.1 + Math.random() * .6, c: pick(COL), r: Math.random() * 6, s: 6 + Math.random() * 9 }; })); }
const burst = (x, y, n = 44, w = 0) => { const c = [pick(COL), pick(COL)]; return Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, v = 190 + Math.random() * 230; return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 260, k: .955, l: .6 + Math.random() * .45, c: c[i % 2], w }; }); };
function fireworks(...els) { const s = $('scene').getBoundingClientRect(); fxGo([...els.flatMap(e => { const r = e.getBoundingClientRect(); return burst(r.left + r.width / 2, r.top + r.height / 2, 30); }), ...burst(s.left + s.width * (.3 + Math.random() * .4), s.top + s.height * (.25 + Math.random() * .2), 54, .13)]); }

addEventListener('keydown', e => { if (S.phase !== 'fight' || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return; if (S.mode !== 'n') { const i = '1234'.indexOf(e.key); if (i >= 0) answer(i); else if (e.key === ' ' && Q.kind === 'v') { e.preventDefault(); listen(); } return; } const l = '12345'.indexOf(e.key), r = 'qwert'.indexOf(e.key.toLowerCase()); if (l >= 0) tap('L', l); else if (r >= 0) tap('R', r); });

setInterval(() => {
  S.net?.tick?.();
  if (S.phase === 'wait' && host() && now() - S.kAt > 10000) fight();
  if (S.phase !== 'fight') return;
  const t = now() - S.t0, left = Math.max(0, Math.ceil(S.secs - t / 1000)); if ($('clock').textContent !== String(left)) { $('clock').textContent = left; $('clock').className = left <= 10 ? 'hot' : ''; if (left <= 5 && left && !S.lock) sfx.beep(); }
  if (t >= S.secs * 1000 && !S.lock) { lockBoard(); big('Hết giờ', 900); }
  const a = S.me.d[1], b = oppDealt(), ko = a >= 100 || b >= 100;
  if (ko && !S.grace) S.grace = now() + 700;
  if (host() ? (ko ? now() > S.grace : t > S.secs * 1000 + 1000) : (ko ? now() > S.grace + 6000 : t > S.secs * 1000 + 8000)) {
    const my = Math.max(0, 100 - b), his = Math.max(0, 100 - a), h = host(), A = h ? 'h' : 'g', O = h ? 'g' : 'h', win = a >= 100 && b >= 100 ? (S.me.d[5] <= S.opp.d[5] ? A : O) : my === his ? 'x' : my > his ? A : O;
    const v = { no: S.no, win, hh: h ? my : his, hg: h ? his : my }; if (h) set({ v }); finish(v);
  }
}, 100);

/* ---------- kết quả ---------- */
const hideMean = on => { $('owe').className = on ? 'hide' : ''; $('hide').setAttribute('aria-pressed', on); $('hide').textContent = on ? 'Hiện hết nghĩa' : 'Che nghĩa, tự nhớ'; $('owe').querySelectorAll('.shown').forEach(x => x.classList.remove('shown')); };
$('hide').onclick = () => hideMean($('owe').className !== 'hide');
function finish(v) {
  S.tk++; lockBoard(); const res = v.win === 'x' ? 'd' : v.win === S.role ? 'w' : 'l', o = S.opp, d = S.me.d, od = o?.d[0] === S.no ? o.d : [0, 0, 0, 0, 0, 0], bot = S.net.kind === 'bot';
  S.od = 100 - (host() ? v.hh : v.hg); bars(); const day = touchDay(), r0 = rank(P.xp); const got = S.gain + (res === 'w' ? 10 : 0); P.xp += got; set({ rk: rank(P.xp) });
  if (!bot && o?.uid) { const r = P.vs[o.uid] ||= { w: 0, l: 0, d: 0 }; r[res]++; r.n = o.n; }
  save(); phase('result'); mood($('fA'), res === 'w' ? 'w' : res === 'l' ? 'k' : 'n'); mood($('fB'), res === 'l' ? 'w' : res === 'w' ? 'k' : 'n');
  const down = res === 'w' ? $('fB') : res === 'l' ? $('fA') : null, up = res === 'w' ? $('fA') : res === 'l' ? $('fB') : null;
  if (down) run(down.firstElementChild, [{ rotate: '0deg', translate: '0 0' }, { rotate: (down.id === 'fA' ? -82 : 82) + 'deg', translate: '0 9%' }], { duration: 420, fill: 'forwards', easing: 'ease-in' }); S.down = down?.firstElementChild;
  if (up) run(up, [{ transform: 'none' }, { transform: 'translateY(-24px)' }, { transform: 'none' }], { duration: 420, iterations: 4 });
  (res === 'w' ? sfx.win : res === 'l' ? sfx.lose : sfx.bell)(); if (Math.min(v.hh, v.hg) === 0) big('K.O.', 1100);
  const acc = d[2] + d[3] ? Math.round(100 * d[2] / (d[2] + d[3])) : 0, n = S.wrong.size;
  $('rh').textContent = res === 'w' ? 'M thắng' : res === 'l' ? 'M thua' : 'Hòa';
  gecko('', res === 'w' ? (n ? `Thắng mà vẫn sai ${n} từ, nên bớt gáy lại.` : 'Không sai từ nào. T không có gì để khịa, hơi bực.') : res === 'l' ? (d[2] < 4 ? `Đúng có ${d[2]} câu. Tại mạng đúng không? Ừ, tại mạng.` : `Thua với độ chính xác ${acc}%. Tay thì nhanh, mà nhanh sai.`) : 'Hai đứa dở ngang nhau, hợp chơi chung.');
  $('vs').replaceChildren(...[['', 'M', o?.n || 'Nó'], ['Máu còn', host() ? v.hh : v.hg, host() ? v.hg : v.hh], ['Đúng', d[2], od[2]], ['Sai', d[3], od[3]], ['Combo dài nhất', d[4], od[4]], ...(!bot && o?.uid ? [['Sổ thù', P.vs[o.uid].w, P.vs[o.uid].l]] : [])].flatMap((x, i) => [el('span', '', x[0]), el('span', i ? 'v' : 'hd', x[1]), el('span', i ? 'v' : 'hd', x[2])]));
  paintProfile(); $('prof2').prepend(el('span', 'got', `Vừa kiếm ${got} XP`)); { const f = up, t = f && (f.id === 'fA' ? S.me.sl : o?.sl); if (t) setTimeout(() => { if (S.phase === 'result') bubble(f, t, 3800); }, 1300); }
  // tổng kết: mọi từ của bài, từ sai lên đầu, có nút che nghĩa để tự nhớ lại
  const st = w => S.wrong.has(w[0]) ? 0 : S.right.has(w[0]) ? 2 : 1, list = [...S.words].sort((a, b) => st(a) - st(b)), cnt = i => list.filter(w => st(w) === i).length;
  $('oweh').textContent = `Tổng kết ${list.length} từ`; $('owen').textContent = [`Nhớ ${cnt(2)}`, cnt(0) ? `sai ${cnt(0)} (ghi sổ nợ, round sau t đòi)` : '', cnt(1) ? `chưa kịp gặp ${cnt(1)}` : ''].filter(Boolean).join(', ') + '.'; hideMean(false);
  $('owe').replaceChildren(...list.map(w => { const li = el('li', 's' + st(w)), b = el('button', 'b'), t = el('div'); b.setAttribute('aria-label', 'Nghe ' + w[0]); b.innerHTML = '<svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9v6h4l5 4V5L7 9Z" fill="currentColor"/><path d="M16 9q2 3 0 6"/></svg>'; b.onclick = () => speak(w[0]); const e = el('b', '', w[0]); e.lang = 'en-GB'; const m = el('button', 'mean', w[2]); m.onclick = () => m.classList.add('shown'); t.append(e, ` ${w[1]} `, m); if (window.CLOZE?.[w[0]]) t.append(el('div', 'ex', fillIn(window.CLOZE[w[0]], w[0]))); if (w[3] && !st(w)) t.append(el('div', '', w[3])); li.append(b, t, el('span', 'mk', ['Ôn lại', 'Chưa gặp', 'Nhớ rồi'][st(w)])); return li; }));
  if (res === 'w') { fireworks($('fA')); setTimeout(() => { if (S.phase === 'result') fireworks($('fA')); }, 500); }
  const li = LV.indexOf(P.cfg.l), tip = r0 < rank(P.xp) ? `Lên level ${rank(P.xp) + 1} “${RANK[rank(P.xp)][1]}”. ` + (r0 < MATCH && rank(P.xp) >= MATCH ? 'Từ giờ được nối từ, hết trắc nghiệm.' : 'Gáy khẽ thôi.') : day || (acc >= 90 && d[2] >= 8 && li < 2 && host() && P.cfg.t !== 'tu' ? `Đúng ${acc}% rồi còn ở ${LVN[P.cfg.l].slice(0, 2)}. Lên ${LVN[LV[li + 1]].slice(0, 2)} đi, đừng ăn hiếp từ dễ.` : S.paid.length ? `Trả xong nợ: ${S.paid.join(', ')}.` : '');
  if (tip) setTimeout(() => toast(tip, 6000), 1200);
  paintAgain();
}
function paintAgain() { const o = S.opp, rdy = S.me.s === S.nx; roomFightersReady(); $('again').classList.toggle('set', rdy); $('again').textContent = rdy ? 'Chờ đứa kia bấm' : $('rh').textContent === 'M thua' ? `Phục thù, round ${S.nx}` : `Đấm tiếp, round ${S.nx}`; $('rwait').textContent = !o ? '' : o.s === S.nx ? `${o.n} bấm rồi, chờ mỗi m.` : ''; $('rwait').hidden = !$('rwait').textContent; }
const roomFightersReady = () => { $('fA').classList.toggle('ready', S.me.s === S.nx); $('fB').classList.toggle('ready', S.opp?.s === S.nx); };
new MutationObserver(() => { if (S.phase !== 'result' && S.down) { S.down.getAnimations().forEach(a => a.cancel()); S.down = null; } }).observe($('app'), { attributes: true, attributeFilter: ['data-phase'] });

/* ---------- tiệm đồ ---------- */
let tab = 'head', trying = {}, want = null;
const myC = () => S.role ? S.me.c : P.c, myN = () => P.name || 'Tên m';
function openShop() { if (S.role && S.me.s) set({ s: 0 }); S.from = S.role ? 'room' : 'home'; trying = { ...P.wear }; want = null; phase('shop'); mood($('fA'), 'n'); paintShop(); }
function closeShop() {
  if (want) toast('Mặc thử cho sướng rồi đi ra tay không. Kinh điển.'); phase(S.from); mood($('fA'), 'n'); mood($('fB'), 'n'); if (S.from === 'home') { homeFighters(); paintProfile(); } else { step(); paintRoom(); }
}
const worn = () => { save(); if (S.role) set({ w: { ...P.wear }, sl: say() }); };
function toss() { const sc = $('scene').getBoundingClientRect(), r = $('fA').getBoundingClientRect(), s = el('div', 'shot'); s.innerHTML = ART.ammo(trying, myC()); s.style.left = r.left - sc.left + r.width * .85 + 'px'; s.style.top = r.top - sc.top + r.height * .35 + 'px'; $('scene').append(s); run(s, [{ transform: 'none' }, { transform: 'translate(50px,-60px) rotate(260deg)', easing: 'ease-in' }, { transform: 'translate(100px,30px) rotate(520deg)' }], { duration: 900, easing: 'ease-out' }); setTimeout(() => s.remove(), calm ? 1200 : 880); }
const VIEW = { head: '-95 -95 190 150', eye: '-80 -50 160 100', neck: '-72 -38 144 104', aura: '-178 -178 356 356' };
function preview(slot, it) {
  const d = el('div', 'pv' + (slot === 'aura' && it ? ' dk' : ''));
  if (slot === 'skin') d.innerHTML = ART[myC()](it ? { skin: it.id } : {});
  else if (slot === 'ammo') d.innerHTML = ART.ammo(it ? { ammo: it.id } : {}, myC());
  else if (slot === 'name') { const t = el('span', 'tagx'); nameInto(t, myN(), it?.id); d.append(t); }
  else if (slot === 'say') return null;
  else d.innerHTML = it ? `<svg viewBox="${VIEW[slot]}">${it.s}</svg>` : '<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="20" fill="none" stroke="#14292e" stroke-width="5"/><path d="M16 44L44 16" stroke="#14292e" stroke-width="5"/></svg>';
  return d;
}
function paintShop() {
  const sl = SHOP.find(s => s.id === tab), c = $('fA'); fighter(c, myC(), trying, myN()); c.className = 'f me solo'; c.disabled = true; $('wal').textContent = `Ví: ${wallet()} XP`;
  $('tabs').replaceChildren(...SHOP.map(s => { const b = el('button', '', s.name); b.setAttribute('aria-pressed', s.id === tab); b.onclick = () => { tab = s.id; want = null; trying = { ...P.wear }; paintShop(); $('goods').scrollTop = 0; $('tabs').querySelector('[aria-pressed=true]').scrollIntoView({ block: 'nearest', inline: 'center' }); }; return b; }));
  $('goods').className = tab === 'say' ? 'wide' : '';
  $('goods').replaceChildren(...[null, ...sl.items].map(it => {
    const own = !it || P.own[tab + '/' + it.id], on = (trying[tab] || '') === (it?.id || ''), b = el('button', 'card' + (!it || it.p < 100 ? '' : it.p < 300 ? ' t2' : it.p < 700 ? ' t3' : ' t4')), pv = preview(tab, it); if (pv) b.append(pv);
    b.append(el('span', 'cn', it ? it.n : sl.none), el('span', 'cp', !own ? it.p + ' XP' : (P.wear[tab] || '') === (it?.id || '') ? 'Đang xài' : 'Có rồi')); b.setAttribute('aria-pressed', on); b.dataset.i = it?.id || '';
    b.onclick = () => { if (it) trying[tab] = it.id; else delete trying[tab]; want = own ? null : it; if (own) { if (it) P.wear[tab] = it.id; else delete P.wear[tab]; worn(); } sfx.beep(); paintShop(); if (tab === 'say') bubble($('fA'), it?.id === 'tu' ? P.slog || 'M muốn gáy gì cũng được.' : it?.n); if (tab === 'ammo') toss(); $('goods').querySelector(`[data-i="${b.dataset.i}"]`)?.focus({ preventScroll: true }); };
    return b;
  }));
  $('slogbox').hidden = !(tab === 'say' && P.wear.say === 'tu'); $('buy').hidden = !want;
  if (want) { const thieu = want.p - wallet(); $('buy').disabled = thieu > 0; $('buy').textContent = thieu > 0 ? `Thiếu ${thieu} XP, đi đấm thêm đi` : `Mua ${want.p} XP`; }
}
$('buy').onclick = () => {
  if (!want || want.p > wallet() || P.own[tab + '/' + want.id]) return; const it = want; want = null; P.spent += it.p; P.own[tab + '/' + it.id] = 1; P.wear[tab] = trying[tab] = it.id; worn(); sfx.win(); mood($('fA'), 'w', 1300);
  run($('fA'), [{ transform: 'none' }, { transform: 'translateY(-22px)' }, { transform: 'none' }], { duration: 340, iterations: 2 }); paintShop();
  toast(it.p < 100 ? `“${it.n}”: hàng bình dân mà cũng khoe.` : it.p < 300 ? `“${it.n}”: cũng ra dáng con nhà có học.` : it.p < 700 ? `“${it.n}”: bảnh đó. Giờ chỉ còn thiếu trình độ.` : `“${it.n}”: đại gia! Mà đẹp cỡ này vẫn thua thì nhục gấp đôi nha.`); if (it.id === 'tu') $('slog').focus();
};
$('slog').value = P.slog; $('slog').oninput = e => { P.slog = e.target.value; keep(); }; $('slog').onchange = () => { worn(); bubble($('fA'), say()); };
$('toshop').onclick = $('toshop2').onclick = $('toshop3').onclick = openShop; $('leave').onclick = closeShop;

/* ---------- nối mạng ---------- */
function netReady(ok) {
  $('mk').disabled = $('jn').disabled = !ok; $('netmsg').hidden = !!ok;
  if (!ok) $('netmsg').textContent = window.claude ? 'Chưa nối được phòng online. Phải đăng nhập Claude, và nếu là bạn được rủ thì phải được mời đích danh bằng email. Trong lúc chờ, đấm máy đi.' : 'Chưa nối được mạng. Kiểm tra internet rồi mở lại, hoặc đấm máy đỡ.';
}
async function boot() {
  $('bg').innerHTML = ART.bg; homeFighters(); paintProfile(); phase('home');
  if (window.claude?.use) {
    const slow = setTimeout(() => { if (!online) netReady(false); }, 12000);
    claude.use('room').then(room => { clearTimeout(slow); if (room) online = roomNet(room); netReady(!!online); }).catch(() => netReady(false));
    try {
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]), id = db && user && await user.id(); if (!id) return;
      const ref = db.doc(`data/users/${id}/game`), s = await ref.get(); if (s.metadata?.fromCache) return;
      const D = s.exists && s.data(); if (D && (D.xp > P.xp || D.xp === P.xp && (D.spent || 0) > P.spent)) { P = { ...P, ...JSON.parse(JSON.stringify(D)) }; fixP(); keep(); if (S.phase === 'home') { $('name').value = P.name; $('custom').value = P.custom; homeFighters(); paintProfile(); } }
      cloud = ref; if (P.xp && (!D || D.xp !== P.xp || (D.spent || 0) !== P.spent)) save();
    } catch {}
  } else {
    online = hubNet(); netReady(true); let s = null; try { s = JSON.parse(sessionStorage.getItem('mhphong')); } catch {}
    if (s && Date.now() - s.t < 9e5 && /^\d{4}$/.test(s.c)) { enter(online, s.r === 'h' ? 'h' : 'g', s.c, int(s.nx) || 1); addEventListener('pointerdown', unlock, { once: true }); }
  }
}
boot();
}
