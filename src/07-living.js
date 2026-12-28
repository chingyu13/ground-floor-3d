function d3PianoPlain(g, bx = 0) {
  // the family's upright with its white lace cover; bx slides the bench along the keys
  lacePiano(g, 155, 66, 131); // measured 2026-12-07
  const ink = D3.ink();
  B(g, 76, 5, 34, ink, bx, 41, 26.5, 1);
  B(g, 74, 5, 32, D3.linen(), bx, 46, 26.5, 2);
  for (const a of [-1, 1]) for (const b of [-1, 1]) B(g, 4, 41, 4, ink, bx + a * 34, 0, 26.5 + b * 13);
}
function openShoes(g, x0, x1, y0, D, seed, pitch = 18, skip3 = 0) {
  // three open tiers, one row of shoes each
  const cols = ['#2a2a2a', '#efece4', '#7a4a2e', '#8a9680', '#5f6f7a', '#b5674a', '#c9b38c'],
    n = Math.floor((x1 - x0) / 22),
    w = (x1 - x0) / n,
    z = D / 2 - 19;
  for (let t = 0; t < 3; t++) {
    TB(g, x1 - x0, 1.8, D - 0.5, D3.oak(), (x0 + x1) / 2, y0 + t * pitch, 0.25);
    for (let k = 0; k < n; k++)
      if (t < 2 || w * (k + 0.5) - 8 > skip3)
        for (const q of [-1, 1]) B(g, 7, 8, 27, cols[(k * 3 + t * 2 + seed) % 7], x0 + w * (k + 0.5) + q * 4, y0 + 1.8 + t * pitch, z, 2.8);
  }
}
function d3Monstera(g) {
  // the family's own monstera, origin at the pot's centre
  const q = new THREE.Group();
  q.position.set(16, 0, -10);
  g.add(q);
  g = q;
  Cyl(g, 21, 17, 34, '#e6e3da', -16, 0, 10, 24);
  for (let k = 0; k < 9; k++) {
    const a = k * 0.7,
      l = P(
        g,
        new THREE.CircleGeometry(17 + (k % 3) * 4, 7),
        mat(k % 2 ? '#24512b' : '#2f6635', { side: THREE.DoubleSide, roughness: 0.5 }),
        Math.cos(a) * 20 - 20,
        66 + k * 8,
        6 + Math.sin(a) * 12,
      );
    l.rotation.set(-0.9 + Math.sin(a) * 0.4, a, 0);
    const q = Cyl(g, 0.8, 1, 60 + k * 7, '#3f6b35', Math.cos(a) * 10 - 18, 12, 9 + Math.sin(a) * 7, 6);
    q.rotation.set(Math.sin(a) * 0.14, 0, -Math.cos(a) * 0.2);
  }
}
function d3UmbrellaStand(g) {
  // ceramic umbrella stand by the front door, origin at its centre
  const u = new THREE.Mesh(new THREE.CylinderGeometry(11, 10, 46, 24, 1, true), mat('#d9d3c5', { side: THREE.DoubleSide }));
  u.position.set(0, 23, 0);
  g.add(u);
  for (const [x, z, c] of [
    [-4, -3, '#22262b'],
    [3, 2, '#2c5a8c'],
    [-1, 4, '#c9a43a'],
  ]) {
    Cyl(g, 2.6, 1.4, 74, c, x, 3, z, 10);
    P(g, new THREE.TorusGeometry(4.6, 0.9, 6, 12, Math.PI), '#1c1a18', x, 79, z);
  }
}
function d3Sofa(g, w, d) {
  const c = D3.linen(),
    c2 = mat('#c3bbab', { roughness: 0.95 }),
    leg = D3.oak(),
    n = 3,
    iw = (w - 28) / n;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) TB(g, 4, 12, 4, leg, sx * (w / 2 - 8), 0, sz * (d / 2 - 8));
  B(g, w, 14, d, c, 0, 12, 0, 4);
  B(g, w - 4, 69, 18, c, 0, 24, -d / 2 + 10, 6); // 93 cm: covers the wall up to the window sill, so the back is solid
  for (const sx of [-1, 1]) B(g, 14, 34, d, c, sx * (w / 2 - 7), 24, 0, 6);
  for (let k = 0; k < n; k++) {
    const x = -w / 2 + 14 + iw * (k + 0.5);
    B(g, iw - 1, 17, d - 26, c2, x, 26, 11, 6);
    const b = B(g, iw - 2, 46, 16, c2, x, 42, -d / 2 + 26, 7);
    b.rotation.x = -0.13;
  }
  for (const [x, m, r] of [
    [-w / 2 + 34, D3.sage(), 0.2],
    [-w / 2 + 60, mat('#e2dccd', { roughness: 0.95 }), -0.1],
    [w / 2 - 36, mat('#b5674a', { roughness: 0.95 }), -0.25],
  ]) {
    const p = B(g, 40, 38, 12, m, x, 44, -d / 2 + 42, 5.5);
    p.rotation.set(-0.28, 0, r * 0.4);
  }
}
// White fabric L sofa
function d3LSofa(g, A = 312, R = 173, d = 92) {
  const c = mat('#85796a', { roughness: 0.95 }),
    c2 = mat('#94887a', { roughness: 0.95 }),
    leg = D3.oak(),
    bk = 18,
    arm = 14,
    top = 85;
  for (const [x, z] of [
    [-8, -8],
    [-d + 8, -8],
    [-8, -A + 8],
    [-d + 8, -A + 8],
    [-R + 8, -8],
    [-R + 8, -d + 8],
    [-d + 8, -d + 8],
  ])
    TB(g, 4, 12, 4, leg, x, 0, z);
  B(g, d, 14, A, c, -d / 2, 12, -A / 2, 4);
  B(g, R - d, 14, d, c, -(R + d) / 2, 12, -d / 2, 4); // bases
  B(g, bk, top - 24, A, c, -bk / 2, 24, -A / 2, 6);
  B(g, R - bk, top - 24, bk, c, -(R + bk) / 2, 24, -bk / 2, 6); // backs along both walls
  B(g, d - bk, 34, arm, c, -(d + bk) / 2, 24, -A + arm / 2, 6);
  B(g, arm, 34, d - bk, c, -R + arm / 2, 24, -(d + bk) / 2, 6); // the two arms, butting the backs
  const seat = (x0, x1, z0, z1, along) => {
    const n = Math.max(1, Math.round((along === 'z' ? z1 - z0 : x1 - x0) / 72)),
      L = (along === 'z' ? z1 - z0 : x1 - x0) / n;
    for (let k = 0; k < n; k++) {
      const a0 = (along === 'z' ? z0 : x0) + L * k;
      if (along === 'z') {
        B(g, d - bk - 4, 17, L - 1, c2, -bk - (d - bk - 4) / 2 - 2, 26, a0 + L / 2, 6);
        const b = B(g, 16, 44, L - 2, c2, -bk - 8, 42, a0 + L / 2, 7);
        b.rotation.z = -0.13;
      } else {
        B(g, L - 1, 17, d - bk - 4, c2, a0 + L / 2, 26, -bk - (d - bk - 4) / 2 - 2, 6);
        const b = B(g, L - 2, 44, 16, c2, a0 + L / 2, 42, -bk - 8, 7);
        b.rotation.x = 0.13;
      }
    }
  }; // cushions lean back toward their own wall
  seat(-d, -bk, -A + arm, -d, 'z'); // long side: three seats facing the TV
  B(g, d - bk - 4, 17, d - bk - 4, c2, -bk - (d - bk - 4) / 2 - 2, 26, -bk - (d - bk - 4) / 2 - 2, 6); // corner seat
  seat(-R + arm, -d, -d, -bk, 'x'); // short side
  for (const [z, m, r] of [
    [-A + 42, D3.sage(), 0.08],
    [-A + 118, mat('#b5674a', { roughness: 0.95 }), -0.08],
  ]) {
    const p = B(g, 12, 38, 40, m, -bk - 26, 43, z, 5.5);
    p.rotation.set(r, 0, -0.26);
  } // throw pillows lean on the back cushions, one per seat
  const p = B(g, 40, 38, 12, mat('#e2dccd', { roughness: 0.95 }), -R + arm + 30, 43, -bk - 26, 5.5);
  p.rotation.x = 0.26;
}
function d3Chair(g) {
  // low oak lounge chair
  const oak = D3.oak(),
    c = D3.sage();
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) TB(g, 3.5, 54, 3.5, oak, sx * 33, 0, sz * 30);
    TB(g, 5, 3, 70, oak, sx * 33, 54, 0);
    TB(g, 3, 4, 60, oak, sx * 33, 24, 0);
  }
  for (const z of [-30, 30]) TB(g, 64, 4, 3, oak, 0, 24, z);
  const s = B(g, 60, 13, 62, c, 0, 28, 2, 5);
  s.rotation.x = -0.07;
  const b = B(g, 60, 44, 13, c, 0, 36, -26, 5.5);
  b.rotation.x = -0.22;
}
function d3Lamp(g) {
  Cyl(g, 14, 14, 2, D3.ink(), 0, 0, 0, 28);
  Cyl(g, 0.9, 0.9, 130, D3.ink(), 0, 2, 0, 10);
  Cyl(g, 14, 20, 26, mat('#f3ead7', { emissive: '#ffdfae', emissiveIntensity: 0.45, side: THREE.DoubleSide }), 0, 126, 0, 28);
}
// desk top 菸草橡木, from photos of the shop's real board beside a white one (owner 2026-12-28)
function deskTopMats() {
  const top = tbWood('desk top tobacco', '#704f3c', '#563a2a', '#8b6852'),
    side = tbWood('desk edge tobacco', '#674735', '#4e3324', '#7f5c48');
  return [side, side, top, side, side, side];
}
const deskLegMat = () => {
  const m = mat('#232427', { roughness: 0.4, metalness: 0.02 });
  m.userData.fixedTone = true;
  return m;
};
// Sit-stand desk: today's white ones, or the new walnut top
// FUNTE add-ons (owner 2026-12-28): the short drawer 48 x 22 x 7 between the legs, and the pop-up socket's lid at the sitter's back right corner
function deskExtras(g, w, d, h, x) {
  const u = h - 2.5,
    ink = mat('#1f2022', { roughness: 0.5 }),
    [, , front] = deskTopMats(),
    px = 10 - w / 2,
    pz = d / 2 - 10;
  const tag = (m, part) => ((m.userData.extra = part), m);
  tag(B(g, 45, 6.8, 20, ink, x, u - 7, 12 - d / 2), 'drawer');
  tag(TB(g, 48, 7, 1.8, front, x, u - 7, 1.4 - d / 2), 'drawer');
  tag(Cyl(g, 3.9, 3.9, 0.4, ink, px, h, pz, 28), 'socket');
  tag(Cyl(g, 2.8, 2.8, 31, ink, px, u - 31, pz, 20), 'socket');
}
function standDesk(g, w, d, h, lift = 0, dark = false, drawerX = 0) {
  const metal = dark ? deskLegMat() : mat('#d2d1cc', { roughness: 0.4 }),
    H = h + lift,
    y = -lift;
  if (dark) {
    const top = TB(g, w, 2.5, d, deskTopMats(), 0, h - 2.5, 0),
      uv = top.geometry.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i), uv.getX(i)); // grain along the desk
    deskExtras(g, w, d, h, drawerX);
  } else B(g, w, 2.5, d, mat('#dedcd6', { roughness: 0.45 }), 0, h - 2.5, 0, 0.9);
  for (const sx of [-1, 1]) {
    const x = sx * (w / 2 - 24);
    if (dark) {
      // as in the shop's photo: the thick tube on top, two thinner ones below, foot with slanted ends
      const c = (d - 4) / 2,
        foot = new THREE.Shape(
          [
            [-c, 0.8],
            [c, 0.8],
            [c, 1.4],
            [c - 6, 3.6],
            [6 - c, 3.6],
            [-c, 1.4],
          ].map(p => new THREE.Vector2(...p)),
        ),
        geo = new THREE.ExtrudeGeometry(foot, { depth: 7.5, bevelEnabled: false });
      geo.translate(0, 0, -3.75);
      geo.rotateY(Math.PI / 2);
      P(g, geo, metal, x, 0, 0);
      for (const s of [-1, 1]) Cyl(g, 1.8, 1.8, 0.8, D3.ink(), x, 0, s * (c - 9), 14);
      B(g, 5.6, 11, 3.8, metal, x, 3.6, 0, 0.3);
      B(g, 6.8, 12, 4.8, metal, x, 14, 0, 0.4);
      B(g, 8, h - 31, 5.8, metal, x, 26, 0, 0.5);
      B(g, 7, 2.5, d - 14, metal, x, h - 5, 0);
      continue;
    }
    B(g, 8, 2.5, d - 4, metal, x, y, 0, 1);
    B(g, 8, H * 0.62, 6, metal, x, y + 2, 0, 0.6);
    B(g, 6.4, H - 8, 4.6, mat('#c3c2bd', { roughness: 0.35 }), x, y + 4, 0, 0.5); // foot, outer tube, inner telescoping tube
    B(g, 7, 2.5, d - 14, metal, x, h - 5, 0);
  }
  B(g, w - 48, 4, 5, metal, 0, h - 6.5, 0);
  B(g, 13, 2, 3, mat('#2b2b2b'), dark ? 12 - w / 2 : w / 2 - 18, h - 4.5, -d / 2 + 1.5, 0.5); // height control on the sitting side
}
function d3Drawers(g) {
  B(g, 38, 52, 48, mat('#17181a', { roughness: 0.5 }), 0, 4, 0);
  for (const [y, h] of [
    [4, 24],
    [28, 14],
    [42, 14],
  ])
    B(g, 38, h - 0.7, 1.8, mat('#2a2b2e', { roughness: 0.45 }), 0, y + 0.3, -24, 0.3);
  B(g, 34, 4, 42, D3.dark(), 0, 0, 0);
}
// Ready-made office cabinets the family is choosing from
const tbWood = (key, base, dark, light) =>
  smat(
    'tbw' + key,
    () =>
      new THREE.MeshStandardMaterial({
        roughness: 0.55,
        map: canvasTex(
          512,
          (g, s) => {
            const r = rng(key.length * 31 + 7);
            g.fillStyle = base;
            g.fillRect(0, 0, s, s);
            for (let i = 0; i < 360; i++) {
              const x = r() * s,
                w = 0.6 + r() * 2.4;
              g.globalAlpha = 0.06 + r() * 0.14;
              g.strokeStyle = r() > 0.45 ? dark : light;
              g.lineWidth = w;
              g.beginPath();
              g.moveTo(x, 0);
              g.bezierCurveTo(x + (r() - 0.5) * 12, s * 0.33, x + (r() - 0.5) * 12, s * 0.66, x, s);
              g.stroke();
            }
            g.globalAlpha = 1;
          },
          70,
        ),
      }),
  );
