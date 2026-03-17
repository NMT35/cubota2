/* ============================================
   STUDY DASHBOARD — app.js
   All rendering, auth, and progress logic
   ============================================ */

// ── Helpers ──────────────────────────────────
function durToSec(s) {
  const p = s.split(':').map(Number);
  return p.length === 3 ? p[0]*3600 + p[1]*60 + p[2] : p[0]*60 + p[1];
}
function secToHM(s) {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

// ── Card Renderer ─────────────────────────────
function makeChapterCard(ch, colorVar, tagClass, subKey, chIdx) {
  const totalSec  = ch.clips.reduce((a, c) => a + durToSec(c.d), 0);
  const isEx      = ch.ex === true;
  const cardColor = isEx ? '#eab308' : colorVar;
  const cardBorder = isEx ? 'border-color:#eab30840;' : '';
  const tierBadge = ch.tier
    ? (isEx
        ? `<span class="badge tag-ex" style="margin-left:6px">✏️ แบบฝึกหัด</span>`
        : `<span class="badge ${ch.tier==='S' ? 'tag-ts' : 'tag-tb'}" style="margin-left:6px">${ch.tier==='S' ? '⭐ S' : '🔷 B'}</span>`)
    : '';

  const listId   = `clist-${subKey}-${chIdx}`;
  const clipsHtml = ch.clips.map((c, i) => {
    const chkId = `chk-${subKey}-${chIdx}-${i}`;
    return `<div class="clip-item">
      <div class="clip-check" id="${chkId}" onclick="toggleClip('${subKey}',${chIdx},${i},this)" title="เช็คว่าเรียนแล้ว"></div>
      <div class="clip-num" style="background:${cardColor}22;color:${cardColor}">${i+1}</div>
      <a href="${c.u}" target="_blank" style="flex:1;display:flex;align-items:center;gap:10px;text-decoration:none;color:inherit;">
        <div class="clip-title">${c.t}</div>
        <div class="clip-dur" style="color:${cardColor}">▶ ${c.d}</div>
      </a>
    </div>`;
  }).join('');

  return `<div class="subject-card" style="${cardBorder}">
    <div class="card-header" style="${isEx ? 'background:rgba(234,179,8,0.05)' : ''}">
      <div>
        <div class="card-title">${ch.name}${tierBadge}</div>
        <div class="card-sub">${ch.clips.length} คลิป • รวม ${secToHM(totalSec)}</div>
      </div>
    </div>
    <div class="card-stats">
      <div class="mini-stat"><div class="v" style="color:${cardColor}">${ch.clips.length}</div><div class="l">คลิป</div></div>
      <div class="mini-stat"><div class="v" style="color:${cardColor}">${secToHM(totalSec)}</div><div class="l">เวลา</div></div>
      <div class="mini-stat"><div class="v" style="color:${cardColor}">${Math.round(totalSec/60)}m</div><div class="l">นาที</div></div>
    </div>
    <div class="ch-progress-bar"><div class="ch-progress-fill" id="pbar-${subKey}-${chIdx}" style="width:0%;background:${cardColor}"></div></div>
    <div class="ch-progress-label" id="plbl-${subKey}-${chIdx}"><span>0% เสร็จ</span><span>เหลือ ${ch.clips.length} คลิป</span></div>
    <div class="clip-list" id="${listId}">${clipsHtml}</div>
    <button class="toggle-btn" onclick="toggle('${listId}',this)">▼ ดูคลิปทั้งหมด (${ch.clips.length})</button>
  </div>`;
}

function toggle(id, btn) {
  const el = document.getElementById(id);
  el.classList.toggle('open');
  btn.textContent = el.classList.contains('open')
    ? '▲ ซ่อนคลิป'
    : '▼ ดูคลิปทั้งหมด (' + el.querySelectorAll('.clip-item').length + ')';
}

function showTab(name) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
  event.target.classList.add('active');
}

