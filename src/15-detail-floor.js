// Wood floor (SPC) for the flooring installer: top view of the laid area, in world coordinates (x east, +z south, inner wall faces)
const FLOOR = {
  // laid outline, clockwise from the garage line; notches: east-wall pilaster, arch opening, stair base and its newel post
  pts: [
    [-196, 448],
    [196, 448],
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
  ],
  pad: [146, 196, 448, 479], // wood under the coat cabinet, south of the line
};
const floorArea = () => {
  const p = FLOOR.pts;
  let a = 0;
  for (let i = 0; i < p.length; i++) {
    const [x0, z0] = p[i],
      [x1, z1] = p[(i + 1) % p.length];
    a += x0 * z1 - x1 * z0;
  }
  const [x0, x1, z0, z1] = FLOOR.pad;
  return (Math.abs(a) / 2 + (x1 - x0) * (z1 - z0)) / 1e4; // m²
};
function floorDetail() {
  const g = new THREE.Group(),
    stuff = new THREE.Group(),
    shape = pts => {
      const m = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)))));
      m.rotation.x = -Math.PI / 2;
      return m;
    },
    rect = (x0, x1, z0, z1) => [
      [x0, z0],
      [x1, z0],
      [x1, z1],
      [x0, z1],
    ];
  const wood = shape(FLOOR.pts);
  wood.material = new THREE.MeshStandardMaterial({ map: floorTex('wood_15_2'), roughness: 0.85 });
  wood.position.y = 0.6;
  g.add(wood);
  const [px0, px1, pz0, pz1] = FLOOR.pad,
    pad = shape(rect(px0, px1, pz0, pz1));
  pad.material = wood.material;
  pad.position.y = 0.6;
  g.add(pad);
  // what is around it: garage stone, kitchen tile, the bathroom behind its wall
  const around = [
    [rect(-196, 196, 448, 660), floorTex('stone_1056') ? { map: floorTex('stone_1056') } : { color: '#b9b2a6' }],
    [rect(-196, 196, -660, -581.3), { color: '#cfd3d6' }],
    [rect(-196, 50.9, -571.3, -351.5), { color: '#cfd3d6' }],
  ];
  for (const [pts, o] of around) {
    const m = shape(pts);
    m.material = new THREE.MeshStandardMaterial({ roughness: 0.9, ...o });
    g.add(m);
  }
  B(g, 306.3, 0.8, 1.8, '#6b5136', 42.85, 0.6, 448); // bronze strip on the garage line
  // walls cut at 30 cm, so the outline reads from above
  const W = '#9aa3ab',
    wall = (x0, x1, z0, z1, h = 30, c = W) => B(g, x1 - x0, h, z1 - z0, c, (x0 + x1) / 2, 0, (z0 + z1) / 2);
  wall(-206, -196, -351.5, 448);
  wall(-206, 55, -351.5, -341);
  wall(55, 109, -355.5, -343.5);
  wall(189, 206, -355.5, -343.5);
  wall(196, 206, -581.3, 448);
  wall(192, 196, 377.5, 386); // pilaster on the east wall
  wall(50.9, 60.3, -471.5, -423.5);
  wall(50.9, 60.3, -353.5, -351.5);
  wall(50.9, 60.3, -423.5, -353.5, 12, '#e8e4da'); // bathroom threshold, 12 high
  wall(-206, 112, -581.3, -571.3);
  wall(192.1, 206, -581.3, -571.3);
  wall(112, 116.5, -581.3, -571.3, 30, '#c9c3b8'); // kitchen door frame
  wall(187.6, 192.1, -581.3, -571.3, 30, '#c9c3b8');
  wall(60.3, 105.9, -571.3, -471.5, 16.3, '#cfcac0'); // first stair step (terrazzo)
  wall(96.5, 111.5, -482.5, -467.5, 100, '#6b4a2f'); // newel post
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
  on('隔間櫃（系統櫃，站在木地板上）', '隔間櫃', -196, 64.5, -68.5, -32.5);
  on('玄關隔屏（系統櫃，站在木地板上）', '玄關隔屏', 15, 136, 386.1, 416.4);
  on('外套櫃＋穿鞋椅（北段站在木地板上，南段在車庫石材上）', '外套櫃', 135.3, 196, 387.2, 632.3);
  on('工具高櫃（站在磁磚上，正面對齊交界線）', '工具高櫃', -196, -110.3, 448, 543.8);
  on('鋼琴（約 200～250 公斤，腳下加琴腳墊）', '鋼琴', 36.5, 194.5, 306.9, 385.5);
  const top = (x0, x1, z0, z1) => {
      const s = Math.max(x1 - x0, (z1 - z0) * 1.3);
      return [(x0 + x1) / 2, s * 1.5 + 120, (z0 + z1) / 2 + s * 0.12]; // tilted a little so north stays up
    },
    part = (key, name, dim, text, [x0, x1, z0, z1]) => ({ key, name, dim, text, box: [x0, 0, z0, x1, 20, z1], cam: top(x0, x1, z0, z1) });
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
    part(
      'edge',
      '跟車庫的交界',
      '直線，離北牆 789',
      '從工具高櫃正面（離西牆 85.7）到東牆一條直線，收邊條 306.3 長。工具高櫃底下是磁磚。外套櫃底下木地板往南多鋪 50 × 31。',
      [-196, 196, 430, 490],
    ),
    part(
      'doors',
      '門口',
      '廁所門 70・廚房門 71',
      '廁所門有 12 高的門檻，地板頂到門檻邊。廚房門框內寬 71，門下緣離地約 1 cm。',
      [60.3, 196, -575, -350],
    ),
  ];
  const D = (a, b, off, t) => [[a[0], 1, a[1]], [b[0], 1, b[1]], [off[0], 0, off[1]], t];
  const dims = [
    D([-196, 448], [196, 448], [0, 75], '392'),
    D([-196, -341], [-196, 448], [-55, 0], '789'),
    D([196, -571.3], [196, 448], [130, 0], '1019.3（廚房牆到車庫交界）'),
    D([196, -571.3], [196, -343.5], [50, 0], '227.8'),
    D([60.3, -571.3], [196, -571.3], [0, -45], '135.7'),
    D([60.3, -471.5], [105.9, -471.5], [0, 28], '45.6'),
    D([60.3, -571.3], [60.3, -471.5], [-30, 0], '99.8'),
    D([109, -349.5], [189, -349.5], [0, 45], '拱門 80'),
    D([60.3, -423.5], [60.3, -353.5], [45, 0], '廁所門 70'),
    D([116.5, -571.3], [187.6, -571.3], [0, 30], '廚房門 71'),
    D([-196, 448], [-110.3, 448], [0, 30], '85.7'),
    D([-110.3, 448], [196, 448], [0, 30], '收邊條 306.3'),
    D([146, 479], [196, 479], [0, 22], '50'),
    D([146, 448], [146, 479], [-22, 0], '31'),
  ];
  const c = [0, 0, -45],
    cams = {
      top: [[0, 2100, 120], c],
      south: [[0, 650, 1150], c],
      north: [[60, 700, -1250], c],
    };
  return { group: g, stuff, doors: [], parts, dims, center: c, span: 392, noBackWall: true, noFloor: true, dimScale: 3.6, cams };
}
