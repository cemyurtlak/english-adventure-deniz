/* =========================================================
   BÖLÜM 3 — WORD BATTLE
   2 oyuncu (sırayla) veya bilgisayara karşı. Doğru cevap = rakibe saldırı!
   Görevler: anlamını bul · resmin İngilizcesini yaz · cümleyi tamamla ·
             karışık kelimelerden cümle kur · dinlediğin kelimeyi seç
   ========================================================= */
const Battle = {
  MAX_HP: 100, DMG: 20,
  enter() {
    const S = this.scene = new THREE.Scene(); S.background = new THREE.Color(0x2b2f6b); S.fog = new THREE.Fog(0x2b2f6b, 25, 60);
    this.camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, .1, 200);
    this.camera.position.set(0, 5.5, 12); this.camera.lookAt(0, 1.6, 0);
    this.t = 0; this.effects = []; this.anims = [];
    S.add(new THREE.HemisphereLight(0xffffff, 0x333366, .7));
    const sp = new THREE.DirectionalLight(0xffffff, .8); sp.position.set(5, 12, 8); sp.castShadow = true; S.add(sp);
    // Arena
    const floor = mesh(new THREE.CylinderGeometry(9, 9.5, .6, 48), mat(0x3d4390), 0, -.3, 0, false); S.add(floor);
    const ring = mesh(new THREE.TorusGeometry(9, .15, 8, 64), new THREE.MeshBasicMaterial({ color: 0xffc93c }), 0, .02, 0, false); ring.rotation.x = Math.PI / 2; S.add(ring);
    const mid = mesh(new THREE.PlaneGeometry(.15, 14), new THREE.MeshBasicMaterial({ color: 0xffffff }), 0, .01, 0, false); mid.rotation.x = -Math.PI / 2; S.add(mid);
    const vs = makeSprite('VS', { w: 256, h: 128, scale: 1.2, bg: '#ffc93c', color: '#1d2340' }); vs.position.set(0, 4.2, -1); S.add(vs); this.vs = vs;
    for (let i = 0; i < 14; i++) {
      const a = i / 14 * Math.PI * 2; if (Math.sin(a) * 12 - 4 > 0) continue; const col = [0xff5a5f, 0x3a7bfd, 0x2fbf71, 0xffc93c][i % 4];
      S.add(mesh(new THREE.CylinderGeometry(.3, .3, 3, 10), mat(col), Math.cos(a) * 12, 1.5, Math.sin(a) * 12 - 4));
      S.add(mesh(new THREE.SphereGeometry(.45, 10, 8), new THREE.MeshBasicMaterial({ color: col }), Math.cos(a) * 12, 3.2, Math.sin(a) * 12 - 4));
    }
    this.stars = [];
    for (let i = 0; i < 60; i++) { const s = mesh(new THREE.SphereGeometry(.06, 6, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), rand(-25, 25), rand(5, 18), rand(-30, -8), false); S.add(s); this.stars.push(s); }
    this.setup();
  },
  exit() { this.over = true; },

  setup() {
    this.over = true; let mode = this.lastMode || 'cpu', diff = this.lastDiff || 'normal';
    const card = Modal.open(`<div style="font-size:64px">⚔️</div><h2>Word Battle</h2><p>Doğru cevap verince rakibine saldırırsın! Canı ilk biten kaybeder.</p>
      <div class="setup-grid"><button data-m="cpu">🤖 Bilgisayara karşı</button><button data-m="2p">👫 2 Oyuncu</button></div>
      <div class="setup-grid"><input id="n1" maxlength="12" placeholder="1. oyuncu"><input id="n2" maxlength="12" placeholder="2. oyuncu"></div>
      <div class="diff" id="diffRow"><button data-d="easy">😊 Kolay</button><button data-d="normal">😐 Orta</button><button data-d="hard">😈 Zor</button></div>
      <div class="btns"><button class="big-btn gray" id="bBack">Geri</button><button class="big-btn red" id="bStart">Fight! ⚔️</button></div>`);
    $('#n1').value = this.n1 || playerName(); $('#n2').value = this.n2 || '';
    const refresh = () => {
      $$('[data-m]', card).forEach(b => b.classList.toggle('sel', b.dataset.m === mode));
      $$('[data-d]', card).forEach(b => b.classList.toggle('sel', b.dataset.d === diff));
      $('#n2').disabled = mode === 'cpu'; $('#n2').placeholder = mode === 'cpu' ? '🤖 Robo' : '2. oyuncu';
      $('#diffRow').style.visibility = mode === 'cpu' ? 'visible' : 'hidden';
    };
    $$('[data-m]', card).forEach(b => b.onclick = () => { mode = b.dataset.m; Sfx.click(); refresh(); });
    $$('[data-d]', card).forEach(b => b.onclick = () => { diff = b.dataset.d; Sfx.click(); refresh(); });
    refresh();
    $('#bBack').onclick = () => { Modal.close(); Main.home(); };
    $('#bStart').onclick = () => {
      this.n1 = $('#n1').value.trim() || 'Player 1'; this.n2 = mode === 'cpu' ? 'Robo' : ($('#n2').value.trim() || 'Player 2');
      this.lastMode = mode; this.lastDiff = diff; Modal.close(); this.start(mode, diff);
    };
  },
  start(mode, diff) {
    const S = this.scene;
    (this.players || []).forEach(p => S.remove(p.obj));
    const mk = (name, color, x, opts) => {
      const obj = makeCharacter(color, opts); obj.position.set(x, 0, 0); obj.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; obj.scale.setScalar(1.3); S.add(obj);
      return { name, hp: this.MAX_HP, obj, x, streak: 0 };
    };
    this.cpu = mode === 'cpu'; this.acc = { easy: .45, normal: .65, hard: .85 }[diff];
    this.players = [mk(this.n1, 0x3a7bfd, -4.5, {}), this.cpu ? mk('🤖 Robo', 0x9aa3b5, 4.5, { skin: 0xc9d3e0, hair: 0x6a7385, hat: 0xff5a5f }) : mk(this.n2, 0xff5a5f, 4.5, { hair: 0xe0b04a })];
    this.turn = 0; this.over = false; this.round = 0;
    $('#hud').innerHTML = `<div class="hud-box battle-top">
        <div class="fighter" id="f0"><div>🔵 ${esc(this.players[0].name)} <span style="float:right" id="hp0">100</span></div><div class="hpbar"><i id="bar0" style="width:100%"></i></div></div>
        <div class="fighter" id="f1"><div>🔴 ${esc(this.players[1].name)} <span style="float:right" id="hp1">100</span></div><div class="hpbar"><i id="bar1" style="width:100%"></i></div></div>
      </div><div class="hud-box turn-banner" id="banner"></div>`;
    setTimeout(() => this.nextTurn(), 600);
  },
  question() {
    const all = [...DATA.battleWords, ...DATA.words.bakery, ...DATA.words.hospital, ...DATA.words.cinema, ...DATA.words.restaurant].filter(w => !w.en.includes(' '));
    const kind = pick(['meaning', 'picture', 'sentence', 'order', 'listen']);
    if (kind === 'meaning') return wordQuestion(pick(all), all, 'meaning');
    if (kind === 'picture') return wordQuestion(pick(all), all, 'picType');
    if (kind === 'listen') return wordQuestion(pick(all), all, 'listen');
    if (kind === 'sentence') { const s = pick(DATA.sentences); return { t: 'choice', q: s.q, img: s.img, sub: 'Cümleyi tamamla!', o: shuffle(s.o), a: s.a }; }
    const o = pick(DATA.orderSentences); return { t: 'order', q: 'Karışık kelimelerden cümle kur!', a: o.a, punct: o.punct };
  },
  nextTurn() {
    if (this.over) return;
    const p = this.players[this.turn];
    $('#f0').classList.toggle('turn', this.turn === 0); $('#f1').classList.toggle('turn', this.turn === 1);
    $('#banner').innerHTML = `${this.turn === 0 ? '🔵' : '🔴'} <b>${esc(p.name)}</b> — your turn!`;
    if (this.cpu && this.turn === 1) {
      $('#banner').innerHTML = '🤖 Robo düşünüyor<span id="dots">...</span>';
      setTimeout(() => {
        if (this.over) return;
        const ok = Math.random() < this.acc;
        toast(ok ? '🤖 Robo doğru cevap verdi!' : '🤖 Robo yanlış cevap verdi! 😅', 1600);
        ok ? Sfx.good() : Sfx.bad();
        this.resolve(ok);
      }, rand(1400, 2400));
      return;
    }
    setTimeout(() => {
      if (this.over) return;
      Quiz.start({
        title: `${this.turn === 0 ? '🔵' : '🔴'} ${p.name}`, questions: [this.question()], single: true, auto: true, noClose: true,
        onFinish: ok => this.resolve(ok)
      });
    }, 700);
  },
  resolve(ok) {
    if (this.over) return;
    const a = this.players[this.turn], d = this.players[1 - this.turn];
    if (ok) {
      a.streak++; const combo = a.streak >= 3; const dmg = this.DMG + (combo ? 10 : 0);
      this.attack(a, d, dmg, combo);
    } else {
      a.streak = 0; $('#banner').innerHTML = '💨 Miss!';
      this.anims.push({ t: 0, dur: .6, f: (k) => { a.obj.rotation.z = Math.sin(k * Math.PI * 4) * .15 * (1 - k); } });
      setTimeout(() => this.endTurn(), 900);
    }
  },
  attack(a, d, dmg, combo) {
    const S = this.scene; Sfx.zap();
    const ball = mesh(new THREE.SphereGeometry(combo ? .55 : .4, 16, 12), new THREE.MeshBasicMaterial({ color: combo ? 0xffc93c : (this.turn === 0 ? 0x66aaff : 0xff7777) }), a.x, 2.4, 0, false);
    const glow = mesh(new THREE.SphereGeometry(combo ? .9 : .7, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .3 }), 0, 0, 0, false); ball.add(glow);
    S.add(ball);
    // saldıranın zıplaması
    this.anims.push({ t: 0, dur: .4, f: k => { a.obj.position.y = Math.sin(k * Math.PI) * .8; a.obj.userData.armR.rotation.x = -Math.sin(k * Math.PI) * 2.5; } });
    this.anims.push({
      t: 0, dur: .7, f: k => { ball.position.x = a.x + (d.x - a.x) * k; ball.position.y = 2.4 + Math.sin(k * Math.PI) * 1.5; ball.rotation.y += .3; }, end: () => {
        S.remove(ball); ball.geometry.dispose(); Sfx.hit();
        d.hp = Math.max(0, d.hp - dmg); this.updateHP();
        this.effects.push(confetti(S, new THREE.Vector3(d.x, 2.4, 0), 30));
        const num = makeSprite('-' + dmg + (combo ? ' COMBO!' : ''), { w: 512, h: 128, scale: .9, bg: combo ? '#ffc93c' : '#ff5a5f', color: '#fff' }); num.position.set(d.x, 4, 0); S.add(num);
        this.anims.push({ t: 0, dur: 1, f: k => { num.position.y = 4 + k * 1.5; num.material.opacity = 1 - k; }, end: () => S.remove(num) });
        this.anims.push({ t: 0, dur: .5, f: k => { d.obj.position.x = d.x + Math.sin(k * Math.PI * 6) * .25 * (1 - k); d.obj.rotation.z = (d.x > 0 ? -1 : 1) * Math.sin(k * Math.PI) * .4; } });
        $('#banner').innerHTML = combo ? '🔥 COMBO! +10' : '💥 Hit!';
        setTimeout(() => this.endTurn(), 900);
      }
    });
  },
  updateHP() {
    this.players.forEach((p, i) => { $('#hp' + i).textContent = p.hp; $('#bar' + i).style.width = p.hp + '%'; $('#bar' + i).parentElement.classList.toggle('low', p.hp <= 40); });
  },
  endTurn() {
    if (this.over) return;
    const loser = this.players.findIndex(p => p.hp <= 0);
    if (loser >= 0) return this.finish(1 - loser);
    this.turn = 1 - this.turn; this.nextTurn();
  },
  finish(w) {
    this.over = true; const win = this.players[w], lose = this.players[1 - w];
    State.battle.games++; if (this.cpu && w === 0) State.battle.wins++; saveState();
    if (this.cpu && w === 0) addStars(5);
    Sfx.win(); this.effects.push(confetti(this.scene, new THREE.Vector3(win.x, 3, 0), 150));
    this.anims.push({ t: 0, dur: 1.2, f: k => { lose.obj.rotation.x = -k * Math.PI / 2 * .9; lose.obj.position.y = -k * .2; } });
    this.anims.push({ t: 0, dur: 2, f: k => { win.obj.position.y = Math.abs(Math.sin(k * Math.PI * 4)) * .8; } });
    $('#banner').innerHTML = `🏆 ${esc(win.name)} wins!`;
    setTimeout(() => {
      Modal.open(`<div style="font-size:90px">🏆</div><h2>${esc(win.name)} wins!</h2><p>${this.cpu ? (w === 0 ? 'Robo\'yu yendin! +5 ⭐' : 'Robo kazandı. Bir daha dene, yenebilirsin!') : 'Harika bir düelloydu!'}</p>
        <div class="btns"><button class="big-btn gray" id="bMenu">Ana menü</button><button class="big-btn blue" id="bSet">Ayarlar</button><button class="big-btn red" id="bAgain">Rematch ⚔️</button></div>`);
      $('#bMenu').onclick = () => { Modal.close(); Main.home(); };
      $('#bSet').onclick = () => { Modal.close(); this.setup(); };
      $('#bAgain').onclick = () => { Modal.close(); this.start(this.lastMode, this.lastDiff); };
    }, 2200);
  },
  update(dt) {
    this.t += dt;
    (this.players || []).forEach((p, i) => { if (!this.over || p.hp > 0) p.obj.userData.head.position.y = 1.92 + Math.sin(this.t * 3 + i) * .03; });
    this.vs.position.y = 4.2 + Math.sin(this.t * 2) * .15;
    this.stars.forEach((s, i) => s.material.color.setScalar(.5 + .5 * Math.sin(this.t * 2 + i)));
    this.anims = this.anims.filter(a => { a.t += dt; const k = Math.min(1, a.t / a.dur); a.f(k); if (k >= 1) { if (a.end) a.end(); return false; } return true; });
    this.effects = this.effects.filter(f => f(dt));
  }
};
