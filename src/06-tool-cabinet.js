// Tool cupboard on the solid bit of wall beside the garage window
const OLD_WOOD = { W: 82, body: 77, D: 46.5, H: 105 }, // owner's tape 2026-12-08: top 82, body 77, deep 46.5
  OLD_GREY = { W: 45, D: 66, H: 83 },
  RUN = { W: 191.5, D: 50, deep: 66, H: 86, grey: 48.1, top: 5, fill: 15.5 };
// The family's solid-wood shoe cabinet
function oldWoodCabinet(g, W = OLD_WOOD.W, D = OLD_WOOD.D, H = OLD_WOOD.H, body = W - 5, scene = 'house') {
  const wood = sampleMat('oldwood', scene),
    deep = sampleMat('oldwoodDeep', scene),
    lite = sampleMat('oldwoodLite', scene),
    brass = mat('#8f8058', { roughness: 0.35, metalness: 0.15 }),
    dark = mat('#33231a', { roughness: 0.6 });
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
      groove = mat('#3f2110', { roughness: 0.6 }),
      bevel = deep;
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
  // grain at its real size, along the longer side of each board
  for (const m of g.children) {
    if (!m.isMesh || !m.material.map) continue;
    const { position: p, normal: n, uv } = m.geometry.attributes,
      s = new THREE.Box3().setFromBufferAttribute(p).getSize(new THREE.Vector3());
    for (let i = 0; i < p.count; i++) {
      const side = Math.abs(n.getX(i)) > 0.7,
        flat = Math.abs(n.getY(i)) > 0.7,
        a = (side ? p.getZ(i) : p.getX(i)) + m.position.x,
        b = (flat ? p.getZ(i) : p.getY(i)) + m.position.y;
      if (s.x > s.y * 1.05) uv.setXY(i, b, a);
      else uv.setXY(i, a, b);
    }
  }
  function dh0() {
    return dTop - plinth - 0.4;
  }
}

// The owner's layout
const TALL2 = { W: 90, D: 85, H: 253, low: 106, wood: 42.3, shelf: 67, drawer: 86 }, // 45 | 45 front (2026-12-08)
  RUN2 = { W: 176 }; // 90 + 176 (文公尺)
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
  const out = tallSet(g, 'out'),
    inn = tallSet(g, 'in');
  B(out, 1.8, H - low, D, p, a - 0.9, low, 0);
  B(inn, 1.8, 2.5, D, p, a - 0.9, low, 0);
  B(g, 1.8, low, D, p, xd, 0, 0);
  const nx = a - SIDE_IN.d - 1.8; // the niche takes the rest
  B(out, W, 1.8, D, p, 0, H - 1.8, 0);
  B(inn, nx + a, 1.8, D, p, (nx - a) / 2, H - 1.8, 0);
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
  B(out, W - 3.6, H - low - 4.3, D - 2, D3.gap(), 0, low + 2.5, -1);
  B(inn, nx + a - 1.8, H - low - 4.3, D - 2, D3.gap(), (nx - a + 1.8) / 2, low + 2.5, -1);
  for (const [y0, y1] of [
    [low + 2.5, 178],
    [178, H],
  ]) {
    d3Doors(g, -a, xd, y0, y1, f, 1);
    d3Doors(g, xd, a, y0, y1, f, 1);
  } // joints on the divider line
}
// The cabinet's living-room side to choose from: four boards on the panel, or the same things in a lit wood niche set into the cabinet, in four forms (owner 2026-12-27)
let tallSide = 'out';
// x along the side (- = aisle), inside the frame; tops of the boards. It fills the whole side of the upper box: the right doors hinge on the middle upright (owner 2026-12-27)
const SIDE_IN = { x0: -38.9, x1: 40.7, y0: 110.3, y1: 251.2, d: 18, T: 1.8 };
// Tops of its boards, no uprights; ends = [from, to] when they do not run the full width; rib = slats on the back (owner 2026-12-27: the six uneven cells looked bad)
const SIDE_FORMS = {
  rows: {
    name: '三層長橫板',
    boards: [158, 205.4],
  },
  rib: {
    name: '直條背板＋兩片橫板',
    boards: [170, 212],
    rib: true,
  },
};
for (const rib of [false, true])
  SIDE_FORMS[rib ? 'stepRib' : 'step'] = {
    name: `階梯格：兩片錯開的橫板${rib ? '＋直條背板' : ''}`,
    boards: [158, 205.4],
    ends: [
      [SIDE_IN.x0, 14],
      [-12, SIDE_IN.x1],
    ],
    posts: [
      [-12, 158, 205.4 - SIDE_IN.T],
      [14 - SIDE_IN.T, SIDE_IN.y0, 158 - SIDE_IN.T],
    ], // uprights [left face, from, to]: the upper board's free end down to the lower one, the lower one's down to the bottom (owner 2026-12-27)
    rib,
  };
