/* Deterministic race simulation. No DOM, no three.js: fully unit-testable. Forward is +dist. */
(function (g) {
  'use strict';
  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  class Sim {
    constructor(lv, seed) {
      this.lv = lv; this.rng = mulberry32(seed || lv.n * 7919);
      this.lanes = lv.lanes; this.laneW = 3.2; this.roadW = this.lanes * this.laneW;
      this.x = 0; this.vx = 0; this.dist = 0; this.speed = 0; this.health = 100; this.coins = 0;
      this.nitro = 60; this.boosting = false; this.time = 0; this.near = 0; this.inv = 0;
      this.steer = 0; this.status = 'run'; this.stars = 0;
      this.cars = []; this.pickups = []; this.events = []; this._id = 0;
      this.nextRow = 70; this.nextCoin = 45; this.safeLane = Math.floor(this.lanes / 2); this.rowsSinceSafeChange = 2;
      const tv = lv.maxSpeed * (0.3 + this.rng() * 0.1);   // one traffic speed per level keeps rows in formation (every row stays passable)
      this.laneSpeed = Array.from({ length: this.lanes }, () => tv);
    }
    laneX(i) { return (i - (this.lanes - 1) / 2) * this.laneW; }
    _spawnRow() {
      if (this.rowsSinceSafeChange >= 2 && this.rng() < 0.25) {
        this.safeLane = Math.max(0, Math.min(this.lanes - 1, this.safeLane + (this.rng() < 0.5 ? -1 : 1)));
        this.rowsSinceSafeChange = 0;
      } else this.rowsSinceSafeChange++;
      const free = []; for (let i = 0; i < this.lanes; i++) if (i !== this.safeLane) free.push(i);
      const n = this.rng() < this.lv.pair ? 2 : 1;
      for (let k = 0; k < n && free.length; k++) {
        const lane = free.splice(Math.floor(this.rng() * free.length), 1)[0];
        const truck = this.rng() < 0.18;
        const models = ['coupe', 'sedan', 'suv'];
        this.cars.push({ id: ++this._id, lane, x: this.laneX(lane), d: this.nextRow, v: this.laneSpeed[lane],
          truck, model: models[Math.floor(this.rng() * models.length)], color: Math.floor(this.rng() * 6),
          hit: false, passed: false, safe: this.safeLane });
      }
      this.nextRow += Math.max(this.lv.minGap, this.lv.gap * (0.85 + this.rng() * 0.5));
    }
    _spawnCoins() {
      const lane = this.rng() < 0.6 ? this.safeLane : Math.floor(this.rng() * this.lanes);
      for (let k = 0; k < 5; k++) this.pickups.push({ id: ++this._id, x: this.laneX(lane), d: this.nextCoin + k * 4 });
      this.nextCoin += 70;
    }
    step(dt, inp) {
      if (this.status !== 'run') return;
      const lv = this.lv; this.time += dt; this.inv = Math.max(0, this.inv - dt);
      const wantBoost = !!inp.nitro && this.nitro > 0 && !inp.brake;
      if (wantBoost && !this.boosting) this.events.push('nitro');
      this.boosting = wantBoost;
      const cap = lv.maxSpeed * (wantBoost ? 1.35 : 1);
      if (inp.brake) this.speed = Math.max(0, this.speed - 38 * dt);
      else if (this.speed < cap) this.speed = Math.min(cap, this.speed + (wantBoost ? 30 : 16) * dt);
      else this.speed = Math.max(cap, this.speed - 20 * dt);
      this.nitro = wantBoost ? Math.max(0, this.nitro - 28 * dt) : Math.min(100, this.nitro + 4 * dt);
      const steerInput = Math.max(-1, Math.min(1, inp.steer || 0));
      this.steer += (steerInput - this.steer) * Math.min(1, dt * 8);
      const grip = Math.max(0.78, 1 - this.speed / lv.maxSpeed * 0.22);
      this.vx += (this.steer * 18 * grip - this.vx * 3) * dt;
      this.vx = Math.max(-8 * grip, Math.min(8 * grip, this.vx));
      const lim = this.roadW / 2 - 1.1;
      const nextX = this.x + this.vx * dt;
      this.x = Math.max(-lim, Math.min(lim, nextX));
      if (this.x !== nextX) this.vx = 0;
      this.dist += this.speed * dt;

      while (this.nextRow < this.dist + 170) this._spawnRow();
      while (this.nextCoin < this.dist + 170) this._spawnCoins();

      for (const c of this.cars) {
        c.d += c.v * dt; const a = c.d - this.dist;
        const half = c.truck ? 3.4 : 2.4, wid = c.truck ? 1.65 : 1.55, dx = Math.abs(c.x - this.x);
        if (!c.hit && this.inv === 0 && Math.abs(a) < half && dx < wid) {
          c.hit = true; this.health = Math.max(0, this.health - lv.damage);
          this.speed *= 0.45; this.inv = 1.4; this.events.push('crash');
        }
        if (!c.passed && a < -half) {
          c.passed = true;
          if (!c.hit && dx < 2.6) { this.near++; this.nitro = Math.min(100, this.nitro + 5); this.events.push('near'); }
        }
      }
      this.cars = this.cars.filter(c => c.d - this.dist > -40);
      for (const p of this.pickups) {
        const a = p.d - this.dist;
        if (!p.got && Math.abs(a) < 1.8 && Math.abs(p.x - this.x) < 1.5) {
          p.got = true; this.coins++; this.nitro = Math.min(100, this.nitro + 3); this.events.push('coin');
        }
      }
      this.pickups = this.pickups.filter(p => !p.got && p.d - this.dist > -12);

      if (this.health <= 0) { this.status = 'lose'; this.events.push('lose'); }
      else if (this.dist >= lv.length) {
        this.status = 'win'; this.stars = 1 + (this.health >= 50 ? 1 : 0) + (this.coins >= lv.coinGoal ? 1 : 0);
        this.events.push('win');
      }
    }
  }
  g.Sim = Sim; g.mulberry32 = mulberry32;
  if (typeof module !== 'undefined') module.exports = { Sim, mulberry32 };
})(typeof window !== 'undefined' ? window : globalThis);
