// Office / living-room divider
// V: one of DIV_PAGES (16b), a door-front option of the house view; none = the 施工圖 version
function dividerDetail(V = {}) {
  const g = new THREE.Group(),
    stuff = new THREE.Group(),
    doors = [],
    oak = D3.oak(),
    p = D3.paint(),
    dark = D3.dark(),
    { T, DR } = DT;
  const L = DIV.L,
    D = 35,
    f = D / 2,
    a = -L / 2,
    e = L / 2,
    c = a + 36,
    C = TVL.low,
    S = TVL.pitch,
    cw = DIV.cw,
    t = 2.5,
    xs = c + t, // the staggered shelf starts here
    top = n => C + n * S,
    H = top(4);
  const flat = !!V.flat, // plain 18 mm doors, no slats
    RT = flat ? 0 : 1.2,
    MX = V.mix, // per leaf: n walnut fluted, p plain in the counter's wood, c cream plain, k cream fluted (DIV_MIX)
    zf = f - DR - RT - (V.frame ? 1 : 0),
    zb = -f + T,
    yc = C - 3, // door = 18 mm leaf + 12 mm slats
    gr = { x0: a + 33, x1: e - 2, z0: f - 1.8, z1: f }, // the light's groove, its front edge in line with the slats' face (owner 2026-12-23); its cord goes up at the west end
    ys = 67.85, // upper drawers: the seam between them and the doors below
    PW = V.frame ? 3 : 8, // the east end: the rounded post's width and radius, or the frame's cream end panel
    BAND = 2.3, // wood strip between drawers, or along the door tops
    slat = V.slat ? V.slat() : oak,
    finish = c => (c === 'w' ? oak : p);
  const cb = c + t / 2; // corner box / door 1 joint under the 36 upright's centre line (owner 2026-12-22: it looked off)
  const px = k => c + t + k * cw + cw - t,
    pc = k => px(k) + t / 2; // post that closes column k: its left face, its centre line
  const s1 = pc(0) + T / 2,
    s2 = pc(1),
    s3 = pc(2) - T / 2,
    end = V.post ? e - PW : e - T - (V.wrap ? SLAT.t : 0), // where the last bay stops: the post, or the side door
    dw = (e - T - s3 - DIV_CHAIR.w) / 2,
    s4 = s3 + dw,
    s5 = s4 + dw, // door seams: every post has a carcass side or partition right under it
    P1 = flat ? s1 : s1 - T / 2,
    P3 = flat ? s3 : s3 + T / 2, // partitions' centre lines; flat doors: right behind the seam, so both doors lap it and no dark gap shows
    jc = V.top || V.stack === 'mid' ? pc(1) : pc(2); // the counter's joint, always over a full-height carcass side or partition

  // plinth 0..8, recessed 3 on both faces and both ends
  // at the chair bay: the front strip runs on to the end door, the office side has no recess
  for (const [z, x9] of [
    [f - 3 - T / 2, V.post ? end - 3 : end],
    [-f + 3 + T / 2, V.post ? end - 3 : s5],
  ])
    for (const [x0, x1] of [
      [a + 3, s2],
      [s2, x9],
    ])
      B(g, x1 - x0, 8, T, dark, (x0 + x1) / 2, 0, z);
  for (const x of [a + 3 + T / 2, cb, s2, s4, ...(V.post ? [s5, end - 3 - T / 2] : [s5 - T / 2])]) B(g, T, 8, D - 6 - 2 * T, dark, x, 0, 0);
  // base 8..77: K1 the closed corner behind the TV cupboard
  const hole = [8, V.top ? ys - T / 2 : yc, (zb + zf) / 2, zf]; // corner box: both sides only the back half, the front half open full height (owner 2026-12-22)
  const K1 = dCarcass(g, a, cb, 8, yc, zb, zf, undefined, { R: hole });
  const K2 = dCarcass(g, cb, s2, 8, yc, zb, zf, undefined, { L: hole }),
    K3 = dCarcass(g, s2, s5, 8, yc, zb, zf); // doors 4 and 5 open one wide bay: no upright between them
  const zc9 = f - 3 - T; // chair bay floor: from the office back to the front plinth strip
  const K4 = V.post && dCarcass(g, s5, end, 8, yc, zb, zf); // the last bay as a carcass on the plinth, the post beside it
  if (!V.post) {
    dBoard(g, end - s5, T, zf - zb, p, (s5 + end) / 2, yc - T, (zb + zf) / 2);
    dBoard(g, end - s5, T, zc9 - zb, p, (s5 + end) / 2, 0, (zb + zc9) / 2); // chair bay: top, and a bottom on the floor (no plinth inside)
    dBoard(g, end - s5, 8, T, p, (s5 + end) / 2, 0, -f + T / 2); // office back runs to the floor here
  } else if (V.frame) dBoard(g, PW, yc, D + 1, p, end + PW / 2, 0, 0);
  else if (MX) {
    capR(g, end, e - SLAT.t, -f, f - SLAT.t, PW - SLAT.t, yc, mixGroove('k'), 0);
    slatPost(g, e, f, -f, PW, yc, p);
  } else capR(g, end, e, -f, f, PW, yc, p, 0);
  if (V.top) {
    for (const K of [K2, K3]) dBoard(g, K.x1 - K.x0, T, K.zf - K.zb, p, (K.x0 + K.x1) / 2, ys - T / 2, (K.zb + K.zf) / 2); // fixed board under the upper drawers
    dPartition(g, K2, P1, K2.y0, ys - T / 2);
    dPartition(g, K3, P3, K3.y0, ys - T / 2);
    dPartition(g, K3, s4, ys + T / 2, K3.y1); // between the two drawers of bay 3
  } else {
    dPartition(g, K2, P1);
    dPartition(g, K3, V.stack === 'mid' ? s4 : P3);
  }
  const SH = V.top ? 38 : 47, // loose shelves
    bays =
      V.stack === 'mid'
        ? [
            [P1 + T / 2, K2.x1, K2],
            [s4 + T / 2, K3.x1, K3],
          ]
        : [
            [P1 + T / 2, K2.x1, K2],
            [K3.x0, P3 - T / 2, K3],
            [P3 + T / 2, K3.x1, K3],
          ];
  for (const [x0, x1, inn] of bays)
    if (x1 - x0 < 58) dShelf(g, inn, SH, false, x0, x1);
    else {
      dBoard(g, x1 - x0 - 0.4, 2.5, inn.zf - inn.zb - 2, p, (x0 + x1) / 2, SH, inn.zb + (inn.zf - inn.zb - 2) / 2); // long shelf in 25 mm board
      dPins(g, x0, x1, SH, [inn.zb + 4, inn.zf - 6]);
    }
  {
    const z0 = hole[2] + 0.1, // corner box and door 1's bay: one loose shelf in the open front half, across both (owner 2026-12-22)
      z1 = zf - 2;
    dBoard(g, P1 - T / 2 - K1.x0, T, z1 - z0, p, (K1.x0 + P1 - T / 2) / 2, SH, (z0 + z1) / 2).userData.shelf = '活';
    dPins(g, K1.x0, P1 - T / 2, SH, [z0 + 3, z1 - 3]);
  }
  const kf = flat
    ? P(g, leafRC(cb - a - DT.gap / 2, yc - 8, T, ''), finish(V.c[0]), (a + cb - DT.gap / 2) / 2, (8 + yc) / 2, zf + T / 2)
    : TB(g, cb - a, yc - 8, T, MX ? mixMat(MX[0]) : oak, (a + cb) / 2, 8, zf + T / 2); // fixed front of the corner box, teak like the doors
  if (kf) kf.userData.plFace = 'front'; // left off the 內配 drawing, like a door
  for (const [x0, x1] of [
    [a, s2],
    [s2, end],
  ])
    dBoard(g, x1 - x0, yc - 8, T, p, (x0 + x1) / 2, 8, -f + T / 2); // finished back toward the office, two pieces
  if (!V.post) {
    const q = new THREE.Group();
    q.position.set(end, 0, 0);
    q.rotation.y = Math.PI / 2;
    g.add(q);
    const d = dDoor(q, doors, -f + 0.5, f, 1, yc, 0, 'R', '東端側門（摺疊椅）', { part: 'B', latchIn: 8 });
    const w = 2 * f - 0.5 - DT.gap,
      skin = TB(d.pv, w + 0.1, yc - 1 - DT.gap + 0.1, DR + 0.1, V.wrap ? mixMat('n') : oak, -w / 2, -0.05, DR / 2); // teak face like the old end panel
    skin.userData.door = d;
    if (V.wrap) slatRow(d.pv, -w, 0, 0, yc - 1 - DT.gap, DR + SLAT.t, mixMat('n'));
  } // the teak end panel is a door: hinged on the office back panel, the chairs go in from the east end
  // 18 mm wood-coloured edging on the carcass fronts: it shows in the door gaps and at the rounded corners
  if (flat)
    for (const [x0, x1, y0, y1] of [K2, K3, ...(K4 ? [K4] : [])]
      .flatMap(K => [
        [K.x0 - T, K.x0, 8, yc],
        [K.x1, K.x1 + T, 8, yc],
        [K.x0, K.x1, 8, 8 + T],
        [K.x0, K.x1, yc - T, yc],
        ...(V.top && K !== K4 ? [[K.x0, K.x1, ys - T / 2, ys + T / 2]] : []),
      ])
      .concat(
        [[P1, V.top], ...(V.stack === 'mid' ? [] : [[P3, V.top]]), ...(V.stack === 'mid' ? [[s4]] : [])].map(([x, low]) => [
          x - T / 2,
          x + T / 2,
          8 + T,
          low ? ys - T / 2 : yc - T,
        ]),
        V.top ? [[s4 - T / 2, s4 + T / 2, ys + T / 2, yc - T]] : [],
      ))
      P(g, new THREE.PlaneGeometry(x1 - x0, y1 - y0), oak, (x0 + x1) / 2, (y0 + y1) / 2, zf + 0.03).userData.glow = true;
  // a flat face of w × h on a door or drawer (its own mesh is swapped), or fixed when there is none
  const face = (d, w, h, col, rc = '') => {
    d.leaf.geometry = leafRC(w, h, DR, rc);
    d.leaf.material = d.mat = finish(col);
  };
  const band = (pv, x0, x1, y, rc) => P(pv, leafRC(x1 - x0, BAND, 0.15, rc, BAND / 2), oak, (x0 + x1) / 2, y, DR + 0.075); // wood strip on a door's top edge
  const drawer = (x0, x1, y0, y1, inner, label, part, base) => {
    const d = dDrawer(g, doors, x0, x1, y0, y1, zf, 27, label, { part, inner, pull: null, base });
    face(d, x1 - x0 - DT.gap, y1 - y0 - DT.gap, 'c');
    return d;
  };
  // three drawers of one height with a set-back wood rail in each gap
  const stack = (x0, x1, inner, part, name) => {
    const fh = (yc - 8 - 2 * BAND + DT.gap * 2) / 3;
    for (let i = 0; i < 3; i++) {
      const y0 = 8 + i * (fh + BAND - DT.gap);
      drawer(x0, x1, y0, y0 + fh, inner, `${name}（${'下中上'[i]}）`, part, i ? 1 : 2.4);
      if (i) TB(g, x1 - x0 - DT.gap, BAND, 0.9, oak, (x0 + x1) / 2, y0 + DT.gap / 2 - BAND, zf + 0.45);
    }
    return fh - DT.gap;
  };
  const start = V.top && (world.divStart || DEF3.divStart) === '3' ? 2 : 1,
    centeredBand = V.top && V.post ? dividerBandSpan(c, e, start + 1) : null;
  let fh = 0;
  if (V.stack === 'mid') fh = stack(s2, s4, [K3.x0, s4 - T / 2], 'J', '中間三抽');
  if (V.stack === 'east') fh = stack(s5, end, [K4.x0, K4.x1], 'H', '東端三抽');
  if (V.top)
    [
      [cb, s2, K2.x0, K2.x1],
      [s2, s4, K3.x0, s4 - T / 2],
      [s4, s5, s4 + T / 2, K3.x1],
    ].forEach(([x0, x1, i0, i1], i) => drawer(x0, x1, ys, yc, [i0, i1], `上排抽屜 ${i + 1}`, 'J'));
  // door 1 opens east; 2+3 and 4+5 open as pairs
  [
    [cb, s1, 'R'],
    [s1, s2, 'L'],
    [s2, s3, 'R'],
    [s3, s4, 'L'],
    [s4, s5, 'R'],
    [s5, end, V.post && !MX ? 'R' : 'L'], // H and L: a 3 cm fluted door would hit the frame or the post if hinged on that side
  ].forEach(([x0, x1, sd], i) => {
    if (V.stack === 'mid' && (i === 2 || i === 3)) return;
    if (V.stack === 'east' && i === 5) return;
    const fx = i === 5 && !V.post, // the chair bay's front is a fixed panel that looks like a door
      y1 = V.top && i < 5 ? ys : yc,
      d = fx
        ? { s: 1, pv: new THREE.Group() }
        : dDoor(g, doors, x0, x1, 8, y1, zf, sd, i === 5 ? '東端門（摺疊椅）' : `下櫃門 ${i + 1}`, {
            part: i === 5 ? 'H' : i < 3 ? 'A' : 'B',
            max: i < 4 ? Math.PI / 2 : undefined, // back to back on one partition with the next door
          });
    const w = x1 - x0 - DT.gap,
      h = y1 - 8 - DT.gap;
    if (fx) {
      d.pv.position.set(x0 + DT.gap / 2, 8 + DT.gap / 2, zf);
      g.add(d.pv);
      if (!flat) dBoard(d.pv, w, h, DR, MX ? mixMat(MX[6]) : p, w / 2, 0, DR / 2);
      else P(d.pv, leafRC(w, h, DR, ''), finish(V.c[6]), w / 2, h / 2, DR / 2);
    }
    if (flat) {
      if (!fx) face(d, w, h, V.c[i + 1], V.rc && V.rc[i + 1]);
      if (V.top && !fx && i >= start) {
        const origin = x0 + DT.gap / 2,
          l = centeredBand ? Math.max(0, centeredBand[0] - origin) : i === start ? w / 2 : 0,
          r = centeredBand ? Math.min(w, centeredBand[1] - origin) : w;
        const at = x => (d.s > 0 ? x : x - w);
        if (r > l) band(d.pv, at(l), at(r), ys - 8 - DT.gap - BAND / 2, i === start ? 'tl bl' : r < w ? 'tr br' : '');
      }
      return;
    }
    if (MX) {
      const m = MX[i + 1],
        x = d.s > 0 ? 0 : -w;
      if (!fx && m !== 'c') d.leaf.material = d.mat = mixMat(m);
      if (m === 'n' || m === 'k') {
        B(d.pv, w, h, 0.15, mixGroove(m), x + w / 2, 0, DR + 0.075);
        slatRow(d.pv, x, x + w, 0, h, DR + SLAT.t, mixMat(m));
      }
      return;
    }
    const n = Math.round(w / 3),
      bw = w / n;
    B(d.pv, w, h, 0.15, D3.groove(), (d.s * w) / 2, 0, DR + 0.075);
    for (let k = 0; k < n; k++) TB(d.pv, bw - 1.1, h, RT, slat, d.s * bw * (k + 0.5), 0, DR + RT / 2);
    if (V.lit === 'top') {
      const m = ledPlane(w, 30, 1); // the light runs down between the slats, which hide the rest
      m.position.set((d.s * w) / 2, h - 15, DR + 0.3);
      d.pv.add(m);
      d.lit = m; // the strip stays under the counter: doorLight fades this as the door opens
    }
  });
  if (V.lit === 'top') {
    const q = detailCord(stuff, '燈線（黃）：隔間櫃線條燈 → 插座 10', ([x, y, z]) => [x + 65, y, z + 52]); // up through the notch, then into outlet 10 (owner 2026-12-25)
    if (q) B(stuff, 2.4, 2.8, 2.2, '#2b2d31', q[q.length - 1].x, 93, f - 1.4, 0.3); // its plug
    ledStrip(g, gr.x1 - gr.x0 - 2, (gr.x0 + gr.x1) / 2 + 1, yc + 0.1, (gr.z0 + gr.z1) / 2);
  }
  if (V.lit === 'toe') ledGlow(g, cb, end, f - 2.4); // on the plinth's face
  // counter 77..80, 0.5 proud on both faces and at the free end
  for (const [x0, x1] of [
    [a, jc],
    [jc, V.frame ? e : e + 0.5],
  ])
    if (V.frame) dBoard(g, x1 - x0, 3, D + 1, p, (x0 + x1) / 2, yc, 0);
    else if (V.lit === 'top') {
      // groove in the counter's underside for the light: 1.8 wide, 1 deep, 0.5 in from the front edge (owner 2026-12-23)
      const [w0, w1] = [Math.max(x0, gr.x0), Math.min(x1, gr.x1)];
      const part = (u0, u1, y, h, z0, z1) => TB(g, u1 - u0, h, z1 - z0, oak, (u0 + u1) / 2, y, (z0 + z1) / 2);
      part(x0, x1, yc + 1, 2, -f - 0.5, gr.z0);
      part(x0, x1, yc, 1, -f - 0.5, gr.z0);
      for (const [u0, u1] of x0 === a
        ? [
            [x0, gr.x0],
            [gr.x0 + 2, x1],
          ]
        : [[x0, x1]]) {
        // at the groove's west end a notch cut in from the front edge lets the cord up to outlet 10
        part(u0, u1, yc + 1, 2, gr.z0, f + 0.5);
        part(u0, u1, yc, 1, gr.z1, f + 0.5);
      }
      if (w0 > x0) part(x0, w0, yc, 1, gr.z0, gr.z1);
      if (w1 < x1) part(w1, x1, yc, 1, gr.z0, gr.z1);
    } else if (V.post && x0 === jc) capR(g, x0, x1, -f - 0.5, f + 0.5, PW, 3, oak, yc);
    else TB(g, x1 - x0, 3, D + 1, oak, (x0 + x1) / 2, yc, 0);
  // shelf frame in 25 mm boards
  TB(g, t, H - t - C, D, oak, a + t / 2, C, 0);
  TB(g, t, H - t - C, D, oak, c + t / 2, C, 0);
  // corner cells: open both ways like the stairs; the TV-wall tall cupboard's side closes them on the living-room side
  for (let r = 1; r < 4; r++) TB(g, c - a - t, t, D, oak, (a + t + c) / 2, top(r) - t, 0);
  for (const y of [95, 128, 161, 194]) B(g, 0.3, 1.6, 1.6, metalM(), a + t + 0.15, y, -4);
  dOutlet(g, '10', a + t + 7, C + 4, f + 0.8, Math.PI); // owner's outlet in the lowest corner cell, on the TV cupboard's north side and facing the office, wired from outlet 4's old box
  // around it: the west wall
  {
    const q = B(g, 35, TVL.H, 14, mat('#b9b4a8', { transparent: true, opacity: 0.35, depthWrite: false }), a + 18, 0, f + 0.8 + 7);
    q.castShadow = false;
    q.userData.owned = '電視牆高櫃的一角（另一座櫃子，不屬於隔間櫃，見 #tv_wall）';
  } // neighbour shown as a ghost: it is why the corner box has a fixed front and door 1 hinges on the right
  {
    const w = new THREE.Mesh(new THREE.PlaneGeometry(420, 290), mat('#ece8df', { roughness: 0.9 }));
    w.rotation.y = Math.PI / 2;
    w.position.set(a - 0.05, 145, 0);
    g.add(w);
  }

  // what stands on the shelves: the same things as in the house model
  const rr = rng(5),
    cols = ['#cfc7b6', '#8a9680', '#b5674a', '#5f6f7a', '#e4dccb', '#c9a56c'];
  const books = m => (x, y) => {
    for (let i = 0; i < m; i++) {
      const w = 2.2 + rr() * 1.6,
        h = 20 + rr() * 6;
      B(stuff, w, h, 18, cols[(rr() * 6) | 0], x + w / 2, y, 0);
      x += w + 0.2;
    }
  };
  const box = (x, y) => B(stuff, 28, 18, 24, D3.linen(), x + 17, y, 0, 1),
    cell = (v, w) => (v === 'box' ? box : v ? (x, y) => decorCell(stuff, v, x - 1, x - 1 + w, y) : () => {});
  DECOR_DIV.corner.map(v => cell(v, c - a - t)).forEach((fn, r) => fn(a + t + 0.5, top(r)));
  staggerShelf(g, stuff, a, xs, t, D, C, S, oak, books);
  if (!V.post)
    foldedChairs(stuff, end - 8 - DIV_CHAIR.cw / 2, T, zb, zc9); // clear of the hinge plates
  else if (V.stack !== 'east') foldedChairs(stuff, (K4.x0 + K4.x1 + (MX ? 1.2 : -1.2)) / 2, 8 + T, K4.zb, zf);
  // what goes inside the base
  bays.forEach(([x0, x1, inn], i) => {
    const m = (x0 + x1) / 2,
      w = x1 - x0,
      y0 = inn.y0,
      y1 = SH + (w >= 58 ? 2.5 : T),
      low = V.top ? 0.75 : 1; // shorter things under the upper drawers
    if (i % 2) {
      stuffFiles(stuff, x0 + 3.2, x1 - 1, y0, -0.5, 28 * (V.top ? 0.95 : 1), 31 + i);
      stuffBox(stuff, w - 6, 20 * low, 24, i === 3 ? D3.sage() : D3.linen(), m, y1, -0.5);
    } else {
      stuffBox(stuff, w - 7, 24, 25, ['#d8d2c4', '#cfc7b6', '#e8e2d4'][i / 2], m, y0, -0.5);
      for (let k = 0; k < 4; k++) stuffBox(stuff, 30 - k * 2, 5, 22, ['#b5674a', '#5f6f7a', '#e4dccb', '#8a9680'][k], m, y1 + k * 5, -0.5);
    }
  });

  const n1 = v => `${+(v + 1e-6).toFixed(1)}`;
  const nm = m => ({ n: '胡桃木格柵', p: '胡桃木平板', c: '奶油白平板', k: '奶油白格柵' })[m],
    col = i => (V.c[i] === 'w' ? '木紋' : '奶油白'),
    face0 = MX ? { n: '胡桃木平板', p: '胡桃木平板' }[MX[0]] || '奶油白平板' : flat ? `${col(0)}平板` : '胡桃木平板'; // the corner's fixed front
  const parts = [
    {
      key: 'A',
      name: '下櫃・書架下面三格（門 1～3）',
      dim: `門 ${n1(s1 - cb)}／${n1(s2 - s1)}／${n1(s3 - s2)} × ${C - 11}`,
      box: [cb, 8, -f, s3, yc, f],
      text: '格柵門三扇，反彈器。門 1 鉸鏈在右邊；門 2、3 對開。每格一片活動層板。',
    },
    {
      key: 'B',
      name: '下櫃・檯面下面三格（門 4～6）',
      dim: `門 ${n1(dw)}／${n1(dw)} × ${C - 11}，固定板 ${n1(end - s5)} × ${C - 11}，側門 34.5 × ${C - 4}`,
      box: [s3, 8, -f, e, yc, f],
      text: `門 4、5 對開，打開是同一格（內寬約 ${n1(s5 - s3 - 2 * T)}），一片 25 mm 活動層板。最後 ${DIV_CHAIR.w} 是摺疊椅格：朝客廳是固定格柵板，從東端的側門開；底板直接在地上，內高約 ${n1(yc - 2 * T)}。`,
    },
    {
      key: 'C',
      name: '木紋檯面',
      dim: `${L + 0.5} × 36 × 3，分兩片 ${n1(pc(2) - a)}＋${n1(e + 0.5 - pc(2))}`,
      box: [a, yc, -f - 0.5, e + 0.5, C, f + 0.5],
      text: `上緣離地 ${C}。前後和東端各凸出 0.5。接縫在書架最東邊的立板正下方。`,
    },
    {
      key: 'D',
      name: '錯落階梯書架',
      dim: `由下往上寬 ${STAG.w.join('／')}，頂 ${[1, 2, 3, 4].map(top).join('／')}`,
      box: [c, C, -f, xs + STAG.w[0], H, f],
      text: `25 mm 厚板，兩面開放，深 ${D}、每層淨高 ${n1(S - t)}。層板都鎖死。最下層分兩格（${n1(STAG.split[0] - t / 2)}／${n1(STAG.w[0] - t - STAG.split[0] - t / 2)}），第二層兩格（${n1(STAG.split[1] - t / 2)}／${n1(STAG.w[1] - t - STAG.split[1] - t / 2)}），第三層 ${n1(STAG.w[2] - t)}，最上層 ${n1(STAG.w[3] - t)}。書放最下層。`,
    },
    {
      key: 'E',
      name: '轉角格（電視牆高櫃後面）',
      dim: `36 × ${n1(H - C)}，四格`,
      box: [a, C, -f, c, H, f],
      cam: [a + 170, 175, -330],
      text: `開放格，25 mm 厚板，每格淨寬 ${n1(c - a - t)}，從辦公室拿東西。最西邊的立板鎖進西牆。最下面那格有插座 10（在電視高櫃的側板上）。`,
    },
    {
      key: 'F',
      name: '轉角下櫃（從門 1 那格伸手進去）',
      dim: `36 × ${n1(yc - 8)} × 35，側板只做後半，前半空 ${n1(hole[3] - hole[2])} × ${n1(hole[1] - hole[0])}`,
      box: [a, 8, -f, cb, yc, f],
      cam: [a + 170, 100, -300],
      text: `正面是固定面板（${face0}），兩面都不開門。跟門 1 之間的兩片側板只做後半（深 ${n1(hole[2] - zb)}），前半空著，從門 1 伸手拿。活動層板跟門 1 共用一片。固定面板要鎖在上下板上。`,
    },
    {
      key: 'G',
      name: '朝辦公室那面',
      dim: `暖白背板 ${n1(s2 - a)}＋${n1(end - s2)} × ${C - 11}`,
      box: [a, 0, -f - 0.5, e, yc, -f + T],
      cam: [20, 150, -560],
      text: `整面素面，沒有門。接縫在離西牆 ${n1(s2 - a)}。下面 8 黑色內縮踢腳。`,
    },
  ];
  if (V.key) {
    // the option pages: same shelves and top, their own doors
    const size = (w, h) => `${n1(w)} × ${n1(h)}`,
      mid = V.stack === 'mid',
      hA = (V.top ? ys : yc) - 8,
      set = (key, o) =>
        Object.assign(
          parts.find(q => q.key === key),
          o,
        );
    set('C', { dim: `${L + 0.5} × 36 × 3，分兩片 ${n1(jc - a)}＋${n1(e + 0.5 - jc)}` });
    if (jc !== pc(2) || V.post)
      set('C', {
        text: `上緣離地 ${C}。前後和東端各凸出 0.5。接縫在離西牆 ${n1(jc - a)} 的側板正上方。${V.post ? `東端朝客廳的角圓弧 R${PW}。` : ''}`,
      });
    set('G', {
      dim: `暖白背板 ${n1(s2 - a)}＋${n1(end - s2)} × ${C - 11}`,
      ...(V.post && {
        text: `整面素面，沒有門。接縫在離西牆 ${n1(s2 - a)}。最東邊 ${PW} 直接到地，其他下面 8 黑色內縮踢腳。`,
      }),
    });
    if (MX) {
      const inner = n1(zf - zb - DT.BK);
      set('A', {
        text: `門 1 ${nm(MX[1])}、門 2 ${nm(MX[2])}、門 3 ${nm(MX[3])}，反彈器。門 1 鉸鏈在右邊；門 2、3 對開。每格一片活動層板，內深 ${inner}。`,
      });
      set('B', {
        name: '下櫃・檯面下面（門 4、5）',
        dim: `門 ${n1(dw)}／${n1(dw)} × ${n1(hA)}`,
        box: [s3, 8, -f, s5, yc, f],
        text: `${nm(MX[4])}，對開，打開是同一格（內寬約 ${n1(s5 - s3 - 2 * T)}），一片 25 mm 活動層板。`,
      });
      if (V.frame)
        set('C', {
          name: '奶油白檯面',
          dim: `${L} × 36 × 3，分兩片 ${n1(jc - a)}＋${n1(e - jc)}`,
          text: `上緣離地 ${C}。朝客廳比格柵凸出 1.5，東端跟側板切齊。`,
        });
      if (V.post)
        set('G', {
          text: `整面素面，沒有門。接縫在離西牆 ${n1(s2 - a)}。最東邊 ${PW} 直接到地，其他下面 8 黑色內縮踢腳。`,
        });
      parts.splice(
        2,
        0,
        V.post
          ? {
              key: 'H',
              name: V.frame ? '東端摺疊椅格＋白側板' : '東端摺疊椅格＋格柵圓角',
              dim: `門 ${size(end - s5, yc - 8)}，內部 ${n1(K4.x1 - K4.x0)} × ${n1(K4.y1 - K4.y0)} × 深 ${n1(zf - K4.zb)}`,
              box: [s5, 0, -f, e, yc, f],
              text: `${nm(MX[6])}門朝客廳開，鉸鏈在左邊。放5 張摺疊椅（先當 ${DIV_CHAIR.cw} × ${DIV_CHAIR.ch} × ${DIV_CHAIR.ct}），高度只剩 ${n1(K4.y1 - K4.y0 - DIV_CHAIR.ch)}。最東邊是${V.frame ? ` ${PW} 厚的奶油白側板，到地` : ` ${PW} 寬的圓角立柱（R${PW}），格柵包到東面`}。`,
            }
          : {
              key: 'H',
              name: '東端摺疊椅格（從東側開）',
              dim: `側門 34.5 × ${C - 4}，固定板 ${size(end - s5, yc - 8)}`,
              box: [s5, 0, -f, e, yc, f],
              cam: [e + 190, 130, 170],
              text: `側門到地，鉸鏈在辦公室那邊，反彈器，${V.wrap ? '外面貼格柵' : '胡桃木平板'}。朝客廳是固定的${nm(MX[6])}。底板直接在地上，內長 ${n1(end - s5)}、內高約 ${n1(yc - 2 * T)}。放5 張摺疊椅（先當 ${DIV_CHAIR.cw} × ${DIV_CHAIR.ch} × ${DIV_CHAIR.ct}）。`,
            },
      );
    } else if (!flat) {
      if (V.lit)
        parts.push({
          key: 'L',
          name: V.lit === 'top' ? '上線燈（檯面底下）' : '下線燈（踢腳）',
          dim: `一條，約 ${n1(end - cb)} 長`,
          box: V.lit === 'top' ? [gr.x0, yc, gr.z0, gr.x1, yc + 1, gr.z1] : [cb, 0, zf, end, 8, f],
          text:
            V.lit === 'top'
              ? '檯面底下刻凹槽，寬 1.8 × 深 1，離前緣 0.5，放燈條往下照。格柵的溝要通到門頂。凹槽西端從前緣切穿一個缺口（寬 2 × 深 2.3），電線往上接插座 10。'
              : '燈條貼在踢腳板正面最上面，往下照地板。',
        });
    } else {
      set('A', {
        name: `下櫃・書架下面${mid ? '兩格（門 1、2）' : '三格（門 1～3）'}`,
        dim: `門 ${[s1 - cb, s2 - s1, ...(mid ? [] : [s3 - s2])].map(n1).join('／')} × ${n1(hA)}`,
        box: [cb, 8, -f, mid ? s2 : s3, 8 + hA, f],
        text: `平板門，反彈器：門 1 ${col(1)}、門 2 ${col(2)}${mid ? '' : `、門 3 ${col(3)}`}。${V.rcText && V.rcText.A ? V.rcText.A : ''}門 1 鉸鏈在右邊${mid ? '，門 2 在左邊' : '；門 2、3 對開'}。每格一片活動層板，內深 ${n1(zf - zb - DT.BK)}。`,
      });
      set('B', {
        name: `下櫃・檯面下面（門 ${mid ? '5' : '4、5'}）`,
        dim: `門 ${(mid ? [s5 - s4] : [dw, dw]).map(n1).join('／')} × ${n1(hA)}`,
        box: [mid ? s4 : s3, 8, -f, s5, 8 + hA, f],
        text: mid
          ? `奶油白平板門，鉸鏈在右邊，靠摺疊椅格的兩角圓弧 R4。一片活動層板。`
          : `平板門對開：門 4 ${col(4)}、門 5 ${col(5)}，打開是同一格（內寬約 ${n1(bays[2][1] - bays[2][0])}），一片 25 mm 活動層板。${V.rcText && V.rcText.B ? V.rcText.B : ''}`,
      });
      const extra = [];
      if (V.top)
        extra.push({
          key: 'J',
          name: '上排三個抽屜＋木色橫條',
          dim: `${[s2 - cb, s4 - s2, s5 - s4].map(n1).join('／')} × ${n1(yc - ys)}`,
          box: [cb, ys - BAND, -f, s5, yc, f],
          text: `奶油白平板，反彈滑軌，抽屜盒深 27。第 1 個在門 1、2 上面，第 2 個在門 3、4 上面，第 3 個在門 5 上面。木色橫條高 ${BAND}，做在門片最上緣，從第 ${start + 1} 扇門開始${centeredBand ? '，左右置中、兩端收圓' : ''}，在門縫斷開。`,
        });
      if (mid)
        extra.push({
          key: 'J',
          name: '中間三抽',
          dim: `面寬 ${n1(s4 - s2 - DT.gap)}，每個面板高 ${n1(fh)}`,
          box: [s2, 8, -f, s4, yc, f],
          text: `三個一樣高，奶油白平板，反彈滑軌，抽屜盒深 27。兩道縫各露一條木紋橫板（高 ${BAND}、退 0.9）。`,
        });
      const wood6 = V.c[6] === 'w';
      extra.push(
        V.stack === 'east'
          ? {
              key: 'H',
              name: '東端三抽＋圓角立柱',
              dim: `面寬 ${n1(end - s5 - DT.gap)}，每個面板高 ${n1(fh)}`,
              box: [s5, 0, -f, e, yc, f],
              text: `三個一樣高，奶油白平板，反彈滑軌，抽屜盒深 27。兩道縫各露一條木紋橫板（高 ${BAND}、退 0.9）。最東邊是 ${PW} 寬的圓角立柱（R${PW}），到地。沒有摺疊椅格。`,
            }
          : V.post
            ? {
                key: 'H',
                name: '東端摺疊椅格＋圓角立柱',
                dim: `門 ${size(end - s5, yc - 8)}，內部 ${n1(K4.x1 - K4.x0)} × ${n1(K4.y1 - K4.y0)} × 深 ${n1(zf - K4.zb)}`,
                box: [s5, 0, -f, e, yc, f],
                text: `${wood6 ? '木紋' : '奶油白'}平板門朝客廳開，鉸鏈在右邊。放5 張摺疊椅（先當 ${DIV_CHAIR.cw} × ${DIV_CHAIR.ch} × ${DIV_CHAIR.ct}），高度只剩 ${n1(K4.y1 - K4.y0 - DIV_CHAIR.ch)}。最東邊是 ${PW} 寬的圓角立柱（R${PW}），到地。`,
              }
            : {
                key: 'H',
                name: '東端摺疊椅格（從東側開）',
                dim: `側門 34.5 × ${C - 4}，固定板 ${size(end - s5, yc - 8)}`,
                box: [s5, 0, -f, e, yc, f],
                cam: [e + 190, 130, 170],
                text: `木紋側門到地，鉸鏈在辦公室那邊，反彈器。朝客廳是木紋固定板。底板直接在地上，內長 ${n1(end - s5)}、內高約 ${n1(yc - 2 * T)}。放5 張摺疊椅（先當 ${DIV_CHAIR.cw} × ${DIV_CHAIR.ch} × ${DIV_CHAIR.ct}）。`,
              },
      );
      parts.splice(2, 0, ...extra);
    }
  }
  const zd = f + 2,
    we = STAG.w.map(w => xs + w); // each row's east end, bottom first
  const dims = [
    [[a, H, zd], [e, H, zd], [0, 26, 0], `總長 ${L}`],
    [[a, H, zd], [c, H, zd], [0, 11, 0], '36'],
    ...[c, we[3], we[2], we[1], we[0], e].slice(1).map((x, i) => {
      const x0 = [c, we[3], we[2], we[1], we[0]][i];
      return [[x0, H, zd], [x, H, zd], [0, 11, 0], n1(x - x0)];
    }), // where each step ends
    [[xs, C + 6, zd], [xs + STAG.split[0] - t / 2, C + 6, zd], [0, 0, 0], n1(STAG.split[0] - t / 2)], // the two lower rows' cells, clear widths
    [[xs + STAG.split[0] + t / 2, C + 6, zd], [we[0] - t, C + 6, zd], [0, 0, 0], n1(STAG.w[0] - t - STAG.split[0] - t / 2)],
    [[xs, top(1) + 6, zd], [xs + STAG.split[1] - t / 2, top(1) + 6, zd], [0, 0, 0], n1(STAG.split[1] - t / 2)],
    [[xs + STAG.split[1] + t / 2, top(1) + 6, zd], [we[1] - t, top(1) + 6, zd], [0, 0, 0], n1(STAG.w[1] - t - STAG.split[1] - t / 2)],
    [[e, 0, zd], [e, 8, zd], [14, 0, 0], '8'],
    ...(V.top
      ? [
          [[e, 8, zd], [e, ys, zd], [14, 0, 0], n1(ys - 8)],
          [[e, ys, zd], [e, yc, zd], [14, 0, 0], `抽屜 ${n1(yc - ys)}`],
        ]
      : [[[e, 8, zd], [e, yc, zd], [14, 0, 0], `${yc - 8}`]]),
    [[e, yc, zd], [e, C, zd], [30, 0, 0], '檯面 3'],
    ...we.map((x, i) => [[x, 0, zd], [x, top(i + 1), zd], [e - x + 46 + 13 * i, 0, 0], i === 3 ? `總高 ${H}` : `${top(i + 1)}`]),
    ...(V.stack === 'mid' ? [cb, s1, s2, s4, s5] : [cb, s1, s2, s3, s4, s5]).map((x, i, q) => [
      [x, 0, f],
      [q[i + 1] || end, 0, f],
      [0, 0, 14],
      `${x === s5 ? (V.stack === 'east' ? '抽屜' : V.post ? '門' : '固定板') : V.stack === 'mid' && x === s2 ? '抽屜' : '門'} ${n1((q[i + 1] || end) - x)}`,
    ]),
    ...(V.post ? [[[end, 0, f], [e, 0, f], [0, 0, 14], `${PW}`]] : []),
    [[e, C, -f], [e, C, f], [8, 6, 0], `深 ${D}`],
  ];
  const reach = [
    {
      x: cb,
      y0: hole[0],
      y1: hole[1],
      lines: ['側板只做後半', `前半空 ${n1(hole[3] - hole[2])} × ${n1(hole[1] - hole[0])}`, '從門 1 伸手'],
    },
  ]; // drawn on the 施工圖
  const noKick = [
    { box: new THREE.Box3(new THREE.Vector3(s5, 0, -f), new THREE.Vector3(end + T, 8, f)), lines: ['東端這格沒有踢腳台', '底板直接落地'] },
  ]; // marked on the 施工圖
  const cells = STAG.w.flatMap((w, i) => {
    const q = STAG.split[i],
      y = top(i);
    return (
      q
        ? [
            [0, q - t / 2],
            [q + t / 2, w - t],
          ]
        : [[0, w - t]]
    ).map(([u, v]) => new THREE.Box3(new THREE.Vector3(xs + u, y, -f), new THREE.Vector3(xs + v, y + S - t, f)));
  }); // the staggered shelf's clear openings, one label each on the 施工圖
  const mode = V.key && ['p:' + V.key, 's:' + (start + 1)];
  return { group: g, stuff, doors, parts, dims, reach, noKick, cells, mode, center: [0, 106, 0], span: L, wallZ: -210, noBackWall: true }; // free-standing: no wall behind it, the floor runs 210 to both sides
}
