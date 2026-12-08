/* =========================================================
   BÖLÜM 1 — ENGLISH CITY
   Haritada dolaş, binaya gir, soruları bil, binayı AÇ!
   ========================================================= */
const City = {
  enter() {
    const S = this.scene = new THREE.Scene();
    S.background = new THREE.Color(0x9fd8ff); S.fog = new THREE.Fog(0x9fd8ff, 60, 120);
    this.camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, .1, 300);
    this.keys = {}; this.effects = []; this.near = null; this.t = 0;

    // Işık
    S.add(new THREE.HemisphereLight(0xffffff, 0x88aa66, .75));
    const sun = new THREE.DirectionalLight(0xffffff, .85); sun.position.set(30, 50, 20); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -50, right: 50, top: 50, bottom: -50, far: 150 });
    S.add(sun);

    // Zemin, yollar
    const ground = mesh(new THREE.PlaneGeometry(120, 120), mat(0x7ccf6a), 0, 0, 0, false); ground.rotation.x = -Math.PI / 2; S.add(ground);
    const roadM = mat(0x55596b), lineM = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const r1 = mesh(new THREE.PlaneGeometry(90, 6), roadM, 0, .02, 0, false); r1.rotation.x = -Math.PI / 2; S.add(r1);
    const r2 = mesh(new THREE.PlaneGeometry(6, 90), roadM, 0, .021, 0, false); r2.rotation.x = -Math.PI / 2; S.add(r2);
    for (let i = -42; i <= 42; i += 4) {
      if (Math.abs(i) < 5) continue;
      const a = mesh(new THREE.PlaneGeometry(1.6, .2), lineM, i, .03, 0, false); a.rotation.x = -Math.PI / 2; S.add(a);
      const b = mesh(new THREE.PlaneGeometry(.2, 1.6), lineM, 0, .03, i, false); b.rotation.x = -Math.PI / 2; S.add(b);
    }
    // Kaldırımlar
    const walkM = mat(0xd9d3c3);
    [[0, 4.2, 90, 2.4], [0, -4.2, 90, 2.4], [4.2, 0, 2.4, 90], [-4.2, 0, 2.4, 90]].forEach(([x, z, w, d]) => {
      const p = mesh(new THREE.PlaneGeometry(w, d), walkM, x, .015, z, false); p.rotation.x = -Math.PI / 2; S.add(p);
    });

    // Meydan çeşmesi
    const f = new THREE.Group(); f.position.set(0, 0, 0);
    f.add(mesh(new THREE.CylinderGeometry(2.6, 2.8, .7, 24), mat(0xcfc8b8), 0, .35, 0));
    f.add(mesh(new THREE.CylinderGeometry(2.2, 2.2, .1, 24), mat(0x4fb3ff, { roughness: .2 }), 0, .72, 0));
    f.add(mesh(new THREE.CylinderGeometry(.3, .4, 1.8, 12), mat(0xcfc8b8), 0, 1.4, 0));
    this.water = mesh(new THREE.SphereGeometry(.6, 16, 12), mat(0x8fd3ff, { transparent: true, opacity: .8 }), 0, 2.5, 0); f.add(this.water);
    S.add(f);
    const welcome = makeSprite('🏙️ English City', { w: 760, scale: 1.4, bg: '#ffffff', border: '#3a7bfd' }); welcome.position.set(0, 4.6, 0); S.add(welcome);

    // Binalar
    this.buildings = {};
    const spots = { bakery: [-16, -15, 1], hospital: [16, -15, 1], cinema: [-16, 15, -1], restaurant: [16, 15, -1] };
    for (const k in spots) this.buildings[k] = this.makeBuilding(k, ...spots[k]);

    // Ağaçlar
    for (let i = 0; i < 70; i++) {
      const x = rand(-50, 50), z = rand(-50, 50);
      if (Math.abs(x) < 7 || Math.abs(z) < 7) continue;
      if (Object.values(this.buildings).some(b => Math.abs(x - b.x) < 8 && Math.abs(z - b.z) < 7.5)) continue;
      S.add(this.makeTree(x, z));
    }
    // Banklar ve lambalar
    [[-8, 5.8], [8, 5.8], [-8, -5.8], [8, -5.8]].forEach(([x, z]) => S.add(this.makeLamp(x, z)));

    // Arabalar
    this.cars = [this.makeCar(0xff5a5f, 'x', 1.5, 1), this.makeCar(0xffc93c, 'x', -1.5, -1), this.makeCar(0x3a7bfd, 'z', -1.5, 1)];
    this.cars.forEach((c, i) => { c.userData.p = i * 25 - 30; S.add(c); });

    // Bulutlar
    this.clouds = [];
    for (let i = 0; i < 8; i++) {
      const c = new THREE.Group(); const cm = mat(0xffffff, { roughness: 1 });
      for (let j = 0; j < 4; j++) c.add(mesh(new THREE.SphereGeometry(rand(1.5, 2.5), 10, 8), cm, j * 2 - 3, rand(-.5, .5), rand(-1, 1), false));
      c.position.set(rand(-60, 60), rand(22, 30), rand(-60, 60)); this.clouds.push(c); S.add(c);
    }

    // Oyuncu
    this.player = makeCharacter(0x3a7bfd, { hair: 0x3b2314 });
    this.player.position.set(0, 0, 8); S.add(this.player);
    this.nameTag = makeSprite(playerName(), { scale: .7, w: 384, h: 96, bg: '#ffffff' }); this.nameTag.position.set(0, 3.1, 0); this.player.add(this.nameTag);
    this.camera.position.set(0, 14, 24);

    this.buildHUD();
    this.onKey = e => {
      const down = e.type === 'keydown';
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key) && !uiBusy() && document.activeElement.tagName !== 'INPUT') e.preventDefault();
      this.keys[e.key.toLowerCase()] = down;
      if (down && (e.key === 'e' || e.key === 'E' || e.key === 'Enter') && this.near && !uiBusy() && document.activeElement.tagName !== 'INPUT') this.enterBuilding(this.near);
    };
    addEventListener('keydown', this.onKey); addEventListener('keyup', this.onKey);
    setTimeout(() => toast('Ok tuşları / WASD ile yürü. Kapıya gelince <b>E</b> tuşuna bas!', 4000), 400);
  },
  exit() { removeEventListener('keydown', this.onKey); removeEventListener('keyup', this.onKey); },

  makeBuilding(key, x, z, face) {
    const info = DATA.buildings[key], S = this.scene, g = new THREE.Group();
    const W = 11, H = 7, D = 8;
    const bodyM = mat(0xa4a4a8);
    g.add(mesh(new THREE.BoxGeometry(W, H, D), bodyM, 0, H / 2, 0));
    const roofM = mat(0x8a8a90);
    if (key === 'cinema') { g.add(mesh(new THREE.BoxGeometry(W + .6, 1, D + .6), roofM, 0, H + .5, 0)); }
    else if (key === 'hospital') { g.add(mesh(new THREE.BoxGeometry(W + .4, .6, D + .4), roofM, 0, H + .3, 0)); g.add(mesh(new THREE.BoxGeometry(4, 3, 4), bodyM, 0, H + 1.5, 0)); }
    else { const roof = mesh(new THREE.ConeGeometry(W * .78, 3.5, 4), roofM, 0, H + 1.75, 0); roof.rotation.y = Math.PI / 4; roof.scale.z = D / W; g.add(roof); }
    // Kapı
    const door = mesh(new THREE.BoxGeometry(2.4, 3.4, .3), mat(0x5a3a22), 0, 1.7, D / 2 + .05); g.add(door);
    // Pencereler
    const winM = mat(0x445566, { emissive: 0x000000 });
    [-3.6, 3.6].forEach(wx => { g.add(mesh(new THREE.BoxGeometry(2.2, 1.8, .2), winM, wx, 2.4, D / 2 + .05)); g.add(mesh(new THREE.BoxGeometry(2.2, 1.8, .2), winM, wx, 5.2, D / 2 + .05)); });
    g.add(mesh(new THREE.BoxGeometry(2.2, 1.3, .2), winM, 0, 5.5, D / 2 + .05));
    // Kapalı tahtaları
    const boards = new THREE.Group(); const bm = mat(0xb07a45);
    const b1 = mesh(new THREE.BoxGeometry(3.2, .35, .2), bm, 0, 1.8, D / 2 + .25); b1.rotation.z = .6;
    const b2 = mesh(new THREE.BoxGeometry(3.2, .35, .2), bm, 0, 1.8, D / 2 + .25); b2.rotation.z = -.6;
    boards.add(b1, b2); g.add(boards);
    // Tabela
    const signM = new THREE.MeshBasicMaterial({ map: textTexture(info.icon + ' ' + info.name, { bg: '#ffffff', border: '#' + info.color.toString(16).padStart(6, '0') }) });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.5), signM); sign.position.set(0, 3.95, D / 2 + .2); g.add(sign);
    // Durum yazısı
    const status = makeSprite('🔒 CLOSED', { scale: 1.1, bg: '#ff5a5f', color: '#ffffff' });
    status.position.set(0, H + 4.4, 0); g.add(status);
    // Hastane haçı
    if (key === 'hospital') { const cm = mat(0xff3b3b); const c1 = mesh(new THREE.BoxGeometry(2.4, .7, .2), cm, 0, H + 1.6, 2.05); const c2 = mesh(new THREE.BoxGeometry(.7, 2.4, .2), cm, 0, H + 1.6, 2.05); g.add(c1, c2); }
    // Sinema ışıkları
    const bulbs = [];
    if (key === 'cinema') for (let i = -5; i <= 5; i++) { const b = mesh(new THREE.SphereGeometry(.15, 8, 8), new THREE.MeshBasicMaterial({ color: 0x777777 }), i, H + .5, D / 2 + .35, false); bulbs.push(b); g.add(b); }
    // Tente (açılınca)
    const awning = mesh(new THREE.BoxGeometry(W - 1, .2, 2), mat(info.color), 0, 3.4, D / 2 + 1); awning.rotation.x = .25; awning.visible = false; g.add(awning);
    // Masalar (restoran) / tezgah (fırın)
    g.position.set(x, 0, z); if (face < 0) g.rotation.y = Math.PI; S.add(g); g.updateMatrixWorld(true);
    const doorPos = new THREE.Vector3(0, 0, D / 2 + 1.8); g.localToWorld(doorPos);
    const b = { key, info, g, x, z, W, D, bodyM, roofM, winM, boards, status, awning, bulbs, doorPos };
    if (State.city[key]) this.setOpen(b, false);
    return b;
  },
  setOpen(b, celebrate) {
    b.bodyM.color.setHex(b.info.color); b.roofM.color.setHex(new THREE.Color(b.info.color).multiplyScalar(.7).getHex());
    b.winM.color.setHex(0xfff3b0); b.winM.emissive.setHex(0x665500);
    b.boards.visible = false; b.awning.visible = true;
    b.g.remove(b.status); b.status.material.map.dispose();
    b.status = makeSprite('✅ OPEN', { scale: 1.1, bg: '#2fbf71', color: '#ffffff' }); b.status.position.set(0, 11.4, 0); b.g.add(b.status);
    b.bulbs.forEach(x => x.material.color.setHex(0xffe066));
    if (celebrate) { this.effects.push(confetti(this.scene, b.doorPos.clone().setY(4), 120)); Sfx.win(); }
  },
  makeTree(x, z) {
    const g = new THREE.Group(); const s = rand(.8, 1.4);
    g.add(mesh(new THREE.CylinderGeometry(.25 * s, .35 * s, 2 * s, 8), mat(0x8b5a2b), 0, s, 0));
    const leaf = mat(pick([0x3fae4a, 0x2f9e44, 0x5cc35c]));
    if (Math.random() < .5) g.add(mesh(new THREE.ConeGeometry(1.4 * s, 3 * s, 8), leaf, 0, 3.3 * s, 0));
    else g.add(mesh(new THREE.SphereGeometry(1.4 * s, 10, 8), leaf, 0, 2.8 * s, 0));
    g.position.set(x, 0, z); return g;
  },
  makeLamp(x, z) {
    const g = new THREE.Group();
    g.add(mesh(new THREE.CylinderGeometry(.08, .1, 3.4, 8), mat(0x333344), 0, 1.7, 0));
    g.add(mesh(new THREE.SphereGeometry(.3, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff1a8 }), 0, 3.5, 0));
    g.position.set(x, 0, z); return g;
  },
  makeCar(color, axis, lane, dir) {
    const g = new THREE.Group(); const inner = new THREE.Group(); g.add(inner);
    inner.add(mesh(new THREE.BoxGeometry(3.2, .9, 1.6), mat(color, { metalness: .3, roughness: .4 }), 0, .75, 0));
    inner.add(mesh(new THREE.BoxGeometry(1.8, .7, 1.4), mat(0xcfe8ff, { roughness: .2 }), -.2, 1.5, 0));
    const wm = mat(0x222222);
    [[-1, .8], [1, .8], [-1, -.8], [1, -.8]].forEach(([wx, wz]) => { const w = mesh(new THREE.CylinderGeometry(.35, .35, .3, 12), wm, wx, .35, wz); w.rotation.x = Math.PI / 2; inner.add(w); });
    g.userData = { axis, lane, dir };
    if (axis === 'z') inner.rotation.y = Math.PI / 2;
    if (dir < 0) inner.rotation.y += Math.PI;
    return g;
  },

  buildHUD() {
    const hud = $('#hud');
    hud.innerHTML = `
      <div class="hud-box hint-box" id="cityHint">🏙️ Şehri dolaş! Her binanın kapısına git ve görevi yap. <br>Binayı açmak için <b>8 sorudan en az 5</b>'ini bil.</div>
      <div class="hud-box city-list" id="cityList"></div>
      <canvas class="minimap" id="miniMap" width="150" height="150"></canvas>
      <button class="big-btn enter-btn hidden" id="enterBtn"></button>
      <div class="dpad">
        <button class="up" data-k="arrowup">▲</button><button class="left" data-k="arrowleft">◀</button>
        <button class="down" data-k="arrowdown">▼</button><button class="right" data-k="arrowright">▶</button>
      </div>`;
    $$('.dpad button').forEach(b => {
      const k = b.dataset.k;
      const on = e => { e.preventDefault(); this.keys[k] = true; }, off = e => { e.preventDefault(); this.keys[k] = false; };
      b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off);
    });
    $('#enterBtn').onclick = () => { if (this.near) this.enterBuilding(this.near); };
    this.updateList();
  },
  updateList() {
    $('#cityList').innerHTML = '<b>Binalar</b>' + Object.keys(DATA.buildings).map(k => {
      const i = DATA.buildings[k]; return `<div>${State.city[k] ? '✅' : '🔒'} ${i.icon} ${i.name} <small style="color:#888">(${i.tr})</small></div>`;
    }).join('');
  },
  drawMap() {
    const c = $('#miniMap'); if (!c) return; const g = c.getContext('2d'), s = 150 / 100;
    const P = (x, z) => [(x + 50) * s, (z + 50) * s];
    g.clearRect(0, 0, 150, 150); g.fillStyle = '#8fd17f'; roundRect(g, 0, 0, 150, 150, 16); g.fill();
    g.fillStyle = '#666'; g.fillRect(...P(-45, -3), 90 * s, 6 * s); g.fillRect(...P(-3, -45), 6 * s, 90 * s);
    for (const k in this.buildings) {
      const b = this.buildings[k]; g.fillStyle = State.city[k] ? '#' + b.info.color.toString(16).padStart(6, '0') : '#999';
      g.fillRect(...P(b.x - 7, b.z - 5.5), 14 * s, 11 * s);
      g.font = '11px "Segoe UI Emoji"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(b.info.icon, ...P(b.x, b.z));
    }
    const [px, pz] = P(this.player.position.x, this.player.position.z);
    g.fillStyle = '#3a7bfd'; g.beginPath(); g.arc(px, pz, 5, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke();
  },

  enterBuilding(b) {
    const key = b.key, info = b.info; this.keys = {};
    const make = () => {
      if (key === 'restaurant') return shuffle([...sample(DATA.extra.restaurant, 6), ...wordQuestions(DATA.words.restaurant, 2)]);
      return shuffle([...wordQuestions(DATA.words[key], 5), ...sample(DATA.extra[key], 3)]);
    };
    const wasOpen = State.city[key];
    Modal.open(`<div style="font-size:80px">${info.icon}</div><h2>${info.name}</h2><p><b>${info.tr}</b> — ${info.task}</p>
      <p>${wasOpen ? 'Bu bina zaten açık! İstersen tekrar oynayıp yıldız topla.' : 'Binayı açmak için 8 sorudan en az <b>5</b> tanesini doğru yap.'}</p>
      <div class="btns"><button class="big-btn gray" id="mNo">Geri</button><button class="big-btn" id="mGo">Başla ▶</button></div>`);
    $('#mNo').onclick = () => Modal.close();
    $('#mGo').onclick = () => {
      Modal.close();
      Quiz.start({
        title: info.icon + ' ' + info.name, make,
        onFinish: (c, t) => {
          const ok = c >= 5;
          if (ok && !State.city[key]) {
            State.city[key] = true; saveState();
            return { ok, icon: '🎉', title: info.name + ' is OPEN!', text: `Tebrikler ${esc(playerName())}! ${info.tr} artık açık.`, after: () => { this.setOpen(b, true); this.updateList(); this.checkAll(); } };
          }
          if (ok) return { ok, title: 'Great job!', text: 'Yine çok iyiydin!' };
          return { ok, title: 'Almost!', text: 'Binayı açmak için en az 5 doğru lazım. Bir daha dene!' };
        }
      });
    };
  },
  checkAll() {
    if (Object.values(State.city).every(Boolean)) {
      setTimeout(() => {
        this.effects.push(confetti(this.scene, new THREE.Vector3(0, 6, 0), 200)); Sfx.win();
        Modal.open(`<div style="font-size:90px">🏆</div><h2>English City is complete!</h2><p>Bütün binaları açtın! Şehir artık çok canlı. 🎉</p><div class="btns"><button class="big-btn" onclick="Modal.close()">Yaşasın!</button></div>`);
      }, 1200);
    }
  },

  update(dt) {
    this.t += dt; const p = this.player, k = this.keys;
    let mx = 0, mz = 0;
    if (!uiBusy()) {
      if (k['arrowup'] || k['w']) mz -= 1; if (k['arrowdown'] || k['s']) mz += 1;
      if (k['arrowleft'] || k['a']) mx -= 1; if (k['arrowright'] || k['d']) mx += 1;
    }
    const moving = mx || mz;
    if (moving) {
      const len = Math.hypot(mx, mz), sp = 9 * dt;
      p.position.x += mx / len * sp; p.position.z += mz / len * sp;
      const target = Math.atan2(mx, mz); let d = target - p.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); p.rotation.y += d * Math.min(1, dt * 12);
    }
    animateWalk(p, moving, dt);
    // Çarpışma
    p.position.x = THREE.MathUtils.clamp(p.position.x, -48, 48); p.position.z = THREE.MathUtils.clamp(p.position.z, -48, 48);
    for (const key in this.buildings) {
      const b = this.buildings[key], hx = b.W / 2 + .5, hz = b.D / 2 + .5, dx = p.position.x - b.x, dz = p.position.z - b.z;
      if (Math.abs(dx) < hx && Math.abs(dz) < hz) { const ox = hx - Math.abs(dx), oz = hz - Math.abs(dz); if (ox < oz) p.position.x = b.x + Math.sign(dx) * hx; else p.position.z = b.z + Math.sign(dz) * hz; }
    }
    const fd = Math.hypot(p.position.x, p.position.z); if (fd < 3.3) { p.position.x *= 3.3 / fd; p.position.z *= 3.3 / fd; }
    // Kapı yakınlığı
    let near = null;
    for (const key in this.buildings) { const b = this.buildings[key]; if (p.position.distanceTo(b.doorPos) < 2.8) near = b; }
    if (near !== this.near) {
      this.near = near; const eb = $('#enterBtn');
      if (near) { eb.innerHTML = `🚪 Gir: ${near.info.name} (E)`; eb.classList.remove('hidden'); Sfx.click(); Voice.say(near.info.name); }
      else eb.classList.add('hidden');
    }
    // Kamera
    const want = new THREE.Vector3(p.position.x, 15, p.position.z + 14);
    this.camera.position.lerp(want, Math.min(1, dt * 4)); this.camera.lookAt(p.position.x, 1.5, p.position.z);
    // Arabalar
    this.cars.forEach(c => {
      const u = c.userData; let blocked = false;
      const next = u.p + u.dir * 8 * dt;
      const pos = u.axis === 'x' ? new THREE.Vector3(next, 0, u.lane) : new THREE.Vector3(u.lane, 0, next);
      if (pos.distanceTo(p.position) < 3) blocked = true;
      if (!blocked) u.p = next;
      if (u.p > 46) u.p = -46; if (u.p < -46) u.p = 46;
      if (u.axis === 'x') c.position.set(u.p, 0, u.lane); else c.position.set(u.lane, 0, u.p);
      c.visible = Math.abs(u.p) > 3.2; // meydanda çeşmenin içinden geçerken gizle
    });
    this.clouds.forEach(c => { c.position.x += dt * 1.5; if (c.position.x > 70) c.position.x = -70; });
    this.water.scale.setScalar(1 + Math.sin(this.t * 4) * .1);
    for (const k2 in this.buildings) { const b = this.buildings[k2]; b.status.position.y = 11.4 + Math.sin(this.t * 2 + b.x) * .2; if (State.city[k2]) b.bulbs.forEach((x, i) => x.material.color.setHex((Math.floor(this.t * 4) + i) % 2 ? 0xffe066 : 0xff8a3d)); }
    // Kamerayla oyuncu arasında kalan binayı saydamlaştır
    for (const k3 in this.buildings) {
      const b = this.buildings[k3], fade = b.z > p.position.z + 1 && Math.abs(b.x - p.position.x) < 9;
      if (fade !== b.faded) {
        b.faded = fade;
        b.g.traverse(o => { if (o.material && !o.isSprite) { o.material.transparent = fade; o.material.opacity = fade ? .3 : 1; o.material.depthWrite = !fade; o.material.needsUpdate = true; } });
      }
    }
    this.effects = this.effects.filter(f => f(dt));
    this.drawMap();
  }
};
