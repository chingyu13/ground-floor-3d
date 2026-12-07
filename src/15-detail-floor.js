// Wood floor (SPC) for the flooring installer: top view of the laid area, in world coordinates (x east, +z south, inner wall faces)
// laid outline north of the garage line, from the east wall's pilaster round to the west wall; notches: arch opening, stair base, newel post
const FLOOR_N = [
  [196, 386],
  [192, 386],
  [192, 377.5],
  [196, 377.5],
  [196, -343.5],
  [189, -343.5],
  [189, -355.5],
  [196, -355.5],
  [196, -571.3],
  [105.9, -571.3],
  [105.9, -482.5],
  [111.5, -482.5],
  [111.5, -467.5],
  [96.5, -467.5],
  [96.5, -471.5],
  [60.3, -471.5],
  [60.3, -355.5],
  [109, -355.5],
  [109, -343.5],
  [55, -343.5],
  [55, -341],
  [-196, -341],
];
const FLOOR_PAD = [146, 196, 448, 479]; // straight line only: wood under the coat cabinet, south of the line
const FLOOR_MODES = [
  ['straight', '直線'],
  ['rounded', '直角圓角'],
  ['curve', '曲線'],
  ['curve2', '曲線接外套高櫃'],
  ['curve3', '曲線接安全帽格'],
];
// the garage line, west to east, clipped to the walls (same curve as the house view)
function floorLine(mode) {
  const out = [];
  for (const v of floorEdge3([0, 0, 0, 0, 202, 377.5], mode).reverse()) {
    const x = Math.round(Math.min(196, Math.max(-196, v.x)) * 10) / 10,
      z = Math.round(v.y * 10) / 10,
      l = out[out.length - 1];
    if (!l || Math.hypot(l[0] - x, l[1] - z) > 0.5) out.push([x, z]);
  }
  return out;
}
const polyArea = p => Math.abs(p.reduce((a, [x0, z0], i) => a + x0 * p[(i + 1) % p.length][1] - p[(i + 1) % p.length][0] * z0, 0)) / 2;
function floorDetail() {
  const mode = (world && world.floorLine) || 'straight',
    edge = floorLine(mode),
    pts = [...edge, ...FLOOR_N],
    straight = mode === 'straight',
    zOn = x => {
      // the line's z at x
      for (let i = 1; i < edge.length; i++)
        if (edge[i][0] >= x && edge[i - 1][0] <= x)
          return edge[i - 1][1] + ((edge[i][1] - edge[i - 1][1]) * (x - edge[i - 1][0])) / (edge[i][0] - edge[i - 1][0] || 1);
      return 448;
    };
  const g = new THREE.Group(),
    stuff = new THREE.Group(),
    shape = p => {
      const m = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(p.map(([x, z]) => new THREE.Vector2(x, -z)))));
      m.rotation.x = -Math.PI / 2;
      return m;
    },
    rect = (x0, x1, z0, z1) => [
      [x0, z0],
      [x1, z0],
      [x1, z1],
      [x0, z1],
    ];
  const woodM = new THREE.MeshStandardMaterial({ map: floorTex('wood_15_2'), roughness: 0.85 });
  for (const p of straight ? [pts, rect(...FLOOR_PAD.slice(0, 2), ...FLOOR_PAD.slice(2))] : [pts]) {
    const m = shape(p);
    m.material = woodM;
    m.position.y = 0.6;
    g.add(m);
  }
  const area = (polyArea(pts) + (straight ? (FLOOR_PAD[1] - FLOOR_PAD[0]) * (FLOOR_PAD[3] - FLOOR_PAD[2]) : 0)) / 1e4;
  // what is around it: garage stone, kitchen tile, the bathroom behind its wall
  const around = [
    [rect(-196, 196, 448, 700), floorTex('stone_1056') ? { map: floorTex('stone_1056') } : { color: '#b9b2a6' }],
    [rect(-196, 196, -660, -581.3), { color: '#cfd3d6' }],
    [rect(-196, 50.9, -571.3, -351.5), { color: '#cfd3d6' }],
  ];
  for (const [p, o] of around) {
    const m = shape(p);
    m.material = new THREE.MeshStandardMaterial({ roughness: 0.9, ...o });
    g.add(m);
  }
  // bronze strip on the garage line; west of x −110.3 the tool cabinet's front covers the line
  const trim = [[-110.3, 448], ...edge.filter(([x]) => x > -110.3)],
    trimLen = trim.reduce((s, q, i) => s + (i ? Math.hypot(q[0] - trim[i - 1][0], q[1] - trim[i - 1][1]) : 0), 0);
  const tube = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(trim.map(([x, z]) => new THREE.Vector3(x, 0.9, z))), 300, 0.9, 6),
    mat('#6b5136', { roughness: 0.4, metalness: 0.3 }),
  );
  g.add(tube);
  // walls cut at 30 cm, so the outline reads from above; parts that are not floor in a cool blue
  const W = '#9aa3ab',
    NOT = '#8fb3d9',
    wall = (x0, x1, z0, z1, h = 30, c = W) => B(g, x1 - x0, h, z1 - z0, c, (x0 + x1) / 2, 0, (z0 + z1) / 2),
    tag = (t, x, y, z) => {
      const s = dLabel(t, 2.6, '#2f4f73');
      s.position.set(x, y, z);
      g.add(s);
    };
  wall(-206, -196, -351.5, 448);
  wall(-206, 55, -351.5, -341);
  wall(55, 109, -355.5, -343.5);
  wall(189, 206, -355.5, -343.5);
  wall(196, 206, -581.3, 700);
  wall(192, 196, 377.5, 386); // pilaster on the east wall
  wall(50.9, 60.3, -471.5, -423.5);
  wall(50.9, 60.3, -353.5, -351.5);
  wall(50.9, 60.3, -423.5, -353.5, 12, NOT); // bathroom threshold, 12 high
  wall(-206, 112, -581.3, -571.3);
  wall(192.1, 206, -581.3, -571.3);
  wall(112, 116.5, -581.3, -571.3, 30, '#c9c3b8'); // kitchen door frame
  wall(187.6, 192.1, -581.3, -571.3, 30, '#c9c3b8');
  wall(60.3, 105.9, -571.3, -471.5, 16.3, NOT); // first stair step
  wall(96.5, 111.5, -482.5, -467.5, 100, '#6b4a2f'); // newel post
  tag('樓梯（不鋪）', 83, 30, -530);
  tag('廁所門檻 高 12', 30, 20, -388);
  // pieces that stand on it, drawn as footprints (hover shows the name); not the floor installer's work
  const fm = new THREE.MeshStandardMaterial({ color: '#e9e1d2', transparent: true, opacity: 0.55, depthWrite: false }),
    em = new THREE.LineBasicMaterial({ color: '#5b6670' });
  const on = (name, label, x0, x1, z0, z1) => {
    const m = B(stuff, x1 - x0, 3, z1 - z0, fm, (x0 + x1) / 2, 0.6, (z0 + z1) / 2),
      e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), em),
      t = dLabel(label, 3.6, '#5b6670');
    m.userData.owned = name;
    e.position.copy(m.position);
    t.position.set((x0 + x1) / 2, 8, (z0 + z1) / 2);
    stuff.add(e, t);
  };
  on('電視牆（系統櫃，站在木地板上）', '電視牆', -196, -160.5, -32.2, 317.8);
  on('隔間櫃（系統櫃，站在木地板上）', '隔間櫃', -196, 66.5, -68.5, -32.5);
  on('玄關隔屏（系統櫃，站在木地板上）', '玄關隔屏', 15, 136, 386.1, 416.4);
  on(
    straight
      ? '外套櫃＋穿鞋椅（北段站在木地板上，南段在車庫石材上）'
      : mode === 'curve2'
        ? '外套櫃＋穿鞋椅（外套高櫃站在木地板上，安全帽格和穿鞋椅在車庫石材上）'
        : mode === 'curve3'
          ? '外套櫃＋穿鞋椅（外套高櫃和安全帽格站在木地板上，穿鞋椅在車庫石材上）'
          : '外套櫃＋穿鞋椅（整座站在木地板上）',
    '外套櫃',
    135.3,
    196,
    387.2,
    632.3,
  );
  on('工具高櫃（站在磁磚上，正面對齊交界線）', '工具高櫃', -196, -110.3, 448, 543.8);
  on('鋼琴（約 200～250 公斤，腳下加琴腳墊）', '鋼琴', 36.5, 194.5, 306.9, 385.5);
  const top = (x0, x1, z0, z1) => {
      const s = Math.max(x1 - x0, (z1 - z0) * 1.3);
      return [(x0 + x1) / 2, s * 1.5 + 120, (z0 + z1) / 2 + s * 0.12]; // tilted a little so north stays up
    },
    part = (key, name, dim, text, [x0, x1, z0, z1]) => ({ key, name, dim, text, box: [x0, 0, z0, x1, 20, z1], cam: top(x0, x1, z0, z1) });
  const zMax = Math.max(...edge.map(q => q[1])),
    tl = Math.round(trimLen),
    EDGE = {
      straight: [
        '直線，離北牆 789',
        `從工具高櫃正面（離西牆 85.7）到東牆一條直線，收邊條 ${tl} 長。工具高櫃底下是磁磚。外套櫃底下木地板往南多鋪 50 × 31。`,
      ],
      rounded: [
        '直角＋兩個 R60 圓角',
        `從西牆沿 789 那條線往東，離西牆 178 開始轉 R60 圓角往南，直線段在離西牆 238，再轉 R60 圓角往東，沿穿鞋椅末端（離北牆 973.3）到東牆。收邊條約 ${tl} 長（工具高櫃正面那段不用）。外套櫃整座站在木地板上。`,
      ],
      curve: [
        'S 形曲線',
        `西邊離西牆 91 以內是直線（沿工具高櫃正面），東邊沿穿鞋椅末端（離北牆 973.3）60 是直線，中間一條 S 形曲線。收邊條約 ${tl} 長，要用可以彎的款式。曲線照下面「施工要注意」的放樣表在現場畫線。外套櫃整座站在木地板上。`,
      ],
      curve2: [
        'S 形曲線，接外套高櫃南端',
        `西邊離西牆 91 以內是直線（沿工具高櫃正面），東邊沿外套高櫃南端（離北牆 ${Math.round((zMax + 341) * 10) / 10}）60 是直線，中間一條 S 形曲線。收邊條約 ${tl} 長，要用可以彎的款式。曲線照下面「施工要注意」的放樣表在現場畫線。外套高櫃站在木地板上，安全帽格和穿鞋椅在車庫石材上。`,
      ],
      curve3: [
        'S 形曲線，接安全帽格南緣',
        `西邊離西牆 91 以內是直線（沿工具高櫃正面），東邊沿安全帽格南緣（離北牆 ${Math.round((zMax + 341) * 10) / 10}）60 是直線，中間一條 S 形曲線。收邊條約 ${tl} 長，要用可以彎的款式。曲線照下面「施工要注意」的放樣表在現場畫線。外套高櫃和安全帽格站在木地板上，穿鞋椅在車庫石材上。`,
      ],
    }[mode];
  const parts = [
    part(
      'main',
      '客廳＋辦公區',
      '392 × 789',
      '一整片，從北牆（廁所那面牆）到車庫交界線。東牆近大門那頭有一根壁柱凸出 4 × 8.5，要切角。',
      [-196, 196, -341, 448],
    ),
    part('arch', '拱門下', '80 × 12', '拱門開口 80 寬，地板從客廳直接穿過去接樓梯前那塊。', [109, 189, -355.5, -343.5]),
    part(
      'strip',
      '樓梯前（到廚房門）',
      '135.7 × 215.8',
      '扣掉樓梯第一階 45.6 × 99.8；樓梯扶手柱（15 × 15）凸出第一階約 5.6 × 4，要繞著切。西邊是廁所牆和門檻，北邊是廚房門。',
      [60.3, 196, -571.3, -355.5],
    ),
    part('edge', '跟車庫的交界', EDGE[0], EDGE[1], [-196, 196, 430, zMax + 20]),
    part(
      'doors',
      '門口',
      '廁所門 70・廚房門 71',
      '廁所門有 12 高的門檻，地板頂到門檻邊。廚房門框內寬 71，門下緣離地約 1 cm。',
      [60.3, 196, -575, -350],
    ),
  ];
  const D = (a, b, off, t) => [[a[0], 1, a[1]], [b[0], 1, b[1]], [off[0], 0, off[1]], t],
    f1 = n => String(Math.round(n * 10) / 10);
  const dims = [
    D([-196, 448], [196, 448], [0, zMax - 448 + 75], '392'),
    D([-196, -341], [-196, 448], [-55, 0], '789'),
    D([196, -571.3], [196, zMax], [130, 0], `${f1(zMax + 571.3)}（廚房牆到${straight ? '車庫交界' : '交界東端'}）`),
    D([196, -571.3], [196, -343.5], [50, 0], '227.8'),
    D([60.3, -571.3], [196, -571.3], [0, -45], '135.7'),
    D([60.3, -471.5], [105.9, -471.5], [0, 28], '45.6'),
    D([60.3, -571.3], [60.3, -471.5], [-30, 0], '99.8'),
    D([109, -349.5], [189, -349.5], [0, 45], '拱門 80'),
    D([60.3, -423.5], [60.3, -353.5], [45, 0], '廁所門 70'),
    D([116.5, -571.3], [187.6, -571.3], [0, 30], '廚房門 71'),
    D([-196, 448], [-110.3, 448], [0, 30], '85.7'),
  ];
  const notes = [];
  if (straight)
    dims.push(
      D([-110.3, 448], [196, 448], [0, 30], `收邊條 ${tl}`),
      D([146, 479], [196, 479], [0, 22], '50'),
      D([146, 448], [146, 479], [-22, 0], '31'),
    );
  else if (mode === 'rounded') {
    dims.push(
      D([-196, 448], [-18, 448], [0, -30], '178'),
      D([-196, 448], [42, 448], [0, -70], '238'),
      D([42, 448], [42, 632.3], [-40, 0], '184.3'),
      D([102, 632.3], [196, 632.3], [0, 30], '94'),
    );
    tag('R60', 40, 12, 470);
    tag('R60', 66, 12, 610);
  } else {
    dims.push(D([-196, 448], [-105, 448], [0, -30], '91（直線）'), D([136, zMax], [196, zMax], [0, 30], '60（直線）'));
    for (const x of mode === 'curve' ? [-60, -20, 20, 60, 100] : [-30, 30, 90])
      dims.push(D([x, 448], [x, zOn(x)], [0, 0], f1(zOn(x) - 448)));
    const rows = [];
    for (let x = -100; x <= 120; x += 20) rows.push(`離西牆 ${x + 196} → ${f1(zOn(x) - 448)}`);
    notes.push(
      `曲線放樣：先在地上彈出「離北牆 789」那條直線（直線版的交界），從西牆往東每 20 cm 量一點，往南量下面的距離，連成順的曲線：${rows.join('、')}；離西牆 332 以後是 ${f1(zMax - 448)}（沿${{ curve2: '外套高櫃南端', curve3: '安全帽格南緣' }[mode] || '穿鞋椅末端'}）。`,
    );
    if (mode === 'curve2')
      notes.push(
        '交界線剛好在外套高櫃和安全帽格的接縫下面：高櫃站在木地板上，安全帽格和穿鞋椅站在車庫石材上，兩邊差一片地板的厚度，請系統櫃廠商用調整腳各自調平（兩個箱體分開做）。',
      );
    if (mode === 'curve3')
      notes.push(
        '交界線剛好在安全帽格南緣、穿鞋椅下面那片立板底下：安全帽格下面不做門，做成開放鞋架（柚木層板，跟外套櫃下段鞋架同高），站在木地板上；穿鞋椅其他三扇門那段站在車庫石材上。兩邊差一片地板的厚度，請系統櫃廠商用調整腳各自調平，柚木椅面整片跨過去。',
      );
  }
  if (straight)
    notes.push(
      '外套櫃跨在交界線上（北段在木地板、南段在車庫石材上）：木地板在東牆那頭往南多鋪 50 × 31，讓外套櫃站平。實際範圍等系統櫃廠商出圖後再對一次。',
    );
  const c = [0, 0, -45 + (zMax - 448) / 2],
    cams = {
      top: [[0, 2100 + (zMax - 448), 120 + (zMax - 448) / 2], c],
      south: [[0, 650, 1150], c],
      north: [[60, 700, -1250], c],
    };
  return {
    group: g,
    stuff,
    doors: [],
    parts,
    dims,
    notes,
    mode,
    facts: [
      ['面積', area.toFixed(1), 'm²'],
      ['坪數', (area / 3.3058).toFixed(1), '坪'],
      ['加 10% 損耗', ((area * 1.1) / 3.3058).toFixed(1), '坪'],
      ['收邊條', String(tl), 'cm'],
    ],
    center: c,
    span: 392,
    noBackWall: true,
    noFloor: true,
    dimScale: 3.6,
    flat: true,
    cams,
  };
}