const tallShows = kind => (kind === 'in' ? tallSide !== 'out' : kind === tallSide);
const tallSet = (g, kind) => {
  const q = new THREE.Group();
  q.userData.tallSet = kind;
  q.visible = tallShows(kind);
  g.add(q);
  return q;
};
function d3SideNiche(g, form, board = TB) {
  // wood frame, back and boards; z = 0 is the panel's face, the niche goes to -z
  const oak = D3.oak(),
    { x0, x1, y0, y1, d, T } = SIDE_IN,
    xm = (x0 + x1) / 2,
    w = x1 - x0,
    zf = -(d + T) / 2,
    { boards, ends, rib, posts = [] } = SIDE_FORMS[form],
    span = i => (ends ? ends[i] : [x0, x1]);
  B(g, w + 2 * T, 2.5, 0.1, oak, xm, TALL2.low, 0.05); // wood edge on the board under it
  for (const x of [x0 - T / 2, x1 + T / 2]) board(g, T, y1 - y0 + 2 * T, d + T, oak, x, y0 - T, zf);
  for (const y of [y0 - T, y1]) board(g, w, T, d + T, oak, xm, y, zf);
  board(g, w, y1 - y0, T, oak, xm, y0, -d - T / 2);
  boards.forEach((y, i) => board(g, span(i)[1] - span(i)[0], T, d, oak, (span(i)[0] + span(i)[1]) / 2, y - T, -d / 2));
  for (const [x, b, t] of posts) board(g, T, t - b, d, oak, x + T / 2, b, -d / 2);
  if (rib) {
    const n = 19,
      p = w / n;
    B(g, w, y1 - y0, 0.1, '#2e2018', xm, y0, -d + 0.05); // dark grooves
    for (let i = 0; i < n; i++) TB(g, p - 1.4, y1 - y0, 1, oak, x0 + p * (i + 0.5), y0, -d + 0.5);
  }
  sideSpill(g, form, -d + (rib ? 1 : 0));
}
// one line light under the top and under each board; what each spot of the back gets from them (boards and uprights throw shadows)
function sideSpill(g, form, back) {
  const { x0, x1, y0, y1, T } = SIDE_IN,
    { boards, posts = [] } = SIDE_FORMS[form],
    ends = SIDE_FORMS[form].ends || boards.map(() => [x0, x1]),
    w = x1 - x0,
    h = y1 - y0,
    lamps = [[x0, x1, y1], ...boards.map((y, i) => [...ends[i], y - T])],
    q = new THREE.Group();
  q.userData.cellLight = true;
  q.visible = pegCellLit;
  g.add(q);
  for (const [l, r, y] of lamps) ledStrip(q, r - l - 3, (l + r) / 2, y - 0.6, back + 7);
  const map = smat(`sideSpill ${boards} ${ends} ${posts}`, () => {
    const c = document.createElement('canvas'),
      W = (c.width = 80),
      H = (c.height = 141),
      k = c.getContext('2d'),
      im = k.createImageData(W, H),
      N = 24;
    for (let j = 0; j < H; j++)
      for (let i = 0; i < W; i++) {
        const px = x0 + ((i + 0.5) / W) * w,
          py = y1 - ((j + 0.5) / H) * h;
        let sum = 0;
        for (const [l, r, ly] of lamps) {
          if (py >= ly) continue;
          for (let n = 0; n < N; n++) {
            const lx = l + ((n + 0.5) / N) * (r - l);
            const hit = boards.some((b, m) => {
              if (b >= ly || b <= py) return false;
              const at = lx + ((ly - b) / (ly - py)) * (px - lx);
              return at > ends[m][0] && at < ends[m][1];
            });
            const shut = posts.some(([x, b, t]) => {
              const m = x + T / 2;
              if ((lx - m) * (px - m) >= 0) return false;
              const at = ly - ((m - lx) / (px - lx)) * (ly - py);
              return at > b && at < t;
            });
            const far = (px - lx) ** 2 + (ly - py) ** 2 + 60;
            if (!hit && !shut) sum += ((r - l) / N / far) * Math.min(1, ((ly - py + 1) / Math.sqrt(far)) * 1.6);
          }
        }
        const v = Math.min(1, (sum / 0.34) ** 1.15);
        im.data.set([255 * v, 205 * v, 150 * v, 255], (j * W + i) * 4);
      }
    k.putImageData(im, 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.encoding = THREE.sRGBEncoding;
    return new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending });
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), map);
  m.userData.glow = true;
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, back + 0.15);
  q.add(m);
}
function d3SideNicheThings(g, form) {
  // the same family things as on the four boards, in a few groups with room between them
  const { y0, d } = SIDE_IN,
    [low, top] = SIDE_FORMS[form].boards,
    z = -d / 2 + 0.6,
    put = (key, x, y, dz = 0) => decor(g, key, x, y, z + dz),
    books = (x, y, list) =>
      list.reduce((px, [w, h, c]) => {
        B(g, w, h, 11, c, px + w / 2, y, z, 0.2).userData.show = true;
        return px + w + 0.15;
      }, x),
    dark = [
      [2.4, 17, '#232326'],
      [2, 16, '#2e2e33'],
      [2.6, 18, '#232326'],
      [2.2, 16, '#3a3a40'],
    ],
    pale = [
      [2.2, 17, '#e8e4da'],
      [2.4, 18, '#3f5f86'],
      [2, 16, '#e8e4da'],
      [2.6, 17, '#232326'],
    ],
    pile = (x, y) => {
      B(g, 20, 1.8, 13, '#8a8d92', x, y, z, 0.2).userData.show = true;
      B(g, 18.5, 1.8, 12, '#e8e4da', x, y + 1.8, z, 0.2).userData.show = true;
    };
  if (form === 'rows') {
    books(-34, top, dark);
    put('owls', -14, top);
    put('carp_jade', 25, top);
    put('pothos', -20, low, 2);
    pile(21, low);
    put('camel', 21, low + 3.6);
    put('trophy_small', -27, y0);
    put('photo_family', -7, y0);
    books(17, y0, pale);
    put('plaque_5', 33, y0);
  } else if (SIDE_FORMS[form].ends) {
    put('owls', -1, top);
    put('trophy_small', 15, top);
    books(24, top, dark);
    put('carp_jade', -26, low);
    put('photo_family', 2, low);
    pile(-22, y0);
    put('camel', -22, y0 + 3.6);
    books(-3, y0, pale);
    put('pothos', 27.4, y0, 2.4);
  } else {
    put('carp_jade', -22, y0);
    put('pothos', 18, y0, 2.4);
    books(-34, low, dark);
    put('photo_family', -12, low);
    put('trophy_small', 27, low);
    put('owls', -22, top);
    pile(20, top);
    put('camel', 20, top + 3.6);
  }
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
function d3SideBoards(g0) {
  for (const k in SIDE_FORMS) {
    const q = tallSet(g0, k);
    d3SideNiche(q, k);
    d3SideNicheThings(q, k);
  }
  d3SideBoardsOut(tallSet(g0, 'out'));
}
function d3SideBoardsOut(g) {
  // four teak boards with the family's own things (DECOR) and a few books
  const oak = D3.oak(),
    { d, t, rows } = SIDE_BOARDS;
  const books = (x, y, list) =>
    list.reduce((px, [w, h, c]) => {
      B(g, w, h, 11, c, px + w / 2, y, 7.5, 0.2).userData.show = true;
      return px + w + 0.15;
    }, x); // standing books, spines out
  const flat = (x, y, list) =>
    list.reduce((py, [w, h, c]) => {
      B(g, w, h, 11, c, x, py, 7.5, 0.2).userData.show = true;
      return py + h;
    }, y); // a pile lying flat
  rows.forEach(([y, L, cx], i) => {
    TB(g, L, t, d, oak, cx, y, d / 2).userData.board = true;
    const y0 = y + t;
    if (i === 0) {
      books(-24, y0, [
        [2.4, 17, '#232326'],
        [2, 16, '#2e2e33'],
        [2.6, 18, '#232326'],
        [2.2, 16, '#3a3a40'],
      ]);
      decor(g, 'owls', 6, y0, 7.5);
    }
    if (i === 1) {
      books(27, y0, [
        [2.2, 17, '#e8e4da'],
        [2.4, 18, '#3f5f86'],
        [2, 16, '#e8e4da'],
        [2.6, 17, '#232326'],
        [2.2, 15, '#2e2e33'],
      ]);
      decor(g, 'trophy_small', 14, y0, 7.5);
      decor(g, 'plaque_5', 3, y0, 7.5);
    }
    if (i === 2) {
      flat(3, y0, [
        [14, 1.8, '#8a8d92'],
        [13.5, 1.8, '#e8e4da'],
      ]);
      decor(g, 'pothos', -21.5, y0, 7.5); // under the open part of the board above
    }
    if (i === 3) {
      decor(g, 'carp_jade', 29, y0, 7.5);
      decor(g, 'photo_family', 9, y0, 7.5);
      decor(g, 'camel', -23, y0, 7.5);
    }
  });
}
function d3RunHeavy(g) {
  // heavy-tool run: no plinth and no bottom board
  const { D, H, top } = RUN,
    { W } = RUN2,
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
}
function d3RunHeavyDoors(g) {
  const { D, H, top } = RUN,
    { W } = RUN2,
    f = D / 2,
    n = 4,
    w = W / n;
  for (let k = 0; k < n; k++) {
    const x = -W / 2 + w * (k + 0.5);
    B(g, w - 0.7, H - top - 2.5, 1.8, D3.paint(), x, 2, f - 0.9, 0.3); // plain doors, 2 cm off the floor for air (owner 2026-12-24)
  }
} // two pairs of doors, one pair per bay, meeting with no post between them
// In front of the window that is never opened
const PEG = { W: RUN2.W, D: 33, y0: RUN.H, y1: 253 }; // 176 × 167, tight against the tall cabinet (owner 2026-12-27)
const pegLast = x => x - 0.3; // the last door hinges on its south side: its free edge only has to clear the deep tall cabinet
function d3PegWall(g0, bare) {
  const g = pegSet(g0, 'shut');
  if (!bare)
    for (const k in PEG_FORMS) {
      const q = pegSet(g0, k);
      PEG_FORMS[k].fit(q);
      PEG_FORMS[k].stuff(q);
    }
  const { W, D, y0, y1 } = PEG,
    oak = D3.oak(),
    h = y1 - y0,
    back = -D / 2,
    p = D3.paint();
  B(g, W - 3.6, h - 2, 0.8, p, 0, y0, back + 1.4); // plain back panel over the barred window, 1 cm off the wall (owner 2026-12-24)
  if (!bare) {
    for (const s2 of [-1, 1]) B(g, 1.8, h, D, p, s2 * (W / 2 - 0.9), y0, 0);
    B(g, W, 2, D, p, 0, y1 - 2, 0);
  }
  if (!bare) pegFit(g);
  pegTools(g);
}
// Instead of the tool board and its doors

const PEG_RIB = 1.2;
const PEG_SHELF = { ys: [112, 150, 182, 210], fixed: [112, 150], d: 28, zb: 1.8 }; // shelf tops inside the tool wall
function pegFit(g, board = B) {
  // inside the tool wall
  const { W, D, y0, y1 } = PEG,
    { ys, fixed, d, zb } = PEG_SHELF,
    p = D3.paint(),
    z = -D / 2 + zb + d / 2,
    bay = W / 2 - 1.8 - 0.9,
    pin = mat('#8f9396', { roughness: 0.4 }),
    mid = 0.9 + bay / 2;
  const zm = board === B ? D / 2 - 1.8 : D / 2; // the right door hinges on this upright: it reaches the doors
  board(g, 1.8, y1 - 2 - y0, zm + D / 2 - zb, p, 0, y0, (zm - D / 2 + zb) / 2);
  for (const y of ys)
    for (const sx of [-1, 1]) {
      const f = fixed.includes(y);
      const sb = board(g, bay - (f ? 0 : 0.4), 1.8, d - (f ? 0 : 1), p, sx * mid, y - 1.8, z - (f ? 0 : 0.5));
      if (sb) sb.userData.shelf = f ? '固' : '活'; // for the 施工圖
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
    zp = -D / 2 + PEG_SHELF.zb + 0.1,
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
  const caddy = (x, y, c) => {
    B(g, 22, 9, 13, c, X(x), y, zs, 1);
    for (let i = 0; i < 6; i++) Cyl(g, 1.2, 1, 7, cs[i], X(x - 8 + i * 3.2), y + 8, zs + ((i % 2) - 0.5) * 5, 10);
  }; // open box of screwdrivers and pliers, handles up
  for (let i = 0; i < 12; i++) {
    const x = X([2.7, 45.4, 88.9, 132.4][(i / 3) | 0] + 7.4 + (i % 3) * 13.4);
    B(g, 12.4, 8, 9, [blu, red, yel][i % 3], x, 88, zp + 4.7, 0.6);
    B(g, 10.8, 0.3, 7.4, '#d8d2c4', x, 95, zp + 4.7);
  } // on the counter: parts bins (fittings, wire nuts, screws, anchors)
  caddy(159, s1, gry);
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
  caddy(75, s2, blu);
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
// the wire grids, shelves and hooks on the doors: one material, black or white
// the tool wall's doors to choose from: fluted or plain wood, or one of PEG_FORMS
let pegDoor = 'rib';
let pegCellLit = true; // the line lights in the open cells
const pegHasCells = () => tallSide !== 'out' || ['north', 'three', 'duo', 'cells', 'south'].includes(pegDoor);
// the tool wall is built once per form: two big doors ('shut') or one of PEG_FORMS
const pegForm = () => (PEG_FORMS[pegDoor] ? pegDoor : 'shut');
const pegSet = (g, kind) => {
  const q = new THREE.Group();
  q.userData.pegSet = kind;
  q.visible = kind === pegForm();
  g.add(q);
  return q;
};
// slat thickness: things on the doors sit on the slats
function d3PegHinged(g0) {
  const g = pegSet(g0, 'shut'),
    zf = PEG.D / 2 - 0.9;
  for (const k in PEG_FORMS) {
    const q = pegSet(g0, k),
      doors = PEG_FORMS[k].doors();
    for (const [x0, x1, y0, y1, side, pull, hollow, edge] of doors) {
      if (edge) pegEdgeDoor(q, edge, side, (x0 + x1) / 2, y0 + 0.15, x1 - x0 - 0.3, y1 - y0 - 0.3, zf - 0.9);
      else if (hollow) pegHollow(q, hollow, (x0 + x1) / 2, y0 + 0.15, x1 - x0 - 0.3, y1 - y0 - 0.3, zf - 0.9);
      else TB(q, x1 - x0 - 0.3, y1 - y0 - 0.3, 1.8, D3.oak(), (x0 + x1) / 2, y0 + 0.15, zf); // dark wood doors: light ones left the wall too white (owner 2026-12-27)
      if (x0 > -PEG.W / 2) B(q, 0.3, y1 - y0, 0.4, mat('#8b7256'), x0, y0, zf + 0.6); // joint beside the door
      if (pull) B(q, 1, PEG_PULL.h, PEG_PULL.d, D3.oak(), side === 'L' ? x1 - 4 : x0 + 4, PEG_PULL.y, zf + 0.9 + PEG_PULL.d / 2);
    }
    if (PEG_FORMS[k].slider) pegSlider(q);
    for (const [x0, x1, y0, y1, inset = 0] of PEG_FORMS[k].drawers()) {
      TB(q, x1 - x0 - 0.3, y1 - y0 - 0.3, 1.8, D3.paint(), (x0 + x1) / 2, y0 + 0.15, zf - inset);
      TB(q, x1 - x0 - 6, y1 - y0 - 2, 26, D3.gap(), (x0 + x1) / 2, y0 + 1, zf - 14 - inset / 2);
    }
  }
  const { W, D, y0, y1 } = PEG,
    lw = (W - 3.6) / 2,
    n = 22,
    bw = (lw - 0.7) / n,
    oak = D3.oak(),
    h = y1 - 2 - y0 - 0.7;
  for (let k = 0; k < 2; k++) {
    const x0 = -W / 2 + 1.8 + lw * k + 0.35;
    B(g, lw - 0.7, h, 1.8, mat('#8b7256'), x0 + (lw - 0.7) / 2, y0 + 0.35, D / 2 - 0.9); // leaves inset between the sides, under the top board
    const face = (kind, w, m, x) => {
      const n0 = g.children.length;
      TB(g, w, h, PEG_RIB, m, x, y0 + 0.35, D / 2 + PEG_RIB / 2);
      for (const o of g.children.slice(n0)) {
        o.userData.pegDoor = kind;
        o.visible = kind === pegDoor;
      }
    };
    for (let i = 0; i < n; i++) face('rib', bw - 0.9, oak, x0 + bw * (i + 0.5));
    face('wood', lw - 0.7, oak, x0 + (lw - 0.7) / 2);
  }
}
// The cupboard hung over the free counter (forms north and mix), and the shallow drawers under it
const PEG_OPEN = { base: 128, lip: 2, shelves: [168, 208], drawers: [86.3, 99.9, 113.5], dh: 12 };
const pegCol = i => (PEG.W / 4) * i - PEG.W / 2; // four equal columns, 0 = south end
// a line light under a board with its warm wash on the back
function pegLit(g, x, w, y, h, back) {
  ledStrip(g, w - 3, x, y - 0.6, back + 7);
  const q = ledPlane(w, h, 0.75);
  q.position.set(x, y - h / 2, back + 0.15);
  g.add(q);
}
// the same light in an open cell: the 「格子的燈」 switch turns these off
function pegCellLight(g, ...a) {
  const q = new THREE.Group();
  q.userData.cellLight = true;
  q.visible = pegCellLit;
  g.add(q);
  pegLit(q, ...a);
}
const showCellLight = root =>
  root.traverse(o => {
    if (o.userData.cellLight) o.visible = pegCellLit;
  });
function pegCounterTools(g, xb, xc) {
  // the open tool box at xb, charger and drill at xc
  const y0 = PEG.y0,
    blk = '#26282b';
  B(g, 24, 9, 13, '#8d9296', xb, y0, 2, 1); // open box with the tools used every week
  ['#c8423a', '#e0b021', '#2f5fa8', '#2f8f5a', blk].forEach((c, i) => Cyl(g, 1.2, 1, 8, c, xb - 8 + i * 4, y0 + 7, 2 + (i % 2) * 3, 10));
  B(g, 16, 5, 13, blk, xc, y0, 0, 0.8); // charger with a battery on it, drill beside it
  B(g, 9, 6, 8, '#2a9d8f', xc, y0 + 5, 0, 0.8);
  B(g, 5.5, 17, 6, '#2a9d8f', xc + 16, y0, 0, 1.2);
  B(g, 8, 3, 8.5, blk, xc + 16, y0, 0, 0.8);
  B(g, 18, 6.5, 6, '#2a9d8f', xc + 18, y0 + 15, 0, 1.5);
}
const PEG_PULL = { h: 20, d: 2.2, y: 104 }; // upright wood pull; thin enough for the gap beside the tall cabinet
// Three long doors with two slim columns: at = 1 between the first and the second door, 0 at the south end (owner 2026-12-27)
const pegMidX = (i, at = 1) => {
  const w = PEG_DUO.w - 0.9 * at, // the two columns are as wide as in the other forms
    d = (PEG.W - w) / 3;
  return [0, at ? d : w, d + w, 2 * d + w, PEG.W][i] - PEG.W / 2;
};
const pegMidDoors = () => [
  [pegMidX(0), pegMidX(1) + 0.7, PEG.y0, PEG.y1, 'L', true],
  [pegMidX(2) - 0.7, pegMidX(3), PEG.y0, PEG.y1, 'L', true],
  [pegMidX(3), pegLast(pegMidX(4)), PEG.y0, PEG.y1, 'L', true],
]; // the doors beside the cells cover their side boards but for 2 mm
// hinges right, left, right: the two north doors open as a pair; no pull sticks out, so the last one opens beside the deep tall cabinet (owner 2026-12-27)
const pegSouthDoors = () => [
  [pegMidX(1, 0) - 0.7, pegMidX(2, 0), PEG.y0, PEG.y1, 'R', false, null, 'bevel'],
  [pegMidX(2, 0), pegMidX(3, 0), PEG.y0, PEG.y1, 'L', false, null, 'sfjb'],
  [pegMidX(3, 0), pegMidX(4, 0) - 0.4, PEG.y0, PEG.y1, 'R', false, null, 'bevel'],
];
const PEG_EDGE = { bevel: 1.2, slot: 2.2, slant: 2.8, lip: 0.3 }; // bevel cut on the back along the whole edge; SFJB: finger channel in the lower half of the edge (maker's drawing: 22 mm)
function pegEdgeDoor(g, kind, side, x, y, w, h, z) {
  // a door whose free edge is the handle; x = its middle, z = its back
  const e = side === 'L' ? 1 : -1,
    { bevel, slot, slant, lip } = PEG_EDGE,
    T = 1.8,
    oak = D3.oak(),
    a = w / 2,
    sh = new THREE.Shape(),
    out = [],
    add = (geo, m) => {
      const { position: p, uv } = geo.attributes;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) + x + p.getZ(i), p.getY(i) + y);
      const q = new THREE.Mesh(geo, m);
      q.position.set(x, y, z);
      g.add(q);
      out.push(q);
    },
    line = pts => pts.forEach(([u, v], i) => (i ? sh.lineTo(u, v) : sh.moveTo(u, v)));
  if (kind === 'bevel') {
    line([
      [-e * a, 0],
      [e * (a - bevel), 0],
      [e * a, -bevel],
      [e * a, -T],
      [-e * a, -T],
    ]);
    add(new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false }).rotateX(-Math.PI / 2), oak);
  } else {
    line([
      [-e * a, 0],
      [e * (a - slot), 0],
      [e * (a - slot), h / 2 - slant],
      [e * a, h / 2],
      [e * a, h],
      [-e * a, h],
    ]);
    add(new THREE.ExtrudeGeometry(sh, { depth: T, bevelEnabled: false }), oak);
    add(new THREE.BoxGeometry(slot, h / 2, lip).translate(e * (a - slot / 2), h / 4, lip / 2), mat('#4a3222', { roughness: 0.7 })); // the channel's thin back
  }
  return out;
}
const pegMidCells = (at = 1) => {
  const l = pegMidX(at, at) + (at ? 0.9 : 1.8),
    r = pegMidX(at + 1, at) - 0.9,
    m = (l + r) / 2,
    top = PEG.y1 - 1.8;
  return [
    [l, m - 0.9, [PEG.y0, ...PEG_DUO.left], top],
    [m + 0.9, r, [PEG.y0, ...PEG_DUO.right], top],
  ];
};
function pegMidFit(g, board = B, at = 1) {
  const { W, D, y0, y1 } = PEG,
    T = 1.8,
    a = W / 2,
    dep = D - T,
    z = -T / 2,
    cd = PEG_DUO.dep,
    p = D3.paint(),
    oak = D3.oak(),
    h = y1 - T - y0,
    cells = pegMidCells(at);
  for (const s of [-1, 1]) board(g, T, y1 - y0, dep, s < 0 ? oak : p, s * (a - T / 2), y0, z);
  board(g, W - 2 * T, T, dep, oak, 0, y1 - T, z);
  for (const i of [1, 2, 3]) board(g, T, h, dep, oak, pegMidX(i, at), y0, z);
  board(g, T, h, cd, oak, cells[0][1] + T / 2, y0, D / 2 - T - cd / 2);
  for (const [l, r, ys, top] of cells) pegSlimColumn(g, board, (l + r) / 2, r - l, ys, top);
  for (const i of [0, 1, 2, 3]) {
    if (i === at) continue;
    const l = i ? pegMidX(i, at) + T / 2 : -a + T,
      r = i < 3 ? pegMidX(i + 1, at) - T / 2 : a - T;
    board(g, r - l, h, 0.8, p, (l + r) / 2, y0, -D / 2 + 1.4);
    for (const y of PEG_DUO.shelves) {
      const b = board(g, r - l - 0.4, T, dep - 5, p, (l + r) / 2, y - T, z + 1);
      if (b) b.userData.shelf = '活';
    }
  }
}
function pegMidStuff(g, at = 1) {
  pegSlimStuff(g, 1, pegMidCells(at));
  const [s0, s1] = PEG_DUO.shelves;
  for (const [i, y, w, h, c] of [
    [1 - at, PEG.y0, 30, 16, '#4b5563'],
    [1 - at, s0, 32, 14, '#c9a56c'],
    [1 - at, s1, 28, 13, '#8d9296'],
    [2, PEG.y0, 32, 18, '#2f5d5a'],
    [2, s0, 30, 13, '#c9a56c'],
    [2, s1, 30, 13, '#c9a56c'],
    [3, s0, 32, 15, '#8d9296'],
    [3, s1, 28, 14, '#d8d2c4'],
  ])
    pegBox(g, (pegMidX(i, at) + pegMidX(i + 1, at)) / 2, y, w, h, c);
  pegCharger(g, pegMidX(3, at));
}
function pegCharger(g, x) {
  // charger and drill behind a door that starts at x
  B(g, 16, 5, 13, '#26282b', x + 12, PEG.y0, 0, 0.8);
  B(g, 5.5, 17, 6, '#2a9d8f', x + 30, PEG.y0, 0, 1.2);
  B(g, 14, 6.5, 6, '#2a9d8f', x + 31, PEG.y0 + 15, 0, 1.5);
}
// Plain light doors above, and over the counter one open lattice panel that slides sideways in front of the drawers and the charger
const PEG_MIX = { base: 128, lip: 2, set: 4.4, bar: 1.2, gap: 1.5, d: 2, shelves: [168, 208] }; // set: how far the drawer fronts sit behind the doors
const pegMixDoors = () =>
  ['L', 'R', 'L', 'L'].map((side, i) => [pegCol(i), i > 2 ? pegLast(pegCol(4)) : pegCol(i + 1), PEG_MIX.base - PEG_MIX.lip, PEG.y1, side]);
