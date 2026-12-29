// ---------- detail pages
const DT = { T: 1.8, BK: 0.8, DR: 1.8, gap: 0.3, open: 1.75 }; // board, back panel, door, door gap (cm), opening angle (100°)
const metalM = () => mat('#b9bdc1', { metalness: 0.55, roughness: 0.35 });
const holeM = () => mat('#2a2622', { roughness: 0.9 });
function dBoard(g, w, h, d, m, x, y, z) {
  const b = B(g, w, h, d, m, x, y, z);
  b.add(new THREE.LineSegments(new THREE.EdgesGeometry(b.geometry), edgeMat));
  return b;
}
// a board like dBoard with rectangular holes [centre x, bottom y, w, h] cut through it
function dHoledBoard(g, w, h, d, m, x, y, z, holes, edges = true) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2, -h / 2);
  s.lineTo(w / 2, -h / 2);
  s.lineTo(w / 2, h / 2);
  s.lineTo(-w / 2, h / 2);
  s.lineTo(-w / 2, -h / 2);
  for (const [hx, hy, hw, hh] of holes) {
    const p = new THREE.Path(),
      u = hx - x - hw / 2,
      v = hy - y - h / 2;
    p.moveTo(u, v);
    p.lineTo(u, v + hh);
    p.lineTo(u + hw, v + hh);
    p.lineTo(u + hw, v);
    p.lineTo(u, v);
    s.holes.push(p);
  }
  const geo = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false });
  geo.translate(0, 0, -d / 2);
  const o = P(g, geo, m, x, y + h / 2, z);
  if (edges) o.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), edgeMat));
  return o;
}
// carcass x0..x1, y0..y1
function dCarcass(g, x0, x1, y0, y1, zb, zf, m = D3.paint(), cut = {}) {
  const { T, BK } = DT,
    ib = cut.back || 0, // back panel set in from the wall: the sides still reach it, the gap behind is a cable channel
    d = zf - zb,
    w = x1 - x0,
    zc = (zb + zf) / 2,
    xm = (x0 + x1) / 2;
  for (const [x, k] of [
    [x0 + T / 2, 'L'],
    [x1 - T / 2, 'R'],
  ]) {
    const hs = cut[k] ? (Array.isArray(cut[k][0]) ? cut[k] : [cut[k]]) : []; // each [y0, y1, z0, z1], bottom to top: reach-through openings, the side becomes a frame
    let y = y0;
    for (const h of [...hs, [y1]]) {
      if (h[0] - y > 0.01) dBoard(g, T, h[0] - y, d, m, x, y, zc);
      if (h.length < 4) break;
      y = h[1];
      if (h[2] - zb > 0.01) dBoard(g, T, h[1] - h[0], h[2] - zb, m, x, h[0], (zb + h[2]) / 2);
      if (zf - h[3] > 0.01) dBoard(g, T, h[1] - h[0], zf - h[3], m, x, h[0], (h[3] + zf) / 2);
    }
  } // sides
  dBoard(g, w - 2 * T, T, d - BK - ib, m, xm, y0, zc + (BK + ib) / 2);
  dBoard(g, w - 2 * T, T, d - BK - ib, m, xm, y1 - T, zc + (BK + ib) / 2); // bottom, top
  dBoard(g, w - 2 * T, y1 - y0 - 2 * T, BK, m, xm, y0 + T, zb + ib + BK / 2); // back
  return { x0: x0 + T, x1: x1 - T, y0: y0 + T, y1: y1 - T, zb: zb + ib + BK, zf };
}
// wall outlet: w × h plate (standard 12 × 7) with s sockets side by side; back at (x, y, z), facing +z turned by ry; n as on the 插座 sheet
function dOutlet(g, n, x, y, z, ry = 0, w = 12, h = 7, col = ['#f4f4f2', '#e4e2dc'], s = 2, rows = 1) {
  const o = new THREE.Group(),
    m = Math.min(3.6, h / rows - 0.8, w / s - 0.6),
    k = m / 3.6;
  o.position.set(x, y, z);
  o.rotation.y = ry;
  g.add(o);
  B(o, w, h, 0.6, col[0], 0, 0, 0.3).userData.outlet = n;
  for (let r = 0; r < rows; r++)
    for (const mx of s === 1 ? [0] : [-w / 4, w / 4]) {
      const cy = (h * (r + 0.5)) / rows;
      B(o, m, m, 0.2, col[1], mx, cy - m / 2, 0.7); // socket face
      for (const d of [-0.7, 0.7]) B(o, 0.3, 1.3 * k, 0.3, '#26272a', mx + d * k, cy - 0.35 * k, 0.85); // two flat pins
      B(o, 0.9 * k, 0.5, 0.3, '#26272a', mx, cy - 1.5 * k, 0.85); // earth hole
    }
}
const LAN_OFF = 2.25; // the two modules sit this far off the plate's centre
// upright black plates, centre at y, back at z 0; returns the plate
// socket: 3.5 × 8.5, one socket; lan: 3.5 × 13, a network jack over the socket; fan switch: the family's Panasonic WTGF14746MB (7.6 × 12.7, rocker over USB-C and USB-A)
function miniPlate(g, y, kind) {
  const isSwitch = kind === 'switch',
    [w, h] = isSwitch ? [7.6, 12.7] : [3.5, kind === 'lan' ? 13 : 8.5],
    plate = B(g, w, h, isSwitch ? 0.9 : 0.4, '#1f2022', 0, y - h / 2, isSwitch ? 0.45 : 0.2),
    face = '#565a60',
    dark = '#08090a';
  if (isSwitch) {
    B(g, 4.4, 9.3, 0.1, dark, 0, y - 4.65, 0.92); // gap round the insert
    B(g, 4.2, 3, 0.3, face, 0, y + 1.55, 1).rotation.x = 0.03; // rocker
    B(g, 1, 0.25, 0.1, '#f2f2f0', -1.5, y + 3.1, 1.2); // its light
    B(g, 4.2, 6, 0.2, '#3a3c40', 0, y - 4.55, 0.98);
    B(g, 0.9, 0.32, 0.1, dark, 0, y - 0.5, 1.06); // USB-C
    B(g, 1.3, 0.55, 0.1, dark, 0, y - 2.7, 1.06); // USB-A
  } else {
    if (kind === 'lan') {
      B(g, 2.3, 2.8, 0.2, face, 0, y + LAN_OFF - 1.4, 0.45);
      B(g, 1.2, 1, 0.3, dark, 0, y + LAN_OFF - 0.5, 0.5);
      y -= LAN_OFF;
    }
    B(g, 2.6, 3.4, 0.2, face, 0, y - 1.7, 0.45);
    for (const x of [-0.6, 0.6]) B(g, 0.32, 1.1, 0.3, dark, x, y + 0.05, 0.5);
    B(g, 0.7, 0.6, 0.3, dark, 0, y - 1.15, 0.5);
  }
  return plate;
}
// the three plates in the TV wall's display cells, upright or flat: [centre height, centre off the wall], cm
let nicheTurn = 'up';
const NICHE = {
    9: { up: [130, 8.5], flat: [127.5, 11.1] },
    12: { up: [95, 8.5], flat: [92.5, 9] },
    15: { up: [163.3, 8.5], flat: [158.5, 11.25] }, // socket and network jack
  },
  nicheAt = n => NICHE[n][nicheTurn],
  nicheSet = (g, turn) => {
    const q = new THREE.Group();
    q.userData.nicheSet = turn;
    q.visible = turn === nicheTurn;
    g.add(q);
    return q;
  };