// ── Overview Builder ──────────────────────────
function buildOverview() {
  const subjects = [
    {key:'ec',      name:'Electric Circuit',      icon:'⚡', color:'var(--cyan)',   tag:'tag-ec', clips:36, sec:62888},
    {key:'calculus',name:'Calculus I',             icon:'∫',  color:'var(--purple)', tag:'tag-c1', clips:48, sec:49547},
    {key:'draw',    name:'Engineer Drawing กว.',   icon:'📐', color:'var(--orange)', tag:'tag-ed', clips:11, sec:29970},
    {key:'math',    name:'คณิต Tier S',             icon:'📘', color:'var(--green)',  tag:'tag-ts', clips:36, sec:23770},
    {key:'math2',   name:'คณิต Tier B',             icon:'📗', color:'var(--pink)',   tag:'tag-tb', clips:31, sec:17547},
  ];
  const maxSec = Math.max(...subjects.map(s => s.sec));
  let html = '';
  subjects.forEach(s => {
    const tabKey = s.key === 'math2' ? 'math' : s.key;
    html += `<div class="subject-card" style="cursor:pointer" onclick="document.querySelector('[onclick=\\'showTab(\\"${tabKey}\\")\\']').click()">
      <div class="card-header">
        <div class="card-icon" style="background:${s.color}22;color:${s.color}">${s.icon}</div>
        <div><div class="card-title">${s.name}</div><div class="card-sub">${s.clips} คลิป</div></div>
        <span class="badge ${s.tag}" style="margin-left:auto">${secToHM(s.sec)}</span>
      </div>
      <div class="card-stats">
        <div class="mini-stat"><div class="v" style="color:${s.color}">${s.clips}</div><div class="l">คลิป</div></div>
        <div class="mini-stat"><div class="v" style="color:${s.color}">${secToHM(s.sec)}</div><div class="l">รวม</div></div>
        <div class="mini-stat"><div class="v" style="color:${s.color}">${Math.round(s.sec/1.5/60)}m</div><div class="l">1.5x</div></div>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${Math.round(s.sec/maxSec*100)}%;background:${s.color}"></div></div>
    </div>`;
  });
  document.getElementById('overview-cards').innerHTML = html;
}

function buildSubject(subKey, containerId) {
  const sub = DATA[subKey];
  document.getElementById(containerId).innerHTML =
    sub.chapters.map((ch, i) => makeChapterCard(ch, sub.color, sub.tag, subKey, i)).join('');
}

// ── Auth System ───────────────────────────────
let currentUser = null;
let authMode    = 'login';

function getUsers()           { return JSON.parse(localStorage.getItem('sdb_users') || '{}'); }
function saveUsers(u)         { localStorage.setItem('sdb_users', JSON.stringify(u)); }
function getProgress(user)    { return JSON.parse(localStorage.getItem('sdb_progress_' + user) || '{}'); }
function saveProgress(u, d)   { localStorage.setItem('sdb_progress_' + u, JSON.stringify(d)); }

function switchAuthTab(mode) {
  authMode = mode;
  document.getElementById('tabLogin').classList.toggle('active', mode === 'login');
  document.getElementById('tabReg').classList.toggle('active',   mode === 'register');
  document.querySelector('.btn-primary').textContent = mode === 'login' ? 'เข้าสู่ระบบ' : 'สมัครสมาชิก';
  document.getElementById('fieldConfirm').style.display = mode === 'register' ? 'block' : 'none';
  document.getElementById('authErr').textContent = '';
}

function doAuth() {
  const u   = document.getElementById('authUser').value.trim();
  const p   = document.getElementById('authPass').value;
  const c   = document.getElementById('authConfirm').value;
  const err = document.getElementById('authErr');
  if (!u || !p) { err.textContent = 'กรุณากรอกชื่อผู้ใช้และรหัสผ่าน'; return; }
  const users = getUsers();
  if (authMode === 'register') {
    if (p !== c)   { err.textContent = 'รหัสผ่านไม่ตรงกัน'; return; }
    if (users[u])  { err.textContent = 'ชื่อผู้ใช้นี้มีอยู่แล้ว'; return; }
    users[u] = btoa(p); saveUsers(users);
  } else {
    if (!users[u] || users[u] !== btoa(p)) { err.textContent = 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง'; return; }
  }
  loginSuccess(u);
}

function loginSuccess(u) {
  currentUser = u;
  document.getElementById('loginModal').style.display = 'none';
  renderProfile();
  refreshAllProgress();
}

function logout() {
  currentUser = null;
  document.getElementById('profileArea').innerHTML = '';
  document.getElementById('loginModal').style.display = 'flex';
  document.getElementById('authUser').value = '';
  document.getElementById('authPass').value = '';
  document.getElementById('authErr').textContent = '';
  switchAuthTab('login');
  refreshAllProgress();
}

const PALETTE = ['#3b82f6','#8b5cf6','#06b6d4','#10b981','#f59e0b','#ec4899'];
function strColor(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) & 0xffffffff;
  return PALETTE[Math.abs(h) % PALETTE.length];
}

