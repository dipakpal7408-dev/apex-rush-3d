/* three.js renderer. Reads a Sim and draws it; owns no game rules. Forward is -z, player sits at z=0. */
(function (g) {
  'use strict';
  const CAR_COLORS = [0xff3b30, 0x36d6ff, 0xffb000, 0x7be04a, 0xb06bff, 0xf3f1ea];
  const TRAFFIC = [0x5b6b82, 0x8a8f99, 0xc9533d, 0x3d7f8f, 0x9b8a4b, 0x6a4f8f];
  const M = (c, e) => new THREE.MeshLambertMaterial(e ? { color: c, emissive: c } : { color: c });
  const box = (w, h, d, mat, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); return m; };
  function disposeTree(root) {
    root.traverse(obj => {
      if (obj.geometry) obj.geometry.dispose();
      if (!obj.material) return;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const mat of mats) {
        for (const value of Object.values(mat)) if (value && value.isTexture) value.dispose();
        mat.dispose();
      }
    });
  }

  function makeCar(color, truck) {
    const grp = new THREE.Group(), body = M(color), glass = M(0x1b2a38), dark = M(0x111111);
    if (truck) {
      grp.add(box(2.1, 2.4, 5.6, M(0xd8d4c8), 0, 1.6, 0.4), box(2.0, 1.5, 1.6, body, 0, 1.1, -2.9));
    } else {
      grp.add(box(1.9, 0.6, 4.1, body, 0, 0.55, 0), box(1.6, 0.5, 2.0, glass, 0, 1.08, 0.25), box(1.9, 0.12, 0.5, dark, 0, 1.05, 1.85));
    }
    const wz = truck ? [-2.6, 2.2] : [-1.3, 1.3];
    for (const z of wz) for (const x of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.3, 12), dark);
      w.rotation.z = Math.PI / 2; w.position.set(x * 0.98, 0.38, z); grp.add(w);
    }
    const hz = truck ? -3.72 : -2.06, tz = truck ? 3.22 : 2.06;
    for (const x of [-0.65, 0.65]) { grp.add(box(0.4, 0.18, 0.06, M(0xfff3b0, true), x, 0.6, hz), box(0.4, 0.18, 0.06, M(0xff2a2a, true), x, 0.6, tz)); }
    return grp;
  }
  function makeProp(kind, color) {
    const grp = new THREE.Group(), trunk = M(0x6b4a2f);
    if (kind === 'tree' || kind === 'palm') {
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 3, 6), trunk); t.position.y = 1.5; grp.add(t);
      const k = new THREE.Mesh(kind === 'palm' ? new THREE.SphereGeometry(1.8, 8, 4) : new THREE.ConeGeometry(1.7, 4, 7), M(color)); k.position.y = kind === 'palm' ? 4 : 4.6; if (kind === 'palm') k.scale.y = 0.35; grp.add(k);
    } else if (kind === 'pine') {
      for (let i = 0; i < 3; i++) { const k = new THREE.Mesh(new THREE.ConeGeometry(2 - i * 0.5, 2.4, 7), M(color)); k.position.y = 2.2 + i * 1.5; grp.add(k); }
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 1.6, 6), trunk); t.position.y = 0.8; grp.add(t);
    } else if (kind === 'cactus') {
      grp.add(box(0.7, 3.4, 0.7, M(color), 0, 1.7, 0), box(0.5, 0.5, 0.5, M(color), 0.6, 1.9, 0), box(0.5, 1.2, 0.5, M(color), 0.85, 2.4, 0));
    } else {
      grp.add(box(0.3, 7, 0.3, M(0x222633), 0, 3.5, 0), box(1.6, 0.25, 0.25, M(color, true), 0, 6.9, 0), box(0.12, 5, 0.12, M(color, true), 0.2, 3.5, 0));
    }
    return grp;
  }
  function roadTexture(lanes, th) {
    const w = lanes * 64, cv = document.createElement('canvas'); cv.width = w; cv.height = 256;
    const x = cv.getContext('2d'); x.fillStyle = th.road; x.fillRect(0, 0, w, 256);
    for (let i = 0; i < 1500; i++) { x.fillStyle = 'rgba(255,255,255,' + Math.random() * 0.03 + ')'; x.fillRect(Math.random() * w, Math.random() * 256, 2, 2); }
    x.fillStyle = '#f3f1ea'; x.fillRect(4, 0, 5, 256); x.fillRect(w - 9, 0, 5, 256);
    for (let i = 1; i < lanes; i++) x.fillRect(i * 64 - 3, 0, 6, 108);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 300 / 12); t.anisotropy = 8; return t;
  }

  class Renderer {
    constructor(canvas) {
      this.coarsePointer = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
      this.maxPixelRatio = this.coarsePointer ? 1.5 : 2;
      this.r = new THREE.WebGLRenderer({ canvas: canvas, antialias: !this.coarsePointer, powerPreference: 'high-performance' });
      this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(62, 1, 0.1, 320);
      this.hemi = new THREE.HemisphereLight(0xffffff, 0x555555, 0.85); this.sun = new THREE.DirectionalLight(0xffffff, 0.8); this.sun.position.set(-20, 40, 20);
      this.scene.add(this.hemi, this.sun); this.world = new THREE.Group(); this.scene.add(this.world);
      this.map = new Map(); this.props = []; this.shake = 0; this.color = 0; this.sim = null; this.t = 0;
      this.resize(); window.addEventListener('resize', () => this.resize());
    }
    resize() {
      const w = window.innerWidth, h = window.innerHeight;
      this.r.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.maxPixelRatio));
      this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    }
    setColor(i) { this.color = i; }
    setLevel(sim) {
      this.sim = sim; const th = sim.lv.theme;
      while (this.world.children.length) {
        const child = this.world.children[0]; this.world.remove(child); disposeTree(child);
      }
      this.map.clear(); this.props = []; this.tex = null;
      this.scene.background = new THREE.Color(th.sky); this.scene.fog = new THREE.Fog(th.fog, 40, 230);
      this.hemi.intensity = th.night ? 0.55 : 0.85; this.sun.intensity = th.night ? 0.25 : 0.8;
      const ground = new THREE.Mesh(new THREE.PlaneGeometry(700, 700), M(th.ground)); ground.rotation.x = -Math.PI / 2; ground.position.set(0, -0.02, -100); this.world.add(ground);
      this.tex = roadTexture(sim.lanes, th);
      const road = new THREE.Mesh(new THREE.PlaneGeometry(sim.roadW, 300), new THREE.MeshLambertMaterial({ map: this.tex }));
      road.rotation.x = -Math.PI / 2; road.position.set(0, 0.01, -100); this.world.add(road);
      this.player = makeCar(CAR_COLORS[this.color % CAR_COLORS.length]); this.world.add(this.player);
      if (th.night) { const l = new THREE.PointLight(0xfff3b0, 1.1, 40); l.position.set(0, 3, -4); this.player.add(l); }
      const N = 22, sp = 18;
      for (let s = -1; s <= 1; s += 2) for (let k = 0; k < N; k++) {
        const p = makeProp(th.prop, th.propColor); p.userData = { d: k * sp + (s > 0 ? 0 : 9), side: s, off: 4 + Math.random() * 6, N: N * sp };
        this.world.add(p); this.props.push(p);
      }
    }
    _mesh(key, make) { let m = this.map.get(key); if (!m) { m = make(); this.map.set(key, m); this.world.add(m); } m.userData.seen = this.t; return m; }
    draw(dt) {
      const sim = this.sim; if (!sim) return; this.t += dt; const lv = sim.lv;
      this.tex.offset.y = sim.dist / 12;
      this.player.position.x = sim.x; this.player.rotation.z = -sim.steer * 0.05; this.player.rotation.y = -sim.steer * 0.12;
      this.player.visible = sim.inv <= 0 || Math.floor(this.t * 20) % 2 === 0;
      for (const c of sim.cars) { const m = this._mesh('c' + c.id, () => { const k = makeCar(TRAFFIC[c.color], c.truck); k.userData = {}; return k; }); m.position.set(c.x, 0, -(c.d - sim.dist)); }
      for (const p of sim.pickups) {
        const m = this._mesh('p' + p.id, () => { const k = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.12, 14), M(0xffc400, true)); k.rotation.x = Math.PI / 2; k.userData = {}; return k; });
        m.position.set(p.x, 0.9, -(p.d - sim.dist)); m.rotation.z += dt * 4;
      }
      for (const [k, m] of this.map) if (m.userData.seen !== this.t) { this.world.remove(m); disposeTree(m); this.map.delete(k); }
      for (const p of this.props) {
        const u = p.userData; let a = u.d - sim.dist; if (a < -10) { u.d += u.N; a += u.N; }
        p.position.set(u.side * (sim.roadW / 2 + u.off), 0, -a);
      }
      this.shake = Math.max(0, this.shake - dt * 2.2);
      const sx = (Math.random() - 0.5) * this.shake, sy = (Math.random() - 0.5) * this.shake, ratio = sim.speed / lv.maxSpeed;
      this.cam.position.set(sim.x * 0.55 + sx, 4 + sy, 9.2); this.cam.lookAt(sim.x * 0.35, 1.2, -14);
      const fov = 60 + ratio * 14 + (sim.boosting ? 10 : 0); if (Math.abs(this.cam.fov - fov) > 0.05) { this.cam.fov += (fov - this.cam.fov) * Math.min(1, dt * 6); this.cam.updateProjectionMatrix(); }
      this.r.render(this.scene, this.cam);
    }
  }
  g.Renderer = Renderer; g.CAR_COLORS = CAR_COLORS;
})(window);