// plate 15's socket (s = -1) or network jack (s = 1): [height, off the wall]
const niche15 = (t, s) => {
  const [y, d] = NICHE[15][t];
  return t === 'flat' ? [y, d - s * LAN_OFF] : [y + s * LAN_OFF, d];
};
// one of them in g: +x away from the wall, x0 = where the wall face is; flat, the rocker is outside and the USB by the wall; on 15 the socket is outside
function nichePlate(g, n, turn, x0) {
  const q = new THREE.Group(),
    [y, d] = NICHE[n][turn];
  q.position.set(x0 + d, y, 0);
  if (turn === 'flat') q.rotation.z = n === '9' ? -Math.PI / 2 : Math.PI / 2;
  g.add(q);
  return miniPlate(q, 0, { 9: 'switch', 15: 'lan' }[n]);
}
// shelf: fixed ones are full depth and screwed in
function dShelf(g, inn, y, fixed, x0 = inn.x0, x1 = inn.x1, play = 0) {
  // play: how much narrower a loose shelf is than its bay
  const d = inn.zf - inn.zb - (fixed ? 0 : 2),
    z = inn.zb + d / 2;
  dBoard(g, x1 - x0 - play, DT.T, d, D3.paint(), (x0 + x1) / 2, y, z).userData.shelf = fixed ? '固' : '活'; // for the 施工圖
  if (!fixed) dPins(g, x0, x1, y, [inn.zb + 4, inn.zb + d - 4]);
}
// column of 5 mm shelf-pin holes on a panel face (dir: +1 faces +x), 3.2 cm apart, n above and below y
function dHoles(g, x, dir, y, zs, n = 4) {
  const im = new THREE.InstancedMesh(new THREE.CircleGeometry(0.25, 10), holeM(), zs.length * (2 * n + 1)),
    q = new THREE.Object3D();
  let i = 0;
  q.rotation.y = (dir * Math.PI) / 2;
  for (const z of zs)
    for (let k = -n; k <= n; k++) {
      q.position.set(x + dir * 0.04, y - 0.25 + k * 3.2, z);
      q.updateMatrix();
      im.setMatrixAt(i++, q.matrix);
    }
  g.add(im);
}
// four shelf pins under a loose shelf (underside at y) between faces x0 and x1, with their hole columns
function dPins(g, x0, x1, y, zs) {
  for (const [x, dir] of [
    [x0, 1],
    [x1, -1],
  ]) {
    for (const z of zs) B(g, 0.7, 0.5, 0.6, metalM(), x + dir * 0.35, y - 0.5, z);
    dHoles(g, x, dir, y, zs);
  }
}
// steel L bracket: one leg up the wall (at z, facing +z), one leg under a board whose underside is at y
function dLBracket(g, x, y, z, len = 30, drop = 20, w = 4) {
  const m = metalM(),
    sc = mat('#4a4d50', { roughness: 0.5 });
  B(g, w, 0.4, len, m, x, y - 0.4, z + len / 2);
  B(g, w, drop, 0.4, m, x, y - drop, z + 0.2);
  for (const dz of [len * 0.25, len * 0.6, len * 0.9]) Cyl(g, 0.45, 0.45, 0.2, sc, x, y - 0.6, z + dz, 10);
  for (const dy of [drop * 0.3, drop * 0.75]) Cyl(g, 0.45, 0.45, 0.2, sc, x, y - dy, z + 0.5, 10).rotation.x = Math.PI / 2;
}
function dPartition(g, inn, x, y0 = inn.y0, y1 = inn.y1, h = null) {
  const { zb, zf } = inn,
    m = D3.paint();
  if (!h) return dBoard(g, DT.T, y1 - y0, zf - zb, m, x, y0, (zb + zf) / 2);
  dBoard(g, DT.T, h[0] - y0, zf - zb, m, x, y0, (zb + zf) / 2); // h = [y0, y1, z0, z1]: reach-through opening
  dBoard(g, DT.T, y1 - h[1], zf - zb, m, x, h[1], (zb + zf) / 2);
  dBoard(g, DT.T, h[1] - h[0], h[2] - zb, m, x, h[0], (zb + h[2]) / 2);
  dBoard(g, DT.T, h[1] - h[0], zf - h[3], m, x, h[0], (h[3] + zf) / 2);
}
// one door on cup hinges
function dDoor(g, list, x0, x1, y0, y1, zf, side, label, opt = {}) {
  const { gap, T } = DT,
    DR = opt.dr || DT.DR, // leaf thickness
    [w, h] = opt.size || [x1 - x0 - gap, y1 - y0 - gap], // size: a door ordered elsewhere, centred in its opening
    ex = (x1 - x0 - w) / 2,
    ey = (y1 - y0 - h) / 2,
    s = side === 'L' ? 1 : -1,
    hx = side === 'L' ? x0 + ex : x1 - ex;
  const pv = new THREE.Group();
  const zk = opt.tuck ? DR : 0; // cup hinge without a projecting pull: the open door stays inside its own width
  pv.position.set(hx, y0 + ey, zf + zk);
  g.add(pv);
  const leaf = B(pv, w, h, DR, D3.paint(), (s * w) / 2, 0, DR / 2 - zk, 0.2);
  const n = opt.hinges || opt.hingeY?.length || (h > 160 ? 4 : h > 100 ? 3 : 2),
    ys = opt.hingeY || Array.from({ length: n }, (_, i) => (opt.hingeE || 9) + (i * (h - 2 * (opt.hingeE || 9))) / (n - 1)); // hingeE: outer hinges' distance from the door's edge
  for (const y of ys) {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, 0.5, 18), metalM());
    cup.rotation.x = Math.PI / 2;
    cup.position.set(s * 2.4, y, 0.2 - zk);
    pv.add(cup); // 35 mm cup in the door
    B(g, 1, 4, 6, metalM(), hx + s * ((opt.half ? T / 2 : T) + 0.5), y0 + ey + y - 2, zf - 3.5); // mounting plate on the side
  }
  // push latches at the free edge (two on a tall door): body under/on a board, plunger, steel plate on the door
  const lys = opt.handle ? [] : opt.latchY || (h > 120 ? [y1 - T - 1.6, y0 + T + 0.2] : [y1 - T - 1.6]);
  const latches = lys.map(ly => {
    const li = opt.latchIn || 2.5,
      lx = hx + s * (w - li),
      body = B(g, 1.4, 1.4, 5, mat('#8f9396', { roughness: 0.4 }), lx, ly, zf - 3.2);
    body.userData.latch = label;
    return [
      body,
      B(g, 0.6, 0.6, 0.7, mat('#3a3d40'), lx, ly + 0.1, zf - 0.35),
      B(pv, 1.8, 0.8, 0.1, metalM(), s * (w - li), ly - 0.1 - (y0 + ey), -0.1),
    ];
  });
  const rec = { pv, leaf, s, angle: 0, target: 0, fixed: !!opt.fixed, label, hinges: n, part: opt.part, max: opt.max, latches, y0, y1 }; // max: a hinge that stops earlier than DT.open (radians)
  leaf.userData.door = rec;
  list.push(rec);
  return rec;
}
// light that falls on a door from a strip fixed to the cabinet: gone once the door has swung about 12 degrees
const doorLight = (d, angle) => {
  if (!d.lit) return;
  d.lit.material.opacity = Math.max(0, 1 - angle / 0.2);
  d.lit.visible = d.lit.material.opacity > 0;
};
const dGrommet = (g, x, y, z, axis) => {
  const c = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 2.2, 20), holeM());
  if (axis === 'x') c.rotation.z = Math.PI / 2;
  c.position.set(x, y, z);
  g.add(c);
};
// things people would keep inside
const stuffBox = (g, w, h, d, c, x, y, z) => B(g, w, h, d, c, x, y, z, 0.6);
function stuffFiles(g, x0, x1, y, z, h, seed) {
  const r = rng(seed),
    cols = ['#5f6f7a', '#c8423a', '#e2d9c4', '#8a9680', '#3b6aa0', '#c9a56c'];
  for (let x = x0; x < x1 - 9.5; x += 8.4) B(g, 7.5, h - r() * 3, 24, cols[(r() * 6) | 0], x + 3.75, y, z);
}

