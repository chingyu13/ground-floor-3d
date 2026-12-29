// Office / living-room divider
// fluted walnut doors and a line light under the counter (decided, owner 2026-12-25); sizes as the seller's designer drew them (`SD`, owner 2026-12-27)
function dividerDetail() {
  const g = new THREE.Group(),
    stuff = new THREE.Group(),
    doors = [],
    oak = D3.oak(),
    p = D3.paint(),
    dark = D3.dark(),
    { T, D, L, box, posts, door, shelf } = SD;
  const f = D / 2,
    a = -DIV.L / 2,
    e = a + L,
    c = a + shelf,
    C = TVL.low,
    S = TVL.pitch,
    t = T,
    xs = c + t, // the staggered shelf starts here
    top = n => C + n * S,
    H = top(4),
    zf = f - T - 0.2, // the boxes' front edges, behind the doors
    zb = -f + T,
    yc = C - T,
    y0 = SD.kick + T, // inside: the bottom board's top
    y1 = yc - T,
    end = e - T, // where the last bay stops: the side door
    [dA, s1, s2, s3, s4, s5] = door.map(x => a + x),
    P1 = a + posts[0],
    P3 = a + posts[1],
    slat = dividerWalnut();
  const line = b => b.add(new THREE.LineSegments(new THREE.EdgesGeometry(b.geometry), edgeMat)) && b,
    edged = b => ((b.material = [p, p, p, p, slat, p]), b), // walnut edge band toward the living room
    side = (x, lo, hi, z0 = zb, z1 = zf) => edged(dBoard(g, T, hi - lo, z1 - z0, p, x, lo, (z0 + z1) / 2)),
    deck = (x0, x1, y, z0 = zb, z1 = zf) => edged(dBoard(g, x1 - x0, T, z1 - z0, p, (x0 + x1) / 2, y, (z0 + z1) / 2));
  // two boxes on their own sides, 5 off the floor, and the chair bay straight on the floor
  side(a + T / 2, SD.kick, yc); // stops above the phone cords
  for (const x of [box[1] - T / 2, box[1] + T / 2 + 0.05, box[2] - T / 2 - 0.1]) side(a + x, 0, yc);
  const inn = [
    [a + T, a + box[1] - T],
    [a + box[1] + T + 0.05, a + box[2] - T - 0.1],
  ].map(([x0, x1]) => ({ x0, x1, y0, y1, zb, zf }));
  inn.forEach(({ x0, x1 }, i) => {
    deck(x0, x1, SD.kick);
    deck(x0, x1, y1);
    const k0 = i ? x0 : a + SD.cord[0];
    line(TB(g, x1 - k0, SD.kick, T, slat, (k0 + x1) / 2, 0, zf - T / 2)); // plinth, walnut, behind the doors
  });
  side(P1, y0, y1);
  side(P3, y0, y1);
  const half = [y0, y1, zb, zb + 15]; // corner box: a partition in the back half only, the front half open full height (owner 2026-12-22)
  side(a + SD.half, ...half);
  const zc9 = zf - T; // chair bay: a fixed panel behind the slats
  deck(s5 + 1, end, y1, zb, zc9);
  deck(s5 + 1, end, 0, zb, zc9);
  line(TB(g, end - s5 - 1, yc, T, p, (s5 + 1 + end) / 2, 0, zf - T / 2));
  const SH = 44.2, // loose shelves
    bays = [
      [P1 + T / 2, inn[0].x1, inn[0]],
      [inn[1].x0, P3 - T / 2, inn[1]],
      [P3 + T / 2, inn[1].x1, inn[1]],
    ];
  for (const [x0, x1, n] of bays) dShelf(g, n, SH, false, x0, x1);
  {
    const z0 = zb + 15.2, // corner box and door 1's bay: one loose shelf in the open front half, across both (owner 2026-12-22)
      z1 = z0 + 15,
      x0 = inn[0].x0,
      x1 = P1 - T / 2;
    dBoard(g, x1 - x0, T, z1 - z0, p, (x0 + x1) / 2, SH, (z0 + z1) / 2).userData.shelf = '活';
    dPins(g, x0, x1, SH, [z0 + 3, z1 - 3]);
  }
  for (const b of sdPhoneCut(g, a, door[0] - 0.15, yc, SD.cord[1], f - T / 2, oak)) b.userData.plFace = 'front'; // fixed front of the corner box; left off the 內配 drawing, like a door
  // walnut back toward the office in three pieces, down to the floor
  sdPhoneCut(g, a, box[1], yc, SD.cord[1], -f + T / 2, oak);
  for (const [x0, x1] of [
    [box[1], box[2]],
    [box[2], L - T],
  ])
    line(TB(g, x1 - x0, yc, T, oak, a + (x0 + x1) / 2, 0, -f + T / 2));
  {
    const q = new THREE.Group();
    q.position.set(end, 0, 0);
    q.rotation.y = Math.PI / 2;
    g.add(q);
    const d = dDoor(q, doors, -f, f, 0.85, yc - SD.top + DT.gap / 2, 0, 'R', '東端側門（摺疊椅）', { part: 'B', latchIn: 8 });
    const w = 2 * f - DT.gap,
      skin = TB(d.pv, w + 0.1, yc - 1 - SD.top + 0.1, T + 0.1, oak, -w / 2, -0.05, T / 2);
    skin.userData.door = d;
  } // the teak end panel is a door: hinged on the office back panel, the chairs go in from the east end
  // door 1 opens east; 2+3 and 4+5 open as pairs
  [
    [dA, s1, 'R'],
    [s1, s2, 'L'],
    [s2, s3, 'R'],
    [s3, s4, 'L'],
    [s4, s5, 'R'],
    [s5, end, 'L'],
  ].forEach(([x0, x1, sd], i) => {
    const w = x1 - x0 - DT.gap,
      h = yc - 1 - SD.top;
    let d;
    if (i < 5)
      d = dDoor(g, doors, x0, x1, 0.85, yc - SD.top + DT.gap / 2, f - T, sd, `下櫃門 ${i + 1}`, {
        part: i < 3 ? 'A' : 'B',
        dr: SD_LEAF,
        max: i < 4 ? Math.PI / 2 : undefined, // back to back on one partition with the next door
      });
    else {
      // the chair bay's front is a fixed panel that looks like a door
      d = { s: 1, pv: new THREE.Group() };
      d.pv.position.set(x0 + DT.gap / 2, 1, f - T);
      g.add(d.pv);
      dBoard(d.pv, w, h, SD_LEAF, p, w / 2, 0, SD_LEAF / 2);
    }
    d.lit = sdSlats(d.pv, w, h, d.s, slat); // the strip stays under the counter: doorLight fades this as the door opens
  });
  {
    const q = detailCord(g, '燈線（黃）：隔間櫃線條燈 → 插座 10', ([x, y, z]) => [x + 65, y, z + 52.5]); // up through the notch, then into outlet 10 (owner 2026-12-25)
    if (q) B(g, 2.4, 2.8, 2.2, '#2b2d31', q[q.length - 1].x, 93, f - 0.9, 0.3).userData.cord = true; // its plug
    sdStrip(g, a, yc);
  }
  sdCounter(g, a, C, oak);
  sdCorner(g, a, C, S, oak); // open both ways like the stairs; the TV-wall tall cupboard's side closes it on the living-room side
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
  const linen = (x, y) => B(stuff, 28, 18, 24, D3.linen(), x + 17, y, 0, 1),
    cell = (v, w) => (v === 'box' ? linen : v ? (x, y) => decorCell(stuff, v, x - 1, x - 1 + w, y) : () => {});
  DECOR_DIV.corner.map(v => cell(v, c - a - t)).forEach((fn, r) => fn(a + t + 0.5, top(r)));
  staggerShelf(g, stuff, a, xs, t, D, C, S, oak, books);
  foldedChairs(stuff, end - 6.5 - DIV_CHAIR.cw / 2, T, zb, zc9); // clear of the hinge plates
  // what goes inside the base
  bays.forEach(([x0, x1, inn], i) => {
    const m = (x0 + x1) / 2,
      w = x1 - x0,
      y0 = inn.y0,
      y1 = SH + T;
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
      dim: `門 ${n1(s1 - dA)}／${n1(s2 - s1)}／${n1(s3 - s2)}`,
      box: [dA, 0, -f, s3, yc, f],
      text: '格柵門三扇，反彈器。門 1 鉸鏈在右邊；門 2、3 對開。每格一片活動層板。',
    },
    {
      key: 'B',
      name: '下櫃・檯面下面三格（門 4～6）',
      dim: `門 ${n1(s4 - s3)}／${n1(s5 - s4)}，固定板 ${n1(end - s5)}，側門 ${D}`,
      box: [s3, 0, -f, e, yc, f],
      text: `門 4、5 對開，打開是同一格（內寬約 ${n1(bays[2][1] - bays[2][0])}），一片活動層板。最後 ${n1(L - box[2])} 是摺疊椅格：朝客廳是固定格柵板，從東端的側門開；底板直接在地上，內高約 ${n1(y1 - T)}。`,
    },
    {
      key: 'C',
      name: '木紋檯面',
      dim: `${L} × ${D + SD.lip[1]} × 1.8，分兩片 ${SD.joint}＋${n1(L - SD.joint)}`,
      box: [a, yc, -f, e, C, f + SD.lip[1]],
      text: `上緣離地 ${C}，後面跟背板切齊；朝客廳比門板多出 ${SD.lip[1]}（離西端 ${SD.lip[0]} 起到東端，西邊直角段差，西段 ${SD.lip[0]} 在電視高櫃旁邊跟門板切齊），燈條貼在多出來那段底下。底下還有一片 1.8 的胡桃木頂板。接縫在書架最東邊的立板正下方。`,
    },
    {
      key: 'D',
      name: '錯落階梯書架',
      dim: `由下往上寬 ${STAG.w.join('／')}，頂 ${[1, 2, 3, 4].map(top).join('／')}`,
      box: [c, C, -f, xs + STAG.w[0], H, f],
      text: `18 mm 板，兩面開放，深 ${D}、每層淨高 ${n1(S - t)}。層板都鎖死。最下層分兩格（${n1(STAG.split[0] - t / 2)}／${n1(STAG.w[0] - t - STAG.split[0] - t / 2)}），第二層兩格（${n1(STAG.split[1] - t / 2)}／${n1(STAG.w[1] - t - STAG.split[1] - t / 2)}），第三層 ${n1(STAG.w[2] - t)}，最上層 ${n1(STAG.w[3] - t)}。書放最下層。`,
    },
    {
      key: 'E',
      name: '轉角格（電視牆高櫃後面）',
      dim: `36 × ${n1(H - C)}，四格`,
      box: [a, C, -f, c, H, f],
      cam: [a + 170, 175, -330],
      text: `開放格，18 mm 板，每格淨寬 ${n1(c - a - t)}，從辦公室拿東西。最西邊的立板鎖進西牆。最下面那格有插座 10（在電視高櫃的側板上）。`,
    },
    {
      key: 'F',
      name: '轉角下櫃（從門 1 那格伸手進去）',
      dim: `${n1(P1 - T / 2 - inn[0].x0)} 寬（跟門 1 那格相通），隔板只做後半，深 15`,
      box: [a, 0, -f, dA, yc, f],
      cam: [a + 170, 100, -300],
      text: `正面是固定面板（胡桃木平板），兩面都不開門。跟門 1 之間只有一片隔板，在書架立板正下方，只做後半，前半空著，從門 1 伸手拿。活動層板只做前半，跟門 1 共用一片。`,
    },
    {
      key: 'G',
      name: '朝辦公室那面',
      dim: `胡桃木背板 ${[box[1], box[2] - box[1], L - T - box[2]].map(n1).join('＋')} × ${n1(yc)}`,
      box: [a, 0, -f, e, yc, -f + T],
      cam: [20, 150, -560],
      text: `整面素面，沒有門，做到地板。靠牆的下角開缺口 ${SD.cord[0]} × ${SD.cord[1]}，電話線、傳真線從這裡過。`,
    },
  ];
  parts.push({
    key: 'L',
    name: '上線燈（檯面底下）',
    dim: `一條，約 ${n1(end - dA)} 長`,
    box: [a + SD.notch[0], yc - 0.5, f - 1.8, end, yc + 0.3, f + SD.lip[1]],
    text: `檯面朝客廳多出 ${SD.lip[1]}（從離西端 ${SD.lip[0]} 到東端，西邊直角段差、東端跟側面切齊），燈條直接貼在多出來那段的底下、門板前面，往下照格柵。門上縫 ${SD.top}，門開關時從燈條下面過。電線從靠牆那頭的缺口（1 × 1.8）往上接插座 10。`,
  });
  const zd = f + 2,
    we = STAG.w.map(w => xs + w); // each row's east end, bottom first
  const dims = [
    [[a, H, zd], [e, H, zd], [0, 26, 0], `總長 ${L}`],
    [[a, H, zd], [c, H, zd], [0, 11, 0], n1(shelf)],
    ...[c, we[3], we[2], we[1], we[0], e].slice(1).map((x, i) => {
      const x0 = [c, we[3], we[2], we[1], we[0]][i];
      return [[x0, H, zd], [x, H, zd], [0, 11, 0], n1(x - x0)];
    }), // where each step ends
    [[xs, C + 6, zd], [xs + STAG.split[0] - t / 2, C + 6, zd], [0, 0, 0], n1(STAG.split[0] - t / 2)], // the two lower rows' cells, clear widths
    [[xs + STAG.split[0] + t / 2, C + 6, zd], [we[0] - t, C + 6, zd], [0, 0, 0], n1(STAG.w[0] - t - STAG.split[0] - t / 2)],
    [[xs, top(1) + 6, zd], [xs + STAG.split[1] - t / 2, top(1) + 6, zd], [0, 0, 0], n1(STAG.split[1] - t / 2)],
    [[xs + STAG.split[1] + t / 2, top(1) + 6, zd], [we[1] - t, top(1) + 6, zd], [0, 0, 0], n1(STAG.w[1] - t - STAG.split[1] - t / 2)],
    [[e, 0, zd], [e, yc, zd], [14, 0, 0], n1(yc)],
    [[e, yc, zd], [e, C, zd], [30, 0, 0], '檯面 1.8'],
    ...we.map((x, i) => [[x, 0, zd], [x, top(i + 1), zd], [e - x + 46 + 13 * i, 0, 0], i === 3 ? `總高 ${H}` : `${top(i + 1)}`]),
    ...[dA, s1, s2, s3, s4, s5].map((x, i, q) => [
      [x, 0, f],
      [q[i + 1] || end, 0, f],
      [0, 0, 14],
      `${x === s5 ? '固定板' : '門'} ${n1((q[i + 1] || end) - x)}`,
    ]),
    [[e, C, -f], [e, C, f], [8, 6, 0], `深 ${D}`],
  ];
  const reach = [{ x: a + SD.half, y0, y1, lines: ['隔板只做後半（深 15）', '前半空，從門 1 伸手'] }]; // drawn on the 施工圖
  const noKick = [
    { box: new THREE.Box3(new THREE.Vector3(a + box[2], 0, -f), new THREE.Vector3(e, SD.kick, f)), lines: ['東端這格底板直接落地'] },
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
