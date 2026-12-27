// ---------- decorations the family owns (photos in 既有裝飾品/): each is built at the origin, bottom at y 0, front to +z
// place one with decor(parent, key, x, y, z, ry); sizes are estimates from the photos (cm, [w, h, d])
const decorMats = {};
// a flat printed face: draw(ctx, W, H) on a canvas of the face's proportions
function decorFace(key, w, h, draw) {
  if (!decorMats[key]) {
    const c = document.createElement('canvas'),
      k = 256 / Math.max(w, h);
    c.width = Math.round(w * k);
    c.height = Math.round(h * k);
    draw(c.getContext('2d'), c.width, c.height);
    const t = new THREE.CanvasTexture(c);
    t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 4;
    decorMats[key] = new THREE.MeshStandardMaterial({ map: t, roughness: 0.55 });
  }
  return decorMats[key];
}
const decorText = (x, text, px, color, cx, cy, font = 'serif') => {
  x.fillStyle = color;
  x.font = `700 ${px}px ${font}`;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(text, cx, cy);
};
// a turned shape from [radius, height] pairs
const decorLathe = (g, pts, c, y = 0, opts, seg = 24) =>
  P(
    g,
    new THREE.LatheGeometry(
      pts.map(([r, h]) => new THREE.Vector2(r, h)),
      seg,
    ),
    c,
    0,
    y,
    0,
    { side: THREE.DoubleSide, ...opts },
  );
// a tapered limb between two points of the x/y plane
function decorLimb(g, x1, y1, x2, y2, r1, r2, c, z = 0) {
  const m = Cyl(g, r2, r1, Math.hypot(x2 - x1, y2 - y1), c, 0, 0, 0, 10);
  m.position.set((x1 + x2) / 2, (y1 + y2) / 2, z);
  m.rotation.z = -Math.atan2(x2 - x1, y2 - y1);
  return m;
}
const decorBall = (g, r, c, x, y, z, opts, sx = 1, sy = 1, sz = 1) => {
  const m = P(g, new THREE.SphereGeometry(r, 16, 12), c, x, y, z, opts);
  m.scale.set(sx, sy, sz);
  return m;
};
const GOLD = { roughness: 0.35, metalness: 0.35 },
  SILVER = { roughness: 0.3, metalness: 0.3 }; // low metalness: the scene has no environment map
