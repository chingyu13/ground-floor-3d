// Tool cupboard on the solid bit of wall beside the garage window
const OLD_WOOD = { W: 82, body: 77, D: 46.5, H: 105 }, // owner's tape 2026-12-08: top 82, body 77, deep 46.5
  OLD_GREY = { W: 45, D: 66, H: 83 },
  RUN = { W: 191.5, D: 50, deep: 66, H: 86, grey: 48.1, top: 4.5, fill: 15.5 };
// The family's solid-wood shoe cabinet
function oldWoodCabinet(g, W = OLD_WOOD.W, D = OLD_WOOD.D, H = OLD_WOOD.H, body = W - 5) {
  const wood = mat('#87501f', { roughness: 0.42 }),
    deep = mat('#6f3f17', { roughness: 0.45 }),
    lite = mat('#9a5f2c', { roughness: 0.4 }),
    brass = mat('#a88a52', { roughness: 0.35, metalness: 0.15 }),
    dark = mat('#3a2412', { roughness: 0.6 });
  const bw = body,
    bd = D - 2.5,
    f = bd / 2 - 1.25,
    top = 7.7,
    plinth = 5.5,
    drH = 17.6,
    drY = H - top - drH,
    dTop = drY - 0.6,
    half = bw / 2;
  B(g, bw, H - top, bd, wood, 0, 0, -1.25); // carcass with plain sides
  B(g, bw - 1, plinth, 1.2, deep, 0, 0, f + 0.6, 0.3); // plinth board
  B(g, W, 2.4, D, lite, 0, H - 2.4, 0, 0.6);
  B(g, W - 1.2, 2.6, D - 1, wood, 0, H - 5, -0.3, 1.2);
  B(g, W - 2.6, 2.7, D - 2, deep, 0, H - top, -0.9, 0.8); // moulded top: lip, ogee, cove
  for (const s of [-1, 1]) {
    const x = s * (half / 2 + 0.1),
      w = half - 1.2;
    B(g, w, drH - 0.6, 2.4, wood, x, drY + 0.3, f + 1.2, 0.9);
    B(g, w - 3, drH - 3.6, 0.6, lite, x, drY + 1.8, f + 2.3, 0.4); // drawer front, chamfered
    // bail pull: oval back plate with leafy ends, a hanging bail
    const by = drY + drH * 0.64,
      bp = P(g, new THREE.CylinderGeometry(1.6, 1.6, 0.7, 20), brass, x, by, f + 2.8);
    bp.rotation.x = Math.PI / 2;
    bp.scale.set(1.5, 1, 1.1);
    P(g, new THREE.SphereGeometry(0.9, 12, 8), mat('#c9b98a', { roughness: 0.3 }), x, by - 0.9, f + 3.1).scale.set(1.3, 0.8, 0.5); // pale oval inset
    for (const e of [-1, 1]) {
      for (const [dx, dy2, r] of [
        [3.2, 0.2, 1.1],
        [4.9, -0.3, 0.9],
        [6.2, 0.3, 0.7],
      ]) {
        const q = P(g, new THREE.SphereGeometry(r, 10, 8), brass, x + e * dx, by + dy2 - r, f + 2.8);
        q.scale.set(1.2, 1, 0.6);
      } // leafy scrolls
      const stem = P(g, new THREE.CylinderGeometry(0.35, 0.35, 3.4, 6), brass, x + e * 4.2, by - 3.3, f + 3.2);
    }
    const bail = P(g, new THREE.TorusGeometry(4.2, 0.4, 6, 20, Math.PI), brass, x, by - 4.4, f + 3.4);
    bail.rotation.z = Math.PI;
    bail.scale.y = 0.45;
    // door: flat frame, bevelled border, raised field
    const dw = half - 0.9,
      dh = dTop - plinth - 0.4,
      dy = plinth + 0.2;
    B(g, dw, dh, 2, wood, x, dy, f + 1, 0.5);
    const gx = dw - 9,
      gy = dh - 12,
      groove = mat('#4f2b12', { roughness: 0.6 }),
      bevel = mat('#7d491c', { roughness: 0.45 });
    for (const [w0, h0, xx, yy] of [
      [gx, 0.7, x, dy + 6],
      [gx, 0.7, x, dy + 6 + gy - 0.7],
      [0.7, gy, x - gx / 2 + 0.35, dy + 6],
      [0.7, gy, x + gx / 2 - 0.35, dy + 6],
    ])
      B(g, w0, h0, 0.4, groove, xx, yy, f + 2.1); // shadow line round the panel
    B(g, gx - 1.4, gy - 1.4, 0.7, bevel, x, dy + 6.7, f + 2.2, 0.2);
    B(g, gx - 6, gy - 6, 1.1, wood, x, dy + 9, f + 2.5, 0.6); // bevel, raised field
    // rope-twist ring pull near the meeting edge
    const rx = s * 3.2,
      ring = P(g, new THREE.TorusGeometry(1.9, 0.45, 6, 16), dark, rx, 38, f + 2.6);
    ring.rotation.x = 0.25;
    Cyl(g, 0.9, 0.9, 1.4, dark, rx, 40.4, f + 2.3, 10).rotation.x = Math.PI / 2;
  }
  B(g, 0.5, dh0(), 0.3, deep, 0, plinth + 0.2, f + 2.05);
  function dh0() {
    return dTop - plinth - 0.4;
  }
}

// The owner's layout
const TALL2 = { W: 90, D: 85, H: 253, low: 106, wood: 42.3, shelf: 67, drawer: 86, niche: { y0: 126, y1: 246, d: 22.25 } }, // 45 | 45 front (2026-12-08)
  RUN2 = { W: 176, fill: 5.2 }; // 90 + 176 (文公尺)
