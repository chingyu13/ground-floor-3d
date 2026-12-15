function tvWallDetail(D = 35, opt = {}) {
  // opt.round: the floating cabinet's south end rounded by that radius (#tv_ver2); opt.front: its door front, fixed
  const g = new THREE.Group(),
    stuff = new THREE.Group(),
    doors = [],
    zb = -D / 2,
    zf = D / 2 - DT.DR,
    oak = D3.oak();
  const k = TVW.mid,
    b = 199.5,
    t0 = b - k.tall,
    c0 = t0 - k.disp,
    a = k.a,
    RC = opt.round || 0,
    aE = a + RC, // the floating cabinet's boxes start after the round end
    lo = TVL.low,
    hi = TVL.top,
    H = TVL.H,
    mA = (t0 + b) / 2,
    mE = (aE + c0) / 2,
    NT = [20, 25, zb + 4 + DT.BK, zb + 9 + DT.BK]; // cable notch at the back corner of the tall cabinet's uprights; the floating cabinet's wires run in the channel behind it (owner 2026-12-11)
  let CAV = 4; // back panels of B and E stand 4 off the wall: one channel for cables and warm air
  const piano = !!(world && world.pianoAt === 'divider'),
    fst = opt.front || (world && world.tvFront) || DEF3.tvFront,
    p = D3.paint(),
    vent = (x, y, z, w, d) => {
      B(g, w, 0.25, d, metalM(), x, y, z);
      for (let i = 0; i < Math.floor(w / 2.5); i++) B(g, 1, 0.4, d - 1.5, holeM(), x - w / 2 + 1.5 + i * 2.5, y, z); // a hair above the plate so they always show
    }, // aluminium louver, slats across
    cavity = (x0, x1, y0, y1) => {
      for (const x of [x0 + DT.T / 2, x1 - DT.T / 2]) dBoard(g, DT.T, y1 - y0, CAV, p, x, y0, zb + CAV / 2);
      dBoard(g, x1 - x0 - 2 * DT.T, DT.T, CAV + DT.BK, p, (x0 + x1) / 2, y0, zb + (CAV + DT.BK) / 2);
    }; // sides and bottom run on to the wall
  B(g, b - c0, 8, D - 6, D3.dark(), (b + c0) / 2, 0, -3); // recessed plinth under the tall part

  // A: tall cupboard body
  const A = dCarcass(g, t0, b, 8, hi, zb, zf, undefined, { L: NT, R: NT });
  const T = DT.T,
    pL = mA - T / 2,
    pR = mA + T / 2;
  dShelf(g, A, lo - T, true);
  dPartition(g, A, mA, A.y0, lo - T, piano ? [A.y0 + 4, lo - T - 4, A.zb + 6.5, A.zf - 8] : NT); // centre panel under the files
  dPartition(g, A, mA, lo, lo + 33);
  for (const [x0, x1] of [
    [A.x0, pL],
    [pR, A.x1],
  ])
    dShelf(g, A, 49, false, x0, x1);
  dShelf(g, A, lo + 33, true);
  for (const y of [lo + 66, lo + 99]) dShelf(g, A, y, false);
  dDoor(g, doors, t0, mA, 8, lo, zf, 'L', '高櫃左下', { part: 'A' });
  dDoor(g, doors, mA, b, 8, lo, zf, 'R', '高櫃右下', { part: 'A', fixed: piano });
  dDoor(g, doors, t0, mA, lo, hi, zf, 'L', '高櫃左上', { part: 'A' });
  dDoor(g, doors, mA, b, lo, hi, zf, 'R', '高櫃右上', { part: 'A' });
  // B: low cupboard under the display cells
  const Bx = dCarcass(g, c0, t0, 8, lo, zb + CAV, zf, undefined, { R: NT });
  B(g, 5, 5, 0.3, holeM(), t0 - DT.T - 4, NT[0], zb + CAV + 0.2); // cable hole through B's back panel into the channel: from here on the wires run behind the back panels (owner 2026-12-11)
  cavity(c0, t0, 8, lo);
  dShelf(g, Bx, 49, false);
  B(g, 2 * DT.T + 0.4, 10, 3, holeM(), c0, 22, zb + 2); // B and E share the channel: an opening through both sides
  B(g, 16, 12, 0.3, holeM(), t0 + 11 - NORTH3, 27.5, zb + 1); // access in the tall cabinet's back panel, centred on the weak-current box on the wall (30 to 37)
  B(g, 17 - NORTH3 - T, 8, 0.3, holeM(), (t0 + T + t0 + 17 - NORTH3) / 2, lo + 25, zb + 1); // corner notch (two cuts) in the back panel, from the side panel to past the box, right under the fixed shelf: old outlet 3's box (114 to 122) only feeds wires, no plate (owner 2026-12-11)
  dDoor(g, doors, c0, t0, 8, lo, zf, 'L', '展示格下門', { part: 'B' });
  // C: open teak display cells lo..hi
  TB(g, 2, hi - lo, D, oak, t0 - 1, lo, 0);
  TB(g, t0 - 2 - c0, hi - lo, 1.5, oak, (c0 + t0 - 2) / 2, lo, zb + 0.75);
  for (let i = 0; i < 4; i++) {
    const y = lo + i * TVL.pitch;
    if (i) TB(g, t0 - 2 - c0, 2, D - 1.5, oak, (c0 + t0 - 2) / 2, y, 0.75);
    else TB(g, t0 - 2 - c0, 2, D - 1.5, oak, (c0 + t0 - 2) / 2, y, 0.75);
    decorTvCell(stuff, i, c0 + 3, t0 - 3, y + 2);
    if (i === 2) wifiRouter(stuff, (c0 + t0) / 2, y + 2, 0);
  }
  // D: top box hi..253 over A and C
  const Dx = dCarcass(g, c0, b, hi, H, zb, zf);
  dPartition(g, Dx, t0);
  dDoor(g, doors, c0, t0, hi, H, zf, 'L', '頂箱左', { part: 'D' });
  dDoor(g, doors, t0, mA, hi, H, zf, 'L', '頂箱中', { part: 'D' });
  dDoor(g, doors, mA, b, hi, H, zf, 'R', '頂箱右', { part: 'D' });
  // E: floating cabinet
  const BKE = opt.wall ? DT.T : DT.BK, // #tv_ver2: the seller's boards are all 18 mm, back panels and the top too
    CH = opt.wall ? DT.T : 3,
    TOP = 45 + CH;
  if (opt.wall) CAV = 5; // #tv_ver2: the seller sets the off-wall panel in 5 (owner 2026-12-14)
  const E = dCarcass(g, aE, c0, 18, 45, zb + CAV, zf),
    q = (c0 - aE) / 4;
  if (opt.wall) E.zb = zb + CAV + BKE;
  cavity(aE, c0, 18, 45);
  const WL = !!opt.wall, // #tv_ver2: only bays 2 and 3 keep the channel; bays 1 and 4 run back to the wall (owner 2026-12-14)
    CT = 28.8, // the channel's lid: the off-wall panel is 9 high (owner 2026-12-14)
    RW = 25; // top of the cable raceway along the wall at the bottom of bay 4 (to the tall cabinet, network on to the printer)
  if (WL) {
    const T = DT.T,
      BK = BKE,
      h = 27 - 2 * T;
    const old = g.children.find(o => {
      const gp = o.isMesh && o.geometry.parameters; // the one-piece back panel that dCarcass made
      return (
        gp &&
        Math.abs(gp.width - (4 * q - 2 * T)) < 0.01 &&
        Math.abs(gp.depth - DT.BK) < 0.01 &&
        Math.abs(o.position.z - (zb + CAV + DT.BK / 2)) < 0.01
      );
    });
    g.remove(old);
    dBoard(g, 2 * q, CT - E.y0, BK, p, mE, E.y0, zb + CAV + BK / 2); // bays 2 and 3: the channel only behind the lower tier
    dBoard(g, 2 * q - T, BK, CAV + BK, p, mE, CT, zb + (CAV + BK) / 2); // its lid
    dBoard(g, 2 * q - T, E.y1 - CT - BK, BK, p, mE, CT + BK, zb + BK / 2); // upper tier: back panel on the wall
    dBoard(g, T, E.y1 - CT - BK, CAV, p, mE, CT + BK, zb + BK + CAV / 2);
    dBoard(g, 2 * q - T, T, CAV, p, mE, 45 - T, zb + CAV / 2);
    for (const s of [-1, 1]) {
      const x = mE + s * 1.5 * q + (s * T) / 4,
        w = q - T / 2 - T;
      dBoard(g, w, h, BK, p, x, E.y0, zb + BK / 2); // back panel on the wall
      dBoard(g, w, T, CAV, p, x, 45 - T, zb + CAV / 2); // top carried back
      dBoard(g, T, s > 0 ? E.y1 - RW : h, CAV + BK, p, mE + s * q, s > 0 ? RW : E.y0, zb + (CAV + BK) / 2); // the channel's end; open below RW on the tall cabinet's side
    }
    const xr = mE + 1.5 * q,
      wr = q - T; // raceway in bay 4: a small boxed corner at the bottom back
    dBoard(g, wr, RW - E.y0, BK, p, xr, E.y0, zb + CAV + BK / 2);
    dBoard(g, wr, BK, CAV + BK, p, xr, RW, zb + (CAV + BK) / 2);
    B(g, 0.3, RW - E.y0 - 1, CAV - 0.6, holeM(), c0 - T - 0.1, E.y0 + 0.5, zb + CAV / 2); // its mouth into the channel behind the display cupboard
  }
  for (const x of [aE + q, mE, mE + q]) dPartition(g, E, x, E.y0, E.y1);
  const SY = 30.6; // #tv_ver2: a loose shelf in every bay, two equal tiers (owner 2026-12-14)
  if (opt.shelf)
    for (let i = 0; i < 4; i++)
      dShelf(
        g,
        WL ? { ...E, zb: i === 0 || i === 3 ? zb + BKE : E.zb + 1 } : E, // middle shelves 1 short at the back: cords drop to the outlets
        SY,
        false,
        i ? aE + i * q + DT.T / 2 : E.x0,
        i < 3 ? aE + (i + 1) * q - DT.T / 2 : E.x1,
      ); // four bays, a fixed partition behind every door seam (owner 2026-12-08)
  for (const [x0, x1, s, n] of [
    [aE, aE + q, 'L', '矮櫃 1'],
    [aE + q, mE, 'L', '矮櫃 2'],
    [mE, mE + q, 'R', '矮櫃 3'],
    [mE + q, c0, 'R', '矮櫃 4'],
  ]) {
    const d = dDoor(g, doors, x0, x1, 18, 45, zf, s, n, { part: 'E', ...(fst === 'scoop' && /[23]$/.test(n) ? { latchY: [] } : {}) }), // a scooped door is pulled by its top edge: no push latch
      dw = d.s * (x1 - x0 - DT.gap); // the chosen front (setTvFront), drawn on the leaf; all four alike (owner 2026-12-11), slots by each free edge
    if (fst === 'scoop') {
      const gp = d.leaf.geometry.parameters; // doors 2 and 3: the top edge dips toward the middle seam (air, and a finger pull)
      if (/[23]$/.test(n)) d.leaf.geometry = tvScoopLeaf(gp.width, gp.height, gp.depth, n.endsWith('2') ? 1 : -1);
    } else if (!tvFace(d.pv, Math.min(0, dw), Math.max(0, dw), 0, 45 - 18 - DT.gap, DT.DR, fst, dw, false)) d.leaf.visible = false;
  }
  TB(g, c0 - aE, CH, D, oak, mE, 45, 0);
  if (RC) {
    tvCap(g, a, aE, zb, D / 2, RC, 27, p, 18); // the round end: closed, no outlet on it (seller 2026-12-14)
    tvCap(g, a, aE, zb, D / 2, RC, CH, oak, 45);
  }
  for (const x of WL ? [] : [aE + 6, c0 - 6]) B(g, 5, 5, 3, metalM(), x, 45 - DT.T - 5, zb + 1.5); // hanging brackets into the wall, in the channel
  // bays 2 and 3 (the machines): louver in the bottom, a cable hole at the top of the back panel, slot over the channel at the counter's back edge
  for (const x of [mE - q / 2, mE + q / 2]) {
    for (const y of [17.7, E.y0 - 0.25]) vent(x, y, 0, 30, 10); // louver through the bottom board, seen from below and from inside
  }
  for (const s of [-1, 1]) B(g, 8, 4, BKE + 0.4, holeM(), mE + s * 10, fst === 'scoop' ? 22.3 : 38.5, E.zb - BKE / 2); // through the panel: seen from behind too // small cable hole at the top of each back panel, by the middle partition (owner 2026-12-09)
  for (const s of WL ? [] : [-1, 1]) {
    const e = k.tv + s * 50;
    vent((k.tv + s * 3 + e) / 2, 48.05, zb + CAV / 2, Math.abs(e - k.tv) - 3, 3);
  } // one long slot in the counter over the channel, a perforated plate each side (owner 2026-12-09)
  if (!WL) B(g, 6, 0.4, 3, holeM(), k.tv, 47.95, zb + CAV / 2); // gap left open between the plates: cords drop into the channel
  B(g, 8, 8, 0.6, '#f4f4f2', k.tv - (WL ? 8 : 25), WL ? 20.3 : 30, zb + 0.3); // HDMI box at the foot of the conduit from behind the TV
  // owner's outlets (2026-12-08): channel behind the left bay, south side panel, display cell 3, side of B over the counter
  const outlet = (...a) => dOutlet(g, ...a);
  outlet('16', mE + q / 2, opt.shelf ? 20.8 : 30, E.zb); // bay 3 gets one too: modem, switch, recorder (owner 2026-12-09)
  outlet('7', mE - q / 2, opt.shelf ? 20.8 : 30, E.zb); // centred in the bay, above the machines // on bay 2's back panel, inside the cabinet (owner 2026-12-09); wall box behind it in the channel
  for (const s of [-1, 1]) B(g, 10, 6, 3.2, '#8d9296', mE + (s * q) / 2, (opt.shelf ? 20.8 : 30) + 0.5, E.zb - BKE - 1.6); // their boxes on the back of the panel, in the channel
  B(g, 3, DT.T + 0.2, 2.5, holeM(), a + 80, 17.9, E.zb + 1.25); // cord hole in bay 2's bottom beside it: the dock's cord drops to the floor
  B(stuff, 16, 10, 6, '#2b2d31', a + 70, 0, zb + 3); // robot vacuum dock against the wall
  if (!RC) outlet('8', a, 30, zb + 16.5, -Math.PI / 2); // floating cabinet's south side panel (owner 2026-12-09)
  {
    const o = new THREE.Group(); // outlet 9: fan switch and one socket as two small black modules, tucked up at the back of the side panel (owner 2026-12-09)
    o.position.set(t0 - 2, lo + 2 * TVL.pitch - 8, zb + 7.5);
    o.rotation.y = -Math.PI / 2;
    g.add(o);
    B(o, 6.8, 4.8, 0.4, '#1f2022', 0, 0, 0.2).userData.outlet = '9';
    for (const sx of [-1.7, 1.7]) B(o, 2.4, 4, 0.2, '#303236', sx, 0.4, 0.45);
    const o12 = new THREE.Group(); // outlet 12: same side panel as 9, bottom cell, box inside the tall cabinet (owner 2026-12-11)
    o12.position.set(t0 - 2, lo + 4, zb + 7.5);
    o12.rotation.y = -Math.PI / 2;
    g.add(o12);
    B(o12, 3, 4.8, 0.4, '#1f2022', 0, 0, 0.2).userData.outlet = '12';
    const o15 = new THREE.Group(); // outlet 15: the same again one cell up, for the Wi-Fi unit (owner 2026-12-11)
    o15.position.set(t0 - 2, lo + 2 * TVL.pitch + 4, zb + 7.5);
    o15.rotation.y = -Math.PI / 2;
    g.add(o15);
    B(o15, 3, 4.8, 0.4, '#1f2022', 0, 0, 0.2).userData.outlet = '15';
  }
  outlet('11', c0, 53, zb + 16.5, -Math.PI / 2); // on B's south side over the counter, box inside B
  const wallBox = (n, x, y, up, h = 7) => {
    const o = B(g, 12, h, 0.2, '#f4f4f2', x, y, zb + 0.1);
    o.userData.wallBox = [n, up];
    o.visible = false;
  }; // boxes already in the wall, drawn on the 施工圖 only
  for (const [x, w] of [
    [t0 - DT.T - 4, 5],
    [t0, 3],
    [mA, 3],
    [b - DT.T / 2, 3],
  ]) {
    const o = B(g, w, NT[1] - NT[0], NT[3] - NT[2], '#c2412d', x, NT[0], (NT[2] + NT[3]) / 2);
    o.userData.cableNotch = true;
    o.visible = false;
  } // the cable notches, marked on the 內配 drawing only
  wallBox('牆上原插座 3 出線盒', t0 + 11 - NORTH3, 114, 0, 8); // taped 2026-12-09; the wall boxes stay when the cabinet moves north
  wallBox('牆上弱電出線盒（光纖、電視線）', t0 + 11 - NORTH3, 30, 1);
  outlet('10', b, 91, zb + 9.5, Math.PI / 2); // north side, in the divider's lowest corner cell; wired from outlet 4's old box
  B(stuff, 38, 6, 26, '#2b2d30', mE + q / 2, 18 + DT.T, 1.6, 0.8); // monitor recorder
  B(stuff, 2, 1.2, 2.5, '#1c1d20', k.tv + 52, TOP, D / 2 - 2); // infrared extender eye on the counter, beside the soundbar
  // television on its own wall bracket, soundbar on the top
  const tv = k.tv;
  for (const o of [
    B(g, 123, 71, 3.5, '#101113', tv, 80, zb + 3.5, 0.6), // 1.7 off the wall on its bracket
    B(g, 121, 69, 0.2, mat('#171b20', { roughness: 0.15 }), tv, 81, zb + 5.4),
    B(g, 92, 6, 9, D3.ink(), tv, TOP, -4, 2),
  ])
    o.userData.gear = true; // not the cabinet maker's: hidden with the things placed, kept on the 施工圖

  // what goes inside
  stuffBox(stuff, 36, 28, 24, D3.linen(), t0 + 20, A.y0, -3);
  stuffBox(stuff, 36, 28, 24, '#cfc7b6', b - 20, A.y0, -3);
  for (const x of [t0 + 12, t0 + 30, b - 30, b - 12]) stuffBox(stuff, 17, 11, 24, '#f2efe8', x, 49 + T, -2);
  for (const [x0, x1, y, h, n] of [
    [A.x0 + 1, pL, lo, 30, 7],
    [pR + 1, A.x1, lo, 30, 8],
    [A.x0 + 1, pL, lo + 33 + T, 28, 11],
    [pR + 1, A.x1, lo + 33 + T, 28, 12],
  ])
    stuffFiles(stuff, x0, x1, y, -1, h, n); // files only on the two rows the centre panel carries
  stuffBox(stuff, 30, 18, 24, '#e8e2d4', t0 + 18, lo + 66 + T, -2);
  stuffBox(stuff, 26, 14, 20, '#b5674a', b - 16, lo + 66 + T, -2);
  stuffBox(stuff, 37, 22, 24, D3.sage(), t0 + 21, lo + 99 + T, -3);
  stuffBox(stuff, 37, 22, 24, D3.linen(), b - 21, lo + 99 + T, -3);
  for (const x of [c0 + 20, t0 + 22, b - 22]) stuffBox(stuff, 34, 26, 28, '#d8d2c4', x, Dx.y0, -2);
  stuffBox(stuff, 26, 5, 6, '#e8e8e6', mE + (c0 - a) / 8, E.y0, 12); // power strip
  stuffBox(stuff, 23, 4.5, 17, '#1c1d20', mE + (c0 - a) / 8, 18 + DT.T, 0).userData.owned = '數據機（中華電信光世代）';
  stuffBox(stuff, 10, 2.8, 10, '#1c1d20', mE + (c0 - a) / 8 - 4, 18 + DT.T + 4.5, 0).userData.owned = '網路交換器（D-Link 5 埠）';
  stuffBox(stuff, 30, 5, 22, '#1c1d20', mE - q / 2, E.y0, 0);
  stuffBox(stuff, 30, 6, 22, '#f2f2f0', mE - q / 2, E.y0 + 5, 0); // set-top box, game console: behind door 2
  stuffBox(stuff, 22, opt.shelf ? 9 : 16, 22, '#7c4a36', c0 - 14, E.y0, 0); // remotes basket
  const vac = Cyl(stuff, 17, 17, 9, mat('#2b2d31', { roughness: 0.4 }), a + 70, 0, 6, 28);
  vac.castShadow = true; // robot vacuum fits under (18 cm)
  decorTvTop(stuff, a, c0, k.tv, TOP);

  const sh = [49, lo - T, lo + 33, lo + 66, lo + 99],
    f1 = v => +v.toFixed(1),
    net = [...[A.y0, ...sh.map(y => y + T)].map((y, i) => [y, [...sh, A.y1][i]]), [Dx.y0, Dx.y1]]; // bays bottom to top, then the top box
  const parts = [
    {
      key: 'A',
      name: '高櫃主體',
      dim: `${f1(b - t0)} × ${hi - 8} × 35`,
      box: [t0, 8, zb, b, hi, D / 2],
      text: `穿線：背板對著牆上的兩個出線盒各開一個口（離左側板內面約 8）：下面那個是弱電出線盒的檢修口（約 16 × 12，盒子離地 30～37，開口約 27.5～39.5）；上面那個對原插座 3 的出線盒（盒子離地 114～122，之後不裝面板、只出線），背板在這格的上角切一個倒 L 形缺口就好（從側板切到盒子過去一點，高約 8，在離地 ${lo + 33} 那片固定層板的正下方，約 ${lo + 25}～${lo + 33}），現場對位置；左側板、中立板、右側板靠背板的角落各開穿線缺口（約 5 × 5，離地 20～25）：往左到展示格下櫃和懸空矮櫃（數據機），往右到隔間櫃轉角格（電話、傳真、Wi-Fi 機）。中立板（在門縫後面）從櫃底到 ${lo + TVL.pitch}，撐住 ${lo} 和 ${lo + TVL.pitch} 兩片固定層板，這兩層放文件（較重）。下段每邊一片活動層板；上面兩片活動層板全寬、不加中立板，只承輕物。每格淨高由下往上 ${net
        .slice(0, 6)
        .map(([y0, y1]) => f1(y1 - y0))
        .join(
          '／',
        )}；活動層板 3.2 cm 一段可調。${piano ? '鋼琴塞進隔間櫃時，右下那扇門固定不開：下段中立板挖開口（前留 8、後留 6.5 放層板粒），從左下那扇門伸手進去。' : ''}`,
    },
    {
      key: 'B',
      name: '展示格下櫃',
      dim: `${f1(t0 - c0)} × ${lo - 8} × 35`,
      box: [c0, 8, zb, t0, lo, D / 2],
      text: '放延長線和雜物。數據機不放這裡，改放電視下面的懸空矮櫃第 3 格（屋主 2026-12-09）。背板離牆 4 cm（跟懸空矮櫃同一條後方走線散熱通道），左側板靠牆那段開孔（約 3 × 10）跟矮櫃的通道接通；右側板靠背板的角落開穿線缺口（約 5 × 5，離地 20～25），背板在同高開一個 5 × 5 的孔，光纖和網路線從隔壁高櫃進這一格、再進背板後面的通道到矮櫃。數據機搬走後這一格沒有發熱的東西：背板原本的 5 條散熱縫取消，展示格層板後緣也不用留縫。',
    },
    {
      key: 'C',
      name: '木紋展示格',
      dim: `${f1(t0 - c0)} × ${hi - lo}，四格各 ${TVL.pitch}`,
      box: [c0, lo, zb, t0, hi, D / 2],
      text: '開放格，每格淨高 31（層板 2 cm）。朝電視那側不加側板。由上往下第 3 格靠高櫃那片側板上裝插座 9：一個吊扇開關＋一個插座（屋主 2026-12-09），用兩個黑色小模組並排（含框約 7 × 4.8），裝在側板靠牆、靠上面層板的角落（下緣離地約 145、中心離牆約 7.5），從正面幾乎看不到。牆上原插座 3 的面板上有吊扇開關，被高櫃擋住後用不到，所以移到這裡；線從高櫃後面牆上的原出線盒穿過高櫃側板過來，約 10 幾公分。最下面那格裝插座 12：黑色兩孔小插座一個（鹽燈用），跟插座 9 同一片側板（靠高櫃那片）、靠牆，下緣離地約 91，盒子在高櫃裡。',
    },
    {
      key: 'D',
      name: '頂箱',
      dim: `${f1(b - c0)} × ${H - hi} × 35`,
      box: [c0, hi, zb, b, H, D / 2],
      text: `淨高 ${f1(Dx.y1 - Dx.y0)}。另外做一個箱子疊上去，接縫藏在門縫線上。`,
    },
    {
      key: 'E',
      name: '懸空矮櫃',
      dim: `${f1(c0 - a)} × 27 × 35，離地 18${RC ? `，南端圓角 R${RC}` : ''}`,
      box: [a, 18, zb, c0, TOP, D / 2],
      text: `${RC ? `南端（遠離高櫃那頭）做一段 ${RC} 寬的圓弧收邊：朝客廳那個角 R${RC}，木紋檯面跟著切圓角，跟玄關穿鞋椅尾端同一種弧；四格箱體因此從圓弧後面開始，每格約 ${f1((c0 - aE) / 4)} 寬。圓弧收邊上不裝插座（方案 3 的插座 8 取消）。` : ''}${fst === 'scoop' ? `門不開槽：中間兩扇（門 2、3）的上緣往中縫那邊低 ${TV_SCOOP.dip} cm：靠鉸鏈那端 ${TV_SCOOP.flat} cm 是平的，接一段約 ${TV_SCOOP.run} cm 的圓順曲線滑下來，再平平地到中縫（兩扇合起來像 ＼＿＿ ＿＿／），${WL ? `板材：廠商的板子都是 18 mm，所以檯面、背板、通道蓋板都是 1.8 厚（櫃高含檯面 28.8，檯面頂離地 46.8）。背面：矮櫃貼牆，只有中間兩格（門 2、3，放機器和插座 7、16 的那兩格）的下層背板離牆 ${CAV} cm（這段背板高 9 cm，從底板往上），留一段走線通道；這兩格的上層和最左、最右兩格的背板都直接貼牆（內深多 ${CAV} cm），櫃子從貼牆的背板直接鎖牆。檯面不開散熱縫和線孔：機器的熱從門上緣的開口和底板的百葉出去；電視的線走牆內的管，從通道裡牆上的出線盒出來，聲霸的線從門上緣的開口進櫃子。最右那格（靠高櫃）在底部靠牆的角落留一條約 ${CAV} × ${f1(RW - 18 - DT.T)} 的線槽（蓋板可拆），從中間的通道接到展示格下櫃後面，光纖、網路線（含往影印機的）和往高櫃的電線都走這裡，所以留一般穿線缺口的大小，帶插頭的線也過得去。` : ''}低下去的那道開口給機器透氣、也當扣手，所以門 2、3 不裝反彈器（用緩衝鉸鏈，手伸進開口拉開）；門 1、4 是整片平板，照舊用反彈器。每格中間加一片活動層板（層板粒 3.2 cm 一段可調，也可以整片拿掉），分成上下兩層，各淨高約 10.8；中間兩格的層板後緣少 1 cm，上層機器的電線從這道縫往下插到插座；插座 7、16 因此往下移到下層（離地約 21～28）。背板上的走線孔從上緣移到下面（離地約 22～26，跟插座差不多高），從開口不容易看到。` : ''}上面 ${CH} cm 木紋檯面，離地 18，掃地機器人進得去。分成四格，每兩扇門之間都有一片固定隔板（屋主 2026-12-08）；門 1 鉸鏈在最左、門 4 在最右，中間兩扇（門 2、3）對開，鉸鏈各在外側的隔板上，從中縫打開。機上盒、遊戲機放第 2 格（門 2 後面），監視器主機放第 3 格（門 3 後面），都會發熱，門開槽或鏤空的話正好對著機器；第 1、4 格放遙控器籃等不發熱的東西。背板離牆 4 cm，兩側板和底板做到牆，櫃子後面形成一條封起來的走線散熱通道，三片隔板靠背板的角落各開一個穿線缺口（約 5 × 5，離地 20～25），線由業主自己拉（屋主 2026-12-09）。數據機（中華電信光世代）和網路交換器放第 3 格：光纖和電視線從牆上的弱電出線盒（高櫃左下那格後面、離地 30）出來，經高櫃和展示格下櫃側板的缺口拉過來；電話、傳真和 Wi-Fi 機的線從同一排缺口往北穿過高櫃到隔間櫃。${tvFrontText()}第 2、3 格（放機器的兩格）各：底板在機器正下方開一個鋁通風百葉（約 30 × 10），背板最上面靠中間隔板開一個小穿線孔（約 8 × 4，屋主 2026-12-09 從 40 × 6 縮小）。檯面後緣靠牆、對著通道挖一條長方形槽（約 100 × 3，離牆 0.5～3.5，以中間隔板為中心，藏在聲霸和電視後面），左右各蓋一片有孔的鋁散熱片（各約 47 × 3），兩片中間留約 6 cm 空隙不蓋：電視和聲霸的線從空隙下到通道，再從第 2、3 格背板上面的穿線孔進櫃子（屋主 2026-12-09）。冷空氣從底板百葉進、經過機器，熱氣從中間兩扇門出去，一部分經穿線孔進通道、從檯面後面的散熱片出去。牆上的 HDMI 穿線管從電視後面接到左格後面的通道裡。第 3 格的背板上也裝一個插座 16（每格左右置中、下緣離地 30，在機器上方，插頭不會被機器擋住，數據機、交換器、監視器主機用；屋主 2026-12-09：中間兩格都要插座）。插座 7 裝在第 2 格裡面的背板上（掃地機器人、監視器主機用，左右置中、下緣離地約 30，屋主 2026-12-09：做在櫃子裡，背板不挖大洞）：牆上原位置留出線盒，線經背板後面的通道接到背板上的插座盒。第 2 格底板靠背板、插座旁邊開一個小線孔（約 3 × 2.5），掃地機器人充電座的線從這裡下到地上，充電座放在櫃子下面靠牆。插座 8 裝在懸空矮櫃南側板外面（橫的、在側板前後正中間，下緣離地約 30，屋主 2026-12-09），暗盒在第 1 格裡面，線從牆上經背板後面的通道拉過來。`,
    },
  ];
  const dims = [
    [[a, H, zf + 2], [b, H, zf + 2], [0, 26, 0], `總寬 ${f1(b - a)}`],
    [[a, H, zf + 2], [c0, H, zf + 2], [0, 11, 0], `${f1(c0 - a)}`],
    [[c0, H, zf + 2], [t0, H, zf + 2], [0, 11, 0], `${f1(t0 - c0)}`],
    [[t0, H, zf + 2], [b, H, zf + 2], [0, 11, 0], `${f1(b - t0)}`],
    [[b, 0, zf + 2], [b, H, zf + 2], [34, 0, 0], `總高 ${H}`],
    [[b, 0, zf + 2], [b, 8, zf + 2], [14, 0, 0], '8'],
    [[b, 8, zf + 2], [b, lo, zf + 2], [14, 0, 0], `${lo - 8}`],
    [[b, lo, zf + 2], [b, hi, zf + 2], [14, 0, 0], `${hi - lo}`],
    [[b, hi, zf + 2], [b, H, zf + 2], [14, 0, 0], `${H - hi}`],
    [[a, 0, zf + 2], [a, 18, zf + 2], [-14, 0, 0], '離地 18'],
    [[a, 18, zf + 2], [a, 45, zf + 2], [-14, 0, 0], '27'],
    [[a, 45, zf + 2], [a, TOP, zf + 2], [-30, 0, 0], `檯面 ${CH}`],
    [[b, H, zb], [b, H, D / 2], [8, 8, 0], '深 35'],
    ...net.map(([y0, y1]) => [[A.x0 + 2, y0, zf], [A.x0 + 2, y1, zf], [5, 0, 0], `淨 ${f1(y1 - y0)}`]), // clear height of each bay
    ...[0, 1, 2, 3].map(i => [
      [c0 + 3, lo + i * TVL.pitch + 2, zf],
      [c0 + 3, lo + (i + 1) * TVL.pitch, zf],
      [5, 0, 0],
      `淨 ${TVL.pitch - 2}`,
    ]),
  ];
  return {
    group: g,
    stuff,
    doors,
    parts,
    dims,
    center: [(a + b) / 2, 125, 0],
    span: b - a,
    mode: opt.front ? [] : ['f:' + fst],
    notch: { y0: NT[0], y1: NT[1], z0: NT[2], z1: NT[3], x0: a, x1: b },
  };
}

// a drawer on runners: the front slides out (+z) by `slide` when opened