function renderProfile() {
  const col = strColor(currentUser);
  document.getElementById('profileArea').innerHTML = `
    <div class="profile-chip">
      <div class="profile-avatar" style="background:${col}">${currentUser[0].toUpperCase()}</div>
      <span class="profile-name">${currentUser}</span>
    </div>
    <button class="logout-btn" onclick="logout()">ออกจากระบบ</button>`;
}

// ── Progress Tracking ─────────────────────────
function getClipKey(sk, ci, li) { return `${sk}-${ci}-${li}`; }

function toggleClip(subKey, chIdx, clipIdx, btn) {
  if (!currentUser) return;
  const prog = getProgress(currentUser);
  const key  = getClipKey(subKey, chIdx, clipIdx);
  prog[key]  = !prog[key];
  saveProgress(currentUser, prog);
  renderClipCheck(btn, prog[key]);
  updateChapterProgress(subKey, chIdx);
  updateGlobalProgress();
}

function renderClipCheck(btn, done) {
  btn.classList.toggle('done', done);
  const row = btn.closest('.clip-item');
  if (row) row.classList.toggle('done-clip', done);
}

function updateChapterProgress(subKey, chIdx) {
  if (!currentUser) return;
  const ch   = DATA[subKey].chapters[chIdx];
  const prog = getProgress(currentUser);
  const done = ch.clips.filter((_, i) => prog[getClipKey(subKey, chIdx, i)]).length;
  const pct  = Math.round(done / ch.clips.length * 100);
  const bar  = document.getElementById(`pbar-${subKey}-${chIdx}`);
  const lbl  = document.getElementById(`plbl-${subKey}-${chIdx}`);
  if (bar) bar.style.width = pct + '%';
  if (lbl) lbl.innerHTML = `<span>${pct}% เสร็จ</span><span>เหลือ ${ch.clips.length - done} คลิป</span>`;
}

function updateGlobalProgress() {
  if (!currentUser) { document.getElementById('globalPct').textContent = '0%'; return; }
  const prog = getProgress(currentUser);
  let total = 0, done = 0;
  Object.keys(DATA).forEach(sk => {
    DATA[sk].chapters.forEach((ch, ci) => {
      total += ch.clips.length;
      done  += ch.clips.filter((_, i) => prog[getClipKey(sk, ci, i)]).length;
    });
  });
  document.getElementById('globalPct').textContent = (total ? Math.round(done / total * 100) : 0) + '%';
}

function refreshAllProgress() {
  Object.keys(DATA).forEach(sk => {
    DATA[sk].chapters.forEach((ch, ci) => {
      ch.clips.forEach((_, li) => {
        const btn = document.getElementById(`chk-${sk}-${ci}-${li}`);
        if (btn) {
          const done = currentUser && getProgress(currentUser)[getClipKey(sk, ci, li)];
          renderClipCheck(btn, !!done);
        }
      });
      updateChapterProgress(sk, ci);
    });
  });
  updateGlobalProgress();
}

// ── Bootstrap ─────────────────────────────────
buildOverview();
buildSubject('ec',       'cards-ec');
buildSubject('calculus', 'cards-calculus');
buildSubject('draw',     'cards-draw');
buildSubject('math',     'cards-math');

const allClips = 36 + 48 + 11 + 116;
const allSec   = 62888 + 49547 + 29970 + 41400;
document.getElementById('totalClips').textContent = allClips;
document.getElementById('totalTime').textContent  = `${Math.floor(allSec / 3600)}h`;

document.getElementById('authPass').addEventListener('keydown', e => { if (e.key === 'Enter') doAuth(); });
document.getElementById('authUser').addEventListener('keydown', e => { if (e.key === 'Enter') doAuth(); });

// Auto-login from session
const savedUser = sessionStorage.getItem('sdb_session');
if (savedUser && getUsers()[savedUser]) loginSuccess(savedUser);