const tallXd = () => TALL2.W / 2 - 1.8 - TALL2.wood - 0.9; // the lower divider, tall cabinet's frame (+x north)
const oldWoodFront = () => Math.max(TALL2.W / 2 - 2.2, tallXd() + 1.4 + OLD_WOOD.D); // flush when it fits, else back to the divider
function d3TallWood(g) {
  // local +x points north (toward the living room)
  const { W, D, H, low } = TALL2,
    p = D3.paint(),
    f = D / 2,
    a = W / 2,
    xd = tallXd(),
    gx0 = -a + 1.8,
    gx1 = xd - 0.9;
  // the north side (toward the living room) is one plain panel above the wood
  B(g, 1.8, H, D, p, -a + 0.9, 0, 0);
  B(g, 1.8, H - low, D, p, a - 0.9, low, 0);
  B(g, 1.8, low, D, p, xd, 0, 0);
  B(g, W, 1.8, D, p, 0, H - 1.8, 0);
  B(g, W - 1.8, 2.5, D, p, -0.9, low, 0);
  B(g, gx1 - gx0, 3, D - 6, D3.dark(), (gx0 + gx1) / 2, 0, -1);
  B(g, gx1 - gx0, 1.8, D - 2, p, (gx0 + gx1) / 2, 3, -1);
  B(g, gx1 - gx0, 1.8, D - 2, p, (gx0 + gx1) / 2, TALL2.shelf, -1);
  B(g, gx1 - gx0, 1.8, D - 2, p, (gx0 + gx1) / 2, TALL2.drawer - 2.6, -1);
  // fronts: door + drawer on the south bay, the same two as fixed dummies over the wood cabinet's side
  for (const [x, w] of [
    [(gx0 + gx1) / 2, gx1 - gx0 - 0.7],
    [(xd + a) / 2, a - xd - 2.7],
  ]) {
    if (x > xd) {
      B(g, w, low, 1.8, p, x, 0, f - 0.9); // fixed board to the floor: the leg under this bay's front
      B(g, w, 0.3, 0.2, D3.dark(), x, TALL2.drawer - 0.15, f + 0.05);
    } else {
      B(g, w, TALL2.drawer - 0.8, 1.8, p, x, 0.5, f - 0.9, 0.3);
      B(g, w, low - TALL2.drawer - 0.6, 1.8, p, x, TALL2.drawer + 0.3, f - 0.9, 0.3);
    }
    B(g, 12, 0.8, 0.8, D3.oak(), x, low - 6.15, f + 0.3); // teak pulls
  }
  B(g, W - 3.6, H - low - 4.3, D - 2, D3.gap(), 0, low + 2.5, -1);
  for (const [y0, y1] of [
    [low + 2.5, 178],
    [178, H],
  ]) {
    d3Doors(g, -a, xd, y0, y1, f, 1);
    d3Doors(g, xd, a, y0, y1, f, 1);
  } // joints on the divider line
}
// the other left/right arrangement

