// ---------- build one version ----------
const NORTH3 = 2; // divider, TV wall and the desks stand this far north of where they were drawn (owner 2026-12-09)
const DEF3 = {
  office: '12', // owner 2026-12-26
  piano: 'no',
  sofa: 'black',
  floor: 'curve3',
  tvFront: 'grille',
};
const PIANO_GROUP = { id: 'piano', name: '鋼琴、沙發的其他擺法' },
  OFFICE_GROUP = { id: 'office', name: '辦公櫃的其他款式' };
const choiceGroup = o => (o.userData.pm || o.userData.sm ? PIANO_GROUP : OFFICE_GROUP);
const PIANOS = ['divider', 'study', 'back', 'north', 'sofa', 'no'],
  SOFAS = ['fabric', 'black', 'lshape'],
  planFits = (u, p, s) => (!u.pm || u.pm.includes(p)) && (!u.sm || u.sm.includes(s)); // pm: piano places, sm: sofas
// 方案 4: the garage line as the floor installer cut it on site, [from the west wall, south of the straight line] (owner 2026-12-23, from photos, ±3)
const EDGE_BUILT = [
  [327, 77],
  [295, 77],
  [275, 76.3],
  [256, 74.3],
  [240, 71],
  [221, 66],
  [210, 63],
  [199, 58.3],
  [191, 54.2],
  [175, 43.8],
  [160, 32.4],
  [150, 26],
  [142, 20.8],
  [133, 14.7],
  [125, 10.3],
  [114, 6.3],
  [104, 3.4],
  [96, 1.2],
  [88, 0],
];
// Option 3's wood floor toward the garage
function floorEdge3(r, mode, v4) {
  // mode: 'rounded' (default), 'straight', or 'curve3': one soft S ending at the helmet cell's south edge
  const X = -15, // the rounded line's north-south run (owner 2026-12-09: 30 west of the entry screen's west end)
    XB = 161 - COAT.D / 2, // 5 past the bench's front: the straight end is 65 (owner 2026-12-23)
    Z0 = 448,
    ZH = 540.3 + (v4 ? CT.seller.t + CT.seller.TW : COAT.t + COAT.TW), // the helmet cell's south edge: where the rounded line and the S curve reach the east wall
    R = 40, // corner radius of the rounded line (the run between the corners is 81)
    out = [],
    P2 = (x, z) => out.push(new THREE.Vector2(r[4] - 202 + x, r[5] - 377.5 + z));
  const line = (x0, z0, x1, z1) => {
    const n = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0) / 4));
    for (let i = 0; i < n; i++) P2(x0 + ((x1 - x0) * i) / n, z0 + ((z1 - z0) * i) / n);
  };
  const arc = (cx, cz, a0, a1) => {
    for (let i = 0; i < 24; i++) {
      const a = a0 + ((a1 - a0) * i) / 24;
      P2(cx + Math.cos(a) * R, cz + Math.sin(a) * R);
    }
  };
  if (mode === 'straight') {
    line(201, Z0, -201, Z0);
    P2(-201, Z0);
    return out;
  }
  if (mode === 'curve3') {
    // straight along the helmet cell's south edge, then the curve starts at the bench's front
    const Z1 = ZH,
      XC = -105,
      k = (XB - XC) * 0.575,
      c = new THREE.CubicBezierCurve(
        new THREE.Vector2(XB, Z1),
        new THREE.Vector2(XB - k, Z1),
        new THREE.Vector2(XC + k, Z0),
        new THREE.Vector2(XC, Z0),
      );
    line(201, Z1, XB, Z1);
    const built = v4 && new THREE.CatmullRomCurve3(EDGE_BUILT.map(([d, v]) => new THREE.Vector3(d - 196, Z0 + (v * (Z1 - Z0)) / 77, 0)));
    for (const v of (built || c).getPoints(96)) P2(v.x, v.y);
    line(built ? EDGE_BUILT[EDGE_BUILT.length - 1][0] - 196 : XC, Z0, -201, Z0);
    P2(-201, Z0);
    return out;
  }
  const Z1 = ZH; // owner 2026-12-09: the east end stops at the helmet cell, like the S curve
  line(201, Z1, X + R, Z1);
  arc(X + R, Z1 - R, Math.PI / 2, Math.PI);
  line(X, Z1 - R, X, Z0 + R);
  arc(X - R, Z0 + R, 0, -Math.PI / 2);
  line(X - R, Z0, -201, Z0);
  P2(-201, Z0);
  return out;
}
// owner's tape, 2026-12-08 (既有區域/門口尺寸): east post to the front 321.5, crack to the front 359, crack to the post 390, front 395 end to end
const GARAGE_E = 322, // front's east end, south of the east-wall junction
  GARAGE_W = 371, // front's west end: 405 long wall = 395 doors + posts
  JUNCTION_W = GARAGE_W - 359, // the crack on the west wall, south of the east-wall junction
  SHUTTER_TILT = Math.atan(JUNCTION_W / 392),
  tiltZ = x => (196 - x) * Math.tan(SHUTTER_TILT);
