/* Level and world definitions. 100 levels = 10 worlds x 10 levels. Pure data, no DOM. */
(function (g) {
  'use strict';
  const THEMES = [
    { name: 'Sunrise Highway', sky: 0xffb38a, fog: 0xffd9b8, ground: 0x6f9a52, road: '#2c2f36', prop: 'tree',   propColor: 0x3f8f45, bpm: 108, root: 45 },
    { name: 'Desert Run',      sky: 0xf4cf86, fog: 0xf7dfae, ground: 0xdcae62, road: '#3a3733', prop: 'cactus', propColor: 0x4f9a55, bpm: 114, root: 43 },
    { name: 'Coastal Dusk',    sky: 0xff7e98, fog: 0xffa7a8, ground: 0xe6c79a, road: '#34303a', prop: 'palm',   propColor: 0x2f9e6b, bpm: 118, root: 41 },
    { name: 'Pine Mountain',   sky: 0x9fc4d8, fog: 0xc5dce8, ground: 0x4c7a5a, road: '#2a2e33', prop: 'pine',   propColor: 0x23603c, bpm: 112, root: 40 },
    { name: 'Snow Pass',       sky: 0xd5e6f2, fog: 0xeaf3f9, ground: 0xf3f7fa, road: '#3b4047', prop: 'pine',   propColor: 0xdfeaf2, bpm: 104, root: 38 },
    { name: 'Neon Night',      sky: 0x0b0f2e, fog: 0x141a45, ground: 0x0c1030, road: '#14161f', prop: 'neon',   propColor: 0x36d6ff, bpm: 128, root: 45, night: true },
    { name: 'Canyon Rush',     sky: 0xe89a6a, fog: 0xf0b78e, ground: 0xb5653a, road: '#2f2b2a', prop: 'cactus', propColor: 0x6f8f3f, bpm: 122, root: 43 },
    { name: 'Rain City',       sky: 0x5d6b7c, fog: 0x7d8b9a, ground: 0x3d4650, road: '#1f2228', prop: 'neon',   propColor: 0xffb000, bpm: 124, root: 41, night: true },
    { name: 'Volcano Pass',    sky: 0x3a1c1c, fog: 0x5a2a22, ground: 0x2a1b1a, road: '#1b1717', prop: 'neon',   propColor: 0xff5a2a, bpm: 132, root: 40, night: true },
    { name: 'Apex Circuit',    sky: 0x0a0a14, fog: 0x161628, ground: 0x10101c, road: '#101018', prop: 'neon',   propColor: 0xff3b30, bpm: 138, root: 38, night: true }
  ];
  const BOSS_NAMES = ['Gauntlet'];

  function get(n) {
    if (!Number.isInteger(n) || n < 1 || n > 100) throw new RangeError('Level must be 1-100');
    const world = Math.floor((n - 1) / 10), idx = (n - 1) % 10, boss = idx === 9;
    const th = THEMES[world];
    const lanes = n <= 30 ? 3 : n <= 70 ? 4 : 5;
    const maxSpeed = 40 + n * 0.38;                       // m/s (level 1 = 144 km/h, level 100 = 281 km/h)
    let length = 1400 + n * 70;
    let gap = Math.max(13, 40 - n * 0.26);
    let pair = Math.min(0.5, 0.05 + n * 0.0045);
    if (boss) { length = Math.round(length * 1.15); gap *= 0.85; pair = Math.min(0.6, pair + 0.1); }
    const minGap = Math.max(12, maxSpeed);                // leave time for lane changes at top speed
    const damage = 25 + Math.floor(n / 10) * 2;
    const coinGoal = Math.floor((length / 70) * 5 * 0.45);
    return { n, world, theme: th, boss, name: boss ? BOSS_NAMES[0] : th.name + ' ' + (idx + 1),
             lanes, maxSpeed, length, gap, minGap, pair, damage, coinGoal };
  }
  const api = { THEMES, count: 100, get };
  g.Levels = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
