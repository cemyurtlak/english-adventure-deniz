/* =========================================================
   ÇEKİRDEK — kayıt, ses, konuşma, 3B sahne, karakter, soru motoru
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rand = (a, b) => a + Math.random() * (b - a);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
function shuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function sample(arr, n) { return shuffle(arr).slice(0, n); }
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function norm(s) { return String(s).toLowerCase().replace(/[’`]/g, "'").replace(/[.,!?;:"]/g, '').replace(/\s+/g, ' ').trim(); }

/* ---------- KAYIT (tarayıcı hafızası) ---------- */
const SAVE_KEY = 'englishAdventure_v1';
const State = {
  name: '', stars: 0, sound: true,
  city: { bakery: false, hospital: false, cinema: false, restaurant: false },
  escape: { solved: 0 },
  battle: { wins: 0, games: 0 },
  world: { at: 'turkey', stamps: [] }
};
function loadState() {
  try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); if (s) deepMerge(State, s); } catch (e) { }
}
function saveState() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(State)); } catch (e) { } }
function deepMerge(t, s) { for (const k in s) { if (s[k] && typeof s[k] === 'object' && !Array.isArray(s[k]) && t[k]) deepMerge(t[k], s[k]); else t[k] = s[k]; } }
function addStars(n) { State.stars += n; saveState(); updateStars(); }
function updateStars() { const t = '⭐ ' + State.stars; const a = $('#tbStars'), b = $('#menuStars'); if (a) a.textContent = t; if (b) b.textContent = t; }
function playerName() { return State.name || 'Player'; }

/* ---------- SES EFEKTLERİ (WebAudio) ---------- */
const Sfx = {
  ctx: null,
  _c() { if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } return this.ctx; },
  tone(freq, dur, type = 'sine', vol = .15, delay = 0) {
    if (!State.sound) return; const c = this._c(); if (!c) return;
    const t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur);
  },
  good() { this.tone(660, .15, 'triangle'); this.tone(990, .25, 'triangle', .15, .12); },
  bad() { this.tone(200, .3, 'sawtooth', .08); },
  click() { this.tone(500, .06, 'square', .05); },
  win() { [523, 659, 784, 1046].forEach((f, i) => this.tone(f, .3, 'triangle', .15, i * .13)); },
  hit() { this.tone(120, .25, 'square', .12); this.tone(80, .3, 'sawtooth', .08, .05); },
  zap() { const c = this._c(); if (!c || !State.sound) return; const o = c.createOscillator(), g = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(900, c.currentTime); o.frequency.exponentialRampToValueAtTime(150, c.currentTime + .35); g.gain.setValueAtTime(.08, c.currentTime); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + .35); o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + .4); }
};

/* ---------- İNGİLİZCE OKUMA (konuşma sentezi) ---------- */
const Voice = {
  voice: null,
  init() {
    if (!('speechSynthesis' in window)) return;
    const choose = () => {
      const v = speechSynthesis.getVoices();
      this.voice = v.find(x => /en-GB/i.test(x.lang) && /female|zira|hazel|susan|libby|sonia/i.test(x.name))
        || v.find(x => /en-US/i.test(x.lang)) || v.find(x => /^en/i.test(x.lang)) || null;
    };
    choose(); speechSynthesis.onvoiceschanged = choose;
  },
  say(text, rate = .85) {
    if (!State.sound || !('speechSynthesis' in window) || !text) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = this.voice ? this.voice.lang : 'en-US'; if (this.voice) u.voice = this.voice; u.rate = rate;
      speechSynthesis.speak(u);
    } catch (e) { }
  }
};

