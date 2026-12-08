function tvWallDetail() {
  const g = new THREE.Group(),
    stuff = new THREE.Group(),
    doors = [],
    D = 35,
    zb = -D / 2,
    zf = D / 2 - DT.DR,
    oak = D3.oak();
  const k = TVW.mid,
    b = 199.5,
    t0 = b - k.tall,
    c0 = t0 - k.disp,
    a = k.a,
    lo = TVL.low,
    hi = TVL.top,
    H = TVL.H,
    mA = (t0 + b) / 2,
    mE = (a + c0) / 2;
  const piano = !!(world && world.pianoAt === 'divider');
  B(g, b - c0, 8, D - 6, D3.dark(), (b + c0) / 2, 0, -3); // recessed plinth under the tall part

  // A: tall cupboard body
  const A = dCarcass(g, t0, b, 8, hi, zb, zf);
  const T = DT.T,
    pL = mA - T / 2,
    pR = mA + T / 2;
  dShelf(g, A, lo - T, true);
  dPartition(g, A, mA, A.y0, lo - T, piano ? [A.y0 + 4, lo - T - 4, A.zb + 6.5, A.zf - 8] : null); // centre panel under the files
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
  const Bx = dCarcass(g, c0, t0, 8, lo, zb, zf);
  dShelf(g, Bx, 49, false);
  dGrommet(g, c0 + DT.T / 2, 31, -6, 'x');
  for (let i = 0; i < 5; i++) B(g, 18, 0.8, 0.3, holeM(), (c0 + t0) / 2, 62 + i * 3, Bx.zb + 0.2);
  dDoor(g, doors, c0, t0, 8, lo, zf, 'L', '展示格下門', { part: 'B' });
  // C: open teak display cells lo..hi
  TB(g, 2, hi - lo, D, oak, t0 - 1, lo, 0);
  TB(g, t0 - 2 - c0, hi - lo, 1.5, oak, (c0 + t0 - 2) / 2, lo, zb + 0.75);
  for (let i = 0; i < 4; i++) {
    const y = lo + i * TVL.pitch;
    TB(g, t0 - 2 - c0, 2, D - 1.5, oak, (c0 + t0 - 2) / 2, y, 0.75);
    B(stuff, t0 - 8 - c0, 0.6, 1, D3.led(), (c0 + t0 - 2) / 2, y + TVL.pitch - 0.6, zf - 3); // owner's battery strip
    d3Deco(stuff, c0 + 3, t0 - 3, y + 2, -1, TVL.pitch - 2, [23, 42, 57, 34][i]);
  }
  // D: top box hi..253 over A and C
  const Dx = dCarcass(g, c0, b, hi, H, zb, zf);
  dPartition(g, Dx, t0);
  dDoor(g, doors, c0, t0, hi, H, zf, 'L', '頂箱左', { part: 'D' });
  dDoor(g, doors, t0, mA, hi, H, zf, 'L', '頂箱中', { part: 'D' });
  dDoor(g, doors, mA, b, hi, H, zf, 'R', '頂箱右', { part: 'D' });
  // E: floating cabinet
  const E = dCarcass(g, a, c0, 18, 45, zb, zf),
    q = (c0 - a) / 4;
  dPartition(g, E, mE);
  for (const [x0, x1, s, n] of [
    [a, a + q, 'L', '矮櫃 1'],
    [a + q, mE, 'R', '矮櫃 2'],
    [mE, mE + q, 'L', '矮櫃 3'],
    [mE + q, c0, 'R', '矮櫃 4'],
  ])
    dDoor(g, doors, x0, x1, 18, 45, zf, s, n, { part: 'E' });
  TB(g, c0 - a, 3, D, oak, mE, 45, 0);
  B(stuff, c0 - a - 14, 0.8, 1.6, D3.led(), mE, 17, zf - 8); // owner's battery strip
  for (const x of [a + 6, c0 - 6]) B(g, 5, 5, 4, metalM(), x, 45 - DT.T - 5, E.zb + 2); // hanging brackets into the wall
  for (const x of [k.tv - 30, k.tv + 30]) {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 3.4, 20), holeM());
    c.position.set(x, 46.5, zb + 6);
    g.add(c);
  }
  {
    // NVR bay (doors 3-4, next to the router): grille in the bottom, grille at the back of the top, cable holes in the back and the partition
    const x = mE + 65,
      vent = (y, z, w, d) => {
        B(g, w, 0.25, d, metalM(), x, y, z);
        for (let i = 0; i < Math.floor(w / 2.5); i++) B(g, 1, 0.3, d - 2, holeM(), x - w / 2 + 1.5 + i * 2.5, y, z);
      };
    vent(17.7, 0, 30, 10);
    vent(48, zb + 4.5, 40, 5);
    B(g, 12, 6, 0.3, holeM(), x - 24, 37, E.zb + 0.2);
    dGrommet(g, mE, 38, zb + 6, 'x');
    B(stuff, 38, 6, 28, '#2b2d30', x, 18 + DT.T, -1, 0.8); // monitor recorder
  }
  // television on its own wall bracket, soundbar on the top
  const tv = k.tv;
  B(g, 123, 71, 3.5, '#101113', tv, 80, zb + 2.4, 0.6);
  B(g, 121, 69, 0.2, mat('#171b20', { roughness: 0.15 }), tv, 81, zb + 4.3);
  B(g, 92, 6, 9, D3.ink(), tv, 48, -4, 2);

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
  stuffBox(stuff, 22, 4, 16, '#f4f4f2', (c0 + t0) / 2, 49 + DT.T, -2);
  for (const s of [-1, 1]) B(stuff, 0.8, 12, 0.8, '#f4f4f2', (c0 + t0) / 2 + s * 8, 53, -9); // router
  stuffBox(stuff, 26, 5, 6, '#e8e8e6', (c0 + t0) / 2, Bx.y0, 4); // power strip
  stuffBox(stuff, 30, 5, 22, '#1c1d20', a + 30, E.y0, -2);
  stuffBox(stuff, 30, 6, 22, '#f2f2f0', a + 30, E.y0 + 5, -2); // set-top box, game console
  stuffBox(stuff, 22, 16, 22, '#7c4a36', c0 - 14, E.y0, -3); // remotes basket
  const vac = Cyl(stuff, 17, 17, 9, mat('#2b2d31', { roughness: 0.4 }), a + 70, 0, 6, 28);
  vac.castShadow = true; // robot vacuum fits under (18 cm)
  const pl = new THREE.Group();
  pl.position.set(a + 20, 48, 0);
  plant(pl, 28, 28, 42, '#efece6', 3);
  stuff.add(pl);

  const sh = [49, lo - T, lo + 33, lo + 66, lo + 99],
    f1 = v => +v.toFixed(1),
    net = [...[A.y0, ...sh.map(y => y + T)].map((y, i) => [y, [...sh, A.y1][i]]), [Dx.y0, Dx.y1]]; // bays bottom to top, then the top box
  const parts = [
    {
      key: 'A',
      name: '高櫃主體',
      dim: `${f1(b - t0)} × ${hi - 8} × 35`,
      box: [t0, 8, zb, b, hi, D / 2],
      text: `中立板（在門縫後面）從櫃底到 ${lo + TVL.pitch}，撐住 ${lo} 和 ${lo + TVL.pitch} 兩片固定層板，這兩層放文件（較重）。下段每邊一片活動層板；上面兩片活動層板全寬、不加中立板，只承輕物。每格淨高由下往上 ${net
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
      text: '側板開線孔通到懸空矮櫃，背板開散熱孔。',
    },
    {
      key: 'C',
      name: '柚木展示格',
      dim: `${f1(t0 - c0)} × ${hi - lo}，四格各 ${TVL.pitch}`,
      box: [c0, lo, zb, t0, hi, D / 2],
      text: '開放格，每格淨高 31（層板 2 cm）。朝電視那側不加側板。',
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
      dim: `${f1(c0 - a)} × 27 × 35，離地 18`,
      box: [a, 18, zb, c0, 48, D / 2],
      text: '上面 3 cm 柚木檯面，後方開兩個線孔（電視、聲霸）。離地 18，掃地機器人進得去。右邊那格（門 3、4 後面，靠路由器那側）放監視器主機，會發熱：底板在主機正下方開一個鋁製通風百葉（約 30 × 10），檯面後緣靠牆開一條鋁格柵出風口（約 40 × 5，離牆 2～7，在電視下方），冷空氣從櫃子下面進、熱空氣從後上方出去。背板在主機後面開線孔（約 12 × 6），中立板開一個 φ6 線孔讓線通到左邊那格。',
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
    [[a, 45, zf + 2], [a, 48, zf + 2], [-30, 0, 0], '檯面 3'],
    [[b, H, zb], [b, H, D / 2], [8, 8, 0], '深 35'],
    ...net.map(([y0, y1]) => [[A.x0 + 2, y0, zf], [A.x0 + 2, y1, zf], [5, 0, 0], `淨 ${f1(y1 - y0)}`]), // clear height of each bay
    ...[0, 1, 2, 3].map(i => [
      [c0 + 3, lo + i * TVL.pitch + 2, zf],
      [c0 + 3, lo + (i + 1) * TVL.pitch, zf],
      [5, 0, 0],
      `淨 ${TVL.pitch - 2}`,
    ]),
  ];
  return { group: g, stuff, doors, parts, dims, center: [(a + b) / 2, 125, 0], span: b - a };
}

// a drawer on runners: the front slides out (+z) by `slide` when opened
