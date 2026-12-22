// ---------- option 3
const D3 = {
  oak: () =>
    smat(
      'd3oak',
      () =>
        new THREE.MeshStandardMaterial({
          roughness: 0.55,
          map: canvasTex(
            512,
            (g, s) => {
              const r = rng(23);
              g.fillStyle = '#b89f80';
              g.fillRect(0, 0, s, s);
              for (let i = 0; i < 420; i++) {
                const x = r() * s,
                  w = 0.6 + r() * 2.2;
                g.strokeStyle = `rgba(${r() > 0.5 ? '120,92,62' : '226,208,180'},${0.05 + r() * 0.12})`;
                g.lineWidth = w;
                g.beginPath();
                g.moveTo(x, 0);
                g.bezierCurveTo(x + (r() - 0.5) * 10, s * 0.33, x + (r() - 0.5) * 10, s * 0.66, x, s);
                g.stroke();
              }
            },
            70,
          ),
        }),
    ),
  paint: () => mat('#d9d3c5', { roughness: 0.6 }),
  gap: () => mat('#cdc5b8'), // behind door gaps: the white carcass in shadow
  dark: () => mat('#3d3730'),
  ink: () => mat('#2b2b2b', { roughness: 0.4 }),
  linen: () => mat('#b9b0a0', { roughness: 0.95 }),
  sage: () => mat('#7d8a72', { roughness: 0.95 }),
};
// n flush doors with thin shadow gaps; zf = front face
function d3Doors(g, x0, x1, y0, y1, zf, n, rows = 1) {
  const w = (x1 - x0) / n,
    h = (y1 - y0) / rows;
  for (let k = 0; k < n; k++)
    for (let r = 0; r < rows; r++) B(g, w - 0.7, h - 0.7, 1.8, D3.paint(), x0 + w * (k + 0.5), y0 + h * r + 0.35, zf - 0.9, 0.3);
}
// vertical vent slots routed through a door (owner 2026-12-08): 4 going away from a seam at x, d = -1 or 1
const VSLOT = { w: 1.2, h: 9, first: 5.5, pitch: 4.2, n: 4 }; // first slot 5.5 from the middle seam
function ventSlots(g, x, d, yc, z) {
  for (let k = 0; k < VSLOT.n; k++)
    B(g, VSLOT.w, VSLOT.h, 0.4, '#1f2124', x + d * (VSLOT.first + k * VSLOT.pitch), yc - VSLOT.h / 2, z - 0.15);
}
// floating TV cabinet door fronts (owner 2026-12-08): slot = 4 slots by the middle seam;
// slat = framed slats; grille = slats on a frame; truly see-through (no mesh, owner 2026-12-08) on doors 2 and 3 only, doors 1 and 4 the same face but solid; cream white only (owner 2026-12-09)
const TV_FRONTS = [
  ['slot', '開槽'],
  ['slat', '直條鏤空'],
  ['grille', '整面格柵'],
];
const TV_FRONT_TEXT = {
    slot: '中間兩扇門（門 2、3）靠中縫各開 4 條直向透氣槽：寬 1.2 × 高 9，間距 4.2，第一條離中縫 5.5，上下置中。',
    slat: '四扇門做成一樣的直條門：外框左右 4.5、上下 3.5（鉸鏈鎖在外框上），中間直條寬約 2.4、空隙 1.6。只有中間兩扇（門 2、3）鏤空：空隙前後通透，門後不貼網布，看得到裡面的機器；最左、最右兩扇（門 1、4）門後封一片同色實心背板，不透氣。機上盒、遊戲機和監視器主機就放在這兩扇後面。遙控器的紅外線多半可以直接穿過空隙。',
    grille:
      '四扇門正面都貼一樣的直條（寬 2.2、厚 1.2、空隙 1.4），門縫剛好落在空隙裡，看起來是一整排格柵。只有中間兩扇（門 2、3）鏤空：直條貼在 1.8 厚的同色外框上（左右 5、上下 3，鉸鏈鎖在框上），框後不貼網布，空隙前後通透，看得到裡面的機器；最左、最右兩扇（門 1、4）直條貼在同色的 1.8 實心門板上，不透氣。機上盒、遊戲機和監視器主機就放在這兩扇後面。遙控器的紅外線多半可以直接穿過空隙。',
  },
  tvFrontText = () => {
    return TV_FRONT_TEXT[(world && world.tvFront) || DEF3.tvFront] + '門片暖白（跟櫃體同色）。';
  };
