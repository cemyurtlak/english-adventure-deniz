/* =========================================================
   BÖLÜM 2 — ESCAPE THE ROOM
   Mektup oku → gizli kelimeyi bul → yanlış kelimeyi düzelt → bilmeceyi çöz
   Her bulmaca renkli bir RAKAM verir. Rakamlarla şifreyi oluştur, kapıyı aç!
   ========================================================= */
const Escape = {
  COLORS: { red: ['🔴', '#ff5a5f', 0xff5a5f], blue: ['🔵', '#3a7bfd', 0x3a7bfd], green: ['🟢', '#2fbf71', 0x2fbf71], yellow: ['🟡', '#ffc93c', 0xffc93c] },
  enter() {
    this.roomIndex = State.escape.solved % DATA.rooms.length;
    this.build();
  },
  build() {
    if (this.scene) disposeScene(this.scene);
    const R = this.room = DATA.rooms[this.roomIndex];
    const S = this.scene = new THREE.Scene(); S.background = new THREE.Color(0x111122);
    this.camera = this.camera || new THREE.PerspectiveCamera(55, innerWidth / innerHeight, .1, 100);
    this.camera.position.set(0, 3.6, 9.5); this.t = 0; this.effects = []; this.doorOpen = 0; this.escaped = false;
    this.mouse = new THREE.Vector2(); this.ray = new THREE.Raycaster(); this.hover = null;

    // Bulmaca rakamları ve kapı renk sırası
    this.puzzles = {
      red: { name: 'Letter', tr: 'Mektup', solved: false, digit: 1 + Math.floor(Math.random() * 9) },
      blue: { name: 'Poster', tr: 'Gizli kelime', solved: false, digit: 1 + Math.floor(Math.random() * 9) },
      green: { name: 'Board', tr: 'Yanlış kelime', solved: false, digit: 1 + Math.floor(Math.random() * 9) },
      yellow: { name: 'Chest', tr: 'Bilmece', solved: false, digit: 1 + Math.floor(Math.random() * 9) }
    };
    this.order = shuffle(Object.keys(this.puzzles));

    // Işık
    S.add(new THREE.HemisphereLight(0xffffff, 0x444466, .55));
    const lamp = new THREE.PointLight(0xfff0d0, 1.1, 30); lamp.position.set(0, 6.5, 2); lamp.castShadow = true; S.add(lamp);
    S.add(mesh(new THREE.SphereGeometry(.35, 12, 10), new THREE.MeshBasicMaterial({ color: 0xfff6d8 }), 0, 6.7, 2, false));

    // Oda
    const W = 14, D = 12, H = 7.5;
    const wallM = mat(R.wall), floorM = mat(0x9b6b43);
    const floor = mesh(new THREE.PlaneGeometry(W, D + 6), floorM, 0, 0, 0, false); floor.rotation.x = -Math.PI / 2; S.add(floor);
    for (let i = -6; i <= 6; i += 1.2) S.add(mesh(new THREE.BoxGeometry(.04, .01, D + 6), mat(0x7f5634), i, .005, 0, false));
    const back = mesh(new THREE.PlaneGeometry(W, H), wallM, 0, H / 2, -D / 2, false); S.add(back);
    const left = mesh(new THREE.PlaneGeometry(D + 6, H), wallM, -W / 2, H / 2, 0, false); left.rotation.y = Math.PI / 2; S.add(left);
    const right = mesh(new THREE.PlaneGeometry(D + 6, H), wallM, W / 2, H / 2, 0, false); right.rotation.y = -Math.PI / 2; S.add(right);
    const ceil = mesh(new THREE.PlaneGeometry(W, D + 6), mat(0xe8e4da), 0, H, 0, false); ceil.rotation.x = Math.PI / 2; S.add(ceil);
    const rug = mesh(new THREE.CircleGeometry(2.6, 32), mat(0xc0504d), 0, .02, 1, false); rug.rotation.x = -Math.PI / 2; S.add(rug);
    const title = makeSprite('🔐 ' + R.name, { w: 900, scale: .8, bg: '#1d2340', color: '#ffffff' }); title.position.set(0, 6.6, -5.9); S.add(title);

    this.clickables = [];
    const addClick = (obj, id) => { obj.traverse(o => { o.userData.pz = id; }); this.clickables.push(obj); };

    // 🔴 Masa + mektup
    const desk = new THREE.Group(); desk.position.set(-4, 0, 1.6);
    desk.add(mesh(new THREE.BoxGeometry(3, .2, 1.8), mat(0x8b5a2b), 0, 1.6, 0));
    [[-1.3, -.7], [1.3, -.7], [-1.3, .7], [1.3, .7]].forEach(([x, z]) => desk.add(mesh(new THREE.BoxGeometry(.15, 1.6, .15), mat(0x6b4423), x, .8, z)));
    const env = new THREE.Group(); env.position.set(0, 1.75, 0);
    env.add(mesh(new THREE.BoxGeometry(1.2, .06, .8), mat(0xfffaf0)));
    const flap = mesh(new THREE.ConeGeometry(.6, .45, 3), mat(0xf3ead8), 0, .04, -.15); flap.rotation.x = -Math.PI / 2; flap.rotation.y = Math.PI; flap.scale.set(1, 1, .05); env.add(flap);
    env.add(mesh(new THREE.CylinderGeometry(.1, .1, .04, 12), mat(0xff3b3b), 0, .06, .05));
    desk.add(env); S.add(desk); addClick(desk, 'red'); this.letterObj = env;

    // 🔵 Duvar posteri (sol duvar)
    const poster = new THREE.Group(); poster.position.set(-6.9, 3.8, -1.5); poster.rotation.y = Math.PI / 2;
    poster.add(mesh(new THREE.BoxGeometry(3.2, 3.8, .08), mat(0xffffff)));
    const pt = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 3.5), new THREE.MeshBasicMaterial({ map: textTexture(['📜 POEM', ...R.hidden.lines.split('\n')], { w: 512, h: 600, bg: '#eaf3ff', size: 46 }) }));
    pt.position.z = .05; poster.add(pt); S.add(poster); addClick(poster, 'blue');

    // 🟢 Kara tahta (sağ duvar)
    const board = new THREE.Group(); board.position.set(6.9, 3.6, -1.5); board.rotation.y = -Math.PI / 2;
    board.add(mesh(new THREE.BoxGeometry(4.4, 2.8, .12), mat(0x7a5230)));
    const bt = new THREE.Mesh(new THREE.PlaneGeometry(4, 2.4), new THREE.MeshBasicMaterial({ map: textTexture(['✏️ Fix me!', R.fix.sentence], { w: 768, h: 460, bg: '#1f5a3a', color: '#ffffff', size: 64, r: 4 }) }));
    bt.position.z = .07; board.add(bt); S.add(board); addClick(board, 'green');

    // 🟡 Hazine sandığı
    const chest = new THREE.Group(); chest.position.set(4, 0, 2.2); chest.rotation.y = -.5;
    chest.add(mesh(new THREE.BoxGeometry(2, 1.1, 1.2), mat(0x9c6b30), 0, .55, 0));
    const lid = mesh(new THREE.CylinderGeometry(.6, .6, 2, 16, 1, false, 0, Math.PI), mat(0xb07a3a), 0, 1.1, 0); lid.rotation.z = Math.PI / 2; lid.rotation.y = Math.PI / 2; lid.rotation.x = Math.PI / 2;
    const lidG = new THREE.Group(); lidG.add(lid); chest.add(lidG); lid.rotation.set(0, 0, Math.PI / 2);
    chest.add(mesh(new THREE.BoxGeometry(.3, .4, .1), mat(0xffd34d, { metalness: .8, roughness: .3 }), 0, .9, .62));
    S.add(chest); addClick(chest, 'yellow');

    // 🚪 Kapı + tuş takımı
    const doorG = new THREE.Group(); doorG.position.set(-1.1, 0, -5.95);
    const door = mesh(new THREE.BoxGeometry(2.2, 4.4, .15), mat(0x6b3f1f), 1.1, 2.2, 0); doorG.add(door);
    doorG.add(mesh(new THREE.SphereGeometry(.14, 10, 8), mat(0xffd34d, { metalness: .8, roughness: .3 }), 1.9, 2.1, .15));
    const frame = mesh(new THREE.BoxGeometry(2.6, 4.7, .1), mat(0x3a2614), 0, 2.35, -5.99, false); S.add(frame);
    const light = mesh(new THREE.PlaneGeometry(2.2, 4.4), new THREE.MeshBasicMaterial({ color: 0xfff6c8 }), 0, 2.2, -5.98, false); S.add(light);
    S.add(doorG); this.doorG = doorG;
    const pad = new THREE.Group(); pad.position.set(1.9, 2.4, -5.9);
    pad.add(mesh(new THREE.BoxGeometry(.7, 1, .1), mat(0x333344)));
    this.padLight = mesh(new THREE.SphereGeometry(.08, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff3333 }), 0, .35, .07); pad.add(this.padLight);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) pad.add(mesh(new THREE.BoxGeometry(.14, .14, .05), mat(0xcccccc), (c - 1) * .2, .1 - r * .2, .06));
    S.add(pad);
    addClick(doorG, 'door'); addClick(pad, 'door');
    const note = makeSprite(['EXIT CODE', this.order.map(c => this.COLORS[c][0]).join(' ')], { w: 512, h: 200, scale: .9, bg: '#fffbe8' }); note.position.set(0, 5.1, -5.85); S.add(note);

    // Süslemeler: kitaplık, saksı, pencere
    const shelf = new THREE.Group(); shelf.position.set(-4.6, 0, -5.4);
    shelf.add(mesh(new THREE.BoxGeometry(2.6, 4, .8), mat(0x6b4423), 0, 2, 0));
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) shelf.add(mesh(new THREE.BoxGeometry(.28, .8, .5), mat(pick([0xff5a5f, 0x3a7bfd, 0x2fbf71, 0xffc93c, 0x8e5cf7])), -1 + i * .38, .8 + r * 1.2, .2));
    S.add(shelf);
    const plant = new THREE.Group(); plant.position.set(4.6, 0, -4.8);
    plant.add(mesh(new THREE.CylinderGeometry(.5, .4, .9, 12), mat(0xd9693a), 0, .45, 0));
    plant.add(mesh(new THREE.SphereGeometry(.9, 10, 8), mat(0x3fae4a), 0, 1.6, 0)); S.add(plant);
    const win = mesh(new THREE.PlaneGeometry(2.4, 1.8), new THREE.MeshBasicMaterial({ color: 0x9fd8ff }), 4.4, 4.4, -5.97, false); S.add(win);
    S.add(mesh(new THREE.BoxGeometry(2.6, .12, .1), mat(0xffffff), 4.4, 4.4, -5.95, false));
    S.add(mesh(new THREE.BoxGeometry(.12, 1.9, .1), mat(0xffffff), 4.4, 4.4, -5.95, false));

    // Soru işareti işaretçileri
    this.markers = {};
    const mpos = { red: [-4, 3.1, 1.6], blue: [-6.3, 6.1, -1.5], green: [6.3, 5.5, -1.5], yellow: [4, 2.4, 2.2] };
    for (const c in mpos) { const sp = makeSprite('?', { w: 128, h: 128, scale: .7, bg: this.COLORS[c][1], color: '#fff', r: 64 }); sp.position.set(...mpos[c]); S.add(sp); this.markers[c] = sp; }

    this.buildHUD();
    this.onMove = e => { this.mouse.x = (e.clientX / innerWidth) * 2 - 1; this.mouse.y = -(e.clientY / innerHeight) * 2 + 1; };
    this.onDown = e => { if (uiBusy() || e.target.id !== 'stage') return; this.onMove(e); const id = this.pickAt(); if (id) this.openPuzzle(id); };
    addEventListener('pointermove', this.onMove); addEventListener('pointerdown', this.onDown);
    Modal.open(`<div style="font-size:80px">🔐</div><h2>${esc(R.name)}</h2><p>Kapı kilitli! Odadaki <b>4 renkli eşyaya</b> tıkla ve bulmacaları çöz.</p>
      <p>Her bulmaca sana bir <b>rakam</b> verir. Kapının üstündeki renk sırasıyla şifreyi gir ve kaç!</p>
      <div class="colors">🔴 ✉️ &nbsp; 🔵 📜 &nbsp; 🟢 ✏️ &nbsp; 🟡 💰</div>
      <div class="btns"><button class="big-btn purple" onclick="Modal.close()">Let's go! ▶</button></div>`);
  },
  exit() { removeEventListener('pointermove', this.onMove); removeEventListener('pointerdown', this.onDown); document.body.style.cursor = ''; this.scene && disposeScene(this.scene); this.scene = null; },

  buildHUD() {
    $('#hud').innerHTML = `<div class="hud-box slots" id="slots"></div>
      <div class="hud-box hint-box" style="top:auto;bottom:12px">🖱️ Eşyalara tıkla! <br><small>Oda ${this.roomIndex + 1} / ${DATA.rooms.length} · Kaçılan oda: ${State.escape.solved}</small></div>`;
    this.updateSlots();
  },
  updateSlots() {
    $('#slots').innerHTML = '<span>🔑</span>' + Object.keys(this.puzzles).map(c => {
      const p = this.puzzles[c]; return `<div class="slot ${p.solved ? '' : 'empty'}" style="background:${this.COLORS[c][1]}" title="${p.tr}">${p.solved ? p.digit : '?'}</div>`;
    }).join('');
  },
  pickAt() {
    this.ray.setFromCamera(this.mouse, this.camera);
    const hit = this.ray.intersectObjects(this.clickables, true)[0];
    return hit ? hit.object.userData.pz : null;
  },
  question(id) {
    const R = this.room;
    if (id === 'red') return { t: 'choice', passage: R.letter.text, q: R.letter.q, o: shuffle(R.letter.o), a: R.letter.a, noSpeak: true };
    if (id === 'blue') return { t: 'type', passage: R.hidden.lines, poster: true, q: 'Find the hidden word! (Gizli kelimeyi bul)', sub: R.hidden.hint, a: [R.hidden.a] };
    if (id === 'green') return { t: 'fix', q: 'Find the wrong word and fix it!', sub: 'Cümlede bir kelime yanlış.', sentence: R.fix.sentence, wrong: R.fix.wrong, a: R.fix.a };
    if (id === 'yellow') return { t: 'choice', img: R.riddle.img, q: R.riddle.q, sub: 'Bilmece! Cevabı bul.', o: shuffle(R.riddle.o), a: R.riddle.a, say: R.riddle.q };
  },
  openPuzzle(id) {
    Sfx.click();
    if (id === 'door') return this.openDoor();
    const p = this.puzzles[id];
    if (p.solved) { toast(`${this.COLORS[id][0]} Bu bulmacayı çözdün! Rakamın: <b>${p.digit}</b>`); return; }
    const titles = { red: '✉️ Read the letter', blue: '📜 Hidden word', green: '✏️ Fix the sentence', yellow: '💰 Riddle' };
    Quiz.start({
      title: this.COLORS[id][0] + ' ' + titles[id], questions: [this.question(id)], single: true, retry: true,
      onFinish: ok => { if (ok) this.solve(id); }
    });
  },
  solve(id) {
    const p = this.puzzles[id]; p.solved = true;
    const sp = this.markers[id]; const pos = sp.position.clone(); this.scene.remove(sp);
    const ns = makeSprite(String(p.digit), { w: 128, h: 128, scale: .9, bg: this.COLORS[id][1], color: '#fff', r: 64 }); ns.position.copy(pos); this.scene.add(ns); this.markers[id] = ns;
    this.effects.push(confetti(this.scene, pos, 40));
    this.updateSlots();
    Modal.open(`<div style="font-size:70px">${this.COLORS[id][0]}</div><h2>You found a number!</h2><div class="code-show"><span>${p.digit}</span></div><p>Bu rakamı unutma (yukarıda da yazıyor).</p><div class="btns"><button class="big-btn" onclick="Modal.close()">OK</button></div>`);
    Voice.say('Number ' + p.digit);
    if (Object.values(this.puzzles).every(x => x.solved)) setTimeout(() => toast('🚪 Bütün rakamları buldun! Şimdi kapıya tıkla!', 3500), 800);
  },
  openDoor() {
    if (this.escaped) return;
    const left = Object.values(this.puzzles).filter(p => !p.solved).length;
    if (left) { toast(`🔒 Kapı kilitli! Önce ${left} bulmaca daha çöz.`); Sfx.bad(); return; }
    let code = '';
    const right = this.order.map(c => this.puzzles[c].digit).join('');
    const card = Modal.open(`<h2>🔐 Enter the code</h2><p>Kapının üstündeki sıraya bak:</p><div class="colors">${this.order.map(c => this.COLORS[c][0]).join(' ➜ ')}</div>
      <div class="code-show" id="codeShow"></div>
      <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-n="${n}">${n}</button>`).join('')}<button data-n="del">⌫</button><button data-n="0">0</button><button data-n="x">✕</button></div>`);
    const draw = () => { $('#codeShow').innerHTML = [0, 1, 2, 3].map(i => `<span>${code[i] || ''}</span>`).join(''); };
    draw();
    $$('.keypad button', card).forEach(b => b.onclick = () => {
      const n = b.dataset.n; Sfx.click();
      if (n === 'x') return Modal.close();
      if (n === 'del') code = code.slice(0, -1); else if (code.length < 4) code += n;
      draw();
      if (code.length === 4) {
        if (code === right) { setTimeout(() => { Modal.close(); this.escape(); }, 300); }
        else { Sfx.bad(); const cs = $('#codeShow'); cs.classList.add('shake'); setTimeout(() => { code = ''; draw(); cs.classList.remove('shake'); }, 500); toast('Yanlış şifre! Renk sırasına dikkat et.'); }
      }
    });
  },
  escape() {
    this.escaped = true; this.padLight.material.color.setHex(0x33ff66); Sfx.win();
    State.escape.solved++; saveState(); addStars(3);
    this.effects.push(confetti(this.scene, new THREE.Vector3(0, 3, -4), 150));
    setTimeout(() => {
      Modal.open(`<div style="font-size:90px">🏃‍♂️🚪</div><h2>You escaped!</h2><p>Harika! <b>${esc(this.room.name)}</b> odasından kaçtın. +3 ⭐</p>
        <div class="btns"><button class="big-btn gray" id="eHome">Ana menü</button><button class="big-btn purple" id="eNext">Next room ➜</button></div>`);
      $('#eHome').onclick = () => { Modal.close(); Main.home(); };
      $('#eNext').onclick = () => { Modal.close(); this.roomIndex = (this.roomIndex + 1) % DATA.rooms.length; this.exit(); this.build(); };
    }, 1800);
  },
  update(dt) {
    this.t += dt;
    // Kamera hafif bakınma
    const tx = this.mouse.x * 1.2, ty = 3.6 + this.mouse.y * .5;
    this.camera.position.x += (tx - this.camera.position.x) * dt * 3; this.camera.position.y += (ty - this.camera.position.y) * dt * 3;
    this.camera.lookAt(0, 2.8, -2);
    for (const c in this.markers) this.markers[c].position.y += Math.sin(this.t * 3 + c.length) * .004;
    // Üzerine gelince imleç
    if (!uiBusy()) { const id = this.pickAt(); if (id !== this.hover) { this.hover = id; document.body.style.cursor = id ? 'pointer' : ''; } }
    if (this.escaped && this.doorOpen < 1) { this.doorOpen = Math.min(1, this.doorOpen + dt * .7); this.doorG.rotation.y = -this.doorOpen * 1.7; }
    this.effects = this.effects.filter(f => f(dt));
  }
};
