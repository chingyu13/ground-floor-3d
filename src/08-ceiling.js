// ---------- living-room ceiling and the boxed shutter (owner's photos 天化版_牆壁1–10) ----------
// Tray: outer opening in the flat band, two steps with notched corners, pressed-tile centre panel. Living room x ±196, north wall z −346.
const TRAY = { x: 146, zN: -286, zS: 246, step: 14, notch: 11, y: [289.5, 298, 306] };
const trayRect = k => [-TRAY.x + k * TRAY.step, TRAY.x - k * TRAY.step, TRAY.zN + k * TRAY.step, TRAY.zS - k * TRAY.step];
const notched = ([x0, x1, z0, z1], n) => [
  [x0 + n, z0],
  [x1 - n, z0],
  [x1 - n, z0 + n],
  [x1, z0 + n],
  [x1, z1 - n],
  [x1 - n, z1 - n],
  [x1 - n, z1],
  [x0 + n, z1],
  [x0 + n, z1 - n],
  [x0, z1 - n],
  [x0, z0 + n],
  [x0 + n, z0 + n],
];
const TRAY_OUT = () => notched(trayRect(0), TRAY.notch);
// ceiling height over a point of the living room (for things hanging from it)
const trayCeil = (x, z) => {
  const inR = k => {
    const [x0, x1, z0, z1] = trayRect(k);
    return x > x0 && x < x1 && z > z0 && z < z1;
  };
  return inR(1) ? TRAY.y[2] : inR(0) ? TRAY.y[1] : TRAY.y[0];
};
const ceilMat = (key, c, o = {}) =>
  smat(key, () => new THREE.MeshStandardMaterial({ color: new THREE.Color(c).convertSRGBToLinear(), roughness: 0.6, ...o }), true);
