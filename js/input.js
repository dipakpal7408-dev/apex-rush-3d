/* Keyboard + touch/pointer input. read() returns {steer, brake, nitro}. */
(function (g) {
  'use strict';
  class Input {
    constructor() {
      this.k = {}; this.t = { left: false, right: false, brake: false, nitro: false };
      addEventListener('keydown', e => { if (e.repeat) return; this.k[e.code] = true; if (['Space', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.code)) e.preventDefault(); });
      addEventListener('keyup', e => { this.k[e.code] = false; });
      addEventListener('blur', () => { this.k = {}; });
      document.querySelectorAll('[data-hold]').forEach(b => {
        const n = b.dataset.hold, set = v => e => { e.preventDefault(); this.t[n] = v; b.classList.toggle('on', v); };
        b.addEventListener('pointerdown', set(true)); ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => b.addEventListener(ev, set(false)));
        b.addEventListener('contextmenu', e => e.preventDefault());
      });
    }
    clear() { this.k = {}; for (const n in this.t) this.t[n] = false; document.querySelectorAll('[data-hold]').forEach(b => b.classList.remove('on')); }
    read() {
      const k = this.k, t = this.t;
      const l = k.ArrowLeft || k.KeyA || t.left, r = k.ArrowRight || k.KeyD || t.right;
      return { steer: (r ? 1 : 0) - (l ? 1 : 0), brake: !!(k.ArrowDown || k.KeyS || t.brake), nitro: !!(k.Space || k.ArrowUp || k.KeyW || t.nitro) };
    }
  }
  g.Input = Input;
})(window);
