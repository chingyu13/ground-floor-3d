// Entry east wall, as the cabinet maker would build it
function coatDetail() {
  const g = new THREE.Group(),
    stuff = new THREE.Group(),
    doors = [],
    oak = D3.oak(),
    p = D3.paint(),
    { T, BK, DR } = DT;
  const { a, t, b, H, D, TW, TH } = COAT,
    tb = t + TW,
    zb = -D / 2,
    zf = D / 2 - DR,
    CD = zf - zb,
    zc = (zb + zf) / 2,
    f = D / 2;
  const fx = a + 15,
    dj = (fx + t) / 2,
    mid = (a + t) / 2,
    m = dj,
    xn = a - 0.1 + T,
    xs = t - T,
    wm = (xn + xs) / 2,
    lo = 64,
    { hat, rail } = COAT;

  // wardrobe: recessed dark plinth; one body 3..H (210, shorter than a 244 board)
  B(g, t - a - 4, 3, D - 6, D3.dark(), mid, 0, -3);
  for (const [y0, y1] of [[3, H]]) {
    dBoard(g, T, y1 - y0, CD, p, xn - T / 2, y0, zc);
    dBoard(g, T, y1 - y0, CD, p, xs + T / 2, y0, zc);
    dBoard(g, 1.2, y1 - y0, D, p, a - 0.7, y0, 0);
    dBoard(g, xs - xn, y1 - y0, BK, p, wm, y0, zb + BK / 2);
    dBoard(g, xs - xn, T, CD - BK, p, wm, y1 - T, zc + BK / 2);
  }
  dBoard(g, 1.2, H - TH, D, p, t + 0.6, TH, 0);
  TB(g, xs - xn, T, CD - BK, oak, wm, hat, zc + BK / 2); // fixed teak hat shelf
  // A: three open teak shoe tiers
  TB(g, xs - xn, T, D - BK, oak, wm, 3, BK / 2);
  dBoard(g, T, lo - T - 3 - T, CD - BK, p, m, 3 + T, zc + BK / 2);
  for (const y of [21.6, 40.2])
    for (const [x0, x1] of [
      [xn, m - T / 2],
      [m + T / 2, xs],
    ])
      if (y > 30)
        TB(g, x1 - x0, T, D - BK, oak, (x0 + x1) / 2, y, BK / 2).userData.shelf = '固'; // 40.2 stays fixed: it ties the centre panel
      else {
        TB(g, x1 - x0 - 0.4, T, D - BK - 1, oak, (x0 + x1) / 2, y, BK / 2 - 0.5).userData.shelf = '活'; // loose, on pins
        dPins(g, x0, x1, y, [zb + BK + 4, f - 6]);
      }
  dBoard(g, xs - xn, T, CD - BK, p, wm, lo - T, zc + BK / 2);
  // B, C: centre partition and the stile that carries the left door's hinges, in each box
  for (const [y0, y1] of [
    [lo, hat],
    [hat + T, H - T],
  ]) {
    dBoard(g, T, y1 - y0, CD - BK, p, m, y0, zc + BK / 2);
    dBoard(g, T, y1 - y0, 10, p, fx + T / 2, y0, zf - 5); // only a 10 cm deep stile behind the fixed front
  }
  const bays = [
    [xn, m - T / 2],
    [m + T / 2, xs],
  ];
  for (const [x0, x1] of bays) {
    const r = Cyl(g, 1.3, 1.3, x1 - x0 - 1.2, metalM(), 0, 0, 0, 14);
    r.rotation.z = Math.PI / 2;
    r.position.set((x0 + x1) / 2, rail, 0);
    for (const x of [x0 + 0.3, x1 - 0.3]) B(g, 0.6, 4.4, 4.4, metalM(), x, rail - 2.2, 0);
  }
  for (const [y0, y1] of [[lo, H]]) B(g, 15 - DT.gap, y1 - y0 - DT.gap, DR, p, a + 7.5, y0 + DT.gap / 2, zf + DR / 2, 0.2); // fixed front, clears the entry screen's dowels
  for (const [y0, y1, part, n] of [[lo, H, ['B', 'C'], '衣櫃']]) {
    const dl = dDoor(g, doors, fx, dj, y0, y1, zf, 'L', `${n}左門`, { part, max: 1.658, handle: true }),
      dr = dDoor(g, doors, dj, t, y0, y1, zf, 'R', `${n}右門`, { part, max: Math.PI / 2, handle: true }); // drawn to 90°: it touches the drawer over the helmets
    // the left door is drawn to 95°, where it touches the screen's dowels
    for (const d of [dl, dr]) TB(d.pv, 1.4, 46, 1.6, oak, d.s * (dj - fx - DT.gap - 4), 100 - lo, DR + 0.8); // teak pulls on the two tall doors
  }

  // D, E: the low run, four equal doors
  const open1 = !!(world && world.floorLine !== 'straight'), // garage line at the helmet cell's south edge: no door under it, open shoe tiers
    q4 = (b - t) / 4,
    q1 = COAT.q1 || q4, // the first bay; the trial page sets it so the upright lines up with the helmet cell's side
    q3 = COAT.q2 || (b - t - q1) / 3, // the second bay; the trial page sets it to the seller's drawer width
    cl = t + q1 + q3,
    c2 = (cl + b) / 2, // the two doors of the south box split it in half
    lowBays = [
      [open1 ? t + q1 + T / 2 : t + T, cl - T],
      [cl + T, b - T],
    ];
  for (const x of [t + T / 2, cl - T / 2, cl + T / 2, b - T / 2, ...(open1 ? [t + q1] : [])])
    dBoard(g, T, 40, CD - BK, p, x, 0, zc + BK / 2);
  if (open1) {
    const x0 = t + T,
      x1 = t + q1 - T / 2,
      cx = (x0 + x1) / 2;
    B(g, x1 - x0, 3, D - BK - 6, D3.dark(), cx, 0, BK / 2 - 3);
    TB(g, x1 - x0, T, D - BK, oak, cx, 3, BK / 2); // same tiers as the wardrobe's shoe rack
    TB(g, x1 - x0 - 0.4, T, D - BK - 1, oak, cx, 21.6, BK / 2 - 0.5).userData.shelf = '活'; // loose, on pins
    dPins(g, x0, x1, 21.6, [zb + BK + 4, f - 6]);
    for (const [y, c1] of [
      [3 + T, '#2d2b2a'],
      [21.6 + T, '#b5674a'],
    ])
      for (const s of [-1, 1]) B(stuff, 8.5, 9, 24, c1, cx + s * 4.6, y, 4, 2.5);
  }
  for (const [x0, x1] of [
    [t, cl],
    [cl, b],
  ])
    dBoard(g, x1 - x0, 40, BK, p, (x0 + x1) / 2, 0, zb + BK / 2);
  for (const [x0, x1] of lowBays) for (const z of [zf - 4, zb + BK + 4]) dBoard(g, x1 - x0, T, 8, p, (x0 + x1) / 2, 40 - T, z);
  TB(g, b - t, 4, D, oak, (t + b) / 2, 40, 0);
  dBoard(g, T, TH - T - 44, D, p, tb - T / 2, 44, 0); // helmet cell: its north side is the wardrobe's side panel
  dBoard(g, TW - T, TH - T - 44, BK, p, t + (TW - T) / 2, 44, zb + BK / 2);
  dBoard(g, TW, T, D, p, t + TW / 2, TH - T, 0);
  const shoeCols = ['#efece4', '#2d2b2a', '#7a4a2e', '#5f6f7a', '#b5674a', '#8a9680', '#c9b38c'];
  lowBays.forEach(([x0, x1], i) => {
    const cx = (x0 + x1) / 2;
    dBoard(g, x1 - x0, T, CD - BK, p, cx, 3, zc + BK / 2); // bottom 3 off the floor, a rail under its front edge
    dBoard(g, x1 - x0, 3, T, p, cx, 0, zf - T / 2);
    dBoard(g, x1 - x0 - 0.4, T, 50, p, cx, 20.4, -1.4).userData.shelf = '活'; // loose board shelf on pins
    dPins(g, x0, x1, 20.4, [-20, 17]);
    for (const [y, r] of [
      [3 + T, 0],
      [20.4 + T, 1],
    ])
      for (let k = 0; k < Math.max(1, Math.round((x1 - x0 - 8) / 19)); k++)
        for (const z of [-13.8, 11.2])
          for (const s of [-1, 1])
            B(stuff, 8.5, 9, 24, shoeCols[(k * 2 + r + i + (z > 0 ? 1 : 0)) % 6], x0 + 13.4 + k * 18.8 + s * 4.6, y, z, 2.5);
  });
  [
    [t, t + q1, 'L'],
    [t + q1, cl, 'R'],
    [cl, c2, 'L'],
    [c2, b, 'R'],
  ].forEach(([x0, x1, sd], i) => {
    if (open1 && !i) return; // open shoe tiers under the helmet cell
    const d = dDoor(g, doors, x0, x1, 0.7, 40, zf, sd, `矮櫃門 ${i + 1}`, { part: 'E' }),
      w = x1 - x0 - DT.gap,
      cx = (d.s * w) / 2;
    B(d.pv, w, 2.2, 0.3, D3.dark(), cx, 0, DR + 0.05);
    for (const y of [31.4, 33.8]) B(d.pv, 14, 0.7, 0.3, D3.dark(), cx, y, DR + 0.05);
  });
  // F: seat pad on the teak top
  B(stuff, b - tb - 2, 5, D - 8, D3.linen(), (tb + b) / 2, 44, 3, 2.2);
  for (let k = 0; k < 2; k++)
    B(stuff, (b - tb - 2) / 2 - 0.6, 36, 10, mat('#c3bbab', { roughness: 0.95 }), tb + 1 + ((b - tb - 2) / 2) * (k + 0.5), 50, zb + 5.4, 3);
  B(stuff, 36, 26, 10, D3.sage(), (tb + b) / 2, 50, zb + 17.5, 5).rotation.x = -0.16;
  // G: the side that faces the living room
  {
    const c = new THREE.Group();
    c.position.set(a - 1.95, 116, 0);
    c.rotation.y = -Math.PI / 2;
    d3Crane(c);
    c.userData.art = true;
    stuff.add(c);
  }
  {
    const c = new THREE.Group();
    c.position.set(t + 1.25, 126, 0);
    c.rotation.y = Math.PI / 2;
    d3ClothScroll(c, 'fuji', 48, 54);
    c.userData.art = true;
    stuff.add(c);
  }

  // H, I, J: the entry screen
  const SC = { L: 112, x: -140.2, z: 86, F: 11, B: -11, RT: 1.2, RZ: -8.2, dz: -10.7, n: 16 },
    sg = new THREE.Group(),
    ss = new THREE.Group();
  for (const q of [sg, ss]) {
    q.position.set(SC.x, 0, SC.z);
    q.rotation.y = Math.PI / 2;
  }
  g.add(sg);
  stuff.add(ss);
  const W0 = -SC.L / 2,
    W1 = SC.L / 2,
    SX = W0,
    SI = SX + T,
    SJ = (SX + W1) / 2,
    SD = SC.F - SC.B,
    ST = PB.T,
    SH = PB.H,
    gapM = D3.gap();
  const sRibs = (q, x0, x1, y, h, z, n) => {
    const bw = (x1 - x0) / n;
    for (let k = 0; k < n; k++) TB(q, bw - 0.9, h, SC.RT, oak, x0 + bw * (k + 0.5), y, z);
  };
  // H: shoe cabinet under the trough
  B(sg, W1 - SI, 3, SD - 2.5, D3.dark(), (SI + W1) / 2, 0, -1.25);
  TB(sg, T, SH - 4, SD + T, oak, SX + T / 2, 0, -T / 2);
  TB(sg, T, 4, SC.F - SC.RZ, oak, SX + T / 2, SH - 4, (SC.F + SC.RZ) / 2);
  B(sg, W1 - SI, SH - 4, T, gapM, (SI + W1) / 2, 0, SC.B - T / 2);
  sRibs(sg, SX, W1, 0, SH, SC.B - T - SC.RT / 2, 34);
  TB(sg, W1 - SI, T, SD, oak, (SI + W1) / 2, 3, 0);
  TB(sg, W1 - SI, T, SD, oak, (SI + W1) / 2, 40.2, 0);
  TB(sg, T, 40.2 - 3 - T, SD, oak, SJ + T / 2, 3 + T, 0);
  for (const [x0, x1] of [
    [SI, SJ],
    [SJ + T, W1],
  ])
    if (x1 === W1)
      TB(sg, x1 - x0, T, SD, oak, (x0 + x1) / 2, 21.6, 0).userData.shelf = '固'; // fixed: the east end is open to the wardrobe, no side for pins
    else {
      TB(sg, x1 - x0 - 0.4, T, SD - 1, oak, (x0 + x1) / 2, 21.6, -0.5).userData.shelf = '活'; // west bay: loose, on pins
      dPins(sg, x0, x1, 21.6, [SC.B + 3, SC.F - 5]);
    }
  for (const [x0, x1, n] of [
    [SX, SJ, '隔屏鞋櫃左門'],
    [SJ, W1, '隔屏鞋櫃右門'],
  ]) {
    // both leaves hinge on their west edge: the end side and the partition
    const d = dDoor(sg, doors, x0, x1, 0.7, ST - 0.3, SC.F, 'L', n, { part: 'H' }),
      w = x1 - x0 - DT.gap,
      h = ST - 1 - DT.gap,
      bw = w / 17;
    B(d.pv, w, h, 0.15, gapM, w / 2, 0, DR + 0.075);
    for (let i = 0; i < 17; i++) TB(d.pv, bw - 0.9, h, SC.RT, oak, bw * (i + 0.5), 0, DR + SC.RT / 2);
  }
  // I: planter trough 42..58 on the cabinet's top board
  B(sg, W1 - SX, SH - ST, T, gapM, (SX + W1) / 2, ST, SC.F + T / 2);
  sRibs(sg, SX, W1, ST, SH - ST, SC.F + T + SC.RT / 2, 34);
  TB(sg, T, SH - 4 - ST, SD, oak, W1 - T / 2, ST, 0);
  TB(sg, T, 4, SC.F - SC.RZ, oak, W1 - T / 2, SH - 4, (SC.F + SC.RZ) / 2);
  {
    const x0 = SI + 0.5,
      x1 = W1 - T - 0.5,
      z0 = SC.RZ + 0.4,
      z1 = SC.F - 0.4,
      xm = (x0 + x1) / 2,
      zm = (z0 + z1) / 2,
      st = metalM(),
      bx = mat('#4b4f52', { roughness: 0.7 }),
      n = 3,
      bw = (x1 - x0 - 1.2) / n;
    B(sg, x1 - x0, 0.3, z1 - z0, st, xm, ST, zm);
    for (const z of [z0 + 0.15, z1 - 0.15]) B(sg, x1 - x0, 15, 0.3, st, xm, ST, z);
    for (const x of [x0 + 0.15, x1 - 0.15]) B(sg, 0.3, 15, z1 - z0 - 0.6, st, x, ST, zm);
    for (let k = 0; k < n; k++) {
      const cx = x0 + 0.6 + bw * (k + 0.5);
      for (const s of [-1, 1]) B(sg, 2, 2, z1 - z0 - 2, bx, cx + s * bw * 0.3, ST + 0.3, zm);
      B(sg, bw - 0.6, 11.2, z1 - z0 - 1.4, bx, cx, ST + 2.3, zm, 0.5);
      B(sg, bw - 1.8, 0.5, z1 - z0 - 2.6, '#4a3b2c', cx, ST + 13.5, zm);
    }
  }
  // J: bottom rail on the back panel
  TB(sg, W1 - SX, 4, SC.RZ - SC.B + T, oak, (SX + W1) / 2, SH - 4, (SC.RZ + SC.B - T) / 2);
  for (let k = 0; k < SC.n; k++) B(sg, 1.8, H - 4 - SH, 4, oak, W0 + 2 + ((SC.L - 4) * k) / (SC.n - 1), SH, SC.dz);
  TB(sg, SC.L, 4, 5, oak, 0, H - 4, SC.dz);
  B(g, 4, 0.3, 44, metalM(), SC.x + SC.dz, H, f + 6);
  B(g, 26, 0.3, 4, metalM(), SC.x + SC.dz + 15, H, f - 14);

  // what goes inside
  for (let tier = 0; tier < 3; tier++)
    for (const [x0, n] of [
      [xn, 3],
      [m + T / 2, 2],
    ])
      for (let k = 0; k < n; k++) {
        const boot = tier === 2 && k === 0;
        for (const s of [-1, 1])
          B(
            stuff,
            7,
            boot ? 17 : 8,
            27,
            shoeCols[(k * 3 + tier * 2 + (x0 > m ? 1 : 0)) % 7],
            x0 + (n === 3 ? 11.5 : 13) + k * (n === 3 ? Math.min(19, (m - T / 2 - xn - 23) / 2) : 20) + s * 4, // three pairs close up in a narrower bay
            3 + T + tier * 18.6,
            11,
            2.8,
          );
      }
  const coatCols = ['#2d3a4a', '#7a5c3e', '#9b9b95', '#b5674a', '#5d6b57', '#3e2f2a', '#c9b38c', '#48545c'],
    wood = mat('#b98a55', { roughness: 0.6 });
  const coat = (x, h, c) => {
    B(stuff, 4.2, h, 44, mat(c, { roughness: 0.95 }), x, rail - 4.5 - h, 0, 2);
    B(stuff, 0.8, 1.2, 40, wood, x, rail - 5, 0);
    Cyl(stuff, 0.25, 0.25, 3.8, metalM(), x, rail - 3.8, 1.6, 6);
    const hk = P(stuff, new THREE.TorusGeometry(1.6, 0.25, 6, 12, Math.PI), metalM(), x, rail, 0);
    hk.rotation.y = Math.PI / 2;
  };
  [3.2, 9.6, 18.5, 25.5, 32.5, 39.5, 46.5].forEach((dx, k) => coat(bays[0][0] + dx, 62 + ((k * 37) % 5) * 10, coatCols[k]));
  for (let k = 0; k < 5; k++) coat(bays[1][0] + 4.6 + k * 8, 52 + ((k * 3) % 5) * 2, coatCols[(k + 3) % 8]); // short jackets end above the upper loose shelf
  {
    const [x0, x1] = bays[1],
      cx = (x0 + x1) / 2,
      sd = zf - 3 - (zb + BK + 0.5);
    for (const y of COAT_SH) {
      dBoard(g, x1 - x0 - 0.4, T, sd, p, cx, y, zf - 3 - sd / 2).userData.shelf = '活'; // loose shelf, 3 back from the front: clears the hinge plates
      dPins(g, x0, x1, y, [zb + BK + 4, zf - 7]);
    }
    const bag = (x, y, w, h, c) => {
      B(stuff, w, h, 11, mat(c, { roughness: 0.8 }), x, y, 6, 2.5);
      const hd = P(stuff, new THREE.TorusGeometry(w / 4, 0.5, 6, 14, Math.PI), mat(c, { roughness: 0.7 }), x, y + h - 0.5, 6);
      hd.scale.y = 4 / (w / 4); // handle 4 high
    }; // bags on all three levels under the short jackets
    bag(cx - 9.5, lo, 18, 12, '#7a5c3e');
    bag(cx + 10, lo, 16, 11.5, '#2d2b2a');
    bag(cx - 9.5, COAT_SH[0] + T, 17, 12, '#b5674a');
    bag(cx + 10, COAT_SH[0] + T, 16, 11.5, '#c9b38c');
    B(stuff, 22, 4, 13, mat('#3e2f2a', { roughness: 0.8 }), cx - 6, COAT_SH[1] + T, 4, 1.5); // flat clutch under the jacket hems
  }
  {
    const x = bays[0][1] - 3.4, // the long umbrella hangs with the long coats
      c = mat('#22262b', { roughness: 0.6 });
    Cyl(stuff, 1.2, 2, 68, c, x, rail - 85, 4.6, 10);
    Cyl(stuff, 0.4, 0.4, 14.8, D3.ink(), x, rail - 17, 4.6, 6);
    const hk = P(stuff, new THREE.TorusGeometry(4.6, 0.5, 6, 14, Math.PI), D3.ink(), x, rail - 2.2, 0);
    hk.rotation.y = Math.PI / 2;
  }
  const fullHelmet = (x, y, zz, c, dir) => {
    const q = new THREE.Group();
    q.position.set(x, y, zz);
    q.rotation.y = (dir * Math.PI) / 2;
    stuff.add(q);
    const sh = P(
      q,
      new THREE.SphereGeometry(14, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.8),
      mat(c, { roughness: 0.28, side: THREE.DoubleSide }),
      0,
      12.5,
      0,
    );
    sh.scale.set(1, 1.02, 1.1); // 31 long (owner's largest, measured)
    const v = P(
      q,
      new THREE.SphereGeometry(14.3, 22, 10, -Math.PI * 0.32, Math.PI * 0.64, Math.PI * 0.34, Math.PI * 0.2),
      mat('#3a3f46', { roughness: 0.1, metalness: 0.2 }),
      0,
      12.5,
      0,
    );
    v.scale.set(1, 1.02, 1.1);
  };
  const openHelmet = (x, y, zz, c) => {
    const q = P(
      stuff,
      new THREE.SphereGeometry(12.5, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
      mat(c, { roughness: 0.3, side: THREE.DoubleSide }),
      x,
      y,
      zz,
    );
    q.scale.set(1, 1.2, 1.12);
    B(stuff, 14, 1, 4, mat('#2b2b2b'), x, y + 0.2, zz + 14);
  };
  {
    // thin drawer over the helmets: wallet and keys ride in it
    dBoard(g, TW - T, T, D - BK, p, t + (TW - T) / 2, 73.8, BK / 2);
    dBoard(g, T, TH - T - 75.6, f - zb - BK, p, t + T / 2, 75.6, (zb + BK + f) / 2); // spacer for the slide: the open wardrobe door clears the drawer front
    const dr = dDrawer(g, doors, t + T, tb - T, 75.6, TH - T, zf, 40, '安全帽格上的薄抽屜（錢包、鑰匙）', {
      part: 'D',
      inner: [t + T, tb - T],
    });
    B(dr.pv, 11, 2, 9, mat('#5a3a26', { roughness: 0.7 }), -7, 2.3, -12, 0.6);
    B(dr.pv, 6, 1, 4, mat('#b9bcc0', { roughness: 0.3, metalness: 0.4 }), 6, 2.3, -10, 0.3);
    B(dr.pv, 3, 1.2, 5, '#c8423a', 9, 2.3, -16, 0.4);
  }
  fullHelmet(t + (TW - T) / 2, 44, 13.5, '#1f2226', 1);
  fullHelmet(t + (TW - T) / 2, 44, -14.8, '#f2f2ef', 1); // helmet cell: two full-face helmets lying sideways, one behind the other
  stuffBox(stuff, 30, 22, 24, D3.linen(), bays[0][0] + 17.2, hat + T, -16);
  openHelmet(bays[0][0] + 34, hat + T, 11, '#c9cdd1'); // top cupboard: hats box, the third full-face and two open-face helmets, a bag
  fullHelmet(xs - 15.2, hat + T, 8, '#2c4a7a', 0);
  B(stuff, 13, 20, 26, mat('#c9b38c', { roughness: 0.9 }), bays[1][0] + 7.5, hat + T, 0, 3);

  // entry screen: shoes lying sideways
  for (let tier = 0; tier < 2; tier++)
    for (const [x0, bi] of [
      [SI, 0],
      [SJ + T, 1],
    ])
      for (let k = 0; k < 2; k++) {
        const col = shoeCols[(k + bi * 2 + tier * 3) % 7],
          cx = x0 + 15 + k * 28.5,
          y = 3 + T + tier * 18.6;
        for (const s of [-1, 1]) {
          B(ss, 27, 4.5, 9, col, cx, y, s * 5.2, 2);
          B(ss, 14, 9, 8.6, col, cx - 6, y, s * 5.2, 2.5);
        }
      }
  lowPlanting(ss, SC.L, SH - 2, PB.D / 2, 31);

  const f1 = v => +v.toFixed(1),
    bw = [f1(m - T / 2 - xn), f1(xs - m - T / 2)]; // wardrobe bays
  const parts = [
    {
      key: 'A',
      name: '下段・開放鞋架三層',
      dim: `${f1(xs - xn)} × ${D} × ${lo}，層板離地 3／21.6／40.2`,
      box: [a - 1.3, 0, zb, t, lo, f],
      text: `木紋層板三層，正面開放、不做門。左右兩格 21.6 那片是活動的（層板粒，3.2 cm 一段可調，放高筒靴時往上調）；40.2 那片固定，撐住中間立板，也跟隔屏鞋櫃的頂板在轉角接平；北端跟玄關隔屏的鞋櫃在轉角連通。朝客廳那面側板封到地。一片立板（對齊上面兩扇門的門縫）把 ${f1(xs - xn)} 寬分成兩格（約 ${bw[0]} 和 ${bw[1]}），層板才不會下垂。下面 3 cm 黑色內縮踢腳。`,
    },
    {
      key: 'B',
      name: '中段・掛衣區',
      dim: `門 ${dj - fx} × ${H - lo} 兩扇，掛衣內高 ${hat - lo}`,
      box: [a - 1.3, lo, zb, t, hat, f],
      text: `門從離地 64 開始，兩扇對開，木紋直把手。中隔板對齊門縫，分成兩格：左格約 ${bw[0]}（含固定面板後面那段）、右格約 ${bw[1]}，掛衣桿離地 ${rail}（桿中心）。左格掛長大衣（${rail - 4.5 - lo} 以內）和長雨傘；右格掛短外套（60 以內），下面兩片活動層板（離地 ${COAT_SH[0] + T}、${COAT_SH[1] + T}，層板粒 3.2 cm 一段可調，避開 73 和 138 的鉸鏈高度），三層都放包包：下面兩格淨高約 ${f1(COAT_SH[0] - lo)}、${f1(COAT_SH[1] - COAT_SH[0] - T)}，放得下站著的小包和斜背包，最上面一層只剩約 ${f1(rail - 4.5 - 60 - COAT_SH[1] - T)} cm（上面是外套下襬），放手拿包、皮夾；要放 30 公分高的大包，拿掉一片層板就好。層板前緣退 3 cm 讓開鉸鏈座。門從 64 一片到頂 ${H}，不分上下門。最左邊 15 cm 是固定面板（避開隔屏的木柱），面板後面不隔開，掛衣桿和層板都通到最左邊。`,
    },
    {
      key: 'C',
      name: '上層・木紋帽架',
      dim: `層板離地 ${hat}，上面淨高 ${f1(H - T - hat - T)}`,
      box: [a - 1.3, hat, zb, t, H, f],
      text: `整座 ${H - 3} 高（離地 3～${H}），比 244 板材短，一個箱體做到櫃頂（不到天花板），不另外疊頂箱。掛衣桿上方 ${hat} 一片固定木紋層板（帽架），兩邊鎖進側板、中間立板上下對齊；上面淨高約 ${Math.floor(H - T - hat - T)}，放帽子和安全帽，跟衣櫃同一對門。`,
    },
    {
      key: 'D',
      name: '安全帽格（開放）＋薄抽屜',
      dim: `${TW} × ${TH - 44}（離地 44～${TH}）× ${D}`,
      box: [t, 44, zb, tb, TH, f],
      text: `在窗台（90）以下，不擋窗戶。寬度跟下面第一扇矮櫃門對齊。開放一格，北側不另做側板，直接用外套櫃的側板，內寬 ${f1(TW - T)}、內高約 30。最上面一個薄抽屜（面板 ${f1(TW - 2 * T - DT.gap)} × 10，內高約 5.5、深 40）：抽屜那一段左邊墊一片 1.8 板（滑軌鎖在上面，正面看是一條 1.8 的白邊），衣櫃右門開到 90° 才不會碰到拉出來的抽屜；抽屜底下一片固定板。頂板白色，和側板一樣 18 mm。`,
    },
    {
      key: 'E',
      name: '矮櫃一整排（安全帽格和椅子下面）',
      dim: open1 ? `${f1(b - t)} × 40 × ${D}，開放鞋架 ${f1(q4)}＋門 3 片各 ${f1(q4)}` : `${f1(b - t)} × 40 × ${D}，門 4 片各 ${f1(q4)}`,
      box: [t, 0, zb, b, 40, f],
      text: open1
        ? `安全帽格正下方那 ${q4} 不做門：做成開放鞋架，木紋層板離地 3／21.6（21.6 那片活動，層板粒），跟外套櫃下段鞋架同高、同樣內縮黑底座，看起來像鞋架延伸過來；旁邊一片立板隔開，立板剛好壓在木地板和車庫石材的交界線上（開放格站木地板，其餘站石材，各自調平）。其餘三扇門：第二扇單開，後兩扇對開。門下緣一條黑色橫帶到離地 3，上面兩條透氣縫。門後是一般有底板的櫃子：底板離地 3（前緣下面一條 3 cm 拉條，藏在門後），每格一片活動層板（層板粒，3.2 cm 一段可調），預設離地約 22，上下各放一層鞋。`
        : '四扇等寬的門兩兩對開。門下緣一條黑色橫帶到離地 3，上面兩條透氣縫。門後是一般有底板的櫃子：兩個箱體，底板離地 3（前緣下面一條 3 cm 拉條，藏在門後），每格一片活動層板（層板粒，3.2 cm 一段可調），預設離地約 22，上下各放一層鞋。',
    },
    {
      key: 'F',
      name: '穿鞋椅・木紋椅面＋坐墊',
      dim: `椅面 ${f1(b - t)} × ${D} × 4，坐墊 ${f1(b - tb - 2)} × 52 × 5`,
      box: [tb, 40, zb, b, 86, f],
      text: `一片木紋從安全帽格下面連到椅子末端，上緣離地 44，60 深。坐墊和靠背墊不在施工範圍。`,
    },
    {
      key: 'G',
      name: '朝客廳那面',
      dim: `${D} × ${H - 3} 素面側板，一片到櫃頂`,
      box: [a - 14, 3, zb, a, H, f],
      text: `素面側板，不挖凹格，側板＋12 mm 封板都是一片到櫃頂，沒有接縫。掛業主的書法（約 28 × 90，下緣離地 116）。下面不裝橫板。`,
    },
    {
      key: 'H',
      name: '隔屏下段・兩層鞋櫃＋木紋直條門',
      dim: `${SC.L} × 42 × 28，門 2 片各 ${f1((SC.L - 0.6) / 2)} × 40.7`,
      box: [SC.x - 14, 0, f, SC.x + 14, ST, f + SC.L],
      cam: [SC.x + 300, 110, SC.z + 70],
      text: `花槽下面的兩層鞋櫃。木紋層板在離地 3／21.6／40.2，跟外套櫃的鞋架同高，在轉角直接連通。每層淨高 16.8、內深 22。中間一片立板把 ${SC.L - 2} 分成兩格（各 ${f1((SC.L - 3.6) / 2)}）。兩扇門都掛在左邊（左門掛西端側板、右門掛中間立板），往走道那邊開；東端要跟外套櫃連通，沒有側板。左格 21.6 那片是活動層板（層板粒）；右格東端沒有側板可以鑽層板粒孔，21.6 那片固定。`,
    },
    {
      key: 'I',
      name: '隔屏中段・花槽',
      dim: `${SC.L} × 16（離地 42～58）× 28，接水盤約 ${SC.L - 6} × 18 × 15`,
      box: [SC.x - 14, ST, f, SC.x + 14, SH, f + SC.L],
      cam: [SC.x + 260, 170, SC.z + 70],
      text: '外面是木紋直條，跟下面的門連成一片。裡面放一個不鏽鋼接水盤（不開孔）。盆栽連濕土和水約 30 公斤，花槽底板要撐得住。',
    },
    {
      key: 'J',
      name: '隔屏上段・直立木條格柵＋上下橫桿',
      dim: `木條 ${SC.n} 支・1.8 寬 × 4 深・淨高 ${H - 4 - SH}；上橫桿 ${SC.L} × 5 × 4`,
      box: [SC.x - 14, SH, f, SC.x - 6, H, f + SC.L],
      cam: [SC.x + 420, 150, SC.z + 130],
      text: `直立的長木條（木紋色 18 mm 板裁條），在靠客廳那側，中心間距 ${f1((SC.L - 4) / (SC.n - 1))}（空隙約 5.4）。下端接在花槽後緣的木紋下橫桿（離地 54～58），上端接在上橫桿。上橫桿頂 ${H}，跟外套櫃等高，不碰天花板；東端鎖在外套櫃最北邊的固定面板上，頂上再壓一片 L 形鐵片（在 ${H} 高的地方，看不到）。`,
    },
  ];
  const zd = f + 2,
    xl = a - 1.3;
  const dims = [
    [[xl, H, zd], [b, H, zd], [0, 26, 0], `總寬 ${(b - xl).toFixed(1)}`],
    [[a, H, zd], [fx, H, zd], [0, 11, 0], '15'],
    [[fx, H, zd], [dj, H, zd], [0, 11, 0], `${f1(dj - fx)}`],
    [[dj, H, zd], [t, H, zd], [0, 11, 0], `${f1(t - dj)}`],
    [[t, H, zd], [tb, H, zd], [0, 11, 0], `${f1(TW)}`],
    [[tb, H, zd], [b, H, zd], [0, 11, 0], `${f1(b - tb)}`],
    [[xl, 0, zd], [xl, H, zd], [-80, 0, 0], `總高 ${H}`],
    [[xl, 0, zd], [xl, lo, zd], [-62, 0, 0], `${lo}`],
    [[xl, lo, zd], [xl, H, zd], [-62, 0, 0], `${H - lo}`], // far enough left to stay clear of the entry screen
    [[b, 0, zd], [b, 40, zd], [14, 0, 0], '40'],
    [[b, 40, zd], [b, 44, zd], [14, 0, 0], '4'],
    [[tb, 0, zd], [tb, TH, zd], [b - tb + 42, 0, 0], `安全帽格頂 ${TH}`],
    [[b, 44, zb], [b, 44, f], [8, 6, 0], `深 ${D}`],
    ...[
      [3 + T, 21.6],
      [21.6 + T, 40.2],
      [40.2 + T, lo - T],
      [lo, COAT_SH[0]],
      [COAT_SH[0] + T, COAT_SH[1]],
      [COAT_SH[1] + T, hat],
      [hat + T, H - T],
    ].map(([y0, y1]) => [[xs - 3, y0, zd], [xs - 3, y1, zd], [0, 0, 0], `淨 ${f1(y1 - y0)}`]), // inner heights, right bay
    [[xn + 10, 0, zd], [xn + 10, rail, zd], [0, 0, 0], `掛衣桿離地 ${rail}`],
    [[xn + 3, 0, zd], [xn + 3, lo, zd], [0, 0, 0], `鞋架 ${lo}`], // left bay: rail height from the floor
    [[SC.x + 14, 0, f], [SC.x + 14, 0, f + SC.L], [30, 0, 0], `隔屏長 ${SC.L}`],
    [[SC.x + 14, 0, f], [SC.x + 14, 0, SC.z - SJ], [14, 0, 0], `門 ${SC.L / 2}`],
    [[SC.x + 14, 0, SC.z - SJ], [SC.x + 14, 0, SC.z - SX], [14, 0, 0], `門 ${SC.L / 2}`],
    [[SC.x + 14, 0, f + SC.L], [SC.x + 14, ST, f + SC.L], [0, 0, 12], `鞋櫃 ${ST}`],
    [[SC.x + 14, ST, f + SC.L], [SC.x + 14, SH, f + SC.L], [0, 0, 12], `花槽 ${SH - ST}`],
    [[SC.x + 14, SH, f + SC.L], [SC.x + 14, H, f + SC.L], [0, 0, 12], `木條＋橫桿 ${H - SH}`],
    [[SC.x - 14, SH, f + SC.L], [SC.x + 14, SH, f + SC.L], [0, 8, 8], `隔屏深 ${PB.D}`],
  ];
  return { group: g, stuff, doors, parts, dims, center: [(xl + b) / 2 - 25, 112, 25], span: b - xl + 50, wallZ: zb - 0.1 }; // centre and span widened for the screen
}
