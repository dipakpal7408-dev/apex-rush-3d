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

  function profile(points, length, centerZ, material) {
    const shape = new THREE.Shape();
    points.forEach((p, i) => i ? shape.lineTo(p[0], p[1]) : shape.moveTo(p[0], p[1]));
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: length, bevelEnabled: true, bevelSegments: 1, bevelThickness: 0.045, bevelSize: 0.045
    });
    geo.translate(0, 0, centerZ - length / 2);
    return new THREE.Mesh(geo, material);
  }
  function addWheel(grp, x, z, tire, rim) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.28, 12), tire);
    wheel.rotation.z = Math.PI / 2; wheel.position.set(x, 0.39, z); grp.add(wheel);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.3, 10), rim);
    hub.rotation.z = Math.PI / 2; hub.position.set(x * 1.01, 0.39, z); grp.add(hub);
  }
  function makeCar(color, truck, model) {
    const grp = new THREE.Group(), body = M(color), glass = M(0x172b3b), dark = M(0x11151b);
    const tire = M(0x17191e), rim = M(0x87919b), headlight = M(0xfff0b2, true), tailLight = M(0xff3028, true);
    if (truck) {
      grp.add(
        box(2.18, 0.58, 6.0, dark, 0, 0.6, 0),
        box(2.12, 2.35, 4.15, M(0xd7d5cf), 0, 1.72, 0.72),
        box(2.08, 1.12, 1.72, body, 0, 1.13, -2.25),
        box(1.76, 0.82, 0.08, glass, 0, 1.67, -3.15),
        box(2.16, 0.24, 0.18, dark, 0, 0.56, -3.2),
        box(0.72, 0.28, 0.07, dark, 0, 1.03, -3.18),
        box(0.9, 0.18, 0.05, M(0xe8edf0), 0, 0.75, 3.76)
      );
      for (const z of [-2.55, -0.3, 2.05]) for (const x of [-1.05, 1.05]) addWheel(grp, x, z, tire, rim);
      for (const x of [-0.72, 0.72]) {
        grp.add(box(0.34, 0.18, 0.06, headlight, x, 0.72, -3.28));
        grp.add(box(0.34, 0.2, 0.06, tailLight, x, 0.72, 3.76));
      }
      for (let z = -0.9; z <= 2.4; z += 0.55) grp.add(box(0.035, 2.18, 0.045, M(0xb8b8b2), 1.075, 1.72, z));
    } else {
      const suv = model === 'suv', player = model === 'player';
      const roofY = suv ? 1.58 : player ? 1.37 : 1.46;
      const cabinW = suv ? 0.7 : 0.64;
      const roofLength = suv ? 1.85 : player ? 1.65 : 1.75;
      grp.add(profile([
        [-0.88, 0.26], [-1.0, 0.39], [-0.97, 0.66], [-0.78, 0.79],
        [0.78, 0.79], [0.97, 0.66], [1.0, 0.39], [0.88, 0.26]
      ], 4.25, 0, body));
      grp.add(profile([
        [-cabinW, 0.72], [-cabinW * 0.82, roofY - 0.12], [-cabinW * 0.58, roofY],
        [cabinW * 0.58, roofY], [cabinW * 0.82, roofY - 0.12], [cabinW, 0.72]
      ], roofLength, 0.12, glass));
      grp.add(
        box(1.12, 0.12, roofLength * 0.76, body, 0, roofY - 0.02, 0.12),
        box(1.95, 0.16, 0.24, body, 0, 0.4, -2.12),
        box(1.95, 0.16, 0.24, body, 0, 0.4, 2.12),
        box(0.78, 0.22, 0.08, dark, 0, 0.5, -2.19),
        box(0.72, 0.2, 0.07, M(0xdfe7ed), 0, 0.54, 2.2)
      );
      for (const x of [-0.665, 0.665]) {
        grp.add(
          box(0.045, 0.31, 0.63, glass, x, roofY - 0.34, -0.42),
          box(0.045, 0.31, 0.63, glass, x, roofY - 0.34, 0.42),
          box(0.12, 0.13, 0.22, body, x * 1.25, 1.02, -0.92),
          box(0.18, 0.07, 0.34, body, x * 1.34, 0.61, 0.18)
        );
        grp.add(box(0.32, 0.14, 0.07, headlight, x * 0.72, 0.58, -2.19));
        grp.add(box(0.32, 0.16, 0.07, tailLight, x * 0.72, 0.59, 2.19));
      }
      const wheelbase = player ? 1.36 : 1.32;
      for (const z of [-wheelbase, wheelbase]) for (const x of [-0.98, 0.98]) addWheel(grp, x, z, tire, rim);
      if (player || model === 'coupe') {
        grp.add(box(1.26, 0.08, 0.2, body, 0, 1.12, 1.72));
        for (const x of [-0.42, 0.42]) grp.add(box(0.08, 0.24, 0.08, dark, x, 1.02, 1.7));
      }
    }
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
      this.player = makeCar(CAR_COLORS[this.color % CAR_COLORS.length], false, 'player'); this.world.add(this.player);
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
      for (const c of sim.cars) { const m = this._mesh('c' + c.id, () => { const k = makeCar(TRAFFIC[c.color], c.truck, c.model); k.userData = {}; return k; }); m.position.set(c.x, 0, -(c.d - sim.dist)); }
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