function tvFace(g, x0, x1, y0, y1, zf, style, seam, leaf) {
  // one door x0..x1, y0..y1, front at zf; seam: x of this door's edge at the middle seam, or null; leaf: draw the plain leaf too
  const bd = (w, h, d, x, y, z) => B(g, w, h, d, D3.paint(), x, y, z),
    w = x1 - x0,
    h = y1 - y0,
    xm = (x0 + x1) / 2,
    see = style === 'slat' || style === 'grille',
    open = see && seam != null; // doors 2 and 3 see-through; doors 1 and 4 the same face but solid
  if (leaf && !see) bd(w, h, 1.8, xm, y0, zf - 0.9);
  if (style === 'slot' && seam != null) ventSlots(g, seam, seam < xm ? 1 : -1, (y0 + y1) / 2, zf + 0.1);
  if (!open && style === 'slat') bd(w - 1, h - 1, 0.2, xm, y0 + 0.5, zf - 1.9); // solid back board, door colour
  if (style === 'slat') {
    const sw = 4.5,
      rh = 3.5,
      n = Math.round((w - 2 * sw) / 4),
      p = (w - 2 * sw) / n;
    for (const x of [x0 + sw / 2, x1 - sw / 2]) bd(sw, h, 1.8, x, y0, zf - 0.9);
    for (const y of [y0, y1 - rh]) bd(w - 2 * sw, rh, 1.8, xm, y, zf - 0.9);
    for (let i = 0; i < n; i++) bd(p - 1.6, h - 2 * rh, 1.8, x0 + sw + p * (i + 0.5), y0 + rh, zf - 0.9);
  }
  if (style === 'grille') {
    const n = Math.round(w / 3.6),
      p = w / n;
    if (!open)
      bd(w, h, 1.8, xm, y0, zf - 0.9); // solid leaf under the slats, door colour
    else {
      for (const x of [x0 + 2.5, x1 - 2.5]) bd(5, h, 1.8, x, y0, zf - 0.9); // back frame, door colour
      for (const y of [y0, y1 - 3]) bd(w - 10, 3, 1.8, xm, y, zf - 0.9);
    }
    for (let i = 0; i < n; i++) bd(p - 1.4, h, 1.2, x0 + p * (i + 0.5), y0, zf + 0.6);
  }
  return !see;
}
// closed cupboard: recessed dark plinth
// the faces of a board that look into a cable channel: the same board, drawn in its shadow so the recess reads
const d3Cav = (o, ...k) => ((o.material = [0, 1, 2, 3, 4, 5].map(i => (k.includes(i) ? mat('#8c8479') : o.material))), o);
function d3Tall(g, x0, x1, H, D, n, splits = [90, 205], ch = 0) {
  // ch: back panel set in from the wall by that much, the sides reach the wall: a cable channel behind it
  const x = (x0 + x1) / 2,
    w = x1 - x0,
    ys = [8, ...splits, H];
  B(g, w, 8, D - 6, D3.dark(), x, 0, -3);
  if (ch) {
    const zb = -D / 2 + ch;
    B(g, w, H - 8, D / 2 - 2 - zb - 0.8, D3.gap(), x, 8, (zb + 0.8 + D / 2 - 2) / 2);
    const bk = B(g, w - 2.4, H - 9.2, 0.8, D3.paint(), x, 8, zb + 0.4);
    d3Cav(bk, 5);
  } else B(g, w, H - 8, D - 2, D3.gap(), x, 8, -1);
  for (let k = 0; k < ys.length - 1; k++) d3Doors(g, x0, x1, ys[k], ys[k + 1], D / 2, n);
  B(g, w, 1.2, D, D3.paint(), x, H - 0.9, 0);
  for (const sx of [x0 - 0.1, x1 + 0.1]) B(g, 1.2, H - 8, D, D3.paint(), sx, 8, 0); // top and side panels in the door colour
}
// Living room's west side
const TVW = { orig: { tall: 105, disp: 38, a: -199.5, tv: -19.5 }, mid: { tall: 85.3, disp: 42.7, a: -147.5, tv: -38 } }; // only 'mid' is built now; 347 long, three equal columns (文公尺)
// horizontal lines shared with the divider beside it
const TVL = { low: 87, top: 219, pitch: 33, H: 253 }; // 87 / 219 on 2026-12-08 (文公尺)
// where the lit display column starts
// a block x0..x1 from the wall (zb) to the front (zf) whose front corner at x0 is rounded r in plan, h high from y
function tvCap(g, x0, x1, zb, zf, r, h, mt, y) {
  const sh = new THREE.Shape(); // drawn in (x, -z), then laid flat
  sh.moveTo(x1, -zb);
  sh.lineTo(x0, -zb);
  sh.lineTo(x0, -(zf - r));
  sh.absarc(x0 + r, -(zf - r), r, Math.PI, 1.5 * Math.PI, false);
  sh.lineTo(x1, -zf);
  return P(g, new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false, curveSegments: 16 }).rotateX(-Math.PI / 2), mt, 0, y, 0);
}
// a door leaf w × h × d whose top edge dips `dip` toward the middle seam (s: +1 seam at +x): flat by the hinge, an S down, flat to the seam
const TV_SCOOP = { dip: 5, flat: 8, run: 12 };
function tvScoopLeaf(w, h, d, s) {
  const { dip, flat, run } = TV_SCOOP,
    sh = new THREE.Shape(),
    X = x => s * x,
    xa = -w / 2 + flat,
    xb = xa + run;
  sh.moveTo(X(-w / 2), -h / 2);
  sh.lineTo(X(w / 2), -h / 2);
  sh.lineTo(X(w / 2), h / 2 - dip);
  sh.lineTo(X(xb), h / 2 - dip);
  sh.bezierCurveTo(X((xa + xb) / 2), h / 2 - dip, X((xa + xb) / 2), h / 2, X(xa), h / 2);
  sh.lineTo(X(-w / 2), h / 2);
  return new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 16 }).translate(0, 0, -d / 2);
}
const TV_TAB = 13; // 方案 4: the top box's south door runs down past its bottom edge as a white quarter-round tab at its hinge (north) end (owner 2026-12-16)
function tvTabShape(R = TV_TAB) {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(-R, 0);
  s.absarc(-R, -R, R, Math.PI / 2, 0, true);
  s.lineTo(0, 0);
  return s;
} // the corner at the origin, the tab reaching left and down
function tvFilletShape(r, e = 0) {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(r, 0);
  s.lineTo(r, e);
  s.absarc(r, e + r, r, -Math.PI / 2, -Math.PI, true);
  s.lineTo(0, 0);
  return s;
}
const TV_BENDS = [
  ['n', '彎北邊（高櫃門）'],
  ['none', '不彎'],
  ['sq', '全直角'],
  ['sn', '下櫃門加高、靠高櫃彎'],
]; // 方案 4: where the display column's wood line bends (owner 2026-12-16)
const TV_TOPS = [
  ['door', '跟著門'],
  ['strip', '獨立一片'],
]; // 方案 4: the white curve at the top's north end: cut from the top-box door, or a fixed piece of its own
function tvStripShape(w, h, R) {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(-w, 0);
  s.lineTo(-w, -h);
  s.lineTo(-R, -h);
  s.absarc(-R, -h - R, R, Math.PI / 2, 0, true);
  s.lineTo(0, 0);
  return s;
} // ------┓ : a strip w long, h high, turning down at its right end in a concave R; origin at the top-right corner
const TV_LED = 30; // 方案 4 獨立一片: the owner's battery line light (Shopee), stuck on behind the strip; shortest that fits the 38 cell
function tvLed(x0, x1, y, z) {
  const g = new THREE.Group(),
    x = (x0 + x1) / 2;
  B(g, TV_LED, 1, 2, mat('#e6e4de', { roughness: 0.5 }), x, y - 1, z - 1); // the bar, stuck to the top box's bottom against the strip
  B(g, TV_LED - 1, 0.3, 1.4, mat('#fffaf0', { emissive: '#fff1d0', emissiveIntensity: 1 }), x, y - 1.3, z - 1); // its diffuser, shining down
  const l = new THREE.PointLight(0xfff1d6, 0.7, 90, 2);
  l.position.set(x, y - 4, z - 6);
  g.add(l);
  return g;
} // a battery line light stuck in the corner at (y, z) behind a valance, centred between x0 and x1
function tvRaiseLeaf(w, h, d, r, e) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2, -h / 2);
  s.lineTo(w / 2, -h / 2);
  s.lineTo(w / 2, h / 2 + e + r);
  s.absarc(w / 2 - r, h / 2 + e + r, r, 0, -Math.PI / 2, true);
  s.lineTo(-w / 2, h / 2 + e);
  s.lineTo(-w / 2, -h / 2);
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 16 }).translate(0, 0, -d / 2);
} // a centred leaf whose whole top is raised e, rising at its right end into a concave curve
// the corner at the origin, reaching right and up: wood in the round corner of the tall cabinet's left upper door
function tvRoundLeaf(w, h, d, R) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2 + R, -h / 2);
  s.lineTo(w / 2, -h / 2);
  s.lineTo(w / 2, h / 2);
  s.lineTo(-w / 2, h / 2);
  s.lineTo(-w / 2, -h / 2 + R);
  s.absarc(-w / 2 + R, -h / 2 + R, R, Math.PI, 1.5 * Math.PI, false);
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 16 }).translate(0, 0, -d / 2);
} // a centred leaf with its bottom-left corner rounded
const TV_BAND = 2; // 方案 4: the display cells' bottom wood line runs on across the tall cabinet (owner 2026-12-16)
const TV_STRIP = 3.5; // 方案 4 獨立一片: height of the fixed white strip under the top box (owner: 1-2 cm taller than 2)
// sides standing on the plinth that reach the wall get the 3 × 5 cord notch at the wall edge, 20–25 off the floor
function d3WallNotches(g, zw, nd = 3, y0 = 20, y1 = 25) {
  for (const o of g.children.filter(o => o.isMesh && o.geometry.type === 'BoxGeometry')) {
    const { width: w, height: h, depth: d } = o.geometry.parameters,
      yb = o.position.y - h / 2,
      zb = o.position.z - d / 2;
    o.geometry.computeBoundingBox();
    const c = o.geometry.boundingBox.getCenter(new THREE.Vector3()); // TB boards carry their place in the geometry: leave those
    if (
      c.length() > 0.01 ||
      o.rotation.x ||
      o.rotation.y ||
      o.rotation.z ||
      w > 2.1 ||
      d < 20 ||
      yb > 9 ||
      yb + h < y1 + 2 ||
      zb > zw + 0.6
    )
      continue;
    const s = new THREE.Shape(), // (z, y) around the board's centre, the notch cut from its wall edge
      z0 = -d / 2,
      z1 = d / 2,
      hy = h / 2,
      n0 = y0 - yb - hy,
      n1 = y1 - yb - hy,
      zn = zw + nd - o.position.z;
    s.moveTo(z0, -hy);
    s.lineTo(z1, -hy);
    s.lineTo(z1, hy);
    s.lineTo(z0, hy);
    s.lineTo(z0, n1);
    s.lineTo(zn, n1);
    s.lineTo(zn, n0);
    s.lineTo(z0, n0);
    const geo = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false });
    geo.rotateY(-Math.PI / 2);
    geo.translate(w / 2, 0, 0);
    o.geometry.dispose();
    o.geometry = geo;
  }
}
// the family's present TV (Sony 40 in., 91 wide, panel 51.6–105.9 off the floor) standing on the counter, no soundbar (owner 2026-12-17)
function tvOwn(g, tv, y) {
  return [
    B(g, 91, 54.3, 6, '#101113', tv, y + 4.8, 0, 0.6),
    B(g, 89, 52.3, 0.2, mat('#171b20', { roughness: 0.15 }), tv, y + 5.8, 3.1),
    ...[-32, 32].map(s => B(g, 3, 4.8, 22, '#1c1d20', tv + s, y, 0, 0.5)),
  ];
}
function d3TvWall(g, k = 'orig', R = 0) {
  // R: 方案 4 (#tv_ver2), the floating cabinet's south end rounded, its two middle doors scooped at the top
  const H = TVL.H,
    D = 35,
    oak = D3.oak(),
    f = D / 2,
    b = 199.5,
    t0 = b - TVW[k].tall, // 255: the band over the open cells is one cell high
    c0 = t0 - TVW[k].disp,
    a0 = TVW[k].a,
    a = a0 + R, // the boxes start after the round end
    E0 = R ? 23 : 18, // the floating cabinet's bottom; 方案 4 hangs 5 higher (owner 2026-12-21)
    E1 = E0 + 27;
  d3Tall(g, t0, b, H, D, 2, [TVL.low, TVL.top], 3); // its back panel 3 off the wall: the cords run behind it (owner 2026-12-17)
  B(g, 28, 12, 0.1, '#1c1d1f', t0 + 18 - NORTH3, 27.5, -f + 2.95); // access in its back panel over the two wall plates
  if (R) {
    const tag = (o, v) => ((o.userData.tvBend = v), o), // 方案 4's three bends, switched by setTvBend
      side = g.children.find(o => o.isMesh && Math.abs(o.position.x - (t0 - 0.1)) < 0.01 && o.geometry.parameters.width === 1.2);
    side.geometry.dispose();
    side.geometry = new THREE.BoxGeometry(0.7, H - 8, D - 2); // stops at t0 and 2 short of the front: the display's wood side alone shows there (no white line)
    side.position.x = t0 - 0.35;
    side.position.z = -1;
    // 彎北邊: the upper doors start over a wood band; the left one's bottom-left corner is rounded round a wood fillet
    const tw = (b - t0) / 2,
      up = g.children.filter(o => o.isMesh && Math.abs(o.position.y - (TVL.low + (TVL.top - TVL.low) / 2)) < 0.01 && o.position.x > t0);
    for (const o of up) {
      const h = TVL.top - TVL.low - TV_BAND - 0.7,
        n = tag(o.clone(), 'n');
      tag(o, ['none', 'sq', 'sn']);
      n.geometry = o.position.x < t0 + tw ? tvRoundLeaf(tw - 0.7, h, 1.8, TV_TAB) : new THREE.BoxGeometry(tw - 0.7, h, 1.8);
      n.position.y = TVL.low + TV_BAND + 0.35 + h / 2;
      g.add(n);
    }
    tag(TB(g, b - t0 - 0.5, TV_BAND, 1.8, oak, (t0 + b - 0.5) / 2, TVL.low, D / 2 - 0.9), 'n');
    tag(
      P(
        g,
        new THREE.ExtrudeGeometry(tvFilletShape(TV_TAB - 0.35), { depth: 1.8, bevelEnabled: false, curveSegments: 16 }),
        oak,
        t0,
        TVL.low + TV_BAND,
        D / 2 - 1.8,
      ),
      'n',
    );
  }
  const x = (c0 + t0) / 2,
    w = t0 - c0,
    lo = TVL.low,
    hi = TVL.top,
    rows = [0, 1, 2, 3].map(i => lo + i * TVL.pitch); // one lit display column
  B(g, w, 8, D - 6, D3.dark(), x, 0, -3);
  if (R) {
    B(g, w, lo - 8, f - 1 - (-f + 6.8), D3.gap(), x, 8, (f - 1 - f + 6.8) / 2);
    d3Cav(B(g, w, lo - 8, 1.8, D3.paint(), x, 8, -f + 5.9), 5); // 18 mm back panel 5 off the wall: the channel runs on behind it
  } else B(g, w, lo - 8, D - 2, D3.gap(), x, 8, -1);
  d3Doors(g, c0, t0, 8, lo, f, 1);
  if (R) {
    const ld = g.children[g.children.length - 1];
    ld.userData.tvBend = ['n', 'none', 'sq'];
    const nd = ld.clone();
    nd.geometry = tvRaiseLeaf(w - 0.7, lo - 8 - 0.7, 1.8, TV_TAB - 0.35, 2.35); // 'sn': the whole top raised over the bottom shelf, curving up at the tall cabinet
    nd.userData = { tvBend: 'sn' };
    g.add(nd);
  }
  B(g, w, H - hi, D - 2, D3.gap(), x, hi, -1);
  d3Doors(g, c0, t0, hi, H, f, 1);
  TB(g, w, hi - lo, 1.5, oak, x, lo, -f + 0.8);
  const os = TB(g, 2, hi - lo - (R ? TV_TAB : 0), D, oak, t0 - 1, lo, 0), // the side toward the television is its own piece (d3TvSide)
    tt = (o, bend, top) => ((o.userData.tvBend = bend), (o.userData.tvTop = top), o);
  if (R) {
    tt(os, ['n', 'none'], 'door');
    TB(g, 2, hi - lo, D, oak, t0 - 1, lo, 0).userData.tvBend = 'sq'; // 全直角: the wood side runs whole to the top box
    TB(g, 2, 2 + TV_TAB, D - 1.9, oak, t0 - 1, lo, -0.95).userData.tvBend = 'sn'; // set back behind the lower door's curve
    for (const [k, e] of [
      ['door', 0],
      ['strip', TV_STRIP],
    ]) {
      if (e) tt(TB(g, 2, hi - lo - TV_TAB - e, D, oak, t0 - 1, lo, 0), ['n', 'none'], k);
      tt(TB(g, 2, hi - lo - 2 - 2 * TV_TAB - e, D, oak, t0 - 1, lo + 2 + TV_TAB, 0), 'sn', k);
      tt(TB(g, 2, TV_TAB + e, D - 1.8, oak, t0 - 1, hi - TV_TAB - e, -0.9), ['n', 'none', 'sn'], k); // set back behind the white curve
    }
  }
  rows.forEach((y, i) => {
    if (R && !i) {
      tvCap(g, c0 + 0.4, t0 - 2, -f + 1.6, f, R, 2, oak, y).userData.tvBend = ['n', 'none', 'sq'];
      tvCap(g, c0 + 0.4, t0 - 2, -f + 1.6, f - 1.9, R, 2, oak, y).userData.tvBend = 'sn'; // behind the raised lower door
    } else if (R)
      tvCap(g, c0 + 0.4, t0 - 2, -f + 1.6, f, R, 2, oak, y); // 方案 4: front corner toward the TV rounded R; flush with the doors
    else TB(g, w - 2.4, 2, D - 1, oak, x - 0.8, y, 0);
    decorTvCell(g, i, c0 + 4, t0 - 2, y + 2);
    if (i === 2) wifiRouter(g, (c0 + t0) / 2, y + 2, 0);
  });
  B(g, w, 1.2, D, D3.paint(), x, H - 0.9, 0);
  if (R) {
    const ext = sh => new THREE.ExtrudeGeometry(sh, { depth: 1.8, bevelEnabled: false, curveSegments: 16 });
    tt(P(g, ext(tvTabShape()), D3.paint(), t0 - 0.8, hi + 0.35, f - 1.8), ['n', 'none', 'sn'], 'door');
    tt(P(g, ext(tvStripShape(w + 0.35, TV_STRIP, TV_TAB)), D3.paint(), t0 - 0.35, hi, f - 1.8), ['n', 'none', 'sn'], 'strip'); // ------┓ fixed under the top box, its edges in line with the door above
    tt(B(g, 1.8, TV_STRIP, D - 3.35, D3.paint(), c0 + 0.2, hi - TV_STRIP, -0.125), ['n', 'none', 'sn'], 'strip'); // and its return along the open south side
    const led = tvLed(c0 + 1.1, t0 - 2, hi, f - 1.8);
    g.add(led);
    tt(led, ['n', 'none', 'sn'], 'strip'); // line light in the corner behind the strip
  }
  for (const [y, h] of [
    [8, lo - 8],
    [hi, H - hi],
  ])
    y === 8 && R ? B(g, 1.2, h, D - 5, D3.paint(), c0 - 0.1, y, 2.5) : B(g, 1.2, h, D, D3.paint(), c0 - 0.1, y, 0); // 方案 4: the lower side stops at the back panel, the channel runs on behind it
  const L = c0 - a,
    m = (a + c0) / 2,
    nd = 4, // floating cabinet: four doors, as in the detail page
    px = R ? [a, a0 + 62.3, a0 + 111.5, a0 + 160.7, a0 + 209.9] : [0, 1, 2, 3, 4].map(i => a + (L / 4) * i), // partition centres (方案 4: the seller's final widths, a fixed 9 strip at the north end)
    bx = i => (px[i] + px[i + 1]) / 2,
    bw = i => px[i + 1] - px[i];
  if (R) {
    // seen through the scooped doors: bays 2 and 3 are hollow; the back as on #tv_ver2: all on the wall; bays 2–4 only the upper tier's (owner 2026-12-17)
    const T = 1.8,
      zP = -f,
      OY = E0 + 4; // the lower cable box; its centre and outlets 7 and 16 all 31 off the floor, mid-gap, bare below the back strip (owner 2026-12-17)
    B(g, bw(0), 27, D - 2, D3.gap(), bx(0), E0, -1);
    d3Cav(B(g, bw(3), 27, f - 2 - zP - T, D3.gap(), bx(3), E0, (zP + T + f - 2) / 2), 5);
    B(g, 61.8, 12.7, T, D3.paint(), px[2], E0 + 14.3, zP + T / 2); // no back below this for 61.8 at the middle partition
    B(g, px[2] - 30.9 - px[1], 25.2, T, D3.paint(), (px[1] + px[2] - 30.9) / 2, E0 + 1.8, zP + T / 2);
    B(g, px[3] - px[2] - 30.9, 20.2, T, D3.paint(), (px[2] + 30.9 + px[3]) / 2, E0 + 6.8, zP + T / 2);
    B(g, c0 - px[4] - 0.35, 26.3, 1.8, D3.paint(), (px[4] + c0) / 2, E0 + 0.35, f - 0.9); // fixed strip beside door 4
    B(g, px[3] - px[1], 1.8, D - 1.9, D3.paint(), (px[1] + px[3]) / 2, E0, -0.95);
    B(g, 1.8, 25.2, f - 1.9 - zP - T, D3.paint(), px[2], E0 + 1.8, (zP + T + f - 1.9) / 2);
    for (const y of [OY, 85]) B(g, 8, 8, 0.6, '#f4f4f2', px[2] - 8, y, -f + 0.3); // the conduit from behind the TV down to bays 2 and 3: its two wall plates (owner 2026-12-17)
    for (const i of [1, 2]) B(g, bw(i) - 2.2, 1.8, D - 9, D3.paint(), bx(i), E0 + 14.3, 0.5); // the loose shelves
  } else B(g, L, 27, D - 2, D3.gap(), m, E0, -1);
  for (const [st] of R ? [['scoop']] : TV_FRONTS) {
    const q = new THREE.Group();
    if (!R) q.userData.tvFront = st;
    for (let i = 0; i < nd; i++) {
      const x0 = px[i] + 0.35,
        x1 = px[i + 1] - 0.35;
      if (R && (i === 1 || i === 2)) P(q, tvScoopLeaf(x1 - x0, 26.3, 1.8, i === 1 ? 1 : -1), D3.paint(), (x0 + x1) / 2, E0 + 13.5, f - 0.9);
      else tvFace(q, x0, x1, E0 + 0.35, E1 - 0.35, f, st, i === 1 ? m - 0.15 : i === 2 ? m + 0.15 : null, true);
    }
    g.add(q);
  } // every door front, one shown (setTvFront)
  const ch = R ? 1.8 : 3; // 方案 4: the seller's boards are all 18 mm
  TB(g, L, ch, D, oak, m, E1, 0);
  if (R) {
    tvCap(g, a0, a, -f, f, R, 27, D3.paint(), E0);
    tvCap(g, a0, a, -f, f, R, ch, oak, E1);
  } else B(g, 1.2, 27, D, D3.paint(), a - 0.2, E0, 0);
  for (const x of [bx(1), bx(2)]) B(g, 30, 0.3, 10, '#3a3d40', x, E0 - 0.3, 0); // louvers under bays 2 and 3 (the machines)
  for (const s of R ? [] : [-1, 1]) B(g, 47, 0.3, 3, '#3a3d40', TVW[k].tv + s * 26.5, 48, -f + 2); // counter slot over the channel: a vent plate each side
  if (!R) B(g, 6, 0.3, 3, '#1f2124', TVW[k].tv, 48, -f + 2); // gap between them for the TV's cords
  const tv = TVW[k].tv;
  if (R) {
    tvOwn(g, tv, E1 + ch);
  } else {
    B(g, 123, 71, 3.5, '#101113', tv, 80, -f + 3.5, 0.6); // 1.7 off the wall: clear of outlet 3 behind it
    B(g, 121, 69, 0.2, mat('#171b20', { roughness: 0.15 }), tv, 81, -f + 5.4);
    B(g, 92, 6, 9, D3.ink(), tv, E1 + ch, -4, 2);
  }
  decorTvTop(g, a0, c0, tv, E1 + ch);
  d3WallNotches(g, -f);
}
// Divider between office and living room
const DIV = { L: 262, cw: 36 }; // length; shelf column pitch = the 36 corner behind the TV cupboard, so all four columns are equal
const DIV_CHAIR = { w: 53, cw: 41, ch: 72, ct: 5, n: 5 }; // end bay for folding chairs: length; assumed chair width, folded height and thickness
function d3Divider(g, steps = [3, 2, 1], O) {
  const D = (O && O.deep) || 35;
  {
    const h = new THREE.Group();
    h.position.z = 16 - D / 2;
    g.add(h);
    g = h;
  } // 35 deep everywhere
  const L = (O && O.L) || DIV.L,
    oak = D3.oak(),
    f = D / 2,
    t = 2.6,
    S = 33,
    cw = (O && O.cw) || DIV.cw,
    a = -L / 2,
    c = a + 36,
    C = TVL.low,
    top = n => C + n * S; // C: counter height, the line shared with the TV wall // a..c
  const open = O && O.x,
    segs = open
      ? [
          [a, open[0] - 1.8],
          [open[1] + 1.8, L / 2],
        ]
      : [[a, L / 2]],
    corner = open && open[0] < c, // the opening runs through the corner bay behind the TV cupboard
    inOpen = x => open && x > open[0] && x < open[1],
    bridge = open ? O.piano + 2 : 0; // the legs stand beside the base, not inside it
  const yb = bridge + 4,
    p2 = open ? (top(steps[0]) - yb) / 3 : S,
    T = open ? (k, n) => (inOpen(c + t + k * cw + cw - t) ? yb : C) + n * (inOpen(c + t + k * cw + cw - t) ? p2 : S) : (k, n) => top(n);
  const rowsOf = k => (O && inOpen(c + t + k * cw + cw - t) ? 3 - k : steps[k]);
  for (const [s0, s1] of segs) {
    if (s1 - s0 < 1) continue;
    const m = (s0 + s1) / 2,
      len = s1 - s0;
    B(g, len - (s1 === L / 2 ? 6 : 3), 8, D - 6, D3.dark(), m - (s1 === L / 2 ? 0 : 1.5), 0, 0);
    B(g, len, C - 11, D - 3, D3.gap(), m, 8, 0);
    B(g, len, C - 11, 1.6, D3.paint(), m, 8, -f + 0.8);
    TB(g, len + (s1 === L / 2 ? 1 : 0), 3, D + 1, oak, m, C - 3, 0);
    const r0 = Math.max(s0, c),
      n = Math.round((s1 - r0) / 3);
    if (n > 0) {
      const bw = (s1 - r0) / n;
      for (let k = 0; k < n; k++) TB(g, bw - 1.1, C - 12, 1.6, oak, r0 + bw * (k + 0.5), 8.5, f - 0.9);
    }
    if (s0 < c) TB(g, Math.min(c, s1) - s0, C - 12, 1.6, oak, (s0 + Math.min(c, s1)) / 2, 8.5, f - 0.9); // plain teak front of the corner box behind the TV cupboard
  } // ribbed oak front, opens to the living room
  TB(g, 1.6, C - 4, D - 1, oak, L / 2 - 0.3, 1, 0); // end door of the chair bay, to the floor
  if (open) {
    const w = open[1] - open[0],
      m = (open[0] + open[1]) / 2,
      dd = O.deep,
      zc = f - dd / 2; // the piano section runs back into the office
    B(g, 1.8, bridge, dd, D3.paint(), open[0] - 0.9, 0, zc);
    B(g, 1.8, bridge, dd, D3.paint(), open[1] + 0.9, 0, zc); // the ㄇ's legs, full height and depth
    TB(g, w + 3.6, 4, dd + 1, oak, m, bridge, zc); // bridge, steel flat bar inside; its back half is a shelf on the office side
    const n = Math.round(w / 3),
      bw = w / n;
    for (let k = 0; k < n; k++) TB(g, bw - 1.1, bridge - 12, 1.6, oak, open[0] + bw * (k + 0.5), 6, f - dd + 0.8); // its own ribbed back, air gaps top and bottom
  }
  {
    const ct = top(steps[0]) - t, // corner behind the TV-wall tall cupboard
      y0 = corner ? yb : C,
      n = corner ? 3 : steps[0],
      ph = corner ? p2 : S;
    TB(g, t, ct - y0, D, oak, a + t / 2, y0, 0);
    for (let r = 1; r < n; r++) TB(g, c - a - t, t, D, oak, (a + t + c) / 2, y0 + r * ph - t, 0); // open both ways, like the stairs
  }
  // open shelves go down like stairs
  const rr = rng(5),
    cols = ['#cfc7b6', '#8a9680', '#b5674a', '#5f6f7a', '#e4dccb', '#c9a56c'];
  const books = m => (x, y) => {
    for (let i = 0; i < m; i++) {
      const w = 2.2 + rr() * 1.6,
        h = 20 + rr() * 6;
      B(g, w, h, 18, cols[(rr() * 6) | 0], x + w / 2, y, 0);
      x += w + 0.2;
    }
  };
  const box = (x, y) => B(g, 28, 18, 24, D3.linen(), x + 17, y, 0, 1),
    cell = (v, w = cw - t) =>
      v === 'box' ? box : v === 'mags' ? books(10) : v ? (x, y) => decorCell(g, v, x - 1, x - 1 + w, y) : () => {};
  const fill = DECOR_DIV.cols.map(col => col.map(v => cell(v)));
  DECOR_DIV.corner
    .map(v => cell(v, c - a - t))
    .slice(0, corner ? 3 : steps[0])
    .forEach((fn, r) => fn(a + t + 0.5, corner ? yb + r * p2 : C + r * S)); // the corner cells
  const yc = open ? yb : C;
  TB(g, 36 + cw + t, t, D, oak, a + (36 + cw + t) / 2, top(steps[0]) - t, 0);
  TB(g, t, top(steps[0]) - yc - t, D, oak, c + t / 2, yc, 0); // over the piano the first post starts on the bridge
  for (let k = 0; k < steps.length; k++) {
    const rows = rowsOf(k),
      x0 = c + t + k * cw,
      x1 = x0 + cw - t,
      y0 = T(k, 0); // clear opening of this column; over the piano: 3-2-1 cells of ~30
    TB(g, t, T(k, rows) - y0 - t, D, oak, x1 + t / 2, y0, 0);
    if (k) TB(g, cw, t, D, oak, x0 + cw / 2, T(k, rows) - t, 0);
    for (let r = 0; r < rows; r++) {
      if (r) TB(g, x1 - x0, t, D, oak, (x0 + x1) / 2, T(k, r) - t, 0);
      fill[k][r](x0 + 1, T(k, r));
    }
  }
  if (!open) {
    const flat = steps[0] === steps[steps.length - 1],
      xe = c + t + cw * steps.length; // end of the shelves; the counter runs on from here
    if (!flat) decorRow(g, DECOR_DIV.step, xe - cw, xe - t, top(steps[steps.length - 1]));
    const kr = Math.max(
      0,
      steps.findIndex((n, i) => i && n < steps[i - 1]),
    ); // first step down
    decorRow(g, DECOR_DIV.step2, c + t + kr * cw, c + kr * cw + cw, top(steps[kr]));
    decorRow(g, DECOR_DIV.counter, xe + 2, xe + 108, C);
  }
}
