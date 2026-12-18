/* Runs Renderer + Sim headlessly with a mocked WebGL context to catch runtime errors in scene building/drawing. */
global.window = global; global.devicePixelRatio = 1; global.innerWidth = 800; global.innerHeight = 450; global.addEventListener = () => {};
global.THREE = require('three');
THREE.WebGLRenderer = class { setPixelRatio() {} setSize() {} render() { this.calls = (this.calls || 0) + 1; } };
global.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ({ fillRect() {}, set fillStyle(v) {} }) }) };
const Levels = require('../js/levels.js'), { Sim } = require('../js/sim.js'); global.Levels = Levels; global.Sim = Sim;
require('../js/render.js');
const assert = require('assert');
for (const n of [1, 35, 60, 100]) {
  const sim = new Sim(Levels.get(n)), r = new Renderer({}); r.setLevel(sim);
  for (let i = 0; i < 1200; i++) { sim.step(1 / 60, { steer: Math.sin(i / 40), nitro: i % 300 < 60 }); sim.events.length = 0; r.draw(1 / 60); if (sim.status !== 'run') break; }
  assert(r.r.calls > 100, 'rendered frames'); assert(r.map.size < 80, 'mesh pool bounded: ' + r.map.size);
  console.log('ok  render smoke level ' + n + ' (' + r.r.calls + ' frames, ' + r.map.size + ' live meshes)');
}