// trophy: block base with a printed plate, stem, cup, ribbons
function decorTrophy(g, o) {
  const { base, bh, cup, h, plate } = o,
    cy = h - cup[1];
  B(g, base, bh, base * 0.8, o.baseC, 0, 0, 0, 0.4);
  P(
    g,
    new THREE.PlaneGeometry(base * 0.7, bh * 0.8),
    decorFace('trophy' + plate, base * 0.7, bh * 0.8, (x, W, H) => {
      x.fillStyle = '#e9c860';
      x.fillRect(0, 0, W, H);
      decorText(x, plate, H * 0.2, '#b3261e', W / 2, H / 2);
    }),
    0,
    bh / 2,
    base * 0.4 + 0.06,
  );
  Cyl(g, 1, 1.8, cy - bh, o.metal, 0, bh, 0, 12);
  decorBall(g, 1.9, o.metal, 0, bh + (cy - bh) * 0.55, 0, undefined, 1, 0.8, 1);
  decorLathe(
    g,
    [
      [0.8, 0],
      [cup[0] * 0.55, cup[1] * 0.18],
      [cup[0] * 0.9, cup[1] * 0.55],
      [cup[0], cup[1]],
    ],
    o.cupC || o.metal,
    cy,
  );
  if (o.ears)
    for (const s of [-1, 1]) {
      const t = P(
        g,
        new THREE.TorusGeometry(cup[1] * 0.3, 0.45, 6, 14, Math.PI),
        mat('#d4af37', GOLD),
        s * cup[0] * 0.95,
        cy + cup[1] * 0.55,
        0,
      );
      t.rotation.z = -s * (Math.PI / 2);
    }
  if (o.lid) {
    decorLathe(
      g,
      [
        [cup[0], 0],
        [cup[0] * 0.6, 2],
        [0.6, 3.2],
      ],
      o.cupC || o.metal,
      h,
    );
    decorBall(g, 0.9, mat('#d4af37', GOLD), 0, h + 3.8, 0);
  }
  if (o.top) {
    const y0 = h + (o.lid ? 4 : 0);
    Cyl(g, 0.5, 0.7, o.top - y0 - 5, o.metal, 0, y0, 0, 8);
    const d = Cyl(g, 2.8, 2.8, 0.6, mat('#d4af37', GOLD), 0, 0, 0, 16); // emblem disc on top
    d.rotation.x = Math.PI / 2;
    d.position.set(0, o.top - 2.8, 0);
    for (const s of [-1, 1]) B(g, 1.2, 6, 0.3, o.metal, s * 2.6, o.top - 9, 0).rotation.z = -s * 0.5;
  }
  for (const s of o.ribbons || [])
    B(g, 0.9, cup[1] * 1.5, 0.15, s > 0 ? '#c0392b' : '#d8cdb8', s * cup[0] * 0.75, cy - cup[1] * 0.9, cup[0] * 0.5).rotation.z = s * 0.12;
}
// award certificate in a wood frame, leaning back on its stand
function decorPlaque(g, w, h, text, wood = '#5a2a1c') {
  const q = new THREE.Group();
  B(q, w, h, 1.4, wood, 0, 0, 0, 0.2);
  P(
    q,
    new THREE.PlaneGeometry(w - 3.2, h - 3.2),
    decorFace('plaque' + text, w - 3.2, h - 3.2, (x, W, H) => {
      x.fillStyle = '#e4bf52';
      x.fillRect(0, 0, W, H);
      x.strokeStyle = '#b3261e';
      x.lineWidth = W * 0.025;
      x.strokeRect(W * 0.07, H * 0.06, W * 0.86, H * 0.88);
      decorText(x, text, W * 0.2, '#b3261e', W / 2, H * 0.45);
      x.fillStyle = '#8a6a25';
      for (let i = 0; i < 3; i++) x.fillRect(W * (0.2 + i * 0.07), H * 0.7, W * 0.02, H * 0.16);
      for (let i = 0; i < 3; i++) x.fillRect(W * (0.66 + i * 0.07), H * 0.14, W * 0.02, H * 0.2);
    }),
    0,
    h / 2,
    0.76,
  );
  q.rotation.x = -0.14;
  q.position.z = 1.5;
  g.add(q);
  B(g, 3, h * 0.75, 0.5, shade(wood, 0.8), 0, 0, -h * 0.1).rotation.x = 0.28;
}
// engraved board standing against the wall (association anniversary / contractor licence)
function decorBoard(g, w, h, key, bg, draw, opts) {
  B(g, w, h, 1.2, mat(bg, opts), 0, 0, 0, 0.15).rotation.x = -0.06;
  const f = P(g, new THREE.PlaneGeometry(w - 0.6, h - 0.6), decorFace(key, w, h, draw), 0, h / 2, 0.68);
  f.rotation.x = -0.06;
}
function decorHorse(g, c = '#5a3f2a') {
  const k = 0.7,
    q = new THREE.Group(),
    L = (a, b, d, e, r1, r2, z) => decorLimb(q, a, b, d, e, r1, r2, c, z);
  decorBall(q, 9, shade(c, 0.8), 0, 0.6, 0, undefined, 1.25, 0.09, 0.7);
  for (const z of [-2.2, 2.2]) {
    L(-5, 1.2, -7.5, 9, 1, 1.3, z);
    L(-7.5, 9, -3, 17, 1.4, 2.6, z); // hind leg
    L(5.5, 25, 11.5, 22.5, 1.9, 1.1, z);
    L(11.5, 22.5, 10 + z * 0.6, 16, 1.1, 0.8, z); // foreleg, bent
  }
  L(-3.5, 15, 5.5, 27.5, 4.6, 4.2, 0); // body
  decorBall(q, 4.7, c, -3.5, 15.5, 0);
  decorBall(q, 4.3, c, 5.5, 27.5, 0);
  L(5.5, 28, 9.5, 36, 3.3, 2.1, 0); // neck
  L(9, 36, 14, 38.5, 2.2, 1.3, 0); // head, thrown up
  for (const z of [-0.9, 0.9]) L(8.6, 37.5, 8, 39.6, 0.6, 0.2, z);
  L(4.2, 29, 7.6, 36.5, 1.6, 1, 0).scale.z = 0.35; // mane
  L(-5.5, 15, -10.5, 5, 1.5, 0.5, 0); // tail
  q.scale.setScalar(k);
  g.add(q);
}
function decorPothos(g) {
  const r = rng(11),
    glass = new THREE.MeshStandardMaterial({ color: 0xdfeee8, transparent: true, opacity: 0.35, roughness: 0.05 });
  decorLathe(
    g,
    [
      [3.5, 0],
      [6.5, 2.5],
      [7, 6],
      [5.8, 9.5],
      [4.4, 11],
    ],
    glass,
    0,
  );
  Cyl(g, 6.2, 5, 3.5, mat('#7c8a5a', { transparent: true, opacity: 0.55 }), 0, 0.6, 0, 20);
  for (let i = 0; i < 9; i++) {
    const a = r() * 6.28,
      len = 6 + r() * 9,
      hx = Math.cos(a) * len,
      hz = Math.sin(a) * len * 0.7,
      hy = 12 + r() * 10;
    const s = decorLimb(g, 0, 9, Math.hypot(hx, hz), hy, 0.25, 0.2, '#5f8f4e');
    s.rotation.order = 'YZX';
    s.rotation.y = -Math.atan2(hz, hx);
    s.position.set(hx / 2, (9 + hy) / 2, hz / 2);
    const leaf = decorBall(g, 2.6, ['#4e7d43', '#5f8f4e', '#6b9a57'][i % 3], hx, hy, hz, undefined, 1.2, 0.15, 0.9);
    leaf.rotation.set(0.7 + r() * 0.5, r() * 0.6 - 0.3, r() * 0.6 - 0.3); // faces tipped to the front
  }
}
function decorOwls(g) {
  const bark = '#6a4a2c',
    cut = '#c9a56c';
  B(g, 15, 1.4, 7, bark, 0, 0, 0, 0.5);
  [
    [-3.6, 4.6, -0.12],
    [3.4, 4, 0.1],
  ].forEach(([x, r, tilt]) => {
    const q = new THREE.Group();
    Cyl(q, r, r, 3.6, bark, 0, 0, 0, 18).rotation.x = Math.PI / 2;
    Cyl(q, r - 0.5, r - 0.5, 0.2, cut, 0, 0, 0, 18).rotation.x = Math.PI / 2;
    q.children[1].position.set(0, 0, 1.85);
    for (const s of [-1, 1]) {
      const e = Cyl(q, r * 0.42, r * 0.42, 0.8, cut, 0, 0, 0, 14);
      e.rotation.x = Math.PI / 2;
      e.position.set(s * r * 0.42, r * 0.3, 2.3);
      const p = Cyl(q, r * 0.2, r * 0.2, 0.3, '#1c1a18', 0, 0, 0, 12);
      p.rotation.x = Math.PI / 2;
      p.position.set(s * r * 0.42, r * 0.3, 2.8);
      B(q, r * 0.7, 0.6, 2.4, bark, s * r * 0.85, -r * 0.2, 0.6).rotation.z = s * 0.9; // wing
    }
    const beak = P(q, new THREE.ConeGeometry(0.7, 1.6, 6), '#3a2a1a', 0, -r * 0.05, 2.6);
    beak.rotation.x = Math.PI / 2;
    q.position.set(x, 1.4 + r, 0);
    q.rotation.z = tilt;
    g.add(q);
  });
}
// lidded wooden jar turned from one burl, on a black stand
function decorJar(g) {
  const c = mat('#b5672c', { roughness: 0.3 }),
    blk = mat('#1f1a18', { roughness: 0.4 });
  Cyl(g, 6.5, 7.5, 2, blk, 0, 2, 0, 20);
  for (let i = 0; i < 4; i++) B(g, 2, 2.2, 2, blk, Math.cos(i * 1.57 + 0.78) * 5.5, 0, Math.sin(i * 1.57 + 0.78) * 5.5, 0.4);
  decorBall(g, 11, c, 0, 11.5, 0, undefined, 1, 0.72, 1);
  Cyl(g, 2.6, 3.2, 0.8, mat('#d39a45', { roughness: 0.3 }), 0, 19, 0, 16);
  decorBall(g, 1.7, mat('#d39a45', { roughness: 0.3 }), 0, 21.2, 0, undefined, 1, 1.2, 1);
}
function decorVase(g) {
  const c = mat('#efece4', { roughness: 0.25 });
  decorLathe(
    g,
    [
      [4.5, 0],
      [6.6, 3],
      [6.8, 8],
      [5, 12.5],
      [1.6, 14.5],
      [1.5, 16],
      [1.9, 16.6],
    ],
    c,
    0,
  );
  P(
    g,
    new THREE.PlaneGeometry(4, 5),
    decorFace('vaseink', 4, 5, (x, W, H) => {
      x.fillStyle = '#efece4';
      x.fillRect(0, 0, W, H);
      decorText(x, '彩', H * 0.6, '#2b2b2b', W / 2, H / 2);
    }),
    0,
    6.5,
    6.85,
  );
}
// ceramic liquor flask in its open gift box: pink box, orange satin, the red lid stands open at the right
function decorFlaskBox(g) {
  const w = 24,
    h = 32,
    d = 8,
    pink = '#d6337f';
  B(g, w, h, 1, pink, 0, 0, -d / 2 + 0.5);
  B(g, w, 1, d, pink, 0, 0, 0);
  B(g, w, 1, d, pink, 0, h - 1, 0);
  for (const s of [-1, 1]) B(g, 1, h, d, pink, s * (w / 2 - 0.5), 0, 0);
  B(g, w - 2, h - 2, 2.5, mat('#f0a033', { roughness: 0.35 }), 0, 1, -d / 2 + 2.2, 1);
  const lid = B(g, w, h, 0.8, '#a3211c', w / 2 + 9, 0, 3);
  lid.rotation.y = -1.1;
  const cel = mat('#eef0ec', { roughness: 0.2 });
  const body = Cyl(g, 8.5, 8.5, 4.5, cel, 0, 0, 0, 28);
  body.rotation.x = Math.PI / 2;
  body.position.set(0, 12.5, 1.6);
  const seal = Cyl(g, 5, 5, 0.3, mat('#d4af37', GOLD), 0, 0, 0, 24);
  seal.rotation.x = Math.PI / 2;
  seal.position.set(0, 12.5, 4);
  B(g, 7, 2.5, 4, cel, 0, 2.6, 1.6, 0.6);
  Cyl(g, 2, 2.6, 4, cel, 0, 20.5, 1.6, 14);
  Cyl(g, 2.2, 2.2, 2.6, mat('#c9a14a', GOLD), 0, 24.5, 1.6, 14);
  Cyl(g, 2.25, 2.25, 0.8, '#b3261e', 0, 25, 1.6, 14);
  for (const s of [-1, 1]) P(g, new THREE.TorusGeometry(1.9, 0.5, 6, 12), cel, s * 4.2, 21.5, 1.6);
}
// banded onyx ball on a jade ring
function decorStoneBall(g, c = '#d9c9a8') {
  P(g, new THREE.TorusGeometry(1.8, 0.6, 8, 18), mat('#3f8a5f', { roughness: 0.3 }), 0, 0.6, 0).rotation.x = Math.PI / 2;
  decorBall(g, 3.2, mat(c, { roughness: 0.2 }), 0, 3.8, 0);
  for (const [y, k] of [
    [3, 0.94],
    [4.6, 0.93],
  ])
    P(g, new THREE.TorusGeometry(3.2 * k, 0.22, 6, 20), mat(shade(c, 0.75), { roughness: 0.2 }), 0, y, 0).rotation.x = Math.PI / 2;
}
function decorGourd(g) {
  const c = mat('#b9793f', { roughness: 0.4 });
  decorBall(g, 3, c, 0, 2.8, 0);
  decorBall(g, 2, c, 0, 6.8, 0);
  Cyl(g, 0.7, 0.9, 1.6, c, 0, 8.2, 0, 10);
}
// built along +x, then turned so the animal faces the front (+z)
const decorFront = g => {
  const q = new THREE.Group();
  q.rotation.y = -Math.PI / 2;
  g.add(q);
  return q;
};
function decorPig(g, k, c, medal) {
  const q = decorFront(g),
    m = typeof c === 'string' ? mat(c, { roughness: 0.3 }) : c;
  q.scale.setScalar(k);
  decorBall(q, 9, m, 0, 10.5, 0, undefined, 1.45, 1, 1);
  decorBall(q, 6.6, m, 11.5, 10, 0);
  const sn = Cyl(q, 2.8, 3, 3, m, 0, 0, 0, 14);
  sn.rotation.z = Math.PI / 2;
  sn.position.set(18, 8.6, 0);
  for (const s of [-1, 1]) {
    const e = P(q, new THREE.ConeGeometry(2.4, 4.5, 8), m, 10.5, 16, s * 4);
    e.rotation.set(s * 0.5, 0, -0.5);
    for (const x of [-7, 7]) Cyl(q, 2.4, 2.2, 4, m, x, 0, s * 4.5, 10);
  }
  decorBall(q, 1.2, m, -13, 12, 0);
  if (medal) {
    const d = Cyl(q, 2.6, 2.6, 0.4, mat('#c9a14a', GOLD), 0, 0, 0, 18);
    d.rotation.x = Math.PI / 2;
    d.position.set(13, 5, 6.2);
  }
}
function decorPigs3(g) {
  [-4.2, 0, 4.2].forEach(x => {
    const q = new THREE.Group();
    decorPig(q, 0.16, '#d9a06a');
    q.position.x = x;
    g.add(q);
  });
}
function decorElephant(g, k = 1) {
  const q = new THREE.Group(), // side on, head to the right
    m = mat('#1d1b1c', { roughness: 0.35 }),
    iv = mat('#efe9da', { roughness: 0.3 });
  g.add(q);
  q.scale.setScalar(k);
  decorBall(q, 6, m, 0, 11, 0, undefined, 1.35, 1, 0.9);
  decorBall(q, 4.2, m, 8.5, 13, 0);
  decorLimb(q, 11, 12.5, 12.5, 3, 1.7, 0.8, m);
  for (const s of [-1, 1]) {
    decorBall(q, 3.2, m, 6.2, 12.6, s * 3.7, undefined, 0.9, 1, 0.25);
    decorLimb(q, 10.5, 10.5, 13.5, 8.5, 0.5, 0.2, iv, s * 1.8);
    for (const x of [-5, 4.5]) Cyl(q, 1.9, 2, 6.5, m, x, 0, s * 3, 10);
  }
  decorLimb(q, -8, 11, -9, 5, 0.5, 0.3, m);
}
function decorAlpaca(g) {
  const fur = mat('#f1ebe0', { roughness: 1 }),
    brown = mat('#8a5a36', { roughness: 1 });
  decorBall(g, 4.6, brown, 0, 5.2, 0, undefined, 1, 1.05, 0.9);
  for (const s of [-1, 1]) decorBall(g, 1.8, brown, s * 2.6, 1.5, 1.5);
  decorBall(g, 3.9, fur, 0, 10, 0.4);
  decorBall(g, 3.2, fur, 0, 14, 0.8);
  decorBall(g, 1.5, fur, 0, 13.4, 3.6);
  decorBall(g, 0.35, '#1c1a18', 0, 13.3, 5);
  for (const s of [-1, 1]) {
    P(g, new THREE.ConeGeometry(0.8, 2, 6), brown, s * 1.6, 17.2, 0.4);
    decorBall(g, 0.3, '#1c1a18', s * 1.3, 14.6, 3.6);
  }
  ['#2f7d4f', '#e0b021', '#c0392b'].forEach((c, i) => {
    P(g, new THREE.TorusGeometry(3.7, 0.35, 6, 18), c, 0, 7.6 + i * 0.7, 0.4).rotation.x = Math.PI / 2;
  });
}
// reclining laughing Buddha carved in dark wood, head to the right
function decorBuddha(g) {
  const m = mat('#2a1a1c', { roughness: 0.3 });
  decorBall(g, 6.5, m, -2, 6, 0, undefined, 2, 0.85, 0.9);
  decorBall(g, 6, m, 0, 7, 2.5);
  decorBall(g, 4.6, m, 10.5, 10, 0.5);
  for (const s of [-1, 1]) decorBall(g, 1.3, m, 10.5 + s * 4.4, 9.5, 0.5, undefined, 0.5, 1.4, 1);
  decorLimb(g, 6, 5, 12.5, 5.5, 2, 1.6, m, 3);
  decorBall(g, 3.4, m, -10, 7.5, 1.5);
  decorLimb(g, -10, 7, -15, 2.5, 2.4, 1.6, m, 2);
  decorBall(g, 4, m, -6, 4, -3.5, undefined, 1.3, 0.9, 1);
  B(g, 30, 1, 12, m, -1, 0, 0, 0.4);
}
// jade carp leaping from lotus and pebbles, on a carved wood base
function decorCarp(g) {
  const jade = mat('#8fb39a', { roughness: 0.3 }),
    dark = mat('#4f6b5c', { roughness: 0.3 }),
    pale = mat('#cfd9bd', { roughness: 0.35 });
  B(g, 18, 3, 10, '#8a4a2a', 0, 0, 0, 1.2);
  [
    [-4, 5, 4.5],
    [1, 4.5, 3.5],
    [5.5, 4.6, 3.2],
  ].forEach(([x, y, r]) => decorBall(g, r, pale, x, y, 1, undefined, 1.2, 0.7, 1));
  decorBall(g, 1.6, '#d98a6a', 4, 6.6, 3, undefined, 1.2, 0.7, 1);
  decorLimb(g, 0, 5, 0.5, 12, 1, 1, dark);
  Cyl(g, 3.6, 3.6, 0.5, mat('#d9c9a0', { roughness: 0.4 }), -5.5, 10, 2, 14).rotation.z = 0.3;
  const q = new THREE.Group();
  decorBall(q, 5, jade, 0, 0, 0, undefined, 0.8, 1.75, 0.6);
  decorBall(q, 4.3, dark, 0, 6, 0, undefined, 0.85, 1.1, 0.65);
  decorBall(q, 0.8, pale, 1.2, 6.6, 2.4);
  decorBall(q, 4.5, jade, -1, -9.5, 0, undefined, 1.3, 0.75, 0.15);
  for (const s of [-1, 1]) decorBall(q, 2.6, jade, s * 4.6, -1, 0, undefined, 1, 0.5, 0.15);
  for (let i = 0; i < 4; i++) decorBall(q, 0.9, dark, 0.6 + i * 0.5, 11.5 + i * 1.5, 0);
  q.position.set(0.5, 19, 0);
  q.rotation.z = -0.4;
  g.add(q);
}
// porcelain cabbage with a red knot and tassel, leaning in its wood stand
function decorCabbage(g) {
  const wood = '#6a2c2c',
    w = 26;
  B(g, w, 1.2, 12, wood, 0, 0, 0);
  for (const s of [-1, 1]) B(g, 1.2, 13, 12, wood, s * (w / 2 - 0.6), 0, 0);
  const q = new THREE.Group(),
    white = mat('#f3f1ea', { roughness: 0.2 });
  decorBall(q, 7, white, 0, 0, 0, undefined, 2, 1, 0.95);
  [
    [13, 1, 0, '#8fb9a6'],
    [14.5, -2, 2, '#6fa58c'],
    [15, 3, -1.5, '#a9cbb9'],
    [16.5, 0.5, 0.5, '#5c9a80'],
  ].forEach(([x, y, z, c]) => decorBall(q, 4.5, mat(c, { roughness: 0.25 }), x, y, z, undefined, 1.3, 0.75, 0.8));
  q.position.set(-1, 14.5, 0);
  q.rotation.z = 0.62;
  g.add(q);
  const red = '#c0392b';
  P(g, new THREE.TorusGeometry(2, 0.6, 6, 14), red, -5, 14, 7.2);
  P(g, new THREE.TorusGeometry(1.3, 0.5, 6, 14), red, -5, 14, 7.6).rotation.z = 0.8;
  B(g, 3.4, 11, 1.2, red, -9, 2, 7.4, 0.5).rotation.z = -0.35;
}
// a turned vase glazed in bands: bands = [[top height, colour], ...] from the bottom up
function decorBands(g, pts, bands, y = 0) {
  let lo = pts[0][1];
  const at = h => {
    const i = pts.findIndex(p => p[1] >= h),
      a = pts[Math.max(i - 1, 0)],
      b = pts[i];
    return a === b || b[1] === a[1] ? b[0] : a[0] + ((b[0] - a[0]) * (h - a[1])) / (b[1] - a[1]);
  };
  for (const [hi, c] of bands) {
    decorLathe(g, [[at(lo), lo], ...pts.filter(p => p[1] > lo && p[1] < hi), [at(hi), hi]], mat(c, { roughness: 0.2 }), y);
    lo = hi;
  }
}
function decorCrystalVase(g) {
  decorBands(
    g,
    [
      [3.6, 0],
      [4.2, 1],
      [7.2, 6],
      [7, 10],
      [3, 15.5],
      [1.6, 20],
      [1.5, 24.5],
      [3, 26.5],
    ],
    [
      [4.5, '#3f6fa8'],
      [8.5, '#d98a3a'],
      [14, '#e3b25a'],
      [26.5, '#ead9a8'],
    ],
  );
}
function decorGourdVase(g) {
  decorBands(
    g,
    [
      [5.5, 0],
      [6, 2],
      [5, 5.5],
      [5.6, 6.5],
    ],
    [
      [3.5, '#5f86b3'],
      [6.5, '#9fb9d6'],
    ],
  );
  decorLathe(
    g,
    [
      [3, 0],
      [6.5, 3.5],
      [6.6, 7.5],
      [3, 12],
      [2, 14.5],
      [2.6, 16],
    ],
    mat('#f1efe8', { roughness: 0.2 }),
    6.5,
  );
}
function decorTin(g) {
  Cyl(g, 6, 6, 4, '#e3b23a', 0, 0, 0, 16);
  Cyl(g, 6.05, 6.05, 1.2, '#c0392b', 0, 1.4, 0, 16);
  Cyl(g, 6.4, 6.4, 1.6, '#c0392b', 0, 4, 0, 16);
  Cyl(g, 4.8, 4.8, 0.3, '#3f5fa8', 0, 5.6, 0, 16);
}
function decorCamel(g) {
  const q = new THREE.Group(), // side on, head to the right
    m = mat('#c9a14a', GOLD);
  g.add(q);
  decorBall(q, 3, m, 0, 6.5, 0, undefined, 1.5, 0.9, 0.8);
  decorBall(q, 1.8, m, -0.5, 9, 0);
  decorLimb(q, 3.5, 7, 5.5, 11.5, 1.1, 0.8, m);
  decorBall(q, 1.2, m, 6.4, 11.8, 0, undefined, 1.4, 0.9, 0.9);
  for (const s of [-1, 1]) for (const x of [-3, 3]) Cyl(q, 0.5, 0.45, 4.5, m, x, 0, s * 1.3, 8);
  B(q, 4.5, 3.6, 5.2, '#c0392b', -0.3, 6.2, 0, 0.6);
}
// Himalayan salt lamp: a glowing rock on a stone base
function decorSaltLamp(g) {
  Cyl(g, 7, 7.5, 3, '#b8ad98', 0, 0, 0, 18);
  const rock = P(g, new THREE.IcosahedronGeometry(6.2, 1), '#f29a5c', 0, 14, 0, {
    emissive: '#e8662a',
    emissiveIntensity: 0.55,
    roughness: 0.95,
    flatShading: true,
  });
  rock.scale.set(1, 1.8, 0.9);
  rock.rotation.set(0.1, 0.5, -0.08);
}
// Turkish mosaic table lamp
function decorMosaicLamp(g) {
  const br = mat('#7a6a4a', { roughness: 0.4, metalness: 0.3 });
  decorLathe(
    g,
    [
      [4.6, 0],
      [4.2, 1],
      [1.6, 3],
      [1.3, 7],
      [3.4, 9],
    ],
    br,
    0,
  );
  const globe = decorBall(
    g,
    7.2,
    decorFace('mosaic', 40, 20, (x, W, H) => {
      const r = rng(5);
      x.fillStyle = '#e9eef2';
      x.fillRect(0, 0, W, H);
      for (let i = 0; i < 520; i++) {
        x.fillStyle = ['#2f4f9f', '#5fa0c8', '#9fc3d9', '#2f7d4f', '#ffffff'][(r() * 5) | 0];
        x.beginPath();
        x.arc(r() * W, r() * H, W * 0.006, 0, 7);
        x.fill();
      }
      for (let k = 0; k < 6; k++) {
        const cx = (W * (k + 0.5)) / 6,
          cy = H / 2;
        for (let j = 0; j < 8; j++) {
          x.fillStyle = j % 2 ? '#1f3f8f' : k % 2 ? '#2f7d4f' : '#4f7fc8';
          x.beginPath();
          x.ellipse(cx + Math.cos(j * 0.785) * W * 0.03, cy + Math.sin(j * 0.785) * W * 0.03, W * 0.028, W * 0.012, j * 0.785, 0, 7);
          x.fill();
        }
      }
    }),
    0,
    15,
    0,
    undefined,
    1,
    0.85,
    1,
  );
  globe.material.emissive = new THREE.Color(0x222a33);
  decorLathe(
    g,
    [
      [6.2, 0],
      [5, 2.5],
      [2.6, 5],
      [1, 6.5],
      [1.3, 8],
      [0.2, 11],
    ],
    br,
    20,
  );
}
// mist diffuser with a mountain range on an oval base
function decorDiffuser(g) {
  const oval = (r, h, c, y) => {
    const m = Cyl(g, r, r, h, c, 0, y, 0, 28);
    m.scale.set(1, 1, 0.6);
    return m;
  };
  oval(15, 4, '#2c2e30', 0);
  oval(15.2, 0.5, '#d9d9d2', 2.4);
  oval(13.6, 0.4, '#7f9a8f', 4);
  [
    [2, 6, 13.5, -1],
    [-6, 5, 7.5, 0],
    [8.5, 4.5, 5.5, 0.5],
    [-1, 5, 4.5, 3.5],
  ].forEach(([x, r, h, z]) => P(g, new THREE.ConeGeometry(r, h, 14), mat('#5d7a6c', { roughness: 0.9 }), x, 4 + h / 2, z));
}
// moth orchid in a bamboo basket with a red rope handle and two pomegranates
function decorOrchid(g) {
  Cyl(g, 10, 10, 14, '#d9b98a', 0, 0, 0, 22);
  Cyl(g, 9.4, 9.4, 0.6, '#3a2a1e', 0, 13.6, 0, 22);
  const rope = P(g, new THREE.TorusGeometry(9, 0.5, 6, 20, Math.PI), '#c0392b', 0, 12, 10.2);
  rope.rotation.z = Math.PI;
  for (let i = 0; i < 7; i++) {
    const a = i * 0.9 + 0.3,
      leaf = decorBall(g, 5, i % 2 ? '#3f6b3a' : '#4e7d43', Math.cos(a) * 6, 16.5, Math.sin(a) * 5, undefined, 1.5, 0.14, 0.55);
    leaf.rotation.set(0, -a, 0.45);
  }
  const st = [
    [2, 14],
    [1.5, 36],
    [-3, 45],
    [-10, 47],
    [-16, 43],
  ];
  for (let i = 1; i < st.length; i++) decorLimb(g, st[i - 1][0], st[i - 1][1], st[i][0], st[i][1], 0.35, 0.3, '#4e7d43');
  [
    [-16, 42, 1],
    [-12.5, 45.5, -1],
    [-8, 44.5, 1.2],
    [-13, 38.5, 1.5],
    [-3, 43, 1],
    [3.5, 44, 0.5],
  ].forEach(([x, y, z], i) => {
    for (const s of [-1, 1]) decorBall(g, 2.6, '#8a1f6a', x + s * 2, y + 0.6, z, undefined, 1, 0.9, 0.2).rotation.z = s * 0.3;
    decorBall(g, 2, '#a02f80', x, y - 1.6, z, undefined, 1, 1, 0.2);
    decorBall(g, 0.8, '#f0c9dc', x, y, z + 0.6);
  });
  [
    [-6, 21, 5],
    [1, 17.5, 8],
  ].forEach(([x, y, z]) => {
    decorBall(g, 3, '#e8702a', x, y, z);
    P(g, new THREE.ConeGeometry(1, 1.6, 6), '#c9552a', x - 1, y + 3.2, z).rotation.z = 0.4;
  });
}
// poinsettia growing in a white mug
function decorPoinsettia(g) {
  Cyl(g, 5, 4.6, 10, '#f3f1ea', 0, 0, 0, 20);
  P(g, new THREE.TorusGeometry(2.8, 0.7, 6, 14), '#f3f1ea', 5.4, 5, 0);
  Cyl(g, 4.6, 4.6, 0.4, '#5a3a2a', 0, 9.8, 0, 20);
  decorLimb(g, 0, 10, 0, 21, 0.5, 0.4, '#4e6b3a');
  for (let i = 0; i < 6; i++) {
    const a = i * 1.05,
      l = decorBall(g, 4.5, '#2f5a3a', Math.cos(a) * 5.5, 15, Math.sin(a) * 5.5, undefined, 1.3, 0.12, 0.6);
    l.rotation.set(0, -a, -0.35);
  }
  for (let i = 0; i < 9; i++) {
    const a = i * 0.7 + 0.2,
      r = i % 2 ? 6.5 : 4.5,
      l = decorBall(
        g,
        4.2,
        i % 3 ? '#c9272f' : '#a81f2a',
        Math.cos(a) * r,
        21 + (i % 2) * 1.5,
        Math.sin(a) * r,
        undefined,
        1.5,
        0.12,
        0.55,
      );
    l.rotation.set(0, -a, -0.2);
  }
  decorBall(g, 1, '#e0b021', 0, 22.5, 0);
}
// painted wine bottle with a cork and twine
function decorBottle(g) {
  decorLathe(
    g,
    [
      [3.8, 0],
      [4, 1],
      [4, 16],
      [1.7, 22],
      [1.6, 27.5],
    ],
    mat('#9a8fc9', { roughness: 0.7 }),
    0,
  );
  Cyl(g, 1.9, 1.9, 2.4, '#b89a6a', 0, 24.5, 0, 12);
  Cyl(g, 1.4, 1.5, 2.6, '#c9a56c', 0, 27.3, 0, 12);
  P(
    g,
    new THREE.PlaneGeometry(4.2, 12),
    decorFace('ledao', 4.2, 12, (x, W, H) => {
      x.fillStyle = '#9a8fc9';
      x.fillRect(0, 0, W, H);
      decorText(x, '樂', W * 0.85, '#1c1a18', W / 2, H * 0.28);
      decorText(x, '道', W * 0.85, '#1c1a18', W / 2, H * 0.72);
    }),
    0,
    9,
    4.02,
  );
}
// family photo in a red card frame: the picture is drawn as plain silhouettes, not the real photo
function decorPhoto(g) {
  const w = 18,
    h = 14;
  const q = new THREE.Group();
  B(q, w, h, 0.5, '#a8322a', 0, 0, 0);
  P(
    q,
    new THREE.PlaneGeometry(w - 4, h - 5),
    decorFace('famphoto', w - 4, h - 5, (x, W, H) => {
      x.fillStyle = '#e9e2d2';
      x.fillRect(0, 0, W, H);
      ['#3f5d7a', '#8a3d3d', '#6b8f71', '#8c8f93'].forEach((c, i) => {
        const cx = W * (0.2 + i * 0.2);
        x.fillStyle = c;
        x.fillRect(cx - W * 0.075, H * 0.5, W * 0.15, H * 0.5);
        x.fillStyle = '#e3c3a5';
        x.beginPath();
        x.arc(cx, H * 0.36, W * 0.055, 0, 7);
        x.fill();
      });
    }),
    0,
    h / 2 + 1,
    0.3,
  );
  q.rotation.x = -0.2;
  q.position.z = 1.4;
  g.add(q);
  B(g, 2.5, h * 0.7, 0.3, '#7d241e', 0, 0, -1.2).rotation.x = 0.3;
}
const DECOR = {
  trophy_silver: {
    name: '獎盃（銀色，第四名）',
    size: [12, 39, 10],
    make: g =>
      decorTrophy(g, {
        base: 10,
        bh: 11,
        cup: [5.5, 9],
        h: 28,
        top: 39,
        plate: '第四名',
        baseC: '#2d5a3c',
        metal: mat('#c9cdd1', SILVER),
        ribbons: [-1, 1],
      }),
  },
  trophy_jade: {
    name: '獎盃（綠色雙耳，第四名）',
    size: [16, 44, 10],
    make: g =>
      decorTrophy(g, {
        base: 10,
        bh: 12,
        cup: [5.5, 11],
        h: 29,
        top: 44,
        plate: '第四名',
        baseC: '#3f8a5f',
        metal: mat('#d4af37', GOLD),
        cupC: mat('#5fae84', { roughness: 0.3 }),
        ears: true,
        lid: true,
        ribbons: [1],
      }),
  },
  trophy_small: {
    name: '獎盃（小銀盃，優等）',
    size: [9, 21, 8],
    make: g =>
      decorTrophy(g, {
        base: 8,
        bh: 7,
        cup: [4.4, 7],
        h: 21,
        plate: '優等',
        baseC: '#7a4a2a',
        metal: mat('#c9cdd1', SILVER),
        ribbons: [-1, 1],
      }),
  },
  plaque_3: { name: '獎狀框（第三名）', size: [17, 19, 6], make: g => decorPlaque(g, 17, 19, '第三名') },
  plaque_4: { name: '獎狀框（第四名）', size: [13, 16, 5], make: g => decorPlaque(g, 13, 16, '第四名', '#8a4a2a') },
  plaque_5: { name: '獎狀框（第五名）', size: [10, 13, 4], make: g => decorPlaque(g, 10, 13, '第五名') },
  pothos: { name: '黃金葛（圓玻璃缸，真的植物）', size: [26, 24, 20], make: decorPothos },
  horse: { name: '木雕躍馬', size: [20, 28, 9], make: g => decorHorse(g) },
  board_50: {
    name: '公會 50 週年紀念牌',
    size: [28, 21, 3],
    make: g =>
      decorBoard(g, 28, 21, 'board50', '#4a4638', (x, W, H) => {
        x.fillStyle = '#4a4638';
        x.fillRect(0, 0, W, H);
        x.strokeStyle = '#b3261e';
        x.lineWidth = W * 0.012;
        x.beginPath();
        x.ellipse(W / 2, H * 0.45, W * 0.36, H * 0.32, 0, 0, 7);
        x.stroke();
        decorText(x, '50 週年', H * 0.16, '#d9432f', W / 2, H * 0.36, 'sans-serif');
        x.fillStyle = '#b3261e';
        x.fillRect(W * 0.14, H * 0.6, W * 0.72, H * 0.13);
        x.fillStyle = '#d8c9a0';
        x.fillRect(W * 0.2, H * 0.645, W * 0.6, H * 0.03);
        x.fillRect(W * 0.3, H * 0.82, W * 0.4, H * 0.025);
      }),
  },
  board_licence: {
    name: '甲等承裝業牌（不鏽鋼）',
    size: [27, 18, 3],
    make: g =>
      decorBoard(
        g,
        27,
        18,
        'boardlic',
        '#c4c7c9',
        (x, W, H) => {
          x.fillStyle = '#cfd2d4';
          x.fillRect(0, 0, W, H);
          x.fillStyle = '#2b2d2f';
          x.fillRect(W * 0.2, H * 0.12, W * 0.6, H * 0.035);
          decorText(x, '甲等', H * 0.12, '#2b2d2f', W / 2, H * 0.27, 'sans-serif');
          decorText(x, '承 裝 業', H * 0.24, '#1d1f21', W / 2, H * 0.5, 'sans-serif');
          x.fillRect(W * 0.15, H * 0.7, W * 0.7, H * 0.03);
          x.fillRect(W * 0.25, H * 0.82, W * 0.5, H * 0.03);
        },
        { roughness: 0.3, metalness: 0.6 },
      ),
  },
  photo_family: { name: '全家福相框（紅色紙框）', size: [18, 15, 5], make: decorPhoto },
  owls: { name: '木頭貓頭鷹（一對）', size: [15, 11, 7], make: decorOwls },
  jar_wood: { name: '木雕蓋罐（黑木座）', size: [22, 23, 22], make: decorJar },
  vase_white: { name: '白瓷小口瓶', size: [14, 17, 14], make: decorVase },
  flask_box: { name: '禮盒瓷酒瓶（盒蓋打開立在右邊）', size: [38, 32, 14], make: decorFlaskBox },
  stone_ball: { name: '瑪瑙石球（淺色）', size: [7, 7, 7], make: g => decorStoneBall(g) },
  stone_ball_brown: { name: '瑪瑙石球（褐色）', size: [7, 7, 7], make: g => decorStoneBall(g, '#c9a57a') },
  gourd_wood: { name: '小木葫蘆', size: [6, 10, 6], make: decorGourd },
  pigs_wood: { name: '小木豬（三隻）', size: [12, 3, 5], make: decorPigs3 },
  buddha: { name: '黑木雕臥彌勒佛', size: [34, 15, 13], make: decorBuddha },
  alpaca: { name: '羊駝玩偶（有兩隻）', size: [10, 18, 10], make: decorAlpaca },
  carp_jade: { name: '玉雕鯉魚（木座）', size: [18, 34, 10], make: decorCarp },
  cabbage: { name: '白菜造型瓷酒瓶（紅色中國結，木架）', size: [30, 28, 13], make: decorCabbage },
  vase_crystal: { name: '結晶釉長頸瓶', size: [15, 27, 15], make: decorCrystalVase },
  vase_gourd: { name: '白瓷瓶（藍色瓶座）', size: [13, 23, 13], make: decorGourdVase },
  pig_black: { name: '黑木雕豬（一對之一）', size: [16, 17, 29], make: g => decorPig(g, 0.85, '#241c1c') },
  pig_black_medal: { name: '黑木雕豬（掛金牌，一對之一）', size: [16, 17, 29], make: g => decorPig(g, 0.85, '#241c1c', true) },
  tin_box: { name: '紅黃圓鐵盒', size: [13, 6, 13], make: decorTin },
  camel: { name: '金色駱駝', size: [13, 13, 5], make: decorCamel },
  salt_lamp: { name: '鹽燈', size: [15, 26, 15], make: decorSaltLamp },
  mosaic_lamp: { name: '土耳其馬賽克檯燈', size: [15, 31, 15], make: decorMosaicLamp },
  diffuser: { name: '山形水氧機', size: [31, 18, 19], make: decorDiffuser },
  elephant: { name: '黑木象（大）', size: [12, 9, 6], make: g => decorElephant(g, 0.5) },
  elephant_small: { name: '黑木象（小）', size: [10, 8, 5], make: g => decorElephant(g, 0.42) },
  orchid_basket: { name: '蝴蝶蘭竹籃（真花）', size: [36, 50, 22], make: decorOrchid },
  poinsettia: { name: '聖誕紅（白馬克杯，真花）', size: [22, 24, 22], make: decorPoinsettia },
  bottle_ledao: { name: '彩繪酒瓶「樂道」', size: [8, 30, 8], make: decorBottle },
};
// add one decoration to a group; hovering it on a detail page shows its name
function decor(parent, key, x = 0, y = 0, z = 0, ry = 0) {
  const g = new THREE.Group(),
    d = DECOR[key];
  d.make(g);
  g.position.set(x, y, z);
  g.rotation.y = ry;
  g.userData.owned = d.name;
  g.userData.decor = true; // left off the 施工圖 elevations
  g.userData.decor = key;
  g.userData.show = true; // turned on and off by 展示物品, like the books and boxes on open shelves
  parent.add(g);
  return g;
}
// several decorations side by side between x0 and x1, evenly spaced
function decorRow(g, keys, x0, x1, y, z = 0) {
  const ws = keys.map(k => DECOR[k].size[0]),
    gap = (x1 - x0 - ws.reduce((a, b) => a + b, 0)) / (keys.length + 1);
  let x = x0;
  keys.forEach((k, i) => {
    x += gap + ws[i] / 2;
    decor(g, k, x, y, z);
    x += ws[i] / 2;
  });
}
// one shelf cell: a row of keys, or [back row, front row] when they do not fit side by side
const decorCell = (g, v, x0, x1, y) =>
  Array.isArray(v[0]) ? v.forEach((r, i) => decorRow(g, r, x0, x1, y, i ? 11 : -6)) : decorRow(g, v, x0, x1, y);