function d3SideShelves(g) {
  // four oak shelves in a recess on the tall cabinet's living-room side
  const oak = D3.oak(),
    L = 83,
    d = TALL2.niche.d - 1,
    ys = [126, 156, 186, 216],
    brass = mat('#c2a060', { roughness: 0.3, metalness: 0.2 }); // inside the recess (local -z is into the cabinet)
  const g0 = g;
  g = new THREE.Group();
  g.position.z = -d;
  g0.add(g);
  ys.forEach((y, i) => {
    TB(g, L, 2.5, d, oak, 0, y, d / 2);
    const y0 = y + 2.5;
    if (i === 0) {
      const q = new THREE.Group();
      q.position.set(-24, y0, 10);
      plant(q, 14, 14, 20, '#efece6', 3);
      g.add(q);
      B(g, 16, 20, 1.6, D3.ink(), 8, y0, 6);
      B(g, 13, 16, 0.4, '#e8e2d4', 8, y0 + 2, 6.9);
      P(g, new THREE.CylinderGeometry(5.5, 5.5, 1, 28), brass, 26, y0 + 9, 4).rotation.x = Math.PI / 2;
    }
    if (i === 1) {
      for (const [x, h, c] of [
        [-26, 18, '#b5674a'],
        [-14, 12, '#e4dccb'],
      ])
        P(
          g,
          new THREE.LatheGeometry(
            [
              [0.2, 0],
              [0.33, 0.3],
              [0.3, 0.62],
              [0.12, 0.86],
              [0.16, 1],
            ].map(v => new THREE.Vector2(v[0] * h, v[1] * h)),
            20,
          ),
          mat(c, { roughness: 0.4, side: THREE.DoubleSide }),
          x,
          y0,
          8,
        );
      B(g, 18, 14, 1.4, D3.oak(), 12, y0, 5);
      B(g, 14, 10, 0.4, '#d9cdb8', 12, y0 + 2, 5.8);
    }
    if (i === 2) {
      for (const x of [-22, -6]) {
        B(g, 3.2, 14, 1, '#a8452f', x, y0 + 8, 3);
        P(g, new THREE.CylinderGeometry(4, 4, 0.8, 24), brass, x, y0 + 6, 3.6).rotation.x = Math.PI / 2;
      } // medals on little stands
      B(g, 22, 15, 1.4, D3.ink(), 18, y0, 4);
      B(g, 19, 12, 0.4, '#e8e2d4', 18, y0 + 1.5, 4.8);
    }
    if (i === 3) {
      B(g, 10, 2, 10, mat('#2b2b2b'), -20, y0, 10);
      B(g, 3, 18, 3, brass, -20, y0 + 2, 10);
      B(g, 12, 3, 8, brass, -20, y0 + 20, 10);
      const q = new THREE.Group();
      q.position.set(14, y0, 10);
      plant(q, 15, 15, 22, '#efece6', 11);
      g.add(q);
    } // a small trophy, a plant
  });
}
// the chosen form of "teak boards on the tall cabinet"
const SIDE_BOARDS = {
  d: 15,
  t: 5,
  rows: [
    [218, 50, -3],
    [186, 46, 19],
    [165, 40, -8],
    [122, 70, 7],
  ],
}; // rows: [height, length, centre]; deliberately uneven spacing (32, 21, 43)
function d3SideBoards(g) {
  // after the owner's reference photo
  const oak = D3.oak(),
    { d, t, rows } = SIDE_BOARDS,
    blk = mat('#232326', { roughness: 0.5 }),
    white = mat('#ece8df', { roughness: 0.5 }),
    greens = ['#4f7f46', '#5f9150', '#3f6b3c', '#76a35c'];
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const leaf = (x, y, z, r, k) => {
    const m = P(g, new THREE.IcosahedronGeometry(r, 1), greens[k % 4], x, y, z, { flatShading: true });
    m.scale.set(1, 1.25, 0.45);
    m.rotation.z = (rnd() - 0.5) * 1.6;
    return m;
  };
  const pot = (x, y, r, h, m = blk) => Cyl(g, r, r * 0.85, h, m, x, y, 7.5, 18);
  const bush = (x, y, r, h, n = 9) => {
    for (let k = 0; k < n; k++) {
      const a = (k / n) * 6.283,
        q = r * (0.35 + rnd() * 0.5);
      leaf(x + Math.cos(a) * q, y + h * (0.35 + rnd() * 0.65), 7.5 + Math.sin(a) * q * 0.7, r * (0.42 + rnd() * 0.2), k);
    }
  };
  const vine = (x, y, len, z) => {
    let px = x;
    for (let q = 0; q < len; q += 3.4) {
      px = Math.min(39.5, Math.max(x - 4, px + (rnd() - 0.5) * 2.4));
      leaf(px, y - q, z + rnd(), 1.9 + rnd() * 0.7, Math.floor(rnd() * 4));
    }
  };
  const blades = (x, y, n, h) => {
    for (let k = 0; k < n; k++) {
      const m = B(g, 2.2, h * (0.6 + rnd() * 0.4), 0.5, greens[k % 4], x, y, 7.5);
      m.rotation.z = (k - (n - 1) / 2) * 0.16;
      m.rotation.y = k * 0.9;
    }
  }; // snake plant
  const frame = (x, y, w, h) => {
    const f = new THREE.Group();
    f.position.set(x, y, 5);
    f.rotation.x = -0.12;
    B(f, w, h, 1.4, oak, 0, 0, 0);
    B(f, w - 3, h - 3, 0.3, '#f1ede4', 0, 1.5, 0.8);
    for (const [yy, r, c] of [
      [h * 0.68, 3.2, '#c9a878'],
      [h * 0.46, 3.6, '#59636e'],
      [h * 0.22, 4.2, '#7f8c98'],
    ]) {
      const m = Cyl(f, r, r, 0.2, c, 0, 0, 0, 24);
      m.rotation.x = Math.PI / 2;
      m.position.set(0, yy, 1.05);
    }
    g.add(f);
  };
  const vase = (x, y, h, m = blk) =>
    P(
      g,
      new THREE.LatheGeometry(
        [
          [0.2, 0],
          [0.4, 0.25],
          [0.36, 0.5],
          [0.12, 0.78],
          [0.14, 1],
        ].map(v => new THREE.Vector2(v[0] * h, v[1] * h)),
        24,
      ),
      m,
      x,
      y,
      7.5,
    );
  const books = (x, y, list) =>
    list.reduce((px, [w, h, c]) => {
      B(g, w, h, 11, c, px + w / 2, y, 7.5, 0.2);
      return px + w + 0.15;
    }, x); // standing books, spines out
  const flat = (x, y, list) =>
    list.reduce((py, [w, h, c]) => {
      B(g, w, h, 11, c, x, py, 7.5, 0.2);
      return py + h;
    }, y); // a pile lying flat
  rows.forEach(([y, L, cx], i) => {
    TB(g, L, t, d, oak, cx, y, d / 2).userData.board = true;
    const y0 = y + t; // same teak as the rest of the woodwork, plain panel behind
    if (i === 0) {
      books(-24, y0, [
        [2.4, 17, '#232326'],
        [2, 16, '#2e2e33'],
        [2.6, 18, '#232326'],
        [2.2, 16, '#3a3a40'],
      ]);
      pot(-9, y0, 4.4, 9);
      bush(-9, y0 + 7, 5, 5, 7);
      flat(8, y0, [
        [14, 2.2, '#3a3a40'],
        [13, 2, '#8a8d92'],
        [12, 1.8, '#232326'],
      ]);
      vase(8, y0 + 6, 10);
    } // black books, a succulent, a pile with a black vase on it
    if (i === 1) {
      books(27, y0, [
        [2.2, 17, '#e8e4da'],
        [2.4, 18, '#3f5f86'],
        [2, 16, '#e8e4da'],
        [2.6, 17, '#232326'],
        [2.2, 15, '#2e2e33'],
      ]);
      flat(14, y0, [
        [13, 2, '#e8e4da'],
        [12, 1.8, '#b9bcc0'],
      ]);
      pot(2, y0, 4.6, 8);
      bush(2, y0 + 6, 5.5, 6, 8);
    } // books at the wall end, a low pile, a plant in a black pot
    if (i === 2) {
      flat(-1, y0, [
        [14, 1.8, '#8a8d92'],
        [13.5, 1.8, '#e8e4da'],
        [13, 1.6, '#e8e4da'],
      ]);
      pot(-18, y0, 5, 9);
      bush(-18, y0 + 7, 7, 9, 10);
      vine(-21, y0 + 6, 24, d + 0.5);
      vine(-15, y0 + 6, 14, d + 0.2);
    } // a pile, pothos trailing toward the bottom board
    if (i === 3) {
      pot(33, y0, 5, 9, white);
      blades(33, y0 + 8, 7, 17);
      frame(13, y0, 19, 25);
      {
        const gl = P(g, new THREE.SphereGeometry(4.5, 20, 14), mat('#2c3238', { roughness: 0.4 }), -3, y0 + 6.5, 7.5);
        Cyl(g, 2.6, 3, 1, '#c2a060', -3, y0, 7.5, 16);
        Cyl(g, 0.4, 0.4, 2, '#c2a060', -3, y0 + 1, 7.5, 8);
      }
      flat(-18, y0, [
        [14, 2.2, '#232326'],
        [13.5, 2, '#e8e4da'],
        [13, 2, '#e8e4da'],
        [12.5, 1.8, '#b9bcc0'],
      ]);
    } // snake plant in a white pot, a large leaning print, a globe, a pile of books
  });
}
function d3RunHeavy(g) {
  // heavy-tool run: no plinth and no bottom board
  const { D, H, top } = RUN,
    { W, fill } = RUN2,
    p = D3.paint(),
    f = D / 2,
    a = W / 2,
    steel = mat('#9aa0a4', { roughness: 0.4, metalness: 0.1 }),
    rail = mat('#6d7276', { roughness: 0.4 }),
    slot = mat('#2c2f31');
  for (const x of [a - 0.9, -a + 0.9, 0]) B(g, 1.8, H - top, D - 1.8, p, x, 0, -0.9);
  B(g, W - 3.6, H - top, 1, p, 0, 0, -f + 0.5);
  TB(g, W, top, D + 1, D3.oak(), 0, H - top, 0); // sides stop behind the doors; teak counter on top
  const shelves = [[], [38]]; // per bay (south, north): shelf heights
  [-1, 1].forEach((s, i) => {
    const cx = (s * a) / 2,
      x0 = s < 0 ? -a + 1.8 : 0.9,
      x1 = s < 0 ? -0.9 : a - 1.8;
    for (const y of shelves[i]) B(g, x1 - x0 - 0.4, 2.5, D - 6, p, cx, y - 1.3, -1); // 25 mm board shelf on pins, lift it out for a tall machine
  });
  const blk = D3.ink(),
    teal = mat('#2f5d5a', { roughness: 0.5 }),
    red = mat('#a8452f', { roughness: 0.5 }),
    yel = mat('#d9a63a', { roughness: 0.5 });
  {
    const x0 = -a + 1.8,
      x1 = -0.9,
      tank = Cyl(g, 15, 15, 38, red, 0, 0, 0, 24);
    tank.rotation.z = Math.PI / 2;
    tank.position.set(x0 + 21, 21, -2); // south bay: air compressor on the floor, cases stacked beside it
    for (const x of [x0 + 6, x0 + 36]) {
      const w = Cyl(g, 6, 6, 4, blk, 0, 0, 0, 16);
      w.rotation.x = Math.PI / 2;
      w.position.set(x, 6, 10);
    }
    B(g, 22, 14, 18, mat('#4b5563', { roughness: 0.45 }), x0 + 21, 36, -2, 1.5);
    B(g, 24, 24, 28, red, x1 - 14, 0, -2, 2);
    B(g, 24, 22, 30, teal, x1 - 14, 24, -2, 2);
  }
  {
    const x0 = 0.9,
      x1 = a - 1.8;
    B(g, 42, 30, 32, mat('#4b5563', { roughness: 0.45 }), x0 + 29, 0, -2, 2); // north bay: a machine under the shelf, reels and a case on it
    for (const x of [x0 + 8, x0 + 20]) {
      const r = Cyl(g, 14, 14, 9, '#d98a3a', 0, 0, 0, 20);
      r.rotation.z = Math.PI / 2;
      r.position.set(x, 53.5, -2);
    }
    B(g, 30, 22, 30, yel, x1 - 17, 39.2, -2, 2);
  }
  TB(g, fill - 0.5, PEG.y1 - H - 3, 1.5, mat('#8b7256'), a - (fill - 0.5) / 2, H + 2, -f + 1);
  TB(g, 3, PEG.y1 - H - 5, 1.5, D3.oak(), a - 2.35, H + 2, -2.5);
  TB(g, fill - 0.5, PEG.y1 - H - 3, 0.6, mat('#8b7256'), a - (fill - 0.5) / 2, H + 2, -3.6);
  B(g, fill - 0.5, 1.8, 16.8, mat('#8b7256'), a - (fill - 0.5) / 2, H + 2 + PEG.y1 - H - 3 - 1.8, -12.3); // the strip between the tool wall and the tall cabinet is closed
}
function d3RunHeavyDoors(g) {
  const { D, H, top } = RUN,
    { W } = RUN2,
    f = D / 2,
    n = 4,
    w = W / n;
  for (let k = 0; k < n; k++) {
    const x = -W / 2 + w * (k + 0.5);
    B(g, w - 0.7, H - top - 1, 1.8, D3.paint(), x, 0.5, f - 0.9, 0.3);
    B(g, w - 0.7, 2.5, 0.3, D3.dark(), x, 0.5, f + 0.05);
    for (let r = 0; r < 4; r++) B(g, 14, 0.7, 0.3, D3.dark(), x, 74 - r * 2.4, f + 0.05);
  }
} // two pairs of doors, one pair per bay, meeting with no post between them
// In front of the window that is never opened
const PEG = { W: RUN2.W - RUN2.fill, D: 33, y0: RUN.H, y1: 253 }; // 170.8 × 167
// powder-coated steel pegboard, graphite
const pegBoardM = () =>
  new THREE.MeshStandardMaterial({
    map: canvasTex(
      64,
      (c, s) => {
        c.fillStyle = '#dcd6c8';
        c.fillRect(0, 0, s, s);
        c.fillStyle = '#8d8577';
        c.beginPath();
        c.arc(s / 2, s / 2, 7, 0, 6.283);
        c.fill();
      },
      5,
    ),
    roughness: 0.7,
  }); // the tool wall's own back: cream HDF pegboard from the cabinet maker