const TB_PAL = {
  walnut: {
    label: '胡桃木＋深灰',
    wood: () => tbWood('walnut', '#877361', '#54463a', '#aa9885'),
    body: '#56575a',
    edge: '#5c5d60',
    knob: true,
  },
  khaki: {
    label: '烏金木＋卡其',
    wood: () => tbWood('khaki', '#80756b', '#4f463f', '#a3978b'),
    body: '#b3a698',
    edge: '#a89b8d',
  },
  black: {
    label: '黑木紋＋鐵灰',
    wood: () => tbWood('black1', '#594d45', '#342c27', '#786b61'),
    body: '#3f4043',
    edge: '#4a4b4e',
  },
  walnutBlack: {
    label: '胡桃木＋黑，線燈',
    wood: () => tbWood('shop walnut', '#6a4a3c', '#4a3128', '#83614f'), // the shop's own swatch photo
    body: '#232326',
    edge: '#2b2b2e',
    flute: () => TB_PAL.walnutBlack.wood(),
    gap: '#2e1f18', // between the slats
    led: 1,
  },
  walnutWhite: {
    label: '胡桃木＋暖白，線燈',
    wood: () => TB_PAL.walnutBlack.wood(),
    body: '#f0ede7', // the swatch photo is dim: its grey-white read against the wall behind it
    edge: '#eae7e0',
    flute: () => TB_PAL.walnutBlack.wood(),
    gap: '#2e1f18',
    led: 0.2,
  },
  walnutKhaki: {
    label: '胡桃木＋卡其，線燈',
    wood: () => TB_PAL.walnutBlack.wood(),
    body: '#dcd5c7', // the shop's khaki, below
    edge: '#d6cfc1',
    flute: () => TB_PAL.walnutBlack.wood(),
    gap: '#2e1f18',
    led: 0.25,
  },
  shopKhaki: {
    label: '卡其，深木色層板，線燈',
    wood: () => tbWood('shop walnut', '#6a4a3c', '#4a3128', '#83614f'),
    body: '#dcd5c7', // renders as the shop's own photo (#c2bbab)
    edge: '#84736a',
    gap: '#7d7266',
    led: 0.25, // weaker wash on the light back
  },
  shopGrey: {
    label: '深灰，木色層板，線燈',
    wood: () => TB_PAL.walnutBlack.wood(),
    body: '#646161', // renders as the shop's own photo
    edge: '#8d8078',
    gap: '#2c2c2e',
    shelfTop: true, // the shelves are wood on top
    led: 0.16,
  },
  sandalIron: {
    label: '灰檀＋鐵灰，線燈',
    wood: () => tbWood('sandal', '#513b2b', '#33241a', '#6d5442'), // 灰檀 on the shop's colour card: shelves and back; the doors are iron grey
    body: '#4a4546', // 鐵灰 on the same card
    edge: '#513b2b',
    gap: '#1c1b1a',
    inside: true, // shelves and back in the wood
    led: 0.22,
  },
  walnutIron: {
    label: '胡桃木＋鐵灰，交錯層板',
    wood: () => TB_PAL.walnutBlack.wood(),
    body: '#4a4546', // 鐵灰
  },
  walnutIronGlass: {
    label: '胡桃木＋鐵灰，玻璃門，線燈',
    wood: () => TB_PAL.walnutBlack.wood(),
    body: '#4a4546', // 鐵灰
    led: 0.2,
  },
};