const pegMixDrawers = () => PEG_OPEN.drawers.map(y => [pegCol(3) + 0.9, pegCol(4) - 1.8, y, y + PEG_OPEN.dh, PEG_MIX.set]);
const pegSlide = () => 2.4 - PEG.W / 2; // travel of the panel: it rests over the north half and slides south (owner 2026-12-27)
function pegSlider(g) {
  // the panel over the north half; returns its parts
  const { base, bar, gap, d } = PEG_MIX,
    oak = D3.oak(),
    w = PEG.W / 2 - 1.2,
    x = PEG.W / 2 - 1.8 - w / 2,
    y = PEG.y0 + 0.6,
    h = base - 1.4 - y,
    z = PEG.D / 2 - 1.8 - 0.3 - d / 2,
    fr = 3,
    iw = w - 2 * fr,
    n = Math.floor((iw - gap) / (bar + gap)),
    p = (iw - n * bar) / (n + 1),
    out = [];
  for (const yy of [y, y + h - fr]) out.push(TB(g, w, fr, d, oak, x, yy, z));
  for (const s of [-1, 1]) out.push(TB(g, fr, h - 2 * fr, d, oak, x + (s * (w - fr)) / 2, y + fr, z));
  for (let i = 0; i < n; i++) out.push(TB(g, bar, h - 2 * fr, d - 0.6, oak, x - iw / 2 + p + bar / 2 + i * (bar + p), y + fr, z));
  return out;
}
function pegMixFit(g, board = B) {
  const { W, D, y0, y1 } = PEG,
    { base, set, d, shelves } = PEG_MIX,
    T = 1.8,
    a = W / 2,
    dep = D - T,
    z = -T / 2,
    zk = -D / 2 + 1.9,
    p = D3.paint(),
    in0 = base + 2.5,
    H = y1 - T - in0;
  for (const s of [-1, 1]) board(g, T, y1 - y0, dep, s < 0 ? D3.oak() : p, s * (a - T / 2), y0, z);
  board(g, W - 2 * T, T, dep, p, 0, y1 - T, z);
  board(g, W - 2 * T, 2.5, dep, p, 0, base, z);
  board(g, T, base - y0, dep - set + T, p, pegCol(3), y0, z - (set - T) / 2); // drawers' side, behind the panel
  board(g, W - 2 * T, base - y0, T, p, 0, y0, zk); // light behind the dark lattice, or it cannot be seen
  board(g, W - 2 * T, H, T, p, 0, in0, zk); // back boards 18 mm, 1 cm off the wall: they carry the cupboard over the counter
  B(g, W - 2 * T, 1.2, d + 0.4, mat('#2b2b2b', { roughness: 0.5 }), 0, base - 1.2, D / 2 - T - 0.3 - d / 2); // sliding track under the cupboard
  B(g, W - 2 * T, 0.4, 0.6, mat('#2b2b2b', { roughness: 0.5 }), 0, y0, D / 2 - T - 0.3 - d / 2); // guide on the counter
  for (const i of [1, 2, 3]) board(g, T, H, dep, D3.oak(), pegCol(i), in0, z);
  for (let i = 0; i < 4; i++) {
    const l = i ? pegCol(i) + T / 2 : -a + T,
      r = i < 3 ? pegCol(i + 1) - T / 2 : a - T;
    for (const y of shelves) {
      const b = board(g, r - l - 0.4, T, dep - 5, p, (l + r) / 2, y - T, z + 1.5);
      if (b) b.userData.shelf = '活';
    }
  }
  const x1 = pegCol(3) - T / 2;
  ledStrip(g, x1 + a - T - 3, (x1 - a + T) / 2, base - 0.6, D / 2 - 8);
}
function pegMixStuff(g) {
  // charger behind the panel, the week's tools and an ornament on the open counter, boxes behind the doors
  const { base, shelves } = PEG_MIX,
    y = PEG.y0,
    X = (i, d) => pegCol(i) + d;
  B(g, 16, 5, 13, '#26282b', X(2, 12), y, -2, 0.8);
  B(g, 9, 6, 8, '#2a9d8f', X(2, 12), y + 5, -2, 0.8);
  B(g, 5.5, 17, 6, '#2a9d8f', X(2, 29), y, -2, 1.2);
  B(g, 14, 6.5, 6, '#2a9d8f', X(2, 30), y + 15, -2, 1.5);
  B(g, 24, 9, 13, '#8d9296', X(1, 22), y, 0, 1);
  ['#c8423a', '#e0b021', '#2f5fa8', '#2f8f5a', '#26282b'].forEach((c, i) => Cyl(g, 1.2, 1, 8, c, X(1, 14) + i * 4, y + 7, (i % 2) * 3, 10));
  const s = new THREE.Group();
  s.userData.show = true;
  g.add(s);
  B(s, 13, 17, 1.4, '#b98a55', X(0, 15), y, 2);
  B(s, 10, 14, 0.3, '#efe8d8', X(0, 15), y + 1.5, 2.9);
  const q = new THREE.Group();
  q.position.set(X(0, 32), y, 2);
  plant(q, 12, 12, 22, '#efece6', 5);
  s.add(q);
  for (const [i, yy, w, h, c] of [
    [0, base + 2.5, 30, 14, '#8d9296'],
    [0, shelves[0], 30, 13, '#c9a56c'],
    [1, base + 2.5, 32, 18, '#2f5d5a'],
    [1, shelves[0], 28, 13, '#c9a56c'],
    [2, base + 2.5, 32, 15, '#4b5563'],
    [2, shelves[0], 30, 14, '#d8d2c4'],
    [3, base + 2.5, 30, 14, '#8d9296'],
  ]) {
    B(g, w, h, 20, c, X(i, 21), yy, 0, 0.6);
    B(g, w * 0.5, h * 0.35, 0.2, '#f4f2ea', X(i, 21), yy + h * 0.35, 10.1);
  }
}
// Two slim columns of staggered open cells, a see-through lattice door, two plain doors: all dark (owner's photo and words)
const PEG_DUO = {
  w: 46, // two columns side by side
  one: 23, // one column with its end board
  lat: 34, // the lattice door, as wide as in the form with two: 49 looked fat, 30 too thin (owner 2026-12-27)
  left: [120, 174],
  right: [165.2, 219.2],
  shelves: [118, 150, 182, 214],
  lattice: [
    [112, 172, 204],
    [144, 188, 228],
  ], // shelves behind a lattice door = its solid bars: uneven, and the two doors never in line (owner 2026-12-27)
  fr: 7,
  bar: 1.9,
  rib: 1.2,
  dep: 20,
}; // three cells a column, 32 / 52 / 77 high, the second column upside down (owner 2026-12-27); heights: tops of the boards; dep = clear depth of the cells, shallow so their sides look slim
const pegSlimX = PEG_DUO.w - PEG.W / 2; // the inner upright of the two slim columns side by side
const pegSlimEdge = () => pegSlimX - 0.7; // the door beside the cells covers their side board but for 2 mm
// one slim column, a narrow lattice door, two plain doors that share the rest (owner 2026-12-27)
const pegDuoX = i => {
  const x = PEG_DUO.one + PEG_DUO.lat;
  return [0, PEG_DUO.one, x, (x + PEG.W) / 2, PEG.W][i] - PEG.W / 2;
};
const pegDuoDoors = () => [
  [pegDuoX(1) - 0.7, pegDuoX(2), PEG.y0, PEG.y1, 'R', false, PEG_DUO.lattice[1]],
  [pegDuoX(2), pegDuoX(3), PEG.y0, PEG.y1, 'L', true],
  [pegDuoX(3), pegLast(pegDuoX(4)), PEG.y0, PEG.y1, 'L', true],
];
const pegDuoCells = () => [[-PEG.W / 2 + 1.8, pegDuoX(1) - 0.9, [PEG.y0, ...PEG_DUO.left], PEG.y1 - 1.8]];
function pegHollow(g, shelves, x, y, w, h, z, y0 = 0) {
  // the maker's hollow lattice door: a board with full-height slats, the grooves cut through inside a solid border; z = its back
  // the board stays whole at every shelf: it holds the slats straight and hides the shelf edges; y0 = height of the pivot
  const { fr, bar, rib } = PEG_DUO,
    oak = D3.oak(),
    n = 2 * Math.floor((w / bar - 1) / 4) + 1,
    lip = (w - (2 * n - 1) * bar) / 2,
    side = lip + 3 * bar, // two slats stand on the solid border at each side
    out = [];
  for (const s of [-1, 1]) out.push(TB(g, side, h, 1.8, oak, x + (s * (w - side)) / 2, y, z + 0.9));
  const solid = [[y, y + fr], ...shelves.map(v => [v - y0 - 3.6, v - y0 + 0.8]), [y + h - fr, y + h]];
  for (const [a, b] of solid) out.push(TB(g, w - 2 * side, b - a, 1.8, oak, x, a, z + 0.9));
  for (let i = 0; i < n; i++) out.push(TB(g, bar, h, rib, oak, x - w / 2 + lip + bar / 2 + i * 2 * bar, y, z + 1.8 + rib / 2));
  return out;
}
const pegSlimCells = () => {
  // [left, right, floors, top] of the two slim columns
  const l = -PEG.W / 2 + 1.8,
    r = pegSlimX - 0.9,
    m = (l + r) / 2,
    top = PEG.y1 - 1.8;
  return [
    [l, m - 0.9, [PEG.y0, ...PEG_DUO.left], top],
    [m + 0.9, r, [PEG.y0, ...PEG_DUO.right], top],
  ];
};
function pegSlimFit(g, board, s = 1, y = PEG.y0, cells = pegSlimCells()) {
  // y = where the columns start; the end board always stands on the counter
  // the two slim columns with their own sides, 0.8 backs and a light over every cell
  const { D, y0, y1 } = PEG,
    T = 1.8,
    dep = D - T,
    z = -T / 2,
    cd = PEG_DUO.dep,
    zc = D / 2 - T - cd / 2, // the cells stop short of the back: room for the light wires behind
    oak = D3.oak(),
    h = y1 - T - y;
  board(g, T, y1 - y0, dep, oak, s * (-PEG.W / 2 + T / 2), y0, z);
  board(g, T, h, dep, oak, s * pegSlimX, y, z);
  board(g, T, h, cd, oak, s * (cells[0][1] + T / 2), y, zc);
  for (const [l, r, ys, top] of cells) pegSlimColumn(g, board, (s * (l + r)) / 2, r - l, ys, top); // s = -1: mirrored, at the north end
}
function pegSlimColumn(g, board, x, w, ys, top) {
  const cd = PEG_DUO.dep,
    zc = PEG.D / 2 - 1.8 - cd / 2,
    zk = zc - cd / 2 - 0.4,
    oak = D3.oak();
  board(g, w, top - ys[0], 0.8, oak, x, ys[0], zk);
  ys.forEach((y, i) => {
    const up = i < ys.length - 1 ? ys[i + 1] - 1.8 : top;
    if (i) board(g, w, 1.8, cd, oak, x, y - 1.8, zc);
    pegCellLight(g, x, w, up, up - y, zk + 0.4);
  });
}
function pegDuoFit(g, board = B) {
  const { W, D, y0, y1 } = PEG,
    T = 1.8,
    a = W / 2,
    dep = D - T,
    z = -T / 2,
    zk = -D / 2 + 1.4,
    p = D3.paint(),
    oak = D3.oak(),
    h = y1 - T - y0;
  const [[l0, r0, ys, top]] = pegDuoCells();
  pegSlimColumn(g, board, (l0 + r0) / 2, r0 - l0, ys, top);
  board(g, T, y1 - y0, dep, oak, -a + T / 2, y0, z);
  board(g, T, y1 - y0, dep, p, a - T / 2, y0, z);
  board(g, W - 2 * T, T, dep, oak, 0, y1 - T, z);
  for (const i of [1, 2, 3]) board(g, T, h, dep, oak, pegDuoX(i), y0, z);
  for (let i = 1; i < 4; i++) {
    const l = pegDuoX(i) + T / 2,
      r = i === 3 ? a - T : pegDuoX(i + 1) - T / 2; // light backs: they make the gaps of the lattice door show without a lamp (owner 2026-12-27)
    board(g, r - l, h, 0.8, p, (l + r) / 2, y0, zk);
    for (const y of i === 1 ? PEG_DUO.lattice[1] : PEG_DUO.shelves) {
      const b = board(g, r - l - 0.4, T, dep - 5, p, (l + r) / 2, y - T, z + 1);
      if (b) b.userData.shelf = '活';
    }
  }
}
function pegSlimStuff(g, side = 1, cols = pegSlimCells()) {
  // ornaments in the slim cells
  const [[l0, r0, a], [l1, r1, b] = []] = cols,
    x0 = (side * (l0 + r0)) / 2,
    x1 = (side * (l1 + r1)) / 2,
    q = new THREE.Group(),
    clay = mat('#a8765a', { roughness: 0.55 }),
    pale = mat('#e9e4d8', { roughness: 0.35 }),
    stone = mat('#8d8578', { roughness: 0.5 }),
    pot = (x, y, pts, m) =>
      P(
        q,
        new THREE.LatheGeometry(
          pts.map(v => new THREE.Vector2(...v)),
          32,
        ),
        m,
        x,
        y,
        4,
      ); // one big thing a cell, quiet colours
  q.userData.show = true;
  g.add(q);
  const leaf = new THREE.Group();
  leaf.position.set(x0, a[0], 4);
  plant(leaf, 15, 15, 25, '#efece6', 6);
  q.add(leaf);
  B(q, 16, 22, 1.4, '#b98a55', x0, a[1], 3);
  B(q, 13, 19, 0.3, '#efe8d8', x0, a[1] + 1.5, 3.9); // photo frame
  pot(
    x0,
    a[2],
    [
      [0, 0],
      [4.5, 0],
      [6.8, 8],
      [7, 16],
      [4, 27],
      [2.2, 33],
      [2.8, 38],
      [2, 38],
    ],
    clay,
  );
  if (!b) return;
  pot(
    x1,
    b[0],
    [
      [0, 0],
      [5, 0],
      [7.4, 9],
      [7.4, 20],
      [4.6, 32],
      [2.6, 38],
      [3.2, 44],
      [2.4, 44],
    ],
    pale,
  );
  [
    ['#5b6670', 2.8, 24],
    ['#d8d0c0', 2.4, 22],
    ['#8a5f4a', 3, 25],
    ['#3a3a3c', 2.4, 23],
  ].forEach(([c, w, h], i) => B(q, w, h, 15, c, x1 - 4.5 + i * 3, b[1], 3, 0.2));
  pot(
    x1,
    b[2],
    [
      [0, 0],
      [4.4, 0],
      [7.4, 5],
      [7.6, 10],
      [5.6, 14],
      [4.8, 14],
    ],
    stone,
  );
}
function pegDuoStuff(g) {
  // matching boxes behind the lattice, tools behind the plain doors
  pegSlimStuff(g, 1, pegDuoCells());
  const sh = PEG_DUO.shelves,
    box = (i, y, w, h, c) => {
      const x = (pegDuoX(i) + pegDuoX(i + 1)) / 2;
      B(g, w, h, 20, c, x, y, 0, 0.6);
      B(g, w * 0.5, h * 0.35, 0.2, '#f4f2ea', x, y + h * 0.35, 10.1);
    };
  pegLatticeStuff(g, 1, (pegDuoX(1) + pegDuoX(2)) / 2, 27);
  box(2, PEG.y0, 32, 18, '#2f5d5a');
  box(2, sh[0], 32, 14, '#c9a56c');
  box(2, sh[1], 30, 13, '#8d9296');
  box(3, sh[0], 32, 15, '#4b5563');
  box(3, sh[1], 30, 13, '#d8d2c4');
  pegCharger(g, pegDuoX(3));
}
// Three short doors and the two slim columns at the north end, all hung over the free counter; worked out from the south and mirrored
const pegNorthCells = () =>
  pegSlimCells().map(([l, r, , top], i) => [l, r, [PEG_OPEN.base + 2.5, ...(i ? [182.4, 222.2] : [161.3, 201.1])], top]); // three cells a column, 29 / 38 / 50 high (owner 2026-12-27)