function d3PegWall(g, bare) {
  const { W, D, y0, y1 } = PEG,
    oak = D3.oak(),
    h = y1 - y0,
    back = -D / 2,
    p = D3.paint();
  TB(g, W - 3, h - 2, 1.5, pegBoardM(), 0, y0, back + 5); // the board stands clear of the window grille
  if (!bare) {
    for (const s2 of [-1, 1]) B(g, 1.8, h, D, p, s2 * (W / 2 - 0.9), y0, 0);
    B(g, W, 2, D, p, 0, y1 - 2, 0);
    B(g, W - 8, 0.8, 1.2, D3.led(), 0, y1 - 3, 0);
  }
  if (!bare) pegFit(g);
  pegTools(g);
}
// Instead of the tool board and its doors

const PEG_RIB = 1.2;
const PEG_SHELF = { ys: [112, 150, 182, 210], fixed: [112, 150], d: 24, zb: 5.8 }; // shelf tops inside the tool wall
function pegFit(g, board = B) {
  // inside the tool wall
  const { W, D, y0, y1 } = PEG,
    { ys, fixed, d, zb } = PEG_SHELF,
    p = D3.paint(),
    z = -D / 2 + zb + d / 2,
    bay = W / 2 - 1.8 - 0.9,
    pin = mat('#8f9396', { roughness: 0.4 }),
    mid = 0.9 + bay / 2;
  board(g, 1.8, y1 - 2 - y0, d, p, 0, y0, z);
  for (const y of ys)
    for (const sx of [-1, 1]) {
      const f = fixed.includes(y);
      board(g, bay - (f ? 0 : 0.4), 1.8, d - (f ? 0 : 1), p, sx * mid, y - 1.8, z - (f ? 0 : 0.5));
      if (!f)
        for (const ex of [1.3, bay + 0.5])
          for (const dz of [-d / 2 + 2.5, d / 2 - 3.5]) Cyl(g, 0.25, 0.25, 0.8, pin, sx * ex, y - 2.6, z + dz, 8);
      if (!f)
        for (const [ex, dir] of [
          [0.9, 1],
          [0.9 + bay, -1],
        ])
          dHoles(g, sx * ex, sx * dir, y - 1.8, [z - d / 2 + 2.5, z + d / 2 - 3.5]);
    } // shelf pins under the loose shelves
  for (const sx of [-1, 1]) board(g, 1.8, fixed[0] - 1.8 - y0, d, p, sx * mid, y0, z);
  board(g, 1.8, fixed[1] - 1.8 - fixed[0], d, p, -mid, fixed[0], z); // short uprights: counter to the first fixed shelf in both bays
}
function pegTools(g) {
  // what really goes in a tool wall
  const { W, D } = PEG,
    zp = -D / 2 + 5.9,
    zs = -D / 2 + PEG_SHELF.zb + PEG_SHELF.d / 2,
    st = mat('#9aa0a4', { roughness: 0.35, metalness: 0.2 }),
    X = v => -W / 2 + v,
    [s1, s2, s3, s4] = PEG_SHELF.ys;
  const blk = '#26282b',
    red = '#c8423a',
    yel = '#e0b021',
    blu = '#2f5fa8',
    grn = '#2f8f5a',
    org = '#e2702f',
    teal = '#2a9d8f',
    gry = '#8d9296',
    cs = [red, yel, blu, grn, blk, org];
  const hook = (x, y) => {
    B(g, 0.5, 2.4, 0.2, st, X(x), y - 1.4, zp + 0.1);
    B(g, 0.5, 0.5, 2.6, st, X(x), y, zp + 1.3);
    B(g, 0.5, 1.2, 0.5, st, X(x), y, zp + 2.35);
  }; // pegboard hook: plate, prong, upturned tip
  const driver = (x, y, c, L) => {
    for (const s of [-1, 1]) hook(x + s * 0.9, y - 0.5);
    Cyl(g, 1.2, 1, 7.5, c, X(x), y, zp + 1.4, 10);
    Cyl(g, 0.3, 0.3, L, st, X(x), y - L, zp + 1.4, 6);
  }; // y: where handle and shaft meet
  const plier = (x, y, c, L = 11) => {
    hook(x, y + L - 1.2);
    for (const sx of [-1, 1]) B(g, 1.1, L, 1, c, X(x) + sx * 1.3, y, zp + 0.9, 0.4).rotation.z = -sx * 0.1;
    B(g, 2.4, 6, 1, st, X(x), y + L - 0.5, zp + 0.9, 0.3);
  }; // y: bottom of the handles
  const blade = (x, y, c, w) => {
    for (const s of [-1, 1]) hook(x + s * 1, y - 0.5);
    Cyl(g, 1.3, 1.1, 9, c, X(x), y, zp + 1.4, 10);
    B(g, w, 10, 0.4, st, X(x), y - 10, zp + 1.2);
  }; // scraper / trowel, hung by the handle
  for (let i = 0; i < 12; i++) {
    const x = X([2.7, 45.4, 88.9, 132.4][(i / 3) | 0] + 7.4 + (i % 3) * 13.4);
    B(g, 12.4, 8, 9, [blu, red, yel][i % 3], x, 88, zp + 4.7, 0.6);
    B(g, 10.8, 0.3, 7.4, '#d8d2c4', x, 95, zp + 4.7);
  } // on the counter: parts bins (fittings, wire nuts, screws, anchors)
  // above shelf 1, hung
  for (const [x, y] of [
    [11, 138],
    [17, 138],
    [27, 139],
    [33, 139],
    [53, 138.5],
    [62, 138.5],
    [143, s1 + 27.5],
    [162, s1 + 27.5],
    [37, 173.5],
    [66, 173.5],
  ])
    hook(x, y);
  B(g, 9, 12, 3.4, gry, X(14), 127, zp + 1.9, 0.8);
  for (const [x, r] of [
    [27, 0.08],
    [33, -0.06],
  ])
    B(g, 7, 15, 1.4, yel, X(x), 125, zp + 0.9, 1.5).rotation.z = r;
  for (const [x, c] of [
    [53, blu],
    [62, teal],
  ]) {
    for (const sx of [-1, 1]) B(g, 1.6, 10, 1.2, c, X(x) + sx * 2.2, 124, zp + 0.9, 0.5).rotation.z = sx * 0.28;
    B(g, 3.4, 6, 1.2, org, X(x), 133, zp + 0.9, 0.6);
  }
  plier(71, 124, blk, 14);
  plier(79, 124, red, 14);
  [
    [100, 7],
    [109, 9],
    [118, 5],
    [126, 3],
  ].forEach(([x, w], i) => blade(x, 133, i % 2 ? '#b98a55' : red, w));
  for (const [i, c] of [red, blk].entries()) P(g, new THREE.TorusGeometry(7.5, 1.6, 8, 24), c, X(143 + i * 19), s1 + 21, zp + 1.8);
  B(g, 6, 6, 5, blk, X(11), s1, zs, 1);
  B(g, 16, 7, 6, '#1f6f8b', X(22), s1, zs, 1.5);
  B(g, 5, 10, 5, '#1f6f8b', X(27), s1 + 6, zs, 1.2).rotation.z = -0.2;
  B(g, 7, 3, 6, blk, X(27), s1 + 15, zs, 0.6);
  B(g, 11, 2.6, 6, grn, X(53), s1, zs, 0.5);
  for (let i = 0; i < 6; i++) B(g, 1, 1, 5 - i * 0.4, st, X(49 + i * 1.6), s1 + 2.6, zs);
  B(g, 20, 0.5, 4, st, X(73), s1, zs);
  for (let i = 0; i < 3; i++) Cyl(g, 4.2, 4.2, 2, [blk, yel, red][i], X(104), s1 + i * 2, zs, 20);
  Cyl(g, 2, 1.6, 13, yel, X(116), s1, zs, 14);
  // glue gun, moved down from shelf 2
  B(g, 14, 5, 4, teal, X(134), s1 + 7, zs, 1.2);
  B(g, 4.5, 8, 4, teal, X(138), s1, zs, 0.8).rotation.z = 0.15;
  B(g, 3, 1.6, 1.6, org, X(126), s1 + 8.7, zs, 0.4);
  B(g, 9, 1.2, 5, blk, X(134), s1, zs);
  // above shelf 2, hung
  B(g, 24, 1, 1.4, blk, X(19), 168.5, zp + 0.9);
  for (let i = 0; i < 7; i++) driver(9 + i * 3.3, 166, red, 8 + (i % 3) * 2);
  B(g, 3, 22, 1.6, blu, X(37), 152, zp + 1.1, 0.4);
  B(g, 1.6, 3, 0.3, '#bfe3a0', X(37), 162, zp + 2);
  driver(44, 166, blu, 12);
  driver(49, 166, red, 12);
  blade(57, 166, yel, 5);
  B(g, 2, 16, 0.8, st, X(66), 154, zp + 0.7, 0.3);
  B(g, 4.6, 5, 0.8, st, X(66), 169, zp + 0.7, 1);
  [blu, yel, blu, yel, blu].forEach((c, i) => plier(100 + i * 7.5, 157, c));
  plier(140, 157, red, 13);
  Cyl(g, 6.5, 6.5, 2, gry, X(22), s2, zs, 20);
  B(g, 9, 11, 8, grn, X(22), s2 + 2, zs, 1.5);
  for (const sx of [-1, 1]) B(g, 5, 5, 4.5, grn, X(22 + sx * 7.5), s2 + 6, zs, 2);
  B(g, 6, 3, 5, blk, X(22), s2 + 13, zs, 1);
  B(g, 8, 7, 4, red, X(46), s2, zs, 1.6);
  B(g, 8, 14, 3.4, blk, X(58), s2, zs, 1);
  B(g, 5.6, 4, 0.2, '#cfd8c8', X(58), s2 + 9, zs + 1.8);
  {
    const m = Cyl(g, 1.7, 1.7, 0.4, yel, 0, 0, 0, 16);
    m.rotation.x = Math.PI / 2;
    m.position.set(X(58), s2 + 4.5, zs + 1.9);
  }
  // shelf 2, north bay: no tools here: tissue packs, boxes of masks, work gloves
  for (let k = 0; k < 3; k++) {
    B(g, 20, 6.7, 10, k % 2 ? '#f3efe6' : '#e7eef2', X(101), s2 + k * 7, zs, 1.5);
    B(g, 8, 2.4, 0.2, '#7fb3c8', X(101), s2 + k * 7 + 2.2, zs + 5.1);
  }
  for (const x of [123, 143.5])
    for (let k = 0; k < 3; k++) {
      B(g, 19, 7.7, 10, '#f4f6f7', X(x), s2 + k * 8, zs, 0.4);
      B(g, 19.1, 2.6, 10.1, '#3f8fc4', X(x), s2 + k * 8 + 0.6, zs);
      B(g, 7, 1.6, 0.2, '#f4f6f7', X(x - 3), s2 + k * 8 + 5, zs + 5.1);
    }
  for (let k = 0; k < 7; k++) {
    B(g, 14, 1.5, 9, '#efece4', X(163), s2 + k * 1.6, zs, 0.6);
    B(g, 3.5, 1.5, 9.1, yel, X(168.2), s2 + k * 1.6, zs, 0.3);
  }
  // on shelf 3: a rack of pliers and cutters standing in slots
  B(g, 36, 5, 8, gry, X(26), s3, zs, 0.5);
  for (let i = 0; i < 8; i++) B(g, 2.6, 8 + (i % 3) * 1.5, 1.6, [red, yel, blk, blu][i % 4], X(11 + i * 4.3), s3 + 5, zs, 0.5);
  Cyl(g, 3.2, 3.2, 8, gry, X(54), s3, zs, 16);
  for (let i = 0; i < 5; i++) Cyl(g, 0.45, 0.45, 6, cs[i], X(52.4 + i * 0.8), s3 + 8, zs + ((i % 2) - 0.5) * 1.6, 6);
  B(g, 8, 11, 6, yel, X(65), s3, zs, 0.4);
  B(g, 10, 7, 7, '#d8d2c4', X(77), s3, zs, 0.4);
  for (let i = 0; i < 7; i++) {
    B(g, 9.6, 8, 9, mat('#eef1f1', { roughness: 0.3, transparent: true, opacity: 0.75 }), X(98.5 + i * 10.6), s3, zs, 0.6);
    B(g, 10, 1.2, 9.4, red, X(98.5 + i * 10.6), s3 + 8, zs, 0.3);
    B(g, 7.6, 3 + (i % 3), 7, ['#c9ccd0', '#d9c27a', '#9fb8d6'][i % 3], X(98.5 + i * 10.6), s3 + 0.6, zs);
  }
  // on shelf 4 (top): oil and glue bottles
  Cyl(g, 4.2, 4.2, 16, '#e9dfb8', X(12), s4, zs, 16);
  Cyl(g, 1.3, 2.6, 4, '#e9dfb8', X(12), s4 + 16, zs, 12);
  B(g, 5.6, 6, 0.2, org, X(12), s4 + 5, zs + 4.1);
  Cyl(g, 2.4, 2.4, 9, '#3b2a20', X(21), s4, zs, 12);
  Cyl(g, 1.1, 1.1, 2.4, blk, X(21), s4 + 9, zs, 10);
  [red, blu, yel].forEach((c, i) => {
    Cyl(g, 3.1, 3.1, 17, c, X(31 + i * 7.4), s4, zs, 16);
    Cyl(g, 1.6, 2.6, 2.6, '#f1ede4', X(31 + i * 7.4), s4 + 17, zs, 12);
  });
  B(g, 11, 15, 6.5, yel, X(57), s4, zs, 1.2);
  Cyl(g, 1.4, 1.4, 2, blk, X(60), s4 + 15, zs, 10);
  B(g, 12, 9, 7, '#d8d2c4', X(72), s4, zs, 0.5);
  [
    [101, 16, 3, 5, red],
    [117, 12, 4, 3, grn],
    [131, 13, 3.6, 4, org],
  ].forEach(([x, w, h, n, c]) => {
    for (let k = 0; k < n; k++) {
      B(g, w, h - 0.3, 9, c, X(x), s4 + k * h, zs, 0.3);
      B(g, w * 0.5, h * 0.45, 0.2, '#f1ede4', X(x), s4 + k * h + h * 0.25, zs + 4.6);
    }
  });
  for (let k = 0; k < 6; k++) B(g, 13, 1.5, 9, k % 2 ? '#9a9d98' : '#b3b6b0', X(146), s4 + k * 1.6, zs, 0.6);
  P(g, new THREE.SphereGeometry(6.2, 18, 10, 0, 6.283, 0, 1.571), yel, X(162), s4, zs);
}
function pegHook(g, x, y, z) {
  const m = D3.ink();
  B(g, 1.6, 3.6, 0.2, m, x, y - 2.6, z + 0.1);
  B(g, 1.2, 0.5, 1, m, x, y - 0.9, z + 0.5);
  B(g, 1.2, 1.4, 0.25, m, x, y - 0.9, z + 0.95);
} // black hook screwed to the door's slats
// slat thickness: things on the doors sit on the slats
function d3PegHinged(g) {
  const { W, D, y0, y1 } = PEG,
    lw = (W - 3.6) / 2,
    n = 22,
    bw = (lw - 0.7) / n,
    oak = D3.oak(),
    h = y1 - 2 - y0 - 0.7;
  for (let k = 0; k < 2; k++) {
    const x0 = -W / 2 + 1.8 + lw * k + 0.35;
    B(g, lw - 0.7, h, 1.8, mat('#8b7256'), x0 + (lw - 0.7) / 2, y0 + 0.35, D / 2 - 0.9); // leaves inset between the sides, under the top board
    for (let i = 0; i < n; i++) TB(g, bw - 0.9, h, PEG_RIB, oak, x0 + bw * (i + 0.5), y0 + 0.35, D / 2 + PEG_RIB / 2);
  }
}
// things on the doors
function d3PegPhotos(g) {
  // after the owner's reference
  const z = PEG.D / 2 + PEG_RIB,
    blk = D3.ink(),
    W = 62,
    H = 94,
    y0 = 128,
    nx = 8,
    ny = 12,
    sky = ['#b9cbd6', '#d8c9b0', '#c5d1bd', '#dcc4bd', '#c9c3d6', '#e6dcc6'],
    who = ['#3d4a57', '#a8452f', '#2f5d5a', '#d9a63a', '#6b5a4a'];
  const slots = [
    [-17, 33, 22, 17],
    [12, 35, 11, 14],
    [25, 20, 9, 9],
    [-21, 10, 12, 16],
    [2, 8, 20, 26],
    [24, -2, 10, 13],
    [-20, -14, 13, 10],
    [-16, -34, 18, 14],
    [6, -27, 10, 13],
    [22, -30, 16, 20],
  ]; // [centre x, centre y
  [[43, slots.map((_, i) => i)]].forEach(([cx, use], pi) => {
    // one grid on the right-hand leaf
    for (let k = 0; k <= nx; k++) B(g, 0.4, H, 0.4, blk, cx - W / 2 + (W / nx) * k, y0, z + 0.4);
    for (let k = 0; k <= ny; k++) B(g, W, 0.4, 0.4, blk, cx, y0 + (H / ny) * k - 0.2, z + 0.4);
    for (const hx of [-27, -9, 9, 27]) pegHook(g, cx + hx, y0 + H - 0.2, z);
    for (const hx of [-27, 27]) pegHook(g, cx + hx, y0 - 0.2, z); // four hooks carry the top wire

    use.forEach((si, i) => {
      const [dx, dy, w, h] = slots[si],
        q = new THREE.Group(),
        n = 1 + ((si + pi) % 3),
        pw = w - 1.6,
        ph = h - 1.6,
        sp = pw / (n + 1),
        r = Math.min(sp * 0.42, ph * 0.2);
      q.position.set(cx + dx, y0 + H / 2 + dy, z + 1);
      q.rotation.z = (((si * 7 + pi * 3) % 5) - 2) * 0.03;
      B(q, w, h, 0.2, '#f7f4ee', 0, -h / 2, 0);
      B(q, pw, ph, 0.2, sky[(si + pi * 2) % 6], 0, -ph / 2, 0.1);
      B(q, 1, 3.2, 0.8, '#c9a878', 0, h / 2 - 1.6, 0.4); // print with a white border, wooden peg at the top
      for (let k = 0; k < n; k++) {
        const px = -pw / 2 + sp * (k + 1),
          hh = ph * (0.4 + ((k * 7) % 3) * 0.06);
        B(q, r * 2.1, hh, 0.15, who[(k + si) % 5], px, -ph / 2, 0.2, r * 0.6);
        const hd = P(q, new THREE.CylinderGeometry(r, r, 0.15, 14), mat('#e3c4a8'), px, -ph / 2 + hh + r * 0.8, 0.25);
        hd.rotation.x = Math.PI / 2;
      }
      g.add(q);
    });
  });
}
const PEG_RACKS = {
  d: 10,
  hb: 20,
  rows: [
    [-40, 182, 56],
    [-52, 139, 44],
  ],
}; // black wire shelves on the left-hand leaf
function d3PegDecor(g) {
  // after the owner's reference
  const z = PEG.D / 2 + PEG_RIB,
    { d, hb, rows } = PEG_RACKS,
    blk = D3.ink(),
    wood = mat('#dcc199', { roughness: 0.6 }),
    cream = '#efe8d8';
  const toy = (x, y, body, belly) => {
    const zz = z + d - 2.5;
    P(g, new THREE.SphereGeometry(3.6, 16, 12), body, x, y + 4.2, zz).scale.set(1, 1.15, 0.9);
    P(g, new THREE.SphereGeometry(2.2, 12, 10), belly, x, y + 3.8, zz + 2.2).scale.set(1, 1.1, 0.5);
    for (const sx of [-1, 1]) {
      Cyl(g, 0.35, 0.35, 6.5, '#7a9a55', x + sx * 1.5, y - 5.5, z + d + 1, 8);
      P(g, new THREE.SphereGeometry(1, 10, 8), '#5d7d3f', x + sx * 1.5, y - 6, z + d + 1.3);
      for (const ey of [6.2]) P(g, new THREE.SphereGeometry(0.35, 8, 6), blk, x + sx * 1.1, y + ey, zz + 3.1);
    }
  };
  rows.forEach(([cx, y, L], i) => {
    TB(g, L, 1.5, d, wood, cx, y, z + d / 2);
    const nv = Math.round(L / 7),
      y0 = y + 1.5;
    for (let k = 0; k <= nv; k++) B(g, 0.5, hb, 0.5, blk, cx - L / 2 + (L / nv) * k, y0, z + 0.3);
    for (let k = 1; k <= 3; k++) B(g, L, 0.5, 0.5, blk, cx, y0 + (hb / 3) * k - 0.5, z + 0.3); // wire grid against the slats
    for (const hx of [-L / 2 + 5, 0, L / 2 - 5]) pegHook(g, cx + hx, y0 + hb - 0.5, z);
    for (const hx of [-L / 2 + 5, L / 2 - 5]) pegHook(g, cx + hx, y0 + hb / 3 - 0.5, z); // three hooks under the top wire, two on the lowest wire

    for (const sx of [-1, 1]) {
      const len = Math.hypot(d, hb),
        r = P(g, new THREE.BoxGeometry(0.5, len, 0.5), blk, cx + (sx * L) / 2, y0 + hb / 2, z + d / 2);
      r.rotation.x = Math.atan2(d, hb);
      B(g, 0.5, 0.5, d, blk, cx + (sx * L) / 2, y - 0.5, z + d / 2);
    } // sloping side wires
    if (i === 0) {
      toy(cx - 8, y0, '#e9dfb8', '#8a5a34');
      toy(cx + 2, y0, '#e9dfb8', '#8a5a34');
      B(g, 10, 13, 1.2, '#b98a55', cx - 21, y0, z + 2.5);
      B(g, 7.5, 10, 0.3, cream, cx - 21, y0 + 1.5, z + 3.2);
      B(g, 8, 5, 4, blk, cx + 18, y0, z + 5, 0.6);
      const ln = Cyl(g, 1.8, 1.8, 2, '#8f9396', 0, 0, 0, 16);
      ln.rotation.x = Math.PI / 2;
      ln.position.set(cx + 18, y0 + 2.5, z + 8);
    } // two avocado plushes, a frame, a toy camera
    if (i === 1) {
      toy(cx + 6, y0, '#b98a55', '#e3c9a2');
      B(g, 6, 5, 5, cream, cx - 11, y0, z + 5);
      const rf = P(g, new THREE.BoxGeometry(4.6, 4.6, 5.2), '#b5674a', cx - 11, y0 + 5, z + 5);
      rf.rotation.z = Math.PI / 4;
    } // a bear, a little wooden house
    if (i === 2) {
      toy(cx - 14, y0, '#d9b7a8', '#f3e6dc');
      B(g, 12, 15, 1.2, '#b98a55', cx + 4, y0, z + 2.5);
      B(g, 9, 12, 0.3, cream, cx + 4, y0 + 1.5, z + 3.2);
      Cyl(g, 2.6, 2.6, 6, mat('#e9e4d8', { roughness: 0.3 }), cx + 19, y0, z + 5, 16);
      for (const a of [-0.25, 0, 0.25]) {
        const st = Cyl(g, 0.12, 0.12, 13, blk, cx + 19 + a * 6, y0 + 5, z + 5, 6);
        st.rotation.z = -a;
      }
    } // a plush, a frame, a reed diffuser
  });
}
// Option: a socket on the heavy run's south end, its cord led inside to the wood cabinet's bay (tall cabinet's frame: +x north, -z the wall)
const CORD = { y: 40, top: 80, exit: 103, peg: 100, z: -40.5 };
function d3ToolCord(g, s = g) {
  const r0 = -TALL2.W / 2 - RUN2.W,
    xd = tallXd(),
    { y, top, exit, peg, z } = CORD,
    wire = mat('#f2f1ec', { roughness: 0.5 }),
    oak = D3.oak(),
    V = (...a) => new THREE.Vector3(...a);
  const seg = (a, b) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, a.distanceTo(b), 8), wire);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
    s.add(m);
  };
  const path = [
    V(r0 - 1, y, -4.5),
    V(r0 + 2.6, y, -4.5),
    V(r0 + 2.6, y, z),
    V(r0 + 2.6, top, z),
    V(xd - 2.5, top, z),
    V(xd - 2.5, exit, z),
    V(xd + 1.5, exit, z),
  ];
  for (let i = 1; i < path.length; i++) seg(path[i - 1], path[i]); // through holes in the run's sides and partition, a notch in the drawer shelf, a hole in the bay's partition
  B(s, 3.5, 14, 7, mat('#f4f3ef', { roughness: 0.4 }), r0 - 1.75, y - 7, -4.5, 0.6); // two-way socket box on the outside, 40 above the floor
  for (const dy of [-3.2, 3.2]) B(s, 0.2, 4, 4, mat('#cfcac0'), r0 - 3.6, y - 2 + dy, -4.5);
  const px = xd + 0.9;
  for (const [r, h, x] of [
    [1.5, 4, px + 2],
    [2.4, 0.8, px + 4.4],
  ]) {
    const c = Cyl(g, r, r, h, oak, 0, 0, 0, 16);
    c.rotation.z = Math.PI / 2;
    c.position.set(x, peg, -34); // teak peg with a cap, on the bay's partition, top corner by the wall
  }
  for (let k = 0; k < 3; k++) {
    const t = new THREE.Mesh(new THREE.TorusGeometry(6, 0.35, 6, 36), wire);
    t.rotation.y = Math.PI / 2;
    t.position.set(px + 1.4 + k * 0.8, peg - 4.5, -34); // 120 cm of cord coiled on the peg
    s.add(t);
  }
  seg(V(px + 0.6, exit, z), V(px + 1.4, peg + 1.5, -36));
  seg(V(px + 3, peg - 10.5, -34), V(px + 3, peg - 17, -34));
  B(s, 2, 4.5, 3.4, mat('#2b2d31', { roughness: 0.5 }), px + 3, peg - 21.5, -34, 0.4); // plug head
}
