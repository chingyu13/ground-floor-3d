// ---------- stair hall, bathroom, archway (owner's photos) ----------
const SM = {};
function smat(key, make, isWall = false) {
  // isWall: lowered together with the walls
  if (!SM[key]) {
    const m = make();
    if (isWall) {
      m.clippingPlanes = [];
      m.clipShadows = true;
      layers.wallMats.push(m);
    }
    SM[key] = m;
  }
  return SM[key];
}
function chipTex(seed, base, grit, chips, nChips, maxR, worldSize) {
  return canvasTex(
    512,
    (g, s) => {
      const r = rng(seed);
      g.fillStyle = base;
      g.fillRect(0, 0, s, s);
      g.globalAlpha = 0.75;
      for (let i = 0; i < 14000; i++) {
        g.fillStyle = grit[(r() * grit.length) | 0];
        g.fillRect(r() * s, r() * s, 1 + r() * 2.2, 1 + r() * 2.2);
      }
      g.globalAlpha = 1;
      for (let i = 0; i < nChips; i++) {
        const x = r() * s,
          y = r() * s,
          rad = 2 + r() * maxR,
          n = 4 + ((r() * 3) | 0);
        g.fillStyle = chips[(r() * chips.length) | 0];
        g.beginPath();
        for (let k = 0; k < n; k++) {
          const a = (k / n) * 6.283 + r() * 0.6,
            rr = rad * (0.5 + r() * 0.5);
          g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
        }
        g.fill();
      }
    },
    worldSize,
  );
}
const WALL_M = {
  paint: () =>
    smat(
      'paint',
      () => new THREE.MeshStandardMaterial({ color: 0xcfc6ad, roughness: 0.88, emissive: 0x211e16, side: THREE.DoubleSide }),
      true,
    ), // warm cream paint
  cap: () =>
    smat('cap', () => new THREE.MeshStandardMaterial({ color: new THREE.Color('#a89a83').convertSRGBToLinear(), roughness: 0.9 }), true), // cut face / top of a wall
  skirt: () =>
    smat('skirt', () => new THREE.MeshStandardMaterial({ color: new THREE.Color('#4d1a22').convertSRGBToLinear(), roughness: 0.45 }), true),
  outside: () =>
    smat(
      'outside',
      () => new THREE.MeshStandardMaterial({ color: new THREE.Color('#d3c096').convertSRGBToLinear(), roughness: 0.9 }),
      true,
    ),
  ceiling: () => smat('ceiling', () => new THREE.MeshStandardMaterial({ color: 0xd8d5cd, roughness: 0.95, emissive: 0x3c3a35 }), true),
  crown: () => smat('crown', () => new THREE.MeshStandardMaterial({ color: 0xeeece6, roughness: 0.6 }), true),
};
const bathTileMat = (key, isWall) =>
  smat(
    key,
    () => {
      // 20 x 25 cm white glazed tiles, grey-brown joints
      const t = canvasTex(
        256,
        (c, s) => {
          c.fillStyle = '#f4f2ea';
          c.fillRect(0, 0, s, s);
          c.strokeStyle = '#8f8a80';
          c.lineWidth = 2.6;
          for (let i = 0; i <= 2; i++) {
            c.beginPath();
            c.moveTo((i * s) / 2, 0);
            c.lineTo((i * s) / 2, s);
            c.moveTo(0, (i * s) / 2);
            c.lineTo(s, (i * s) / 2);
            c.stroke();
          }
        },
        40,
      );
      t.repeat.set(1 / 40, 1 / 50);
      return new THREE.MeshStandardMaterial({ map: t, roughness: 0.22, side: THREE.DoubleSide, emissive: 0x474640 });
    },
    isWall,
  );
