/* =========================================================
   BÖLÜM 4 — AROUND THE WORLD
   Ülke seç → havalimanında bilet al → uç → otelde rezervasyon →
   restoranda sipariş → yeni kelimeler → kültür → pasaporta damga!
   ========================================================= */
const World = {
  R: 5,
  LAND: [
    [[-168, 66], [-140, 70], [-95, 72], [-80, 62], [-60, 55], [-55, 48], [-70, 43], [-76, 35], [-80, 30], [-82, 25], [-97, 26], [-97, 18], [-88, 15], [-80, 8], [-85, 12], [-105, 20], [-112, 30], [-118, 33], [-125, 40], [-125, 48], [-135, 58], [-150, 60], [-165, 62]],
    [[-50, 82], [-25, 80], [-20, 70], [-45, 60], [-55, 70]],
    [[-80, 8], [-72, 12], [-60, 8], [-50, 0], [-35, -6], [-38, -15], [-48, -28], [-58, -38], [-65, -55], [-72, -50], [-72, -30], [-70, -18], [-80, -5]],
    [[-10, 36], [-9, 43], [-2, 44], [-5, 48], [0, 50], [5, 53], [8, 57], [5, 62], [15, 69], [28, 71], [40, 67], [40, 55], [30, 46], [28, 41], [22, 37], [15, 38], [18, 40], [12, 44], [8, 44], [3, 42]],
    [[-5, 50], [1, 51], [2, 53], [-2, 57], [-5, 59], [-6, 56], [-5, 54]],
    [[-17, 15], [-16, 22], [-10, 30], [-5, 36], [10, 37], [20, 32], [32, 31], [35, 28], [43, 12], [51, 12], [42, -2], [40, -15], [35, -25], [20, -35], [15, -25], [12, -6], [9, 4], [-5, 5], [-12, 7]],
    [[26, 41], [30, 46], [40, 55], [40, 67], [60, 70], [80, 73], [105, 78], [140, 72], [180, 68], [178, 62], [160, 58], [142, 52], [135, 43], [122, 40], [121, 30], [110, 20], [105, 10], [100, 2], [98, 15], [90, 22], [80, 8], [73, 20], [67, 25], [57, 25], [52, 27], [48, 30], [56, 22], [45, 13], [35, 28], [36, 36], [27, 36]],
    [[130, 31], [135, 34], [140, 36], [142, 41], [141, 45], [144, 44], [140, 39], [136, 36], [131, 34]],
    [[114, -22], [122, -18], [130, -12], [137, -12], [142, -11], [146, -19], [153, -26], [150, -37], [140, -38], [132, -32], [115, -34]],
    [[95, 5], [105, -6], [115, -8], [120, -2], [110, 2], [100, 5]]
  ],
  enter() {
    const S = this.scene = new THREE.Scene(); S.background = new THREE.Color(0x070b24);
    this.camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, .1, 500);
    this.camera.position.set(2.8, .6, 17); this.camera.lookAt(2.8, 0, 0);
    this.t = 0; this.effects = []; this.flight = null; this.drag = null;
    S.add(new THREE.AmbientLight(0xffffff, .55));
    const sun = new THREE.DirectionalLight(0xffffff, .9); sun.position.set(-10, 6, 12); S.add(sun);
    // Yıldızlar
    const sg = new THREE.BufferGeometry(), pts = [];
    for (let i = 0; i < 1500; i++) { const v = new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize().multiplyScalar(rand(80, 150)); pts.push(v.x, v.y, v.z); }
    sg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    S.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: .6 })));
    // Dünya
    this.globe = new THREE.Group(); S.add(this.globe);
    const earth = new THREE.Mesh(new THREE.SphereGeometry(this.R, 64, 48), new THREE.MeshStandardMaterial({ map: this.earthTexture(), roughness: .9 }));
    this.globe.add(earth);
    S.add(new THREE.Mesh(new THREE.SphereGeometry(this.R * 1.06, 48, 32), new THREE.MeshBasicMaterial({ color: 0x6fb8ff, transparent: true, opacity: .12, side: THREE.BackSide })));
    // Bulut katmanı
    this.cloudsM = new THREE.Mesh(new THREE.SphereGeometry(this.R * 1.02, 48, 32), new THREE.MeshStandardMaterial({ map: this.cloudTexture(), transparent: true, depthWrite: false }));
    this.globe.add(this.cloudsM);
    // İşaretler
    this.pins = [];
    [DATA.home, ...DATA.countries].forEach(c => {
      const pos = this.ll(c.lat, c.lon, this.R);
      const pin = new THREE.Group(); pin.position.copy(pos); pin.lookAt(pos.clone().multiplyScalar(2));
      const col = c.id === 'turkey' ? 0xff3b3b : (State.world.stamps.includes(c.id) ? 0xffc93c : 0x2fbf71);
      const head = mesh(new THREE.SphereGeometry(.16, 12, 10), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: .4 }), 0, 0, .45, false);
      const stick = mesh(new THREE.CylinderGeometry(.03, .03, .45, 6), mat(0xffffff), 0, 0, .22, false); stick.rotation.x = Math.PI / 2;
      pin.add(head, stick);
      const label = makeSprite(c.city, { w: 512, h: 128, scale: .3, bg: '#ffffff' }); label.position.set(0, 0, c.id === 'uk' ? 1.25 : .8); pin.add(label);
      pin.traverse(o => o.userData.cid = c.id);
      this.globe.add(pin); this.pins.push(pin);
    });
    // Uçak
    this.plane = this.makePlane(); this.plane.visible = false; this.globe.add(this.plane);
    this.trail = [];
    this.focus(this.place(State.world.at), true);
    this.ray = new THREE.Raycaster(); this.mouse = new THREE.Vector2();
    this.buildHUD();
    this.onDown = e => { if (e.target.id !== 'stage' || uiBusy()) return; this.drag = { x: e.clientX, y: e.clientY, moved: 0 }; };
    this.onMove = e => {
      if (!this.drag || this.flight) return;
      const dx = e.clientX - this.drag.x, dy = e.clientY - this.drag.y; this.drag.moved += Math.abs(dx) + Math.abs(dy);
      this.drag.x = e.clientX; this.drag.y = e.clientY;
      this.target.y += dx * .006; this.target.x = THREE.MathUtils.clamp(this.target.x + dy * .006, -1.2, 1.2);
    };
    this.onUp = e => {
      if (!this.drag) return; const d = this.drag; this.drag = null;
      if (d.moved < 6 && !this.flight && !uiBusy()) {
        this.mouse.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); this.ray.setFromCamera(this.mouse, this.camera);
        const hit = this.ray.intersectObjects(this.pins, true)[0];
        if (hit) { const c = DATA.countries.find(x => x.id === hit.object.userData.cid); if (c) this.trip(c); else toast('🇹🇷 Burası evin: İstanbul!'); }
      }
    };
    addEventListener('pointerdown', this.onDown); addEventListener('pointermove', this.onMove); addEventListener('pointerup', this.onUp);
    setTimeout(() => toast('🌍 Dünyayı fareyle çevir. Sağdaki listeden ya da haritadan bir ülke seç!', 4000), 300);
  },
  exit() { removeEventListener('pointerdown', this.onDown); removeEventListener('pointermove', this.onMove); removeEventListener('pointerup', this.onUp); },

  ll(lat, lon, r) { // enlem/boylam → küre üstü nokta (SphereGeometry doku eşlemesiyle uyumlu)
    const u = (lon + 180) / 360, v = (90 - lat) / 180;
    return new THREE.Vector3(-r * Math.cos(u * Math.PI * 2) * Math.sin(v * Math.PI), r * Math.cos(v * Math.PI), r * Math.sin(u * Math.PI * 2) * Math.sin(v * Math.PI));
  },
  place(id) { return id === 'turkey' ? DATA.home : DATA.countries.find(c => c.id === id); },
  earthTexture() {
    const W = 2048, H = 1024, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    const grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, '#2a6fd6'); grd.addColorStop(.5, '#3d8ff0'); grd.addColorStop(1, '#2a6fd6');
    g.fillStyle = grd; g.fillRect(0, 0, W, H);
    const P = ([lon, lat]) => [(lon + 180) / 360 * W, (90 - lat) / 180 * H];
    g.lineJoin = 'round';
    this.LAND.forEach(poly => {
      g.beginPath(); poly.forEach((p, i) => { const [x, y] = P(p); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath();
      g.fillStyle = '#5cbf5c'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#3f9a45'; g.stroke();
    });
    // çöller / dağlar süsleme
    g.fillStyle = 'rgba(230,200,120,.8)'; [[15, 25, 60, 35], [45, 25, 30, 20], [130, -25, 35, 20]].forEach(([lon, lat, w, h]) => { const [x, y] = P([lon, lat]); g.beginPath(); g.ellipse(x, y, w, h, 0, 0, 7); g.fill(); });
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H * .045); g.fillRect(0, H * .93, W, H * .07);
    const t = new THREE.CanvasTexture(c); t.anisotropy = 8; return t;
  },
  cloudTexture() {
    const W = 1024, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,255,255,${rand(.15, .4)})`; g.beginPath(); g.ellipse(rand(0, W), rand(60, H - 60), rand(15, 50), rand(6, 16), 0, 0, 7); g.fill(); }
    return new THREE.CanvasTexture(c);
  },
  makePlane() {
    const g = new THREE.Group(), w = mat(0xffffff, { roughness: .4 }), r = mat(0xff5a5f);
    const body = mesh(new THREE.CylinderGeometry(.08, .1, .7, 10), w, 0, 0, 0, false); body.rotation.x = Math.PI / 2; g.add(body);
    const nose = mesh(new THREE.ConeGeometry(.08, .18, 10), r, 0, 0, .44, false); nose.rotation.x = Math.PI / 2; g.add(nose);
    g.add(mesh(new THREE.BoxGeometry(.9, .03, .2), w, 0, 0, .05, false));
    g.add(mesh(new THREE.BoxGeometry(.32, .03, .1), w, 0, 0, -.3, false));
    g.add(mesh(new THREE.BoxGeometry(.03, .18, .12), r, 0, .1, -.3, false));
    g.scale.setScalar(1.4); return g;
  },
  rotFor(local) { // bu noktayı kameraya çeviren dönüş açıları
    const v = local.clone().normalize(); const ry = Math.atan2(-v.x, v.z); const zp = Math.hypot(v.x, v.z);
    return { x: Math.atan2(v.y, zp), y: ry };
  },
  focus(c, instant) {
    this.target = this.rotFor(this.ll(c.lat, c.lon, 1));
    if (instant) { this.globe.rotation.x = this.target.x; this.globe.rotation.y = this.target.y; }
  },

  buildHUD() {
    $('#hud').innerHTML = `<div class="hud-box country-panel" id="cPanel"></div><div class="hud-box passport" id="passport"></div>`;
    this.updateHUD();
  },
  updateHUD() {
    const at = State.world.at, st = State.world.stamps;
    $('#cPanel').innerHTML = `<h3>✈️ Where do you want to go?</h3>` +
      `<div class="cbtn ${at === 'turkey' ? 'here' : ''}" style="cursor:default">${flagHTML('turkey')} Istanbul <small>(home)</small><span class="st">${at === 'turkey' ? '📍' : '🏠'}</span></div>` +
      DATA.countries.map(c => `<button class="cbtn ${at === c.id ? 'here' : ''}" data-c="${c.id}">${flagHTML(c.id)} <span>${esc(c.city)}<br><small style="color:#888">${esc(c.short)}</small></span><span class="st">${at === c.id ? '📍' : (st.includes(c.id) ? '✅' : '')}</span></button>`).join('');
    $$('[data-c]').forEach(b => b.onclick = () => { if (this.flight || uiBusy()) return; const c = DATA.countries.find(x => x.id === b.dataset.c); this.focus(c); this.trip(c); });
    $('#passport').innerHTML = `🛂 <b>${esc(playerName())}'s passport</b> · ${st.length} / ${DATA.countries.length}<div class="stamps">${st.length ? st.map(id => `<span class="stamp">${esc(this.place(id).city.toUpperCase())}</span>`).join('') : '<small>Henüz damga yok. İlk yolculuğuna çık!</small>'}</div>`;
  },

  /* ---- Diyalog soru havuzları ---- */
  airportQs(c) {
    const others = shuffle(DATA.countries.filter(x => x.id !== c.id)).slice(0, 2).map(x => x.city);
    return [
      { t: 'dialog', lines: [['🧑‍✈️', 'Clerk', 'Good morning! Where do you want to go?'], ['🙂', 'You', 'I want to go to ___ , please.']], q: 'Gideceğin şehri seç.', o: shuffle([c.city, ...others]), a: c.city },
      { t: 'dialog', lines: [['🧑‍✈️', 'Clerk', 'One way or return?'], ['🙂', 'You', 'A ___ ticket, please. I want to come back.']], q: 'Gidiş-dönüş bilet istiyorsun.', img: '🎫', o: ['return', 'hungry', 'sleepy'], a: 'return' },
      { t: 'dialog', lines: [['🧑‍✈️', 'Clerk', 'Can I see your ___ , please?'], ['🙂', 'You', 'Yes, here you are.']], q: 'Görevli ne istiyor?', img: '🛂', o: ['passport', 'pizza', 'pillow'], a: 'passport' },
      { t: 'dialog', lines: [['🧑‍✈️', 'Clerk', 'That is 300 dollars. How do you want to pay?'], ['🙂', 'You', 'By ___ , please.']], q: 'Kartla ödüyorsun.', img: '💳', o: ['card', 'cat', 'car'], a: 'card' },
      { t: 'order', q: 'Bileti iste! Kelimeleri sıraya koy.', a: 'I want a ticket to ' + c.city, punct: '.' },
      { t: 'dialog', lines: [['🧑‍✈️', 'Clerk', 'Here is your ticket. Your ___ is number 5.'], ['🙂', 'You', 'Thank you!']], q: 'Uçağa bindiğin kapı. Yaz.', img: '🚪', input: true, a: ['gate'] },
      { t: 'choice', q: 'Clothes go in a ___ .', img: '🧳', o: ['suitcase', 'sandwich', 'sofa'], a: 'suitcase' }
    ];
  },
  hotelQs(c) {
    return [
      { t: 'dialog', lines: [['💁', 'Receptionist', `Hello! Welcome to the ${c.city} Hotel. Can I help you?`], ['🙂', 'You', "I'd like to ___ a room, please."]], q: 'Oda ayırtmak istiyorsun.', img: '🏨', o: ['book', 'cook', 'look'], a: 'book' },
      { t: 'dialog', lines: [['💁', 'Receptionist', 'How many nights?'], ['🙂', 'You', 'For ___ nights, please.']], q: '3 gece kalacaksın. Yaz.', img: '🌙🌙🌙', input: true, a: ['three'] },
      { t: 'dialog', lines: [['💁', 'Receptionist', 'A single room or a double room?'], ['🙂', 'You', 'A ___ room, please. I am alone.']], q: 'Tek kişisin.', img: '🛏️', o: ['single', 'double', 'dirty'], a: 'single' },
      { t: 'dialog', lines: [['💁', 'Receptionist', "What's your name, please?"], ['🙂', 'You', 'My name is ___ .']], q: 'Adını yaz.', input: true, a: [playerName()] },
      { t: 'dialog', lines: [['💁', 'Receptionist', 'Here is your ___ . Your room is 205.'], ['🙂', 'You', 'Thank you very much!']], q: 'Odanın kapısını ne açar?', img: '🔑', o: ['key', 'cake', 'kite'], a: 'key' },
      { t: 'order', q: 'Kelimeleri sıraya koy.', a: 'I have a reservation', punct: '.' },
      { t: 'dialog', lines: [['💁', 'Receptionist', "Breakfast is at eight o'clock."], ['🙂', 'You', 'Great! ___ you!']], q: 'Teşekkür et. Yaz.', img: '🍳', input: true, a: ['thank'] }
    ];
  },
  foodQs(c) {
    return [
      { t: 'dialog', lines: [['🤵', 'Waiter', 'Welcome! What would you like to eat?'], ['🙂', 'You', "I'd like ___ , please."]], q: `${c.city} yemeği seç!`, img: c.dishE, o: shuffle([c.dish, 'a shoe', 'a pencil']), a: c.dish },
      { t: 'dialog', lines: [['🤵', 'Waiter', 'And to drink?'], ['🙂', 'You', 'A glass of ___ , please.']], q: 'Su istiyorsun.', img: '💧', o: ['water', 'sand', 'paper'], a: 'water' },
      { t: 'dialog', lines: [['🙂', 'You', 'Can I have the ___ , please?'], ['🤵', 'Waiter', 'Of course. Here you are.']], q: 'Hesabı iste.', img: '🧾', o: ['bill', 'bell', 'ball'], a: 'bill' },
      { t: 'dialog', lines: [['🤵', 'Waiter', 'How is the food?'], ['😋', 'You', "It's ___ ! I love it."]], q: 'Yemek çok güzel!', o: ['delicious', 'angry', 'tired'], a: 'delicious' },
      { t: 'order', q: 'Siparişini sıraya koy.', a: `I would like ${c.dish} please`, punct: '.' }
    ];
  },

  /* ---- Yolculuk akışı ---- */
  STEPS: [['✈️', 'Airport'], ['🏨', 'Hotel'], ['🍽️', 'Restaurant'], ['📚', 'Words'], ['🌍', 'Culture']],
  stepper(n) { return '<div class="steps">' + this.STEPS.map((s, i) => `<div class="step ${i < n ? 'done' : (i === n ? 'now' : '')}"><span class="si">${s[0]}</span>${s[1]}</div>`).join('') + '</div>'; },
  trip(c) {
    if (State.world.at === c.id) { toast(`📍 Zaten ${c.city}'dasın! Başka bir ülke seç.`); return; }
    Sfx.click();
    Modal.open(`${flagHTML(c.id, true)}<h2>Trip to ${esc(c.city)}</h2><p>${esc(c.short)} · ${c.landmarkE} ${esc(c.landmark)}</p>${this.stepper(0)}
      <p>Önce havalimanında biletini al!</p><div class="btns"><button class="big-btn gray" onclick="Modal.close()">Vazgeç</button><button class="big-btn" id="goAir">Go to the airport ✈️</button></div>`);
    $('#goAir').onclick = () => { Modal.close(); this.stage(c, 0); };
  },
  stage(c, n) {
    const step = this.STEPS[n];
    const makers = [
      () => sample(this.airportQs(c), 3), () => sample(this.hotelQs(c), 3), () => sample(this.foodQs(c), 3),
      () => wordQuestions(c.words, 4), () => c.facts.map(f => ({ t: 'choice', q: f.q, img: f.img, o: shuffle(f.o), a: f.a }))
    ];
    Quiz.start({
      title: `${step[0]} ${step[1]} · ${c.city}`, make: makers[n],
      onFinish: (ok, total) => {
        const pass = ok >= Math.ceil(total / 2);
        if (!pass) return { ok: false, title: 'Try again!', text: 'Devam etmek için en az yarısını doğru yapmalısın.' };
        if (n === 0) return { ok: true, icon: '🎫', title: 'You have a ticket!', text: `Uçak ${esc(c.city)}'a kalkıyor!`, button: 'Fly! ✈️', after: () => this.fly(c) };
        if (n < 4) return { ok: true, icon: step[0], title: 'Well done!', button: 'Next ➜', after: () => this.between(c, n + 1) };
        return { ok: true, icon: '🛂', title: 'Trip complete!', button: 'Get your stamp!', after: () => this.stamp(c) };
      }
    });
  },
  between(c, n) {
    const texts = { 1: 'Şimdi otele git ve oda ayırt!', 2: 'Acıktın! Restorana git ve sipariş ver.', 3: `${c.city}'da yeni kelimeler öğren!`, 4: `${c.short} kültürünü ne kadar tanıyorsun?` };
    Modal.open(`<h2>${this.STEPS[n][0]} ${this.STEPS[n][1]}</h2>${this.stepper(n)}<p>${texts[n]}</p><div class="btns"><button class="big-btn" id="goN">Go ➜</button></div>`);
    $('#goN').onclick = () => { Modal.close(); this.stage(c, n); };
  },
  fly(c) {
    const from = this.place(State.world.at);
    const s = this.ll(from.lat, from.lon, 1), e = this.ll(c.lat, c.lon, 1);
    this.flight = { s, e, a: s.angleTo(e), t: 0, dur: 4.5, c };
    this.plane.visible = true; Sfx.zap();
    $('#cPanel').style.opacity = .4;
    toast(`✈️ Flying to ${c.city}...`, 4000);
  },
  arrive(c) {
    this.flight = null; this.plane.visible = false;
    this.trail.forEach(t => { this.globe.remove(t); t.geometry.dispose(); t.material.dispose(); }); this.trail = [];
    State.world.at = c.id; saveState(); this.updateHUD(); $('#cPanel').style.opacity = 1;
    Sfx.win(); Voice.say(c.hello.replace('!', '') + '! Welcome to ' + c.city + '!');
    Modal.open(`${flagHTML(c.id, true)}<h2>${esc(c.hello)} Welcome to ${esc(c.city)}!</h2><p><small>${esc(c.helloNote)}</small></p><div style="font-size:64px">${c.landmarkE}</div>
      <div class="fact">${esc(c.intro)}</div>${this.stepper(1)}<div class="btns"><button class="big-btn" id="goH">Go to the hotel 🏨</button></div>`);
    $('#goH').onclick = () => { Modal.close(); this.stage(c, 1); };
  },
  stamp(c) {
    if (!State.world.stamps.includes(c.id)) { State.world.stamps.push(c.id); addStars(3); }
    saveState(); this.updateHUD();
    this.pins.forEach(p => { if (p.children[0].userData.cid === c.id) { p.children[0].material.color.setHex(0xffc93c); p.children[0].material.emissive.setHex(0xffc93c); } });
    const all = State.world.stamps.length === DATA.countries.length;
    Modal.open(`<div class="stamp" style="font-size:34px;display:inline-block;padding:10px 20px;margin:10px">${esc(c.city.toUpperCase())} ✔</div><h2>New stamp!</h2>
      <p>Pasaportuna <b>${esc(c.city)}</b> damgası eklendi. +3 ⭐</p>${all ? '<p style="font-size:22px">🏆 <b>World Traveller!</b> Bütün ülkeleri gezdin!</p>' : ''}
      <div class="btns"><button class="big-btn" onclick="Modal.close()">Next trip 🌍</button></div>`);
  },

  update(dt) {
    this.t += dt;
    const f = this.flight;
    if (f) {
      f.t += dt / f.dur; const k = Math.min(1, f.t), ease = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      const pt = tt => {
        const a = f.a || 1e-4; const v = f.s.clone().multiplyScalar(Math.sin((1 - tt) * a) / Math.sin(a)).add(f.e.clone().multiplyScalar(Math.sin(tt * a) / Math.sin(a)));
        return v.normalize().multiplyScalar(this.R * (1.03 + .35 * Math.sin(Math.PI * tt)));
      };
      const p = pt(ease), nx = pt(Math.min(1, ease + .01));
      this.plane.position.copy(p);
      this.globe.updateMatrixWorld(); this.plane.up.copy(p.clone().normalize().applyQuaternion(this.globe.quaternion));
      this.plane.lookAt(this.globe.localToWorld(nx.clone()));
      if (Math.random() < .5) { const d = mesh(new THREE.SphereGeometry(.04, 6, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), p.x, p.y, p.z, false); this.globe.add(d); this.trail.push(d); }
      this.target = this.rotFor(p);
      if (k >= 1) this.arrive(f.c);
    }
    // dönüşü yumuşakça hedefe getir
    const dy = Math.atan2(Math.sin(this.target.y - this.globe.rotation.y), Math.cos(this.target.y - this.globe.rotation.y));
    this.globe.rotation.y += dy * Math.min(1, dt * (f ? 4 : 2.5));
    this.globe.rotation.x += (this.target.x - this.globe.rotation.x) * Math.min(1, dt * (f ? 4 : 2.5));
    const narrow = innerWidth < 700; // telefonda dünyayı listenin üstüne al
    this.camera.position.set(narrow ? 0 : 2.8, narrow ? -4.5 : .6, narrow ? 28 : 17); this.camera.lookAt(narrow ? 0 : 2.8, narrow ? -4.5 : 0, 0);
    this.cloudsM.rotation.y += dt * .02;
    this.pins.forEach((p, i) => { p.children[0].scale.setScalar(1 + Math.sin(this.t * 4 + i) * .15); });
    this.effects = this.effects.filter(e => e(dt));
  }
};
