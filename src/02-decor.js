// ---------- decorations the family owns (from 既有區域/天化版_牆壁3 and 既有物件/客廳電視櫃): each is built at the origin, bottom at y 0, front to +z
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
function decorHorse(g, c = '#6b4a2f') {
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
// lidded wooden jar turned from one burl
function decorJar(g) {
  const c = mat('#a5622c', { roughness: 0.35 });
  decorLathe(
    g,
    [
      [5, 0],
      [9.5, 3],
      [11, 7.5],
      [9.5, 11.5],
      [6.5, 13],
    ],
    c,
    0,
  );
  decorLathe(
    g,
    [
      [6.8, 0],
      [5.5, 1.8],
      [1.2, 3.2],
    ],
    c,
    13,
  );
  decorBall(g, 1.3, c, 0, 17.2, 0);
}
function decorVase(g) {
  const c = mat('#efece4', { roughness: 0.25 });
  decorLathe(
    g,
    [
      [3.2, 0],
      [5.6, 4],
      [6.2, 9],
      [4.2, 14.5],
      [2.2, 17.5],
      [2.8, 20],
    ],
    c,
    0,
  );
  P(
    g,
    new THREE.PlaneGeometry(4, 7),
    decorFace('vaseink', 4, 7, (x, W, H) => {
      x.fillStyle = '#efece4';
      x.fillRect(0, 0, W, H);
      decorText(x, '福', H * 0.5, '#2b2b2b', W / 2, H / 2);
    }),
    0,
    8.5,
    6.25,
  );
}
// ceramic liquor flask standing in its open gift box
function decorFlaskBox(g) {
  const w = 24,
    h = 30,
    d = 8;
  B(g, w, h, 1, '#c9a0b0', 0, 0, -d / 2 + 0.5);
  B(g, w, 1, d, '#c9a0b0', 0, 0, 0);
  for (const s of [-1, 1]) B(g, 1, h, d, '#c9a0b0', s * (w / 2 - 0.5), 0, 0);
  B(g, w - 2, h - 2, 0.6, mat('#d9a441', { roughness: 0.4, metalness: 0.3 }), 0, 1, -d / 2 + 1.3);
  const cel = mat('#bcd0cc', { roughness: 0.25 });
  const body = Cyl(g, 8, 8, 4.5, cel, 0, 0, 0, 24);
  body.rotation.x = Math.PI / 2;
  body.position.set(0, 12, 0.6);
  const seal = Cyl(g, 4.2, 4.2, 0.3, mat('#d4af37', GOLD), 0, 0, 0, 20);
  seal.rotation.x = Math.PI / 2;
  seal.position.set(0, 12, 3);
  B(g, 7, 2.5, 4, cel, 0, 2.2, 0.6, 0.6);
  Cyl(g, 1.6, 2.4, 5, cel, 0, 19.5, 0.6, 14);
  Cyl(g, 2, 2, 1.6, mat('#9aa7a4', SILVER), 0, 24.5, 0.6, 14);
  for (const s of [-1, 1]) P(g, new THREE.TorusGeometry(1.6, 0.45, 6, 12), cel, s * 3.6, 20.5, 0.6);
}
function decorStoneBall(g, c = '#b9b2a6') {
  Cyl(g, 2, 2.4, 1.2, '#3a2a1e', 0, 0, 0, 14);
  decorBall(g, 3, mat(c, { roughness: 0.2 }), 0, 3.8, 0);
  const band = P(g, new THREE.TorusGeometry(2.75, 0.3, 6, 18), mat(shade(c, 0.7), { roughness: 0.2 }), 0, 3.8, 0);
  band.rotation.x = Math.PI / 2.3;
}
function decorGourds(g) {
  const c = mat('#b9793f', { roughness: 0.35 });
  [-3.4, 0, 3.4].forEach((x, i) => {
    const k = 1 - i * 0.12;
    decorBall(g, 1.7 * k, c, x, 1.6 * k, 0);
    decorBall(g, 1.1 * k, c, x, 3.9 * k, 0);
    Cyl(g, 0.15, 0.2, 1 * k, '#5a3a1e', x, 4.8 * k, 0, 6);
  });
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
    size: [12, 43, 10],
    make: g =>
      decorTrophy(g, {
        base: 10,
        bh: 11,
        cup: [5.5, 11],
        h: 43,
        plate: '第四名',
        baseC: '#2d5a3c',
        metal: mat('#c9cdd1', SILVER),
        ribbons: [-1, 1],
      }),
  },
  trophy_jade: {
    name: '獎盃（綠色雙耳，第四名）',
    size: [16, 49, 10],
    make: g =>
      decorTrophy(g, {
        base: 10,
        bh: 12,
        cup: [5.5, 14],
        h: 44,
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
    size: [9, 32, 8],
    make: g =>
      decorTrophy(g, {
        base: 8,
        bh: 9,
        cup: [4.6, 9],
        h: 32,
        plate: '優等',
        baseC: '#7a4a2a',
        metal: mat('#c9cdd1', SILVER),
        ribbons: [-1, 1],
      }),
  },
  plaque_3: { name: '獎狀框（第三名）', size: [20, 22, 7], make: g => decorPlaque(g, 20, 22, '第三名') },
  plaque_4: { name: '獎狀框（第四名）', size: [17, 20, 6], make: g => decorPlaque(g, 17, 20, '第四名', '#8a4a2a') },
  plaque_5: { name: '獎狀框（第五名）', size: [13, 16, 5], make: g => decorPlaque(g, 13, 16, '第五名') },
  pothos: { name: '黃金葛（圓玻璃缸，真的植物）', size: [26, 24, 20], make: decorPothos },
  horse: { name: '木雕躍馬', size: [20, 28, 9], make: g => decorHorse(g) },
  board_50: {
    name: '公會 50 週年紀念牌',
    size: [31, 23, 3],
    make: g =>
      decorBoard(g, 31, 23, 'board50', '#4a4638', (x, W, H) => {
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
    size: [30, 20, 3],
    make: g =>
      decorBoard(
        g,
        30,
        20,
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
  jar_wood: { name: '木雕蓋罐', size: [22, 19, 22], make: decorJar },
  vase_white: { name: '白瓷瓶', size: [13, 20, 13], make: decorVase },
  flask_box: { name: '禮盒瓷酒瓶', size: [24, 30, 8], make: decorFlaskBox },
  stone_ball: { name: '石球擺件', size: [6, 7, 6], make: g => decorStoneBall(g) },
  gourds: { name: '小木葫蘆（三個）', size: [10, 5, 4], make: decorGourds },
};
// add one decoration to a group; hovering it on a detail page shows its name
function decor(parent, key, x = 0, y = 0, z = 0, ry = 0) {
  const g = new THREE.Group(),
    d = DECOR[key];
  d.make(g);
  g.position.set(x, y, z);
  g.rotation.y = ry;
  g.userData.owned = d.name;
  g.userData.decor = key;
  parent.add(g);
  return g;
}
