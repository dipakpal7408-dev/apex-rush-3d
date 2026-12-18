/* Runs Renderer + Sim headlessly with a mocked WebGL context to catch runtime errors in scene building/drawing. */
global.window = global; global.devicePixelRatio = 3; global.innerWidth = 800; global.innerHeight = 450; global.addEventListener = () => {};
global.matchMedia = query => ({ matches: query === '(pointer: coarse)' });
global.THREE = require('three');
THREE.WebGLRenderer = class { setPixelRatio(ratio) { this.pixelRatio = ratio; } setSize() {} render() { this.calls = (this.calls || 0) + 1; } };
global.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ({ fillRect() {}, set fillStyle(v) {} }) }) };
const Levels = require('../js/levels.js'), { Sim } = require('../js/sim.js'); global.Levels = Levels; global.Sim = Sim;
require('../js/render.js');
const assert = require('assert');
let disposedGeometries = 0, disposedMaterials = 0, disposedTextures = 0;
const disposeGeometry = THREE.BufferGeometry.prototype.dispose;
const disposeMaterial = THREE.Material.prototype.dispose;
const disposeTexture = THREE.Texture.prototype.dispose;
THREE.BufferGeometry.prototype.dispose = function () { disposedGeometries++; return disposeGeometry.call(this); };
THREE.Material.prototype.dispose = function () { disposedMaterials++; return disposeMaterial.call(this); };
THREE.Texture.prototype.dispose = function () { disposedTextures++; return disposeTexture.call(this); };
const r = new Renderer({});
assert.strictEqual(r.r.pixelRatio, 1.5, 'coarse-pointer rendering caps device pixel ratio');
for (const n of [1, 35, 60, 100]) {
  const sim = new Sim(Levels.get(n)), wasLevelSet = r.sim !== null;
  const previousDisposals = disposedGeometries;
  r.setLevel(sim);
  if (wasLevelSet) assert(disposedGeometries > previousDisposals, 'previous level geometry is disposed');
  const disposalsBeforeRace = disposedGeometries;
  for (let i = 0; i < 1200; i++) { sim.step(1 / 60, { steer: Math.sin(i / 40), nitro: i % 300 < 60 }); sim.events.length = 0; r.draw(1 / 60); if (sim.status !== 'run') break; }
  assert(disposedGeometries > disposalsBeforeRace, 'traffic geometry is disposed as objects leave the scene');
  assert(r.r.calls > 100, 'rendered frames'); assert(r.map.size < 80, 'mesh pool bounded: ' + r.map.size);
  console.log('ok  render smoke level ' + n + ' (' + r.r.calls + ' frames, ' + r.map.size + ' live meshes)');
}
assert(disposedMaterials > 0 && disposedTextures > 0, 'old materials and textures are disposed on level changes');
