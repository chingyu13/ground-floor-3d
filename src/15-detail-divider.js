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
      const m = ledPlane(w, 30, 1); // the light runs down between the slats, which hide the rest; moves with the door
      m.position.set((d.s * w) / 2, h - 15, DR + 0.3);
      d.pv.add(m);
    }
  });
  if (V.lit === 'top') {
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
  dOutlet(g, '10', a + t + 7, C + 4, f); // owner's outlet in the lowest corner cell, on the TV cupboard's north side, wired from outlet 4's old box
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
  const parts = [
    {
      key: 'A',
      name: '下櫃・書架下面三格（門 1～3）',
      dim: `門 ${n1(s1 - cb)}／${n1(s2 - s1)}／${n1(s3 - s2)} × ${C - 11}`,
      box: [cb, 8, -f, s3, yc, f],
      text: `木紋直條門三扇，沒有把手，按一下彈開。門 1 的鉸鏈在右邊（靠電視牆高櫃，往東開才不會撞到高櫃）；門 2、門 3 對開（鉸鏈在外側，中間的門縫後面有一片側板把兩格分開）。每格一片活動層板，內寬約 32.5～34.5、內深 29、內高 ${C - 15}。書架的重量由這幾格的側板和中立板往下傳到地。`,
    },
    {
      key: 'B',
      name: '下櫃・檯面下面三格（門 4～6）',
      dim: `門 ${n1(dw)}／${n1(dw)} × ${C - 11}，固定板 ${n1(end - s5)} × ${C - 11}，側門 34.5 × ${C - 4}`,
      box: [s3, 8, -f, e, yc, f],
      text: `門 4、5 是一組對開門（門 4 鉸鏈在左、門 5 在右，從中間開），打開是同一格，中間沒有立板，內寬約 ${n1(s5 - s3 - 2 * T)}，放得下比較寬的東西；一片活動層板，因為跨距約 ${Math.round(s5 - s3 - 2 * T)}，用 25 mm 厚板。最後一段（${DIV_CHAIR.w} 長）是放摺疊椅的格子：從東端開，原本的木紋見光側板改成一扇到地的側門（34.5 × ${C - 4}，鉸鏈在辦公室那一邊，反彈器）。格子裡面不做踢腳，底板直接在地上，內高約 ${n1(yc - 2 * T)}。朝客廳那面是一片固定的直條板，下面的黑色踢腳照樣整排連續（那一段只是一片飾板）；朝辦公室那面的背板在這 ${DIV_CHAIR.w} cm 直接到地、沒有內縮踢腳。內長 ${n1(end - s5)}，內寬上面 ${n1(zf - zb)}、最下面 8 cm 因為前面的踢腳板是 ${n1(zc9 - zb)}。`,
    },
    {
      key: 'C',
      name: '木紋檯面',
      dim: `${L + 0.5} × 36 × 3，分兩片 ${n1(pc(2) - a)}＋${n1(e + 0.5 - pc(2))}`,
      box: [a, yc, -f - 0.5, e + 0.5, C, f + 0.5],
      text: `上緣離地 ${C}，跟電視牆的 ${C} 線對齊。前後兩面和東端各凸出 0.5。兩片的接縫壓在書架最後一支立板（${C + S} 那一階的最東邊）正下方。沒有書架那一段長 ${n1(e - px(2) - t)}。`,
    },
    {
      key: 'D',
      name: '錯落階梯書架',
      dim: `由下往上寬 ${STAG.w.join('／')}，頂 ${[1, 2, 3, 4].map(top).join('／')}`,
      box: [c, C, -f, xs + STAG.w[0], H, f],
      text: `木紋色 25 mm 厚板，客廳和辦公室兩面都開放，深 ${D}、每層淨高 ${n1(S - t)}。最下層分兩格（淨寬 ${n1(STAG.split[0] - t / 2)}／${n1(STAG.w[0] - t - STAG.split[0] - t / 2)}），第二層分兩格（${n1(STAG.split[1] - t / 2)}／${n1(STAG.w[1] - t - STAG.split[1] - t / 2)}），第三層一格 ${n1(STAG.w[2] - t)}，最上層一格 ${n1(STAG.w[3] - t)}。每層的層板就是上一層的底，立板站在層板上鎖死，不做活動層板。書放最下層，上面三層放輕的東西。`,
    },
    {
      key: 'E',
      name: '轉角格（電視牆高櫃後面）',
      dim: `36 × ${n1(H - C)}，四格`,
      box: [a, C, -f, c, H, f],
      cam: [a + 170, 175, -330],
      text: `跟錯落階梯一樣是開放格，木紋 25 mm 板，兩面都不封板。朝客廳那面緊貼電視牆高櫃的側板（畫面上那塊白色的就是電視牆高櫃，只畫一小段），所以從辦公室拿東西；如果不做電視牆高櫃（1b），這一排從客廳也看得到。每格淨寬 ${n1(c - a - t)}、深 ${D}。整座櫃子防傾倒靠這裡：最西邊的立板鎖進西牆（畫面上的小鐵點是螺絲位置）。最下面那格有一個插座（插座 10，屋主 2026-12-08）：裝在電視牆高櫃朝北的側板上、靠牆角，下緣離地約 91。電從電視牆高櫃裡來：原插座 3 的出線盒拉線，在高櫃裡靠背板往北，從高櫃北側板開孔接這個插座，隔間櫃這邊不用走線。`,
    },
    {
      key: 'F',
      name: '轉角下櫃（從門 1 那格伸手進去）',
      dim: `36 × ${n1(yc - 8)} × 35，側板只做後半，前半空 ${n1(hole[3] - hole[2])} × ${n1(hole[1] - hole[0])}`,
      box: [a, 8, -f, cb, yc, f],
      cam: [a + 170, 100, -300],
      text: `在電視牆高櫃後面，客廳這一面打不開，所以正面是一片固定面板，木紋色（跟旁邊的直條門同色，不用暖白）；辦公室那面也不開門（門打開會撞到辦公桌）。它和門 1 那格之間的兩片側板只做後半（辦公室那半，深 ${n1(hole[2] - zb)}），前半從底到頂整個空著（${n1(hole[3] - hole[2])} × ${n1(hole[1] - hole[0])}），打開門 1 就能伸手進去，東西也好放。活動層板跟門 1 那格共用一片：只做前半深，從牆橫跨兩格到門 1 那格的右邊。上面書架立板的重量：後半由這兩片側板撐，前半由檯面和正面固定板撐（固定板要鎖在上下板上）。`,
    },
    {
      key: 'G',
      name: '朝辦公室那面',
      dim: `暖白背板 ${n1(s2 - a)}＋${n1(end - s2)} × ${C - 11}`,
      box: [a, 0, -f - 0.5, e, yc, -f + T],
      cam: [20, 150, -560],
      text: `整面素面暖白，沒有門也沒有把手。背板分兩片，接縫在離西牆 ${n1(s2 - a)} 的下櫃箱體接縫上。下面 8 cm 黑色內縮踢腳，兩面和兩端都縮 3 cm。`,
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
        ),
      col = i => (V.c[i] === 'w' ? '木紋' : '奶油白');
    set('C', { dim: `${L + 0.5} × 36 × 3，分兩片 ${n1(jc - a)}＋${n1(e + 0.5 - jc)}` });
    if (jc !== pc(2) || V.post)
      set('C', {
        text: `上緣離地 ${C}，跟電視牆的 ${C} 線對齊。前後兩面和東端各凸出 0.5。兩片的接縫壓在離西牆 ${n1(jc - a)} 的下櫃側板正上方，側板一路到底。${V.post ? `東端朝客廳的角切圓（R${PW}），跟下面的圓角立柱一致。` : '東端是直角。'}`,
      });
    set('G', {
      dim: `暖白背板 ${n1(s2 - a)}＋${n1(end - s2)} × ${C - 11}`,
      ...(V.post && {
        text: `整面素面，沒有門也沒有把手。背板分兩片，接縫在離西牆 ${n1(s2 - a)} 的下櫃箱體接縫上；最東邊 ${PW} cm 是圓角立柱的側面，朝辦公室這邊是直角、直接到地。其他地方下面 8 cm 黑色內縮踢腳。`,
      }),
    });
    if (MX) {
      const nm = m => ({ n: '胡桃木格柵', p: '胡桃木平板', c: '奶油白平板', k: '奶油白格柵' })[m],
        inner = n1(zf - zb - DT.BK);
      set('A', {
        text: `三扇門，沒有把手，按一下彈開。門 1 ${nm(MX[1])}、門 2 ${nm(MX[2])}、門 3 ${nm(MX[3])}。門 1 的鉸鏈在右邊（往東開才不會撞到電視牆高櫃）；門 2、門 3 對開，鉸鏈在外側。每格一片活動層板，內深 ${inner}、內高 ${C - 15}。`,
      });
      set('B', {
        name: '下櫃・檯面下面（門 4、5）',
        dim: `門 ${n1(dw)}／${n1(dw)} × ${n1(hA)}`,
        box: [s3, 8, -f, s5, yc, f],
        text: `一組對開門（門 4 鉸鏈在左、門 5 在右），都是${nm(MX[4])}，打開是同一格，中間沒有立板，內寬約 ${n1(s5 - s3 - 2 * T)}；一片活動層板，用 25 mm 厚板。`,
      });
      const F = parts.find(q => q.key === 'F');
      F.text = F.text.replace(
        '木紋色（跟旁邊的直條門同色，不用暖白）',
        MX[0] === 'n' ? '胡桃木色平板' : MX[0] === 'p' ? '胡桃木平板' : '奶油白平板',
      );
      if (V.frame)
        set('C', {
          name: '奶油白檯面',
          dim: `${L} × 36 × 3，分兩片 ${n1(jc - a)}＋${n1(e - jc)}`,
          text: `上緣離地 ${C}，跟電視牆的 ${C} 線對齊。朝客廳那面比格柵凸出 1.5，東端跟側板切齊。兩片的接縫壓在書架最後一支立板正下方。`,
        });
      if (V.post)
        set('G', {
          text: `整面素面，沒有門也沒有把手。背板分兩片，接縫在離西牆 ${n1(s2 - a)} 的書架立板正下方。最東邊 ${PW} cm 是${V.frame ? '奶油白側板' : '圓角立柱'}的側面，直接到地。其他地方下面 8 cm 黑色內縮踢腳。`,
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
              text: `${nm(MX[6])}門朝客廳開，鉸鏈在左邊（格柵門有 3 cm 厚，裝在${V.frame ? '側板' : '立柱'}那邊會卡住）。畫的是 5 張摺疊椅（先當 ${DIV_CHAIR.cw} 寬、${DIV_CHAIR.ch} 高、${DIV_CHAIR.ct} 厚，還沒買）：高度只剩 ${n1(K4.y1 - K4.y0 - DIV_CHAIR.ch)} cm，買椅子前要先對尺寸。最東邊是${V.frame ? ` ${PW} cm 厚的奶油白側板，到地，跟白檯面接成框` : ` ${PW} 寬的圓角立柱，朝客廳的角 R${PW}，格柵沿著弧面包到東面`}。`,
            }
          : {
              key: 'H',
              name: '東端摺疊椅格（從東側開）',
              dim: `側門 34.5 × ${C - 4}，固定板 ${size(end - s5, yc - 8)}`,
              box: [s5, 0, -f, e, yc, f],
              cam: [e + 190, 130, 170],
              text: `從東端開的側門（到地，鉸鏈在辦公室那一邊，反彈器），${V.wrap ? '外面貼格柵，跟正面的格柵連著轉過去' : '胡桃木平板'}；朝客廳那面是固定的${nm(MX[6])}。底板直接在地上，內長 ${n1(end - s5)}、內高約 ${n1(yc - 2 * T)}、內寬最下面 ${n1(zc9 - zb)}。放 5 張摺疊椅（先當 ${DIV_CHAIR.cw} 寬、${DIV_CHAIR.ch} 高、${DIV_CHAIR.ct} 厚，還沒買）。`,
            },
      );
    } else if (!flat) {
      for (const k of ['A', 'B']) {
        const q = parts.find(x => x.key === k);
        q.text = q.text.replace('木紋直條門三扇', '胡桃木格柵門三扇').replace('一片固定的直條板', '一片固定的格柵板');
      }
      const q = parts.find(x => x.key === 'F');
      q.text = q.text.replace('木紋色（跟旁邊的直條門同色，不用暖白）', '胡桃木，跟檯面同一種板');
      if (V.lit)
        parts.push({
          key: 'L',
          name: V.lit === 'top' ? '上線燈（檯面底下）' : '下線燈（踢腳）',
          dim: `一條，約 ${n1(end - cb)} 長`,
          box: V.lit === 'top' ? [gr.x0, yc, gr.z0, gr.x1, yc + 1, gr.z1] : [cb, 0, zf, end, 8, f],
          text:
            V.lit === 'top'
              ? '檯面底下刻一條凹槽，寬 1.8 × 深 1，離檯面前緣 0.5，燈條（鋁槽加霧面罩）平放在裡面，往下照格柵。凹槽的前緣跟格柵門的面切齊，光從格柵的溝往下照，凸出的木條擋住其他的。格柵的溝要一路通到門頂，不能封住。門高度不變。凹槽西端從檯面前緣往裡切一個缺口（寬 2 × 深 2.3，切穿），電線從那裡往上接插座 10。'
              : '燈條（鋁槽加霧面罩）貼在踢腳板正面最上面，往下照地板，藏在門片下緣後面，站著看不到燈。門片高度不變。',
        });
    } else {
      set('A', {
        name: `下櫃・書架下面${mid ? '兩格（門 1、2）' : '三格（門 1～3）'}`,
        dim: `門 ${[s1 - cb, s2 - s1, ...(mid ? [] : [s3 - s2])].map(n1).join('／')} × ${n1(hA)}`,
        box: [cb, 8, -f, mid ? s2 : s3, 8 + hA, f],
        text: `18 mm 平板門，沒有把手，按一下彈開。顏色：門 1 ${col(1)}、門 2 ${col(2)}${mid ? '' : `、門 3 ${col(3)}`}。${V.rcText && V.rcText.A ? V.rcText.A : ''}門 1 的鉸鏈在右邊（往東開才不會撞到電視牆高櫃）${mid ? '，門 2 的鉸鏈在左邊，兩扇共用同一片立板' : '；門 2、門 3 對開，鉸鏈在外側'}。每格一片活動層板，內深 ${n1(zf - zb - DT.BK)}、內高 ${n1(hA - (V.top ? 1.5 : 2) * T)}。`,
      });
      set('B', {
        name: `下櫃・檯面下面（門 ${mid ? '5' : '4、5'}）`,
        dim: `門 ${(mid ? [s5 - s4] : [dw, dw]).map(n1).join('／')} × ${n1(hA)}`,
        box: [mid ? s4 : s3, 8, -f, s5, 8 + hA, f],
        text: mid
          ? `一扇奶油白平板門，鉸鏈在右邊，靠摺疊椅格的兩個角導圓 R4。裡面一片活動層板，內寬 ${n1(bays[1][1] - bays[1][0])}。`
          : `一組對開的平板門（門 4 鉸鏈在左、門 5 在右），打開是同一格，中間沒有立板，內寬約 ${n1(bays[2][1] - bays[2][0])}；一片活動層板，用 25 mm 厚板。顏色：門 4 ${col(4)}、門 5 ${col(5)}。${V.rcText && V.rcText.B ? V.rcText.B : ''}`,
      });
      set('F', {
        text: parts
          .find(q => q.key === 'F')
          .text.replace('木紋色（跟旁邊的直條門同色，不用暖白）', V.c[0] === 'w' ? '木紋色（跟門 1 同色）' : '奶油白（跟門 1 同色）')
          .replace(/上面書架立板的重量/, V.top ? '前半的開口上面到抽屜底板為止。上面書架立板的重量' : '上面書架立板的重量'),
      });
      const extra = [];
      if (V.top)
        extra.push({
          key: 'J',
          name: '上排三個抽屜＋木色橫條',
          dim: `${[s2 - cb, s4 - s2, s5 - s4].map(n1).join('／')} × ${n1(yc - ys)}`,
          box: [cb, ys - BAND, -f, s5, yc, f],
          text: `奶油白平板抽屜，沒有把手（反彈滑軌）。第 1 個橫跨門 1、2，第 2 個橫跨門 3、4，第 3 個在門 5 上面。抽屜盒深 27、盒子高約 ${n1(yc - ys - 3.3)}。抽屜下面一片固定板。木色橫條 ${BAND} 高，做在下面門片的最上緣，在門縫處斷開、跟門一起開。${centeredBand ? `橫條從第 ${start + 1} 扇門開始，兩端收圓，距電視高櫃側面和東端外緣各 ${n1(centeredBand[0] - c)} cm。` : `橫條從第 ${start + 1} 扇門中間的圓頭開始，一路到木色固定板旁邊，只留門縫。`}`,
        });
      if (mid)
        extra.push({
          key: 'J',
          name: '中間三抽',
          dim: `面寬 ${n1(s4 - s2 - DT.gap)}，每個面板高 ${n1(fh)}`,
          box: [s2, 8, -f, s4, yc, f],
          text: `奶油白平板抽屜三個一樣高，兩道縫各露一條木紋橫板（${BAND} 高、比抽屜面退 0.9）。沒有把手，用反彈滑軌。抽屜盒寬約 ${n1(s4 - s2 - 1.5 * T - 2.8)}、深 27。`,
        });
      const wood6 = V.c[6] === 'w';
      extra.push(
        V.stack === 'east'
          ? {
              key: 'H',
              name: '東端三抽＋圓角立柱',
              dim: `面寬 ${n1(end - s5 - DT.gap)}，每個面板高 ${n1(fh)}`,
              box: [s5, 0, -f, e, yc, f],
              text: `奶油白平板抽屜三個一樣高，朝客廳開，兩道縫各露一條木紋橫板（${BAND} 高、退 0.9）。沒有把手，用反彈滑軌。抽屜盒寬約 ${n1(end - s5 - 2 * T - 2.8)}、深 27。最東邊是 ${PW} 寬的奶油白圓角立柱，朝客廳的角 R${PW}，直接到地。這一款沒有放摺疊椅的格子。`,
            }
          : V.post
            ? {
                key: 'H',
                name: '東端摺疊椅格＋圓角立柱',
                dim: `門 ${size(end - s5, yc - 8)}，內部 ${n1(K4.x1 - K4.x0)} × ${n1(K4.y1 - K4.y0)} × 深 ${n1(zf - K4.zb)}`,
                box: [s5, 0, -f, e, yc, f],
                text: `${wood6 ? '木紋' : '奶油白'}平板門朝客廳開，鉸鏈在右邊（靠立柱）。畫的是 5 張摺疊椅（先當 ${DIV_CHAIR.cw} 寬、${DIV_CHAIR.ch} 高、${DIV_CHAIR.ct} 厚，還沒買）：高度只剩 ${n1(K4.y1 - K4.y0 - DIV_CHAIR.ch)} cm，買椅子前要先對尺寸。最東邊是 ${PW} 寬的奶油白圓角立柱，朝客廳的角 R${PW}，直接到地，所以這一款不能從東端開門。`,
              }
            : {
                key: 'H',
                name: '東端摺疊椅格（從東側開）',
                dim: `側門 34.5 × ${C - 4}，固定板 ${size(end - s5, yc - 8)}`,
                box: [s5, 0, -f, e, yc, f],
                cam: [e + 190, 130, 170],
                text: `從東端開的木紋側門（到地，鉸鏈在辦公室那一邊，反彈器），朝客廳那面是木紋固定平板，兩片接成直角。裡面不做踢腳，底板直接在地上，內長 ${n1(end - s5)}、內高約 ${n1(yc - 2 * T)}、內寬最下面 ${n1(zc9 - zb)}。放 5 張摺疊椅（先當 ${DIV_CHAIR.cw} 寬、${DIV_CHAIR.ch} 高、${DIV_CHAIR.ct} 厚，還沒買）。`,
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