function trayTileMat() {
  // pressed ceiling board: a rosette in a square, 30 cm
  return smat(
    'trayTile',
    () => {
      const t = canvasTex(
        256,
        (c, s) => {
          c.fillStyle = '#cbb3a4';
          c.fillRect(0, 0, s, s);
          c.strokeStyle = '#f3ece4';
          c.lineWidth = 6;
          c.strokeRect(14, 14, s - 28, s - 28);
          c.lineWidth = 3;
          for (let i = 0; i < 16; i++) {
            c.beginPath();
            c.moveTo(4 + i * 16, 4);
            c.lineTo(4 + i * 16, 10);
            c.stroke();
          }
          for (const [r, w] of [
            [92, 5],
            [74, 3],
            [52, 8],
            [30, 4],
            [14, 6],
          ]) {
            c.lineWidth = w;
            c.beginPath();
            c.arc(s / 2, s / 2, r, 0, Math.PI * 2);
            c.stroke();
          }
          c.fillStyle = '#f3ece4';
          for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            c.beginPath();
            c.ellipse(s / 2 + Math.cos(a) * 63, s / 2 + Math.sin(a) * 63, 6, 2.5, a, 0, Math.PI * 2);
            c.fill();
          }
          for (const [x, y] of [
            [34, 34],
            [s - 34, 34],
            [34, s - 34],
            [s - 34, s - 34],
          ]) {
            c.beginPath();
            c.arc(x, y, 9, 0, Math.PI * 2);
            c.fill();
          }
        },
        30,
      );
      return new THREE.MeshStandardMaterial({ map: t, roughness: 0.85, emissive: 0x2a2622 });
    },
    true,
  );
}
function floralGlassMat() {
  // one panel: a green vine with pastel flowers on pale glass
  return smat(
    'floralGlass',
    () => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 192;
      const x = c.getContext('2d'),
        r = rng(53);
      x.fillStyle = '#e4ebe2';
      x.fillRect(0, 0, 512, 192);
      x.strokeStyle = '#3f7d34';
      x.lineWidth = 4;
      x.beginPath();
      x.moveTo(0, 150);
      x.bezierCurveTo(150, 20, 300, 190, 512, 60);
      x.stroke();
      for (let i = 0; i < 14; i++) {
        x.fillStyle = i % 2 ? '#4f9440' : '#6aa957';
        x.beginPath();
        x.ellipse(20 + r() * 470, 40 + r() * 120, 20, 8, r() * 3, 0, Math.PI * 2);
        x.fill();
      }
      for (const [fx, fy, col] of [
        [120, 80, '#e2b6cf'],
        [330, 120, '#efd88a'],
        [440, 60, '#c4b2e4'],
      ]) {
        x.fillStyle = col;
        for (let k = 0; k < 5; k++) {
          x.beginPath();
          x.arc(fx + Math.cos(k * 1.26) * 16, fy + Math.sin(k * 1.26) * 16, 14, 0, Math.PI * 2);
          x.fill();
        }
        x.fillStyle = '#c58a2e';
        x.beginPath();
        x.arc(fx, fy, 7, 0, Math.PI * 2);
        x.fill();
      }
      const t = new THREE.CanvasTexture(c);
      t.encoding = THREE.sRGBEncoding;
      return new THREE.MeshStandardMaterial({ map: t, roughness: 0.25, emissive: 0x262a24, side: THREE.DoubleSide });
    },
    true,
  );
}
// a box along a plan segment (p→q), bottom at y; off moves it toward the left normal (the inside of the opening)
function segBox(g, p, q, y, h, d, m, off = 0) {
  const dx = q[0] - p[0],
    dz = q[1] - p[1],
    L = Math.hypot(dx, dz),
    b = new THREE.Mesh(new THREE.BoxGeometry(L + d, h, d), m);
  b.position.set((p[0] + q[0]) / 2 - (dz / L) * off, y + h / 2, (p[1] + q[1]) / 2 + (dx / L) * off);
  b.rotation.y = -Math.atan2(dz, dx);
  g.add(b);
  return b;
}
function livingTray(g, zBox) {
  // zBox: north face of the shutter box
  const lid = (outer, y, m, hole) => {
    const sh = new THREE.Shape(outer.map(p => new THREE.Vector2(...p)));
    if (hole) sh.holes.push(new THREE.Path(hole.map(p => new THREE.Vector2(...p))));
    const c = new THREE.Mesh(new THREE.ShapeGeometry(sh), m);
    c.rotation.x = Math.PI / 2;
    c.position.y = y;
    g.add(c);
  };
  const [o0, o1] = [0, 1].map(k => notched(trayRect(k), TRAY.notch)),
    white = WALL_M.crown(),
    purple = ceilMat('trayPurple', '#9d93d8', { roughness: 0.5 });
  lid(o0, TRAY.y[1], WALL_M.ceiling(), o1);
  lid(o1, TRAY.y[2], trayTileMat());
  [o0, o1].forEach((o, k) => {
    const y0 = TRAY.y[k],
      h = TRAY.y[k + 1] - y0;
    o.forEach((p, i) => {
      const q = o[(i + 1) % o.length];
      segBox(g, p, q, y0, h, 0.8, white, -0.4); // riser
      segBox(g, p, q, y0 - 3.5, 4, 3.4, white, 1.3); // moulding at the step's edge
      segBox(g, p, q, y0 - 0.3, 1.6, 0.5, purple, 3.2); // purple line inside the moulding
      segBox(g, p, q, y0 + h * 0.45, 1.4, 0.3, purple, 0.15);
    });
  });
  // downlights in the flat band
  const can = ceilMat('downRim', '#f2f0ea'),
    lit = ceilMat('downLit', '#fffaf0', { emissive: new THREE.Color('#fff3d6'), emissiveIntensity: 0.8 });
  for (const [x, z] of [
    [-171, -220],
    [-171, -20],
    [-171, 180],
    [171, -220],
    [171, -20],
    [171, 180],
    [-90, -318],
    [90, -318],
    [-90, zBox - 30],
    [90, zBox - 30],
  ]) {
    Cyl(g, 5, 5, 0.6, can, x, TRAY.y[0] - 0.6, z, 20);
    Cyl(g, 3.4, 3.4, 0.3, lit, x, TRAY.y[0] - 0.8, z, 20);
  }
  // stained-glass fascia toward the garage: five floral panels in a white frame, hung from the band
  const gz = zBox - 3,
    yb = 262,
    yt = TRAY.y[0],
    gl = floralGlassMat();
  B(g, 392, 3, 3, white, 0, yb, gz);
  B(g, 392, 3, 3, white, 0, yt - 3, gz);
  for (let i = 0; i <= 5; i++) B(g, 3, yt - yb, 3, white, -196 + 1.5 + (i * (392 - 3)) / 5, yb, gz);
  for (let i = 0; i < 5; i++) {
    const w = (392 - 3) / 5 - 3,
      p = new THREE.Mesh(new THREE.PlaneGeometry(w, yt - yb - 6), gl);
    p.position.set(-196 + 3 + w / 2 + (i * (392 - 3)) / 5, (yb + yt) / 2, gz);
    p.rotation.y = Math.PI; // faces the living room
    g.add(p);
  }
  B(g, 392, yt - yb, 0.8, white, 0, yb, gz + 1.2); // light-box back, white from the garage
}
// The old front's rolling shutter, boxed in under the garage ceiling; the west end is a sloped facet down to the box (photos 4, 7)
function shutterBox(g, w, zN, zS, yb, yt) {
  const m = WALL_M.ceiling();
  B(g, w, yt - yb, zS - zN, m, 0, yb, (zN + zS) / 2);
  const s = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(40, yt - yb), new THREE.Vector2(0, yt - yb)]),
    e = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 44, bevelEnabled: false }), m);
  e.rotation.y = -Math.PI / 2; // shape x → world +z, extrusion → world −x
  e.position.set(-w / 2 + 44, yb, zS);
  g.add(e);
}
function ceilSpeaker(g, x, z, y) {
  Cyl(g, 1.4, 1.4, 12, '#1b1c1e', x, y - 12, z, 10);
  B(g, 26, 17, 18, '#1b1c1e', x, y - 29, z, 1);
}
function ceilingFan(g, x, z, y) {
  const brass = mat('#c9a457', { roughness: 0.3, metalness: 0.7 }),
    wood = mat('#8a4a26', { roughness: 0.45 });
  Cyl(g, 7, 7, 3, brass, x, y - 3, z, 20);
  Cyl(g, 1.2, 1.2, 18, brass, x, y - 21, z, 10);
  Cyl(g, 11, 13, 12, wood, x, y - 33, z, 24);
  Cyl(g, 6, 6, 4, brass, x, y - 37, z, 20);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.3,
      q = new THREE.Group();
    q.position.set(x, y - 30, z);
    q.rotation.y = a;
    B(q, 16, 1.2, 3, brass, 15, 0, 0);
    const bl = B(q, 58, 0.9, 13, wood, 51, 0.6, 0, 0.4);
    bl.rotation.x = 0.12;
    g.add(q);
  }
  Cyl(g, 0.2, 0.2, 60, '#b9a36a', x + 4, y - 97, z, 4);
}
function tubeLight(g, x, z, y) {
  B(g, 124, 4, 14, mat('#e8dcc0', { roughness: 0.4 }), x, y - 4, z, 1);
  const t = mat('#ffffff', { emissive: '#fffdf2', emissiveIntensity: 0.9 });
  for (const dz of [-3.5, 3.5]) {
    const c = Cyl(g, 1.6, 1.6, 118, t, 0, 0, 0, 10);
    c.rotation.z = Math.PI / 2;
    c.position.set(x, y - 6, z + dz);
  }
}
function bulbLight(g, x, z, y) {
  Cyl(g, 21, 23, 4, mat('#ecd9a8', { roughness: 0.5 }), x, y - 4, z, 12);
  Cyl(g, 15, 17, 3, mat('#f4f1ea', { roughness: 0.4 }), x, y - 7, z, 24);
  const b = mat('#ffffff', { emissive: '#fff4dc', emissiveIntensity: 0.8 });
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    Cyl(g, 4, 4, 5, '#eef0f2', x + Math.cos(a) * 8, y - 12, z + Math.sin(a) * 8, 12);
    P(g, new THREE.SphereGeometry(3.6, 14, 10), b, x + Math.cos(a) * 8, y - 14, z + Math.sin(a) * 8);
  }
}