// move every push latch onto the nearest horizontal board (under it or on it) so none floats
function dLatchSnap(root, doors, stuff) {
  root.updateMatrixWorld(true);
  const skip = new Set(),
    boards = [],
    v = new THREE.Vector3();
  stuff.traverse(m => skip.add(m));
  for (const d of doors) d.pv.traverse(m => skip.add(m));
  root.traverse(m => {
    if (!m.isMesh || m.isInstancedMesh || skip.has(m) || m.userData.latch) return;
    for (let o = m; o; o = o.parent) if (o.userData.stuff) return;
    const c = new THREE.Box3().setFromObject(m);
    c.getSize(v);
    if (v.y <= 5 && v.x > 6 && v.z > 6) boards.push(c);
  });
  for (const d of doors)
    for (const parts of d.latches || []) {
      const a = new THREE.Box3().setFromObject(parts[0]);
      let best = null;
      for (const c of boards) {
        if (Math.min(a.max.x, c.max.x) - Math.max(a.min.x, c.min.x) < 0.5 || Math.min(a.max.z, c.max.z) - Math.max(a.min.z, c.min.z) < 1)
          continue;
        for (const dy of [c.min.y - a.max.y, c.max.y - a.min.y])
          if (a.min.y + dy > d.y0 + 0.3 && a.max.y + dy < d.y1 + 0.6 && (best === null || Math.abs(dy) < Math.abs(best))) best = dy;
      }
      if (best === null) console.warn('latch has no board', d.label);
      else for (const m of parts) m.position.y += best;
    }
}