const pegNorthX = i => pegSlimX + ((PEG.W / 2 - pegSlimX) / 3) * i;
const pegNorthDoors = () => {
  const low = PEG_OPEN.base - PEG_OPEN.lip;
  return [
    [-pegNorthX(1), -pegSlimEdge(), low, PEG.y1, 'R'],
    [-pegNorthX(2), -pegNorthX(1), low, PEG.y1, 'R'],
    [-pegNorthX(3), -pegNorthX(2), low, PEG.y1, 'L'],
  ];
};
function pegNorthFit(g, board0 = B) {
  const board = (q, w, h, d, m, x, ...r) => board0(q, w, h, d, m, -x, ...r);
  const { W, D, y0, y1 } = PEG,
    { base, shelves } = PEG_OPEN,
    T = 1.8,
    a = W / 2,
    dep = D - T,
    z = -T / 2,
    zk = -D / 2 + 1.9,
    p = D3.paint(),
    oak = D3.oak(),
    in0 = base + 2.5,
    iw = W - 2 * T,
    cw = pegSlimX + a - T;
  pegSlimFit(g, board0, -1, in0, pegNorthCells());
  board(g, T, y1 - y0, dep, oak, a - T / 2, y0, z);
  board(g, W - 2 * T, T, dep, oak, 0, y1 - T, z);
  board(g, iw, 2.5, dep, oak, 0, base, z);
  board(g, cw, PEG_OPEN.lip, T, oak, -a + T + cw / 2, base - PEG_OPEN.lip, D / 2 - 1.5 * T); // front strip under the cells: level with the doors' lower edge
  for (const i of [1, 2]) board(g, T, y1 - T - in0, dep, oak, pegNorthX(i), in0, z);
  board(g, iw, base - y0, T, oak, 0, y0, zk); // 18 mm backs: they carry the cupboard over the counter
  board(g, iw, y1 - T - in0, T, p, 0, in0, zk);
  for (let i = 0; i < 3; i++) {
    const l = pegNorthX(i) + T / 2,
      r = i === 2 ? a - T : pegNorthX(i + 1) - T / 2;
    for (const y of shelves) {
      const b = board(g, r - l - 0.4, T, dep - 5, p, (l + r) / 2, y - T, z + 1.5);
      if (b) b.userData.shelf = '活';
    }
  }
  pegLit(g, 0, iw, base, base - y0, zk + T / 2);
}
function pegNorthStuff(g) {
  pegSlimStuff(g, -1, pegNorthCells());
  const c0 = PEG_OPEN.base + 2.5,
    [h0, h1] = PEG_OPEN.shelves;
  for (const [i, y, w, h, c] of [
    [0, c0, 32, 17, '#8a5f4a'],
    [0, h0, 30, 13, '#8d9296'],
    [1, c0, 32, 18, '#4b5563'],
    [1, h0, 30, 13, '#c9a56c'],
    [2, c0, 32, 16, '#8d9296'],
    [2, h0, 28, 14, '#2f5d5a'],
    [1, h1, 32, 16, '#d8d2c4'],
  ])
    pegBox(g, -(pegNorthX(i) + pegNorthX(i + 1)) / 2, y, w, h, c);
  pegCounterTools(g, -pegNorthX(3) + 20, -pegNorthX(0) - 30);
}
function pegBox(g, x, y, w, h, c) {
  // labelled box
  B(g, w, h, 20, c, x, y, 0, 0.6);
  B(g, w * 0.5, h * 0.35, 0.2, '#f4f2ea', x, y + h * 0.35, 10.1);
}
// The same with three long doors down to the counter (owner 2026-12-27)
const pegThreeDoors = () => pegNorthDoors().map(([x0, x1, , y1, side]) => [x0, x1, PEG.y0, y1, side, true]);
function pegThreeFit(g, board = B) {
  const { W, D, y0, y1 } = PEG,
    T = 1.8,
    a = W / 2,
    dep = D - T,
    z = -T / 2,
    p = D3.paint(),
    oak = D3.oak(),
    h = y1 - T - y0;
  pegSlimFit(g, board, -1);
  board(g, T, y1 - y0, dep, oak, -a + T / 2, y0, z);
  board(g, W - 2 * T, T, dep, oak, 0, y1 - T, z);
  for (const i of [1, 2]) board(g, T, h, dep, oak, -pegNorthX(i), y0, z);
  for (let i = 0; i < 3; i++) {
    const r = -pegNorthX(i) - T / 2,
      l = i === 2 ? -a + T : -pegNorthX(i + 1) + T / 2;
    board(g, r - l, h, 0.8, p, (l + r) / 2, y0, -D / 2 + 1.4);
    for (const y of PEG_DUO.shelves) {
      const b = board(g, r - l - 0.4, T, dep - 5, p, (l + r) / 2, y - T, z + 1);
      if (b) b.userData.shelf = '活';
    }
  }
}
function pegThreeStuff(g) {
  pegSlimStuff(g, -1);
  const [s0, s1] = PEG_DUO.shelves;
  for (const [i, y, w, h, c] of [
    [2, PEG.y0, 32, 18, '#2f5d5a'],
    [2, s0, 30, 14, '#c9a56c'],
    [2, s1, 30, 13, '#8d9296'],
    [1, s0, 30, 13, '#c9a56c'],
    [1, s1, 32, 14, '#d8d2c4'],
    [0, PEG.y0, 32, 18, '#4b5563'],
    [0, s0, 32, 15, '#8d9296'],
  ])
    pegBox(g, -(pegNorthX(i) + pegNorthX(i + 1)) / 2, y, w, h, c);
  pegCharger(g, -pegNorthX(2));
}
// What stands behind a lattice door shows through it: only woven baskets and linen boxes in two quiet colours, air above each
function pegBasket(g, x, y, w, h) {
  B(g, w, h, 21, '#a88660', x, y, 0, 1);
  for (let v = 2.4; v < h - 2.4; v += 2.4) B(g, w + 0.3, 0.5, 21.3, '#8a6b49', x, y + v, 0);
  B(g, w + 1, 1.6, 22, '#96754f', x, y + h - 1.6, 0, 0.6);
}
function pegLinen(g, x, y, w, h) {
  B(g, w, h - 4, 20, '#b9ad9a', x, y, 0, 0.5);
  B(g, w + 0.8, 4, 20.8, '#a99c88', x, y + h - 4, 0, 0.5); // lid
  B(g, 2.4, 5, 0.4, '#7a5a3c', x, y + h - 7, 10.5); // leather tab
}
function pegLatticeStuff(g, i, x, w) {
  // sorted by section height: the tall one takes two stacked boxes
  const [a, b, c] = PEG_DUO.lattice[i],
    y = PEG.y0;
  if (i) {
    pegLinen(g, x, y, w, 19);
    pegLinen(g, x, y + 19, w, 17);
    pegBasket(g, x, a, w, 24);
    pegLinen(g, x, b, w, 21);
    pegBasket(g, x, c, w, 13);
  } else {
    pegBasket(g, x, y, w, 15);
    pegLinen(g, x, a, w, 20);
    pegLinen(g, x, a + 20, w, 17);
    pegBasket(g, x, b, w, 18);
    pegLinen(g, x, c, w, 25);
  }
}
// Two narrow lattice doors that meet in the middle, then two plain doors (owner 2026-12-27)
const PEG_TWIN = 34; // one lattice door: the narrowest that still leaves about 21 see-through
const pegTwinX = i => [0, PEG_TWIN, 2 * PEG_TWIN, PEG_TWIN + PEG.W / 2, PEG.W][i] - PEG.W / 2;
const pegTwinDoors = () =>
  ['L', 'R', 'L', 'L'].map((side, i) => [
    pegTwinX(i),
    i > 2 ? pegLast(pegTwinX(4)) : pegTwinX(i + 1),
    PEG.y0,
    PEG.y1,
    side,
    i > 1,
    PEG_DUO.lattice[i],
  ]);
