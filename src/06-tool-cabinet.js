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
  B(g, 1.8, 2.5, D, p, a - 0.9, low, 0);
  B(g, 1.8, low, D, p, xd, 0, 0);
  const nx = a - SIDE_IN.d - 1.8; // the niche takes the rest
  B(g, nx + a, 1.8, D, p, (nx - a) / 2, H - 1.8, 0);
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
  B(g, nx + a - 1.8, H - low - 4.3, D - 2, D3.gap(), (nx - a + 1.8) / 2, low + 2.5, -1);
  for (const [y0, y1] of [
    [low + 2.5, 178],
    [178, H],
  ]) {
    d3Doors(g, -a, xd, y0, y1, f, 1);
    d3Doors(g, xd, a, y0, y1, f, 1);
  } // joints on the divider line
}
// The cabinet's living-room side: a lit wood niche set into the cabinet, two staggered boards like steps (owner 2026-12-27)
// x along the side (- = aisle), inside the frame; tops of the boards. It fills the whole side of the upper box: the right doors hinge on the middle upright (owner 2026-12-27)
const SIDE_IN = { x0: -38.9, x1: 40.7, y0: 110.3, y1: 251.2, d: 18, T: 1.8, boards: [158, 205.4] };
// boards = their tops; ends = [from, to] of each
SIDE_IN.ends = [
  [SIDE_IN.x0, 14],
  [-12, SIDE_IN.x1],
];
// uprights [left face, from, to]: the upper board's free end down to the lower one, the lower one's down to the bottom
SIDE_IN.posts = [
  [-12, 158, 205.4 - SIDE_IN.T],
  [14 - SIDE_IN.T, SIDE_IN.y0, 158 - SIDE_IN.T],
];
function d3SideNiche(g, board = TB) {
  // wood frame, back and boards; z = 0 is the panel's face, the niche goes to -z
  const oak = D3.oak(),
    { x0, x1, y0, y1, d, T, boards, ends, posts } = SIDE_IN,
    xm = (x0 + x1) / 2,
    w = x1 - x0,
    zf = -(d + T) / 2;
  B(g, w + 2 * T, 2.5, 0.1, oak, xm, TALL2.low, 0.05); // wood edge on the board under it
  for (const x of [x0 - T / 2, x1 + T / 2]) board(g, T, y1 - y0 + 2 * T, d + T, oak, x, y0 - T, zf);
  for (const y of [y0 - T, y1]) board(g, w, T, d + T, oak, xm, y, zf);
  board(g, w, y1 - y0, T, oak, xm, y0, -d - T / 2);
  boards.forEach((y, i) => board(g, ends[i][1] - ends[i][0], T, d, oak, (ends[i][0] + ends[i][1]) / 2, y - T, -d / 2));
  for (const [x, b, t] of posts) board(g, T, t - b, d, oak, x + T / 2, b, -d / 2);
  sideSpill(g, -d);
}
// one line light under the top and under each board; what each spot of the back gets from them (boards and uprights throw shadows)
function sideSpill(g, back) {
  const { x0, x1, y0, y1, T, boards, ends, posts } = SIDE_IN,
    w = x1 - x0,
    h = y1 - y0,
    lamps = [[x0, x1, y1], ...boards.map((y, i) => [...ends[i], y - T])],
    q = new THREE.Group();
  q.userData.cellLight = true;
  q.visible = pegCellLit;
  g.add(q);
  for (const [l, r, y] of lamps) ledStrip(q, r - l - 3, (l + r) / 2, y - 0.6, back + 7);
  const map = smat('sideSpill', () => {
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
function d3SideNicheThings(g) {
  // the family's things in a few groups with room between them
  const { y0, d } = SIDE_IN,
    [low, top] = SIDE_IN.boards,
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
  put('owls', -1, top);
  put('trophy_small', 15, top);
  books(24, top, dark);
  put('carp_jade', -26, low);
  put('photo_family', 2, low);
  pile(-22, y0);
  put('camel', -22, y0 + 3.6);
  books(-3, y0, pale);
  put('pothos', 27.4, y0, 2.4);
}
function d3SideBoards(g) {
  d3SideNiche(g);
  d3SideNicheThings(g);
}

// the north bay's 25 mm shelf: a notch in its rear edge goes round a short upright (15 deep, at the back), pulls out to the front (owner 2026-12-29)
const RUN_MID = { d: 15, w: 2.2, nd: 12.3 };
function notchShelf(g, w, d, m, x, y, z) {
  const s = new THREE.Shape(),
    { w: nw, nd } = RUN_MID;
  for (const [i, [u, v]] of [
    [-w / 2, -d / 2],
    [w / 2, -d / 2],
    [w / 2, d / 2],
    [nw / 2, d / 2],
    [nw / 2, d / 2 - nd],
    [-nw / 2, d / 2 - nd],
    [-nw / 2, d / 2],
    [-w / 2, d / 2],
  ].entries())
    i ? s.lineTo(u, v) : s.moveTo(u, v);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 2.5, bevelEnabled: false }).rotateX(-Math.PI / 2);
  return P(g, geo, m, x, y, z);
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
    for (const y of shelves[i]) {
      B(g, 1.8, H - top, RUN_MID.d, p, (x0 + x1) / 2, 0, -f + 0.8 + RUN_MID.d / 2);
      notchShelf(g, x1 - x0 - 0.4, 41.4, p, (x0 + x1) / 2, y - 1.3, -f + 24.5); // on pins, lift it out for a tall machine
    }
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
function d3PegWall(g) {
  for (const k in PEG_FORMS) {
    const q = pegSet(g, k);
    PEG_FORMS[k].fit(q);
    PEG_FORMS[k].stuff(q);
  }
}
// the tool wall is built once per form (PEG_FORMS); the chosen one shows
let pegDoor = 'south'; // the owner's choice; the other forms stay to compare (owner 2026-12-27)
let pegCellLit = true; // the line lights in the open cells
const pegSet = (g, kind) => {
  const q = new THREE.Group();
  q.userData.pegSet = kind;
  q.visible = kind === pegDoor;
  g.add(q);
  return q;
};
function d3PegHinged(g0) {
  const zf = PEG.D / 2 - 0.9;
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
}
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
const PEG_PULL = { h: 20, d: 2.2, y: 104 }; // upright wood pull; thin enough for the gap beside the tall cabinet
// Two slim columns at the south end, then three long doors (owner 2026-12-27)
const pegMidX = i => (i ? PEG_DUO.w + ((PEG.W - PEG_DUO.w) / 3) * (i - 1) : 0) - PEG.W / 2;
// hinges right, left, right: the two north doors open as a pair; no pull sticks out, so the last one opens beside the deep tall cabinet (owner 2026-12-27)
const pegSouthDoors = () => [
  [pegMidX(1) - 0.7, pegMidX(2), PEG.y0, PEG.y1, 'R', false, null, 'bevel'],
  [pegMidX(2), pegMidX(3), PEG.y0, PEG.y1, 'L', false, null, 'sfjb'],
  [pegMidX(3), pegMidX(4) - 0.4, PEG.y0, PEG.y1, 'R', false, null, 'bevel'],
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
const PEG_FIX = 182;
function pegMidFit(g, board = B) {
  const { W, D, y0, y1 } = PEG,
    T = 1.8,
    a = W / 2,
    dep = D - T,
    z = -T / 2,
    cd = PEG_DUO.dep,
    p = D3.paint(),
    oak = D3.oak(),
    h = y1 - T - y0,
    cells = pegSlimCells();
  for (const s of [-1, 1]) board(g, T, y1 - y0, dep, s < 0 ? oak : p, s * (a - T / 2), y0, z);
  board(g, W - 2 * T, T, dep, oak, 0, y1 - T, z);
  for (const i of [1, 2, 3]) board(g, T, h, dep, oak, pegMidX(i), y0, z);
  board(g, T, h, cd, oak, cells[0][1] + T / 2, y0, D / 2 - T - cd / 2);
  for (const [l, r, ys, top] of cells) pegSlimColumn(g, board, (l + r) / 2, r - l, ys, top);
  for (const i of [1, 2, 3]) {
    const l = pegMidX(i) + T / 2,
      r = i < 3 ? pegMidX(i + 1) - T / 2 : a - T;
    board(g, r - l, h, 0.8, p, (l + r) / 2, y0, -D / 2 + 1.4);
    for (const y of PEG_DUO.shelves) {
      const fix = y === PEG_FIX, // the middle row is fixed against the back: it ties the tall uprights (owner 2026-12-29)
        b = board(g, r - l - (fix ? 0 : 0.4), T, dep - (fix ? 3.3 : 5), p, (l + r) / 2, y - T, z + (fix ? 0.15 : 1));
      if (b) b.userData.shelf = fix ? '固' : '活';
    }
  }
}
function pegMidStuff(g) {
  pegSlimStuff(g);
  const [s0, s1] = PEG_DUO.shelves;
  for (const [i, y, w, h, c] of [
    [1, PEG.y0, 30, 16, '#4b5563'],
    [1, s0, 32, 14, '#c9a56c'],
    [1, s1, 28, 13, '#8d9296'],
    [2, PEG.y0, 32, 18, '#2f5d5a'],
    [2, s0, 30, 13, '#c9a56c'],
    [2, s1, 30, 13, '#c9a56c'],
    [3, s0, 32, 15, '#8d9296'],
    [3, s1, 28, 14, '#d8d2c4'],
  ])
    pegBox(g, (pegMidX(i) + pegMidX(i + 1)) / 2, y, w, h, c);
  pegCharger(g, pegMidX(3));
}
function pegCharger(g, x) {
  // charger and drill behind a door that starts at x
  B(g, 16, 5, 13, '#26282b', x + 12, PEG.y0, 0, 0.8);
  B(g, 5.5, 17, 6, '#2a9d8f', x + 30, PEG.y0, 0, 1.2);
  B(g, 14, 6.5, 6, '#2a9d8f', x + 31, PEG.y0 + 15, 0, 1.5);
}
// Plain light doors above, and over the counter one open lattice panel that slides sideways in front of the drawers and the charger
const PEG_MIX = { base: 128, lip: 2, set: 4.4, bar: 1.2, gap: 1.5, d: 2, shelves: [168, 208], drawers: [86.3, 99.9, 113.5], dh: 12 }; // set: how far the drawer fronts sit behind the doors
const pegMixDoors = () =>
  ['L', 'R', 'L', 'L'].map((side, i) => [pegCol(i), i > 2 ? pegLast(pegCol(4)) : pegCol(i + 1), PEG_MIX.base - PEG_MIX.lip, PEG.y1, side]);
const pegMixDrawers = () => PEG_MIX.drawers.map(y => [pegCol(3) + 0.9, pegCol(4) - 1.8, y, y + PEG_MIX.dh, PEG_MIX.set]);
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
function pegSlimFit(g, board, s) {
  // the two slim columns with their own sides, 0.8 backs and a light over every cell
  const { D, y0, y1 } = PEG,
    T = 1.8,
    dep = D - T,
    z = -T / 2,
    cd = PEG_DUO.dep,
    zc = D / 2 - T - cd / 2, // the cells stop short of the back: room for the light wires behind
    oak = D3.oak(),
    h = y1 - T - y0,
    cells = pegSlimCells();
  board(g, T, y1 - y0, dep, oak, s * (-PEG.W / 2 + T / 2), y0, z);
  board(g, T, h, dep, oak, s * pegSlimX, y0, z);
  board(g, T, h, cd, oak, s * (cells[0][1] + T / 2), y0, zc);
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
// Three long doors down to the counter and the two slim columns at the north end; worked out from the south and mirrored (owner 2026-12-27)
const pegThreeX = i => pegSlimX + ((PEG.W / 2 - pegSlimX) / 3) * i;
const pegThreeDoors = () =>
  ['R', 'R', 'L'].map((side, i) => [-pegThreeX(i + 1), i ? -pegThreeX(i) : -pegSlimEdge(), PEG.y0, PEG.y1, side, true]);
function pegBox(g, x, y, w, h, c) {
  // labelled box
  B(g, w, h, 20, c, x, y, 0, 0.6);
  B(g, w * 0.5, h * 0.35, 0.2, '#f4f2ea', x, y + h * 0.35, 10.1);
}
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
  for (const i of [1, 2]) board(g, T, h, dep, oak, -pegThreeX(i), y0, z);
  for (let i = 0; i < 3; i++) {
    const r = -pegThreeX(i) - T / 2,
      l = i === 2 ? -a + T : -pegThreeX(i + 1) + T / 2;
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
    pegBox(g, -(pegThreeX(i) + pegThreeX(i + 1)) / 2, y, w, h, c);
  pegCharger(g, -pegThreeX(2));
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
const pegN = v => +v.toFixed(1);
const pegCellsText = where =>
  `${where}兩排開放細格，每格淨寬 ${pegN(pegSlimCells()[0][1] - pegSlimCells()[0][0])}，深 ${PEG_DUO.dep}，每排三格，淨高約 32、52、77，兩排上下顛倒，每格上緣藏線燈。門裡是活動層板。`;
const pegLatticeText =
  '照德康美簍空格柵門的做法，直木條通到底，四周實心，中間的凹槽挖空，層板的高度留實心，每段高低不同；門後背板用淺色（U115），不裝燈。';
const PEG_FORMS = {
  south: {
    name: '三片長門＋兩排細格，在最南邊',
    text: () =>
      `三片長門到檯面，高 ${PEG.y1 - PEG.y0}，各寬約 ${pegN(pegMidX(3) - pegMidX(2))}，每片 4 個緩衝鉸鏈，鉸鏈由左到右是右、左、右，北邊兩片對開。把手做在門邊：左右兩片切斜邊（背面），中間那片 SFJB 半 J 型（下半段）。最右邊那片限開 90°。${pegCellsText('最左邊（靠大門）是')}從上往下第 2 排層板固定，把立板拉住。`,
    fit: pegMidFit,
    stuff: pegMidStuff,
    doors: pegSouthDoors,
    drawers: () => [],
  },
  mix: {
    name: '平板門＋格柵小滑門',
    text: () =>
      `上面四片核桃木平板門，各寬 ${pegN(PEG.W / 4)}，下緣比底板低 ${PEG_MIX.lip} 當把手，用緩衝鉸鏈。檯面上方淨高 ${PEG_MIX.base - PEG.y0}，藏線燈，背板和抽屜用淺色；一片核桃木鏤空木條滑門（寬 ${pegN(PEG.W / 2 - 1.2)}）平常停在北側（右邊），左右推，上軌道、下導引。右邊三個淺抽屜，前緣退後 ${PEG_MIX.set}。背板 18 mm。`,
    fit: pegMixFit,
    stuff: pegMixStuff,
    doors: pegMixDoors,
    drawers: pegMixDrawers,
    slider: true,
  },
  duo: {
    name: '一排細格＋空心格柵門＋兩片門',
    text: () =>
      `左邊一排開放細格，共寬 ${PEG_DUO.one}，每格淨寬 ${pegN(pegDuoCells()[0][1] - pegDuoCells()[0][0])}，深 ${PEG_DUO.dep}，每排三格，淨高約 32、52、77，每格上緣藏線燈。中間一片空心格柵門，寬約 ${PEG_DUO.lat}：${pegLatticeText}右邊兩片平板門各寬約 ${pegN(pegDuoX(4) - pegDuoX(3))}，木紋直把手。每片 4 個緩衝鉸鏈。門裡是活動層板。`,
    fit: pegDuoFit,
    stuff: pegDuoStuff,
    doors: pegDuoDoors,
    drawers: () => [],
  },
  twin: {
    name: '兩片空心格柵門＋兩片門',
    text: () =>
      `左邊兩片空心格柵門對開，各寬約 ${PEG_TWIN}：${pegLatticeText}右邊兩片平板門各寬約 ${pegN(pegTwinX(4) - pegTwinX(3))}，木紋直把手。每片 4 個緩衝鉸鏈。門裡是活動層板。`,
    fit: pegTwinFit,
    stuff: pegTwinStuff,
    doors: pegTwinDoors,
    drawers: () => [],
  },
  three: {
    name: '三長門＋兩排細格',
    text: () =>
      `左邊三片長門到檯面，高 ${PEG.y1 - PEG.y0}，各寬約 ${pegN(pegThreeX(2) - pegThreeX(1))}，每片 4 個緩衝鉸鏈，木紋直把手。${pegCellsText('右邊是')}`,
    fit: pegThreeFit,
    stuff: pegThreeStuff,
    doors: pegThreeDoors,
    drawers: () => [],
  },
};