// Dark aluminium kitchen door
function kitchenDoor(g, w, shut) {
  const alu = mat('#2c2522', { roughness: 0.45 }),
    glass = smat(
      'ribGlass',
      () => new THREE.MeshStandardMaterial({ color: 0xcdd8d2, transparent: true, opacity: 0.6, roughness: 0.25, depthWrite: false }),
    );
  for (const sx of [-1, 1]) B(g, 4.5, 268, 13, alu, sx * (w / 2 - 2.2), 0, 0);
  B(g, w, 4.5, 13, alu, 0, 189, 0);
  B(g, w, 4.5, 13, alu, 0, 263.5, 0);
  B(g, w - 9, 70, 0.8, glass, 0, 193.5, 0);
  const leaf = new THREE.Group(),
    lw = w - 9;
  leaf.position.set(w / 2 - 5, 1, 6);
  leaf.rotation.y = -Math.PI / 2 - 0.06;
  g.add(leaf);
  if (shut) {
    leaf.position.z = 0;
    leaf.rotation.y = Math.PI;
  } // local +x runs from the hinge to the free edge
  for (const x of [2.5, lw - 2.5]) B(leaf, 5, 187, 3.6, alu, x, 0, 0);
  for (const [y, h] of [
    [0, 6],
    [92, 6],
    [181, 6],
  ])
    B(leaf, lw, h, 3.6, alu, lw / 2, y, 0);
  B(leaf, lw - 9, 88, 1.6, mat('#3a2f2a', { roughness: 0.5 }), lw / 2, 5, 0);
  for (let k = 1; k < 16; k++) for (const s of [-1, 1]) B(leaf, 0.6, 84, 0.5, '#241c18', 4.5 + ((lw - 9) * k) / 16, 7, s * 1);
  B(leaf, lw - 9, 84, 0.8, glass, lw / 2, 97.5, 0);
  for (const sz of [-1, 1]) {
    const k = P(leaf, new THREE.SphereGeometry(2.7, 16, 12), chromeM(), lw - 5, 96, sz * 5);
    Cyl(leaf, 1, 1, 4, chromeM(), lw - 5, 94, sz * 3, 8).rotation.x = Math.PI / 2;
  }
}
// Glossy cream bathroom door
function bathDoor(g, w, z0, h, shut) {
  const c = mat('#e6d9b4', { roughness: 0.18 }),
    f = mat('#d8ccab', { roughness: 0.35 });
  for (const sz of [-1, 1]) B(g, 11, z0 + h, 4, f, 0, 0, sz * (w / 2 - 2));
  for (const sz of [-1, 1]) B(g, 2, z0 + h + 5, 7, '#dedbd0', 6, 0, sz * (w / 2 + 2));
  B(g, 2, 7, w + 11, '#dedbd0', 6, z0 + h, 0); // painted casing, hall side
  const louvre = (x, z, alongX) => {
    for (let k = 0; k < 9; k++)
      alongX ? B(g, 34, 1.6, 0.8, '#bfae82', x, z0 + 18 + k * 3, z) : B(g, 0.8, 1.6, 34, '#bfae82', x, z0 + 18 + k * 3, z);
  };
  B(g, 11, 4, w, f, 0, z0 + h - 4, 0);
  B(g, 11, z0, w - 8, mat('#cfcac0', { roughness: 0.4 }), 0, 0, 0); // head, raised sill
  const lw = w - 9;
  if (shut) {
    B(g, 3.6, h - 6, lw, c, 0, z0 + 1, 0, 0.6);
    for (const s of [-1, 1]) {
      const k = Cyl(g, 2.6, 2.2, 5, chromeM(), 0, 0, 0, 18);
      k.rotation.z = Math.PI / 2;
      k.position.set(s * 5, z0 + 93, -lw / 2 + 6);
      louvre(s * 2.1, 0, false);
    }
    return;
  }
  B(g, lw, h - 6, 3.6, c, -5 - lw / 2, z0 + 1, w / 2 - 4.5, 0.6);
  for (const sz of [-1, 1]) {
    const k = Cyl(g, 2.6, 2.2, 5, chromeM(), 0, 0, 0, 18);
    k.rotation.x = Math.PI / 2;
    k.position.set(-lw, z0 + 93, w / 2 - 4.5 + sz * 5);
    louvre(-5 - lw / 2, w / 2 - 4.5 + sz * 2.1, true);
  }
}
const STAIR_M = {
  green: () =>
    smat(
      'green',
      () =>
        new THREE.MeshStandardMaterial({
          roughness: 0.5,
          side: THREE.DoubleSide, // treads and risers: grey-green terrazzo, white chips
          map: chipTex(
            31,
            '#8b958a',
            ['#6d766b', '#a7aea3', '#5a6157', '#c8c6bb', '#7b867a'],
            ['#f3f0e8', '#e6e2d6', '#d7d3c6', '#3a3f39'],
            420,
            7,
            50,
          ),
        }),
    ),
  pink: () =>
    smat(
      'pink',
      () =>
        new THREE.MeshStandardMaterial({
          roughness: 0.55,
          side: THREE.DoubleSide, // step ends, stringers, skirting: pink terrazzo
          map: chipTex(37, '#b9877c', ['#9c5f55', '#d8b6ad', '#7e4239', '#ead7d0', '#8f8b86'], ['#efe2dc', '#7a3c33'], 160, 3, 40),
        }),
    ),
  wellWall: () =>
    smat(
      'wellWall',
      () => new THREE.MeshStandardMaterial({ color: 0xcfc6ad, roughness: 0.88, emissive: 0x211e16, side: THREE.DoubleSide }),
    ),
  plaster: () =>
    smat('plaster', () => new THREE.MeshStandardMaterial({ color: 0xe0dccf, roughness: 0.9, side: THREE.DoubleSide, emissive: 0x4a4944 })),
  strip: () => smat('strip', () => new THREE.MeshStandardMaterial({ color: 0x3a2a22, roughness: 0.7 })),
  wood: () =>
    smat('wood', () => new THREE.MeshStandardMaterial({ color: new THREE.Color('#7e3415').convertSRGBToLinear(), roughness: 0.32 })),
  baluster: () =>
    smat('baluster', () => new THREE.MeshStandardMaterial({ color: new THREE.Color('#7e3415').convertSRGBToLinear(), roughness: 0.32 })), // same wood today; painted separately in option 3
};
// Box whose UVs are in cm
function TB(g, w, h, d, m, x, y, z) {
  const geo = new THREE.BoxGeometry(Math.max(w, 0.3), Math.max(h, 0.3), Math.max(d, 0.3));
  geo.translate(x, y + h / 2, z);
  const p = geo.attributes.position,
    n = geo.attributes.normal,
    uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)),
      ay = Math.abs(n.getY(i));
    if (ay > 0.5) uv.setXY(i, p.getX(i), p.getZ(i));
    else if (ax > 0.5) uv.setXY(i, p.getZ(i), p.getY(i));
    else uv.setXY(i, p.getX(i), p.getY(i));
  }
  const mesh = new THREE.Mesh(geo, m);
  g.add(mesh);
  return mesh;
}
// U-shaped stair. Local frame
function uStair(g, o) {
  const { R, T, n, zA0, zA1, zB0, zB1, xW } = o,
    th = 16,
    xL = -n * T,
    mid = (n + 1) * R,
    top = 2 * mid,
    side = 16;
  const green = STAIR_M.green(),
    pink = STAIR_M.pink(),
    plaster = STAIR_M.plaster(),
    strip = STAIR_M.strip(),
    wood = STAIR_M.wood();
  const prof = y0 => {
    const s = new THREE.Shape();
    s.moveTo(0, y0);
    for (let k = 0; k <= n; k++) {
      s.lineTo(k * T, y0 + (k + 1) * R);
      if (k < n) s.lineTo((k + 1) * T, y0 + (k + 1) * R);
    }
    s.lineTo(n * T, y0 + (n + 1) * R - th);
    if (y0) s.lineTo(0, y0 - th);
    else {
      s.lineTo(o.free, ((mid - th) * o.free) / (n * T));
      s.lineTo(o.free, 0);
    }
    s.closePath();
    return s; // the first steps, standing free in the hall, are solid
  };
  const tile = bathTileMat('stairTile', false);
  const body = (y0, w) => new THREE.Mesh(new THREE.ExtrudeGeometry(prof(y0), { depth: w, bevelEnabled: false }), [pink, plaster]);
  const A = body(0, zA1 - zA0);
  A.rotation.y = Math.PI;
  A.position.set(0, 0, zA1);
  g.add(A);
  const Bf = body(mid, zB1 - zB0);
  Bf.position.set(xL, 0, zB0);
  g.add(Bf);
  // landing (green terrazzo top) and a short nosing where the upper flight arrives
  TB(g, xL - xW, th, zB1 - zA0, plaster, (xW + xL) / 2, mid - th, (zA0 + zB1) / 2);
  TB(g, xL - xW, 1, zB1 - zA0, green, (xW + xL) / 2, mid, (zA0 + zB1) / 2);
  TB(g, 24, 1, zB1 - zB0, green, 12, top, (zB0 + zB1) / 2);
  // the wall between the flights
  const xe = -o.free + 4,
    UB = x => mid - th + ((x - xL) / -xL) * mid,
    UA = x => ((mid - th) * x) / xL;
  const well = e =>
    new THREE.Shape(
      [
        [xL, mid - th],
        [-o.free - 8, UA(-o.free - 8)],
        [-o.free - 8, 0],
        [e, 0],
        [e, UB(e)],
      ].map(p => new THREE.Vector2(...p)),
    );
  const fm = new THREE.Mesh(new THREE.ExtrudeGeometry(well(xe), { depth: zB0 - zA1, bevelEnabled: false }), STAIR_M.wellWall());
  fm.position.z = zA1;
  g.add(fm);
  const ft = new THREE.Mesh(new THREE.ShapeGeometry(well(-o.free - 4)), tile);
  ft.position.z = zB0 + 0.4;
  g.add(ft);
  {
    const x0 = xL,
      y0 = mid - th,
      x1 = -o.free - 8,
      y1 = UA(x1),
      len = Math.hypot(x1 - x0, y1 - y0),
      ang = Math.atan2(y1 - y0, x1 - x0),
      mx = (x0 + x1) / 2,
      my = (y0 + y1) / 2; // photo: tiled lower edge and a band of tiles running along the slope
    const e = new THREE.Mesh(new THREE.BoxGeometry(len, 0.8, zB0 - zA1 + 0.6), mat('#ece9df', { roughness: 0.3, emissive: '#55534c' }));
    e.position.set(mx, my, (zA1 + zB0) / 2 + 0.3);
    e.rotation.z = ang;
    g.add(e);
    for (const d of [0.6, 25]) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(len, 0.6, 0.5), mat('#8f8a80'));
      l.position.set(mx - Math.sin(ang) * d, my + Math.cos(ang) * d, zB0 + 0.6);
      l.rotation.z = ang;
      g.add(l);
    }
  }
  // pink terrazzo skirting following the steps along the walls
  const skirt = (pts, z) => {
    const k = new THREE.Mesh(
      new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(p => new THREE.Vector2(...p))), { depth: 1.2, bevelEnabled: false }),
      pink,
    );
    k.position.z = z;
    g.add(k);
  };
  skirt(
    [
      [0, 0],
      [0, R + 14],
      [xL, mid + 14],
      [xW, mid + 14],
      [xW, mid - 2],
      [xL, mid - 2],
    ],
    zA0,
  );
  skirt(
    [
      [xW, mid - 2],
      [xW, mid + 14],
      [xL, mid + R + 14],
      [0, top + 14],
      [0, top - 2],
    ],
    zB1 - 1.2,
  );
  // tread and riser facings
  const face = (x0, x1, yb, h, z0, z1, wallLow, nose) => {
    const zg = [z0 + side, z1 - side];
    TB(g, Math.abs(x1 - x0), h, zg[1] - zg[0], green, (x0 + x1) / 2, yb, (zg[0] + zg[1]) / 2);
    for (const z of [z0 + side / 2, z1 - side / 2]) TB(g, Math.abs(x1 - x0), h, side, pink, (x0 + x1) / 2, yb, z);
    if (nose !== undefined) TB(g, 4.5, 0.5, zg[1] - zg[0] - 4, strip, nose, yb + h, (zg[0] + zg[1]) / 2);
  };
  for (let k = 0; k <= n; k++) {
    face(-k * T + 0.9, -k * T, k * R, R, zA0, zA1, true); // riser A (faces east)
    if (k < n) face(-(k + 1) * T, -k * T + 0.9, (k + 1) * R, 0.9, zA0, zA1, true, -k * T - 4.5); // tread A
    face(xL + k * T - 0.9, xL + k * T, mid + k * R, R, zB0, zB1, false); // riser B (faces west)
    if (k < n) face(xL + k * T - 0.9, xL + (k + 1) * T, mid + (k + 1) * R, 0.9, zB0, zB1, false, xL + k * T + 3.6); // tread B
  }
  // wooden handrail on the inside of the U
  const bal = new THREE.LatheGeometry(
    [
      [1.7, 0],
      [1.7, 0.07],
      [2.3, 0.09],
      [1.3, 0.15],
      [1, 0.3],
      [1.9, 0.44],
      [2.2, 0.54],
      [1.6, 0.64],
      [1, 0.8],
      [1.5, 0.9],
      [1.7, 0.92],
      [1.7, 1],
    ].map(([r, y]) => new THREE.Vector2(r, y)),
    10,
  );
  const H = 84,
    zi = zA1 - 3.5,
    zo = zB0 + 3.5;
  for (let k = 0; k < n; k++) {
    const xa = -(k + 0.5) * T,
      ya = (k + 1) * R;
    const a = new THREE.Mesh(bal, STAIR_M.baluster());
    a.position.set(xa, ya, zi);
    a.scale.y = H - 4 + R / 2;
    g.add(a);
    const xb = xL + (k + 0.5) * T,
      yb = mid + (k + 1) * R;
    const b = new THREE.Mesh(bal, STAIR_M.baluster());
    b.position.set(xb, yb, zo);
    b.scale.y = H - 4 + R / 2;
    g.add(b);
  }
  const rail = (x0, y0, x1, y1, z) => {
    const len = Math.hypot(x1 - x0, y1 - y0),
      m = new THREE.Mesh(new THREE.BoxGeometry(len, 6.5, 6), wood);
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, z);
    m.rotation.z = Math.atan2(y1 - y0, x1 - x0);
    g.add(m);
  };
  rail(2, R + H - 6, xL, mid + H, zi);
  rail(xL, mid + R + H, 0, top + H, zo);
  const rad = (zo - zi) / 2,
    turn = new THREE.TorusGeometry(rad, 3.2, 8, 16, Math.PI);
  turn.rotateX(Math.PI / 2);
  turn.rotateY(-Math.PI / 2);
  const tm = new THREE.Mesh(turn, wood);
  tm.position.set(xL, mid + H + R / 2, (zi + zo) / 2);
  g.add(tm);
  const newel = new THREE.LatheGeometry(
    [
      [6.5, 0],
      [6.5, 0.3],
      [7.5, 0.34],
      [4, 0.42],
      [7, 0.58],
      [7.5, 0.66],
      [4.2, 0.76],
      [5, 0.86],
      [6.8, 0.9],
      [6.8, 0.97],
      [3, 1],
    ].map(([r, y]) => new THREE.Vector2(r, y)),
    16,
  );
  const nm = new THREE.Mesh(newel, wood);
  nm.scale.y = R + H + 8;
  nm.position.set(-1, 0, zi);
  g.add(nm);
}
// Wall across the hall with a round-topped opening and a wooden casing
function archway(g, L, o0, o1, spring, H, T) {
  const wallM = WALL_M.paint();
  const woodM = smat(
    'archWood',
    () => new THREE.MeshStandardMaterial({ color: new THREE.Color('#a05c28').convertSRGBToLinear(), roughness: 0.4 }),
  ); // honey teak, matched to the photo
  const r = (o1 - o0) / 2,
    ac = (o0 + o1) / 2,
    k = 7;
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(o0 - 3, 0);
  s.lineTo(o0 - 3, spring);
  s.absarc(ac, spring, r + 3, Math.PI, 0, true);
  s.lineTo(o1 + 3, 0);
  s.lineTo(L, 0);
  s.lineTo(L, H);
  s.lineTo(0, H);
  s.closePath();
  const wg = new THREE.ExtrudeGeometry(s, { depth: T, bevelEnabled: false, curveSegments: 28 });
  wg.translate(0, 0, -T / 2);
  g.add(new THREE.Mesh(wg, wallM));
  const f = new THREE.Shape();
  f.moveTo(o0 - k, 0);
  f.lineTo(o0 - k, spring);
  f.absarc(ac, spring, r + k, Math.PI, 0, true);
  f.lineTo(o1 + k, 0);
  f.lineTo(o1, 0);
  f.lineTo(o1, spring);
  f.absarc(ac, spring, r, 0, Math.PI, false);
  f.lineTo(o0, 0);
  f.closePath();
  const fg = new THREE.ExtrudeGeometry(f, { depth: T + 3, bevelEnabled: false, curveSegments: 28 });
  fg.translate(0, 0, -(T + 3) / 2);
  g.add(new THREE.Mesh(fg, woodM));
  for (const sz of [-1, 1])
    for (const [a, b] of [
      [4, o0 - k],
      [o1 + k, L - 5],
    ])
      if (b - a > 1) B(g, b - a, 13, 1.2, WALL_M.skirt(), (a + b) / 2, 0, sz * (T / 2 + 0.6));
  B(g, L - 5, 11, 2.5, WALL_M.crown(), L / 2, H - 11, T / 2 + 1.25);
  B(g, L - 5, 5, 7, WALL_M.crown(), L / 2, H - 5, T / 2 + 3.5);
}
function norenCanvas(H = 510) {
  if (norenCanvas[H]) return norenCanvas[H];
  const c = document.createElement('canvas');
  c.width = 480;
  c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = '#e6dacb';
  g.fillRect(0, 0, 480, H);
  const r = rng(5);
  g.globalAlpha = 0.08;
  for (let i = 0; i < 4000; i++) {
    g.fillStyle = r() > 0.5 ? '#fff' : '#9b8b7b';
    g.fillRect(r() * 480, r() * H, 1, 1 + r() * 3);
  }
  g.globalAlpha = 1;
  g.fillStyle = '#c99c76';
  g.beginPath();
  g.moveTo(190, 0);
  g.lineTo(190, 120);
  g.arcTo(190, 190, 268, 190, 70);
  g.lineTo(268, 190);
  g.arcTo(345, 190, 345, 120, 70);
  g.lineTo(345, 0);
  g.fill(); // tan block from the top (proportions from the photo)
  g.beginPath();
  g.ellipse(376, 238, 63, 46, 0, 0, 6.283);
  g.fill(); // tan oval
  g.strokeStyle = '#8a5a40';
  g.lineWidth = 1.6;
  for (let rr = 21; rr <= 131; rr += 10) {
    g.beginPath();
    g.moveTo(180 - rr, H);
    g.lineTo(180 - rr, 296);
    g.arc(180, 296, rr, Math.PI, 0);
    g.lineTo(180 + rr, H);
    g.stroke();
  } // concentric arches
  g.strokeStyle = 'rgba(80,60,45,.55)';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(240, 150);
  g.lineTo(240, H);
  g.stroke(); // slit between the two panels
  return (norenCanvas[H] = c);
}
function norenCurtain(g, w, y0, y1) {
  const t = new THREE.CanvasTexture(norenCanvas(Math.round((y1 - y0) * 6)));
  t.encoding = THREE.sRGBEncoding;
  const geo = new THREE.PlaneGeometry(w, y1 - y0, 24, 1),
    p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) / w) * Math.PI * 4) * 0.8);
  geo.computeVertexNormals();
  P(g, geo, new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, side: THREE.DoubleSide }), 0, (y0 + y1) / 2, 0);
  Cyl(g, 0.8, 0.8, w + 6, '#8d8f92', 0, y1 - 1, 0, 8).rotation.z = Math.PI / 2;
}
// White tiles on the bathroom's four walls
function bathTiles(g, S, o) {
  const { R, T, n, xW } = S,
    xL = -n * T,
    mid = (n + 1) * R,
    u = mid - 16,
    m = bathTileMat('bathTile', true);
  const UB = x => u + ((x - xL) / -xL) * mid,
    UA = x => (u * x) / xL; // undersides of the upper / lower flight
  const face = (pts, x, z, alongZ) => {
    const f = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(pts.map(p => new THREE.Vector2(...p)))), m);
    f.position.set(x, 0, z);
    if (alongZ) f.rotation.y = -Math.PI / 2;
    g.add(f);
  };
  face(
    [
      [xW, 0],
      [o.xE, 0],
      [o.xE, UB(o.xE)],
      [xL, u],
      [xW, u],
    ],
    0,
    o.zS - 0.4,
  ); // left wall (living-room side)
  face(
    [
      [o.zN, 0],
      [o.zS, 0],
      [o.zS, u],
      [o.zN, u],
    ],
    xW + 0.4,
    0,
    true,
  ); // back wall with toilet and basin
  const win = o.win
    ? [
        [o.win[0] + (o.win[1] - o.win[0]), u],
        [o.win[1], o.win[2]],
        [o.win[0], o.win[2]],
        [o.win[0], u],
      ]
    : [];
  face([[xW, 0], [o.xE - 4, 0], [o.xE - 4, UA(o.xE - 4)], [xL, u], ...win.filter(p => p[0] < xL || p[1] < u), [xW, u]], 0, o.zN + 0.4); // kitchen side, under the lower flight
  const [d0, d1, dh] = o.door;
  face(
    [
      [S.zB0, 0],
      [d0, 0],
      [d0, dh],
      [d1, dh],
      [d1, 0],
      [o.zS, 0],
      [o.zS, UB(o.xE)],
      [S.zB0, UB(o.xE)],
    ],
    o.xE - 0.4,
    0,
    true,
  ); // door wall
}
// Bathroom fixtures from the photo
const CREAM = () => mat('#ede3c9', { roughness: 0.22 });
const chromeM = () => mat('#d7dbde', { metalness: 0.25, roughness: 0.2 });
function creamToilet(g, w, d, h) {
  const c = CREAM(),
    W = Math.max(w, 38),
    back = -d / 2;
  B(g, W, 36, 17, c, 0, 44, back + 8.5, 3);
  B(g, W + 2, 3, 19, c, 0, 80, back + 9.5, 1.5);
  Cyl(g, 2, 2, 1, chromeM(), 0, 83, back + 9.5, 12);
  const ped = Cyl(g, W * 0.24, W * 0.3, 28, c, 0, 0, back + 34, 20);
  ped.scale.z = 1.5;
  const bowl = Cyl(g, W * 0.44, W * 0.3, 14, c, 0, 26, back + 38, 28);
  bowl.scale.z = 1.3;
  const seat = P(g, new THREE.TorusGeometry(W * 0.36, 2.4, 8, 28), c, 0, 41.5, back + 38);
  seat.rotation.x = Math.PI / 2;
  seat.scale.y = 1.3;
  const lid = B(g, W * 0.78, 38, 2.4, c, 0, 41, back + 19.5, 1.1);
  lid.rotation.x = -0.12;
}
const mirrorGlass = new THREE.MeshStandardMaterial({ color: 0xb8c3d2, metalness: 0.3, roughness: 0.08 });
function pedestalSink(g, w, d, h, z) {
  const c = CREAM(),
    back = -d / 2,
    top = h; // y = 0 is the plan item's height off the floor
  Cyl(g, 7.5, 10, z + top - 10, c, 0, -z, back + 16, 20);
  B(g, w + 10, 11, d, c, 0, top - 11, 0, 5);
  const bowl = Cyl(g, w * 0.36, w * 0.3, 0.6, '#d6ccb2', 0, top - 0.3, d * 0.06, 24);
  bowl.scale.z = 0.8;
  Cyl(g, 1.3, 1.3, 9, chromeM(), 0, top, back + 5, 10);
  B(g, 2.2, 2, 9, chromeM(), 0, top + 7, back + 9, 0.8);
  B(g, 8, 2, 3, chromeM(), 0, top + 9, back + 5, 0.8);
  B(g, 50, 1.4, 11, c, 0, 50, back + 5.5, 0.5); // shelf (abs ~102 cm)
  for (const [x, hh, col] of [
    [-16, 9, '#f2e9d5'],
    [-9, 7, '#e8833a'],
    [8, 10, '#ffffff'],
    [17, 6, '#d9b98a'],
  ])
    Cyl(g, 2, 2, hh, col, x, 51.4, back + 5.5, 10);
  B(g, 46, 46, 1.2, mirrorGlass, 0, 60, back + 0.8); // mirror (abs ~112-158 cm)
  for (const sx of [-1, 1])
    B(g, 6, 50, 3, mat('#efe6cf', { emissive: '#fff1cf', emissiveIntensity: 0.45, roughness: 0.4 }), sx * 26, 58, back + 1.5, 1);
  const lamp = Cyl(g, 5, 5, 14, mat('#fdf6e6', { emissive: '#fff1cf', emissiveIntensity: 0.8 }), 14, 111, back + 6, 16);
  lamp.rotation.z = Math.PI / 2;
  const sk = Cyl(g, 2, 2, 8, '#8a6a50', 22, 111, back + 6, 10);
  sk.rotation.z = Math.PI / 2;
}
function showerSet(g, w, d, h) {
  const ch = chromeM(),
    back = -d / 2;
  const body = Cyl(g, 2.2, 2.2, 16, ch, 0, 55, back + 5, 14);
  body.rotation.z = Math.PI / 2;
  body.position.y = 56;
  for (const sx of [-1, 1]) B(g, 2, 6, 2, ch, sx * 9, 56, back + 5, 0.6);
  B(g, 2.4, 2.4, 9, ch, 0, 52, back + 9, 0.8);
  Cyl(g, 0.9, 0.9, 70, ch, 6, 62, back + 3, 8);
  const head = Cyl(g, 4.2, 3, 2.5, ch, 6, 128, back + 8, 18);
  head.rotation.x = Math.PI / 2.6;
  const hose = new THREE.CatmullRomCurve3(
    [
      [0, 55, back + 7],
      [-3, 30, back + 8],
      [3, 20, back + 9],
      [7, 40, back + 8],
      [6, 122, back + 7],
    ].map(p => new THREE.Vector3(...p)),
  );
  P(g, new THREE.TubeGeometry(hose, 40, 0.7, 6), ch, 0, 0, 0);
}

