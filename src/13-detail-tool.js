function toolWallDetail() {
  const g = new THREE.Group(),
    stuff = new THREE.Group(),
    doors = [],
    oak = D3.oak(),
    p = D3.paint(),
    { T, BK, DR } = DT;
  const { W, D, H, low, wood } = TALL2,
    a = W / 2,
    zb = -D / 2,
    zf = D / 2 - DR,
    CD = zf - zb,
    zc = (zb + zf) / 2;
  const xd = a - T - wood - 0.9,
    xr = a - T,
    up = low + 2.5,
    mid = 178,
    gx0 = -a + T,
    gx1 = xd - 0.9,
    xm = (xd + a) / 2;
  // A: lower box 0..108.5, no bottom board: the old cabinets stand on the floor
  dBoard(g, T, up, CD, p, -a + T / 2, 0, zc);
  dBoard(g, T, low, CD, p, xd, 0, zc);
  dBoard(g, W - T, 2.5, CD, p, (-a + T + a) / 2, low, zc);
  for (const x of [a - 9, a - 30]) dLBracket(g, x, low, zb, 45, 25, 5); // two wall brackets under the open north end, set in from the edge
  for (const x of [-a + 12, a - 12]) dLBracket(g, x, H + 0.4, zb, 6, 6, 3); // anti-tip brackets on top
  {
    const m = (gx0 + gx1) / 2,
      w = gx1 - gx0,
      y1 = TALL2.shelf,
      r = rng(23),
      blue = mat('#1f4f8f', { roughness: 0.6 }),
      paper = '#f1ede4'; // south bay (the old grey unit is not kept)
    B(g, w, 3, CD - 6, D3.dark(), m, 0, zc);
    dBoard(g, w, T, CD, p, m, 3, zc);
    dBoard(g, w, T, CD, p, m, y1, zc);
    const dy = TALL2.drawer;
    dBoard(g, w, T, CD, p, m, dy - 2.6, zc);
    dDoor(g, doors, -a, xd, 0, dy, zf, 'L', '高櫃下左（施工圖）', { part: 'A' });
    const dr = dDrawer(g, doors, gx0 - T, gx1 + 0.9, dy, low, zf, 50, '高櫃抽屜（小東西）', {
        part: 'A',
        inner: [gx0, xd - T / 2],
        pull: D3.oak(),
      }),
      box = new THREE.Group();
    box.userData.stuff = true;
    dr.pv.add(box); // contents slide with the drawer
    for (const [x, c] of [
      [-9, '#c8423a'],
      [1, '#2f5fa8'],
      [10, '#e0b021'],
    ])
      B(box, 8, 6, 14, c, x, 2.4, -14, 0.6);
    for (let x = gx0 + 0.4; ;) {
      const th = Math.min(2 + Math.round(r() * 8) / 2, 6);
      if (x + th > gx1 - 0.3) break;
      B(stuff, th, 60, 42, blue, x + th / 2, 3 + T, zf - 28, 0.3);
      if (th > 1) B(stuff, th - 0.8, 0.3, 40.6, paper, x + th / 2, 3 + T + 60, zf - 28);
      B(stuff, th - 0.7, 16, 0.2, paper, x + th / 2, 3 + T + 34, zf - 6.95);
      x += th + 0.3;
    } // drawing sets, spine to the door
    for (let k = 0; k < 2; k++)
      for (let i = 0; i < Math.floor((gx1 - gx0 - 1) / 6.9) - (k % 2); i++) {
        const q = Cyl(stuff, 3.2, 3.2, 70, (i + k) % 2 ? '#e9e4d8' : '#d8cfbd', 0, 0, 0, 14);
        q.rotation.x = Math.PI / 2;
        q.position.set(gx0 + 4 + (k % 2) * 3.4 + i * 6.9, y1 + T + 3.2 + k * 5.9, zf - 40);
      }
  } // rolled drawings lie on the shelf, ends to the door
  {
    const q = new THREE.Group();
    q.position.set(oldWoodFront() - OLD_WOOD.D / 2, 0, zb + 0.5 + OLD_WOOD.W / 2);
    q.rotation.y = Math.PI / 2;
    oldWoodCabinet(q);
    q.userData.owned = '舊實木鞋櫃（業主既有櫃子）';
    q.userData.stuff = true;
    g.add(q);
  } // wood cabinet (reused), doors to the living room
  // fixed dummy door and drawer over the wood cabinet's side
  // one fixed board from the floor to the cross board: it is the leg under the front of this bay; a routed groove imitates the joint
  dBoard(g, a - xd - 2.7, low, DR, p, (xd + a) / 2, 0, zf + DR / 2);
  B(g, a - xd - 2.7, 0.3, 0.2, D3.dark(), (xd + a) / 2, TALL2.drawer - 0.15, zf + DR + 0.05);
  B(g, 12, 0.8, 0.8, D3.oak(), xm, low - 6.15, zf + DR + 0.4); // same teak pull on the fixed panel
  // B, C: upper box 108.5..H
  dBoard(g, T, H - up, CD, p, -a + T / 2, up, zc);
  dBoard(g, T, H - up, CD, p, a - T / 2, up, zc);
  dBoard(g, W - 2 * T, T, CD - BK, p, 0, up, zc + BK / 2);
  dBoard(g, W - 2 * T, T, CD - BK, p, 0, H - T, zc + BK / 2);
  dBoard(g, W - 2 * T, H - up - 2 * T, BK, p, 0, up + T, zb + BK / 2);
  dBoard(g, xr + a - T, T, CD - BK, p, (-a + T + xr) / 2, mid - T, zc + BK / 2); // fixed shelf on the door line
  const inn = { x0: -a + T, x1: xr, zb: zb + BK, zf };
  // drawings, the right-hand bay
  const xb = xd - 1.5;
  dBoard(g, T, mid - T - up - T, CD - BK, p, xb + 0.9, up + T, zc + BK / 2); // on the door joint (48.3 | 48.3)
  {
    const L0 = -a + T,
      m1 = (L0 + xb) / 2,
      m2 = (xb + T + xr) / 2,
      r = rng(17),
      blue = mat('#1f4f8f', { roughness: 0.6 }),
      paper = '#f1ede4';
    dBoard(g, T, mid - T - up - T, CD - BK, p, m1, up + T, zc + BK / 2);
    for (const y of [132, 154]) dShelf(g, inn, y, false, xb + T, xr); // right half: two loose shelves
    for (const [x0, x1] of [[L0, m1 - T / 2]]) {
      let x = x0 + 0.4; // drawing sets stand like books
      for (;;) {
        const th = Math.min(2 + Math.round(r() * 8) / 2, 6);
        if (x + th > x1 - 0.3) break;
        B(stuff, th, 60, 42, blue, x + th / 2, up + T, zf - 28, 0.3);
        if (th > 1) B(stuff, th - 0.8, 0.3, 40.6, paper, x + th / 2, up + T + 60, zf - 28);
        B(stuff, th - 0.7, 16, 0.2, paper, x + th / 2, up + T + 34, zf - 6.95);
        x += th + 0.3;
      }
    }
    B(stuff, 17, 30, 34, '#d8d2c4', (m1 + xb) / 2 + 0.45, up + T, zf - 22, 0.8);
    B(stuff, 15, 20, 28, '#b9ad97', (m1 + xb) / 2 + 0.45, up + T + 30, zf - 20, 0.8);
    for (const [y, w, c] of [
      [up + T, Math.min(36, xr - xb - 6), '#cfc7b6'],
      [132 + T, Math.min(30, xr - xb - 6), '#e8e2d4'],
      [154 + T, Math.min(34, xr - xb - 6), '#d8d2c4'],
    ])
      B(stuff, w, 15, 34, c, m2, y, zf - 22, 0.8);
  } // the other three bays: storage boxes (the rolls and most books moved down)
  dShelf(g, inn, 214, false, -a + T, xr); // C: little-used things and gifts
  for (const [x, y, c] of [
    [-a + 16, mid, '#d8d2c4'],
    [-a + 46, mid, '#e8e2d4'],
    [-a + 20, 214 + T, '#b5674a'],
  ])
    B(stuff, 26, 22, 30, c, x, y, -6, 1);
  // doors: two rows of two over the closed part
  for (const [y0, y1, part, t] of [
    [up, mid, 'B', '圖'],
    [mid, H, 'C', '頂'],
  ]) {
    dDoor(g, doors, -a, xd, y0, y1, zf, 'L', `高櫃${t}左`, { part, max: Math.PI / 2 }); // 90° stop: the tool wall's door opens in the same corner
    dDoor(g, doors, xd, a, y0, y1, zf, 'R', `高櫃${t}右`, { part });
  }

  // E: heavy run south of the tall cabinet
  const R = RUN,
    RW = RUN2.W,
    r1 = -a,
    r0 = r1 - RW,
    rm = (r0 + r1) / 2,
    rzf = zb + R.D - DR,
    rzc = (zb + rzf) / 2,
    hb = R.H - R.top;
  for (const x of [r0 + T / 2, r1 - T / 2]) dBoard(g, T, hb, R.D - DR, p, x, 0, rzc);
  dBoard(g, T, hb, R.D - DR - BK, p, rm, 0, rzc + BK / 2);
  dBoard(g, RW - 2 * T, hb, BK, p, rm, 0, zb + BK / 2);
  TB(g, RW, R.top, R.D + 1, oak, rm, hb, zb + (R.D + 1) / 2);
  const rail = mat('#6d7276', { roughness: 0.4 }),
    slot = mat('#2c2f31'),
    steel = mat('#9aa0a4', { roughness: 0.4, metalness: 0.1 });
  for (const [x0, x1, sh] of [
    [r0 + T, rm - T / 2, null],
    [rm + T / 2, r1 - T, 38],
  ]) {
    if (sh) {
      dBoard(g, x1 - x0 - 0.4, 2.5, R.D - DR - BK - 6, p, (x0 + x1) / 2, sh - 1.3, rzc + BK / 2); // 25 mm board shelf on pins
      dPins(g, x0, x1, sh - 1.3, [zb + BK + 6, rzf - 9]);
    }
  }
  {
    // movable upright in the left bay: slides into one of three U channels under the counter, two screw feet jack it tight
    const xl = r0 + T,
      bw = rm - T / 2 - xl,
      z0 = zb + BK + 1,
      z1 = rzf - 7,
      zm = (z0 + z1) / 2,
      alu = metalM(),
      at = 1; // which channel the board is drawn in: 0 parked at the side, 1 middle, 2 two thirds
    [xl + 1.3, xl + bw / 2, xl + (bw * 2) / 3].forEach((x, i) => {
      B(g, 2.4, 0.2, z1 - z0, alu, x, hb - 0.2, zm);
      for (const s of [-1, 1]) B(g, 0.2, 1.5, z1 - z0, alu, x + s * 1.1, hb - 1.7, zm);
      if (i !== at) return;
      dBoard(g, T, hb - 1.7, z1 - z0 - 1, p, x, 1.2, zm);
      for (const z of [z0 + 5, z1 - 6]) Cyl(g, 1.2, 1.5, 1.2, mat('#3a3d40'), x, 0, z, 12);
    });
  }
  {
    const xl = r0 + T,
      xr2 = rm + T / 2,
      blk = '#26282b',
      sy = 39.2; // what a plumber-electrician keeps
    for (const [dz, rr, c] of [
      [-11.5, 17, '#3a3d40'],
      [11.5, 17, '#3a3d40'],
      [0, 12, '#d9773a'],
    ]) {
      const d = Cyl(stuff, rr, rr, dz ? 1.6 : 21, c, 0, 0, 0, 28);
      d.rotation.x = Math.PI / 2;
      d.position.set(xl + 22, 17, rzc + dz);
    } // extension cable reel
    B(stuff, 6, 3, 3, blk, xl + 22, 34, rzc, 1);
    for (let i = 0; i < 7; i++)
      Cyl(
        stuff,
        i % 3 ? 2.1 : 2.8,
        i % 3 ? 2.1 : 2.8,
        62 + ((i * 5) % 16),
        i % 2 ? '#d9773a' : '#b9bcc0',
        xl + 48.5 + (i % 4) * 4.4,
        0,
        rzc - 5 + (i > 3 ? 9 : 0),
        12,
      ); // PVC pipe and conduit offcuts, standing
    B(stuff, 22, 36, 26, '#1f6f8b', xl + 76, 0, rzc, 2);
    B(stuff, 22.4, 1, 26.4, blk, xl + 76, 24, rzc);
    B(stuff, 10, 3, 3, blk, xl + 76, 36, rzc, 1); // rotary hammer in its case
    B(stuff, 44, 22, 24, '#c8423a', xr2 + 29, 0, rzc, 2);
    B(stuff, 44.4, 6, 24.4, blk, xr2 + 29, 22, rzc, 1.5);
    B(stuff, 16, 2.5, 3, '#8f9396', xr2 + 29, 28, rzc, 1); // tool box
    B(stuff, 28, 28, 26, '#e0b021', xr2 + 69, 0, rzc, 2);
    B(stuff, 20, 12, 0.4, blk, xr2 + 69, 10, rzc + 13.2);
    for (const dx of [-6, 6]) Cyl(stuff, 1.6, 1.6, 1, '#c8423a', xr2 + 69 + dx, 3, rzc + 13.2, 12).rotation.x = Math.PI / 2;
    B(stuff, 18, 3, 3, blk, xr2 + 69, 28, rzc, 1); // welding machine
    B(stuff, 38, 13, 27, '#2f5d5a', xr2 + 26, sy, rzc, 1.5);
    B(stuff, 36, 12, 26, '#1f6f8b', xr2 + 26, sy + 13, rzc, 1.5);
    B(stuff, 9, 2.5, 2.5, blk, xr2 + 26, sy + 25, rzc, 1); // drill and grinder cases on the shelf
    B(stuff, 30, 24, 26, '#b98a55', xr2 + 68, sy, rzc, 0.5);
    B(stuff, 16, 9, 0.3, '#f1ede4', xr2 + 68, sy + 8, rzc + 13.1);
    P(stuff, new THREE.TorusGeometry(9, 2, 8, 22), '#2f7d4f', xr2 + 68, sy + 26.2, rzc).rotation.x = Math.PI / 2;
  } // carton of fittings, a coil of hose
  const q4 = RW / 4;
  [
    [r0, r0 + q4, 'L'],
    [r0 + q4, rm, 'R'],
    [rm, rm + q4, 'L'],
    [rm + q4, r1, 'R'],
  ].forEach(([x0, x1, sd], i) => {
    const d = dDoor(g, doors, x0, x1, 0.5, hb - 0.5, rzf, sd, `重機器下櫃 ${i + 1}`, { part: 'E' }),
      w = x1 - x0 - DT.gap,
      cx = (d.s * w) / 2;
    B(d.pv, w, 2.5, 0.3, D3.dark(), cx, 0, DR + 0.05);
    for (let r = 0; r < 4; r++) B(d.pv, 14, 0.7, 0.3, D3.dark(), cx, 74 - 0.5 - r * 2.4, DR + 0.05);
  });
  // F: pegboard wall above the counter
  const px1 = r1 - (RUN2.fill - 0.5),
    px0 = px1 - PEG.W,
    pzc = zb + PEG.D / 2;
  dBoard(g, PEG.W - 2 * T, PEG.y1 - PEG.y0 - T, 1.2, pegBoardM(), (px0 + px1) / 2, PEG.y0, zb + 5.2);
  for (const x of [px0 + 0.9, px1 - 0.9]) dBoard(g, T, PEG.y1 - PEG.y0, PEG.D, p, x, PEG.y0, pzc);
  dBoard(g, PEG.W - 2 * T, T, PEG.D, p, (px0 + px1) / 2, PEG.y1 - T, pzc);
  {
    const q = new THREE.Group(),
      q2 = new THREE.Group();
    for (const o of [q, q2]) o.position.set((px0 + px1) / 2, 0, pzc);
    pegFit(q, dBoard);
    pegTools(q2);
    g.add(q);
    stuff.add(q2);
  } // steel uprights, shelves, tools: the same as in the house model
  {
    const pm = (px0 + px1) / 2,
      pzf = zb + PEG.D,
      w = pm - px0 - DT.gap,
      h = PEG.y1 - PEG.y0 - DT.gap,
      n = 22,
      bw = w / n; // one pair of hinged doors meeting in the middle, teak slats glued on each leaf
    for (const [x0, x1, sd, t] of [
      [px0, pm, 'L', '左'],
      [pm, px1, 'R', '右'],
    ]) {
      const d = dDoor(g, doors, x0, x1, PEG.y0, PEG.y1, pzf, sd, `工具牆格柵門${t}`, {
        part: 'F',
        max: sd === 'R' ? Math.PI / 2 : undefined,
      });
      d.leaf.material = mat('#8b7256');
      for (let i = 0; i < n; i++) TB(d.pv, bw - 0.9, h, 1.2, oak, d.s * bw * (i + 0.5), 0, DR + 0.6);
      const on = new THREE.Group();
      on.position.set((d.s * PEG.W) / 2, -(PEG.y0 + DT.gap / 2), DR - PEG.D / 2);
      (sd === 'R' ? d3PegPhotos : d3PegDecor)(on);
      on.userData.stuff = true;
      d.pv.add(on);
    }
  } // right leaf: photo grid
  TB(g, RUN2.fill - 0.5, PEG.y1 - R.H - 3, 1.5, mat('#8b7256'), r1 - 2.35, R.H + 2, zb + 1);
  TB(g, 3, PEG.y1 - R.H - 5, 1.5, oak, r1 - 2.35, R.H + 2, zb + 20);
  TB(g, RUN2.fill - 0.5, PEG.y1 - R.H - 3, 0.6, mat('#8b7256'), r1 - 2.35, R.H + 2, zb + 18.9);
  dBoard(g, RUN2.fill - 0.5, 1.8, 16.8, mat('#8b7256'), r1 - 2.35, PEG.y1 - 1 - 1.8, zb + 10.2); // closed strip: board behind the slat, cap on top
  {
    const q = new THREE.Group();
    q.position.set(a, 0, 0);
    q.rotation.y = Math.PI / 2;
    d3SideBoards(q);
    for (const c of q.children) if (!c.userData.board) c.userData.stuff = true; // what stands on the boards
    g.add(q);
  } // G: four floating teak boards on the side panel that faces the living room

  const cord = !!(world && world.cord);
  if (cord) d3ToolCord(g, stuff); // option: the peg is the maker's, the socket and cord are the owner's
  const f1 = v => +(+v).toFixed(1);
  const parts = [
    {
      key: 'A',
      name: '高櫃下段（新做左格＋實木鞋櫃）',
      dim: `${W} × ${up} × ${D}`,
      box: [-a, 0, zb, a, up, zf + DR],
      text: `左格（門朝玄關，內寬約 ${f1(gx1 - gx0)}、深 80）新做。門 ${f1(xd + a)} × ${TALL2.drawer}，上緣跟重機器下櫃檯面切齊；門上一個抽屜（面板 ${f1(xd + a)} × ${low - TALL2.drawer}，內高約 ${low - TALL2.drawer - 5}、深 50）。門內一片層板在離地 67。下面 3 cm 內縮踢腳加底板。右格（內寬約 ${f1(a - xd - 0.9)}）嵌業主既有的實木鞋櫃（平台 82、本體 77 × 深 46.5，從北側推進去，開口高 106），這格沒有底板${oldWoodFront() > a + 0.05 ? `；鞋櫃靠到中間立板，前面凸出高櫃北面約 ${f1(oldWoodFront() - a)} cm` : ''}。正面右邊一整片固定板（${f1(a - xd - 2.7)} × ${low}，18 mm），銑溝、裝把手，看起來跟左邊的門＋抽屜一樣；它是這一格前面的「腳」，要落地並鎖進橫板和中間立板，不能只是貼上去的薄面板。`,
    },
    {
      key: 'B',
      name: '高櫃上段',
      dim: `${f1(W - 2 * T)} × ${mid - up - 2 * T} × 80 內`,
      box: [-a, up, zb, a, mid, zf + DR],
      text: `中間一片立板（對齊門縫）分成左右兩半，高 ${mid - up - 2 * T}。左半再用一片立板分成兩格（各約 ${f1((xd - 1.5 + a - T - T) / 2)} 寬）。右半（約 ${f1(xr - xd + 0.6 - T)} 寬）兩片活動層板，層板粒 3.2 cm 一段可調。`,
    },
    {
      key: 'C',
      name: '高櫃頂段',
      dim: `${f1(W - 2 * T)} × ${H - mid - 2} × 80 內`,
      box: [-a, mid, zb, a, H, zf + DR],
      text: '一片活動層板。北側（朝客廳）是一整片側板，外面鎖四片柚木層板（見下面）。',
    },
    {
      key: 'E',
      name: '重機器下櫃',
      dim: `${RW} × ${R.H} × ${R.D}`,
      box: [r0, 0, zb, r1, R.H, rzf + DR],
      text: `放重機器：落地、沒有踢腳板和底板，機器直接推進去放在地磚上。兩格，每格可放一片 25 mm 厚活動層板（層板粒 3.2 cm 一段可調），放高的機器時拿掉。左格一片可移動的直立隔板（18 mm，高約 ${R.H - 6}、深約 39）：檯面底下三條鋁 U 槽（靠左側板、正中間、三分之二處），隔板推進槽裡，下面兩支調整腳頂緊地板固定。四扇門兩兩對開，下緣黑色橫帶到 3 cm。上面 4.5 cm 柚木檯面。`,
    },
    {
      key: 'F',
      name: '工具牆（洞洞板＋層板）＋格柵對開門 2 片',
      dim: `${f1(PEG.W)} × ${PEG.y1 - PEG.y0} × ${PEG.D}`,
      box: [px0, PEG.y0, zb, px1, PEG.y1, zb + PEG.D],
      text: `在不開的窗戶前面。背面洞洞板，中間一片立板從檯面到頂，分成兩格（各約 ${Math.round(PEG.W / 2 - 3)}）。每格四層層板，深 24：下面兩層（離地 112、150）固定鎖死，底下加短立板撐在中間（檯面到 112 兩格都有；112 到 150 左格有），放較重的工具，每小格 20 公斤以內；上面兩層（182、210）活動，層板粒 3.2 cm 一段可調，每片 15 公斤以內。前面對開門 2 片（各 ${f1(PEG.W / 2)} × ${PEG.y1 - PEG.y0}），正面貼柚木直條格柵，反彈器，每片連格柵約 20 公斤。高櫃旁約 5 cm 收邊。`,
    },
    {
      key: 'G',
      name: '高櫃側面柚木層板 4 片',
      dim: '長 50／46／40／70 × 深 15 × 厚 5',
      box: [a, 122, -42.5, a + 15, H, 42.5],
      text: '鎖在朝客廳那片側板外面，離地 218／186／165／122，左右錯開。空心盒＋隱藏支架，支架從櫃內穿過側板鎖。靠走道的轉角留 14 cm 不裝板。',
    },
  ];
  if (cord)
    parts.push({
      key: 'K',
      name: '延長線線孔＋柚木掛線柱（選項）',
      dim: '線孔約 φ2 cm・掛線柱 φ3 × 4',
      box: [r0 - 4, 30, zb, xd + 8, 108, 10],
      text: `插座盒和電線業主自備；請預留線孔：重機器下櫃南端側板（離地 ${CORD.y}、離正面約 12）、下櫃中立板和北端側板、高櫃南側板（離地 ${CORD.top}，靠牆）、施工圖那格抽屜底板的靠牆後角切角、實木鞋櫃那格的隔板（離地 ${CORD.exit}，靠牆）。隔板朝實木鞋櫃那面離地 ${CORD.peg}、離牆 8.5 鎖一支柚木掛線柱（φ3 × 4，前端擋片 φ5）。`,
    });
  const dims = [
    [[r0, H, zf + DR + 2], [a, H, zf + DR + 2], [0, 26, 0], `總寬 ${(a - r0).toFixed(1)}`],
    [[r0, H, zf + DR + 2], [r1, H, zf + DR + 2], [0, 11, 0], `${RW}`],
    [[-a, H, zf + DR + 2], [a, H, zf + DR + 2], [0, 11, 0], `${W}`],
    [[a, 0, zf + DR + 2], [a, H, zf + DR + 2], [34, 0, 0], `總高 ${H}`],
    [[a, 0, zf + DR + 2], [a, up, zf + DR + 2], [14, 0, 0], `${up}`],
    [[a, up, zf + DR + 2], [a, mid, zf + DR + 2], [14, 0, 0], `${mid - up}`],
    [[a, mid, zf + DR + 2], [a, H, zf + DR + 2], [14, 0, 0], `${H - mid}`],
    [[r0, 0, rzf + DR + 2], [r0, R.H, rzf + DR + 2], [-14, 0, 0], `${R.H}`],
    [[a, H, zb], [a, H, zf + DR], [8, 8, 0], `深 ${D}`],
    [[r0, R.H, zb], [r0, R.H, rzf + DR], [-8, 6, 0], `深 ${R.D}`],
    [[px0, PEG.y1, zb], [px0, PEG.y1, zb + PEG.D], [-8, 8, 0], `深 ${PEG.D}`],
  ];
  return { group: g, stuff, doors, parts, dims, center: [(r0 + a) / 2, 125, 0], span: a - r0, wallZ: zb - 0.1 };
}
