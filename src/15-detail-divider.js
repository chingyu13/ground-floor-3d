// Office / living-room divider
// fluted walnut doors and a line light under the counter (decided, owner 2026-12-25)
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
    xs = c + t, // the staggered shelf starts here
    top = n => C + n * S,
    H = top(4);
  const RT = 1.2, // the slats
    zf = f - DR - RT,
    zb = -f + T,
    yc = C - 3, // door = 18 mm leaf + 12 mm slats
    gr = { x0: a + 33, x1: e - 2, z0: f - 1.8, z1: f }, // the light's groove, its front edge in line with the slats' face (owner 2026-12-23); its cord goes up at the west end
    slat = dividerWalnut();
  const cb = c + t / 2; // corner box / door 1 joint under the 36 upright's centre line (owner 2026-12-22: it looked off)
  const px = k => c + t + k * cw + cw - t,
    pc = k => px(k) + t / 2; // post that closes column k: its left face, its centre line
  const s1 = pc(0) + T / 2,
    s2 = pc(1),
    s3 = pc(2) - T / 2,
    end = e - T, // where the last bay stops: the side door
    dw = (e - T - s3 - DIV_CHAIR.w) / 2,
    s4 = s3 + dw,
    s5 = s4 + dw, // door seams: every post has a carcass side or partition right under it
    P1 = s1 - T / 2,
    P3 = s3 + T / 2, // partitions' centre lines
    jc = pc(2); // the counter's joint, always over a full-height carcass side or partition

  const woodBack = (w, h, x, y) => {
    const b = TB(g, w, h, T, oak, x, y, -f + T / 2); // walnut like the doors (owner 2026-12-26)
    b.add(new THREE.LineSegments(new THREE.EdgesGeometry(b.geometry), edgeMat));
  };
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
  for (const x of [a + 3 + T / 2, cb, s2, s4, s5 - T / 2]) B(g, T, 8, D - 6 - 2 * T, dark, x, 0, 0);
  // base 8..77: K1 the closed corner behind the TV cupboard
  const hole = [8, yc, (zb + zf) / 2, zf]; // corner box: both sides only the back half, the front half open full height (owner 2026-12-22)
  const K1 = dCarcass(g, a, cb, 8, yc, zb, zf, undefined, { R: hole });
  const K2 = dCarcass(g, cb, s2, 8, yc, zb, zf, undefined, { L: hole }),
    K3 = dCarcass(g, s2, s5, 8, yc, zb, zf); // doors 4 and 5 open one wide bay: no upright between them
  const zc9 = f - 3 - T; // chair bay floor: from the office back to the front plinth strip
  dBoard(g, end - s5, T, zf - zb, p, (s5 + end) / 2, yc - T, (zb + zf) / 2);
  dBoard(g, end - s5, T, zc9 - zb, p, (s5 + end) / 2, 0, (zb + zc9) / 2); // chair bay: top, and a bottom on the floor (no plinth inside)
  woodBack(end - s5, 8, (s5 + end) / 2, 0); // office back runs to the floor here
  dPartition(g, K2, P1);
  dPartition(g, K3, P3);
  const SH = 47, // loose shelves
    bays = [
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
  const kf = TB(g, cb - a, yc - 8, T, oak, (a + cb) / 2, 8, zf + T / 2); // fixed front of the corner box, wood like the doors
  kf.userData.plFace = 'front'; // left off the 內配 drawing, like a door
  for (const [x0, x1] of [
    [a, s2],
    [s2, end],
  ])
    woodBack(x1 - x0, yc - 8, (x0 + x1) / 2, 8); // finished back toward the office, two pieces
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
  [
    [cb, s1, 'R'],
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
    B(d.pv, w, h, 0.15, D3.groove(), (d.s * w) / 2, 0, DR + 0.075);
    for (let k = 0; k < n; k++) TB(d.pv, bw - 1.1, h, RT, slat, d.s * bw * (k + 0.5), 0, DR + RT / 2);
    {
      const m = ledPlane(w, 30, 1); // the light runs down between the slats, which hide the rest
      m.position.set((d.s * w) / 2, h - 15, DR + 0.3);
      d.pv.add(m);
      d.lit = m; // the strip stays under the counter: doorLight fades this as the door opens
    }
  });
  {
    const q = detailCord(g, '燈線（黃）：隔間櫃線條燈 → 插座 10', ([x, y, z]) => [x + 65, y, z + 52]); // up through the notch, then into outlet 10 (owner 2026-12-25)
    if (q) B(g, 2.4, 2.8, 2.2, '#2b2d31', q[q.length - 1].x, 93, f - 1.4, 0.3).userData.cord = true; // its plug
    ledStrip(g, gr.x1 - gr.x0 - 2, (gr.x0 + gr.x1) / 2 + 1, yc + 0.1, (gr.z0 + gr.z1) / 2);
  }
  // counter 77..80, 0.5 proud on both faces and at the free end
  for (const [x0, x1] of [
    [a, jc],
    [jc, e + 0.5],
  ]) {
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
  }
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
  foldedChairs(stuff, end - 8 - DIV_CHAIR.cw / 2, T, zb, zc9); // clear of the hinge plates
  // what goes inside the base
  bays.forEach(([x0, x1, inn], i) => {
    const m = (x0 + x1) / 2,
      w = x1 - x0,
      y0 = inn.y0,
      y1 = SH + (w >= 58 ? 2.5 : T);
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
      text: `正面是固定面板（胡桃木平板），兩面都不開門。跟門 1 之間的兩片側板只做後半（深 ${n1(hole[2] - zb)}），前半空著，從門 1 伸手拿。活動層板跟門 1 共用一片。固定面板要鎖在上下板上。`,
    },
    {
      key: 'G',
      name: '朝辦公室那面',
      dim: `胡桃木背板 ${n1(s2 - a)}＋${n1(end - s2)} × ${C - 11}`,
      box: [a, 0, -f - 0.5, e, yc, -f + T],
      cam: [20, 150, -560],
      text: `整面素面，沒有門。接縫在離西牆 ${n1(s2 - a)}。下面 8 黑色內縮踢腳。`,
    },
  ];
  parts.push({
    key: 'L',
    name: '上線燈（檯面底下）',
    dim: `一條，約 ${n1(end - cb)} 長`,
    box: [gr.x0, yc, gr.z0, gr.x1, yc + 1, gr.z1],
    text: '檯面底下刻凹槽，寬 1.8 × 深 1，離前緣 0.5，放燈條往下照。格柵的溝要通到門頂。凹槽西端從前緣切穿一個缺口（寬 2 × 深 2.3），電線往上接插座 10。',
  });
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
    [[e, 8, zd], [e, yc, zd], [14, 0, 0], `${yc - 8}`],
    [[e, yc, zd], [e, C, zd], [30, 0, 0], '檯面 3'],
    ...we.map((x, i) => [[x, 0, zd], [x, top(i + 1), zd], [e - x + 46 + 13 * i, 0, 0], i === 3 ? `總高 ${H}` : `${top(i + 1)}`]),
    ...[cb, s1, s2, s3, s4, s5].map((x, i, q) => [
      [x, 0, f],
      [q[i + 1] || end, 0, f],
      [0, 0, 14],
      `${x === s5 ? '固定板' : '門'} ${n1((q[i + 1] || end) - x)}`,
    ]),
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
  return { group: g, stuff, doors, parts, dims, reach, noKick, cells, center: [0, 106, 0], span: L, wallZ: -210, noBackWall: true }; // free-standing: no wall behind it, the floor runs 210 to both sides
}