// ---------- pieces restyled from the owner's photos (現況) ----------
const glassMat = new THREE.MeshStandardMaterial({
  color: 0xdfe8e6,
  transparent: true,
  opacity: 0.35,
  roughness: 0.08,
  metalness: 0.1,
  depthWrite: false,
});
function leatherSofa(g, w, d, h, pillows = []) {
  const L = mat('#23272d', { roughness: 0.42 }),
    Lc = mat('#2a2f36', { roughness: 0.36 }),
    chrome = mat('#cdd1d5', { roughness: 0.2, metalness: 0.9 });
  const foot = 7,
    arm = Math.min(26, w * 0.2),
    backD = Math.min(22, d * 0.22),
    seatTop = Math.min(46, h * 0.46),
    armH = h * 0.62;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) Cyl(g, 2.8, 2.3, foot, chrome, sx * (w / 2 - 9), 0, sz * (d / 2 - 10), 16);
  B(g, w - 2, 2.2, d - 2, chrome, 0, foot, 0); // chrome strip along the base
  B(g, w - 2 * arm, seatTop - foot - 14, d - backD, L, 0, foot + 2, backD / 2, 2);
  B(g, w - 2 * arm - 1, 14, d - backD - 3, Lc, 0, seatTop - 14, backD / 2 + 1, 6); // one long seat cushion
  B(g, w, h - foot - 2, backD, L, 0, foot + 2, -d / 2 + backD / 2, 7); // high back
  B(g, w - 2 * arm - 1, h - seatTop - 8, 13, Lc, 0, seatTop, -d / 2 + backD + 6, 7);
  for (const sx of [-1, 1]) {
    const ax = sx * (w / 2 - arm / 2);
    B(g, arm, armH - foot - 2, d, L, ax, foot + 2, 0, 6); // boxy arm
    B(g, arm + 2, 10, d * 0.5, Lc, ax, armH - 8, d / 4 + 1, 4); // padded cap on the front half
  }
  for (const [c, fx] of pillows) {
    const p = B(g, 42, 40, 12, c, (fx * (w - 2 * arm)) / 2, seatTop + 1, -d / 2 + backD + 18, 6);
    p.rotation.x = -0.28;
    p.rotation.z = fx * 0.12;
  }
}
function antiqueTable(g, w, d, h) {
  const wood = mat('#4f2a14', { roughness: 0.28 }),
    dark = mat('#3a1c0c', { roughness: 0.4 });
  const hw = w / 2,
    hd = d / 2,
    r = 8,
    s = new THREE.Shape();
  s.moveTo(-hw + r, -hd);
  s.quadraticCurveTo(0, -hd - 4, hw - r, -hd);
  s.quadraticCurveTo(hw - r, -hd + r, hw, -hd + r); // wavy edge, notched corner
  s.quadraticCurveTo(hw + 3, 0, hw, hd - r);
  s.quadraticCurveTo(hw - r, hd - r, hw - r, hd);
  s.quadraticCurveTo(0, hd + 4, -hw + r, hd);
  s.quadraticCurveTo(-hw + r, hd - r, -hw, hd - r);
  s.quadraticCurveTo(-hw - 3, 0, -hw, -hd + r);
  s.quadraticCurveTo(-hw + r, -hd + r, -hw + r, -hd);
  const top = new THREE.ExtrudeGeometry(s, {
    depth: 3.5,
    bevelEnabled: true,
    bevelThickness: 1,
    bevelSize: 1.2,
    bevelSegments: 2,
    curveSegments: 10,
  });
  top.rotateX(-Math.PI / 2);
  P(g, top, wood, 0, h - 5.5, 0);
  const gl = new THREE.ExtrudeGeometry(s, { depth: 0.8, bevelEnabled: false, curveSegments: 10 });
  gl.rotateX(-Math.PI / 2);
  gl.scale(0.97, 1, 0.97);
  P(g, gl, glassMat, 0, h - 0.9, 0);
  B(g, w - 18, 7, d - 18, dark, 0, h - 12, 0); // apron
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) {
      // cabriole legs
      const lx = sx * (hw - 11),
        lz = sz * (hd - 11),
        o = k => [lx + sx * k * 0.7, lz + sz * k * 0.7];
      const pts = [
        [0, h - 7],
        [5, h - 18],
        [1, h * 0.45],
        [-2.5, 10],
        [1.5, 3],
      ].map(([k, y]) => {
        const [x, z] = o(k);
        return new THREE.Vector3(x, y, z);
      });
      P(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 2.4, 8), wood, 0, 0, 0);
      const foot = P(g, new THREE.SphereGeometry(3.4, 12, 8), wood, pts[4].x, 2.6, pts[4].z);
      foot.scale.y = 0.7;
    }
}
function laceTexture() {
  // one repeat of the real cover
  if (laceTexture.c) return laceTexture.c;
  const W = 512,
    H = 342,
    c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  const ink = 'rgba(250,248,242,1)',
    hem = 262;
  g.strokeStyle = ink;
  g.fillStyle = ink;
  g.fillStyle = 'rgba(250,248,242,.3)';
  g.fillRect(0, 0, W, hem);
  g.fillStyle = ink; // the fine mesh reads as a white veil over the black lacquer
  g.lineWidth = 1.6;
  g.beginPath();
  for (let x = -H; x < W + H; x += 10) {
    g.moveTo(x, 0);
    g.lineTo(x + hem, hem);
    g.moveTo(x, hem);
    g.lineTo(x + hem, 0);
  } // fine net
  g.stroke();
  g.fillRect(0, 0, W, 9); // the edge that folds over the top
  const rose = (x, y, R) => {
    g.lineWidth = 3;
    for (let k = 0; k < 6; k++) {
      const a = k * 1.05,
        rr = R * (0.95 - k * 0.05);
      g.beginPath();
      g.ellipse(x + Math.cos(a) * R * 0.38, y + Math.sin(a) * R * 0.3, rr * 0.55, rr * 0.42, a, 0, 6.283);
      g.globalAlpha = 0.45;
      g.fill();
      g.globalAlpha = 1;
      g.stroke();
    } // outer petals
    g.lineWidth = 4;
    for (let k = 0; k < 3; k++) {
      g.beginPath();
      g.arc(x, y, R * (0.16 + k * 0.13), k, k + 4.6);
      g.stroke();
    } // curled centre
    for (const s of [-1, 1])
      for (const [dy, len] of [
        [-0.25, 1.15],
        [0.3, 1],
      ]) {
        const lx = x + s * R * len,
          ly = y + R * dy;
        g.beginPath();
        g.ellipse(lx, ly, R * 0.34, R * 0.16, s * dy * 1.6, 0, 6.283);
        g.globalAlpha = 0.55;
        g.fill();
        g.globalAlpha = 1;
        g.lineWidth = 2.5;
        g.stroke();
      } // leaves
  };
  rose(128, 128, 70);
  rose(384, 128, 70);
  for (const x of [0, 256, 512]) {
    g.lineWidth = 3;
    for (let r = 7; r <= 19; r += 6) {
      g.beginPath();
      g.arc(x, 214, r, 0, 6.283);
      g.stroke();
    }
  } // small flowers between the roses
  g.fillRect(0, hem - 6, W, 7);
  g.fillRect(0, hem - 18, W, 3); // band above the hem
  for (let i = 0; i < 5; i++) {
    // five deep scallops per repeat, eyelets inside
    const x = ((i + 0.5) * W) / 5,
      r = W / 10;
    g.lineWidth = 9;
    g.beginPath();
    g.arc(x, hem, r - 5, 0, Math.PI);
    g.stroke();
    g.lineWidth = 3;
    g.beginPath();
    g.arc(x, hem, r - 22, 0, Math.PI);
    g.stroke();
    for (let k = 1; k < 6; k++) {
      const a = (k * Math.PI) / 6;
      g.beginPath();
      g.arc(x + Math.cos(a) * (r - 14), hem + Math.sin(a) * (r - 14), 3.5, 0, 6.283);
      g.fill();
    }
    g.beginPath();
    g.moveTo(x - 6, hem + r - 2);
    g.lineTo(x, hem + r + 26);
    g.lineTo(x + 6, hem + r - 2);
    g.fill(); // little point under each scallop
  }
  return (laceTexture.c = c);
}
function lace(w, h) {
  const t = new THREE.CanvasTexture(laceTexture());
  t.encoding = THREE.sRGBEncoding;
  t.wrapS = THREE.RepeatWrapping;
  t.repeat.set(Math.max(1, Math.round(w / 48)), 1);
  t.anisotropy = 8;
  return new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({
      map: t,
      transparent: true,
      alphaTest: 0.05,
      depthWrite: false,
      side: THREE.DoubleSide,
      roughness: 0.9,
    }),
  );
}
function lacePiano(g, w, d, h, bare) {
  const black = mat('#0b0c0e', { roughness: 0.16, metalness: 0.15 }),
    bodyD = d * 0.6,
    kd = d - bodyD,
    kz = d / 2 - kd / 2;
  B(g, w, h, bodyD, black, 0, 0, -d / 2 + bodyD / 2, 1); // upright cabinet
  B(g, w, 12, kd, black, 0, 60, kz, 1); // key bed
  B(g, w - 10, 8, kd - 2, black, 0, 72, kz - 1, 2); // closed fallboard
  for (const sx of [-1, 1]) {
    B(g, 5, 60, 5, black, sx * (w / 2 - 5), 0, d / 2 - 5);
    B(g, 4, 20, kd, black, sx * (w / 2 - 2), 64, kz, 1);
  }
  for (const k of [-1, 0, 1]) B(g, 3, 1.5, 7, mat('#c9a24a', { roughness: 0.3, metalness: 0.8 }), k * 7, 4, -d / 2 + bodyD + 4);
  if (bare) return;
  const drop = 32,
    top = new THREE.Mesh(new THREE.PlaneGeometry(w + 3, bodyD + 3), mat('#f4f1ea', { roughness: 0.95 }));
  top.rotation.x = -Math.PI / 2;
  top.position.set(0, h + 0.3, -d / 2 + bodyD / 2);
  g.add(top);
  const f = lace(w + 3, drop);
  f.position.set(0, h - drop / 2 + 0.3, -d / 2 + bodyD + 1);
  g.add(f);
  for (const sx of [-1, 1]) {
    const s = lace(bodyD + 3, drop);
    s.rotation.y = Math.PI / 2;
    s.position.set(sx * (w / 2 + 1), h - drop / 2 + 0.3, -d / 2 + bodyD / 2);
    g.add(s);
  }
}
function steelDesk(g, w, d, h) {
  const cream = mat('#e8e2cd', { roughness: 0.5 }),
    frame = mat('#ddd6be', { roughness: 0.55 }),
    foot = mat('#a9bba9', { roughness: 0.5 });
  B(g, w, 3.5, d, cream, 0, h - 3.5, 0, 1.5);
  B(g, w * 0.62, 7, d - 8, frame, -w * 0.06, h - 10.5, 0); // centre drawer
  B(g, w * 0.6, 0.6, 0.4, seam, -w * 0.06, h - 7, d / 2 - 3.8);
  for (const sx of [-1, 1]) {
    B(g, 3, h - 7, d - 10, frame, sx * (w / 2 - 6), 0, 0);
    B(g, 5, 2.5, d - 6, foot, sx * (w / 2 - 6), 0, 0);
  }
  B(g, w - 14, 38, 1.2, frame, 0, 14, -d / 2 + 6); // modesty panel
}
function woodDesk(g, w, d, h) {
  const wood = mat('#6f3b1c', { roughness: 0.4 }),
    edge = mat('#87482a', { roughness: 0.4 });
  B(g, w, 4, d, edge, 0, h - 4, 0, 1);
  const pw = w * 0.42,
    px = -w / 2 + pw / 2 + 1;
  B(g, pw, h - 4, d - 4, wood, px, 0, 0); // drawer pedestal
  for (const k of [1, 2]) B(g, pw - 2, 0.6, 0.4, seam, px, ((h - 4) * k) / 3, d / 2 - 1.8);
  B(g, 3, h - 4, d - 4, wood, w / 2 - 3, 0, 0);
  B(g, w - 4, h - 22, 2, wood, 0, 14, -d / 2 + 3);
}
function metalDesk(g, w, d, h) {
  const grey = mat('#a0a5a8', { roughness: 0.45, metalness: 0.3 }),
    H = Math.min(h, 76);
  B(g, w, 3, d, mat('#b9bcb2', { roughness: 0.6 }), 0, H - 3, 0, 0.8);
  for (const sx of [-1, 1]) B(g, 2.5, H - 3, d, grey, sx * (w / 2 - 1.25), 0, 0);
  B(g, w - 5, 2, d - 4, grey, 0, 8, 0);
  B(g, w - 8, 2, d - 10, grey, 0, H - 14, 3);
  B(g, 20, 42, d - 12, mat('#24272b'), -w / 2 + 15, 10, -2); // PC tower
  const cols = ['#c8423a', '#3b6aa0', '#e2d9c4', '#5a8a5e', '#8a2c3c'];
  for (let k = 0; k < 9; k++) B(g, 3.5, 26 + ((k * 7) % 9), 22, cols[k % 5], -w / 2 + 30 + k * 4.2, H, -d / 2 + 13); // binders
}
function glassCabinet(g, x, y, cw, ch, cd, z, wood, trim, ys = [1 / 3, 2 / 3]) {
  B(g, cw, ch, 1, wood, x, y, z - cd / 2 + 0.5);
  for (const sx of [-1, 1]) B(g, 2.5, ch, cd, wood, x + sx * (cw / 2 - 1.25), y, z);
  for (const k of ys) B(g, cw - 5, 1.2, cd - 2, glassMat, x, y + ch * k, z);
  B(g, cw + 4, 7, cd + 4, trim, x, y + ch, z, 1.5); // crown
  const fz = z + cd / 2;
  B(g, cw, 5, 2, wood, x, y, fz);
  B(g, cw, 5, 2, wood, x, y + ch - 5, fz);
  for (const sx of [-1, 1]) B(g, 5, ch, 2, wood, x + sx * (cw / 2 - 2.5), y, fz);
  B(g, cw - 10, ch - 10, 0.5, glassMat, x, y + 5, fz);
  B(g, 1.2, 14, 1.5, mat('#c9a24a', { roughness: 0.3, metalness: 0.8 }), x + cw / 2 - 8, y + ch * 0.45, fz + 1.5);
}
function wallUnit(g, w, d, h) {
  const wood = mat('#9a5a2a', { roughness: 0.38 }),
    trim = mat('#7e461f', { roughness: 0.4 }),
    panel = mat('#a6622e', { roughness: 0.36 });
  const brass = mat('#c9a24a', { roughness: 0.3, metalness: 0.8 }),
    baseH = 72,
    front = d / 2;
  B(g, w - 4, 8, d - 6, trim, 0, 0, -3);
  B(g, w, baseH - 11, d, wood, 0, 8, 0);
  B(g, w + 2, 3, d + 2, trim, 0, baseH - 3, 1, 1);
  const fr = [0.2, 0.19, 0.24, 0.18, 0.19];
  let x0 = -w / 2;
  fr.forEach((f, i) => {
    const cw = w * f,
      xc = x0 + cw / 2;
    x0 += cw;
    if (i === 2) {
      // glass flap + two drawers
      B(g, cw - 4, 20, 1, panel, xc, 38, front + 0.5, 0.5);
      B(g, cw - 14, 12, 0.5, glassMat, xc, 42, front + 1.2);
      for (const y of [11, 24]) {
        B(g, cw - 4, 11, 1, panel, xc, y, front + 0.5, 0.5);
        B(g, 8, 1.4, 1.4, brass, xc, y + 5, front + 1.6);
      }
    } else {
      // raised-panel door with an arched top
      B(g, cw - 4, baseH - 20, 1, panel, xc, 11, front + 0.5, 0.5);
      B(g, cw - 16, baseH - 36, 0.8, wood, xc, 17, front + 1.2, 0.4);
      const arch = P(g, new THREE.TorusGeometry((cw - 16) / 2, 0.7, 6, 20, Math.PI), trim, xc, baseH - 26, front + 1.5);
      arch.scale.y = 0.35;
      B(g, 1.4, 6, 1.4, brass, xc + (i < 2 ? 1 : -1) * (cw / 2 - 7), 40, front + 1.6);
    }
  });
  const cd = d * 0.62,
    cz = -d / 2 + cd / 2,
    upH = h - baseH - 7;
  const lw = w * 0.22,
    rw = w * 0.2;
  glassCabinet(g, -w / 2 + lw / 2, baseH, lw, upH, cd, cz, wood, trim);
  glassCabinet(g, w / 2 - rw / 2, baseH, rw, upH * 0.78, cd, cz, wood, trim, [0.36, 0.63]); // uneven shelves: the tall jade carp stands on the top one
  const mw = w - lw - rw,
    mx = -w / 2 + lw + mw / 2,
    top = baseH + upH - 14;
  B(g, mw, top - baseH, 1, mat('#d8cdb8'), mx, baseH, -d / 2 + 0.5); // back panel
  B(g, mw + 6, 5, cd + 8, trim, mx, top, cz + 2, 1.5); // top board
  B(g, mw, 15, cd, wood, mx, top - 32, cz); // drawer row
  for (let k = 0; k < 4; k++) {
    const x = mx - mw / 2 + (mw / 4) * (k + 0.5);
    B(g, mw / 4 - 2, 13, 0.8, panel, x, top - 31, cz + cd / 2 + 0.2, 0.4);
    B(g, 6, 1.2, 1.2, brass, x, top - 25, cz + cd / 2 + 1);
  }
  const sw = mw * 0.32,
    sx = mx - mw / 2 + sw / 2; // slot shelves left of the TV
  B(g, 2.5, top - 32 - baseH, cd, wood, mx - mw / 2 + sw, baseH, cz);
  for (let k = 1; k <= 4; k++) {
    const s = B(g, sw - 2, 1.6, cd - 4, wood, sx, baseH + k * 12, cz + 1);
    s.rotation.x = 0.08;
  }
}
function sideboard(g, w, d, h, drawers, doors) {
  const wood = mat('#7c4620', { roughness: 0.35 }),
    panel = mat('#6e3c1a', { roughness: 0.35 }),
    brass = mat('#b8975a', { roughness: 0.3, metalness: 0.1 }); // warm brown, matched to the photo
  const front = d / 2,
    dh = 17;
  B(g, w - 4, 6, d - 4, wood, 0, 0, -1);
  B(g, w, h - 9, d, wood, 0, 6, 0);
  B(g, w + 2, 3, d + 2, panel, 0, h - 3, 1, 0.8);
  for (let k = 0; k < drawers; k++) {
    const x = -w / 2 + (w / drawers) * (k + 0.5);
    B(g, w / drawers - 3, dh - 4, 1, panel, x, h - 3 - dh + 1, front + 0.5, 0.4);
    const hdl = P(g, new THREE.TorusGeometry(3, 0.5, 6, 12, Math.PI), brass, x, h - 3 - dh / 2 - 2, front + 1.5);
    hdl.rotation.z = Math.PI;
  }
  const dy = 9,
    dH = h - 3 - dh - dy - 2;
  for (let k = 0; k < doors; k++) {
    const x = -w / 2 + (w / doors) * (k + 0.5),
      dw = w / doors - 3;
    B(g, dw, dH, 1, panel, x, dy, front + 0.5, 0.4);
    B(g, dw - 10, dH - 14, 0.8, wood, x, dy + 5, front + 1.2, 0.4);
    const arch = P(g, new THREE.TorusGeometry((dw - 10) / 2, 0.6, 6, 16, Math.PI), panel, x, dy + dH - 9, front + 1.6);
    arch.scale.y = 0.3;
    B(g, 1.4, 5, 1.4, brass, x + (doors > 1 ? (k ? -1 : 1) : 1) * (dw / 2 - 4), dy + dH * 0.6, front + 1.6);
  }
}
function romanShade(g, w, d, h) {
  const satin = mat('#dcd2c2', { roughness: 0.45 });
  if (h < 60) {
    for (let k = 0; k < 3; k++) B(g, w, h / 3 + 1.5, Math.max(d * (0.55 + k * 0.2), 4), satin, 0, h - ((k + 1) * h) / 3, 0, 2.5);
    return;
  }
  B(g, w + 2, 6, 6, satin, 0, h - 6, 0, 1.5); // head rail
  B(g, w, h - 16, 1.5, satin, 0, 12, 0); // lowered fabric
  for (let y = 32; y < h - 10; y += 22) B(g, w, 1.2, 2.2, mat('#cfc4b2', { roughness: 0.5 }), 0, y, 0); // stitched fold lines
  for (let k = 0; k < 2; k++) B(g, w, 7, 4.5 - k, satin, 0, k * 6, 0, 2.5); // soft folds at the hem
}
// Scooter built from its side silhouette
function profile(pts, width, m, x = 0) {
  const sh = new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y)));
  const geo = new THREE.ExtrudeGeometry(sh, {
    depth: width,
    bevelEnabled: true,
    bevelThickness: 2,
    bevelSize: 2,
    bevelSegments: 3,
    curveSegments: 8,
  });
  geo.rotateY(-Math.PI / 2);
  geo.translate(width / 2 + x, 0, 0);
  const mesh = new THREE.Mesh(geo, m);
  return mesh;
}
function scooter(g, w, d, h) {
  const body = mat('#4a4e54', { roughness: 0.32, metalness: 0.45 }),
    black = mat('#1b1c1e', { roughness: 0.55 }),
    seatM = mat('#121314', { roughness: 0.7 });
  const chrome = mat('#c4c8cc', { roughness: 0.2, metalness: 0.9 }),
    R = 24;
  g.add(
    profile(
      [
        [-80, 36],
        [-93, 64],
        [-90, 76],
        [-12, 80],
        [-4, 72],
        [2, 38],
        [42, 34],
        [50, 40],
        [52, 30],
        [10, 22],
        [-30, 28],
        [-60, 32],
      ],
      32,
      body,
    ),
  ); // rear body + floorboard
  g.add(
    profile(
      [
        [48, 38],
        [56, 92],
        [60, 100],
        [70, 96],
        [80, 62],
        [78, 42],
        [64, 30],
        [52, 30],
      ],
      42,
      body,
    ),
  ); // leg shield / front cowl
  g.add(
    profile(
      [
        [-84, 80],
        [-82, 89],
        [-55, 92],
        [-20, 91],
        [-8, 84],
        [-10, 79],
      ],
      30,
      seatM,
    ),
  ); // seat
  for (const z of [62, -62]) {
    const t = P(g, new THREE.TorusGeometry(R * 0.74, R * 0.26, 12, 30), black, 0, R, z);
    t.rotation.y = Math.PI / 2;
    const rim = P(g, new THREE.CylinderGeometry(R * 0.5, R * 0.5, 9, 20), mat('#7d8288', { roughness: 0.3, metalness: 0.7 }), 0, R, z);
    rim.rotation.z = Math.PI / 2;
  }
  const fender = P(g, new THREE.TorusGeometry(R + 2, 3, 6, 20, Math.PI * 0.8), body, 0, R, 62);
  fender.rotation.y = Math.PI / 2;
  fender.rotation.x = 0.3;
  const fork = B(g, 4, 80, 4, black, 0, R, 64);
  fork.rotation.x = 0.18; // front fork up to the bars
  B(g, 34, 13, 22, body, 0, 100, 63, 5); // handlebar cover
  B(g, 16, 8, 2, mat('#eef2f5', { roughness: 0.1, emissive: '#3a4248' }), 0, 103, 74.5, 2); // headlight
  const bars = P(g, new THREE.CylinderGeometry(1.6, 1.6, 70, 10), black, 0, 108, 58);
  bars.rotation.z = Math.PI / 2;
  for (const sx of [-1, 1]) {
    B(g, 1.2, 22, 1.2, chrome, sx * 22, 108, 58);
    const mir = P(g, new THREE.SphereGeometry(5, 12, 8), black, sx * 25, 132, 58);
    mir.scale.set(1.4, 0.9, 0.4);
  }
  B(g, 14, 4, 3, mat('#b3261e', { roughness: 0.3, emissive: '#3a0a08' }), 0, 70, -93, 1); // tail light
  const muf = P(g, new THREE.CylinderGeometry(4.5, 4, 42, 14), chrome, 18, 30, -52);
  muf.rotation.x = Math.PI / 2;
}
const NAME_ZH = {
  Straight: '沙發',
  Corner: 'L 型沙發',
  Chairs: '椅子',
  'Office chairs': '辦公椅',
  'Bar chairs': '吧台椅',
  Stools: '凳子',
  Desks: '桌子',
  'Dining tables': '餐桌',
  Tables: '桌子',
  'Coffee tables': '茶几',
  Cabinets: '櫥櫃',
  'Hanging cabinets': '吊櫃',
  Appliances: '家電',
  'Small appliances': '小家電',
  Kitchenware: '廚具',
  Toilets: '馬桶',
  'Wash-basins': '洗手台',
  'TV stands': '電視櫃',
  Dressers: '抽屜櫃',
  'Closets and wardrobes': '衣櫃',
  Accessories: '配件',
  Lifestyle: '擺設',
  Halloween: '心經書法',
  Arcs: '拱門',
  Garage: '車輛',
  'Wall lights': '壁燈',
  Ottoman: '腳凳',
  Easter: '擺飾',
  Christmas: '擺飾',
  'Closets, wardrobes and cabinets': '櫃子',
  'Wall-mounted': '牆面層板',
  Decor: '擺飾',
  Figurines: '擺飾',
  Toys: '玩具',
  Plants: '植物',
  'Trees and plants': '植物',
  Furniture: '家具',
  Floor: '落地櫃',
  Paintings: '畫',
  Mirrors: '鏡子',
  Clocks: '時鐘',
  'Video and TV': '電視',
  Audio: '音響',
  Climate: '冷氣',
  'Small appliances': '小家電',
};
// The desk setup in the photo: one Dell monitor, keyboard, mouse and a desk phone
function deskSetup(g, w, d, h) {
  const black = mat('#17181a', { roughness: 0.45 }),
    mx = -w * 0.12;
  B(g, 24, 1.2, 18, black, mx, 0, -4, 0.5); // stand base
  const neck = B(g, 5, 16, 3, black, mx, 1, -8);
  neck.rotation.x = -0.12;
  B(g, 56, 34, 2.5, black, mx, 13, -6, 0.6); // monitor
  B(g, 53, 30.5, 0.3, mat('#3d63b8', { roughness: 0.25, emissive: '#1c2e5c' }), mx, 14.7, -4.6); // screen (blue wallpaper)
  B(g, 44, 2, 14, black, mx + 2, 0, 16, 0.6); // keyboard
  B(g, 41, 0.6, 11, mat('#2a2c30'), mx + 2, 2, 16);
  const mouse = B(g, 6, 3, 10, black, mx + 32, 0, 17, 1.5);
  mouse.scale.y = 0.9;
  B(g, 20, 5, 18, black, w / 2 - 14, 0, -2, 1.5); // desk phone
  const hs = B(g, 20, 4, 5, black, w / 2 - 14, 5, -6, 2);
  hs.rotation.y = 0.1;
}
// Folding-screen panel
function screenPanel(g, w, d, h, wood, fill) {
  const W = mat(wood, { roughness: 0.45 }),
    t = Math.max(d, 2.5),
    F = 4;
  B(g, w, F, t, W, 0, 0, 0);
  B(g, w, F, t, W, 0, h - F, 0);
  B(g, F, h, t, W, -w / 2 + F / 2, 0, 0);
  B(g, F, h, t, W, w / 2 - F / 2, 0, 0);
  const light = fill && lum(fill) > 0.6;
  for (let x = -w / 2 + F + 9; x < w / 2 - F - 4; x += 9)
    B(g, 1.6, h - 2 * F, t * 0.6, light ? W : mat(fill || wood, { roughness: 0.5 }), x, F, 0);
  for (let y = F + 34; y < h - F - 10; y += 34) B(g, w - 2 * F, 1.6, t * 0.6, W, 0, y, 0);
  if (light)
    B(
      g,
      w - 2 * F,
      h - 2 * F,
      0.4,
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(fill).convertSRGBToLinear(),
        transparent: true,
        opacity: 0.45,
        roughness: 0.6,
        depthWrite: false,
      }),
      0,
      F,
      -t * 0.2,
    );
}
const FROSTED = new THREE.MeshStandardMaterial({
  color: 0xf4f6f5,
  transparent: true,
  opacity: 0.6,
  roughness: 0.35,
  metalness: 0.05,
  depthWrite: false,
});
// One straight run of the entry cabinet
function cabinetRun(g, L, D, H, ends) {
  const wood = mat('#a86f45', { roughness: 0.45 }),
    door = mat('#93603c', { roughness: 0.4 }),
    rod = mat('#c9cdd1', { roughness: 0.2, metalness: 0.9 });
  const SHOE = 45,
    TOP = 205,
    t = 2.5;
  B(g, L, H, 1.5, wood, 0, 0, -D / 2 + 0.75); // back
  B(g, L, 4, D - 3, mat('#7d5034'), 0, 0, -1.5); // plinth
  for (const y of [4, 24, SHOE, TOP]) B(g, L, t, D - 1.5, wood, 0, y, 0.75); // shelves / dividers
  B(g, L, t, D, wood, 0, H - t, 0); // top
  for (const sx of ends) B(g, t, H, D, wood, sx * (L / 2 - t / 2), 0, 0); // outer side panels
  const bays = Math.max(1, Math.round(L / 50)),
    bw = L / bays;
  for (let k = 1; k < bays; k++) B(g, t, H - 4, D - 1.5, wood, -L / 2 + bw * k, 4, 0.75); // bay dividers
  const coats = ['#2d3a4a', '#7a5c3e', '#9b9b95', '#3e2f2a', '#5d6b57'],
    shoes = ['#2a2a2a', '#f1efe9', '#7a4a2e', '#b33c2e'];
  for (let k = 0; k < bays; k++) {
    const x = -L / 2 + bw * (k + 0.5);
    const r = P(g, new THREE.CylinderGeometry(1.2, 1.2, bw - 4, 10), rod, x, TOP - 10, 0);
    r.rotation.z = Math.PI / 2; // hanging rod
    for (let c = 0; c < 3; c++) {
      // coats on hangers
      const cx = x - bw / 2 + 9 + (c * (bw - 16)) / 2;
      B(g, 4, 95 - c * 12, D - 10, coats[(k * 3 + c) % coats.length], cx, TOP - 12 - (95 - c * 12), 0, 1.5);
    }
    for (const y of [6.5, 26.5])
      for (let c = 0; c < 2; c++)
        // shoes on the open shelves
        B(g, 10, 7, 25, shoes[(k + c + (y > 10 ? 1 : 0)) % shoes.length], x - bw / 4 + (c * bw) / 2, y, 2, 3);
    const y0 = SHOE + t,
      dh = TOP - y0 - 0.5,
      dw = bw - 1.5,
      fz = D / 2 + 0.75,
      F = 6; // coat section: wood-framed frosted-glass door
    B(g, dw, F, 2, door, x, y0, fz);
    B(g, dw, F, 2, door, x, y0 + dh - F, fz);
    B(g, F, dh, 2, door, x - dw / 2 + F / 2, y0, fz);
    B(g, F, dh, 2, door, x + dw / 2 - F / 2, y0, fz);
    B(g, dw - 2 * F, dh - 2 * F, 0.6, FROSTED, x, y0 + F, fz);
    B(g, 1.4, 30, 1.4, mat('#c9a24a', { roughness: 0.3, metalness: 0.8 }), x + dw / 2 - F / 2, y0 + dh * 0.45, fz + 1.6);
    B(g, bw - 1.5, H - TOP - 2 * t, 1.5, door, x, TOP + t, D / 2 + 0.75, 0.5); // top cabinet door
    B(g, 1.4, 8, 1.4, mat('#c9a24a', { roughness: 0.3, metalness: 0.8 }), x + bw / 2 - 6, TOP + 8, D / 2 + 2);
  }
}
// L-shaped entry cabinet built as one piece
function lCabinet(g, h) {
  const H = Math.min(h, 250); // top cabinets ~45 cm tall, not up to the ceiling
  const a = new THREE.Group();
  a.position.set(6, 0, 0);
  g.add(a); // run along the divider: plan x 4752–4862, 42 deep
  cabinetRun(a, 110, 42, H, [-1, 1]);
  const b = new THREE.Group();
  b.position.set(36, 0, 62.5);
  b.rotation.y = -Math.PI / 2;
  g.add(b); // run along the east wall, facing west
  cabinetRun(b, 83, 50, H, [1]);
}
// Lift-top coffee table from the product photo
function liftTable(g, w) {
  const W = Math.min(w, 110),
    D = 55,
    white = mat('#ebe6dc', { roughness: 0.6 }),
    oak = mat('#d8c6a8', { roughness: 0.55 }),
    black = mat('#1d1e20', { roughness: 0.4, metalness: 0.3 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) Cyl(g, 1.6, 1.6, 2, black, sx * (W / 2 - 5), 0, sz * (D / 2 - 5), 10);
  B(g, W, 24, D, white, 0, 2, 0); // drawer base
  for (const k of [0, 1]) {
    const x = -W / 2 + W * 0.33 * (k + 0.5) + 1;
    B(g, W * 0.33 - 2, 20, 1, white, x, 4, D / 2 + 0.5, 0.4);
    B(g, 12, 1.6, 1, black, x, 19, D / 2 + 1.2);
  }
  const rim = 19,
    y0 = 26; // oak storage tray on top
  B(g, W, rim, 2, oak, 0, y0, D / 2 - 1);
  B(g, W, rim, 2, oak, 0, y0, -D / 2 + 1);
  B(g, 2, rim, D, oak, -W / 2 + 1, y0, 0);
  B(g, 2, rim, D, oak, W / 2 - 1, y0, 0);
  const split = W * 0.2;
  B(g, 2, rim - 2, D - 4, oak, split, y0, 0);
  B(g, W / 2 - split - 2, rim - 6, 1.6, oak, (split + W / 2) / 2, y0, 0);
  for (const [x, z, c] of [
    [split + 12, -12, '#e9e2d4'],
    [split + 26, -12, '#e9e2d4'],
    [split + 20, 12, '#5e8a7a'],
  ])
    Cyl(g, 4, 4, 9, c, x, y0, z, 14);
  const lx = (-W / 2 + split) / 2,
    lw = W / 2 + split - 4; // lifted top + arms
  B(g, lw, 2.5, D - 8, oak, lx, 58, 6, 0.6);
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) {
      const a = B(g, 2.5, 34, 3, black, lx + sx * (lw / 2 - 8), 26, sz * 12 + 3);
      a.rotation.x = 0.25;
    }
  B(g, 34, 1.6, 23, mat('#3a3d42', { metalness: 0.4, roughness: 0.4 }), lx - 6, 60.5, 8, 0.5); // laptop
  const scr = B(g, 34, 21, 1, mat('#2b2e33', { roughness: 0.3 }), lx - 6, 61, -3);
  scr.rotation.x = -0.25;
}
// Staggered walnut bookcase used as a room divider, with books
function staggerShelf(g, w, d, h) {
  const wood = mat('#5d4433', { roughness: 0.5 }),
    H = Math.min(h, 200),
    rows = 4,
    rh = H / rows,
    r = rng(41);
  for (const sx of [-1, 1]) B(g, 3, H, d, wood, sx * (w / 2 - 1.5), 0, 0);
  for (let k = 0; k <= rows; k++) B(g, w, 3, d, wood, 0, Math.min(k * rh, H - 3), 0);
  const books = ['#f0ece4', '#e9b7c3', '#2f4a3a', '#c9612f', '#dcd6c8', '#8fa58b'];
  for (let k = 0; k < rows; k++) {
    const xd = (k % 2 ? 0.22 : -0.12) * w; // dividers alternate position per row
    B(g, 3, rh - 3, d, wood, xd, k * rh + 3, 0);
    if (k % 2 === 0)
      for (let i = 0; i < 9; i++) B(g, 3.2, rh * (0.55 + r() * 0.25), d * 0.7, books[i % 6], xd + 6 + i * 3.6, k * rh + 3, 0);
    else for (let i = 0; i < 7; i++) B(g, 3.2, rh * (0.55 + r() * 0.25), d * 0.7, books[(i + 2) % 6], -w / 2 + 8 + i * 3.6, k * rh + 3, 0);
  }
}