// Drawer: slides out instead of swinging
function dDrawer(g, list, x0, x1, y0, y1, zf, depth, label, opt = {}) {
  const { gap, DR, T } = DT,
    w = x1 - x0 - gap,
    h = y1 - y0 - gap,
    pv = new THREE.Group();
  pv.position.set((x0 + x1) / 2, y0 + gap / 2, zf);
  g.add(pv);
  const leaf = B(pv, w, h, DR, D3.paint(), 0, 0, DR / 2, 0.2),
    [ix0, ix1] = opt.inner || [x0, x1],
    bw = ix1 - ix0 - 2.8,
    bx = (ix0 + ix1) / 2 - (x0 + x1) / 2,
    by = opt.base || 1, // the box's bottom above the face's: more when a bottom board is behind the face
    bh = h - 2 - by;
  B(pv, bw - 2 * T, bh, T, D3.paint(), bx, by, -depth + T / 2);
  for (const s of [-1, 1]) B(pv, T, bh, depth - T, D3.paint(), bx + s * (bw / 2 - T / 2), by, -depth / 2);
  B(pv, bw - 2 * T, 1.2, depth - T - 0.1, D3.paint(), bx, by, -(depth - T) / 2 + 0.05);
  if (opt.pull !== null) B(pv, 12, 0.8, 0.8, opt.pull || D3.dark(), 0, h - 6, DR + 0.4); // null: push-open, no pull
  // three-section ball-bearing slides, 45 mm high: cabinet member, middle member (travels half way), drawer member
  const mid = [],
    rh = Math.min(4.5, h - 3.6),
    ry = y0 + gap / 2 + by + 0.4,
    zc = zf - depth / 2 - 0.3,
    dark = mat('#7d8286', { metalness: 0.5, roughness: 0.4 });
  for (const s of [-1, 1]) {
    const face = s < 0 ? ix0 : ix1;
    B(g, 0.45, rh, depth - 1, metalM(), face - s * 0.23, ry, zc);
    mid.push(B(g, 0.45, rh - 1, depth - 1, dark, face - s * 0.7, ry + 0.5, zc));
    B(pv, 0.45, rh - 2, depth - 1, metalM(), bx + s * (bw / 2 + 0.23), by + 1.4, -depth / 2 - 0.3);
  }
  const rec = {
    pv,
    leaf,
    s: 0,
    angle: 0,
    target: 0,
    slide: depth * 0.8,
    z0: zf,
    fixed: !!opt.fixed,
    label,
    hinges: 0,
    part: opt.part,
    mid,
    midZ: zc,
  };
  leaf.userData.door = rec;
  list.push(rec);
  return rec;
}
