// Office / living-room divider
function dividerDetail() {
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
    steps = [4, 3, 2],
    top = n => C + n * S,
    H = top(steps[0]);
  const RT = 1.2,
    zf = f - DR - RT,
    zb = -f + T,
    yc = C - 3; // door = 18 mm leaf + 12 mm slats
  const px = k => c + t + k * cw + cw - t,
    pc = k => px(k) + t / 2; // post that closes column k: its left face, its centre line
  const s1 = pc(0) + T / 2,
    s2 = pc(1),
    s3 = pc(2) - T / 2,
    end = e - T,
    dw = (end - s3 - DIV_CHAIR.w) / 2,
    s4 = s3 + dw,
    s5 = s4 + dw; // door seams: every post has a carcass side or partition right under it

  // plinth 0..8, recessed 3 on both faces and both ends
  // at the chair bay: the front strip runs on to the end door, the office side has no recess
  for (const [z, x9] of [
    [f - 3 - T / 2, end],
    [-f + 3 + T / 2, s5],
  ])
    for (const [x0, x1] of [
      [a + 3, s2],
      [s2, x9],
    ])
      B(g, x1 - x0, 8, T, dark, (x0 + x1) / 2, 0, z);
  for (const x of [a + 3 + T / 2, c, s2, s4, s5 - T / 2]) B(g, T, 8, D - 6 - 2 * T, dark, x, 0, 0);
  // base 8..77: K1 the closed corner behind the TV cupboard
  const hole = [16, yc - 8, zb + 6.5, zf - 8]; // corner box: reach in from door 1's bay through both sides
  const K1 = dCarcass(g, a, c, 8, yc, zb, zf, undefined, { R: hole });
  dShelf(g, K1, 47, false); // same loose shelf as door 1's bay beside it (owner 2026-12-11)
  const K2 = dCarcass(g, c, s2, 8, yc, zb, zf, undefined, { L: hole }),
    K3 = dCarcass(g, s2, s5, 8, yc, zb, zf); // doors 4 and 5 open one wide bay: no upright between them
  const zc9 = f - 3 - T; // chair bay floor: from the office back to the front plinth strip
  dBoard(g, end - s5, T, zf - zb, p, (s5 + end) / 2, yc - T, (zb + zf) / 2);
  dBoard(g, end - s5, T, zc9 - zb, p, (s5 + end) / 2, 0, (zb + zc9) / 2); // chair bay: top, and a bottom on the floor (no plinth inside)
  dBoard(g, end - s5, 8, T, p, (s5 + end) / 2, 0, -f + T / 2); // office back runs to the floor here
  dPartition(g, K2, s1 - T / 2);
  dPartition(g, K3, s3 + T / 2);
  const bays = [
    [K2.x0, s1 - T, K2],
    [s1, K2.x1, K2],
    [K3.x0, s3, K3],
    [s3 + T, K3.x1, K3],
  ];
  for (const [x0, x1, inn] of bays)
    if (x1 - x0 < 60) dShelf(g, inn, 47, false, x0, x1);
    else {
      dBoard(g, x1 - x0 - 0.4, 2.5, inn.zf - inn.zb - 2, p, (x0 + x1) / 2, 47, inn.zb + (inn.zf - inn.zb - 2) / 2); // long shelf in 25 mm board
      dPins(g, x0, x1, 47, [inn.zb + 4, inn.zf - 6]);
    }
  TB(g, c - a, yc - 8, T, oak, (a + c) / 2, 8, zf + T / 2); // fixed front of the corner box, teak like the doors
  for (const [x0, x1] of [
    [a, s2],
    [s2, end],
  ])
    dBoard(g, x1 - x0, yc - 8, T, p, (x0 + x1) / 2, 8, -f + T / 2); // finished back toward the office, two pieces
  {
    const q = new THREE.Group();
    q.position.set(end, 0, 0);
    q.rotation.y = Math.PI / 2;
    g.add(q);
    const d = dDoor(q, doors, -f + 0.5, f, 1, yc, 0, 'R', '東端側門（摺疊椅）', { part: 'B', latchIn: 8 });
    const w = 2 * f - 0.5 - DT.gap,
      skin = TB(d.pv, w + 0.1, yc - 1 - DT.gap + 0.1, DR + 0.1, oak, -w / 2, -0.05, DR / 2); // teak face like the old end panel
    skin.userData.door = d;
  } // the teak end panel is a door: hinged on the office back panel, the chairs go in from the east end
  // door 1 opens east; 2+3 and 4+5 open as pairs
  const gapM = D3.gap();
  [
    [c, s1, 'R'],
    [s1, s2, 'L'],
    [s2, s3, 'R'],
    [s3, s4, 'L'],
    [s4, s5, 'R'],
    [s5, end, 'L'],
  ].forEach(([x0, x1, sd], i) => {
    const fx = i === 5, // the chair bay's front is a fixed panel that looks like a door
      d = fx
        ? { s: 1, pv: new THREE.Group() }
        : dDoor(g, doors, x0, x1, 8, yc, zf, sd, `下櫃門 ${i + 1}`, {
            part: i < 3 ? 'A' : 'B',
            max: i < 4 ? Math.PI / 2 : undefined, // back to back on one partition with the next door
          });
    const w = x1 - x0 - DT.gap,
      h = yc - 8 - DT.gap;
    if (fx) {
      d.pv.position.set(x0 + DT.gap / 2, 8 + DT.gap / 2, zf);
      g.add(d.pv);
      dBoard(d.pv, w, h, DR, p, w / 2, 0, DR / 2);
    }
    const n = Math.round(w / 3),
      bw = w / n;
    B(d.pv, w, h, 0.15, gapM, (d.s * w) / 2, 0, DR + 0.075);
    for (let k = 0; k < n; k++) TB(d.pv, bw - 1.1, h, RT, oak, d.s * bw * (k + 0.5), 0, DR + RT / 2);
  });
  // counter 77..80, 0.5 proud on both faces and at the free end
  for (const [x0, x1] of [
    [a, pc(2)],
    [pc(2), e + 0.5],
  ])
    TB(g, x1 - x0, 3, D + 1, oak, (x0 + x1) / 2, yc, 0);
  // shelf frame in 25 mm boards
  TB(g, t, H - t - C, D, oak, a + t / 2, C, 0);
  TB(g, t, H - t - C, D, oak, c + t / 2, C, 0);
  TB(g, px(0) + t - a, t, D, oak, (a + px(0) + t) / 2, H - t, 0);
  steps.forEach((rows, k) => {
    const x0 = c + t + k * cw;
    TB(g, t, top(rows) - t - C, D, oak, px(k) + t / 2, C, 0);
    if (k) TB(g, cw, t, D, oak, x0 + cw / 2, top(rows) - t, 0);
    for (let r = 1; r < rows; r++) TB(g, cw - t, t, D, oak, x0 + (cw - t) / 2, top(r) - t, 0);
  });
  // corner cells: open both ways like the stairs; the TV-wall tall cupboard's side closes them on the living-room side
  for (let r = 1; r < steps[0]; r++) TB(g, c - a - t, t, D, oak, (a + t + c) / 2, top(r) - t, 0);
  for (const y of [95, 128, 161, 194]) B(g, 0.3, 1.6, 1.6, metalM(), a + t + 0.15, y, -4);
  {
    const one = (n, x, y) => dOutlet(g, n, x, y, -f + 6, Math.PI / 2, 3, 4.8, ['#6b4a34', '#4a3324'], 1), // single flush socket on the post, brown
      yw = top(1) - t - 1.2;
    {
      const xm = c + t + 2 * cw + (cw - t) / 2; // 13: corded socket let into the counter, bottom cell of the two-high column, facing up (owner 2026-12-09)
      B(g, 12, 0.5, 7, '#1f2022', xm, C, 0).userData.outlet = '13';
      for (const sx of [-3, 3]) B(g, 3.4, 0.2, 3.4, '#303236', xm + sx, C + 0.5, 0);
    }
    dOutlet(g, '14', e - 20, C - 12, -f, Math.PI, 12, 7, ['#1f2022', '#303236']); // 14: corded socket on the office face near the east end, under the counter
    one('15', c + t + cw, top(3) + 3);
    B(g, c + t + cw - a - t, 0.15, 1.2, holeM(), (a + t + c + t + cw) / 2, yw + 1.05, -f + 1.2); // open wire groove routed in the underside of the 120 shelf (no cover strip, owner 2026-12-10)
    B(g, 1.2, top(3) + 3 - yw, 1.2, oak, c + t + cw + 0.6, yw, -f + 1.2); // and up the post to the router
  }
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
    cell = (v, w = cw - t) =>
      v === 'box' ? box : v === 'mags' ? books(10) : v ? (x, y) => decorCell(stuff, v, x - 1, x - 1 + w, y) : () => {};
  const fill = DECOR_DIV.cols.map(col => col.map(v => cell(v)));
  DECOR_DIV.corner.map(v => cell(v, c - a - t)).forEach((fn, r) => fn(a + t + 0.5, top(r)));
  steps.forEach((rows, k) => {
    for (let r = 0; r < rows; r++) fill[k][r](c + t + k * cw + 1, top(r));
  });
  {
    const xe = c + t + cw * steps.length;
    decorRow(stuff, DECOR_DIV.step, xe - cw, xe - t, top(steps[2]));
    wifiRouter(stuff, c + t + cw + (cw - t) / 2, top(steps[1]), 0);
    decorRow(stuff, DECOR_DIV.counter, xe + 2, xe + 108, C);
  }
  for (let k = 0; k < DIV_CHAIR.n; k++) {
    const q = new THREE.Group(),
      { cw: w, ch: h, ct, n } = DIV_CHAIR,
      wood = mat('#f1eee6', { roughness: 0.5 }),
      pitch = (zc9 - zb) / n;
    q.position.set(end - 8 - w / 2, T, zb + pitch * (k + 0.5)); // clear of the hinge plates
    for (const sx of [-1, 1]) {
      B(q, 3, h, 2.2, wood, sx * (w / 2 - 1.5), 0, ct / 2 - 1.1);
      B(q, 3, h - 16, 2.2, wood, sx * (w / 2 - 4.6), 0, -ct / 2 + 1.1);
    }
    B(q, w - 6, 9, 2, wood, 0, h - 10, ct / 2 - 1.1);
    B(q, w - 13, 34, 3, '#ece2cf', 0, 22, -0.5, 0.8);
    B(q, w - 12, 3, 2, wood, 0, 8, -ct / 2 + 1.1);
    q.userData.owned = `摺疊椅（示意：摺起來高 ${h}、厚 ${ct}）`;
    stuff.add(q);
  } // folded chairs standing side by side, pulled out through the end door
  // what goes inside the base
  bays.forEach(([x0, x1, inn], i) => {
    const m = (x0 + x1) / 2,
      w = x1 - x0,
      y0 = inn.y0,
      y1 = 47 + (w > 60 ? 2.5 : T);
    if (i % 2) {
      stuffFiles(stuff, x0 + 3.2, x1 - 1, y0, -0.5, 28, 31 + i);
      stuffBox(stuff, w - 6, 20, 24, i === 3 ? D3.sage() : D3.linen(), m, y1, -0.5);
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
      dim: `門 ${n1(s1 - c)}／${n1(s2 - s1)}／${n1(s3 - s2)} × ${C - 11}`,
      box: [c, 8, -f, s3, yc, f],
      text: `木紋直條門三扇，沒有把手，按一下彈開。門 1 的鉸鏈在右邊（靠電視牆高櫃，往東開才不會撞到高櫃）；門 2、門 3 對開（鉸鏈在外側，中間的門縫在書架立板正下方，後面有一片側板把兩格分開）。每格一片活動層板，內寬約 32.5～34.5、內深 29、內高 ${C - 15}。每格的側板或中立板都在書架立板的正下方，書架的重量從這裡往下傳。`,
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
      text: `上緣離地 ${C}，跟電視牆的 ${C} 線對齊。前後兩面和東端各凸出 0.5。兩片的接縫壓在書架最後一支立板（${C + 2 * S} 那一階）正下方。沒有書架那一段長 ${n1(e - px(2) - t)}。`,
    },
    {
      key: 'D',
      name: '階梯書架 4-3-2',
      dim: `三排各寬 ${cw}，頂 ${top(4)}／${top(3)}／${top(2)}`,
      box: [c, C, -f, px(2) + t, H, f],
      text: `放書（重）：木紋色 25 mm 厚板，客廳和辦公室兩面都開放。靠牆那排 4 格、中間 3 格、最外面 2 格，共 9 格，每格淨寬 ${n1(cw - t)}、淨高 ${n1(S - t)}、深 ${D}。立板從檯面一路到頂，層板夾在立板中間鎖死，不做活動層板。`,
    },
    {
      key: 'E',
      name: '轉角格（電視牆高櫃後面）',
      dim: `36 × ${n1(H - C)}，四格`,
      box: [a, C, -f, c, H, f],
      cam: [a + 170, 175, -330],
      text: `跟階梯書架一樣是開放格，木紋 25 mm 板，兩面都不封板。朝客廳那面緊貼電視牆高櫃的側板（畫面上那塊白色的就是電視牆高櫃，只畫一小段），所以從辦公室拿東西；如果不做電視牆高櫃（1b），這一排從客廳也看得到。每格淨寬 ${n1(c - a - t)}、深 ${D}。整座櫃子防傾倒靠這裡：最西邊的立板鎖進西牆（畫面上的小鐵點是螺絲位置）。最下面那格有一個插座（插座 10，屋主 2026-12-08）：裝在電視牆高櫃朝北的側板上、靠牆角，下緣離地約 91。水電直接從牆上拉線過來：插座 4 原本的位置（西牆、下緣離地 115，被隔間櫃西端蓋住）留出線盒，從那裡拉兩～三條線到電視牆高櫃北側，接這個插座，線沿著牆走、藏在木紋立板後面，木紋立板靠牆那一側留缺口讓線通過。`,
    },
    {
      key: 'F',
      name: '轉角下櫃（從門 1 那格伸手進去）',
      dim: `36 × ${n1(yc - 8)} × 35，開口約 ${n1(hole[3] - hole[2])} × ${n1(hole[1] - hole[0])}`,
      box: [a, 8, -f, c, yc, f],
      cam: [a + 170, 100, -300],
      text: `在電視牆高櫃後面，客廳這一面打不開，所以正面是一片固定面板，木紋色（跟旁邊的直條門同色，不用暖白）；辦公室那面也不開門（門打開會撞到辦公桌）。它和門 1 那格之間的兩片側板各挖一個對齊的開口（離地 ${hole[0]}～${n1(hole[1])}，深 ${n1(hole[3] - hole[2])}；前後各留 8 和 6.5 cm 給層板粒），打開門 1 就能伸手進去。裡面一片活動層板，跟門 1 那格的同高。上面書架立板的重量從開口前後的板條和上下橫條往下傳。`,
    },
    {
      key: 'G',
      name: '朝辦公室那面',
      dim: `暖白背板 ${n1(s2 - a)}＋${n1(end - s2)} × ${C - 11}`,
      box: [a, 0, -f - 0.5, e, yc, -f + T],
      cam: [20, 150, -560],
      text: `整面素面暖白，沒有門也沒有把手。背板分兩片，接縫在 ${C + 3 * S} 那一階盡頭的立板正下方。下面 8 cm 黑色內縮踢腳，兩面和兩端都縮 3 cm。`,
    },
  ];
  const zd = f + 2,
    xs = px(2) + t;
  const dims = [
    [[a, H, zd], [e, H, zd], [0, 26, 0], `總長 ${L}`],
    [[a, H, zd], [c, H, zd], [0, 11, 0], '36'],
    ...[0, 1, 2].map(k => [[px(k) - cw, H, zd], [px(k), H, zd], [0, 11, 0], `${cw}`]), // post to post, left faces
    [[px(2), H, zd], [e, H, zd], [0, 11, 0], n1(e - px(2))],
    [[e, 0, zd], [e, 8, zd], [14, 0, 0], '8'],
    [[e, 8, zd], [e, yc, zd], [14, 0, 0], `${yc - 8}`],
    [[e, yc, zd], [e, C, zd], [30, 0, 0], '檯面 3'],
    [[xs, 0, zd], [xs, top(2), zd], [e - xs + 50, 0, 0], `${top(2)}`],
    [[px(1) + t, 0, zd], [px(1) + t, top(3), zd], [e - px(1) - t + 68, 0, 0], `${top(3)}`],
    [[px(0) + t, 0, zd], [px(0) + t, H, zd], [e - px(0) - t + 86, 0, 0], `總高 ${H}`],
    ...[c, s1, s2, s3, s4, s5].map((x, i, q) => [
      [x, 0, f],
      [q[i + 1] || end, 0, f],
      [0, 0, 14],
      `${i === 5 ? '固定板' : '門'} ${n1((q[i + 1] || end) - x)}`,
    ]),
    [[e, C, -f], [e, C, f], [8, 6, 0], `深 ${D}`],
  ];
  const reach = [
    { x: c, y0: hole[0], y1: hole[1], lines: ['側板開口', `${n1(hole[3] - hole[2])} × ${n1(hole[1] - hole[0])}`, '從門 1 伸手'] },
  ]; // drawn on the 施工圖
  const noKick = [
    { box: new THREE.Box3(new THREE.Vector3(s5, 0, -f), new THREE.Vector3(end + T, 8, f)), lines: ['東端這格沒有踢腳台', '底板直接落地'] },
  ]; // marked on the 施工圖
  return { group: g, stuff, doors, parts, dims, reach, noKick, center: [0, 106, 0], span: L, wallZ: -210, noBackWall: true }; // free-standing: no wall behind it, the floor runs 210 to both sides
}