/* ---------- KÜÇÜK ARAYÜZ YARDIMCILARI ---------- */
function toast(msg, ms = 2200) {
  const d = document.createElement('div'); d.innerHTML = msg; $('#toast').appendChild(d);
  setTimeout(() => d.remove(), ms);
}
const Modal = {
  open(html, opts = {}) {
    $('#modalCard').innerHTML = html; $('#modal').classList.remove('hidden');
    this.onClose = opts.onClose || null; return $('#modalCard');
  },
  close() { $('#modal').classList.add('hidden'); $('#modalCard').innerHTML = ''; const f = this.onClose; this.onClose = null; if (f) f(); },
  isOpen() { return !$('#modal').classList.contains('hidden'); }
};
function uiBusy() { return Modal.isOpen() || Quiz.active; }

/* ---------- 3B SAHNE YÖNETİCİSİ ---------- */
const Stage = {
  renderer: null, mode: null, clock: null,
  init() {
    this.renderer = new THREE.WebGLRenderer({ canvas: $('#stage'), antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.clock = new THREE.Clock();
    window.addEventListener('resize', () => this.resize());
    this.resize();
    const loop = () => {
      requestAnimationFrame(loop);
      const dt = Math.min(this.clock.getDelta(), .05);
      if (this.mode && this.mode.scene && this.mode.camera) {
        if (this.mode.update) this.mode.update(dt);
        this.renderer.render(this.mode.scene, this.mode.camera);
      }
    };
    loop();
  },
  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setSize(w, h);
    if (this.mode && this.mode.camera) { this.mode.camera.aspect = w / h; this.mode.camera.updateProjectionMatrix(); }
  },
  set(mode) {
    if (Quiz.active) Quiz.hide();
    if (this.mode && this.mode.exit) this.mode.exit();
    if (this.mode && this.mode.scene) disposeScene(this.mode.scene);
    this.mode = mode; $('#hud').innerHTML = '';
    if (mode && mode.enter) mode.enter();
    this.resize();
  }
};
function disposeScene(scene) {
  scene.traverse(o => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); });
  });
}

/* Basit malzeme */
const mat = (color, extra = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: .8, metalness: .05 }, extra));
function mesh(geo, material, x = 0, y = 0, z = 0, cast = true) {
  const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; return m;
}

/* Yazı dokusu (tabela, etiket) */
function textTexture(lines, opts = {}) {
  const w = opts.w || 512, h = opts.h || 128;
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.fillStyle = opts.bg || '#ffffff'; roundRect(g, 0, 0, w, h, opts.r != null ? opts.r : 24); g.fill();
  if (opts.border) { g.lineWidth = 10; g.strokeStyle = opts.border; roundRect(g, 5, 5, w - 10, h - 10, 20); g.stroke(); }
  g.fillStyle = opts.color || '#1d2340'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const arr = Array.isArray(lines) ? lines : [lines];
  const fs = opts.size || Math.floor(h / (arr.length + .6));
  let size = fs; const font = z => `bold ${z}px "Segoe UI", "Segoe UI Emoji", sans-serif`;
  g.font = font(size);
  while (size > 10 && Math.max(...arr.map(t => g.measureText(t).width)) > w - 36) { size -= 2; g.font = font(size); }
  arr.forEach((t, i) => g.fillText(t, w / 2, h / 2 + (i - (arr.length - 1) / 2) * fs * 1.1));
  const tex = new THREE.CanvasTexture(c); tex.anisotropy = 4; return tex;
}
function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function makeSprite(text, opts = {}) {
  const tex = textTexture(text, opts);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: opts.depthTest !== false }));
  const sc = opts.scale || 2; s.scale.set(sc * (opts.w || 512) / (opts.h || 128), sc, 1); return s;
}

