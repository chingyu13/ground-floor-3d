// #tv_short_testing: a low TV console, a display cabinet and a side table on legs, after the owner's reference photo; #tv_wall is untouched
const TVS = { W: 3, R: 6, D: 35, leg: 15, lowH: 50, tallH: 120, lowL: 210, tallW: 60, sideW: 50, sideH: 53, lap: 12, right: 'tall' }; // right: what stands north of the console
function tvShortDetail(house) {
  // house: built as a piece of 方案 4, without the borrowed floor
  const g = new THREE.Group(),
    stuff = new THREE.Group(),
    doors = [],
    { W, R, D, leg, lowH, tallH, tallW, sideW, sideH, lap } = TVS,
    { T, DR } = DT,
    zb = -D / 2,
    zf = D / 2 - DR,
    cream = house
      ? D3.paint()
      : new THREE.MeshStandardMaterial({ color: new THREE.Color('#dad0c2').convertSRGBToLinear(), roughness: 0.6 }), // in the house: the house's own materials, so the colour picker reaches them
    walnut = house ? D3.oak() : D3.oak().clone(),
    glass = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#6b5442').convertSRGBToLinear(),
      transparent: true,
      opacity: 0.32,
      roughness: 0.1,
      depthWrite: false,
    }),
    brass = mat('#b8975a', { metalness: 0.6, roughness: 0.35 }),
    f1 = v => +v.toFixed(1);
  if (!house) {
    walnut.userData = {}; // a clone carries the tone record as plain data
    walnut.color = new THREE.Color('#5f4636').convertSRGBToLinear();
  }
  // along the wall from the south: side table, console (lapped 12 by the table top), display cabinet
  const tv = TVW.mid.tv, // the television stays where #tv_wall has it; the console is centred under it
    tall = TVS.right === 'tall',
    tx = 199.5 - TVW.mid.tall - TVW.mid.disp, // south face of #tv_wall's tall block
    lowL = tall ? 2 * (tx - tv) : TVS.lowL, // beside the tall block the console runs up to it (219, the old floating cabinet's length), its north end square
    c0 = tv - lowL / 2,
    c1 = c0 + lowL,
    s0 = c0 - sideW + lap,
    t0 = c1 + 2,
    t1 = t0 + tallW,
    ga = new THREE.Group(), // the display cabinet and what stands in it: can be hidden
    sa = new THREE.Group();
  let G = g;
  g.add(ga);
  stuff.add(sa);
  // the wood sleeve: a rounded frame (top, sides, bottom) W thick, the full depth
  const RI = R - W, // inside radius of a rounded frame corner
    rr = (q, x0, y0, x1, y1, r, rl = r) => {
      // rl: radius of the two left corners
      q.moveTo(x0 + rl, y0);
      q.lineTo(x1 - r, y0);
      q.absarc(x1 - r, y0 + r, r, -Math.PI / 2, 0);
      q.absarc(x1 - r, y1 - r, r, 0, Math.PI / 2);
      q.lineTo(x0 + rl, y1);
      q.absarc(x0 + rl, y1 - rl, rl, Math.PI / 2, Math.PI);
      q.absarc(x0 + rl, y0 + rl, rl, Math.PI, 1.5 * Math.PI);
    },
    sleeve = (x0, x1, y0, y1, sq, ri = 0.3) => {
      // ri: inside radius of the left corners (the drawer fronts there are rounded to match)
      const sh = new THREE.Shape(),
        hole = new THREE.Path();
      if (sq) {
        // sq: the top and bottom run square to the right end; a cream end panel stands between them
        sh.moveTo(x1, y0);
        sh.lineTo(x0 + R, y0); // absarc draws no line to its start on an empty path
        sh.absarc(x0 + R, y0 + R, R, 1.5 * Math.PI, Math.PI, true);
        sh.absarc(x0 + R, y1 - R, R, Math.PI, Math.PI / 2, true);
        sh.lineTo(x1, y1);
        sh.lineTo(x1, y1 - W);
        sh.lineTo(x0 + W + ri, y1 - W);
        sh.absarc(x0 + W + ri, y1 - W - ri, ri, Math.PI / 2, Math.PI);
        sh.lineTo(x0 + W, y0 + W + ri);
        sh.absarc(x0 + W + ri, y0 + W + ri, ri, Math.PI, 1.5 * Math.PI);
        sh.lineTo(x1, y0 + W);
        dBoard(G, W, y1 - y0 - 2 * W, D, cream, x1 - W / 2, y0 + W, 0);
      } else {
        rr(sh, x0, y0, x1, y1, R);
        rr(hole, x0 + W, y0 + W, x1 - W, y1 - W, 0.3, ri); // square inside: the carcass fits
        sh.holes.push(hole);
      }
      return P(G, new THREE.ExtrudeGeometry(sh, { depth: D, bevelEnabled: false, curveSegments: 10 }), walnut, 0, 0, zb);
    },
    legsAt = (xs, r = 2) => {
      for (const x of xs) for (const z of [zb + 5, D / 2 - 5]) Cyl(G, r, r * 0.65, leg, walnut, x, 0, z, 16);
    },
    knob = (pv, x, y) => P(pv, new THREE.SphereGeometry(1.1, 14, 10), brass, x, y, DR + 0.9),
    plain = (d, m = cream) => {
      d.leaf.material = d.mat = m;
    },
    // a frameless glass door: the leaf is the pane
    glassDoor = (x0, x1, y0, y1, side, label, part) => {
      const d = dDoor(G, doors, x0, x1, y0, y1, zf, side, label, { part, handle: true }),
        w = x1 - x0 - DT.gap,
        h = y1 - y0 - DT.gap;
      plain(d, glass);
      d.leaf.scale.z = 0.45;
      knob(d.pv, d.s * (w - 2.5), h / 2);
      return d;
    },
    drawer = (x0, x1, y0, y1, inner, label, part, dep = D - 6) => {
      const d = dDrawer(G, doors, x0, x1, y0, y1, zf, dep, label, { part, inner });
      plain(d);
      d.pv.remove(d.pv.children.find(o => o.position.z === DR + 0.4)); // the kit's bar pull: round knobs here
      knob(d.pv, 0, (y1 - y0) / 2);
      return d;
    },
    // round one left corner of a drawer front, to follow the frame's inside corner
    roundLeft = (d, up) => {
      d.leaf.geometry.computeBoundingBox();
      const b = d.leaf.geometry.boundingBox,
        r = RI - DT.gap / 2,
        q = new THREE.Shape(),
        h = Math.PI / 2;
      if (up) {
        q.moveTo(b.min.x, b.min.y);
        q.lineTo(b.max.x, b.min.y);
        q.lineTo(b.max.x, b.max.y);
        q.lineTo(b.min.x + r, b.max.y);
        q.absarc(b.min.x + r, b.max.y - r, r, h, 2 * h);
      } else {
        q.moveTo(b.min.x, b.max.y);
        q.lineTo(b.min.x, b.min.y + r);
        q.absarc(b.min.x + r, b.min.y + r, r, 2 * h, 3 * h);
        q.lineTo(b.max.x, b.min.y);
        q.lineTo(b.max.x, b.max.y);
      }
      d.leaf.geometry = new THREE.ExtrudeGeometry(q, { depth: b.max.z - b.min.z, bevelEnabled: false, curveSegments: 8 }).translate(
        0,
        0,
        b.min.z,
      );
    };

  // A: display cabinet: glass door over two drawers
  const ym = leg + 46,
    a0 = t0 + W,
    a1 = t1 - W,
    ad = (leg + W + ym) / 2,
    r0 = tall ? tx : t0,
    r1 = tall ? 199.5 : t1,
    rH = tall ? TVL.H : tallH;
  if (tall) {
    // the tall block of #tv_wall (cupboard, display cells, low cupboard, top box) without its floating cabinet, in this page's colours
    const o = tvWallDetail(D), // the console's depth, so the fronts line up
      keep = q => new THREE.Box3().setFromObject(q).min.x > r0 - 1,
      paint = D3.paint(),
      oak = D3.oak();
    for (const q of [...o.group.children]) if (keep(q)) ga.add(q);
    for (const q of [...o.stuff.children]) if (keep(q)) sa.add(q);
    // the three open display shelves: front corner on the open (television) side rounded like the console's, R
    for (const q of ga.children) {
      if (!q.isMesh || q.material !== oak) continue;
      q.geometry.computeBoundingBox();
      const { min, max } = q.geometry.boundingBox;
      if (Math.abs(max.y - min.y - 2) > 0.01 || min.y < TVL.low + 1 || max.z - min.z < 20) continue;
      const sh = new THREE.Shape(); // drawn in (x, -z), then laid flat
      sh.moveTo(min.x + R, -max.z);
      sh.lineTo(max.x, -max.z);
      sh.lineTo(max.x, -min.z);
      sh.lineTo(min.x, -min.z);
      sh.lineTo(min.x, -max.z + R);
      sh.absarc(min.x + R, -max.z + R, R, Math.PI, 1.5 * Math.PI, false);
      q.geometry = new THREE.ExtrudeGeometry(sh, { depth: 2, bevelEnabled: false, curveSegments: 10 })
        .rotateX(-Math.PI / 2)
        .translate(0, min.y, 0);
    }
    ga.traverse(q => {
      if (q.material === paint) q.material = cream;
      else if (q.material === oak) q.material = walnut;
    });
    for (const d of o.doors)
      if (d.part !== 'E') {
        d.part = 'A';
        d.mat = d.leaf.material;
        doors.push(d);
      }
  } else {
    const A = dCarcass(ga, a0, a1, leg + W, tallH - W, zb, zf, cream);
    dShelf(ga, A, ym - T, true);
    dShelf(ga, A, ym + 28, false);
    G = ga;
    drawer(a0, a1, leg + W, ad, [A.x0, A.x1], '展示櫃抽屜下', 'A');
    drawer(a0, a1, ad, ym, [A.x0, A.x1], '展示櫃抽屜上', 'A');
    glassDoor(a0, a1, ym, tallH - W, 'R', '展示櫃玻璃門', 'A');
    sleeve(t0, t1, leg, tallH);
    legsAt([t0 + 8, t1 - 8]);
    G = g;
  }

  // B: console: two drawers, glass bay for the machines, one door
  const top = lowH - W,
    bot = leg + W,
    b0 = c0 + W,
    b1 = c1 - W,
    q = (lowL - 2 * W) / 4, // four equal fronts
    p1 = c0 + W + q,
    p2 = c0 + W + 3 * q,
    Bx = dCarcass(g, b0, b1, bot, top, zb, zf, cream);
  for (const x of [p1, p2]) dBoard(g, T, Bx.y1 - Bx.y0, Bx.zf - Bx.zb, cream, x, Bx.y0, (Bx.zb + Bx.zf) / 2);
  const mid = (bot + top) / 2;
  roundLeft(drawer(b0, p1, bot, mid, [Bx.x0, p1 - T / 2], '矮櫃抽屜下', 'B', D - 10), false);
  roundLeft(drawer(b0, p1, mid, top, [Bx.x0, p1 - T / 2], '矮櫃抽屜上', 'B', D - 10), true);
  glassDoor(p1, (p1 + p2) / 2, bot, top, 'L', '矮櫃玻璃門左', 'B');
  glassDoor((p1 + p2) / 2, p2, bot, top, 'R', '矮櫃玻璃門右', 'B');
  dShelf(g, { ...Bx, zb: zb + 4 + DT.BK }, mid, false, p1 + T / 2, p2 - T / 2); // stops at the bay's own back panel
  const dr = dDoor(g, doors, p2, b1, bot, top, zf, 'R', '矮櫃門', { part: 'B', handle: true });
  plain(dr);
  knob(dr.pv, dr.s * (b1 - p2 - DT.gap - 3), (top - bot) / 2);
  dShelf(g, { ...Bx, zb: zb + 4 + DT.BK }, mid, false, p2 + T / 2, Bx.x1);
  if (tall) dr.max = Math.PI / 2; // stops at 90°, clear of the tall block's door beside it
  sleeve(c0, c1, leg, lowH, tall, RI);
  legsAt([c0 + 16, p1, p2, c1 - 16]); // end legs set in: the side table's bottom slides under
  // the whole back panel stands 4 off the wall: one wiring and air channel behind the console, end to end (owner 2026-12-14)
  const zk = zb + 4;
  {
    // one long slot through the back of the glass bay's lower tier: wires now, a Panasonic 1-gang outlet later (official opening at least 5.1 high; module about 4.4, owner's photo 2026-12-17)
    const xm = (p1 + p2) / 2,
      sw = 46,
      s0y = mid - 8,
      s1y = s0y + 5.5,
      z = zk + DT.BK / 2,
      h = Bx.y1 - Bx.y0;
    g.remove(
      g.children.find(o => o.isMesh && Math.abs(o.position.z - (zb + DT.BK / 2)) < 0.01 && Math.abs(o.position.x - (b0 + b1) / 2) < 0.01),
    ); // the carcass's back at the wall
    dBoard(g, xm - sw / 2 - Bx.x0, h, DT.BK, cream, (Bx.x0 + xm - sw / 2) / 2, Bx.y0, z);
    dBoard(g, Bx.x1 - xm - sw / 2, h, DT.BK, cream, (Bx.x1 + xm + sw / 2) / 2, Bx.y0, z);
    dBoard(g, sw, s0y - Bx.y0, DT.BK, cream, xm, Bx.y0, z);
    dBoard(g, sw, Bx.y1 - s1y, DT.BK, cream, xm, s1y, z);
  }
  for (const s of [-1, 1]) {
    const x = (p1 + p2) / 2 + s * q * 0.5;
    for (const y of [leg - 0.3, Bx.y0]) B(g, 30, 0.3, 10, '#b9bdc1', x, y, 2); // louver through the bottom, under each machine
    for (let k = -2; k <= 2; k++) for (const y of [leg - 0.4, Bx.y0 + 0.1]) B(g, 28, 0.3, 0.6, holeM(), x, y, 2 + k * 1.8);
  }

  // C: side table, built like the seller's solid-wood one (owner's photo 2026-12-14): two C frames, front and back, square outside and
  // rounded only in the inside corners, with a flat top on them and a bottom board between them; open towards the console.
  // Heights answer the console (owner's second photo): the top arm is level with the console's top, only the thin top board laps over it
  {
    const x2 = s0 + sideW,
      A = 4, // post and top arm
      FT = 3.5, // frame thickness
      PT = 2, // top board
      RF = 6,
      y1 = sideH - PT,
      rg = R + y1 - lowH, // the top arm ends in a curve round the console's corner, the same gap all the way (owner 2026-12-14)
      lapT = R, // the top board alone runs on over the console, to where that curve ends
      h = Math.PI / 2,
      q = new THREE.Shape();
    q.moveTo(x2, 0);
    q.lineTo(s0, 0);
    q.lineTo(s0, y1);
    q.lineTo(c0 + R, y1);
    q.absarc(c0 + R, lowH - R, rg, h, Math.PI - Math.asin((y1 - A - lowH + R) / rg), false);
    q.lineTo(s0 + A + RF, y1 - A);
    q.absarc(s0 + A + RF, y1 - A - RF, RF, h, 2 * h, false);
    q.lineTo(s0 + A, W + RF);
    q.absarc(s0 + A + RF, W + RF, RF, 2 * h, 3 * h, false);
    q.lineTo(x2, W);
    for (const z of [zb, D / 2 - FT])
      P(g, new THREE.ExtrudeGeometry(q, { depth: FT, bevelEnabled: false, curveSegments: 10 }), walnut, 0, 0, z);
    TB(g, c0 + lapT - s0 + 0.5, PT, D + 0.5, walnut, (s0 - 0.5 + c0 + lapT) / 2, y1, 0.25); // top board, a little proud at the outer end and the front
    TB(g, A, A, D - 2 * FT, walnut, s0 + A / 2, y1 - A, 0); // rail between the two posts, under the top
    TB(g, sideW, T, D - 2 * FT, walnut, s0 + sideW / 2, W - T, 0); // bottom board between the two bottom arms
  }

  // television on the wall, soundbar on the console: not the carpenter's, so they go with the 'things' switch
  B(stuff, 123, 71, 3.5, '#101113', tv, 80, zb + 3.5, 0.6);
  B(stuff, 121, 69, 0.2, mat('#171b20', { roughness: 0.15 }), tv, 81, zb + 5.4);
  B(stuff, 92, 6, 9, D3.ink(), tv, lowH, -4, 2);

  // what goes inside and on top
  const gx = (p1 + p2) / 2;
  stuffBox(stuff, 30, 5, 22, '#1c1d20', gx - 22, Bx.y0, 0);
  stuffBox(stuff, 30, 6, 22, '#f2f2f0', gx - 22, mid + T, 0);
  stuffBox(stuff, 38, 6, 26, '#2b2d30', gx + 22, Bx.y0, 0);
  stuffBox(stuff, 23, 4.5, 17, '#1c1d20', gx + 22, mid + T, 0);
  stuffBox(stuff, 30, 10, 24, '#d8d2c4', (p2 + c1) / 2, Bx.y0, 0);
  stuffBox(stuff, 26, 12, 24, D3.linen(), s0 + 20, W, 0);
  for (const [k, x, y, par = sa] of [
    ['vase_white', t0 + 14, ym],
    ['owls', t1 - 18, ym],
    ['stone_ball', t0 + 14, ym + 28 + T],
    ['camel', t1 - 18, ym + 28 + T],
    ['salt_lamp', t0 + 16, tallH],
    ['photo_family', t1 - 16, tallH],
    ['mosaic_lamp', c1 - 16, lowH, stuff],
    ['bottle_ledao', c1 - 40, lowH, stuff],
    ['poinsettia', s0 + 20, sideH, stuff],
  ])
    if (par === stuff || !tall) decor(par, k, x, y, 0);

  const parts = [
    tall
      ? {
          key: 'A',
          name: '原本的高櫃',
          dim: `${f1(r1 - r0)} × ${rH} × ${D}`,
          box: [r0, 0, zb, r1, rH, D / 2],
          text: '跟 #tv_wall 的高櫃那一組一樣：高櫃主體、展示格下櫃、木紋展示格、頂箱，寬、高和裡面的配置都沒變，深度一樣 35、跟矮櫃正面齊平，三片展示層板朝電視那側的前角導圓 R6（跟矮櫃的圓角一樣），顏色換成這一頁的奶油白和木紋。拿掉的只有電視下面的懸空矮櫃，換成左邊有腳的矮櫃和邊几。原本從高櫃穿到懸空矮櫃的線、背板後面的走線通道，這一版要重新配。',
        }
      : {
          key: 'A',
          name: '展示櫃',
          dim: `${tallW} × ${tallH} × ${D}`,
          box: [t0, 0, zb, t1, tallH, D / 2],
          text: `腳高 ${leg}。上面一扇無框玻璃門（整片茶色玻璃），裡面一片活動層板；下面兩個抽屜（各 ${f1(ad - leg - W)} 高）。外面包一圈 3 cm 木紋框（上、下、兩側，四個角導圓 R6），奶油白的箱體和門片嵌在框裡、跟框前緣齊平。120 高又站在腳上，背後上緣用兩片防傾鐵片鎖牆。`,
        },
    {
      key: 'B',
      name: '電視矮櫃',
      dim: `${f1(lowL)} × ${lowH} × ${D}`,
      box: [c0, 0, zb, c1, lowH, D / 2],
      text: `腳高 ${leg}（8 支，中間兩片隔板下面也有），掃地機器人進得去。由左到右：兩個抽屜、無框玻璃門兩扇（中間沒有隔板，放機上盒、監視器主機、數據機，隔著玻璃遙控器收得到）、一扇門，四格門面等寬，各 ${f1(q)}。外面包一圈 3 cm 木紋框（${tall ? '左邊兩個角導圓 R6；右邊靠高櫃那端是直角、跟高櫃緊貼，那片側板是奶油白，夾在木紋檯面和底板之間（檯面蓋過側板）' : '四個角導圓 R6'}），檯面就是框的上面那片，${f1(lowL)} 長；箱體和門片嵌在框裡。整片背板離牆 4 cm，櫃子後面從頭到尾留一條走線、散熱的通道（抽屜深 ${D - 10}，各格淨深約 ${f1(D - 4 - DT.BK - DT.DR)}）；背板在玻璃格下面那一層開一條橫的長孔（約 46 × 5.5，下緣離地約 ${f1(mid - 8)}），只走線（插座不能裝在這條孔上：面板左右兩支螺絲間距 8.35，會落在孔裡鎖不住；要裝插座另外開 7.5 × 5.5 的孔）；底板在兩台機器正下方各開一個鋁通風百葉（約 30 × 10，連下面那片木紋框一起穿透）。檯面後緣的散熱槽、插座位置還沒定。`,
    },
    {
      key: 'C',
      name: '邊几',
      dim: `${sideW} × ${sideH} × ${D}`,
      box: [s0, 0, zb, s0 + sideW, sideH, D / 2],
      text: `木紋色，照賣家實木邊几的接法：前後各一個 C 字形的框（立柱和上橫臂 4 × 3.5，下橫臂 3 高），外側的角是直角，只有裡面的轉角導圓 R6；上面一片 2 cm 桌板壓在兩個框上，下面一片底板夾在兩個框中間，外側兩支立柱之間是空的、上面一支橫料連起來。高度跟矮櫃呼應：上橫臂跟矮櫃的檯面同一個高度帶（47～51），它的尾端做成內凹的弧線，順著矮櫃的圓角繞（同心圓弧，中間一路留 1 cm 的縫）；只有那片 2 cm 桌板伸到矮櫃檯面上方（蓋住 6 cm，離檯面 1 cm），所以桌面只比矮櫃高 ${sideH - lowH}（桌面高 ${sideH}）。下面那層貼地伸進矮櫃底下 ${lap}。沒有背板。可以整個拉出來用（賣家那款底下有輪子，圖上沒畫）。`,
    },
  ];
  const zd = zf + 2,
    dims = [
      [[s0, rH, zd], [r1, rH, zd], [0, 26, 0], `總寬 ${f1(r1 - s0)}`, 'A'],
      [[s0, sideH, zd], [s0 + sideW, sideH, zd], [0, 30, 0], `邊几 ${sideW}`],
      [[c0, lowH, zd], [c1, lowH, zd], [0, 22, 0], `矮櫃 ${f1(lowL)}`],
      [[r0, rH, zd], [r1, rH, zd], [0, 11, 0], `${tall ? '高櫃' : '展示櫃'} ${f1(r1 - r0)}`, 'A'],
      [[r1, 0, zd], [r1, rH, zd], [16, 0, 0], `高 ${rH}`, 'A'],
      [[c1 - 20, 0, zd], [c1 - 20, leg, zd], [0, 0, 8], `腳 ${leg}`],
      [[c0 + 30, 0, zd], [c0 + 30, lowH, zd], [0, 0, 8], `高 ${lowH}`],
      [[s0, 0, zd], [s0, sideH, zd], [-12, 0, 0], `高 ${sideH}`],
      ...[0, 1, 2, 3].map(i => [[b0 + i * q, top, zd], [b0 + (i + 1) * q, top, zd], [0, 8, 0], `${f1(q)}`]),
      [[s0, sideH, zb], [s0, sideH, D / 2], [-8, 8, 0], `深 ${D}`],
    ];
  const m = {
    group: g,
    stuff,
    doors,
    parts,
    dims,
    center: [(s0 + r1) / 2, tall ? 125 : 70, 0],
    span: r1 - s0,
    mode: ['r:' + TVS.right],
    wallZ: zb - 0.1,
    hide: [{ key: 'A', label: tall ? '高櫃' : '展示櫃', objs: [ga, sa] }],
    facts: [
      ['總寬', f1(r1 - s0)],
      ['最高', rH],
      ['深', D],
    ],
  };
  if (!house) coatTestFloor(m, /^系統櫃・電視(牆|矮櫃)/, zb + 17.5); // the floor the house will really have
  grainUV(m.group);
  return m;
}
DETAILS.tv_short_testing = {
  title: '電視牆・矮櫃款（試做）',
  short: '電視矮櫃試做',
  match: /^系統櫃・電視矮櫃/, // the piece in 方案 4
  modes: [
    ['r:tall', '右邊：原本的高櫃'],
    ['r:show', '右邊：玻璃展示櫃'],
  ],
  setMode: k => (TVS.right = k.slice(2)),
  sub: '試做版，照參考照片的款式：有腳的電視矮櫃和邊几靠西牆，電視掛牆；右邊可以切換原本的高櫃或照片上的玻璃展示櫃。顏色換成現在的配色：奶油白櫃身和門片、木紋檯面和腳、茶色玻璃。原版（做到 253 高的系統櫃）還在 #tv_wall。',
  facts: [],
  common: false,
  spec: [
    ['腳', '木紋色圓錐腳，高 15'],
    ['玻璃', '茶色強化玻璃'],
    ['把手', '銅色圓形'],
  ],
  build: tvShortDetail,
  hardware: [
    '櫃身、門片、抽屜面板：奶油白 18 mm；背板 8 mm。外框（檯面、兩側、底）：3 cm 木紋板，四個角導圓 R6。腳：木紋色圓錐腳，高 15。',
    '玻璃門：整片茶色強化玻璃，沒有框，玻璃門專用鉸鏈，銅色圓把手。',
    '抽屜：三節式鋼珠滑軌。門和抽屜都用銅色圓形小把手，不用反彈器。',
  ],
  notes: [
    '這是試做，給業主比較風格用，不是施工版。',
    '跟照片左右相反：展示櫃放在北邊（靠隔間櫃那頭）、邊几在南邊。電視位置跟原版一樣，矮櫃對著電視置中；邊几因此落在原版南邊留空的那 52 cm 裡。',
    '門和抽屜嵌在木紋框裡面（入柱），鉸鏈要用入柱款。',
    '右邊選玻璃展示櫃時，收納比原版少很多：原版的高櫃（文件）、頂箱和木紋展示格都沒有了。',
    '牆上的插座和弱電出線盒還沒有配這一版：原版藏在櫃子後面的，這一版有些會露出來。',
    '尺寸是我照照片的比例抓的，不是量的。',
  ],
  quote: ['試做版，不報價。'],
};
