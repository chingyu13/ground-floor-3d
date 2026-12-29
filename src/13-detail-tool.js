function toolWallDetail() {
  const g = new THREE.Group(),
    stuff = new THREE.Group(),
    side = new THREE.Group(),
    things = new THREE.Group(),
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
    xr = a - SIDE_IN.d - T, // the side niche narrows the upper box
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
  const tip = new THREE.Group();
  for (const x of [-a + 12, a - 12]) dLBracket(tip, x, H + 0.4, zb, 6, 6, 3); // anti-tip brackets on top
  tip.traverse(o => (o.userData.latch = true)); // not on the 施工圖: they would make it 253.4 high
  g.add(tip);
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
    oldWoodCabinet(q, undefined, undefined, undefined, undefined, 'page');
    q.userData.owned = '舊實木鞋櫃（業主既有櫃子）';
    q.userData.plName = '舊實木鞋櫃預留區'; // 施工圖: written down the space it slides into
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
  const uw = xr + a - T,
    ux = (xr - a + T) / 2;
  dBoard(g, uw, T, CD - BK, p, ux, up, zc + BK / 2);
  dBoard(g, uw, T, CD - BK, p, ux, H - T, zc + BK / 2);
  dBoard(g, uw, H - up - 2 * T, BK, p, ux, up + T, zb + BK / 2);
  dBoard(g, xr + a - T, T, CD - BK, p, (-a + T + xr) / 2, mid - T, zc + BK / 2); // fixed shelf on the door line
  const inn = { x0: -a + T, x1: xr, zb: zb + BK, zf };
  // drawings, the right-hand bay
  const xb = xd - T / 2;
  dBoard(g, T, H - T - mid, CD - BK, p, xb + 0.9, mid, zc + BK / 2); // the right doors hinge on the middle upright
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
  dShelf(g, inn, 214, false, -a + T, xb);
  dShelf(g, inn, 214, false, xb + T, xr); // C: little-used things and gifts
  for (const [x, y, c] of [
    [-a + 16, mid, '#d8d2c4'],
    [(xb + T + xr) / 2, mid, '#e8e2d4'],
    [-a + 20, 214 + T, '#b5674a'],
  ])
    B(stuff, x > 0 ? 19 : 26, 22, 30, c, x, y, -6, 1);
  // doors: two rows of two over the closed part
  for (const [y0, y1, part, t] of [
    [up, mid, 'B', '圖'],
    [mid, H, 'C', '頂'],
  ]) {
    dDoor(g, doors, -a, xd, y0, y1, zf, 'L', `高櫃${t}左`, { part, max: Math.PI / 2 }); // drawn to 90°: the tool wall's door opens in the same corner
    dDoor(g, doors, xd, a, y0, y1, zf, 'L', `高櫃${t}右`, { part, half: true, latchIn: 25, max: Math.PI / 2 });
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
      const xc = (x0 + x1) / 2,
        G = notchShelf(g, x1 - x0 - 0.4, R.D - DR - BK - 6, p, xc, sh - 1.3, rzc + BK / 2); // 25 mm board shelf on pins, round the short upright
      G.userData.shelf = '活';
      G.add(new THREE.LineSegments(new THREE.EdgesGeometry(G.geometry), edgeMat));
      dBoard(g, T, hb, RUN_MID.d, p, xc, 0, zb + BK + RUN_MID.d / 2);
      dPins(g, xc + T / 2, xc - T / 2, sh - 1.3, [zb + BK + 5, zb + BK + 12]);
      B(g, 4, 0.3, 3, steel, xc + T / 2 + 2, 0, zb + BK + RUN_MID.d - 2.5); // L bracket to the floor at its front foot
      B(g, 0.3, 4, 3, steel, xc + T / 2 + 0.15, 0, zb + BK + RUN_MID.d - 2.5);
      dPins(g, x0, x1, sh - 1.3, [zb + BK + 6, rzf - 9]);
    }
  }
  {
    // fixed upright in the middle of the left bay, 30 deep from the back panel, up to the counter; the front stays open (owner 2026-12-24)
    const x = (r0 + rm + T / 2) / 2,
      z1 = zb + BK + 30;
    dBoard(g, T, hb, 30, p, x, 0, zb + BK + 15);
    B(g, 4, 0.3, 3, steel, x + T / 2 + 2, 0, z1 - 2.5); // L bracket to the floor at its front foot
    B(g, 0.3, 4, 3, steel, x + T / 2 + 0.15, 0, z1 - 2.5);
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
    const zr = zb + 29; // in front of the short upright
    B(stuff, 44, 22, 24, '#c8423a', xr2 + 29, 0, zr, 2);
    B(stuff, 44.4, 6, 24.4, blk, xr2 + 29, 22, zr, 1.5);
    B(stuff, 16, 2.5, 3, '#8f9396', xr2 + 29, 28, zr, 1); // tool box
    B(stuff, 28, 28, 26, '#e0b021', xr2 + 69, 0, rzc, 2);
    B(stuff, 20, 12, 0.4, blk, xr2 + 69, 10, rzc + 13.2);
    for (const dx of [-6, 6]) Cyl(stuff, 1.6, 1.6, 1, '#c8423a', xr2 + 69 + dx, 3, rzc + 13.2, 12).rotation.x = Math.PI / 2;
    B(stuff, 18, 3, 3, blk, xr2 + 69, 28, rzc, 1); // welding machine
    B(stuff, 38, 13, 27, '#2f5d5a', xr2 + 21.5, sy, rzc, 1.5);
    B(stuff, 36, 12, 26, '#1f6f8b', xr2 + 21.5, sy + 13, rzc, 1.5);
    B(stuff, 9, 2.5, 2.5, blk, xr2 + 21.5, sy + 25, rzc, 1); // drill and grinder cases on the shelf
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
    dDoor(g, doors, x0, x1, 2, hb - 0.5, rzf, sd, `重機器下櫃 ${i + 1}`, { part: 'E', max: i > 2 ? Math.PI / 2 : undefined, tuck: i > 2 }); // plain, 2 cm off the floor for air
  });
  // F: tool wall above the counter, plain back panel
  const px1 = r1,
    px0 = r0,
    pzc = zb + PEG.D / 2;
  const form = PEG_FORMS[pegDoor];
  let slider = null;
  {
    const m = (px0 + px1) / 2,
      q = new THREE.Group(),
      q2 = new THREE.Group();
    for (const o of [q, q2]) o.position.set(m, 0, pzc);
    form.fit(q, dBoard);
    form.stuff(q2);
    g.add(q);
    stuff.add(q2);
    const pzf = zb + PEG.D - DR;
    form.doors().forEach(([x0, x1, y0, y1, sd, pull, hollow, edge], i) => {
      const d = dDoor(g, doors, m + x0, m + x1, y0, y1, pzf, sd, `工具牆小門 ${i + 1}`, {
        part: 'F',
        handle: true,
        max: Math.PI / 2,
        tuck: !!edge,
        half: !!edge && i < 2, // both hang on the upright between them
      });
      d.leaf.material = oak;
      if (edge) {
        d.leaf.visible = false;
        d.leaf.userData.hollow = true;
        d.grab = pegEdgeDoor(d.pv, edge, sd, (d.s * (x1 - x0 - 0.3)) / 2, 0, x1 - x0 - 0.3, y1 - y0 - 0.3, -DR);
        for (const o of d.grab) o.userData.door = d;
      }
      if (hollow) {
        d.leaf.visible = false;
        d.leaf.userData.hollow = true; // still takes the click
        d.grab = pegHollow(d.pv, hollow, (d.s * (x1 - x0 - 0.3)) / 2, 0, x1 - x0 - 0.3, y1 - y0 - 0.3, 0, y0 + 0.15);
        for (const o of d.grab) o.userData.door = d;
      }
      if (pull) B(d.pv, 1, PEG_PULL.h, PEG_PULL.d, oak, d.s * (x1 - x0 - 4.15), PEG_PULL.y - y0 - 0.15, DR + PEG_PULL.d / 2);
    });
    if (form.slider) {
      const pv = new THREE.Group();
      pv.position.set(m, 0, pzc);
      g.add(pv);
      const bars = pegSlider(pv);
      slider = {
        pv,
        leaf: bars[0],
        grab: bars.slice(1),
        s: 0,
        angle: 0,
        target: 0,
        slideX: pegSlide(),
        x0: m,
        label: '工具牆格柵小滑門',
        hinges: 0,
        part: 'F',
      };
      for (const o of bars) o.userData.door = slider;
      doors.push(slider);
    }
    form.drawers().forEach(([x0, x1, y0, y1, inset = 0], i) => {
      const d = dDrawer(g, doors, m + x0, m + x1, y0, y1, pzf - inset, 26 - (inset && 2), `工具牆小抽屜 ${i + 1}`, {
        part: 'F',
        pull: null,
        inner: inset ? [m + x0, m + x1] : [m + x0 + T, m + x1 - T / 2],
      });
      const rec = d || doors[doors.length - 1];
      rec.after = slider; // the panel moves away first
    });
  }
  {
    const q = side;
    q.position.set(a, 0, 0);
    q.rotation.y = Math.PI / 2;
    things.userData.stuff = true;
    d3SideNiche(q, dBoard);
    d3SideNicheThings(things);
    q.add(things);
    g.add(q);
  } // G: the display niche in the side that faces the living room

  const f1 = v => +(+v).toFixed(1);
  const parts = [
    {
      key: 'A',
      name: '高櫃下段（新做左格＋實木鞋櫃）',
      dim: `${W} × ${up} × ${D}`,
      box: [-a, 0, zb, a, up, zf + DR],
      text: `左格新做：門 ${f1(xd + a)} × ${TALL2.drawer}、上面一個抽屜（面板高 ${low - TALL2.drawer}、深 50），層板離地 67，踢腳 3。右格放業主的舊鞋櫃：沒有底板和北側板，開口高 ${low}；正面是落地固定板 ${f1(a - xd - 2.7)} × ${low}，做成跟左邊一樣的假門，要鎖進橫板和中間立板。`,
    },
    {
      key: 'B',
      name: '高櫃上段',
      dim: `${f1(W - 2 * T)} × ${mid - up - 2 * T} × 80 內`,
      box: [-a, up, zb, a, mid, zf + DR],
      text: `中間立板對齊門縫。左半再分兩格（各約 ${f1((xd - 1.5 + a - T - T) / 2)}），右半兩片活動層板。`,
    },
    {
      key: 'C',
      name: '高櫃頂段',
      dim: `${f1(W - 2 * T)} × ${H - mid - 2} × 80 內`,
      box: [-a, mid, zb, a, H, zf + DR],
      text: '一片活動層板。',
    },
    {
      key: 'E',
      name: '重機器下櫃',
      dim: `${RW} × ${R.H} × ${R.D}`,
      box: [r0, 0, zb, r1, R.H, rzf + DR],
      text: `沒有底板和踢腳，機器直接推進去。兩格，中間各一片固定立板（高 ${f1(hb)}，靠背板）：左格深 30，右格深 ${RUN_MID.d}，前端用 L 鐵件鎖地。右格一片 25 mm 活動層板，後緣中間開ㄩ形缺口 ${RUN_MID.w} × ${RUN_MID.nd} 卡住立板，也架在立板上。左格不做層板。四扇平板門，下緣離地 2。木紋檯面 5 厚。`,
    },
    {
      key: 'F',
      name: `工具牆（${form.name}）`,
      dim: `${f1(PEG.W)} × ${PEG.y1 - PEG.y0} × ${PEG.D}`,
      box: [px0, PEG.y0, zb, px1, PEG.y1, zb + PEG.D],
      text: `在鐵窗前面，用背板蓋住，核桃木。${form.text()}`,
    },
    {
      key: 'G',
      name: '高櫃側面內縮展示格',
      dim: `${f1(SIDE_IN.x1 - SIDE_IN.x0)} × ${f1(SIDE_IN.y1 - SIDE_IN.y0)} × ${SIDE_IN.d} 內`,
      box: [a - SIDE_IN.d - T, up, -SIDE_IN.x1 - T, a, H, -SIDE_IN.x0 + T],
      text: `縮進高櫃裡，不凸出來。外框、背板、層板都是核桃木 18 mm，做滿高櫃上段整個側面。兩片錯開的橫板（頂離地 ${SIDE_IN.boards.join('、')}），兩片直立板把橫板的一端往下接，像階梯。上緣和每片橫板下面藏線燈。背板就是櫃子的側板。高櫃右邊兩扇門的鉸鏈鎖在正中間的立板（半蓋），往左開。櫃內右半淨寬剩約 ${f1(xr - xb - T)}。`,
    },
  ];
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
  return {
    group: g,
    side: { group: side, stuff: things, cap: '高櫃側面展示格（從客廳看）' },
    stuff,
    doors,
    parts,
    dims,
    center: [(r0 + a) / 2, 125, 0],
    span: a - r0,
    wallZ: zb - 0.1,
  };
}