/* Sevimli karakter (oyuncu, rakip, görevli) */
function makeCharacter(color = 0x3a7bfd, opts = {}) {
  const g = new THREE.Group();
  const skin = mat(opts.skin || 0xffd2a8), body = mat(color), dark = mat(0x222244);
  const torso = mesh(new THREE.CylinderGeometry(.42, .5, 1.0, 16), body, 0, 1.05, 0); g.add(torso);
  const head = mesh(new THREE.SphereGeometry(.42, 20, 16), skin, 0, 1.92, 0); g.add(head);
  const hair = mesh(new THREE.SphereGeometry(.44, 20, 16, 0, Math.PI * 2, 0, Math.PI / 2.2), mat(opts.hair || 0x4a2c17), 0, 1.97, -.02); g.add(hair);
  [-.15, .15].forEach(x => { g.add(mesh(new THREE.SphereGeometry(.06, 8, 8), dark, x, 1.95, .38, false)); });
  const smile = mesh(new THREE.TorusGeometry(.12, .025, 6, 12, Math.PI), dark, 0, 1.8, .38, false); smile.rotation.z = Math.PI; g.add(smile);
  const armL = new THREE.Group(), armR = new THREE.Group();
  armL.position.set(-.55, 1.45, 0); armR.position.set(.55, 1.45, 0);
  armL.add(mesh(new THREE.CylinderGeometry(.11, .11, .75, 8), body, 0, -.35, 0)); armL.add(mesh(new THREE.SphereGeometry(.13, 8, 8), skin, 0, -.75, 0));
  armR.add(mesh(new THREE.CylinderGeometry(.11, .11, .75, 8), body, 0, -.35, 0)); armR.add(mesh(new THREE.SphereGeometry(.13, 8, 8), skin, 0, -.75, 0));
  g.add(armL, armR);
  const legL = new THREE.Group(), legR = new THREE.Group();
  legL.position.set(-.2, .6, 0); legR.position.set(.2, .6, 0);
  legL.add(mesh(new THREE.CylinderGeometry(.14, .14, .6, 8), dark, 0, -.3, 0)); legR.add(mesh(new THREE.CylinderGeometry(.14, .14, .6, 8), dark, 0, -.3, 0));
  g.add(legL, legR);
  if (opts.hat) { const hat = mesh(new THREE.ConeGeometry(.35, .5, 12), mat(opts.hat), 0, 2.45, 0); g.add(hat); }
  g.userData = { armL, armR, legL, legR, head, walk: 0 };
  return g;
}
function animateWalk(ch, moving, dt) {
  const u = ch.userData; u.walk += dt * (moving ? 10 : 0);
  const s = moving ? Math.sin(u.walk) * .6 : 0;
  u.armL.rotation.x = s; u.armR.rotation.x = -s; u.legL.rotation.x = -s; u.legR.rotation.x = s;
  if (!moving) { u.armL.rotation.x *= .8; }
}

/* Konfeti */
function confetti(scene, pos, count = 80) {
  const parts = [];
  const colors = [0xff5a5f, 0xffc93c, 0x2fbf71, 0x3a7bfd, 0x8e5cf7];
  for (let i = 0; i < count; i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(.2, .12), new THREE.MeshBasicMaterial({ color: pick(colors), side: THREE.DoubleSide }));
    m.position.copy(pos); scene.add(m);
    parts.push({ m, v: new THREE.Vector3(rand(-4, 4), rand(5, 10), rand(-4, 4)), r: rand(-8, 8), life: rand(1.5, 2.5) });
  }
  return dt => {
    let alive = false;
    parts.forEach(p => {
      if (p.life <= 0) return; alive = true; p.life -= dt;
      p.v.y -= 12 * dt; p.m.position.addScaledVector(p.v, dt); p.m.rotation.x += p.r * dt; p.m.rotation.y += p.r * dt;
      if (p.life <= 0) { scene.remove(p.m); p.m.geometry.dispose(); p.m.material.dispose(); }
    });
    return alive;
  };
}

