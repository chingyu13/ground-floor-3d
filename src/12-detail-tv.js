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
    E0 = opt.wall ? 23 : 18, // the floating cabinet's bottom and box top; #tv_ver2 hangs 5 higher (owner 2026-12-21)
    E1 = E0 + 27,
    mA = (t0 + b) / 2,
    mE = (aE + c0) / 2;
  let CAV = opt.wall ? 5 : 4; // back panels of B and E stand 4 off the wall (#tv_ver2: 5, the seller's): one channel for cables and warm air
  const TC = 3, // the tall cabinet's back panel is set in 3 from the wall, its sides reach the wall: a cable channel behind it (owner 2026-12-17)
    NJ = [60, 63, zb, zb + TC], // 方案 4: a second notch in the south side, outlet 11's cord goes straight across (owner 2026-12-24)
    NA = [20, 25, zb, zb + TC]; // the tall cabinet's sides: a notch at the wall edge, the channel goes on into B's and into the divider's corner cupboard
  const piano = !!(world && world.pianoAt === 'divider'),
    fst = opt.front || (world && world.tvFront) || DEF3.tvFront,
    p = D3.paint(),
    vent = (x, y, z, w, d) => {
      B(g, w, 0.25, d, metalM(), x, y, z);
      for (let i = 0; i < Math.floor(w / 2.5); i++) B(g, 1, 0.4, d - 1.5, holeM(), x - w / 2 + 1.5 + i * 2.5, y, z); // a hair above the plate so they always show
    }, // aluminium louver, slats across
    cavity = (x0, x1, y0, y1, open) => {
      for (const x of open ? [x1 - DT.T / 2] : [x0 + DT.T / 2, x1 - DT.T / 2]) dBoard(g, DT.T, y1 - y0, CAV, p, x, y0, zb + CAV / 2);
      dBoard(g, x1 - x0 - 2 * DT.T, DT.T, CAV + DT.BK, p, (x0 + x1) / 2, y0, zb + (CAV + DT.BK) / 2);
    }; // sides and bottom run on to the wall
  B(g, b - c0, 8, D - 6, D3.dark(), (b + c0) / 2, 0, -3); // recessed plinth under the tall part

  // A: tall cupboard body
  const A = dCarcass(g, t0, b, 8, hi, zb, zf, undefined, { L: opt.wall ? [NA, NJ] : NA, R: NA, back: TC });
  const T = DT.T,
    pL = mA - T / 2,
    pR = mA + T / 2;
  dShelf(g, A, lo - T, true);
  dPartition(g, A, mA, A.y0, lo - T, piano ? [A.y0 + 4, lo - T - 4, A.zb + 6.5, A.zf - 8] : undefined); // centre panel under the files: stops at the back panel, the channel runs on behind it
  dPartition(g, A, mA, lo, lo + 33);
  for (const [x0, x1] of [
    [A.x0, pL],
    [pR, A.x1],
  ])
    dShelf(g, A, 49, false, x0, x1);
  dShelf(g, A, lo + 33, true);
  for (const y of [lo + 66, lo + 99]) dShelf(g, A, y, false);
  const hingeY = [9, 75.7, 122.7]; // the middle hinge clear of the shelf at lo + 66
  dDoor(g, doors, t0, mA, 8, lo, zf, 'L', '高櫃左下', { part: 'A' });
  dDoor(g, doors, mA, b, 8, lo, zf, 'R', '高櫃右下', { part: 'A', fixed: piano });
  dDoor(g, doors, t0, mA, lo, hi, zf, 'L', '高櫃左上', { part: 'A', hingeY });
  if (RC) P(g, new THREE.BoxGeometry(DT.T, hi - lo, 0.05), taiwanWood(), t0 + DT.T / 2, (lo + hi) / 2, zf - 0.025); // the tall cabinet's left side: wood edge band where it meets the display cells, no white line in the door gap
  dDoor(g, doors, mA, b, lo, hi, zf, 'R', '高櫃右上', { part: 'A', hingeY });
  // B: low cupboard under the display cells
  const Bx = dCarcass(g, c0, t0, 8, lo, zb + CAV, zf);
  cavity(c0, t0, 8, lo, opt.wall); // #tv_ver2: the south side stops at the back panel, the channel is open to the floating cabinet's notch
  dShelf(g, Bx, 49, false);
  if (!opt.wall) B(g, 2 * DT.T + 0.4, 10, 3, holeM(), c0, 22, zb + 2); // B and E share the channel: an opening through both sides
  B(g, 28, 12, 0.3, holeM(), t0 + 18 - NORTH3, 27.5, A.zb + 0.2); // access in the tall cabinet's back panel over both wall holes (phone, network; owner's photos 2026-12-17)
  dDoor(g, doors, c0, t0, 8, lo, zf, 'L', '展示格下門', { part: 'B' });
  // C: open teak display cells lo..hi
  const xC = t0 - (RC ? DSP : 2), // the display cells' north face
    tC = RC ? T : 2; // their shelves
  if (RC) displayCells(g, c0, t0, lo, hi, zb, D / 2, RC, oak);
  else {
    TB(g, 2, hi - lo, D, oak, t0 - 1, lo, 0);
    TB(g, t0 - 2 - c0, hi - lo, 1.5, oak, (c0 + t0 - 2) / 2, lo, zb + 0.75);
  }
  for (let i = 0; i < 4; i++) {
    const y = lo + i * TVL.pitch;
    if (!RC) TB(g, t0 - 2 - c0, 2, D - 1.5, oak, (c0 + t0 - 2) / 2, y, 0.75);
    decorTvCell(stuff, i, c0 + 3, xC - 1, y + tC);
    if (i === 2) wifiRouter(stuff, (c0 + t0) / 2, y + tC, 0);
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
    TOP = E1 + CH;
  const WL = !!opt.wall, // #tv_ver2: all backs on the wall and screwed to it; bays 2–4 only the upper tier's (owner 2026-12-17)
    E = dCarcass(g, aE, c0, E0, E1, WL ? zb : zb + CAV, zf, undefined, WL ? { R: [E0 + 2, E0 + 7, zb, zb + 3] } : undefined),
    q = (c0 - aE) / 4,
    PX = WL ? [aE, a + 62.3, a + 111.5, a + 160.7, a + 209.9] : [aE, aE + q, aE + 2 * q, aE + 3 * q, c0], // partition centres; #tv_ver2 as the seller's final drawing (2026-12-18): 46.5／47.4／47.4／47.4 clear, four 48.9 doors, a fixed 9 strip at the north end
    BX = i => (PX[i] + PX[i + 1]) / 2,
    OY = opt.shelf ? E0 + 4.5 : 30, // outlets 7 and 16
    CX = PX[2] - 8; // wholly inside bay 2, clear of the partition: plugs fit (owner 2026-12-17) // #tv_ver2: the conduit from behind the TV ends behind the middle partition, open to bays 2 and 3 (owner 2026-12-17)
  if (!WL) cavity(aE, c0, E0, E1);
  if (WL) {
    const T = DT.T,
      BK = BKE;
    const gone = o => {
      const gp = o.isMesh && o.geometry.parameters; // dCarcass's one-piece back, and its top board: the counter is the top (seller: one 18 layer)
      if (!gp || Math.abs(gp.width - (c0 - aE - 2 * T)) > 0.01) return false;
      return (
        (Math.abs(gp.depth - DT.BK) < 0.01 && Math.abs(o.position.z - (zb + DT.BK / 2)) < 0.01) ||
        (Math.abs(gp.height - T) < 0.01 && o.position.y > 40)
      );
    };
    for (const o of g.children.filter(gone)) g.remove(o);
    E.y1 = E1;
    const SB = E0 + 14.3, // seller's final: the lower tier has no back for 61.8 centred on the middle partition (outlets in the wall show there)
      Y4 = E0 + 6.8, // north of it the back stops 5 above the bottom: the cords' way to the tall cabinet
      xo0 = PX[2] - 30.9,
      xo1 = PX[2] + 30.9;
    dBoard(g, xo0 - aE - T, E.y1 - E.y0, BK, p, (aE + T + xo0) / 2, E.y0, zb + BK / 2); // south of the opening: full height
    dBoard(g, xo1 - xo0, E.y1 - SB, BK, p, PX[2], SB, zb + BK / 2);
    dBoard(g, c0 - T - xo1, E.y1 - Y4, BK, p, (xo1 + c0 - T) / 2, Y4, zb + BK / 2);
    dBoard(g, c0 - T - xo0, T, DT.BK, p, (xo0 + c0 - T) / 2, E.y0 - T, zb + DT.BK / 2); // the bottom runs on to the wall
    for (const x of [aE + T + 3, c0 - T - 3]) B(g, 2.5, 10, 1, '#1f2022', x, E.y1 - 11, zb + BK + 0.5); // the seller's hangers (吊碼), top corners
    dBoard(g, c0 - PX[4] - DT.gap, 27 - DT.gap, DT.DR, p, (PX[4] + c0) / 2, E0 + DT.gap / 2, zf + DT.DR / 2); // fixed strip beside door 4
    E.zb = zb + BK;
    const o = B(g, 3, 5, 3, '#c2412d', c0 - T / 2, E0 + 2, zb + 1.5);
    o.userData.cableNotch = true;
    o.visible = false; // the north side's wall notch: the cords along the wall on to the tall cabinet
  }
  for (const x of PX.slice(1, WL ? 5 : 4)) dPartition(g, E, x, E.y0, E.y1);
  const SY = E0 + 12.6; // #tv_ver2: a loose shelf in every bay, two equal tiers (owner 2026-12-14)
  if (opt.shelf)
    for (let i = 0; i < 4; i++)
      dShelf(
        g,
        WL ? { ...E, zb: i === 0 ? zb + BKE : E.zb + (i === 3 ? 0 : 1) } : E, // middle shelves 1 short at the back: cords drop to the outlets
        WL ? (i === 1 || i === 2 ? E0 + 14.3 : E0 + 13.5) : SY, // seller: lower tier 12.5 in bays 2–3, 11.7 in 1 and 4
        false,
        i ? PX[i] + DT.T / 2 : E.x0,
        i < 3 || WL ? PX[i + 1] - DT.T / 2 : E.x1,
      ); // four bays, a fixed partition behind every door seam (owner 2026-12-08)
  for (const [x0, x1, s, n] of [
    [PX[0], PX[1], 'L', '矮櫃 1'],
    [PX[1], PX[2], 'L', '矮櫃 2'],
    [PX[2], PX[3], 'R', '矮櫃 3'],
    [PX[3], PX[4], 'R', '矮櫃 4'],
  ]) {
    const d = dDoor(g, doors, x0, x1, E0, E1, zf, s, n, { part: 'E', ...(fst === 'scoop' && /[23]$/.test(n) ? { latchY: [] } : {}) }), // a scooped door is pulled by its top edge: no push latch
      dw = d.s * (x1 - x0 - DT.gap); // the chosen front (setTvFront), drawn on the leaf; all four alike (owner 2026-12-11), slots by each free edge
    if (fst === 'scoop') {
      const gp = d.leaf.geometry.parameters; // doors 2 and 3: the top edge dips toward the middle seam (air, and a finger pull)
      if (/[23]$/.test(n)) ((d.leaf.geometry = tvScoopLeaf(gp.width, gp.height, gp.depth, n.endsWith('2') ? 1 : -1)), (d.scoop = true));
    } else if (!tvFace(d.pv, Math.min(0, dw), Math.max(0, dw), 0, 45 - 18 - DT.gap, DT.DR, fst, dw, false)) d.leaf.visible = false;
  }
  TB(g, c0 - aE, CH, D, oak, mE, E1, 0);
  if (RC) {
    tvCap(g, a, aE, zb, D / 2, RC, 27, p, E0); // the round end: closed, no outlet on it (seller 2026-12-14)
    tvCap(g, a, aE, zb, D / 2, RC, CH, oak, E1);
  }
  for (const x of WL ? [] : [aE + 6, c0 - 6]) B(g, 5, 5, 3, metalM(), x, 45 - DT.T - 5, zb + 1.5); // hanging brackets into the wall, in the channel
  // bays 2 and 3 (the machines): louver in the bottom, a cable hole at the top of the back panel, slot over the channel at the counter's back edge
  for (const x of [BX(1), BX(2)]) {
    for (const y of [E0 - 0.3, E.y0 - 0.25]) vent(x, y, 0, 30, 10); // louver through the bottom board, seen from below and from inside
  }
  for (const s of WL ? [] : [-1, 1]) B(g, 8, 4, BKE + 0.4, holeM(), mE + s * 10, fst === 'scoop' ? 22.3 : 38.5, E.zb - BKE / 2); // through the panel: seen from behind too // small cable hole at the top of each back panel, by the middle partition (owner 2026-12-09)
  for (const s of WL ? [] : [-1, 1]) {
    const e = k.tv + s * 50;
    vent((k.tv + s * 3 + e) / 2, 48.05, zb + CAV / 2, Math.abs(e - k.tv) - 3, 3);
  } // one long slot in the counter over the channel, a perforated plate each side (owner 2026-12-09)
  if (!WL) B(g, 6, 0.4, 3, holeM(), k.tv, 47.95, zb + CAV / 2); // gap left open between the plates: cords drop into the channel
  B(g, 8, 8, 0.6, '#f4f4f2', WL ? CX : k.tv - 25, WL ? OY - 0.5 : 30, zb + 0.3); // HDMI box at the foot of the conduit from behind the TV
  if (WL) {
    B(g, 8, 8, 0.6, '#f4f4f2', CX, 85, zb + 0.3); // its top end behind the TV, hidden by it on the counter and on the wall (owner 2026-12-17)
    dOutlet(g, '17', PX[2] - 22, 85.5, zb); // outlet 17 beside it, for the TV
  }
  // owner's outlets (2026-12-08): channel behind the left bay, south side panel, display cell 3, side of B over the counter
  const outlet = (...a) => dOutlet(g, ...a),
    four = WL ? [0, 12, 11.5, undefined, 2, 2] : [], // 7 and 16 on #tv_ver2: four sockets in two rows, 12 × 11.5, 0.5 clear above and below (owner 2026-12-21)
    oy4 = WL ? E0 + 2.25 : OY;
  outlet('16', WL ? PX[2] + 14 : BX(2), oy4, WL ? zb : E.zb, ...four); // bay 3 gets one too: modem, switch, recorder (owner 2026-12-09)
  outlet('7', WL ? PX[2] - 22 : BX(1), oy4, WL ? zb : E.zb, ...four); // centred in the bay, above the machines // on bay 2's back panel, inside the cabinet (owner 2026-12-09); wall box behind it in the channel
  // no iron box (owner 2026-12-17): the plate's frame is screwed through its two slots (8.35 apart) into 1.8 board; a thin back gets a 1.8 pad behind it
  for (const s of WL ? [] : [-1, 1]) {
    const x = mE + (s * q) / 2,
      y = OY;
    if (BKE < DT.T) B(g, 12, 8, DT.T, p, x, y - 0.5, E.zb - BKE - DT.T / 2); // screw pad behind the 0.8 back, cut with it
    B(g, 7, 4.4, 3, '#2f6b48', x, y + 1.3, E.zb - 1.5); // the outlet modules through the 7.5 × 5.5 hole
  }
  if (WL)
    B(g, 6, DT.T + 0.2, 3, holeM(), PX[2] - 6, E0 - 0.1, zb + 1.5); // #tv_ver2: a U notch in the bottom's wall edge, bay 2 only (owner 2026-12-17)
  else B(g, 3, DT.T + 0.2, 2.5, holeM(), a + 80, 17.9, E.zb + 1.25); // cord hole in bay 2's bottom beside it: the dock's cord drops to the floor
  B(stuff, 16, 10, 6, '#2b2d31', a + 70, 0, zb + 3); // robot vacuum dock against the wall
  if (!RC) outlet('8', a, 30, zb + 16.5, -Math.PI / 2); // floating cabinet's south side panel (owner 2026-12-09)
  {
    // narrow upright black plates 3.5 × 8.5 at the back of the side panel: 9 = the fan switch alone, 12 = bottom cell, 15 = the Wi-Fi unit (owner 2026-12-24)
    for (const [n, y] of [
      ['9', 128],
      ['12', 95],
      ['15', 161],
    ]) {
      const o = new THREE.Group();
      o.position.set(xC, y, zb + 7.5);
      o.rotation.y = -Math.PI / 2;
      g.add(o);
      B(o, 3.5, 8.5, 0.4, '#1f2022', 0, -4.25, 0.2).userData.outlet = n;
      B(o, 2.3, 2.8, 0.2, '#303236', 0, -1.4, 0.45);
    }
  }
  outlet('11', c0, E0 + 35, zb + 16.5, -Math.PI / 2); // on B's south side over the counter, box inside B
  const wallBox = (n, x, y, up, h = 7) => {
    const o = B(g, 12, h, 0.2, '#f4f4f2', x, y, zb + 0.1);
    o.userData.wallBox = [n, up];
    o.visible = false;
  }; // boxes already in the wall, drawn on the 施工圖 only
  for (const [x, N] of [[t0 + DT.T / 2, NA], [b - DT.T / 2, NA], ...(WL ? [[t0 + DT.T / 2, NJ]] : [])]) {
    const o = B(g, 3, N[1] - N[0], N[3] - N[2], '#c2412d', x, N[0], (N[2] + N[3]) / 2);
    o.userData.cableNotch = true;
    o.visible = false;
  } // the cable notches, marked on the 內配 drawing only
  if (WL) wallBox('出線蓋板', CX, OY - 0.5, 0, 8);
  wallBox('牆上原插座 3 出線盒', t0 + 11 - NORTH3, 114, 0, 8); // taped 2026-12-09; the wall boxes stay when the cabinet moves north
  wallBox('牆上電話出線孔（之後裝兩個電話孔的面板）', t0 + 11 - NORTH3, 30, 1);
  wallBox('牆上弱電出線盒（之後裝網路孔的面板；天線線收在盒裡）', t0 + 25 - NORTH3, 30, 1);
  outlet('10', b, 91, zb + 9.5, Math.PI / 2); // north side, in the divider's lowest corner cell; wired from outlet 4's old box
  B(stuff, 38, 6, 26, '#2b2d30', BX(2), E0 + DT.T, 1.6, 0.8); // monitor recorder
  if (!WL) B(stuff, 2, 1.2, 2.5, '#1c1d20', k.tv + 52, TOP, D / 2 - 2); // infrared extender eye on the counter, beside the soundbar
  // television on its own wall bracket, soundbar on the top
  const tv = k.tv;
  for (const o of WL
    ? tvOwn(g, tv, TOP)
    : [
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
  stuffBox(stuff, 26, 5, 6, '#e8e8e6', BX(2), E.y0, 12); // power strip
  stuffBox(stuff, 23, 4.5, 17, '#1c1d20', BX(2), E0 + DT.T, 0).userData.owned = '數據機（中華電信光世代）';
  stuffBox(stuff, 10, 2.8, 10, '#1c1d20', BX(2) - 4, E0 + DT.T + 4.5, 0).userData.owned = '網路交換器（D-Link 5 埠）';
  stuffBox(stuff, 30, 5, 22, '#1c1d20', BX(1), E.y0, 0);
  stuffBox(stuff, 30, 6, 22, '#f2f2f0', BX(1), E.y0 + 5, 0); // set-top box, game console: behind door 2
  stuffBox(stuff, 22, opt.shelf ? 9 : 16, 22, '#7c4a36', WL ? BX(3) : c0 - 14, E.y0, 0); // remotes basket
  const vac = Cyl(stuff, 17, 17, 9, mat('#2b2d31', { roughness: 0.4 }), a + 70, 0, 6, 28);
  vac.castShadow = true; // robot vacuum fits under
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
      text:
        (RC ? '高櫃左側板靠展示格那段（87～219）的前緣封木紋邊，門縫裡看不到白邊。' : '') +
        `線槽：側板做到牆，背板往前退 ${TC} cm，背板和牆之間整片是線槽（頂板、底板、層板都只做到背板），所有電線都在背板後面走：原插座 3 的出線盒（離地 114～122，不裝面板、只出線）和牆上兩個弱電面板都在線槽裡。背板對著兩個弱電面板開一個檢修口（約 28 × 12，開口離地約 27.5～39.5，框住並排的兩個面板），從格子裡伸手插線；9、10、12、15 的位置背板各鑽一個小孔讓電線進櫃。左右側板靠牆那一邊各開一個缺口（${TC} × 5，離地 20～25）：往左進展示格下櫃和懸空矮櫃後面的通道，往右進隔間櫃轉角下櫃（電話、傳真）。${RC ? '南側板另開一個缺口（3 × 3，離地 60～63），插座 11 的電源線直接橫過去。' : ''}中立板只做到背板，不用開缺口。中立板（在門縫後面）從櫃底到 ${lo + TVL.pitch}，撐住 ${lo} 和 ${lo + TVL.pitch} 兩片固定層板，這兩層放文件（較重）。下段每邊一片活動層板；上面兩片活動層板全寬、不加中立板，只承輕物。每格淨高由下往上 ${net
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
      text: `放延長線和雜物。數據機不放這裡，改放電視下面的懸空矮櫃第 3 格（屋主 2026-12-09）。背板離牆 ${CAV} cm（跟懸空矮櫃同一條後方走線散熱通道），左側板靠牆那段開孔（約 3 × 10）跟矮櫃的通道接通；右邊接高櫃背板後面的線槽（高櫃側板靠牆的缺口），網路線和電源線都在背板後面走，不進這一格。數據機搬走後這一格沒有發熱的東西：背板原本的 5 條散熱縫取消，展示格層板後緣也不用留縫。`,
    },
    {
      key: 'C',
      name: '木紋展示格',
      dim: `${f1(t0 - c0)} × ${hi - lo}，四格各 ${TVL.pitch}`,
      box: [c0, lo, zb, t0, hi, D / 2],
      text:
        (RC ? '開放格，每格淨高 31.2（層板 1.8 cm）。' : '開放格，每格淨高 31（層板 2 cm）。') +
        '朝電視那側不加側板。' +
        (RC
          ? `四片木紋層板朝客廳、朝電視那個角做 R${RC} 圓角（跟懸空矮櫃南端同一種弧）。貴公司照樣做展示格：背板、4 片層板，靠高櫃那側另外加一片木紋側板（1.8 × 132 × 33.2，貼在高櫃白色側板旁邊，跟下櫃的側板對齊，前緣和門面齊）。側板和層板要拆得下來：業主另訂的胡桃木展示櫃（背板、側板、4 片層板）會放進來。插座孔和網路線孔穿過兩片側板（共 3.6 厚）。`
          : '') +
        '由上往下第 3 格靠高櫃那片側板上裝吊扇開關 9（只有開關、沒有插座），黑色窄面板直的裝（3.5 × 8.5），中心離地 128、離牆 7.5，從正面幾乎看不到。牆上原插座 3 的面板上有吊扇開關，被高櫃擋住後用不到，所以移到這裡；線從高櫃後面牆上的原出線盒穿過高櫃側板過來，約 10 幾公分。最下面那格裝插座 12：黑色單孔插座一個（鹽燈用），同樣的窄面板、同一片側板，中心離地 95，盒子在高櫃裡。第 2 格的插座 15（Wi-Fi 機用）也一樣，中心離地 161。',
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
      dim: `${f1(c0 - a)} × 27 × 35，離地 ${E0}${RC ? `，南端圓角 R${RC}` : ''}`,
      box: [a, E0, zb, c0, TOP, D / 2],
      text: `${RC ? `南端（遠離高櫃那頭）做一段 ${RC} 寬的圓弧收邊：朝客廳那個角 R${RC}，木紋檯面跟著切圓角，跟玄關穿鞋椅尾端同一種弧；四格箱體因此從圓弧後面開始，${WL ? '格內淨寬照賣家的定稿圖（2026-12-18）：46.5／47.4／47.4／47.4，四扇門一樣寬（48.9），最北 9 cm 是一片固定板，後面一小格不開門' : `每格約 ${f1((c0 - aE) / 4)} 寬`}。圓弧收邊上不裝插座（方案 3 的插座 8 取消）。` : ''}${fst === 'scoop' ? `門不開槽：中間兩扇（門 2、3）的上緣往中縫那邊低 ${TV_SCOOP.dip} cm：靠鉸鏈那端 ${TV_SCOOP.flat} cm 是平的，接一段約 ${TV_SCOOP.run} cm 的圓順曲線滑下來，再平平地到中縫（兩扇合起來像 ＼＿＿ ＿＿／），${WL ? `板材都是 18 mm，木紋檯面就是頂板（一層），櫃高 28.8，檯面頂離地 ${TOP}；背板都貼牆，用兩端上方的吊碼掛牆（賣家的做法）。下層的背板只在中間隔板兩邊各 30.9（共 61.8 寬、高 12.5）不做，直接看到牆；這段以南背板做到底，以北一路到北端背板離底板 5 cm、留給線走。北側板靠牆開缺口 3 × 5（離地 ${E0 + 2}～${E0 + 7}）讓線過到高櫃。插座 7、16 由水電埋在牆裡（屋主 2026-12-17），都要落在那 61.8 寬沒有背板的範圍裡：插座 7 中心在中間隔板往南 22，插座 16 往北 14，兩個都是上下兩排四插座（面板 12 × 11.5，中心離地 ${E0 + 8}，上下各剩約 0.5）。電視正下方的牆裡埋一條管（屋主的爸爸 2026-12-17）：上端在電視後面（出線蓋板＋插座 17，中心離地 89，電視放檯面上或掛牆都遮得住），下端在第 2 格下層的牆上、緊靠中間隔板（蓋板中心離隔板中心 8 cm，整片都在第 2 格裡，插頭才插得進去）；第 3 格監視器主機的線從隔板後面 1.8 cm 的縫穿過來，一起進管到電視。網路線從高櫃經北側板缺口、沿下層的牆（隔板後面那 1.8 的空隙）拉進第 3 格。檯面不開散熱縫（屋主 2026-12-18）：冷空氣從底板的散熱孔進（賣家挖孔，鋁片自備），熱氣從門上緣的開口出去。電視先用現有那台（Sony 40 吋）連腳架放在檯面上，沒有聲霸，線從牆上的出線蓋板和插座 17 接。` : ''}低下去的那道開口給機器透氣、也當扣手，所以門 2、3 不裝反彈器（用緩衝鉸鏈，手伸進開口拉開）；門 1、4 是整片平板，照舊用反彈器。每格中間加一片活動層板（層板粒 3.2 cm 一段可調，也可以整片拿掉），分成上下兩層，${WL ? '第 2、3 格下層淨高 12.5、上層 10.8，第 1、4 格上下各 11.7' : '各淨高約 10.8'}；中間兩格的層板後緣少 1 cm，上層機器的電線從這道縫往下插到插座；插座 7、16 因此往下移到下層（離地約 25～37）。背板上的走線孔從上緣移到下面（離地約 ${E0 + 4}～${E0 + 8}，跟插座差不多高），從開口不容易看到。` : ''}上面 ${CH} cm 木紋檯面，離地 ${E0}，掃地機器人進得去。分成四格，每兩扇門之間都有一片固定隔板（屋主 2026-12-08）；門 1 鉸鏈在最左、門 4 在最右，中間兩扇（門 2、3）對開，鉸鏈各在外側的隔板上，從中縫打開。機上盒、遊戲機放第 2 格（門 2 後面），監視器主機放第 3 格（門 3 後面），都會發熱，門開槽或鏤空的話正好對著機器；第 1、4 格放遙控器籃等不發熱的東西。背板離牆 4 cm，兩側板和底板做到牆，櫃子後面形成一條封起來的走線散熱通道，三片隔板靠背板的角落各開一個穿線缺口（約 5 × 5，離地 20～25），線由業主自己拉（屋主 2026-12-09）。數據機（中華電信光世代）和網路交換器放第 3 格：光纖和電視線從牆上的弱電出線盒（高櫃左下那格後面、離地 30）出來，經高櫃和展示格下櫃側板的缺口拉過來；電話、傳真和 Wi-Fi 機的線從同一排缺口往北穿過高櫃到隔間櫃。${tvFrontText()}第 2、3 格（放機器的兩格）各：底板在機器正下方開一個鋁通風百葉（約 30 × 10），背板最上面靠中間隔板開一個小穿線孔（約 8 × 4，屋主 2026-12-09 從 40 × 6 縮小）。檯面後緣靠牆、對著通道挖一條長方形槽（約 100 × 3，離牆 0.5～3.5，以中間隔板為中心，藏在聲霸和電視後面），左右各蓋一片有孔的鋁散熱片（各約 47 × 3），兩片中間留約 6 cm 空隙不蓋：電視和聲霸的線從空隙下到通道，再從第 2、3 格背板上面的穿線孔進櫃子（屋主 2026-12-09）。冷空氣從底板百葉進、經過機器，熱氣從中間兩扇門出去，一部分經穿線孔進通道、從檯面後面的散熱片出去。牆上的 HDMI 穿線管從電視後面接到左格後面的通道裡。第 3 格的背板上也裝一個插座 16（每格左右置中、下緣離地 30，在機器上方，插頭不會被機器擋住，數據機、交換器、監視器主機用；屋主 2026-12-09：中間兩格都要插座）。插座 7 裝在第 2 格裡面的背板上（掃地機器人、監視器主機用，左右置中、下緣離地約 30，屋主 2026-12-09：做在櫃子裡，背板不挖大洞）：牆上原位置留出線盒，線經背板後面的通道接到背板上的插座盒。第 2 格底板${WL ? '靠牆、緊鄰中間隔板挖一個ㄩ形缺口（約 6 × 3；底板其餘都做到牆）' : '靠背板、插座旁邊開一個小線孔（約 3 × 2.5）'}，掃地機器人充電座的線從這裡下到地上，充電座放在櫃子下面靠牆。插座 8 裝在懸空矮櫃南側板外面（橫的、在側板前後正中間，下緣離地約 30，屋主 2026-12-09），暗盒在第 1 格裡面，線從牆上經背板後面的通道拉過來。`,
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
    [[a, 0, zf + 2], [a, E0, zf + 2], [-14, 0, 0], `離地 ${E0}`],
    [[a, E0, zf + 2], [a, E1, zf + 2], [-14, 0, 0], '27'],
    [[a, E1, zf + 2], [a, TOP, zf + 2], [-30, 0, 0], `檯面 ${CH}`],
    [[b, H, zb], [b, H, D / 2], [8, 8, 0], '深 35'],
    ...net.map(([y0, y1]) => [[A.x0 + 2, y0, zf], [A.x0 + 2, y1, zf], [5, 0, 0], `淨 ${f1(y1 - y0)}`]), // clear height of each bay
    ...[0, 1, 2, 3].map(i => [
      [c0 + 3, lo + i * TVL.pitch + tC, zf],
      [c0 + 3, lo + (i + 1) * TVL.pitch, zf],
      [5, 0, 0],
      `淨 ${f1(TVL.pitch - tC)}`,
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
    notch: { y0: NA[0], y1: NA[1], z0: NA[2], z1: NA[3], x0: a, x1: b },
  };
}

// a drawer on runners: the front slides out (+z) by `slide` when opened
