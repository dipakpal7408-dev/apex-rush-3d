const assert = require('assert'); const Levels = require('../js/levels.js'); const { Sim } = require('../js/sim.js');
let pass = 0; const t = (n, f) => { f(); pass++; console.log('ok  ' + n); };

t('100 levels exist and are valid', () => {
  for (let n = 1; n <= 100; n++) { const l = Levels.get(n); assert(l.length > 1000 && l.maxSpeed > 40 && l.lanes >= 3 && l.coinGoal > 0, 'level ' + n); }
  assert.throws(() => Levels.get(0)); assert.throws(() => Levels.get(101));
});
t('10 worlds x 10 levels, every 10th is a boss', () => {
  assert.strictEqual(Levels.THEMES.length, 10);
  for (let n = 1; n <= 100; n++) assert.strictEqual(Levels.get(n).boss, n % 10 === 0);
});
t('difficulty never decreases', () => {
  for (let n = 2; n <= 100; n++) { const a = Levels.get(n - 1), b = Levels.get(n); assert(b.maxSpeed > a.maxSpeed); assert(b.damage >= a.damage); }
});
t('same seed gives same race', () => {
  const run = () => { const s = new Sim(Levels.get(12)); for (let i = 0; i < 600; i++) s.step(1 / 60, { steer: 0 }); return JSON.stringify([s.dist, s.health, s.cars.length]); };
  assert.strictEqual(run(), run());
});
t('crash costs health and slows the car', () => {
  const s = new Sim(Levels.get(1)); s.step(1 / 60, {}); s.speed = 40;
  s.cars.push({ id: 999, lane: 1, x: s.x, d: s.dist + 1, v: 0, truck: false, color: 0, hit: false, passed: false }); s.step(1 / 60, {});
  assert(s.health < 100 && s.speed < 20 && s.events.includes('crash'));
});
t('coin pickup increments coins', () => {
  const s = new Sim(Levels.get(1)); s.pickups = [{ id: 5, x: s.x, d: s.dist + 0.5 }]; s.step(1 / 60, {}); assert.strictEqual(s.coins, 1);
});

// Reference driver: follows the guaranteed clear lane of the nearest row. Proves every level is passable with the physics limits.
function driver(s) {
  let tgt = null, ba = 1e9;
  for (const c of s.cars) { const a = c.d - s.dist; if (a > 0 && a < ba) { ba = a; tgt = c.safe; } }
  if (tgt === null) tgt = s.safeLane;
  const dx = s.laneX(tgt) - s.x; return { steer: Math.abs(dx) < 0.2 ? 0 : Math.sign(dx), nitro: false, brake: false };
}
t('reference driver clears all 100 levels', () => {
  const fails = [];
  for (let n = 1; n <= 100; n++) { const s = new Sim(Levels.get(n)); for (let i = 0; i < 60 * 400 && s.status === 'run'; i++) { s.step(1 / 60, driver(s)); s.events.length = 0; } if (s.status !== 'win') fails.push(n); }
  assert.deepStrictEqual(fails, [], 'unbeatable levels: ' + fails.join(','));
});
t('level 100 finishes in a sensible time (60-180 s)', () => {
  const s = new Sim(Levels.get(100)); while (s.status === 'run') s.step(1 / 60, driver(s)); assert(s.time > 60 && s.time < 180, 'time ' + s.time);
});
console.log('\n' + pass + ' tests passed');
