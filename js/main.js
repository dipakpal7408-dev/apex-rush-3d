/* App controller: screens, HUD, game loop, progress. */
(function () {
  'use strict';
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const store = new Store(), audio = new AudioEngine(store.data.muted), input = new Input();
  let rend = null, sim = null, level = 1, state = 'menu', paused = false, last = 0, world = 0, shown = new Set();

  try { rend = new Renderer($('#gl')); rend.setColor(store.data.color); }
  catch (e) { $('#menu-error').hidden = false; $('#btn-play').disabled = true; $('#btn-levels').disabled = true; }

  function show(id) { $$('.screen').forEach(s => { s.hidden = s.id !== id; }); $('#hud').hidden = id !== 'hud'; const f = $('#' + id + ' [data-focus]'); if (f) f.focus(); }
  const stars = n => '★'.repeat(n) + '☆'.repeat(3 - n);
  const kmh = v => Math.round(v * 3.6);

  function buildLevels() {
    $('#worlds').innerHTML = Levels.THEMES.map((t, i) => '<button class="tab" role="tab" aria-selected="' + (i === world) + '" data-w="' + i + '">' + (i + 1) + '. ' + t.name + '</button>').join('');
    const unlocked = store.data.unlocked; let html = '';
    for (let i = 1; i <= 10; i++) {
      const n = world * 10 + i, s = store.data.stars[n] || 0, locked = n > unlocked;
      html += '<button class="lvl" data-n="' + n + '"' + (locked ? ' disabled' : '') + ' aria-label="Level ' + n + (locked ? ', locked' : ', ' + s + ' of 3 stars') + '"><b>' + n + '</b><span>' + (locked ? 'Locked' : stars(s)) + '</span></button>';
    }
    $('#grid').innerHTML = html; $('#total').textContent = store.totalStars() + ' of 300 stars';
  }

  function start(n) {
    audio.init(); level = n; const lv = Levels.get(n); sim = new Sim(lv); rend.setLevel(sim);
    input.clear(); paused = false; state = 'play'; $('#hud-name').textContent = 'Level ' + n + ': ' + lv.name;
    $('#goal').textContent = lv.coinGoal; show('hud'); audio.startMusic(lv.theme); audio.wakeEngine(); audio.play('click');
  }
  function end() {
    state = 'result'; audio.stopMusic(); audio.silenceEngine(); const win = sim.status === 'win', lv = sim.lv;
    if (win) store.finish(level, sim.stars, sim.coins);
    const last100 = level >= 100;
    $('#res-title').textContent = win ? (last100 ? 'All 100 levels cleared' : 'Level ' + level + ' cleared') : 'Level ' + level + ' failed';
    $('#res-stars').textContent = win ? stars(sim.stars) : '';
    $('#res-stats').textContent = win ? 'Coins ' + sim.coins + ' of ' + lv.coinGoal + ' needed for 3 stars. Close passes ' + sim.near + '. Time ' + sim.time.toFixed(1) + ' s.'
      : 'Your car took too much damage. Brake before traffic and steer into the clear lane early.';
    $('#res-next').hidden = !win || last100; $('#res-next').dataset.n = level + 1; $('#res-retry').dataset.n = level;
    show('result');
  }
  function pause(p) { if (state !== 'play') return; paused = p; $('#pause').hidden = !p; if (p) { audio.silenceEngine(); $('#btn-resume').focus(); } else { audio.wakeEngine(); input.clear(); } }

  function frame(t) {
    const dt = Math.min(0.05, (t - last) / 1000 || 0); last = t;
    if (sim && state === 'play' && !paused) {
      sim.step(dt, input.read());
      for (const e of sim.events.splice(0)) { if (e === 'crash' && rend) rend.shake = 1; audio.play(e); }
      audio.setEngine(sim.speed / sim.lv.maxSpeed, sim.boosting);
      $('#speed').textContent = kmh(sim.speed); $('#coins').textContent = sim.coins;
      const pr = Math.min(1, sim.dist / sim.lv.length); $('#bar-fill').style.width = pr * 100 + '%'; $('#bar-car').style.left = pr * 100 + '%';
      $('#health').style.width = sim.health + '%'; $('#health').dataset.low = sim.health < 40; $('#nitro-fill').style.height = sim.nitro + '%';
      if (sim.status !== 'run') end();
    }
    if (rend && sim && state !== 'menu') rend.draw(paused ? 0 : dt);
    requestAnimationFrame(frame);
  }

  // Events
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; audio.init();
    if (b.id === 'btn-play') start(Math.min(100, store.data.unlocked));
    else if (b.id === 'btn-levels' || b.id === 'res-levels' || b.id === 'pause-levels') { if (state === 'play') { audio.stopMusic(); audio.silenceEngine(); } state = 'menu'; world = Math.floor((Math.min(100, store.data.unlocked) - 1) / 10); buildLevels(); show('levels'); }
    else if (b.id === 'btn-menu') { state = 'menu'; show('menu'); }
    else if (b.id === 'res-next' || b.id === 'res-retry') start(+b.dataset.n);
    else if (b.id === 'btn-pause') pause(true);
    else if (b.id === 'btn-resume') pause(false);
    else if (b.id === 'pause-retry') start(level);
    else if (b.classList.contains('tab')) { world = +b.dataset.w; buildLevels(); $('[data-w="' + world + '"]').focus(); }
    else if (b.classList.contains('lvl')) start(+b.dataset.n);
    else if (b.classList.contains('swatch')) { store.data.color = +b.dataset.c; store.save(); if (rend) rend.setColor(+b.dataset.c); $$('.swatch').forEach(s => s.setAttribute('aria-checked', s === b)); audio.play('click'); }
    else if (b.id === 'btn-sound') { const m = !audio.muted; audio.setMuted(m); store.data.muted = m; store.save(); b.setAttribute('aria-pressed', m); b.textContent = m ? 'Sound off' : 'Sound on'; }
  });
  addEventListener('keydown', e => { if (e.code === 'Escape' || e.code === 'KeyP') pause(!paused); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); });

  // Init UI
  $('#swatches').innerHTML = CAR_COLORS.map((c, i) => '<button class="swatch" role="radio" aria-checked="' + (i === store.data.color) + '" data-c="' + i + '" aria-label="Car colour ' + (i + 1) + '" style="--c:#' + c.toString(16).padStart(6, '0') + '"></button>').join('');
  const snd = $('#btn-sound'); snd.setAttribute('aria-pressed', audio.muted); snd.textContent = audio.muted ? 'Sound off' : 'Sound on';
  if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) {
    $('#control-hint').textContent = 'Use the on-screen arrows, Brake and Nitro controls to race. Tap Pause to stop.';
  }
  $('#btn-play').textContent = store.data.unlocked > 1 ? 'Continue at level ' + Math.min(100, store.data.unlocked) : 'Start racing';
  show('menu'); requestAnimationFrame(frame);
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