/* ---------- SORU ÜRETİCİ (kelime listesinden) ---------- */
function wordQuestion(w, pool, kind) {
  const others = pool.filter(x => x.en !== w.en);
  const enOpts = shuffle([w.en, ...sample(others, 3).map(x => x.en)]);
  const trOpts = shuffle([w.tr, ...sample(others, 3).map(x => x.tr)]);
  const answers = [w.en, ...(w.alt || [])];
  kind = kind || pick(['pic', 'picType', 'meaning', 'trType', 'listen']);
  switch (kind) {
    case 'pic': return { t: 'choice', img: w.e, q: 'What is this?', o: enOpts, a: w.en, tr: w.tr };
    case 'picType': return { t: 'type', img: w.e, q: 'Resme bak, İngilizcesini yaz.', a: answers, tr: w.tr };
    case 'meaning': return { t: 'choice', q: `"${w.en}" ne demek?`, say: w.en, o: trOpts, a: w.tr, sayAnswer: w.en };
    case 'trType': return { t: 'type', img: w.e, q: `"${w.tr}" İngilizce nasıl yazılır?`, a: answers, tr: w.tr };
    case 'listen': return { t: 'listen', q: 'Dinle ve doğru kelimeyi seç.', say: w.en, o: enOpts, a: w.en, tr: w.tr };
  }
}
function wordQuestions(list, n) { return sample(list, n).map(w => wordQuestion(w, list)); }

/* ---------- SORU MOTORU ----------
   Quiz.start({ title, questions | make(), onFinish(correct,total) -> {ok, title, text}, single, auto, noClose, onCancel, onAnswer(ok) })
   Soru tipleri: choice, type, listen, order, dialog, fix                                         */