function tilted(parent, child) {
  const p = new THREE.Group(),
    k = Math.tan(SHUTTER_TILT);
  p.matrixAutoUpdate = false;
  p.matrix.makeShear(0, -k, 0, 0, 0, 0).premultiply(new THREE.Matrix4().makeTranslation(0, 0, 196 * k));
  p.add(child);
  parent.add(p);
} // shears a piece so it follows the shutter-box line, its ends still along the side walls
function buildVersion(v) {
  const v4 = v === 4, // option 4 = option 3 with the TV wall's second version and the trial coat cabinet (#tv_ver2, #coat_testing)
    opt3 = v === 3 || v4;
  if (opt3) v = 1; // option 3 = the same shell with its own interior
  const g = new THREE.Group();
  const straightPts = new Map(),
    edges = new Map(); // curved edge of each wood floor
  const rooms = data.rooms.map(r => {
    let pts = r[6].map(w => [r[4] + w[1], r[5] + w[2]]);
    if (r[2] === 'wood_15_2' && r[6].length === 15) {
      // new wood floor: its edge toward the garage is one smooth curve, NW to SE
      const curve = new THREE.SplineCurve(
        [
          [-1, 304],
          [-90, 236],
          [-150, 168],
          [-230, 116],
          [-320, 82],
          [-403, 68],
        ].map(([x, y]) => new THREE.Vector2(r[4] + x, r[5] + y)),
      );
      const edge = opt3 ? floorEdge3(r, undefined, v4) : curve.getPoints(32);
      edges.set(r, edge);
      if (opt3)
        straightPts.set(
          r,
          Object.fromEntries(
            ['straight', 'curve3'].map(k => [k, [...pts.slice(0, 3), ...floorEdge3(r, k, v4).map(v => [v.x, v.y]), ...pts.slice(12)]]),
          ),
        );
      pts = [...pts.slice(0, 3), [r[4] - 1, r[5] + 148], ...edge.map(v => [v.x, v.y]), ...pts.slice(12)];
    }
    const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length;
    const walls = r[6].map(w => ({
      t: w[0],
      a: [r[4] + w[1], r[5] + w[2]],
      b: [r[4] + w[3], r[5] + w[4]],
      hidden: w[5],
      h: r[2] === 'stone_1056' ? 330 : r[1],
    })); // photos: the garage ceiling is higher than the living room's
    const measured = q => {
      if (!/^stone_1(056|105)$/.test(r[2])) return q;
      const [x, y] = [q[0] - r[4], q[1] - r[5]];
      if (x === -403 && (y === 64 || y === 2)) return [q[0], r[5] + JUNCTION_W];
      if (r[2] === 'stone_1056' && x === -403 && y === 430) return [q[0], r[5] + GARAGE_W];
      if (r[2] === 'stone_1056' && x === -1 && (y === 351 || y === 348)) return [q[0], r[5] + GARAGE_E];
      return q;
    }; // the garage outline from the owner's tape
    const raw = walls.map(w => ({ a: w.a, b: w.b }));
    for (const w of walls) [w.a, w.b] = [measured(w.a), measured(w.b)];
    // In the ideal options the living room's long side wall
    if (r[2] === 'wood_15_2')
      for (const [i, w] of r[6].entries())
        if (w[5] && w[1] === -403 && w[3] === -403) {
          const wall = walls[i];
          wall.hidden = 0;
          if (w[2] > w[4]) wall.a = [r[4] - 403, r[5] + JUNCTION_W];
          else wall.b = [r[4] - 403, r[5] + JUNCTION_W];
        }
    // living-room outline around the bathroom
    if (/wood_15_2|stone_1105/.test(r[2])) for (const [i, w] of r[6].entries()) if (w[1] === -146 && w[3] === -146) walls[i].hidden = 1;
    let floorPts = pts;
    if (/^stone_1(056|105)$/.test(r[2])) floorPts = pts.map(measured);
    if (r[2] === 'tile_1142') {
      // photos: the door wall runs straight up to the stair
      walls[2].hidden = 1;
      walls[3].a = [r[4] + 256, r[5] + 280 + 117];
      walls[3].b = [r[4] + 256, r[5] + 510];
      walls[3].h = 330;
      floorPts = [
        [0, 280],
        [256, 280],
        [256, 510],
        [0, 510],
      ].map(([x, y]) => [r[4] + x, r[5] + y]);
    }
    return { h: r[1], floor: r[2], pts, floorPts, cx, walls, raw, edge: edges.get(r), straight: straightPts.get(r) };
  });
  const verOf = x => [3062, 4667, 5770].reduce((best, c, i, arr) => (Math.abs(x - c) < Math.abs(x - arr[best]) ? i : best), 0);
  const mine = rooms.filter(r => verOf(r.cx) === v);
  const xs = mine.flatMap(r => r.pts.map(p => p[0])),
    ys = mine.flatMap(r => r.pts.map(p => p[1]));
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2,
    cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const items = data.items
    .filter(i => i[0] === v)
    .map(i => ({
      c: i[1],
      cat: data.cats[i[2]].split('|'),
      x: i[3],
      y: i[4],
      z: i[5],
      w: i[6],
      d: i[7],
      h: i[8],
      a: i[9],
      fx: i[10],
      cols: i.slice(11),
    }));
  // option 1, straight
  if (v === 1) {
    const X = 4832,
      Y = 4749,
      SPOT = {
        // original x,y -> new [x, y, z]
        '4790,4747': [X - 14, Y, 71],
        '4816,4745': [X + 13, Y, 71],
        '4777,4749': [X - 13, Y + 8, 126],
        '4816,4739': [X + 12, Y - 1, 126],
        '4790,4750': [X + 11, Y - 4, 180],
        '4833,4747': [X - 11, Y + 5, 180],
        '4814,4725': [X, Y - 2, 235],
      };
    for (const it of items) {
      if (it.c !== 0 || it.x <= 4740 || it.x >= 4865 || it.y <= 4720 || it.y >= 4762 || it.cat[1] === 'Partitions') continue;
      const to = SPOT[`${it.x},${it.y}`];
      if (it.cat[1] === 'Wall-mounted') {
        if (it.h > 100) it.skip = true;
        else Object.assign(it, { x: X, y: Y, w: 60, label: '層板（I 櫃側面）' });
      } else if (it.cat[1] === 'Lighting') Object.assign(it, { x: X, y: Y, z: 224, d: 54 });
      else if (to) Object.assign(it, { x: to[0], y: to[1], z: to[2] });
      else Object.assign(it, { x: X, y: Y, startHidden: true, label: '植物（層板變窄放不下）' });
    }
  }

  // owner's tape 2026-12-09: north wall to the west-wall crack is 768, longer than the Planner file; the extra length goes south of the TV wall
  const SOUTH_Z = 330,
    SOUTH_ADD = v === 0 ? 54 : 45,
    fy = y => (y - cy >= SOUTH_Z ? y + SOUTH_ADD : y);
  {
    const seen = new Set(),
      mv = p => {
        if (!p || seen.has(p)) return;
        seen.add(p);
        if (Array.isArray(p)) p[1] = fy(p[1]);
        else p.y = fy(p.y);
      };
    for (const r of mine) {
      for (const l of [r.pts, r.floorPts, r.edge || [], ...Object.values(r.straight || {})]) l.forEach(mv);
      for (const w of [...r.walls, ...r.raw]) (mv(w.a), mv(w.b));
    }
    for (const it of items) it.y = fy(it.y);
  }
  // owner's tape 2026-12-22 from the white post's north face: south living-room window's opening edge 158.5, outlet 2 plate 100–113
  let eWin = 0;
  {
    const win = items.find(i => i.c === 2 && i.w === 135 && i.x > cx && Math.abs(i.y - cy - 147) < 40);
    if (win) {
      const y0 = win.y;
      eWin = cy + 151.5 + SOUTH_ADD - y0;
      for (const i of items)
        if (i.x > cx + 150 && i.y > y0 - 90 && i.y < y0 + 140 && (i.c === 2 || /Curtains|Paintings/.test(i.cat[1]))) i.y += eWin;
    }
  }

  // Floors
  mine.forEach((r, k) => {
    const shape = new THREE.Shape(r.floorPts.map(p => new THREE.Vector2(p[0] - cx, -(p[1] - cy))));
    const geo = new THREE.ShapeGeometry(shape);
    const t = floorTex(r.floor);
    const m = new THREE.Mesh(geo, t ? new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 }) : mat('#ddd'));
    m.rotation.x = -Math.PI / 2;
    // bathroom sits on top of the living room outline
    m.position.y = r.floor === 'tile_1142' ? 0.6 : r.floor === 'stone_1056' ? 0.12 : 0.2 + k * 0.05;
    m.receiveShadow = true;
    if (r.floor === 'wood_15_2') {
      m.userData.woodFloor = true;
      m.material.color.setRGB(...WOOD_LIT);
    }
    g.add(m);
    if (r.straight) {
      // all three outlines are there, one shows (setFloor)
      m.userData.floorLine = 'rounded';
      for (const k in r.straight) {
        const q = new THREE.Mesh(
          new THREE.ShapeGeometry(new THREE.Shape(r.straight[k].map(p => new THREE.Vector2(p[0] - cx, -(p[1] - cy))))),
          m.material,
        );
        q.rotation.x = -Math.PI / 2;
        q.position.y = m.position.y;
        q.receiveShadow = true;
        q.userData.floorLine = k;
        q.userData.woodFloor = true;
        g.add(q);
      }
    }
  });

  // Walls (deduped), with door / window openings cut out
  const wallMap = new Map();
  const wallKey = w =>
    [w.a, w.b]
      .map(p => p.map(n => Math.round(n / 4)).join(','))
      .sort()
      .join('|');
  const garage = mine.find(r => r.floor === 'stone_1056'),
    front = garage && garage.walls[1]; // street-side wall of the garage
  const sidingKey = garage && wallKey(garage.walls[0]); // inner wall clad in lap siding (photo)
  for (const r of mine)
    for (const w of r.walls) {
      if (w.hidden || (front && wallKey(w) === wallKey(front))) continue;
      const key = wallKey(w);
      const prev = wallMap.get(key);
      if (!prev || prev.h < w.h || prev.t < w.t) wallMap.set(key, w);
    }
  // Neighbouring rooms each bring their own copy of a shared wall
  const coverOf = new Map(),
    isGarage = w => garage && garage.walls.some(q => wallKey(q) === wallKey(w));
  for (const [k, w] of wallMap) {
    if (isGarage(w)) continue;
    const L = Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1]);
    for (const [K, W] of wallMap) {
      if (K === k || coverOf.has(K) || W.h < w.h) continue;
      const dx = W.b[0] - W.a[0],
        dy = W.b[1] - W.a[1],
        M = Math.hypot(dx, dy),
        ux = dx / M,
        uy = dy / M;
      if (M < L) continue;
      const q = [w.a, w.b].map(p => [(p[0] - W.a[0]) * ux + (p[1] - W.a[1]) * uy, Math.abs(-(p[0] - W.a[0]) * uy + (p[1] - W.a[1]) * ux)]);
      if (q.every(([t, off]) => off < 9 && t > -8 && t < M + 8)) {
        coverOf.set(k, K);
        break;
      }
    }
  }
  for (const k of coverOf.keys()) wallMap.delete(k);
  const wallGroup = new Map();
  const openings = items
    .filter(i => i.c !== 0)
    .filter(
      (o, i, arr) => arr.findIndex(q => q.c === o.c && q.x === o.x && q.y === o.y && q.z === o.z && q.w === o.w && q.h === o.h) === i,
    ); // the file has some doors twice
  const bathRoom = mine.find(r => r.floor === 'tile_1142'),
    kitchen = mine.find(r => r.floor === 'tile_1164');
  for (const o of openings) {
    if (o.c === 1 && o.w === 70 && o.h === 198) {
      o.role = 'bath';
      o.y = Math.max(...bathRoom.pts.map(p => p[1])) - 43;
    }
    if (o.c === 1 && o.w === 80 && o.h === 190) o.role = 'kitchen';
    if (o.c === 2 && o.w === 80 && o.h === 50 && o.z === 190) {
      o.role = 'transom';
      o.h = 78;
    } // tall patterned-glass light above the kitchen door, part of the door frame
    if (o.c === 2 && o.w === 135 && o.d === 12 && o.z === 92 && o.h === 105) o.h = 118; // garage east window: transom bar top at 213 (owner, 2026-12-08)
    if (o.c === 2 && o.w === 135 && o.z === 197 && o.h === 37) Object.assign(o, { z: 210, h: 43 }); // its top light, top measured at 253 (2026-12-07)
    if (o.c === 1 && o.w === 85 && o.h === 190) o.role = 'back';
    if (o.c === 2 && o.w === 85 && o.h === 40) o.role = 'backLight';
  }
  if (front) {
    // doors / windows drawn in that wall (where the plan file had it) are replaced by the storefront
    const f0 = garage.raw[1],
      dx = f0.b[0] - f0.a[0],
      dy = f0.b[1] - f0.a[1],
      L = Math.hypot(dx, dy);
    for (const o of openings) {
      const px = o.x - f0.a[0],
        py = o.y - f0.a[1],
        t = (px * dx + py * dy) / L;
      if (Math.abs(-px * dy + py * dx) / L < 16 && t > 0 && t < L) o.onFront = true;
    }
  }
  const wallMat = WALL_M.paint(),
    capMat = WALL_M.cap(),
    caps = [];
  const addCap = (parent, len, depth, x, z) => {
    const c = new THREE.Mesh(new THREE.BoxGeometry(len, 0.3, depth), capMat);
    c.position.set(x, CUT_H - 0.3, z);
    c.visible = false;
    parent.add(c);
    caps.push(c);
    return c;
  };
  const roomsOfWall = new Map();
  for (const r of mine)
    for (const w of r.walls) {
      if (w.hidden) continue;
      const k = coverOf.get(wallKey(w)) || wallKey(w),
        n = ROOM_BY_FLOOR[r.floor].name;
      roomsOfWall.set(k, [...new Set([...(roomsOfWall.get(k) || []), n])]);
    }
  for (const w of wallMap.values()) {
    const dx = w.b[0] - w.a[0],
      dy = w.b[1] - w.a[1],
      L = Math.hypot(dx, dy);
    if (L < 1) continue;
    const wg = new THREE.Group();
    g.add(wg);
    wallGroup.set(wallKey(w), { wg, w });
    structure(
      wg,
      `牆・${(roomsOfWall.get(wallKey(w)) || ['外牆']).join('／')}${wallKey(w) === sidingKey ? '（橫條壁板）' : ''}`,
      `長 ${Math.round(L)} cm`,
    );
    const ux = dx / L,
      uy = dy / L;
    const holes = [];
    for (const o of openings) {
      const px = o.x - w.a[0],
        py = o.y - w.a[1];
      const t = px * ux + py * uy,
        off = Math.abs(-px * uy + py * ux);
      if (off < Math.max(w.t, 14) && t > -o.w / 2 + 5 && t < L + o.w / 2 - 5) {
        holes.push({ t0: Math.max(0, t - o.w / 2), t1: Math.min(L, t + o.w / 2), z0: Math.max(0, o.z), z1: Math.min(w.h, o.z + o.h) });
        o.onWall = true;
        o.wallT = w.t;
        o.wallK = wallKey(w);
        o.wallAng = Math.atan2(dy, dx);
      }
    }
    const cuts = [...new Set([0, L, ...holes.flatMap(h => [h.t0, h.t1])])].sort((p, q) => p - q);
    const ang = Math.atan2(dy, dx);
    for (let k = 0; k < cuts.length - 1; k++) {
      const t0 = cuts[k],
        t1 = cuts[k + 1],
        len = t1 - t0;
      if (len < 0.5) continue;
      const mid = (t0 + t1) / 2;
      const over = holes.filter(h => h.t0 <= mid && h.t1 >= mid).sort((p, q) => p.z0 - q.z0);
      let z = 0;
      const solid = [];
      for (const h of over) {
        if (h.z0 > z) solid.push([z, h.z0]);
        z = Math.max(z, h.z1);
      }
      if (z < w.h) solid.push([z, w.h]);
      for (const [z0, z1] of solid) {
        if (z1 - z0 < 0.5) continue;
        const faces = [wallMat, wallMat, capMat, wallMat, wallMat, wallMat];
        if (wallKey(w) === sidingKey) {
          // the face toward the garage gets the siding
          const mx = w.a[0] + ux * mid,
            my = w.a[1] + uy * mid;
          const gx = garage.pts.reduce((t, p) => t + p[0], 0) / garage.pts.length,
            gy = garage.pts.reduce((t, p) => t + p[1], 0) / garage.pts.length;
          faces[(gx - mx) * -uy + (gy - my) * ux > 0 ? 4 : 5] = sidingMat(len, z0, z1);
        }
        for (const [f, sg] of [
          [4, 1],
          [5, -1],
        ]) {
          // faces with no room behind them are outside
          const ox = w.a[0] + ux * mid - uy * sg * 25,
            oy = w.a[1] + uy * mid + ux * sg * 25;
          if (!mine.some(r => inPoly([ox, oy], r.pts)))
            faces[f] = wallKey(w) === sidingKey ? sidingMat(len, z0, z1, true) : WALL_M.outside();
        }
        const m = box(len, z1 - z0, w.t, faces, false);
        m.position.set(w.a[0] + ux * mid - cx, (z0 + z1) / 2, w.a[1] + uy * mid - cy);
        m.rotation.y = -ang;
        wg.add(m);
        if (z0 < CUT_H && z1 > CUT_H) addCap(wg, len, w.t, m.position.x, m.position.z).rotation.y = -ang; // solid top when the walls are lowered
      }
    }
  }

  // Dark maroon skirting along living room and hall
  const living = mine.find(r => /wood_15_2|stone_1105/.test(r.floor)),
    yHall = Math.max(...bathRoom.pts.map(p => p[1])) - 25;
  const trimWall = (w, room, crown) => {
    const K = coverOf.get(wallKey(w)) || wallKey(w),
      hit = wallGroup.get(K);
    if (!hit) return;
    const dx = w.b[0] - w.a[0],
      dy = w.b[1] - w.a[1],
      L = Math.hypot(dx, dy);
    if (L < 10) return;
    const ux = dx / L,
      uy = dy / L;
    let nx = -uy,
      ny = ux;
    if (!inPoly([(w.a[0] + w.b[0]) / 2 + nx * 20, (w.a[1] + w.b[1]) / 2 + ny * 20], room)) {
      nx = -nx;
      ny = -ny;
    }
    let parts = [[0, L]];
    for (const o of openings)
      if (o.c === 1 && o.z < 13) {
        const t = (o.x - w.a[0]) * ux + (o.y - w.a[1]) * uy,
          off = Math.abs(-(o.x - w.a[0]) * uy + (o.y - w.a[1]) * ux);
        if (off < 14 && t > 0 && t < L)
          parts = parts
            .flatMap(([a, b]) => [
              [a, Math.min(b, t - o.w / 2)],
              [Math.max(a, t + o.w / 2), b],
            ])
            .filter(([a, b]) => b - a > 1);
      }
    const strip = (t0, t1, y, h, d, m) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(t1 - t0, h, d), m),
        tm = (t0 + t1) / 2,
        k = hit.w.t / 2 + d / 2;
      b.position.set(w.a[0] + ux * tm + nx * k - cx, y + h / 2, w.a[1] + uy * tm + ny * k - cy);
      b.rotation.y = -Math.atan2(dy, dx);
      b.receiveShadow = true;
      hit.wg.add(b);
    };
    for (const [a, b] of parts) strip(a, b, 0, 13, 1.2, WALL_M.skirt());
    if (crown) {
      strip(0, L, w.h - 11, 11, 2.5, WALL_M.crown());
      strip(0, L, w.h - 5, 5, 7, WALL_M.crown());
    }
  };
  for (const w of living.walls) if (!w.hidden) trimWall(w, living.pts, Math.min(w.a[1], w.b[1]) > yHall);
  if (garage) {
    const gW = Math.min(...garage.pts.map(p => p[0]));
    for (const w of garage.walls) if (Math.max(w.a[0], w.b[0]) < gW + 8) trimWall(w, garage.pts, false); // the red goes on along the garage's west wall
  }
  {
    const w = bathRoom.walls[3],
      x = w.a[0];
    trimWall(
      w,
      [
        [x, w.a[1] - 5],
        [x + 60, w.a[1] - 5],
        [x + 60, w.b[1] + 5],
        [x, w.b[1] + 5],
      ],
      false,
    );
  } // hall side of the bathroom door wall

  // Doors and windows
  const alu = new THREE.MeshStandardMaterial({ color: 0xb9ae98, roughness: 0.35, metalness: 0.55 });
  const frosted = new THREE.MeshStandardMaterial({ color: 0xdbe8e1, transparent: true, opacity: 0.62, roughness: 0.3, depthWrite: false });
  if (front) {
    // garage front: champagne aluminium folding doors, transom, shutter box
    const dx = front.b[0] - front.a[0],
      dy = front.b[1] - front.a[1],
      L = Math.hypot(dx, dy),
      H = front.h,
      t = front.t;
    const sf = new THREE.Group();
    sf.position.set((front.a[0] + front.b[0]) / 2 - cx, 0, (front.a[1] + front.b[1]) / 2 - cy);
    sf.rotation.y = -Math.atan2(dy, dx);
    realFront(sf, L, H, t, wallMat);
    sf.traverse(o => {
      if (o.isMesh) o.castShadow = o.receiveShadow = true;
    });
    structure(sf, '大門（六片鋁門・中間兩扇格柵）', `寬 ${Math.round(L)} cm`);
    sf.userData.front = true;
    g.add(sf);
  }
  // Windows: pieces stacked at the same spot
  const units = [];
  for (const o of openings) {
    if (o.c !== 2 || o.onFront || o.role) continue;
    const u = units.find(u => Math.hypot(u.src.x - o.x, u.src.y - o.y) < 5 && Math.abs(u.src.w - o.w) < 6);
    if (!u) units.push({ src: o, parts: [o] });
    else if (!u.parts.some(p => p.z === o.z && p.h === o.h)) u.parts.push(o);
  }
  const grillKey = garage && wallKey(garage.walls[2]); // garage side wall: stainless grille with sunburst arches
  for (const u of units) {
    const o = u.src,
      grp = new THREE.Group();
    place(grp, o, cx, cy);
    if (o.wallAng !== undefined) grp.rotation.y = -o.wallAng; // Planner stores opening angles differently from furniture
    const dx = Math.sin(grp.rotation.y),
      dz = Math.cos(grp.rotation.y);
    const inside = mine.some(r => inPoly([o.x + dx * 30, o.y + dz * 30], r.pts)) ? 1 : -1;
    const grille = o.wallK && o.wallK === grillKey;
    const oval = o.w === 135 && o.x > cx && o.y - cy < 370; // living-room windows on the lane: stainless guards with nested capsules
    buildWindow(grp, u.parts, o.wallT || 12, inside, grille, oval);
    const zs = u.parts.map(p => [p.z, p.z + p.h]).flat();
    structure(grp, grille ? '窗戶（不鏽鋼窗花）' : '窗戶', `${o.w} × ${Math.round(Math.max(...zs) - Math.max(0, Math.min(...zs)))} cm`);
    grp.userData.high = Math.min(...zs) > CUT_H + 5; // would float above the lowered walls
    g.add(grp);
  }
  for (const o of openings) {
    if (o.onFront || o.c === 2) continue;
    const grp = new THREE.Group();
    place(grp, o, cx, cy);
    if (o.wallAng !== undefined) grp.rotation.y = -o.wallAng;
    if (o.role === 'kitchen') {
      grp.rotation.y = 0;
      structure(grp, opt3 ? '門・廚房（霧面玻璃）' : '門・廚房（霧面玻璃，開著）', `${o.w} × ${o.h} cm`);
      kitchenDoor(grp, o.w, opt3);
    } else if (o.role === 'back') {
      grp.rotation.y = 0;
      structure(grp, '門・廚房後門（不鏽鋼）', `${o.w} × ${o.h} cm`);
      steelBackDoor(grp, o.w, o.z, o.h);
    } else if (o.role === 'bath') {
      grp.rotation.y = 0;
      structure(grp, opt3 ? '門・廁所（米色）' : '門・廁所（米色，開著）', `${o.w} × ${o.h} cm`);
      bathDoor(grp, o.w, o.z, o.h, opt3);
    } else if (o.cat[1] !== 'Arcs') {
      structure(grp, o.y < Math.max(...kitchen.pts.map(p => p[1])) - 100 ? '門・廚房後門' : '門', `${o.w} × ${o.h} cm`);
      const leaf = box(o.w - 4, o.h - 2, 4, mat(color(o.cols[0], '#e9e4dc')));
      leaf.position.y = o.z + o.h / 2;
      grp.add(leaf);
    }
    g.add(grp);
  }

  // Pieces the plan file used to fake the archway
  const arc = openings.find(o => o.cat[1] === 'Arcs');
  for (const it of items) {
    if (it.c !== 0) continue;
    if (it.cat[1] === 'Stairs') it.skip = true;
    if (arc && /Lifestyle|Wall-mounted|Curtains/.test(it.cat[1]) && Math.abs(it.y - arc.y) < 16 && it.x > arc.x - 110 && it.x < arc.x + 60)
      it.skip = true;
  }

  // Mirror, clock, calligraphy and calendar are the same objects in every version
  const MIRROR = { w: 37, d: 2, h: 110, z: 55, a: 0, fx: 0, cols: [], hung: 1.2 },
    CLOCK = { w: 36, d: 2, h: 36, z: 170, a: 0, fx: 0, cols: [], hung: 0.6 };
  for (const it of [...items]) {
    if (it.c !== 0) continue;
    const en = it.cat[1],
      s = `${it.w}x${it.d}x${it.h}`;
    if (en === 'Clocks' && s === '40x10x125') {
      items.push({ ...it, ...MIRROR, cat: ['鏡子', 'Mirrors'] });
      Object.assign(it, CLOCK);
    } // current plan: one piece stood for both
    else if (en === 'Mirrors' && s === '58x2x116')
      it.skip = true; // option 1: second mirror drawn on top of the first
    else if (en === 'Mirrors') Object.assign(it, MIRROR);
    else if (en === 'Clocks' && s === '45x4x45') {
      const m = items.find(o => o.cat[1] === 'Mirrors');
      Object.assign(it, CLOCK, m ? { y: m.y } : {});
    } // centred over the mirror
    else if (s === '5x22x23' && it.z === 198)
      Object.assign(it, CLOCK, { cat: ['鐘', 'Clocks'] }); // option 1: plain white square above the mirror
    else if (en === 'Halloween' && it.w === 143) Object.assign(it, { fx: 0, hung: 1.6 });
    else if (en === 'Paintings' && s === '60x1x120') Object.assign(it, { fx: 0, hung: 0.1 });
    else if (en === 'Christmas' && s === '80x2x145')
      Object.assign(it, { w: 60, d: 1, h: 120, z: 122, fx: 0, cols: [], hung: 0.1, cat: ['畫', 'Paintings'] }); // option 1: blank panel where the calendar hangs today
  }
  // option 1 uses option 2's lift-top table
  if (v === 1)
    for (const it of items) if (it.c === 0 && it.w === 60 && ((it.d === 64 && it.h === 61) || (it.d === 62 && it.h === 67))) it.skip = true;
  if (v === 1)
    items.push({ c: 0, cat: ['Coffee tables', 'Coffee tables'], x: 4683, y: 4561, z: 1, w: 125, d: 90, h: 40, a: -90, fx: 0, cols: [0] });
  // ideal options: garage cabinet made narrower and lower than the plan file
  for (const it of items)
    if (it.c === 0 && it.cat[1] === 'Floor' && it.w === 278) Object.assign(it, { w: 220, h: 120, y: it.y - (278 - 220) / 2, a: -90 });
  if (v > 0)
    for (const it of items)
      if (
        it.c === 0 &&
        it.z > 5 &&
        it.z < 20 &&
        (it.cat[1] === 'Office chairs' ||
          (it.cat[1] === 'Desks' && it.w === 41) ||
          (it.cat[1] === 'Computers' && it.h === 124) ||
          (it.cat[1] === 'Kitchenware' && it.w === 40 && it.d === 70))
      )
        it.z = 0; // the file has the office corner 12-17 cm off the floor
  if (opt3)
    for (const it of items) {
      // keep what stays in the house, leave option 1's furniture to option 1
      if (it.c !== 0 || it.skip) continue;
      const X = it.x - cx,
        Z = it.y - cy,
        s = `${it.w}x${it.d}x${it.h}`,
        en = it.cat[1];
      if (Z < -341 || Math.abs(X) > 206) continue; // kitchen, bathroom, garden
      if (s === '68x76x124')
        Object.assign(it, { x: cx + 20, y: cy - 300, z: 0 }); // copier, down on the floor
      else if (en === 'Garage') {
        const big = it.w === 88;
        Object.assign(it, { x: cx + (big ? -71 : 5), y: fy(cy + (big ? 628 : 634)), a: 0, fx: 0 });
      } // scooters side by side, a clear lane from the door
      else if (en === 'Coffee tables' && it.w === 125) Object.assign(it, { x: cx + 34, y: cy + 175 });
      else if (en === 'Paintings' && s === '60x1x120')
        it.y = cy - 82; // clock and calendar by the desk
      else if (en === 'Halloween' && it.w === 143)
        it.y = cy - 184.5; // heart sutra: centred on the free wall between the divider's back
      else if (en === 'Curtains, blinds') {
        if (it.h === 140) Object.assign(it, { z: 227, h: 25 });
      } // blinds up
      else if (!/Climate|Halloween|Mirrors|Clocks/.test(en) && it.w < 300) it.skip = true;
    }
  const hang = (grp, it) => {
    let best = null;
    for (const w of wallMap.values()) {
      const dx = w.b[0] - w.a[0],
        dy = w.b[1] - w.a[1],
        L = Math.hypot(dx, dy);
      if (L < 1) continue;
      const t = ((it.x - w.a[0]) * dx + (it.y - w.a[1]) * dy) / L,
        off = (-(it.x - w.a[0]) * dy + (it.y - w.a[1]) * dx) / L;
      if (t > 0 && t < L && Math.abs(off) < 25 && (!best || Math.abs(off) < Math.abs(best.off)))
        best = { w, t, off, ux: dx / L, uy: dy / L };
    }
    if (!best) return;
    const { w, t, ux, uy } = best,
      px = w.a[0] + ux * t,
      py = w.a[1] + uy * t,
      side = best.off < 0 ? -1 : 1;
    let nx = -uy * side,
      ny = ux * side;
    if (!mine.some(r => inPoly([px + nx * 20, py + ny * 20], r.pts))) {
      nx = -nx;
      ny = -ny;
    } // face the room, never the garden
    const k = w.t / 2 + it.hung;
    grp.position.x = px + nx * k - cx;
    grp.position.z = py + ny * k - cy;
    grp.rotation.y = Math.atan2(nx, ny);
  };

  for (const it of items) {
    if (it.c !== 0) continue;
    const X = it.x - cx,
      Z = it.y - cy,
      s = `${it.w}x${it.d}x${it.h}`;
    if ((Z < -573 && Math.abs(X) < 206) || (X > 206 && it.w < 800)) it.skip = true; // kitchen and lane-side plants are rebuilt from the photos
    if (it.cat[1] === 'Lifestyle' && it.w > 300 && it.w < 800 && it.d === 28) it.skip = true; // the file's stand-in for the shutter box
    if (v === 0 && (s === '83x45x90' || s === '69x36x96') && Z > 400) it.skip = true;
    if (v === 0 && Z < -180 && X < 120) {
      // photo: no wardrobe
      if (s === '90x55x200') it.skip = true;
      else if (s === '223x62x203') Object.assign(it, { w: 248, x: cx - 71 });
      else if (s === '90x5x54') it.x = cx - 45.5;
      else if (s === '41x39x63') Object.assign(it, X < -100 ? { x: cx - 168, y: cy - 317, z: 203 } : { x: cx - 8, y: cy - 317, z: 187 });
      else if (s === '86x45x113') it.y += 15; // steel desk, clear of the cabinet
    }
    if (v === 0 && it.cat[1] === 'Garage' && it.w < 70) it.y += 26; // bicycles, clear of the jars
  }
  // Furniture
  for (const it of items) {
    if (it.c !== 0 || it.skip || it.w > 800 || it.w * it.d * it.h === 0) continue; // skip separators between versions
    const en = it.cat[1];
    const base = color(it.cols[0]);
    const grp = new THREE.Group();
    place(grp, it, cx, cy);
    const model = modelFor(it, en);
    grp.userData = { name: model.userData.label || NAME_ZH[en] || it.cat[0] || en || '物件', size: `${it.w} × ${it.d} × ${it.h} cm` };
    model.position.y = Math.max(it.z, 0); // a few items sit slightly below the floor in the source file
    // Planner's flip mirrors the plan left/right
    if (it.fx & 1) {
      grp.rotation.y = (it.a * Math.PI) / 180;
      model.scale.x = -1;
    }
    if (it.fx & 2 && !model.userData.label) model.scale.x *= -1; // second flip flag: mirror the piece itself
    if (model.userData.square) {
      grp.rotation.y = (-Math.round(it.a / 90) * Math.PI) / 2;
      model.scale.x = 1;
    } // replaced pieces set square to the room
    if (it.hung) hang(grp, it);
    grp.add(model);
    grp.traverse(o => {
      o.userData.pick = grp;
      if (o.isMesh) o.castShadow = o.receiveShadow = true;
    });
    // garden = anything outside the house footprint
    grp.userData.en = en;
    grp.userData.garden = it.x > Math.max(...xs) + 5 || it.x < Math.min(...xs) - 5;
    if (grp.userData.garden) {
      // garden plants are cut at the outer face of the house wall
      const east = it.x > Math.max(...xs),
        edge = east ? Math.max(...xs) - cx + 6 : Math.min(...xs) - cx - 6;
      const plane = east ? new THREE.Plane(new THREE.Vector3(1, 0, 0), -edge) : new THREE.Plane(new THREE.Vector3(-1, 0, 0), edge);
      grp.traverse(o => {
        if (o.isMesh) o.material = gardenMat(o.material, plane, `${v}|${east}`);
      });
    }
    grp.userData.high = it.z >= CUT_H - 10; // wall-mounted things, hidden in cutaway mode
    const sz = `${it.w}x${it.d}x${it.h}`;
    if (en === 'Lifestyle')
      grp.userData.name = it.w > 300 ? '車庫大門上方橫樑' : sz === '34x34x30' ? '收納盒' : it.h < 13 ? '鞋子' : grp.userData.name;
    if (it.label) grp.userData.name = it.label;
    if (it.startHidden) grp.userData.startHidden = true;
    // option 1: the L cabinet and the boards over the bench are kept but start hidden
    if (
      v === 1 &&
      ((en === 'Wardrobe' && it.w === 88 && it.h === 299) ||
        (en === 'Partitions' && it.w === 183 && it.h === 301) ||
        (en === 'Ottoman' && it.w === 40 && it.d === 85) ||
        (en === 'Decor' && it.w === 46 && it.d === 29 && it.h === 33) ||
        (en === 'Lifestyle' && it.x > 4700 && it.x < 4855 && it.y > 4775 && it.y < 4865))
    )
      grp.userData.startHidden = true; // coats / shoes of the L cabinet
    if (v === 1 && en === 'Coffee tables' && it.w === 91) {
      grp.userData.startHidden = true;
      grp.userData.name = '小升降茶几（角落）';
    }
    if (v === 1 && en === 'Lifestyle' && grp.userData.startHidden) grp.userData.name = it.h > 40 ? '外套（原 L 櫃）' : '鞋子（原 L 櫃）';
    g.add(grp);
  }

  const add = (name, size, px, py, rot, build, kind, raw) => {
    const grp = new THREE.Group();
    grp.position.set(px - cx, 0, (raw ? py : /沙發/.test(name) ? py : fy(py)) - cy); // sofas stay with the TV wall
    grp.rotation.y = rot;
    build(grp);
    if (kind === 'wall') structure(grp, name, size);
    else grp.userData = { name, size };
    grp.traverse(o => {
      o.userData.pick = grp;
      if (o.isMesh) o.castShadow = o.receiveShadow = true;
    });
    g.add(grp);
    return grp;
  };
  // Wall outlets the owner photographed
  {
    const oN = opt3 ? -333.5 : -328.5; // north wall face of the office
    const OUT = [
      // west wall: taped from the north wall along the outlets' north edges (owner 2026-12-09): 40 | 234.5 | +135.8 | +254.5, plates 12 wide
      ['插座 1（東牆・電子鐘旁，高）', 196, 263 + eWin, 213, 'E'], // kept beside the window; not taped yet
      ['插座 2（東牆・有定時器）', 196, 271 + SOUTH_ADD, 118.5, 'E', 1], // 100–113 from the white post (owner 2026-12-22)
      [opt3 ? '插座 3（西牆・原位置，在電視牆高櫃後面）' : '插座 3（西牆・三人座沙發上方）', -196, oN + 376.3, 118.5, 'W'],
      ['插座 4（西牆・沙發北端和書桌之間）', -196, oN + 240.5, 118.5, 'W'],
      ['插座 5（西牆・插座 4 往北 163.5）', -196, oN + 77, 118.5, 'W'], // 234.5 - 163.5 (owner's second tape, 2026-12-09)
      ['插座 6（西牆・影印機後面）', -196, oN + 630.8, 118.5, 'W'],
      ...(opt3
        ? [
            ['插座 18（新增・四插座，埋在牆裡，插座 4 正下方，辦公桌後面）', -196, oN + 240.5, 30, 'W'], // owner 2026-12-22, centre 30
            ...(v4
              ? [
                  // 方案 4: in the wall, the back panel cut round them (owner 2026-12-17)
                  ['插座 7（新增・四插座，埋在牆裡，懸空矮櫃第 2 格下層沒有背板，直接露出來）', -196, 226.3, 31, 'W'],
                  ['插座 16（新增・四插座，埋在牆裡，懸空矮櫃第 3 格下層沒有背板，直接露出來）', -196, 190.3, 31, 'W'],
                  ['插座 17（新增・電視後面的牆上，中心離地 89；電視放檯面上或掛牆都遮得住）', -196, 224.3, 89, 'W'],
                ]
              : [
                  ['插座 7（新增・懸空矮櫃第 2 格背板上）', -191.2, 234, 33.5, 'W'],
                  ['插座 16（新增・懸空矮櫃第 3 格背板上）', -191.2, 179.3, 33.5, 'W'],
                ]),
            ...(v4 ? [] : [['插座 8（新增・懸空矮櫃南側板外面）', -179.5, 316.3, 34.3, 'S']]), // 方案 4: the round end takes no outlet
            [
              '吊扇開關 9（新增・木紋展示格由上往下第 3 格側板靠牆，開關＋USB-A＋USB-C；盒子在高櫃裡）',
              -187.5,
              v4 ? 55.6 : 56.6,
              130,
              'S',
              0,
              1,
            ],
            [
              '插座 12（新增・木紋展示格最下面那格，靠高櫃那片側板上，黑色單孔插座，鹽燈用；盒子在高櫃裡）',
              -187.5,
              v4 ? 55.6 : 56.6, // 方案 4: on the face of the walnut lining
              95,
              'S',
              0,
              1,
            ],
            ['插座 11（新增・展示格下櫃南側板，檯面上方）', -179.5, 97.3, v4 ? 62.3 : 57.3, 'S'],
            ['插座 10（新增・隔間櫃轉角格，電視牆高櫃北側板上，線從插座 3 在高櫃裡往北拉過來）', -186.5, -32.4, 94.5, 'N'],
            [
              '插座 15（新增・木紋展示格由上往下第 2 格，靠高櫃那片側板上，黑色單孔插座＋網路插座，Wi-Fi 機用；盒子在高櫃裡）',
              -187.5,
              v4 ? 55.6 : 56.6, // 方案 4: on the face of the walnut lining
              163.3,
              'S',
              0,
              1,
            ],
          ]
        : []),
    ];
    for (const [n, x, z, y, side, timer, mini] of OUT)
      add(
        n,
        mini
          ? /開關/.test(n)
            ? '面板 7.6 × 12.7 cm・Panasonic WTGF14746MB'
            : `窄面板 3.5 × ${/網路/.test(n) ? '13' : '8.5'} cm・Panasonic 省空間系列`
          : /四插座/.test(n)
            ? '12 × 11.5 cm・上下兩排各兩個'
            : side === 'W'
              ? '12 cm 寬・西牆四個的間距是實測（以插座 6 為準）'
              : /新增/.test(n)
                ? '約 12 × 7 cm・做在系統櫃上'
                : '約 12 × 7 cm・位置照照片估計（±10 cm）',
        x + cx,
        z + cy,
        side === 'E' ? -Math.PI / 2 : side === 'N' ? Math.PI : side === 'S' || side === 'U' ? 0 : Math.PI / 2,
        g0 => {
          let grp = g0;
          if (side === 'U') {
            grp = new THREE.Group(); // let into a counter, face up
            grp.rotation.x = -Math.PI / 2;
            grp.position.set(0, y, y);
            g0.add(grp);
          }
          if (mini) {
            for (const t of ['up', 'flat']) nichePlate(nicheSet(grp, t), /(\d+)（/.exec(n)[1], t, -196 - x);
            return;
          }
          const [w, h, c0, c1] = [12, /四插座/.test(n) ? 11.5 : 7, '#ece3cf', '#d9cfb9'];
          B(grp, w, h, 0.6, mat(c0, { roughness: 0.5 }), 0, y - h / 2, 0.3, 0.3);
          const q = 3.4; // socket face
          for (const sy of h > 10 ? [-h / 4, h / 4] : [0])
            for (const sx of [-w / 4, w / 4]) B(grp, q, q, 0.2, mat(c1), sx, y + sy - q / 2, 0.65);
          if (timer) {
            B(grp, 8, 12, 4, mat('#eef0f0', { roughness: 0.4 }), 0, y + 7, 2, 0.5);
            Cyl(grp, 3, 3, 0.4, mat('#3b6aa0'), 0, 0, 0, 20).position.set(0, y + 14, 4.1);
            grp.children[grp.children.length - 1].rotation.x = Math.PI / 2;
          }
        },
      ).userData.outlet = true;
    // two holes side by side (owner's photos 2026-12-17): phone under outlet 3, the network box about 14 north
    add(
      '弱電出線盒・電話（050 傳真、114 電話）',
      '約 12 × 7 cm・西牆，插座 3 正下方、離地約 30・之後裝兩個電話孔',
      -196 + cx,
      oN + 376.3 + cy,
      Math.PI / 2,
      grp => {
        B(grp, 12, 7, 0.6, mat('#ece3cf', { roughness: 0.5 }), 0, 30, 0.3, 0.3);
        for (const sx of [-2.5, 2.5]) B(grp, 1.6, 1.6, 0.2, mat('#3a3d42'), sx, 32.7, 0.65);
      },
    );
    add(
      '弱電出線盒・網路（天線線收在盒裡）',
      '約 12 × 7 cm・西牆，電話那個北邊約 14、離地約 30・之後裝一個網路孔',
      -196 + cx,
      oN + 362.3 + cy,
      Math.PI / 2,
      grp => {
        B(grp, 12, 7, 0.6, mat('#ece3cf', { roughness: 0.5 }), 0, 30, 0.3, 0.3);
        B(grp, 1.6, 1.6, 0.2, mat('#3a3d42'), 0, 32.7, 0.65);
      },
    );
    // how the cords run (owner 2026-12-17); points in the house frame, cm
    if (opt3) {
      const cord = (name, size, col, pts, flat) => {
        // flat: the way to the plates turned flat
        const grp = new THREE.Group(),
          m = mat(col, { roughness: 0.5 }); // hidden behind cabinets like anything else (owner 2026-12-17): fade a cabinet to see in
        const tube = (to, pts) => {
          const path = new THREE.CurvePath();
          for (let i = 1; i < pts.length; i++)
            path.add(new THREE.LineCurve3(new THREE.Vector3(...pts[i - 1]), new THREE.Vector3(...pts[i])));
          P(to, new THREE.TubeGeometry(path, pts.length * 16, 0.5, 8, false), m, 0, 0, 0);
        };
        tube(flat ? nicheSet(grp, 'up') : grp, pts);
        if (flat) tube(nicheSet(grp, 'flat'), flat);
        grp.userData = { name, size, cord: true, pts };
        if (v4) V4_CORDS.set(name, { size, col, pts, flat }); // the detail pages draw the same cords
        grp.traverse(o => (o.userData.pick = grp));
        g.add(grp);
      };
      const hy = v4 ? 27.5 : 40.5, // the cable hole at the top of bay 3's back panel
        oy = v4 ? 31 : 33.5, // outlets 7 and 16
        lo = v4 ? 20.9 : 21.9, // along the floor of the channels, through the notches at the wall edge of the tall cabinet's sides
        lr = 20.6, // the outlet cord to 16 and 7 runs just under the network cord, so it climbs to the outlets under it
        lo2 = v4 ? 24.1 : 23.4, // the Wi-Fi unit's cord above the wall-to-modem one: two separate cords (owner 2026-12-24)
        lw = -194.7, // the tall cabinet's channel (3 deep behind its back panel): two lanes, by the wall and by the panel
        lb = -193.3,
        zN = -31.8; // just inside the tall cabinet's north side
      if (v4)
        cord('電源線（基座）：插座 7 → 掃地機器人基座', '插座 7 → 懸空矮櫃底板靠牆的缺口 → 沿牆腳往南 → 基座・約 2 m', '#d93025', [
          [-194.5, 28, 221],
          [-194.5, 1, 221],
          [-194.5, 1, 395],
        ]);
      cord(
        '網路線（藍）',
        v4
          ? '牆上網路孔 → 高櫃背板後面的線槽 → 高櫃南側板靠牆的缺口 → 展示格下櫃後面的通道 → 懸空矮櫃北側板靠牆的缺口 → 沿第 4、3 格下層的牆 → 交換器'
          : '牆上網路孔 → 高櫃背板後面的線槽 → 高櫃南側板靠牆的缺口 → 展示格下櫃後面的通道 → 第 4 格的小線槽 → 第 2、3 格後面的通道 → 第 3 格背板上緣的孔 → 交換器',
        '#1f7ae0',
        v4
          ? [
              [-194.9, 33.5, 28.8],
              [lw, 30, 28.8],
              [lw, lo, 32],
              [lw, lo, 80],
              [-195.45, 26, 93], // along the bare wall of the lower tier, behind the partitions
              [-195.45, 26, 176],
              [-193.5, 25.6, 179], // off the wall in front of outlet 16, under its plugs
              [-193.5, 25.6, 192.5],
              [-182, 27, 192.5],
            ]
          : [
              [-194.9, 33.5, 28.8],
              [lw, 30, 28.8],
              [lw, lo, 32],
              [lw, lo, 158],
              [lw, hy, 163],
              [lw, hy, 195],
              [-186, hy, 195],
              [-180, 21, 188],
            ],
      );
      // the modem's switch up to the Wi-Fi unit in the display column (owner 2026-12-23): the same way back, then up the tall cabinet's channel
      const toLan = t => {
        const [y, d] = niche15(t, 1),
          x = d - 196;
        return [
          ...(v4
            ? [
                [-182, 28.6, 190.5],
                [-192, 25.6, 190.5],
                [-192, 25.6, 179],
                [-195.45, 27.4, 176],
                [-195.45, 27.4, 93],
              ]
            : [
                [-180, 22.6, 186],
                [-186, hy + 1.4, 193.4],
                [lw, hy + 1.4, 193.4],
                [lw, hy + 1.4, 161.8],
                [lw, lo2, 156.8],
              ]),
          [lw, lo2, 80],
          [lw, lo2, 36.4],
          [lb, 26, 35.8], // up between the two low-voltage plates, behind the inspection opening
          [lb, 168, 35.8],
          [lb, 168, 48.7],
          [x, 168, 48.7],
          [x, y, 48.7],
          [x, y, 56.5],
          [x + (t === 'up' ? 3 : 0), y - 1, 57.5], // the short cord, clear of the socket
          [x + (t === 'up' ? 3 : 0), 156, 59],
          [-184, 156, 66],
          [-181.5, 157.5, 70],
        ];
      };
      cord(
        '網路線（淺藍）：交換器 → Wi-Fi 機',
        (v4
          ? '懸空矮櫃第 3 格的交換器 → 沿第 3、4 格下層的牆 → 矮櫃北側板靠牆的缺口'
          : '懸空矮櫃第 3 格的交換器 → 背板上緣的孔 → 矮櫃後面的通道') +
          ' → 展示格下櫃後面的通道 → 高櫃南側板靠牆的缺口 → 高櫃背板後面的線槽往上 → 背板 ø2.5 孔 → 插座 15 面板上的網路插座 → 短網路線 → Wi-Fi 機',
        '#4fc3f7',
        toLan('up'),
        toLan('flat'),
      );
      cord(
        '電話線 114（紫）',
        '牆上電話孔 → 高櫃背板後面的線槽往北 → 高櫃北側板最下面靠牆的缺口 → 貼西牆沿地板從隔間櫃靠牆角落的缺口穿到辦公室 → 沿隔間櫃背板下緣往東 → 兩張桌子中間的電話',
        '#8e44ad',
        [
          [-194.9, 33.5, 42.8],
          [lb, 30, 42.8],
          [lb, 9.8, 42.8],
          [lb, 9.8, -35.4],
          [-194, 9.8, -35.4],
          [-194, 1.2, -35.4],
          [-194, 1.2, -71],
          [-193.5, 1, -72],
          [-73, 1, -72],
          [-73, 1, -80],
          [-73, 73, -80],
          [-73, 74.5, -95],
        ],
      );
      cord(
        '傳真線 050（橘）',
        '牆上電話孔 → 高櫃背板後面的線槽往北 → 高櫃北側板最下面靠牆的缺口 → 從隔間櫃靠牆角落的缺口穿到辦公室 → 沿西牆牆腳往北 → 影印機',
        '#e67e22',
        [
          [-194.9, 33.5, 41.2],
          [lb, 30, 41.2],
          [lb, 11.6, 41.2],
          [lb, 11.6, -35.4],
          [-195.2, 11.6, -35.4],
          [-195.2, 1.2, -35.4],
          [-195.2, 1.2, -71],
          [-195.2, 1, -72],
          [-195.2, 1, -290],
          [-178, 1, -290],
          [-176, 10, -290],
        ],
      );
      const red = '#d63031';
      const to915 = t => {
          const [[y9, d9], [y15, d15]] = [NICHE[9][t], niche15(t, -1)];
          return [
            [-195.2, 118.5, 46],
            [lw, 118.5, 48.7], // the south side board is 49.3..51.1: up beside it, then through it at the outlet
            [lw, y9, 48.7],
            [d9 - 196, y9, 48.7],
            [d9 - 196, y9, 53.4],
            [d9 - 196, y9, 48.7],
            [lw, y9, 48.7],
            [lw, y15 - 2.5, 48.7], // under the network cord
            [d15 - 196, y15 - 2.5, 48.7],
            [d15 - 196, y15, 48.7],
            [d15 - 196, y15, 53.4],
          ];
        },
        to12 = t => {
          const [y, d] = NICHE[12][t];
          return [
            [-195.2, 117.5, 45],
            [lb, 117.5, 48.7],
            [lb, y, 48.7],
            [d - 196, y, 48.7],
            [d - 196, y, 53.4],
          ];
        };
      cord(
        '電源線（紅）：插座 3 → 吊扇開關 9、插座 15',
        '原插座 3 的出線盒 → 高櫃背板後面的線槽、靠南側板往上 → 背板各開一個小孔進櫃 → 吊扇開關 9、插座 15',
        red,
        to915('up'),
        to915('flat'),
      );
      cord(
        '電源線（紅）：插座 3 → 12',
        '原插座 3 的出線盒 → 高櫃背板後面的線槽往下 → 背板開小孔進櫃 → 插座 12',
        red,
        to12('up'),
        to12('flat'),
      );
      cord(
        '電源線（紅）：插座 3 → 11',
        '原插座 3 的出線盒 → 高櫃背板後面的線槽往下 → 高櫃南側板靠牆的缺口 → 展示格下櫃後面的通道 → 穿背板進下櫃 → 插座 11',
        red,
        [
          [-195.2, 116.5, 44],
          [lb, 116.5, 48],
          ...(v4
            ? [
                [lb, 61.5, 48], // straight across through its own notch in the tall cabinet's south side (owner 2026-12-24)
                [lb, 61.5, 91],
                [-182, 61.5, 93],
              ]
            : [
                [lb, 23, 48],
                [lb, 23, 90],
                [lb, 50, 93],
                [-182, 55, 93],
              ]),
          [-179.5, v4 ? 62.3 : 57.3, 94.6],
        ],
      );
      if (!v4)
        // 方案 4: 7 and 16 are in the wall, wired by the electrician (owner 2026-12-17)
        cord(
          '電源線（紅）：插座 3 → 16 → 7' + (v4 ? '' : ' → 8'),
          '原插座 3 的出線盒 → 高櫃背板後面的線槽往下 → 高櫃南側板靠牆的缺口 → 展示格下櫃後面的通道 → 第 4 格的小線槽 → 第 2、3 格後面的通道 → 插座 16、7 的背面' +
            (v4 ? '' : ' → 通道南端穿進第 1 格 → 插座 8'),
          red,
          [
            [-195.2, 115.5, 43],
            [lb, 115.5, 46],
            [lb, lr, 46],
            [lb, lr, 172],
            [-192.4, oy, 177.3],
            [-192.4, oy, 232],
            ...(v4
              ? []
              : [
                  [-192.4, oy, 300],
                  [-186, oy, 312],
                  [-179.5, 34.3, 313.5],
                ]),
          ],
        );
      cord(
        '電源線（紅）：插座 3 → 10',
        '原插座 3 的出線盒 → 高櫃背板後面的線槽往北 → 背板開小孔進櫃 → 高櫃北側板開孔 → 插座 10（面板朝北，在轉角格裡）',
        red,
        [
          [-195.2, 119.5, 40],
          [lw, 110, 38],
          [lw, 110, zN],
          [lw, 94.5, zN],
          [-186.5, 94.5, zN],
          [-186.5, 94.5, -34.2],
        ],
      );
      cord(
        '燈線（黃）：隔間櫃線條燈 → 插座 10',
        '檯面底下的凹槽 → 凹槽西端的檯面缺口往上 → 在檯面上貼著高櫃側板往西 → 插座 10',
        '#e0a800',
        [
          [-159.6, 85.1, -35.2],
          [-162.4, 85.1, -35.2],
          [-162.4, 87.6, -35.2],
          [-183.5, 87.6, -35.2],
          [-183.5, 94.5, -35.2], // the plug, in the east socket
        ],
      );
    }
  }
  // the white post where the living room's plastered east wall meets the garage's
  add('牆面交界突起（白色凸條）', '約 9 寬 × 凸出 4 cm・地面到大樑下', cx, cy + SOUTH_ADD, 0, grp =>
    B(grp, 6.5, 284, 8.5, mat('#ebe6dc', { roughness: 0.7 }), 195.25, 0, 381.75),
  ).userData.post = true;
  // Stair hall, bathroom and archway (owner's photos): same in every version
  const bath = mine.find(r => r.floor === 'tile_1142');
  if (bath) {
    const bW = Math.min(...bath.pts.map(p => p[0])),
      bN = Math.min(...bath.pts.map(p => p[1])),
      bS = Math.max(...bath.pts.map(p => p[1]));
    const E = Math.max(...xs),
      bE = bW + 256,
      xF = bW + 306; // bE: bathroom door wall; xF: first riser of the stair, in the hall
    // U stair over the bathroom
    const kS = Math.max(...kitchen.pts.map(p => p[1])) + 5 - bN; // hall face of the kitchen wall
    const S = { R: 390 / 24, T: 20, n: 11, zA0: kS + 0.2, zA1: 105, zB0: 117, zB1: bS - 5.2 - bN, xW: bW + 5 - xF, free: 50 };
    add(
      '樓梯（U 型・磨石子）',
      `寬 ${Math.round(S.zB1 - S.zA0)} × 長 ${Math.round(-S.xW)} cm・上到 390 cm`,
      xF,
      bN,
      0,
      grp => uStair(grp, S),
      'wall',
    );
    // archway from the living room into the stair hall, with the noren curtain
    const aY = bS - 4,
      L = E - bE,
      o0 = L - 92,
      o1 = L - 12;
    add(
      '拱門（木框）',
      `開口 ${o1 - o0} × ${205 + (o1 - o0) / 2} cm`,
      bE,
      aY,
      0,
      grp => {
        archway(grp, L, o0, o1, 205, 290, 12);
        addCap(grp, o0 - 3, 12, (o0 - 3) / 2, 0);
        addCap(grp, L - o1 - 3, 12, (L + o1 + 3) / 2, 0);
      },
      'wall',
    );
    const noren = add('門簾', `${o1 - o0} × 82 cm`, bE + (o0 + o1) / 2, aY, 0, grp => norenCurtain(grp, o1 - o0, 163, 245)); // the real one (photo): hem about 163 off the floor
    // white tiles on the bathroom walls
    const bd = openings.find(o => o.role === 'bath'),
      bw = openings.find(o => o.c === 2 && Math.abs(o.y - bN) < 8 && o.x < bE);
    add(
      '牆磚・廁所',
      '20 × 25 cm 白磁磚',
      xF,
      bN,
      0,
      grp =>
        bathTiles(grp, S, {
          xE: -54,
          zN: kS,
          zS: bS - 5 - bN,
          door: [bd.y - 35 - bN, bd.y + 35 - bN, bd.z + bd.h],
          win: bw && [bw.x - bw.w / 2 - xF, bw.x + bw.w / 2 - xF, bw.z],
        }),
      'wall',
    );
  }
  // Ceilings face down only
  const X0 = Math.min(...xs) - cx,
    X1 = Math.max(...xs) - cx,
    gz = garage.walls[0].a[1] - cy,
    zW = (front.a[0] < front.b[0] ? front.a[1] : front.b[1]) - cy,
    zE = (front.a[0] < front.b[0] ? front.b[1] : front.a[1]) - cy;
  const lid = (pts, y, hole) => {
    const sh = new THREE.Shape(pts.map(p => new THREE.Vector2(...p)));
    if (hole) sh.holes.push(new THREE.Path(hole.map(p => new THREE.Vector2(...p))));
    const c = new THREE.Mesh(new THREE.ShapeGeometry(sh), WALL_M.ceiling());
    c.rotation.x = Math.PI / 2;
    c.position.y = y;
    c.castShadow = true;
    g.add(c);
  };
  const hallZ = Math.max(...bathRoom.pts.map(p => p[1])) - 4 - cy,
    kN = Math.min(...kitchen.pts.map(p => p[1])) + 5 - cy,
    kS2 = Math.max(...kitchen.pts.map(p => p[1])) - 5 - cy;
  lid(
    [
      [X0, hallZ],
      [X1, hallZ],
      [X1, gz - 76 + tiltZ(X1)],
      [X0, gz - 76 + tiltZ(X0)],
    ],
    TRAY.y[0],
    TRAY_OUT(),
  );
  lid(
    [
      [X0, gz + tiltZ(X0)],
      [X1, gz + tiltZ(X1)],
      [X1, zE],
      [X0, zW],
    ],
    329.5,
  );
  lid(
    [
      [X0, kN],
      [X1, kN],
      [X1, kS2],
      [X0, kS2],
    ],
    389,
  );
  const solid = (w, h, d, x, y, z, name) => {
    const q = new THREE.Group();
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), WALL_M.ceiling());
    m.position.set(x, y + h / 2, z);
    m.castShadow = m.receiveShadow = true;
    q.add(m);
    structure(q, name, `${Math.round(d)} × ${h} cm`);
    g.add(q);
  };
  {
    const q = new THREE.Group();
    livingTray(q, gz - 76);
    structure(q, '客廳天花板（兩層跌級・壓花板・花玻璃）', '照片估的：平頂 289.5、跌級 298／306');
    q.userData.high = true;
    g.add(q);
    const s = new THREE.Group(),
      t = new THREE.Group();
    shutterBox(t, X1 - X0 - 10, gz - 76, gz + 8, 284, 330);
    tilted(s, t);
    structure(s, '包起來的鐵捲門箱（原本的大門）', `深 84 × 高 46 cm，西端斜面；整條線西端比東端偏南約 ${JUNCTION_W} cm（屋主實量推算）`);
    g.add(s);
  }
  // west wall: crack where the old house meets the garage (photos 4, 7)
  add('牆面裂縫（西牆，新舊牆交界）', '地面到鐵捲門箱下・離車庫大門 359（實量）', cx, cy, 0, grp => {
    B(grp, 0.3, 271, 0.5, mat('#9a9286', { roughness: 1 }), -196.15, 13, gz + JUNCTION_W + 0.25);
  }).userData.post = true;
  solid(X1 - X0 - 10, 45, 42, 0, 344.5, kS2 - 21, '大樑・廚房');
  const here = (name, size, f, kind) => add(name, size, cx, cy, 0, f, kind);
  const ceilLamps = () =>
    (here('吊扇、日光燈、三燈吸頂燈', '', b => {
      ceilingFan(b, 0, 20, TRAY.y[2]);
      tubeLight(b, 0, -130, TRAY.y[2]);
      bulbLight(b, 0, 140, TRAY.y[2]);
    }).userData.high = true); // the lamps on the ceiling today: 方案 3 keeps them (owner 2026-12-10)
  {
    const tm = bathLike('kitTile', '#e6e6e3', '#77716a', 20, 25),
      L = X1 - 5,
      holesOf = z =>
        openings
          .filter(o => Math.abs(o.y - cy - z) < 14 && Math.abs(o.x - cx) < 200)
          .map(o => [o.x - cx - o.w / 2, o.x - cx + o.w / 2, o.z < 13 ? 0 : o.z, o.z + o.h]);
    here(
      '牆磚・廚房',
      '20 × 25 cm 白磁磚',
      q => {
        tiledFace(q, tm, -L, L, 389, holesOf(kN - 5), (m, u, y) => m.position.set(u, y, kN + 0.4));
        tiledFace(q, tm, -L, L, 345, holesOf(kS2 + 5), (m, u, y) => m.position.set(u, y, kS2 - 0.4));
        for (const s of [-1, 1])
          tiledFace(q, tm, kN, kS2, 389, [], (m, u, y) => {
            m.position.set(s * (L - 0.4), y, u);
            m.rotation.y = -Math.PI / 2;
          });
      },
      'wall',
    );
    realKitchen(
      (name, size, f, high) => {
        const q = here('廚房・' + name, size, f);
        if (high) q.userData.high = true;
      },
      -L,
      L,
      kN,
      kS2,
    );
    const out = X1 + 6,
      lane = here('巷子側花台與盆栽', '', q => laneGarden(q, out));
    lane.userData.garden = true;
    const street = here('門口與巷子路面', '', q => {
      const pl = (w, d, x, z, m) => {
        const geo = new THREE.PlaneGeometry(w, d),
          uv = geo.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w, uv.getY(i) * d);
        const e = P(q, geo, m, x, 0.08, z);
        e.rotation.x = -Math.PI / 2;
      };
      {
        const zAt = x => zE + ((zW - zE) * (X1 - x)) / (X1 - X0),
          far = (zE + zW) / 2 + 350,
          sh = new THREE.Shape(
            [
              [-300, -zAt(-300)],
              [260, -zAt(260)],
              [260, -far],
              [-300, -far],
            ].map(([x, y]) => new THREE.Vector2(x, y)),
          ); // the apron starts at the slanted garage front
        const geo = new THREE.ShapeGeometry(sh);
        const e = P(q, geo, RM.concrete(), 0, 0.08, 0);
        e.rotation.x = -Math.PI / 2;
      }
      pl(330, 1960, out + 260, 120, RM.asphalt());
      pl(95, zW - 52, out + 47.5, (zW + 652) / 2, RM.concrete());
    });
    street.userData.garden = true;
    for (const [z, hose] of [
      [270 + eWin, 0], // beside the south window
      [14, 60],
    ])
      add(
        '冷氣室外機',
        '84 × 34 × 62 cm',
        out + cx,
        z + cy,
        Math.PI / 2,
        b => {
          const q = new THREE.Group();
          q.position.y = 216;
          acUnit(q, hose);
          b.add(q);
        },
        'wall',
      ).userData.high = true;
  }
  here('車庫日光燈', '', q => {
    B(q, 12, 4, 130, '#e9e7e0', 0, 324, (gz + zE) / 2 + 20);
    const t = Cyl(q, 1.6, 1.6, 122, mat('#ffffff', { emissive: '#fffdf2', emissiveIntensity: 0.9 }), 0, 0, 0, 10);
    t.rotation.x = Math.PI / 2;
    t.position.set(0, 321, (gz + zE) / 2 + 20);
  }).userData.high = true;
  const red = q => {
    const from = mat('#4a4e54', { roughness: 0.32, metalness: 0.45 }),
      to = mat('#a81d27', { roughness: 0.3, metalness: 0.15 });
    q.traverse(o => {
      if (o.material === from) o.material = to;
    });
  };
  for (const c of g.children) if (c.userData.name === '機車' && /^76/.test(c.userData.size)) red(c);
  add(
    '機車（白天停在門口）',
    '76 × 204 × 108 cm',
    -112 + cx,
    zW + 80 + cy,
    Math.PI / 2,
    b => {
      scooter(b, 76, 204, 108);
      red(b);
    },
    undefined,
    true,
  ); // zW already carries the added length
  if (bath) {
    const bW = Math.min(...bath.pts.map(p => p[0])),
      bN = Math.min(...bath.pts.map(p => p[1]));
    add('廁所小物（藤圈花盆、垃圾桶）', '', bW + 306, bN, 0, q => {
      const a = -299,
        t = P(q, new THREE.TorusGeometry(15, 1.4, 8, 30), '#6d4526', a, 138, 180);
      t.rotation.y = Math.PI / 2;
      const u = P(q, new THREE.TorusGeometry(11, 0.8, 8, 26), '#8a5a34', a, 138, 180);
      u.rotation.y = Math.PI / 2;
      Cyl(q, 6, 4.6, 9, '#8a5a34', a + 6, 126, 180, 16);
      bush(q, a + 7, 134, 180, 15, 13, ['#5e9a44', '#3f7431'], 0, 9);
      Cyl(q, 10, 8, 24, '#b3202a', -284, 0, 208, 18);
      B(q, 22, 13, 13, '#e6bd3a', -262, 96, 212, 1);
    });
    if (v === 0) {
      add('廁所雜物（衛生紙、椅凳、掃把）', '', bW + 306, bN, 0, bathThings);
      add('除濕機', '36 × 26 × 60 cm', bW + 306 - 24, bN + 142, 0, q => {
        B(q, 36, 58, 26, '#cfd4d8', 0, 2, 0, 4);
        B(q, 30, 24, 0.8, '#bcc3c8', 0, 24, 13);
        for (let k = 0; k < 9; k++) B(q, 28, 0.8, 0.6, '#98a0a6', 0, 27 + k * 2.3, 13.5);
      });
      add('扶手上的衣服', '', bW + 306, bN + 103, 0, q => {
        for (const [x, y, z, w, h, d, c, r] of [
          [0, 92, 0, 34, 14, 30, '#23262c', 0.1],
          [-12, 48, 12, 14, 56, 7, '#24262b', -0.05],
          [10, 60, 12, 16, 42, 7, '#9db3cf', 0.06],
          [14, 70, -4, 8, 34, 18, '#a31f30', 0],
          [-4, 66, 15, 14, 38, 6, '#ece9e2', 0.03],
          [2, 100, -8, 26, 10, 20, '#cfc6b4', -0.1],
        ])
          B(q, w, h, d, mat(c, { roughness: 1 }), x, y - 8, z, 3).rotation.z = r;
      });
    }
  }
  if (v === 0) {
    // what is really standing around today
    add('車庫雜物（紙箱、紙袋、工具箱、影印紙）', '沿牆約 4.4 公尺', cx, cy + SOUTH_ADD, 0, q => garageClutter(q, X0 + 5));
    add('黑色鞋架（安全帽）', '68 × 32 × 92 cm', 176 + cx, 660 + cy, -Math.PI / 2, shoeRack);
    add('大陶甕', '', 122 + cx, 404 + cy, 0, wallJars);
    add('黑色拱形鐵架', '38 × 22 × 119 cm', 182 + cx, 396 + cy, -Math.PI / 2, archShelf);
    for (const c of g.children) {
      const n = c.userData.name || '',
        west = c.position.x < -100,
        dz = [
          [/^實木書桌/, 29],
          [/^電腦螢幕（Dell）/, 24],
          [/^(黑色皮沙發（[三二]人座|古典木茶几)/, 20],
          [/^桌子$/, west ? 20 : 0],
          [/^櫃子$/, west ? 2 : 0],
          [/^辦公椅$/, -40],
        ].find(r => r[0].test(n));
      if (dz) c.position.z += dz[1];
    } // Planner 5D positions put right against the taped outlets (sofa photo 2026-12-09)
    here('家裡的裝飾品（電視櫃、玻璃櫃、茶几、邊櫃上）', '', decorExisting);
    add('櫃上擺飾（工程帽公仔、葫蘆瓶）', '', 176 + cx, 322 + cy, 0, b => {
      const q = new THREE.Group();
      q.position.y = 102;
      figurines(q);
      b.add(q);
    });
    add(
      '廟會紅布條與燈籠',
      '',
      -20 + cx,
      gz + 9 + tiltZ(-20) + cy,
      SHUTTER_TILT,
      b => {
        const q = new THREE.Group();
        q.position.y = 302;
        banner(q);
        b.add(q);
      },
      undefined,
      true,
    ).userData.high = true;
    here('天花板喇叭（兩支，花玻璃旁）', '', b => {
      for (const x of [-172, 172]) ceilSpeaker(b, x, gz - 94, TRAY.y[0]);
    }).userData.high = true;
    ceilLamps();
    add('電風扇', '', -178 + cx, -196 + cy, 0.9, b => {
      Cyl(b, 11, 12, 3, '#e6e3da', 0, 0, 0, 22);
      const c = Cyl(b, 12, 12, 16, '#e6e3da', 0, 0, 0, 26);
      c.rotation.x = Math.PI / 2;
      c.position.set(0, 24, 0);
      const f = Cyl(b, 10, 10, 1, '#4a4c4e', 0, 0, 0, 24);
      f.rotation.x = Math.PI / 2;
      f.position.set(0, 24, 8.4);
      B(b, 4, 12, 4, '#e6e3da', 0, 2, -2);
    });
  }
  for (const c of g.children)
    if (c.userData.kind === 'wall')
      c.traverse(o => {
        o.userData.pick = c;
      });
  // boards that make up one wall shelf
  const groupAs = (id, name, test) => {
    for (const c of g.children) if (c.userData.startHidden && test(c.userData.name)) c.userData.hideGroup = { id, name };
  };
  if (v === 1) {
    groupAs('L', '原 L 櫃整組', n => !/小升降茶几|層板變窄/.test(n));
    groupAs('P', '層板放不下的植物', n => /層板變窄/.test(n));
  }
  const boards = g.children.filter(c => c.userData.en === 'Wall-mounted' && c.children.some(m => m.children.length)); // skip pieces merged into others (empty)
  boards.forEach((b, i) => {
    b.userData.groupId = `shelf${v}-${i}`;
  });
  for (const b of boards)
    for (const o of boards)
      if (
        o !== b &&
        o.userData.groupId !== b.userData.groupId &&
        Math.hypot(o.position.x - b.position.x, o.position.z - b.position.z) < 20
      ) {
        const from = o.userData.groupId;
        for (const q of boards) if (q.userData.groupId === from) q.userData.groupId = b.userData.groupId;
      }
  if (v === 0) {
    // today's layout with the black sofas at their measured widths
    for (const c of g.children) {
      const n = c.userData.name || '';
      if (n.startsWith('黑色皮沙發（二人座')) c.position.x += 20.5;
      if (n.startsWith('黑色皮沙發（三人座')) c.position.z -= 5.5;
    }
  }
  if (opt3) {
    const at = (name, size, X, Z, rot, build) => add(name, size, X + cx, Z + cy, rot, build),
      up = (y, f) => b => {
        const q = new THREE.Group();
        q.position.y = y;
        f(q);
        b.add(q);
      };
    if (!v4)
      at(
        '玄關隔屏（木條格柵＋植栽，下面兩層鞋櫃）',
        '112 × 28 × 213 cm・東端頂外套櫃・跟外套櫃等高、鞋櫃接成 L・長度照文公尺（富貴）',
        80,
        400.1,
        0,
        b => d3DowelScreen(b, 112, COAT.H, true),
      );
    if (!v4) at('花槽下鞋櫃門（隱藏可看裡面）', '55 × 41 cm × 2 片', 80, 400.1, 0, b => d3PlanterDoors(b, 110));
    const W90 = Math.PI / 2;
    [
      [
        '系統櫃・隔間（錯落階梯）',
        `${SD.L} × ${SD.D} cm・書架 219／186／153／120・檯面 ${TVL.low} cm`,
        DIV.L / 2 - 196,
        -49,
        0,
        b => d3Divider(b, [4, 3, 2, 1], { staggered: true }),
      ],
      [
        '系統櫃・隔間（4-3-2，下方ㄇ字塞鋼琴）',
        '284 × 35 cm（同其他隔間櫃）・開口寬 161 × 高 133・上面三格各約 26・鋼琴往客廳凸出約 36',
        -54,
        -49,
        0,
        b => d3Divider(b, [4, 3, 2], { x: [-107, 54], deep: 35, piano: 131, L: 284, cw: 39 }),
      ],
      [
        '系統櫃・電視牆（高櫃 85.3＋矮櫃 219）',
        '高 253・總長 347・高櫃 85.3 寬・展示格 42.7・懸空矮櫃 219・鋼琴塞隔間時：靠隔間那扇下門固定，下層兩格內部打通從另一扇門伸手拿',
        -178,
        168,
        W90,
        b => d3TvWall(b, 'mid'),
      ],
      [
        '系統櫃・外套櫃＋穿鞋椅（掛畫版）',
        '高櫃 105 × 60 × 213 cm・朝客廳那面是整片側板，掛鶴衝天，不挖凹格',
        166,
        540.3,
        -W90,
        b => d3Entry(b, COAT_NI_FLAT),
      ],
      [
        '系統櫃・外套櫃＋穿鞋椅門片（掛畫版・隱藏可看裡面）',
        '衣櫃 105 × 213 cm・下方矮櫃 4 片各 37（安全帽格同寬）・整座 254.3 長',
        166,
        540.3,
        -W90,
        b => d3CoatDoors(b, COAT_NI_FLAT),
      ],
      [
        '系統櫃・電視櫃 ver2（方案 4：矮櫃南端圓角、中間兩扇門上緣下彎）',
        '高 253・總長 347・高櫃 85.3 寬・展示格 42.7・懸空矮櫃 219，南端圓角 R13・細節見 #tv_ver2',
        -178,
        168,
        W90,
        b => d3TvWall(b, 'mid', 13.1),
      ],
      [
        '系統櫃・外套櫃＋玄關隔屏（方案 4 試做）',
        '外套櫃 254.3 長・隔屏 112 × 27、平層板三層、木條卡在檯面缺口・細節見 #coat_testing',
        166,
        540.3,
        -W90,
        b => {
          const m = coatTestDetail(true);
          b.add(m.group, m.stuff);
        },
      ],
    ]
      .filter(p => /方案 4/.test(p[0]) === v4 || !/^系統櫃・(電視|外套櫃)/.test(p[0]))
      .forEach(p => at(...p));
    {
      // the tool wall: the tall cabinet's north face on 448, the run and the tool wall south of it
      const { W } = TALL2,
        c = 448 + W / 2,
        r = 448 + W + RUN2.W / 2,
        xd = tallXd(),
        ow = c - oldWoodFront() + OLD_WOOD.D / 2,
        out = +(448 - (ow - OLD_WOOD.D / 2)).toFixed(1),
        n0 = g.children.length;
      for (const q of [
        [
          '系統櫃・工具高櫃（下層施工圖＋實木櫃，上四門）',
          `${W} × 85 × 253 cm・正面上下都是 ${W / 2}｜${W / 2}・下層 106 cm 高・下層左格放施工圖（內寬約 ${(-xd - 0.9 + W / 2 - 1.8).toFixed(1)}）・朝客廳那面上段是展示格`,
          -153.5,
          c,
          W90,
          d3TallWood,
        ],
        ['高櫃側面內嵌展示格（階梯格）', '79.6 × 140.9 × 深 18 cm・縮進高櫃上段，不凸出來', -153.5, 448, Math.PI, d3SideBoards],
        [
          '舊實木鞋櫃（業主既有櫃子・沿用，轉 90 度門朝客廳）',
          `平台 82・本體 77 × 46.5 × 105 cm（實量）・${out > 0 ? `往客廳凸出高櫃約 ${out} cm` : '門齊高櫃北面'}`,
          -154.5,
          ow,
          Math.PI,
          oldWoodCabinet,
        ],
        [
          '系統櫃・重機器下櫃（落地、層板可拿掉）',
          '176 × 50 × 86 cm・兩格，每格 0～1 片 25 mm 活動層板（可拿掉）',
          -171,
          r,
          W90,
          d3RunHeavy,
        ],
        ['系統櫃・重機器下櫃門片（隱藏可看裡面）', '176 × 86 cm・4 片，每格一組對開', -171, r, W90, d3RunHeavyDoors],
        ['系統櫃・工具牆', '176 × 33 × 167 cm', -179.5, r, W90, d3PegWall],
        ['系統櫃・工具牆的門（隱藏可看裡面）', '176 × 167 cm・三片長門，兩排細格在最南邊；其他款見右邊的按鈕', -179.5, r, W90, d3PegHinged],
      ])
        at(...q);
      const mine = g.children.slice(n0),
        named = re => mine.find(o => re.test(o.userData.name || ''));
      named(/^系統櫃・工具高櫃/).userData.groupId = named(/^高櫃側面內嵌展示格/).userData.groupId = 'tallWood';
      named(/^高櫃側面內嵌展示格/).userData.fixedIn = true;
      for (const o of mine) if (/^系統櫃・工具牆的門/.test(o.userData.name)) o.userData.groupId = 'pegDoors';
    }
    if (v4)
      at(
        '掃地機器人基座（Roomba Plus 405，考慮中）',
        '基座 31.5 × 45 × 47.2 cm・機器人 35.1 × 35.7 × 10.6 cm・水箱往上提・離電視矮櫃約 70',
        -172.5,
        360, // stands at 405: at() adds 45 south of the TV wall
        W90,
        robotDock,
      ); // room of 50 each side and 120 in front (owner's guide)
    at('龜背芋', '盆 42 cm', 162, 666, 0, d3Monstera); // alone in the corner between the bench end and the front (2026-12-08)
    at('傘桶', '22 × 46 cm', 108, 672, 0, d3UmbrellaStand).userData.startHidden = true; // taken out for now (owner 2026-12-14); kept in the hidden list, west of the bench end
    at('布沙發', '220 × 92 × 93 cm', 147, 175, -Math.PI / 2, b => d3Sofa(b, 220, 92));
    at('單椅', '72 × 74 × 80 cm', 62, 312, Math.PI + 0.35, d3Chair);
    ceilLamps();
    at('立燈', '40 × 152 cm', 171, 318, 0, d3Lamp); // clear of outlet 2's timer
    at('植物（大盆栽）', '55 × 55 × 150 cm', 170, 28, 0, b => plant(b, 55, 55, 148, '#efece6', 9));
    at('升降桌（木紋桌板・媽媽的位置，斜對大門）', '150 × 70 cm・高度可調', 3, -104, 0, b => standDesk(b, 150, 70, 74, 0, true));
    at('升降桌（木紋桌板・媽媽的位置，140 cm）', '140 × 70 cm・高度可調・鋼琴在東牆時', -2, -104, 0, b =>
      standDesk(b, 140, 70, 74, 0, true),
    );
    at('升降桌（木紋桌板・媽媽的位置，120 cm）', '120 × 70 cm・高度可調・鋼琴靠辦公室西牆時', 56, -104, 0, b =>
      standDesk(b, 120, 70, 74, 0, true),
    );
    at('升降桌（木紋桌板）', '120 × 70 cm・高度可調', -134, -104, 0, b => standDesk(b, 120, 70, 74, 0, true));
    at('辦公椅', '74 × 65 × 118 cm', 38, -174, 0.18, b => officeChair(b, 74, 65, 118, '#46494e', '#26282b'));
    at('辦公椅', '74 × 65 × 118 cm', -132, -174, 0, b => officeChair(b, 74, 65, 118, '#46494e', '#26282b'));
    at(
      '電腦螢幕（放旁邊，不擋大門）',
      '56 cm 螢幕',
      -20,
      -98,
      2.4,
      up(74, q => {
        q.scale.setScalar(0.85);
        deskSetup(q, 98, 24, 63);
      }),
    );
    at(
      '電腦螢幕',
      '56 cm 螢幕',
      -140,
      -94,
      Math.PI,
      up(74, q => {
        q.scale.setScalar(0.85);
        deskSetup(q, 98, 24, 63);
      }),
    );
    at('活動抽屜櫃', '38 × 50 × 56 cm', -22, -102, 0, d3Drawers);
    at('活動抽屜櫃', '38 × 50 × 56 cm', -150, -102, 0, d3Drawers);
    at(
      '大橋黑白掛畫',
      '87 × 3 × 100 cm',
      193.5,
      271 + SOUTH_ADD, // over outlet 2 and its timer, clear of the window
      -Math.PI / 2,
      up(140, q => canvasArt(q, 87, 3, 100)),
    ).userData.high = true;
    for (const c of g.children) if (/^系統櫃・電視牆（/.test(c.userData.name)) c.userData.groupId = 'tvwall3';
    for (const c of g.children) if (/^系統櫃・(隔間|電視)/.test(c.userData.name || '')) walnutWood(c);
    if (v4) houseBoards(g);
    // behind the desks: one of the ready-made cabinets, the same choice in both plans
    for (const id in TB_CABS) {
      const { W, pal } = TB_CABS[id],
        o = at(`辦公櫃 ${parseInt(id)}（${TB_PAL[pal].label}）`, `${W} × 40 × 200 cm`, -196 + W / 2, -320.5, 0, b => tbCabinet(b, id));
      o.userData.office = id;
      Object.assign(o.userData, { pianoDx: { study: 89, north: -60 }, pianoDz: { north: 66.5 }, pianoRy: { north: Math.PI / 2 } }); // D: east of the copier, up to the archway; F: turned onto the west wall
      if (id !== '12') {
        o.userData.startHidden = true;
        o.userData.hideGroup = OFFICE_GROUP;
      }
    }
    // the mirror and clock on the west wall by the entrance
    for (const c of g.children)
      if (/^長圓鏡|^透明壓克力掛鐘/.test(c.userData.name || '')) {
        c.position.z -= 25;
        c.position.x += 2;
      }
    for (const c of g.children) if (/^電視(矮櫃|$|櫃擺飾)/.test(c.userData.name || '')) c.userData.groupId = 'tv3';
    // pm: the piano arrangements in which a piece stands in the room
    const plan = o => {
      if (!planFits(o.userData, DEF3.piano, DEF3.sofa)) {
        o.userData.startHidden = true;
        o.userData.hideGroup = PIANO_GROUP;
      }
      return o;
    };
    const pm = (o, modes) => ((o.userData.pm = modes), plan(o)),
      sm = (o, sofas) => ((o.userData.sm = sofas), plan(o)),
      not = (...m) => PIANOS.filter(k => !m.includes(k));
    pm(
      at(
        '鋼琴（辦公室西牆）',
        '155 × 66 × 131 cm（實測）・背靠西牆・南端靠隔間櫃，北邊是影印機・琴椅推到北段・不彈，留著',
        -161,
        -148,
        Math.PI / 2,
        b => d3PianoPlain(b, 33),
      ),
      ['study'],
    ).userData.piano = 'study';
    pm(at('鋼琴（背靠隔間櫃辦公室那面）', '155 × 66 × 131 cm（實測）・背靠隔間櫃西段・不彈，留著', -116.5, -103, Math.PI, d3PianoPlain), [
      'back',
    ]).userData.piano = 'back';
    pm(at('鋼琴（辦公室北牆）', '155 × 66 × 131 cm（實測）・背靠北牆、琴鍵朝南・東端停在拱門木框前', -27, -298.5, 0, d3PianoPlain), [
      'north',
    ]).userData.piano = 'north';
    pm(
      at('升降桌（木紋桌板・靠西牆）', '120 × 70 cm・高度可調・鋼琴背靠隔間櫃時', -161, -237, -Math.PI / 2, b =>
        standDesk(b, 120, 70, 74, 0, true),
      ),
      ['back'],
    );
    pm(
      at('辦公椅', '74 × 65 × 118 cm', -91, -237, -Math.PI / 2, b => officeChair(b, 74, 65, 118, '#46494e', '#26282b')),
      ['back'],
    );
    pm(
      at(
        '電腦螢幕',
        '56 cm 螢幕',
        -171,
        -237,
        Math.PI / 2,
        up(74, q => {
          q.scale.setScalar(0.85);
          deskSetup(q, 98, 24, 63);
        }),
      ),
      ['back'],
    );
    // the family's own two black leather sofas in an L
    sm(
      at('黑色皮沙發（沿用・三人座）', '203 × 106 × 103 cm（寬為實測）', 143, 155, -Math.PI / 2, b =>
        leatherSofa(b, 203, 106, 103, [
          ['#7d8a72', -0.55],
          ['#e2dccd', 0.5],
        ]),
      ),
      ['black'],
    ).userData.sofa = 'black';
    sm(
      at('黑色皮沙發（沿用・二人座）', '157 × 98 × 99 cm（寬為實測）', 42, 336.8, Math.PI, b =>
        leatherSofa(b, 157, 98, 99, [['#b5674a', 0.45]]),
      ),
      ['black'],
    );
    {
      const o = g.children.find(c => c.userData.name === '黑色皮沙發（沿用・三人座）');
      o.userData.pianoDz = { north: 28, sofa: -12 };
      g.children.find(c => c.userData.name === '黑色皮沙發（沿用・二人座）').userData.pianoDz = { sofa: -37 };
    } // clears the piano's south end; G: both sofas step north for the piano behind the two-seater
    pm(
      at(
        '鋼琴（兩人座沙發後面・靠玄關隔屏）', // 沙發 in the name: add() leaves its z as written
        '155 × 66 × 131 cm（實測）・背靠玄關隔屏和外套櫃側面、東端靠東牆・琴鍵朝沙發・不彈，留著',
        116.5,
        393.5,
        Math.PI,
        d3PianoPlain,
      ),
      ['sofa'],
    ).userData.piano = 'sofa';
    // a white fabric L instead
    sm(at('灰褐色 L 型沙發（布面）', '長邊 312 × 短邊 173 × 深 92 × 高 85 cm・坐 5 人', 191.5, 385.8, 0, d3LSofa), [
      'lshape',
    ]).userData.sofa = 'lshape';
    {
      const o = g.children.find(c => c.userData.name === '升降茶几' && !c.userData.startHidden);
      if (o)
        Object.assign(o.userData, {
          pianoDz: { black: -12, 'north+black': 22, 'north+fabric': 12 },
          pianoDx: { black: -10 },
        });
      const q = g.children.find(c => c.userData.name === '植物（大盆栽）' && !c.userData.startHidden);
      if (q) pm(q, not('north')).userData.pianoDz = { black: -10, lshape: -10, sofa: -12 };
    } // the big plant steps back off the sofa's north arm
    // on the coat cabinet's entry side
    at(
      '掛畫・山水布（沿用）',
      '48 × 54 cm（實測）・黑色上下桿・掛在外套櫃面向大門那側',
      166,
      540.3 + (v4 ? CT.seller.t + 1.25 : COAT.t + 0.15), // flat on the wardrobe's south side (方案 4 has a 1.2 cover panel there)
      0,
      up(126, b => d3ClothScroll(b, 'fuji', 48, 54)),
    ); // fills the 60 cm face; the first thing seen from the front door
    at(
      '掛畫・涵碧樓花（沿用）',
      '26.5 × 36 cm（實測）・金色木框・位置未定',
      166,
      540.3 + (v4 ? CT.seller.t + 2.45 : COAT.t + 1.35),
      0,
      up(132, b => d3Framed(b, 'cosmos', 26.5, 36)),
    ).userData.startHidden = true; // replaced here by the cloth landscape; kept in the hidden list
    // on the coat cabinet's living-room side
    at('掛畫・鶴衝天（沿用・外套櫃側面）', '約 28 × 90 cm・掛在外套櫃面向客廳那側（底 116）', 166, 385.35, Math.PI, up(116, d3Crane));
    pm(at('鋼琴（推進隔間櫃下方開口）', '155 × 66 × 131 cm（實測）・背靠隔間櫃辦公室那面，往客廳凸出', -80.5, -30, 0, d3PianoPlain), [
      'divider',
    ]).userData.piano = 'divider';
    for (const c of g.children)
      if (/^(升降桌|辦公椅|電腦螢幕|活動抽屜櫃)/.test(c.userData.name || '')) {
        c.position.z -= 3;
        if (/^(辦公椅|電腦螢幕|活動抽屜櫃)/.test(c.userData.name) && c.position.x > -70 && !c.userData.pm)
          c.userData.pianoDx = c.userData.name === '辦公椅' ? { study: 58, back: 34, north: 16 } : { study: 48, back: 24, north: 16 };
        if (c.position.x < -70 && !c.userData.pm && /^(升降桌（木紋桌板）|辦公椅|電腦螢幕|活動抽屜櫃)$/.test(c.userData.name)) {
          c.userData.pianoDx = { study: 68, north: 16 };
          pm(c, not('back'));
        } // the west desk: just clear of the piano (D), turned to the west wall (E)
      } // the divider is 35 deep; mom's things follow her 140 desk
    pm(
      g.children.find(c => c.userData.name === '升降桌（木紋桌板・媽媽的位置，斜對大門）'),
      not('study', 'back'),
    ).userData.pianoDx = { north: 16 }; // F: the desks clear the cabinet on the west wall
    pm(
      g.children.find(c => c.userData.name === '升降桌（木紋桌板・媽媽的位置，140 cm）'),
      ['back'],
    ).userData.pianoDx = { back: 34 };
    pm(
      g.children.find(c => c.userData.name === '升降桌（木紋桌板・媽媽的位置，120 cm）'),
      ['study'],
    ); // D: west end where the 140 was, 80 cm to the east wall
    {
      const o = g.children.find(c => c.userData.name === '多功能影印機');
      if (o) {
        o.rotation.y += Math.PI / 2; // faces east, beside the office cabinet: mom's chair gets the room (owner 2026-12-09)
        o.position.x -= 16.5;
        o.position.z -= 4.5;
        Object.assign(o.userData, {
          pianoDx: { study: -160.5, north: 152.5 },
          pianoDz: { study: 0.5, north: 346.5, 'north+lshape': -4 },
          pianoRy: { north: -Math.PI },
        });
      }
    } // D: in the north-west corner, trays facing east; F: on the living room's east wall between the windows, north of the sofa
    {
      const o = g.children.find(c => c.userData.name === '心經書法');
      if (o) pm(o, ['study', 'back']).userData.pianoDz = { study: 36.5 - NORTH3, back: -43.5 };
    } // over the piano (D) or the west-wall desk (E)
    pm(
      at(
        '電話',
        '約 18 × 22 cm・放在兩張辦公桌中間（屋主 2026-12-09）・電話線從隔間櫃踢腳板的缺口過來',
        -73,
        -98,
        Math.PI,
        up(74, b => {
          B(b, 18, 3.5, 21, '#2a2c30', 0, 0, 0, 1);
          B(b, 5, 3, 20, '#1b1c1f', -5.5, 3.5, 0, 1.4); // handset
          B(b, 8, 0.4, 9, '#8d9196', 3, 3.5, 3);
          B(b, 8, 2.5, 4, '#3b4a45', 3, 3.5, -6);
        }),
      ),
      not('study', 'back'),
    ).userData.pianoDx = { north: 16 }; // follows mom's desk
    for (const c of g.children) {
      if (/^系統櫃・隔間（/.test(c.userData.name || '')) pm(c, /塞鋼琴/.test(c.userData.name) ? ['divider'] : not('divider'));
    } // the step choice applies when the piano is not in the divider
    sm(
      g.children.find(c => c.userData.name === '布沙發' && !c.userData.startHidden),
      ['fabric'],
    ).userData.sofa = 'fabric';
    g.children.find(c => c.userData.sofa === 'fabric').userData.pianoDz = { north: 12 }; // clears the copier (F)
    for (const [n, sofas] of [
      ['單椅', ['fabric']],
      ['立燈', ['fabric', 'black']],
    ])
      sm(
        g.children.find(c => c.userData.name === n && !c.userData.startHidden),
        sofas,
      ); // the lamp lights the corner between the two black sofas
    for (const c of g.children) {
      const u = c.userData;
      if (!u.pm && !u.sm && !u.office) continue;
      const show = (!u.office || u.office === DEF3.office) && planFits(u, DEF3.piano, DEF3.sofa);
      if (show) {
        delete u.startHidden;
        delete u.hideGroup;
      } else {
        u.startHidden = true;
        u.hideGroup = choiceGroup(c);
      }
    }
    for (const c of g.children)
      if (
        /^(系統櫃・(隔間|電視[牆櫃])|插座 ([789]|1[0-6])（|吊扇開關 9（|升降桌|電話$|辦公椅$|電腦螢幕|活動抽屜櫃|鋼琴（(辦公室西牆|背靠隔間櫃|推進隔間櫃))/.test(
          c.userData.name || '',
        ) &&
        !((c.userData.pm || []).join() === 'back' && /^(升降桌（木紋桌板・靠西牆）|辦公椅|電腦螢幕)$/.test(c.userData.name)) // E's west-wall desk stays against the office cabinet
      )
        c.position.z -= NORTH3;
    const edge = mine.find(r => r.edge).edge,
      trim = new THREE.CatmullRomCurve3(edge.map(p => new THREE.Vector3(p.x - cx, 0, p.y - cy)));
    const tr = new THREE.Mesh(new THREE.TubeGeometry(trim, 260, 0.9, 6), mat('#6b5136', { roughness: 0.4, metalness: 0.3 }));
    tr.scale.y = 0.45;
    tr.position.y = 0.35;
    tr.receiveShadow = true;
    g.add(tr); // slim bronze strip along the curve
    tr.userData.floorLine = 'rounded';
    {
      const w3 = mine.find(r => r.straight);
      for (const k of w3 ? ['curve3'] : []) {
        const sc = new THREE.CatmullRomCurve3(w3.straight[k].slice(3, -5).map(p => new THREE.Vector3(p[0] - cx, 0, p[1] - cy))),
          t2 = new THREE.Mesh(new THREE.TubeGeometry(sc, 200, 0.9, 6), tr.material);
        t2.scale.y = 0.45;
        t2.position.y = 0.35;
        t2.userData.floorLine = k;
        g.add(t2);
      }
    }
    const st = new THREE.Group();
    st.userData.floorLine = 'straight';
    B(st, 306.3, 0.8, 1.8, '#6b5136', 42.85, 0, 448);
    B(st, 50, 0.3, 31, '#d8cbb4', 171, 0.1, 463.5);
    st.position.z = SOUTH_ADD;
    g.add(st); // the pad under the coat cabinet continues the wood so the cabinet stands level
    // the shell follows: off-white walls, arch casing in the same oak; the dark red painted skirting stays (owner 2026-12-23)
    const paint3 = smat(
      'paint3',
      () => new THREE.MeshStandardMaterial({ color: 0xcbc6ba, roughness: 0.9, emissive: 0x201e1a, side: THREE.DoubleSide }),
      true,
    );
    const swap = new Map([
      [WALL_M.paint(), paint3],
      [STAIR_M.wellWall(), paint3],
      // stair: keep the green terrazzo
      [STAIR_M.pink(), mat('#c3baa9', { roughness: 0.6, side: THREE.DoubleSide })],
      [STAIR_M.baluster(), mat('#dcd7cb', { roughness: 0.5 })],
      [STAIR_M.wood(), mat('#ab8f6d', { roughness: 0.45 })],
      [STAIR_M.strip(), mat('#6f6657', { roughness: 0.85 })],
    ]);
    g.traverse(o => {
      if (o.isMesh) o.material = Array.isArray(o.material) ? o.material.map(m => swap.get(m) || m) : swap.get(o.material) || o.material;
    });
  }
  const polyArea = pts =>
    Math.abs(
      pts.reduce((s, p, i) => {
        const q = pts[(i + 1) % pts.length];
        return s + p[0] * q[1] - q[0] * p[1];
      }, 0),
    ) /
    2 /
    1e4;
  const wood3 = mine.find(r => r.straight),
    woodA = wood3 && {
      rounded: polyArea(wood3.pts),
      straight: polyArea(wood3.straight.straight),
      curve3: polyArea(wood3.straight.curve3),
    };
  const roomsInfo = mine
    .map(r => {
      const info = { ...ROOM_BY_FLOOR[r.floor], floor: r.floor, area: polyArea(r.pts) };
      if (r === wood3) info.by = woodA; // the two outlines of option 3: what the wood gains, the garage stone loses
      if (wood3 && r.floor === 'stone_1056') {
        const n = Math.min(...r.pts.map(p => p[1])),
          all = polyArea([
            [201, 0],
            [201, r.pts[1][1] - n],
            [-201, r.pts[2][1] - n],
            [-201, 0],
          ]),
          south = 4.02 * 0.7;
        info.by = Object.fromEntries(Object.keys(woodA).map(k => [k, all - south - (woodA[k] - woodA.straight)]));
      }
      return info;
    })
    .sort((p, q) => ROOM_ORDER.indexOf(p.name) - ROOM_ORDER.indexOf(q.name));
  const size = { w: Math.max(...xs) - Math.min(...xs), d: Math.max(...ys) - Math.min(...ys) + 2 * SOUTH_ADD }; // origin stays put, the south end moves
  return { group: g, rooms: roomsInfo, size, caps };
}