function pegTwinFit(g, board = B) {
  const { W, D, y0, y1 } = PEG,
    T = 1.8,
    a = W / 2,
    dep = D - T,
    z = -T / 2,
    p = D3.paint(),
    oak = D3.oak(),
    h = y1 - T - y0;
  for (const s of [-1, 1]) board(g, T, y1 - y0, dep, s < 0 ? oak : p, s * (a - T / 2), y0, z);
  board(g, W - 2 * T, T, dep, oak, 0, y1 - T, z);
  for (const i of [1, 2, 3]) board(g, T, h, dep, oak, pegTwinX(i), y0, z);
  for (let i = 0; i < 4; i++) {
    const l = i ? pegTwinX(i) + T / 2 : -a + T,
      r = i < 3 ? pegTwinX(i + 1) - T / 2 : a - T; // light backs and no lamps, as behind the other lattice door
    board(g, r - l, h, 0.8, p, (l + r) / 2, y0, -D / 2 + 1.4);
    for (const y of PEG_DUO.lattice[i] || PEG_DUO.shelves) {
      const b = board(g, r - l - 0.4, T, dep - 5, p, (l + r) / 2, y - T, z + 1);
      if (b) b.userData.shelf = '活';
    }
  }
}
function pegTwinStuff(g) {
  // matching boxes behind the lattice, tools behind the plain doors
  const [s0, s1] = PEG_DUO.shelves,
    x = i => (pegTwinX(i) + pegTwinX(i + 1)) / 2;
  for (const i of [0, 1]) pegLatticeStuff(g, i, x(i), 27);
  for (const [i, y, w, h, c] of [
    [2, PEG.y0, 32, 18, '#2f5d5a'],
    [2, s0, 32, 14, '#c9a56c'],
    [2, s1, 30, 13, '#8d9296'],
    [3, s0, 32, 15, '#4b5563'],
    [3, s1, 30, 13, '#d8d2c4'],
  ])
    pegBox(g, x(i), y, w, h, c);
  pegCharger(g, pegTwinX(3));
}
const PEG_FORMS = {
  north: { fit: pegNorthFit, stuff: pegNorthStuff, doors: pegNorthDoors, drawers: () => [] },
  three: { fit: pegThreeFit, stuff: pegThreeStuff, doors: pegThreeDoors, drawers: () => [] },
  duo: { fit: pegDuoFit, stuff: pegDuoStuff, doors: pegDuoDoors, drawers: () => [] },
  twin: { fit: pegTwinFit, stuff: pegTwinStuff, doors: pegTwinDoors, drawers: () => [] },
  mix: { fit: pegMixFit, stuff: pegMixStuff, doors: pegMixDoors, drawers: pegMixDrawers, slider: true },
  cells: { fit: (g, board) => pegMidFit(g, board), stuff: g => pegMidStuff(g), doors: pegMidDoors, drawers: () => [] },
  south: { fit: (g, board) => pegMidFit(g, board, 0), stuff: g => pegMidStuff(g, 0), doors: pegSouthDoors, drawers: () => [] },
};