const Quiz = {
  active: false,
  start(opts) {
    this.opts = opts; this.qs = opts.questions || opts.make(); this.i = 0; this.correct = 0; this.active = true;
    $('#qTitle').textContent = opts.title || '';
    $('#qClose').classList.toggle('hidden', !!opts.noClose);
    $('#qClose').onclick = () => this.cancel();
    $('#quiz').classList.remove('hidden');
    $('#qProg').innerHTML = this.qs.length > 1 ? this.qs.map(() => '<i></i>').join('') : '';
    this.show();
  },
  cancel() { this.hide(); if (this.opts.onCancel) this.opts.onCancel(); },
  hide() { this.active = false; $('#quiz').classList.add('hidden'); try { speechSynthesis.cancel(); } catch (e) { } },
  dots(cls) { const d = $$('#qProg i')[this.i]; if (d) d.className = cls; },
  show() {
    const q = this.q = this.qs[this.i]; this.tries = 0; this.done = false;
    this.dots('on');
    const B = $('#qBody'), F = $('#qFoot'); F.innerHTML = '';
    let h = '';
    if (q.passage) h += `<div class="passage ${q.poster ? 'poster' : ''}">${esc(q.passage)}</div>`;
    if (q.img) h += `<div class="qimg">${q.img}</div>`;
    if (q.lines) h += '<div class="dialog">' + q.lines.map(l => {
      const me = /^you$/i.test(l[1]);
      const txt = esc(l[2]).replace('___', '<span class="blank" id="blank">____</span>');
      return `<div class="bub ${me ? 'me' : ''}"><div class="av">${l[0]}</div><div class="bt"><b>${esc(me ? playerName() : l[1])}</b>${txt}</div></div>`;
    }).join('') + '</div>';
    if (q.t === 'listen') h += `<button class="say-btn huge" id="sayBtn">🔊</button>`;
    h += `<div class="qtext">${esc(q.q || '')}${q.say && q.t !== 'listen' ? ` <button class="say-btn" id="sayBtn">🔊</button>` : ''}</div>`;
    if (q.sub) h += `<div class="qsub">${esc(q.sub)}</div>`;
    h += '<div id="qAns"></div>';
    B.innerHTML = h;
    const sb = $('#sayBtn'); if (sb) sb.onclick = () => Voice.say(q.say);
    if (q.t === 'listen' || (q.say && q.autoSay)) setTimeout(() => Voice.say(q.say), 300);
    else if (q.lines) { const l = q.lines.find(x => !/^you$/i.test(x[1])); if (l && !q.noSpeak) setTimeout(() => Voice.say(l[2].replace('___', '...')), 250); }
    const A = $('#qAns');
    const useInput = q.t === 'type' || (q.t === 'dialog' && q.input);
    if (q.t === 'order') this.renderOrder(A);
    else if (q.t === 'fix') this.renderFix(A);
    else if (useInput) this.renderType(A);
    else this.renderChoice(A);
  },
  renderChoice(A) {
    const q = this.q;
    A.innerHTML = `<div class="opts">${q.o.map(o => `<button class="opt">${esc(o)}</button>`).join('')}</div>`;
    $$('.opt', A).forEach(b => b.onclick = () => {
      if (this.done) return;
      const ok = norm(b.textContent) === norm(q.a);
      if (!ok && this.opts.retry) { Sfx.bad(); b.classList.add('bad'); b.disabled = true; toast('Olmadı, tekrar dene! 🤔'); return; }
      $$('.opt', A).forEach(x => { x.disabled = true; if (norm(x.textContent) === norm(q.a)) x.classList.add('good'); });
      if (!ok) b.classList.add('bad');
      this.fillBlank(q.a);
      this.result(ok);
    });
  },
  renderType(A) {
    const q = this.q, ans = Array.isArray(q.a) ? q.a : [q.a];
    A.innerHTML = `<div class="type-row"><input id="tIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Buraya yaz..."><button class="big-btn blue" id="tGo">Kontrol</button></div>
      <button class="small-btn" id="tHint">💡 İpucu</button><div class="hint-line" id="hintLine"></div>`;
    const inp = $('#tIn'); setTimeout(() => inp.focus(), 50);
    const hintText = lvl => ans[0].split('').map((c, i) => c === ' ' ? '  ' : (i < lvl || c === "'" ? c : '_')).join(' ');
    $('#tHint').onclick = () => { this.hintLvl = (this.hintLvl || 0) + 1; $('#hintLine').textContent = hintText(this.hintLvl); };
    this.hintLvl = 0;
    const go = () => {
      if (this.done) return; const v = norm(inp.value); if (!v) return;
      if (ans.some(a => norm(a) === v)) { inp.style.borderColor = 'var(--green)'; this.fillBlank(ans[0]); this.result(true); }
      else {
        this.tries++;
        if (this.tries < (this.opts.retry ? 99 : 2)) { Sfx.bad(); inp.classList.remove('shake'); void inp.offsetWidth; inp.classList.add('shake'); this.hintLvl = Math.max(this.hintLvl, 1); $('#hintLine').textContent = 'Tekrar dene! ' + hintText(this.hintLvl); inp.select(); }
        else { inp.style.borderColor = 'var(--red)'; inp.disabled = true; this.fillBlank(ans[0]); this.result(false); }
      }
    };
    $('#tGo').onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go(); };
  },
  renderOrder(A) {
    const q = this.q, words = q.a.split(' ');
    let pool = shuffle(words); let guard = 0; while (pool.join(' ') === q.a && guard++ < 10) pool = shuffle(words);
    const picked = [];
    A.innerHTML = `<div class="tiles ans" id="oAns"></div><div class="tiles" id="oPool"></div><button class="big-btn blue" id="oGo" style="margin-top:8px">Kontrol</button>`;
    const draw = () => {
      $('#oAns').innerHTML = picked.map((w, i) => `<button class="tile" data-i="${i}">${esc(w)}</button>`).join('') + (picked.length === words.length ? `<span style="font-size:24px;font-weight:800;align-self:center">${q.punct || ''}</span>` : '');
      $('#oPool').innerHTML = pool.map((w, i) => `<button class="tile" data-i="${i}">${esc(w)}</button>`).join('');
      $$('#oAns .tile').forEach(b => b.onclick = () => { if (this.done) return; Sfx.click(); pool.push(picked.splice(+b.dataset.i, 1)[0]); draw(); });
      $$('#oPool .tile').forEach(b => b.onclick = () => { if (this.done) return; Sfx.click(); picked.push(pool.splice(+b.dataset.i, 1)[0]); draw(); });
    };
    draw();
    $('#oGo').onclick = () => {
      if (this.done || picked.length < words.length) { toast('Önce bütün kelimeleri kullan!'); return; }
      const ok = picked.join(' ') === q.a;
      if (!ok && this.tries < 1) { this.tries++; Sfx.bad(); toast('Tekrar dene! İpucu: cümle "' + words[0] + '" ile başlıyor.'); return; }
      this.result(ok, ok ? null : q.a + (q.punct || ''));
    };
  },
  renderFix(A) {
    const q = this.q, words = q.sentence.split(' ');
    A.innerHTML = `<div class="qsub">1) Yanlış kelimeye tıkla.</div><div class="fix-sent">${words.map((w, i) => `<button data-i="${i}">${esc(w)}</button>`).join('')}</div><div id="fixStep"></div>`;
    $$('.fix-sent button', A).forEach(b => b.onclick = () => {
      if (this.done || this.fixPicked) return;
      const w = norm(b.textContent);
      if (w === norm(q.wrong)) {
        Sfx.good(); b.classList.add('picked'); this.fixPicked = true;
        $('#fixStep').innerHTML = `<div class="qsub">2) Doğrusunu yaz:</div><div class="type-row"><input id="tIn" autocomplete="off" spellcheck="false"><button class="big-btn blue" id="tGo">Kontrol</button></div>`;
        const inp = $('#tIn'); inp.focus();
        const go = () => {
          if (this.done) return; const v = norm(inp.value); if (!v) return;
          if (q.a.some(a => norm(a) === v)) this.result(true);
          else { this.tries++; if (this.tries < (this.opts.retry ? 99 : 2)) { Sfx.bad(); inp.classList.remove('shake'); void inp.offsetWidth; inp.classList.add('shake'); toast('Tekrar dene!'); } else this.result(false); }
        };
        $('#tGo').onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go(); };
      } else { Sfx.bad(); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); this.fixMiss = (this.fixMiss || 0) + 1; if (this.fixMiss >= 2) toast('İpucu: fiile (yüklem) bak!'); }
    });
    this.fixPicked = false; this.fixMiss = 0;
  },
  fillBlank(v) { const b = $('#blank'); if (b) b.textContent = Array.isArray(v) ? v[0] : v; },
  result(ok, shown) {
    this.done = true; const q = this.q;
    if (ok) { this.correct++; Sfx.good(); addStars(1); this.dots('ok'); }
    else { Sfx.bad(); this.dots('no'); }
    const ans = shown || (Array.isArray(q.a) ? q.a[0] : q.a);
    const speakText = q.sayAnswer || (q.t === 'order' ? q.a : (q.lines ? null : ans));
    if (q.lines) { const bl = q.lines.find(l => l[2].includes('___')) || q.lines[q.lines.length - 1]; setTimeout(() => Voice.say(bl[2].replace('___', ans)), 200); }
    else if (speakText && /^[a-z' .?!-]+$/i.test(speakText)) setTimeout(() => Voice.say(speakText), 200);
    const praise = pick(['Harika! ⭐', 'Süper! ⭐', 'Mükemmel! ⭐', 'Aferin! ⭐', 'Great job! ⭐', 'Well done! ⭐']);
    $('#qFoot').innerHTML = `<div class="fb ${ok ? 'good' : 'bad'}">${ok ? praise : 'Olmadı 😅'}<small>${ok ? '' : 'Doğru cevap: <b>' + esc(ans) + '</b>'}${q.tr ? ' (' + esc(q.tr) + ')' : ''}</small></div>` +
      (this.opts.auto ? '' : `<button class="big-btn" id="qNext">${this.i < this.qs.length - 1 ? 'Devam ➜' : 'Bitir ✔'}</button>`);
    if (this.opts.onAnswer) this.opts.onAnswer(ok);
    if (this.opts.auto) setTimeout(() => this.next(), ok ? 1300 : 2300);
    else { const n = $('#qNext'); n.onclick = () => this.next(); setTimeout(() => n.focus(), 30); }
  },
  next() {
    if (!this.active) return;
    this.i++;
    if (this.i < this.qs.length) { this.show(); return; }
    const total = this.qs.length, correct = this.correct;
    if (this.opts.single || !this.opts.onFinish) { this.hide(); if (this.opts.onFinish) this.opts.onFinish(correct, total); return; }
    const r = this.opts.onFinish(correct, total) || {};
    $('#qProg').innerHTML = '';
    $('#qBody').innerHTML = `<div class="result"><div class="rbig">${r.ok ? (r.icon || '🎉') : '💪'}</div><h2>${esc(r.title || (correct + ' / ' + total))}</h2><p>${r.text || ''}</p><p><b>${correct} / ${total}</b> doğru · +${correct} ⭐</p><div class="btns" id="rBtns"></div></div>`;
    $('#qFoot').innerHTML = '';
    if (r.ok) Sfx.win();
    const btns = $('#rBtns');
    if (!r.ok && this.opts.make) { const b = document.createElement('button'); b.className = 'big-btn orange'; b.textContent = '🔁 Tekrar dene'; b.onclick = () => this.start(this.opts); btns.appendChild(b); }
    const b2 = document.createElement('button'); b2.className = 'big-btn'; b2.textContent = r.button || 'Tamam'; b2.onclick = () => { this.hide(); if (r.after) r.after(); }; btns.appendChild(b2);
  }
};

/* ---------- BAYRAKLAR (Windows'ta bayrak emojisi görünmediği için çizim) ---------- */
function flagHTML(id, big) {
  const c = 'flag' + (big ? ' big' : '');
  const S = s => `<span class="${c}" style="${s}"></span>`;
  switch (id) {
    case 'france': return S('background:linear-gradient(90deg,#0055a4 33%,#fff 33% 66%,#ef4135 66%)');
    case 'italy': return S('background:linear-gradient(90deg,#009246 33%,#fff 33% 66%,#ce2b37 66%)');
    case 'japan': return S('background:radial-gradient(circle,#bc002d 28%,#fff 29%)');
    case 'egypt': return S('background:linear-gradient(#ce1126 33%,#fff 33% 66%,#000 66%)');
    case 'turkey': return `<span class="${c}" style="background:#e30a17;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:${big ? 40 : 18}px;line-height:1">☾<span style="font-size:.5em">★</span></span>`;
    case 'usa': return S('background:linear-gradient(90deg,#3c3b6e 40%,transparent 40%) top/100% 54% no-repeat,repeating-linear-gradient(#b22234 0 7.7%,#fff 7.7% 15.4%)');
    case 'uk': return S('background:linear-gradient(90deg,transparent 42%,#c8102e 42% 58%,transparent 58%),linear-gradient(transparent 38%,#c8102e 38% 62%,transparent 62%),linear-gradient(90deg,transparent 36%,#fff 36% 64%,transparent 64%),linear-gradient(transparent 30%,#fff 30% 70%,transparent 70%),#012169');
    case 'brazil': return `<span class="${c}" style="background:#009c3b;display:inline-flex;align-items:center;justify-content:center"><span style="width:62%;height:62%;background:#ffdf00;transform:rotate(45deg) scaleY(.7);display:flex;align-items:center;justify-content:center"><span style="width:55%;height:78%;border-radius:50%;background:#002776;transform:scaleY(1.4)"></span></span></span>`;
  }
  return S('background:#ccc');
}
