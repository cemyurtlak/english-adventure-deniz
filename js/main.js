/* =========================================================
   ANA MENÜ ve bölümler arası geçiş
   ========================================================= */
const Main = {
  modes: { city: City, escape: Escape, battle: Battle, world: World },
  titles: { city: '🏙️ English City', escape: '🚪 Escape the Room', battle: '⚔️ Word Battle', world: '✈️ Around the World' },
  init() {
    loadState(); Voice.init(); Stage.init();
    const inp = $('#playerName'); inp.value = State.name;
    inp.oninput = () => { State.name = inp.value.trim(); saveState(); };
    $$('.card').forEach(c => c.onclick = () => this.open(c.dataset.mode));
    $('#btnHome').onclick = () => { if (Quiz.active) Quiz.hide(); if (Modal.isOpen()) Modal.close(); this.home(); };
    $('#btnSound').onclick = () => { State.sound = !State.sound; saveState(); this.soundIcon(); if (!State.sound) try { speechSynthesis.cancel(); } catch (e) { } };
    this.soundIcon(); updateStars(); this.home();
  },
  soundIcon() { $('#btnSound').textContent = State.sound ? '🔊' : '🔇'; },
  open(m) {
    if (!State.name) { const inp = $('#playerName'); inp.focus(); inp.classList.add('shake'); setTimeout(() => inp.classList.remove('shake'), 500); toast('Önce adını yaz! ✍️'); return; }
    Sfx.click(); Sfx._c(); // ses izni (ilk tıklamada açılır)
    $('#menu').classList.add('hidden'); $('#topbar').classList.remove('hidden'); $('#tbTitle').textContent = this.titles[m];
    Stage.set(this.modes[m]);
  },
  home() {
    Stage.set(MenuScene);
    $('#menu').classList.remove('hidden'); $('#topbar').classList.add('hidden');
    const cityN = Object.values(State.city).filter(Boolean).length;
    $('#progCity').textContent = `🏢 Açılan bina: ${cityN} / 4`;
    $('#progEscape').textContent = `🔓 Kaçılan oda: ${State.escape.solved}`;
    $('#progBattle').textContent = `🏆 Robo'ya karşı galibiyet: ${State.battle.wins}`;
    $('#progWorld').textContent = `🛂 Damga: ${State.world.stamps.length} / ${DATA.countries.length}`;
    updateStars();
  }
};
/* Menü arkasında boş sahne */
const MenuScene = { scene: null, camera: null };
window.addEventListener('load', () => Main.init());