// where the family's things stand in 方案 3 (house model and detail pages share these)
const DECOR_TV = [
  ['salt_lamp', 'stone_ball'], // its cord goes to outlet 12 or down to outlet 11
  ['vase_crystal', 'vase_gourd'], // the brown stone ball in front of them
  [], // the Wi-Fi unit stands here, outlet 15 beside it (owner 2026-12-11); the plaques moved to the divider's step
  ['horse', 'vase_white'],
]; // lit display column, bottom cell first
function decorTvCell(g, i, x0, x1, y) {
  if (i !== 1) return decorRow(g, DECOR_TV[i], x0, x1, y);
  decorRow(g, DECOR_TV[i], x0, x1 - 7, y); // 7 kept free beside the fan switch, so a hand gets to it
  decor(g, 'stone_ball_brown', (x0 + x1 - 7) / 2, y, 12);
}
// floating TV cabinet top: flowers at the free end, the mosaic lamp (outlet 11 beside it) by the display column
function decorTvTop(g, a, c0, tv, y = 48) {
  decor(g, 'orchid_basket', a + 20, y, 0);
  decor(g, 'bottle_ledao', a + 43, y, 0);
  decor(g, 'mosaic_lamp', c0 - 12, y, 0);
}
// divider cells, bottom first: a list of DECOR keys, 'box', 'mags' (magazines or books) or null (left empty)
const DECOR_DIV = {
  corner: ['box', 'box', ['alpaca', 'alpaca', 'gourd_wood'], null], // the column at the wall, reached from the office desk
  cols: [
    ['mags', ['pig_black', 'pig_black_medal'], ['board_50'], null],
    [['cabbage'], [['jar_wood'], ['elephant', 'elephant_small']], ['pigs_wood', 'tin_box'], null], // the jar behind, the two small elephants in front
    [['board_licence'], 'mags'],
  ],
  step: ['trophy_jade', 'trophy_silver'], // on top of the lowest step
  step2: ['plaque_3', 'plaque_4'], // on the step above it, where the Wi-Fi unit stood
  counter: [], // kept clear in front of mom's desk (owner 2026-12-09)
};
// 現況: the same things where they stand today (photos in 既有裝飾品/), world coordinates
function decorExisting(g) {
  decorRow(g, ['board_50', 'board_licence', 'plaque_3', 'plaque_4', 'plaque_5'], -139, -32, 187, -322); // top of the TV unit, back row
  decorRow(g, ['trophy_jade', 'trophy_silver', 'trophy_small', 'horse', 'photo_family', 'pothos'], -136, -32, 187, -302);
  decorRow(g, ['jar_wood', 'alpaca', 'alpaca'], -191.5, -147, 72, -316); // left glass cabinet, bottom to top
  decor(g, 'flask_box', -170.5, 114.5, -320);
  decor(g, 'gourd_wood', -152, 114.5, -302);
  decor(g, 'buddha', -169.3, 155.9, -320);
  decorRow(g, ['stone_ball', 'pigs_wood', 'stone_ball_brown'], -191.5, -147, 155.9, -303);
  decor(g, 'cabbage', 30, 72, -321); // right glass cabinet
  decorRow(g, ['camel', 'tin_box'], 8, 52, 72, -305);
  decorRow(g, ['pig_black', 'pig_black_medal'], 8, 52, 108, -316);
  decorRow(g, ['carp_jade', 'vase_crystal'], 8, 52, 134.1, -316);
  decorRow(g, ['vase_gourd', 'owls', 'vase_white'], -90, 0, 72, -285); // on the counter under the TV
  decor(g, 'orchid_basket', -20, 52, -8, Math.PI / 2); // tea table
  decor(g, 'poinsettia', -20, 52, 30, Math.PI / 2);
  decor(g, 'bottle_ledao', -34, 52, 54);
  decor(g, 'salt_lamp', 176, 105, 218, -Math.PI / 2); // side cabinet by the calendar
  decor(g, 'mosaic_lamp', -187, 136, 208, Math.PI / 2); // the bookcase is not in the model: on the west cabinet
  decor(g, 'diffuser', -169, 136, 229, Math.PI / 2);
  decor(g, 'elephant', -188, 136, 224, Math.PI / 2);
  decor(g, 'elephant_small', -188, 136, 238, Math.PI / 2);
}
// Wi-Fi unit: stands in the open in the TV wall's display column; the modem and switch are in the floating cabinet under the TV
function wifiRouter(g, x, y, z) {
  const q = new THREE.Group();
  q.position.set(x, y, z);
  q.userData.owned = 'Wi-Fi 機（放在外面訊號才出得去）';
  B(q, 15, 1.2, 9, '#1c1d20', 0, 0, 0, 0.5); // 中華電信 Wi-Fi 全屋通: a black unit on a foot
  B(q, 14, 16, 4.5, '#1c1d20', 0, 1.2, 0, 2).rotation.x = -0.12;
  g.add(q);
  return q;
}