const tbGrid = (xs, ys, kind) => xs.slice(1).flatMap((x, i) => ys.slice(1).map((y, k) => [xs[i], x, ys[k], y, kind]));
const tbUnit = x => [
  ...tbGrid([x, x + 40, x + 80], [5, 74], 'door'),
  [x, x + 80, 74, 115, 'open'],
  ...tbGrid([x, x + 40, x + 80], [115, 136, 157], 'open'),
  [x, x + 80, 157, 199, 'open'],
];
const tbMid = (p0, p1, kind) => [
  [0, 40, 5, 199, 'door'],
  [40, 160, 159, 199, 'open'],
  [40, p0, 122, 159, 'open'],
  [p0, p1, 122, 159, kind],
  [p1, 160, 122, 159, 'open'],
  [40, 160, 83, 122, 'open'],
  [40, 80, 46, 83, 'open'],
  [40, 80, 5, 46, 'open'],
  [80, 120, 5, 83, 'door'],
  [120, 160, 5, 83, 'door'],
];
const tbGrey = (x, w) => [
  [x, x + 70, 152, 199, 'open'],
  [x + 70, x + 88, 152, 199, 'open'],
  [x + 88, x + 160, 152, 199, 'open'],
  [x, x + 80, 106, 152, 'open'],
  [x + 80, x + 160, 106, 152, 'flute'],
  [x, x + 70, 60, 106, 'open'],
  [x + 70, x + 88, 60, 106, 'open'],
  [x + 88, x + 160, 60, 106, 'open'],
  ...tbGrid(
    Array.from({ length: w / 40 + 1 }, (_, i) => i * 40),
    [6, 60],
    'plain',
  ),
];
const tbFour = kind => [
  [0, 118, 152, 199, 'open'],
  [118, 160, 152, 199, 'open'],
  [0, 83, 106, 152, 'open'],
  [83, 160, 106, 152, 'flute'],
  [0, 118, 60, 106, 'open'],
  [118, 160, 60, 106, 'open'],
  ...tbGrid([0, 40, 80, 120, 160], [6, 60], kind),
];
// the four-door filing cabinet as the shop's photo shows it (owner 2026-12-28)
const tbFile = [
  [0, 119, 155, 199, 'open'],
  [119, 160, 155, 199, 'open'],
  [0, 81, 110, 155, 'open'],
  [81, 160, 110, 155, 'flute'],
  [0, 40, 66, 110, 'open'],
  [40, 160, 66, 110, 'open'],
  ...tbGrid([0, 40, 80, 120, 160], [6, 66], 'plain'),
];
const TB_CABS = {
  12: {
    W: 160,
    pal: 'walnutBlack', // the four-door cabinet the owner picked 2026-12-26
    cells: tbFour('door'),
  },
  14: { W: 160, pal: 'walnutWhite', cells: tbFour('door') },
  15: { W: 160, pal: 'walnutKhaki', cells: tbFour('door') },
  13: { W: 160, pal: 'shopKhaki', cells: tbFour('plain') }, // the same one as the shop shows it
  2: {
    W: 160,
    pal: 'walnut',
    cells: [
      [0, 41, 5, 199, 'door'],
      ...tbGrid([41, 80], [5, 38, 72, 87, 100, 115, 157, 199], 'open'),
      [80, 160, 157, 199, 'open'],
      ...tbGrid([80, 120, 160], [115, 136, 157], 'open'),
      [80, 160, 72, 115, 'open'],
      ...tbGrid([80, 120, 160], [5, 72], 'door'),
    ],
  },
  3: {
    W: 160,
    pal: 'walnut',
    cells: [[0, 40, 5, 199, 'door'], ...tbGrid([40, 80, 120], [5, 40, 74, 92, 105, 117, 156, 199], 'open'), [120, 160, 5, 199, 'door']],
  },
  7: { W: 160, pal: 'walnut', cells: [...tbUnit(0), ...tbUnit(80)] },
  6: { W: 160, pal: 'khaki', cells: tbMid(73, 130, 'plain') },
  5: { W: 160, pal: 'black', cells: tbMid(65, 124, 'flute') },
  10: { W: 160, pal: 'shopGrey', cells: tbGrey(0, 160) },
  16: { W: 160, pal: 'sandalIron', cells: tbFile },
  18: { W: 160, pal: 'walnutIronGlass', make: tbGlass }, // two glass doors beside open shelves (owner 2026-12-28)
  17: { W: 160, pal: 'walnutIron', make: tbStep }, // staggered shelves over four doors (owner 2026-12-28)
};
// Working storage, no ornaments
function tbFill(g, x0, x1, y, h, zf, seed) {
  const r = rng(seed * 7919 + 101);
  for (let i = 0; i < 5; i++) r();
  const files = ['#e9e6de', '#5c6f7d', '#8a9680', '#c9b99c', '#4a4d52'],
    covers = ['#e4dccb', '#8a9680', '#b5674a', '#5f6f7a', '#c9a56c', '#3f4a44', '#cfc7b6'],
    shell = mat('#dcd8ce', { roughness: 0.6 }),
    face = mat('#eeebe4', { roughness: 0.55 }),
    ink = D3.ink();
  const kinds = h >= 34 ? ['file', 'book', 'drawer', 'file'] : h >= 24 ? ['book', 'drawer'] : ['drawer', 'book'];
  let x = x0,
    k = (r() * kinds.length) | 0;
  while (x1 - x > 5) {
    const left = x1 - x;
    let kind = kinds[k++ % kinds.length];
    if (kind === 'drawer' && left < 22) kind = h >= 34 ? 'file' : 'book';
    if (kind === 'file') {
      // A4 lever-arch files in runs of one colour, white label and finger hole
      const c = files[(r() * files.length) | 0],
        n = Math.min(Math.floor(left / 5.9), 5 + ((r() * 3) | 0));
      if (!n) break;
      for (let i = 0; i < n; i++) {
        B(g, 5.5, 31.5, 28, c, x + 2.8, y, zf - 14, 0.3);
        B(g, 3.6, 10, 0.3, '#f6f4ee', x + 2.8, y + 15, zf + 0.1);
        const q = Cyl(g, 1.1, 1.1, 0.3, ink, 0, 0, 0, 12);
        q.rotation.x = Math.PI / 2;
        q.position.set(x + 2.8, y + 6, zf + 0.2);
        x += 5.9;
      }
    } else if (kind === 'book') {
      const stop = Math.min(x1, x + 24 + r() * 14);
      const top = Math.min(27, h - 2.5);
      while (stop - x > 2) {
        const w = Math.min(2 + r() * 2.4, stop - x),
          hh = top * (0.78 + r() * 0.22);
        B(g, w - 0.2, hh, 19, covers[(r() * 7) | 0], x + w / 2, y, zf - 11);
        x += w;
      }
    } else {
      // desktop drawer box
      const w = Math.min(left, left > 60 ? 30 : left > 40 ? left / 2 : left, 34),
        bh = Math.min(h - 2, 31),
        n = Math.max(1, Math.round(bh / 8)),
        dh = (bh - 1.2) / n;
      B(g, w - 0.6, bh, 28, shell, x + w / 2, y, zf - 14.6, 0.4);
      for (let i = 0; i < n; i++) {
        B(g, w - 2.2, dh - 0.7, 0.8, face, x + w / 2, y + 0.7 + dh * i, zf - 0.5, 0.2);
        B(g, 7, 0.9, 1, ink, x + w / 2, y + 0.7 + dh * (i + 0.55), zf + 0.2);
      }
      x += w;
    }
    x += 0.8;
  }
}
// Staggered shelves over four doors, measured off the seller's picture
function tbStep(g, id) {
  const { pal } = TB_CABS[id],
    wood = TB_PAL[pal].wood(),
    body = mat(TB_PAL[pal].body, { roughness: 0.6 }),
    steel = mat('#c9ccd0', { roughness: 0.3, metalness: 0.8 }),
    X = x => x - 80,
    box = (fn, m, x0, x1, y0, y1, d, z) => fn(g, x1 - x0, y1 - y0, d, m, X((x0 + x1) / 2), y0, z);
  body.userData.fixedTone = true;
  box(B, body, 0, 160, 0, 5, 38, -1); // plinth
  box(B, body, 0, 160, 5, 60, 38, -1);
  box(B, body, 3.6, 156.4, 60, 196, 1, -19.4); // back
  box(B, body, 0, 3.6, 60, 200, 40, 0);
  box(B, body, 156.4, 160, 60, 200, 40, 0);
  box(B, body, 3.6, 156.4, 196, 200, 40, 0);
  box(TB, wood, 3.6, 156.4, 92.4, 96, 37.5, -0.2);
  box(TB, wood, 3.6, 108, 128, 131.6, 37.5, -0.2);
  box(TB, wood, 91.4, 95, 96, 128, 37.5, -0.2);
  box(TB, wood, 52.2, 156.4, 164.4, 168, 37.5, -0.2);
  box(TB, wood, 52.2, 55.8, 168, 196, 37.5, -0.2);
  box(TB, wood, 104.6, 108.2, 168, 196, 37.5, -0.2);
  for (let k = 0; k < 4; k++) box(TB, wood, k * 40 + 0.2, k * 40 + 39.8, 5.2, 59.8, 1.8, 19);
  for (const x of [36.8, 43.2, 116.8, 123.2]) box(B, steel, x - 0.7, x + 0.7, 36, 50, 1.6, 20.7);
  // working storage; some of each shelf stays empty
  for (const [x0, x1, y, h, seed] of [
    [6, 66, 60, 32, 3],
    [112, 154, 60, 32, 8],
    [6, 58, 96, 32, 5],
    [108, 154, 96, 60, 2],
    [6, 46, 131.6, 60, 9],
    [72, 103, 168, 28, 4],
    [122, 154, 168, 28, 6],
  ])
    tbFill(g, X(x0), X(x1), y, h, 13, seed);
}
// Two glass doors and open shelves over four tall doors; heights from the seller's picture at the stated 160 x 200
function tbGlass(g, id) {
  const { pal } = TB_CABS[id],
    P0 = TB_PAL[pal],
    wood = P0.wood(),
    body = mat(P0.body, { roughness: 0.6 }),
    frame = mat('#a9aaab', { roughness: 0.45, metalness: 0.1 }),
    glass = mat('#2a2320', { transparent: true, opacity: 0.38, roughness: 0.1 }),
    X = x => x - 80,
    box = (fn, m, x0, x1, y0, y1, d, z) => fn(g, x1 - x0, y1 - y0, d, m, X((x0 + x1) / 2), y0, z);
  body.userData.fixedTone = true;
  box(B, body, 0, 160, 0, 4, 37, -1.5); // plinth
  box(B, body, 0, 160, 4, 79.5, 37, -1.5);
  box(B, mat('#1c1b1a'), 0.4, 159.6, 4.4, 79.2, 0.4, 17.3); // dark door gaps
  for (let k = 0; k < 4; k++) box(B, body, k * 40 + 0.25, k * 40 + 39.75, 4.2, 79.3, 1.8, 19);
  box(B, body, 1.8, 158.2, 82, 198, 1, -19.4); // back
  box(TB, wood, 0, 160, 79.5, 82, 40, 0);
  box(TB, wood, 0, 160, 197.5, 200, 40, 0);
  box(TB, wood, 0, 1.8, 82, 197.5, 40, 0);
  box(TB, wood, 158.2, 160, 82, 197.5, 40, 0);
  box(TB, wood, 64.6, 66.4, 82, 197.5, 37, -1.4);
  box(TB, wood, 66.4, 158.2, 121.5, 124, 37, -0.4);
  box(TB, wood, 111.4, 113.2, 82, 121.5, 37, -0.4);
  for (const y of [120.6, 159.2]) box(TB, wood, 1.8, 64.6, y, y + 1.8, 34, -2.5);
  for (const [x0, x1, y0, y1] of [
    [1.8, 64.6, 82, 120.6],
    [1.8, 64.6, 122.4, 159.2],
    [1.8, 64.6, 161, 197.5],
    [66.4, 111.4, 82, 121.5],
    [113.2, 158.2, 82, 121.5],
    [66.4, 158.2, 124, 197.5],
  ]) {
    ledStrip(g, x1 - x0 - 2, X((x0 + x1) / 2), y1 - 2.4, -17);
    const q = ledPlane(x1 - x0 - 1, y1 - y0 - 1, P0.led);
    q.position.set(X((x0 + x1) / 2), (y0 + y1) / 2, -18.5);
    g.add(q);
  }
  // working storage; the open side stays half empty
  for (const [x0, x1, y, h, seed, zf] of [
    [4, 62, 82, 36, 3, 12],
    [4, 62, 122.4, 36, 8, 12],
    [4, 50, 161, 36, 5, 12],
    [70, 104, 82, 36, 2, 14],
    [118, 155, 82, 36, 9, 14],
    [116, 155, 124, 60, 4, 14],
  ])
    tbFill(g, X(x0), X(x1), y, h, zf, seed);
  for (const [x0, x1] of [
    [0.4, 32.6],
    [32.8, 65],
  ]) {
    box(B, glass, x0 + 1.8, x1 - 1.8, 84.2, 195.3, 0.5, 19).castShadow = false;
    for (const x of [x0, x1 - 2]) box(B, frame, x, x + 2, 82.3, 197.2, 1.8, 19);
    for (const y of [82.3, 195.2]) box(B, frame, x0 + 2, x1 - 2, y, y + 2, 1.8, 19);
  }
}
function tbCabinet(g, id) {
  if (TB_CABS[id].make) return TB_CABS[id].make(g, id);
  const { W, pal, cells } = TB_CABS[id],
    P0 = TB_PAL[pal],
    D = 40,
    H = 200,
    f = D / 2,
    t = 1.8,
    wood = P0.wood(),
    body = mat(P0.body, { roughness: 0.6 }),
    edge = mat(P0.edge, { roughness: 0.6 }),
    back = mat(P0.body, { roughness: 0.75 }),
    X = x => x - W / 2,
    knob = D3.ink();
  for (const m of [body, back, edge, edgeFlute(P0)]) m.userData.fixedTone = true; // the shop's colours, not this house's paint
  (P0.inside ? TB : B)(g, W, H - 5, 1, P0.inside ? wood : back, 0, 5, -f + 0.6);
  for (const s of [-1, 1]) B(g, t, H - 5, D, body, s * (W / 2 - t / 2), 5, 0);
  B(g, W, t, D, body, 0, H - t, 0);
  B(g, W - 1, t, D - 1, body, 0, 5, 0);
  if (P0.knob) for (let x = 6; x < W; x += (W - 12) / 4) for (const s of [-1, 1]) Cyl(g, 2, 2, 5, knob, X(x), 0, s * (f - 5), 12);
  else B(g, W - 6, 5, D - 5, D3.dark(), 0, 0, -1);
  cells.forEach(([x0, x1, y0, y1, kind], i) => {
    const w = x1 - x0,
      h = y1 - y0,
      xc = X((x0 + x1) / 2);
    if (kind === 'open') {
      for (const x of [x0 + 0.5, x1 - 0.5]) B(g, 1.1, h, D - 2, body, X(x), y0, -0.6);
      for (const y of [y0 - 0.9, y1 - 0.9]) (P0.inside ? TB : B)(g, w - 0.6, t, D - 1, P0.inside ? wood : edge, xc, y, -0.3);
      if (P0.shelfTop) TB(g, w - 1.8, 0.2, D - 2, wood, xc, y0 + 0.9, -0.4);
      if (P0.led) {
        ledStrip(g, w - 3, xc, y1 - 2.7, -f + 3); // under the board above, at the back
        const q = ledPlane(w - 2.4, h - 3, P0.led);
        q.position.set(xc, y0 + h / 2, -f + 1.5);
        g.add(q);
      }
      tbFill(g, X(x0) + 1.6, X(x1) - 1.6, y0 + 0.9, h - t, f - 5, parseInt(id) * 13 + i * 5 + 2);
      return;
    }
    B(g, w - (P0.inside ? 0.1 : 1.6), h - 0.4, D - 4, mat(P0.inside ? P0.gap : '#2f2f31'), xc, y0 + 0.2, -1);
    if (kind === 'flute') {
      const n = Math.round(w / (P0.flute ? 3.6 : 2.6));
      B(g, w - 0.5, h - 0.5, 1, mat(P0.gap || '#2f2f31'), xc, y0 + 0.2, f - 1.6);
      for (let k = 0; k < n; k++)
        (P0.flute ? TB : B)(
          g,
          w / n - 0.7,
          h - 0.8,
          1,
          P0.flute ? P0.flute() : edgeFlute(P0),
          X(x0) + (w / n) * (k + 0.5),
          y0 + 0.4,
          f - 0.5,
        );
      return;
    }
    if (kind === 'plain') B(g, w - (P0.inside ? 0.8 : 0.5), h - 0.5, t, body, xc, y0 + 0.25, f - 0.9, 0.2);
    else TB(g, w - 0.5, h - 0.5, t, wood, xc, y0 + 0.25, f - 0.9);
    if (P0.knob) {
      const tall = h > 120,
        right = tall ? x0 === 0 : Math.round((x0 - (cells[0][4] === 'door' && cells[0][3] > 190 && id !== '2' ? 40 : 0)) / 40) % 2 === 0,
        kx = X(right ? x1 - 4 : x0 + 4),
        q = Cyl(g, 1.3, 1.3, 2.4, knob, 0, 0, 0, 14);
      q.rotation.x = Math.PI / 2;
      q.position.set(kx, tall ? 98 : 42, f + 1);
    }
  });
}
const edgeFlute = P0 => mat(P0.body, { roughness: 0.5 });
// Light-oak shoe bench with chrome rails (Planner screenshot)
function railBench(g, w, d, h) {
  const oak = mat('#e8d3a8', { roughness: 0.5 }),
    chrome = mat('#cfd3d7', { roughness: 0.2, metalness: 0.9 });
  B(g, w, 3, d, oak, 0, h - 3, 0, 0.6);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(g, 4, h - 3, 4, oak, sx * (w / 2 - 3), 0, sz * (d / 2 - 3));
  for (const y of [12, 28])
    for (let k = 0; k < 4; k++) {
      const r = P(g, new THREE.CylinderGeometry(0.8, 0.8, w - 6, 8), chrome, 0, y, -d / 2 + 6 + (k * (d - 12)) / 3);
      r.rotation.z = Math.PI / 2;
    }
  const shoes = ['#d8d4cc', '#1e1e1e', '#8a8f94'];
  for (let k = 0; k < 3; k++) for (const sz of [-1, 1]) B(g, 9, 7, 24, shoes[k], -w / 2 + 16 + k * 25 + sz * 5, 13, 0, 3);
}
// Slatted light-wood clothes rack with jackets
function coatRack(g, w, d, h) {
  const oak = mat('#d9bf93', { roughness: 0.5 }),
    coats = ['#6f7174', '#7a2a2a', '#3a3b3d', '#9a9c9e', '#d8b24a'];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(g, 4, h, 4, oak, sx * (w / 2 - 2), 0, sz * (d / 2 - 2));
  for (const y of [14, h - 6])
    for (let k = 0; k < 5; k++) {
      const sl = P(g, new THREE.CylinderGeometry(1.3, 1.3, w - 4, 10), oak, 0, y, -d / 2 + 4 + (k * (d - 8)) / 4);
      sl.rotation.z = Math.PI / 2;
    }
  const rail = P(g, new THREE.CylinderGeometry(1.2, 1.2, w - 4, 10), mat('#8a8f94', { metalness: 0.8, roughness: 0.3 }), 0, h - 28, 0);
  rail.rotation.z = Math.PI / 2;
  for (let k = 0; k < 5; k++)
    B(g, 5, 80 - (k % 2) * 12, d - 8, coats[k], -w / 2 + 10 + (k * (w - 20)) / 4, h - 30 - (80 - (k % 2) * 12), 0, 2);
}
// Low sideboard with a fluted (vertically grooved) front on short legs
function flutedSideboard(g, w, d, h) {
  const wood = mat('#a8896d', { roughness: 0.45 }),
    dark = mat('#6b5440', { roughness: 0.5 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(g, 3, 12, 3, dark, sx * (w / 2 - 6), 0, sz * (d / 2 - 6));
  B(g, w, h - 12, d, wood, 0, 12, 0);
  B(g, w + 2, 2.5, d + 2, wood, 0, h - 2.5, 0, 0.6);
  for (let x = -w / 2 + 2; x < w / 2 - 1; x += 3) {
    const f = P(g, new THREE.CylinderGeometry(1.3, 1.3, h - 18, 8), wood, x + 1.5, 12 + (h - 18) / 2 + 2, d / 2);
    f.scale.z = 0.5;
  }
  for (let k = 1; k < 3; k++) B(g, 0.6, h - 18, 1, dark, -w / 2 + (w / 3) * k, 14, d / 2 + 1.2);
}
// Large black-and-white canvas: a suspension bridge in fog (Planner screenshot)
function bridgeCanvas() {
  if (bridgeCanvas.c) return bridgeCanvas.c;
  const c = document.createElement('canvas');
  c.width = 400;
  c.height = 460;
  const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 460);
  sky.addColorStop(0, '#e9eaeb');
  sky.addColorStop(0.6, '#b9bcbf');
  sky.addColorStop(1, '#5a5d60');
  g.fillStyle = sky;
  g.fillRect(0, 0, 400, 460);
  g.strokeStyle = '#2f3134';
  g.fillStyle = '#2f3134';
  for (const [x, top, wid, a] of [
    [300, 20, 16, 1],
    [140, 170, 8, 0.55],
  ]) {
    // two towers, the far one fading into fog
    g.globalAlpha = a;
    g.fillRect(x - wid, top, wid * 0.7, 460);
    g.fillRect(x + wid * 0.3, top, wid * 0.7, 460);
    for (let y = top + 30; y < 380; y += 70) g.fillRect(x - wid, y, wid * 2, wid * 0.5);
  }
  g.globalAlpha = 0.85;
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(-10, 120);
  g.quadraticCurveTo(220, 330, 300, 22);
  g.stroke();
  g.beginPath();
  g.moveTo(300, 22);
  g.quadraticCurveTo(330, 120, 410, 200);
  g.stroke();
  g.lineWidth = 1;
  g.globalAlpha = 0.5;
  for (let x = 10; x < 300; x += 12) {
    const t = x / 300,
      y = (1 - t) * (1 - t) * 120 + 2 * (1 - t) * t * 330 + t * t * 22;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x, 420 - t * 40);
    g.stroke();
  }
  g.globalAlpha = 1;
  g.lineWidth = 10;
  g.beginPath();
  g.moveTo(0, 430);
  g.lineTo(400, 370);
  g.stroke();
  g.fillStyle = '#26282b';
  g.fillRect(0, 430, 400, 30);
  return (bridgeCanvas.c = c);
}
function canvasArt(g, w, d, h) {
  B(g, w, h, 3, mat('#6e7175', { roughness: 0.5 }), 0, 0, 0);
  const t = new THREE.CanvasTexture(bridgeCanvas());
  t.encoding = THREE.sRGBEncoding;
  P(g, new THREE.PlaneGeometry(w - 2, h - 2), new THREE.MeshStandardMaterial({ map: t, roughness: 0.7 }), 0, h / 2, 1.6);
}
// Pill-shaped mirror with a thin dark-brown frame
function stadium(w, h, inset = 0, path = new THREE.Shape()) {
  const r = w / 2 - inset,
    y0 = w / 2,
    y1 = h - w / 2;
  path.moveTo(r, y0);
  path.lineTo(r, y1);
  path.absarc(0, y1, r, 0, Math.PI, false);
  path.lineTo(-r, y0);
  path.absarc(0, y0, r, Math.PI, 2 * Math.PI, false);
  return path;
}
function ovalMirror(g, w, d, h) {
  const outer = stadium(w, h);
  outer.holes.push(stadium(w, h, 1.4, new THREE.Path()));
  const fr = new THREE.ExtrudeGeometry(outer, { depth: 2.2, bevelEnabled: false, curveSegments: 24 });
  fr.translate(0, 0, -1.1);
  P(g, fr, mat('#86502c', { roughness: 0.4 }), 0, 0, 0); // caramel wood frame (photo)
  P(g, new THREE.ShapeGeometry(stadium(w, h, 1.2), 24), mirrorGlass, 0, 0, 0.6);
}
function clockFace() {
  if (clockFace.t) return clockFace.t;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#3b2a1e';
  g.font = '600 34px "Helvetica Neue", Arial, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * 6.283 - Math.PI / 2,
      x = 128 + Math.cos(a) * 98,
      y = 128 + Math.sin(a) * 98;
    if (k % 3 === 0) g.fillText(k === 0 ? '12' : String(k), x, y);
    else {
      g.beginPath();
      g.arc(x, y, 4.5, 0, 6.283);
      g.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.encoding = THREE.sRGBEncoding;
  return (clockFace.t = t);
}
function wallClock(g, w) {
  const R = w / 2;
  const acr = P(
    g,
    new THREE.CylinderGeometry(R, R, 0.5, 48),
    new THREE.MeshStandardMaterial({ color: 0xeef4f5, transparent: true, opacity: 0.12, roughness: 0.05, depthWrite: false }),
    0,
    R,
    0,
  );
  acr.rotation.x = Math.PI / 2;
  P(g, new THREE.PlaneGeometry(w, w), new THREE.MeshBasicMaterial({ map: clockFace(), transparent: true, depthWrite: false }), 0, R, 0.3);
  const hub = Cyl(g, R * 0.27, R * 0.27, 2.5, '#5e3a22', 0, 0, 0, 32);
  hub.rotation.x = Math.PI / 2;
  hub.position.set(0, R, 1.5);
  const gold = mat('#b99a5f', { metalness: 0.7, roughness: 0.3 });
  const hand = (len, ang) => {
    const m = P(g, new THREE.CircleGeometry(0.5, 16), gold, 0, R, 3.1);
    m.geometry.translate(0, 0.5, 0);
    m.scale.set(len * 0.09, len, 1);
    m.rotation.z = ang;
  };
  hand(R * 0.8, Math.PI / 2 + 0.04);
  hand(R * 0.6, Math.PI / 2 + 0.45);
  const pin = Cyl(g, 0.8, 0.8, 1, gold, 0, 0, 0, 10);
  pin.rotation.x = Math.PI / 2;
  pin.position.set(0, R, 3.4);
}
// LED calendar clock above the paper wall calendar
function calendarSet(g) {
  const pic = k => (calendarSet[k] = calendarSet[k] || new THREE.MeshStandardMaterial({ map: photoTex(k), roughness: 0.7 }));
  B(g, 50, 83, 0.4, '#f1efea', 5, 0, 0.3);
  B(g, 40, 37, 3, '#1b1c1f', -7, 83, 1.7);
  if (PHOTOS.calendar) P(g, new THREE.PlaneGeometry(50, 83), pic('calendar'), 5, 41.5, 0.6);
  if (PHOTOS.ledclock) P(g, new THREE.PlaneGeometry(40, 37), pic('ledclock'), -7, 101.5, 3.3);
}
// Multifunction copier
function copier(g, w, d, h) {
  const light = mat('#e6e7e4', { roughness: 0.45 }),
    grey = mat('#b9bbb8', { roughness: 0.5 }),
    dark = mat('#2b2d30', { roughness: 0.4 });
  B(g, w, 80, d, light, 0, 0, 0, 1);
  for (const y of [22, 44, 66]) B(g, w - 4, 0.6, 0.4, seam, 0, y, d / 2 + 0.2);
  B(g, w - 6, 26, d - 6, grey, 0, 80, -2, 1);
  B(g, w * 0.55, 8, d * 0.5, dark, -w * 0.12, 88, d * 0.15); // output tray recess
  B(g, w, 10, d, light, 0, h - 14, 0, 1.5); // scanner + feeder lid
  B(g, w * 0.6, 3, d * 0.4, grey, 0, h - 4, -d * 0.15, 1);
  const panel = B(g, 24, 2, 14, dark, w / 2 - 16, h - 12, d / 2 + 4, 0.5);
  panel.rotation.x = -0.5; // touch panel
}
// Shoe bench at the entry
function shoeBench(g, w, d, h) {
  const wood = mat('#a86f45', { roughness: 0.45 }),
    H = 46;
  for (const sz of [-1, 1]) B(g, w, H - 8, 2.5, wood, 0, 0, sz * (d / 2 - 1.25));
  B(g, w, 2, d, wood, 0, 8, 0); // shoe shelf
  B(g, w, 3, d, wood, 0, H - 11, 0); // seat board
  B(g, w - 1, 8, d - 1, mat('#e6ddcf', { roughness: 0.9 }), 0, H - 8, 0, 3); // cushion
  const shoes = ['#2a2a2a', '#f1efe9', '#7a4a2e'];
  for (let k = 0; k < 3; k++) B(g, 9, 6, 24, shoes[k], -w / 2 + 12 + (k % 2) * 14, 10, -d / 2 + 12 + k * 24, 2.5);
}
// The plan's long partition behind the bench becomes the part of the screen that
function entryScreen(g, w, d, h) {
  // four vertical wooden boards, floor to ceiling, with gaps between them
  const wood = mat('#a86f45', { roughness: 0.45 });
  for (let k = 0; k < 4; k++) B(g, 14, 288, 3, wood, -153 + k * 23.7, 0, 0, 0.5); // 14 cm boards; the last ends at plan x 4745, clear of the shelving and L cabinet
}
// In the photos the bikes are parked nose-in, facing the living room
function turned(g, build) {
  const s = new THREE.Group();
  build(s);
  s.rotation.y = Math.PI;
  g.add(s);
}
