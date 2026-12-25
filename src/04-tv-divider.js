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
  groove: () => mat('#3b2a1f', { roughness: 0.8 }), // between wood slats: the same wood in shadow (owner 2026-12-22: the seller's are brown all over)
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
    slot: '門 2、3 靠中縫各開 4 條直向透氣槽（1.2 × 9，間距 4.2）。',
    slat: '四扇都是直條門（直條寬 2.4、空隙 1.6）；門 2、3 鏤空，門 1、4 後面封實心板。',
    grille: '四扇都貼直條（寬 2.2、厚 1.2、空隙 1.4）；門 2、3 鏤空，門 1、4 是實心門板。',
  },
  tvFrontText = () => TV_FRONT_TEXT[(world && world.tvFront) || DEF3.tvFront];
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
// sides standing on the plinth that reach the wall get a 3 × 5 cord notch at the wall edge; ys(board) gives its height off the floor
function d3WallNotches(g, zw, ys = () => [20, 25], nd = 3) {
  for (const o of g.children.filter(o => o.isMesh && o.geometry.type === 'BoxGeometry')) {
    const { width: w, height: h, depth: d } = o.geometry.parameters,
      yb = o.position.y - h / 2,
      zb = o.position.z - d / 2;
    o.geometry.computeBoundingBox();
    const [y0, y1] = ys(o),
      c = o.geometry.boundingBox.getCenter(new THREE.Vector3()); // TB boards carry their place in the geometry: leave those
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
    const lo = n0 <= -hy + 0.01; // notch open at the board's bottom edge
    s.moveTo(lo ? zn : z0, -hy);
    s.lineTo(z1, -hy);
    s.lineTo(z1, hy);
    s.lineTo(z0, hy);
    s.lineTo(z0, n1);
    s.lineTo(zn, n1);
    if (!lo) {
      s.lineTo(zn, n0);
      s.lineTo(z0, n0);
    }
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
// 方案 4's display cells: the Taiwan maker's back, and the Taobao seller's walnut back, side and four shelves, all 18 mm, where the maker's
// own loose side and shelves would stand (owner 2026-12-24); DSP = that side board, beside the tall cabinet's white one
const DSP = 1.8;
function displayCells(g, c0, t0, lo, hi, zb, zf, R, oak) {
  const h = hi - lo,
    x1 = t0 - DSP;
  TB(g, t0 - c0, h, DSP, taiwanWood(), (c0 + t0) / 2, lo, zb + DSP / 2);
  TB(g, x1 - c0, h, DSP, oak, (c0 + x1) / 2, lo, zb + DSP * 1.5);
  TB(g, DSP, h, zf - zb - DSP, oak, t0 - DSP / 2, lo, (zb + DSP + zf) / 2);
  for (let i = 0; i < 4; i++) tvCap(g, c0, x1, zb + 2 * DSP, zf, R, DSP, oak, lo + i * TVL.pitch);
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
    const side = g.children.find(o => o.isMesh && Math.abs(o.position.x - (t0 - 0.1)) < 0.01 && o.geometry.parameters.width === 1.2);
    side.geometry.dispose();
    side.geometry = new THREE.BoxGeometry(0.7, H - 8, D - 2); // stops at t0 and 2 short of the front: the display's wood side alone shows there (no white line)
    side.position.x = t0 - 0.35;
    side.position.z = -1;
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
  B(g, w, H - hi, D - 2, D3.gap(), x, hi, -1);
  d3Doors(g, c0, t0, hi, H, f, 1);
  if (R) displayCells(g, c0, t0, lo, hi, -f, f, R, oak);
  else {
    TB(g, w, hi - lo, 1.5, oak, x, lo, -f + 0.8);
    TB(g, 2, hi - lo, D, oak, t0 - 1, lo, 0);
  }
  rows.forEach((y, i) => {
    if (!R) TB(g, w - 2.4, 2, D - 1, oak, x - 0.8, y, 0);
    decorTvCell(g, i, c0 + 4, t0 - (R ? DSP : 2), y + (R ? 1.8 : 2));
    if (i === 2) wifiRouter(g, (c0 + t0) / 2, y + (R ? 1.8 : 2), 0);
  });
  B(g, w, 1.2, D, D3.paint(), x, H - 0.9, 0);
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
  if (R) B(g, 1.4, 3, 3.1, '#26282b', t0 - 0.35, 60, -f + 1.5); // second notch in the south side: outlet 11's cord goes straight across (owner 2026-12-24)
  d3WallNotches(g, -f, o => (o.position.x > b ? [8, 13] : [20, 25])); // north side: at its bottom, the cords then run on the floor under the divider (owner 2026-12-22)
}
// 方案 4's cords by name { size, col, pts in the house frame }, filled by buildVersion
const V4_CORDS = new Map();
// a cord of the house on a detail page: at(point) turns the house frame into the page's, xMax = where the page ends; hover shows its route
function detailCord(g, name, at, xMax = 1e9) {
  const c = V4_CORDS.get(name);
  if (!c) return;
  const all = c.pts.map(p => new THREE.Vector3(...at(p))),
    cut = all.findIndex(p => p.x > xMax), // it goes on past the page's cabinet: a short end, then stop
    q = cut < 0 ? all : [...all.slice(0, cut), all[cut].clone().setX(xMax)],
    path = new THREE.CurvePath();
  for (let i = 1; i < q.length; i++) path.add(new THREE.LineCurve3(q[i - 1], q[i]));
  P(g, new THREE.TubeGeometry(path, q.length * 16, 0.45, 8, false), mat(c.col, { roughness: 0.5 }), 0, 0, 0).userData.owned =
    `${name}：${c.size}`;
  return q;
}
let LED_TEX;
const ledTex = () => {
  if (!LED_TEX) {
    const c = document.createElement('canvas');
    c.width = 4;
    c.height = 64;
    const x = c.getContext('2d'),
      gr = x.createLinearGradient(0, 0, 0, 64);
    gr.addColorStop(0, 'rgba(255,205,140,0.9)');
    gr.addColorStop(0.3, 'rgba(255,205,140,0.4)');
    gr.addColorStop(1, 'rgba(255,205,140,0)');
    x.fillStyle = gr;
    x.fillRect(0, 0, 4, 64);
    LED_TEX = new THREE.CanvasTexture(c);
  }
  return LED_TEX;
}; // warm glow, strongest at the texture's top edge
const ledStrip = (g, w, x, y, z) => B(g, w, 0.6, 1.2, mat('#000000', { emissive: '#ffdcae', emissiveIntensity: 1 }), x, y, z);
const ledPlane = (w, h, op = 1) => {
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: ledTex(), transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  m.userData.glow = true; // casts no shadow on the detail pages
  return m;
};
// version 1, toe-kick (owner 2026-12-22): a strip under the cabinet's front edge and its warm wash on the floor
function ledGlow(g, x0, x1, z, out = 24) {
  ledStrip(g, x1 - x0, (x0 + x1) / 2, 7.3, z);
  const m = ledPlane(x1 - x0 + 8, out);
  m.rotation.x = -Math.PI / 2;
  m.position.set((x0 + x1) / 2, 0.4, z - 4 + out / 2); // the wood floor tops out at 0.2
  m.userData.noHit = true;
  g.add(m);
}
// light in a groove in the counter's underside, just above the fluted doors (owner 2026-12-23)
function ledSlot(g, x0, x1, y, zf) {
  ledStrip(g, x1 - x0, (x0 + x1) / 2, y - 0.05, zf - 0.9); // y: the counter's underside, zf: the cabinet's front line; the strip lies in the groove
  const m = ledPlane(x1 - x0, 30, 1); // on the wall between the flutes: they hide the rest
  m.position.set((x0 + x1) / 2, y - 15.5, zf - 1.5 + 0.05);
  m.userData.noHit = true;
  g.add(m);
}
// a block x0..x1, zb..zf, h high from y, its front corner at x1 rounded r in plan (the divider's east end)
function capR(g, x0, x1, zb, zf, r, h, mt, y) {
  const sh = new THREE.Shape(); // drawn in (x, -z), then laid flat
  sh.moveTo(x0, -zb);
  sh.lineTo(x1, -zb);
  sh.lineTo(x1, -(zf - r));
  sh.absarc(x1 - r, -(zf - r), r, 0, -Math.PI / 2, true);
  sh.lineTo(x0, -zf);
  return P(g, new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false, curveSegments: 16 }).rotateX(-Math.PI / 2), mt, 0, y, 0);
}
// a centred leaf w × h × d with the corners in rc ('tl tr bl br') rounded r
function leafRC(w, h, d, rc, r = 4) {
  const s = new THREE.Shape(),
    x0 = -w / 2,
    x1 = w / 2,
    y0 = -h / 2,
    y1 = h / 2,
    R = k => (rc.includes(k) ? r : 0);
  s.moveTo(x0 + R('bl'), y0);
  s.lineTo(x1 - R('br'), y0);
  if (R('br')) s.absarc(x1 - r, y0 + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x1, y1 - R('tr'));
  if (R('tr')) s.absarc(x1 - r, y1 - r, r, 0, Math.PI / 2, false);
  s.lineTo(x0 + R('tl'), y1);
  if (R('tl')) s.absarc(x0 + r, y1 - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x0, y0 + R('bl'));
  if (R('bl')) s.absarc(x0 + r, y0 + r, r, Math.PI, 1.5 * Math.PI, false);
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 8 }).translate(0, 0, -d / 2);
}
// divider fronts to compare (owner 2026-12-22, from the Taobao sideboard photos): cream flat doors and walnut panels, rounded door corners
// next to the wood, a cream post with a rounded corner at the east end, the top's corner rounded too. Leaves in mm from the wall:
// the corner box's fixed front, doors 1–5, the chair bay's front (now a door: the east end is the post)
const DIV_LEAVES = [
  [2, 370.5],
  [374.5, 740],
  [743, 1091],
  [1094, 1442],
  [1445, 1756],
  [1759, 2070],
  [2073, 2537],
];
const DIV_FRONT = {
  B: { c: 'ccccwww', rc: { 3: 'tr br' } }, // cream on the west, wood on the east (like the first two)
  C: { c: 'cccwwcc', rc: { 2: 'tr br', 5: 'tl bl' }, eastDrawers: 3 },
  D: { c: 'ccccccc', rc: {} },
};
// fluted next to something quiet, one letter per leaf of DIV_LEAVES: n walnut fluted, p plain in the counter's wood, c cream plain, k cream fluted
// frame: cream top and end panel round the slats; post: rounded end; wrap: the slats turn the east corner
const DIV_MIX = {
  H: { mix: 'nnnnnnn', frame: true, post: true },
  J: { mix: 'ppnnnnp' },
  K: { mix: 'ccccnnn', wrap: true },
  L: { mix: 'kkkkkkk', post: true },
};
const SLAT = { t: 1.2, gap: 1.1, pitch: 3 };
const mixMat = m => (m === 'n' ? dividerWalnut() : m === 'p' ? D3.oak() : D3.paint()),
  mixGroove = m => (m === 'n' || m === 'p' ? D3.groove() : D3.gap());
// slats across x0..x1 with a half gap at both ends, so a door joint falls in a groove
function slatRow(g, x0, x1, y, h, zf, m) {
  const n = Math.round((x1 - x0) / SLAT.pitch),
    bw = (x1 - x0) / n;
  for (let i = 0; i < n; i++) TB(g, bw - SLAT.gap, h, SLAT.t, m, x0 + bw * (i + 0.5), y, zf - SLAT.t / 2);
}
// the slats of L's rounded end post: a quarter turn of radius r, then the east face back to zb
function slatPost(g, e, zf, zb, r, h, m) {
  const c = r - SLAT.t / 2,
    n = 4,
    k = Math.round((zf - r - zb) / SLAT.pitch),
    bw = (zf - r - zb) / k;
  for (let i = 0; i < n; i++) {
    const q = ((i + 0.5) / n) * (Math.PI / 2);
    B(g, 1.9, h, SLAT.t, m, e - r + c * Math.sin(q), 0, zf - r + c * Math.cos(q)).rotation.y = q;
  }
  for (let i = 0; i < k; i++) B(g, SLAT.t, h, bw - SLAT.gap, m, e - SLAT.t / 2, 0, zb + bw * (i + 0.5));
}
function dividerMix(g, V, a, C, f) {
  const e = -a,
    D = 2 * f,
    back = -f + 1.6,
    zf = V.frame ? f - 1 : f, // slat faces; H's sit 1.5 behind the frame
    leaf = zf - SLAT.t, // plain leaves, and the backs of the slats
    leg = V.frame ? 3 : V.post ? 8 : 1.8,
    end = e - leg - (V.wrap ? SLAT.t : 0),
    hh = C - 12,
    seam = i => (i ? a + (DIV_LEAVES[i - 1][1] + DIV_LEAVES[i][0]) / 20 : a);
  B(g, (V.post ? end - (V.frame ? 0 : 3) : end) - a - 3, 8, D - 6, D3.dark(), (a + 3 + (V.post ? end - (V.frame ? 0 : 3) : end)) / 2, 0, 0);
  [...V.mix].forEach((m, i) => {
    const x0 = seam(i),
      x1 = i < 6 ? seam(i + 1) : end,
      w = x1 - x0,
      x = (x0 + x1) / 2;
    B(g, w, C - 11, leaf - 1.8 - back, mixGroove(m), x, 8, (leaf - 1.8 + back) / 2);
    const slats = m === 'n' || m === 'k';
    TB(g, w - 0.3, hh, 1.8, slats ? mixGroove(m) : mixMat(m), x, 8.5, leaf - 0.9);
    if (slats) slatRow(g, x0, x1, 8.5, hh, zf, mixMat(m));
  });
  if (V.frame) {
    B(g, e - a, 3, D + 1, D3.paint(), 0, C - 3, 0);
    B(g, leg, C - 3, D + 1, D3.paint(), e - leg / 2, 0, 0);
  } else if (V.post) {
    capR(g, a, e + 0.5, -f - 0.5, f + 0.5, 8, 3, D3.oak(), C - 3);
    capR(g, end, e - SLAT.t, back, leaf, 8 - SLAT.t, C - 3, mixGroove('k'), 0);
    slatPost(g, e, f, back, 8, C - 3, D3.paint());
  } else {
    TB(g, e - a + 0.5, 3, D + 1, D3.oak(), 0.25, C - 3, 0);
    TB(g, leg, C - 4, D - 0.5, mixMat(V.wrap ? 'n' : 'p'), end + leg / 2, 1, 0.25);
    if (V.wrap) {
      const q = new THREE.Group();
      q.position.x = e;
      q.rotation.y = Math.PI / 2; // local x runs to -z, local z to the east
      g.add(q);
      slatRow(q, -f, f - 0.5, 1, C - 4, 0, dividerWalnut());
    }
  }
}
// 胡桃木 (TV wall and divider, owner 2026-12-23): #564032 on screen, set from the sample photo a little darker than 煙棕紅橡; the 木頭 colour picker leaves it alone
function dividerWalnut() {
  return smat('dividerWalnut', () => {
    const m = new THREE.MeshStandardMaterial({ map: D3.oak().map, roughness: 0.55 });
    m.color.setRGB(0.194, 0.148, 0.148);
    m.userData.fixedTone = true;
    return m;
  });
}
// 台灣廠商的木紋 (the display's north side, owner 2026-12-23): not chosen yet, drawn as the EGGER H3710 sample next to the walnut one in the owner's photo
function taiwanWood() {
  return smat('taiwanWood', () => {
    const m = new THREE.MeshStandardMaterial({ map: D3.oak().map, roughness: 0.55 });
    m.color.setRGB(0.224, 0.217, 0.229);
    m.userData.fixedTone = true;
    return m;
  });
}
// the TV wall and the divider in walnut, the coat cabinet and the rest stay 煙棕紅橡
function walnutWood(root) {
  const oak = D3.oak(),
    w = dividerWalnut();
  root.traverse(o => {
    if (o.isMesh) o.material = Array.isArray(o.material) ? o.material.map(m => (m === oak ? w : m)) : o.material === oak ? w : o.material;
  });
  return root;
}
function divVariant(parent, key, value) {
  const group = new THREE.Group();
  group.userData.divChoice = { key, values: [].concat(value) };
  parent.add(group);
  return group;
}
function dividerRail(g, x, y, z, w, gap) {
  const rail = TB(g, gap, w, 0.9, D3.oak(), 0, -w / 2, 0);
  rail.rotation.z = Math.PI / 2; // run the grain across the drawer
  rail.position.set(x, y, z - 0.45);
}
function dividerStack(g, x, w, h, z, material, n) {
  // IMG_1428: recessed horizontal wood bands, about 3% of the whole stack each.
  const gap = 2.3,
    height = (h - (n - 1) * gap) / n;
  for (let i = 0; i < n; i++) {
    const bottom = 8.5 + i * (height + gap);
    P(g, leafRC(w, height, 1.8, ''), material, x, bottom + height / 2, z);
    if (i) dividerRail(g, x, bottom - gap / 2, z, w, gap);
  }
}
// G: a single stack across bays 3 and 4, with the white doors rounded only against the oak.
function dividerCentreDrawers(g, a, h, z) {
  const left = i => a + DIV_LEAVES[i][0] / 10,
    right = i => a + DIV_LEAVES[i][1] / 10;
  for (const i of [0, 1]) TB(g, right(i) - left(i), h, 1.8, D3.oak(), (left(i) + right(i)) / 2, 8.5, z);
  for (const i of [2, 5]) {
    const door = leafRC(right(i) - left(i), h, 1.8, i === 2 ? 'tl bl' : 'tr br');
    P(g, door, D3.paint(), (left(i) + right(i)) / 2, 8.5 + h / 2, z);
  }
  dividerStack(g, (left(3) + right(4)) / 2, right(4) - left(3), h, z, D3.paint(), 3);
}
// Thin oak facing, split at the joints between the white doors.
function dividerBand(g, x0, x1, y, z, gap, corners) {
  const geo = leafRC(x1 - x0, gap, 0.06, corners, gap / 2);
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i), uv.getX(i));
  P(g, geo, D3.oak(), (x0 + x1) / 2, y, z + 0.03);
}
// E: fixed front, floor-level storage and a square oak door hinged at the office edge.
function dividerChairBay(g, seam, east, f, ceiling) {
  const t = 1.8,
    end = east - t - 0.3,
    w = end - seam,
    mid = (end + seam) / 2,
    back = -f + t,
    front = f - 3 - t,
    cream = D3.paint();
  B(g, w, ceiling, t, cream, mid, 0, -f + t / 2);
  B(g, w, t, front - back, cream, mid, 0, (front + back) / 2);
  B(g, w, t, f - 1.5 - back, cream, mid, ceiling - t, (f - 1.5 + back) / 2);
  B(g, w, 8, t, D3.dark(), mid, 0, front + t / 2);
  const door = new THREE.Group();
  door.userData.divChairDoor = true;
  door.position.set(east, 0, -f + 0.25);
  g.add(door);
  TB(door, t, ceiling - 1.3, 2 * f - 0.5, D3.oak(), -t / 2, 1, f - 0.25);
  const chairs = divVariant(g, 'divChair', 'open');
  foldedChairs(chairs, end - 8 - DIV_CHAIR.cw / 2, t, back + 1.1, front - 0.8); // leave room at the open door and plinth
  return end;
}
// F and G: a full-height south-facing door swings away from the five folded chairs.
function dividerSouthDoor(g, l, e, h, z) {
  const t = 1.8,
    w = e - l,
    back = -15.9,
    front = z - t / 2,
    door = new THREE.Group();
  door.userData.divChairDoor = true;
  door.position.set(e, 0, z + t / 2);
  g.add(door);
  for (const [k, m] of [
    ['F', D3.paint()],
    ['G', D3.oak()], // the last door in wood (owner 2026-12-22)
  ])
    P(divVariant(door, 'divFront', k), leafRC(w, h, t, ''), m, -w / 2, 8.5 + h / 2, -t / 2);
  const chairs = divVariant(g, 'divChair', 'open');
  foldedChairs(chairs, (l + e - t) / 2, 8 + t, back, front);
  return door;
}
// F: equal margins on the visible front, including the rounded post but excluding the hidden corner.
function dividerBandSpan(west, east, first) {
  const margin = first === 2 ? 42 : 77;
  return [west + margin, east - margin];
}
// E and F share three upper drawers. Only F carries the band onto a moving south door.
function dividerTopDrawers(g, a, h, z, southDoor, west, east) {
  const y = 8.5,
    top = y + h,
    gap = 2.3,
    split = top - 15.5,
    line = split - 0.3 - gap / 2,
    left = i => a + DIV_LEAVES[i][0] / 10,
    right = i => a + DIV_LEAVES[i][1] / 10,
    face = (l, b, e, t) => P(g, leafRC(e - l, t - b, 1.8, ''), D3.paint(), (l + e) / 2, (b + t) / 2, z);
  face(left(0), y, right(0), top);
  for (let i = 1; i <= 5; i++) {
    face(left(i), y, right(i), split - 0.3);
    if (i % 2) face(left(i), split, right(Math.min(i + 1, 5)), top);
  }
  for (const first of [2, 3]) {
    const band = divVariant(g, 'divStart', String(first)),
      eBand = divVariant(band, 'divFront', 'E'),
      fBand = divVariant(band, 'divFront', 'F'),
      [from, to] = dividerBandSpan(west, east, first);
    for (let i = first; i <= 5; i++) {
      const start = i === first ? (left(i) + right(i)) / 2 : left(i);
      dividerBand(eBand, start, right(i), line, z + 0.9, gap, i === first ? 'tl bl' : '');
      const l = Math.max(left(i), from),
        r = Math.min(right(i), to);
      if (r > l) dividerBand(fBand, l, r, line, z + 0.9, gap, l === from ? 'tl bl' : r === to ? 'tr br' : '');
    }
    if (to > left(6)) {
      const tip = divVariant(divVariant(southDoor, 'divFront', 'F'), 'divStart', String(first));
      dividerBand(tip, left(6) - right(6), to - right(6), line, 0, gap, 'tr br');
    }
  }
}
// Divider between office and living room
const DIV = { L: 262, cw: 36 }; // length; shelf column pitch = the 36 corner behind the TV cupboard, so all four columns are equal
const DIV_CHAIR = { w: 53, cw: 41, ch: 72, ct: 5, n: 5 }; // end bay for folding chairs: length; assumed chair width, folded height and thickness
function foldedChairs(stuff, x, y, back, front) {
  for (let k = 0; k < DIV_CHAIR.n; k++) {
    const q = new THREE.Group(),
      { cw: w, ch: h, ct, n } = DIV_CHAIR,
      wood = mat('#f1eee6', { roughness: 0.5 }),
      pitch = (front - back) / n;
    q.position.set(x, y, back + pitch * (k + 0.5));
    for (const sx of [-1, 1]) {
      B(q, 3, h, 2.2, wood, sx * (w / 2 - 1.5), 0, ct / 2 - 1.1);
      B(q, 3, h - 16, 2.2, wood, sx * (w / 2 - 4.6), 0, -ct / 2 + 1.1);
    }
    B(q, w - 6, 9, 2, wood, 0, h - 10, ct / 2 - 1.1);
    B(q, w - 13, 34, 3, '#ece2cf', 0, 22, -0.5, 0.8);
    B(q, w - 12, 3, 2, wood, 0, 8, -ct / 2 + 1.1);
    q.userData.owned = `摺疊椅（示意：摺起來高 ${h}、厚 ${ct}）`;
    stuff.add(q);
  }
}
// 錯落階梯, the default bookshelf (owner 2026-12-23): on the living-room side each shelf carries the next step; the bay at the wall stays full height
const STAG = { w: [3 * DIV.cw, 86, 54, 34], split: [53, 30] }; // widths from the bottom up, and where the two lower rows' middle posts stand
function staggerShelf(g, stuff, a, x, t, D, C, S, oak, books) {
  const top = n => C + n * S,
    { w, split } = STAG,
    upright = (px, y) => (TB(g, t, S - t, D, oak, px, y, 0).userData.stag = true); // left out of the base's dimension chain on the 施工圖
  w.forEach((wr, row) => {
    const left = row === w.length - 1 ? a : x,
      right = x + wr;
    TB(g, right - left, t, D, oak, (left + right) / 2, top(row + 1) - t, 0);
    upright(right - t / 2, top(row));
    if (split[row]) upright(x + split[row], top(row));
  });
  decorRow(stuff, ['pig_black', 'pig_black_medal'], x, x + split[0] - t / 2, C);
  books(10)(x + 62, C);
  decorRow(stuff, ['jar_wood'], x, x + split[1] - t / 2, top(1));
  decorRow(stuff, ['board_licence'], x + split[1] + t / 2, x + w[1] - t, top(1));
  decorRow(stuff, DECOR_DIV.step2, x, x + w[2] - t, top(2));
  decorRow(stuff, ['pothos'], x + w[2], x + w[1], top(2));
  decorRow(stuff, ['trophy_small'], x, x + w[3] - t, top(3));
  // Set the lowest point of tilted frames and rounded feet on the shelf.
  for (const item of stuff.children) {
    if (!item.userData.decor) continue;
    const bottom = new THREE.Box3().setFromObject(item).min.y;
    if (bottom < item.position.y) item.position.y += item.position.y - bottom;
  }
}
function d3Divider(g, steps = [4, 3, 2], O) {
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
  const FR = !open, // door-front options (the 隔間櫃下櫃的門 buttons) only on the plain divider
    FLT = ['walnut', 'walnutTop', 'walnutToe'], // fluted: no light, light under the counter only, toe-kick light only
    RP = 8, // the east post: width and corner radius
    opt = (keys, fn) => {
      if (!FR) return keys.includes('walnutTop') && fn(g); // Piano divider keeps its original lit oak front.
      fn(divVariant(g, 'divFront', keys));
    };
  for (const [s0, s1] of segs) {
    if (s1 - s0 < 1) continue;
    const m = (s0 + s1) / 2,
      len = s1 - s0;
    const p0 = s0 + (s0 === a || s1 === L / 2 ? 3 : 0), // plinth 3 short of the wall too: the phone cords pass there
      end = s1 === L / 2,
      xp = L / 2 - RP; // where the east post starts
    opt([...FLT, ...Object.keys(DIV_FRONT), 'F', 'G', ...Object.keys(DIV_MIX)], h => B(h, len, C - 11, 1.6, D3.paint(), m, 8, -f + 0.8));
    opt(FLT, h => {
      B(h, s1 - 3 - p0, 8, D - 6, D3.dark(), (p0 + s1 - 3) / 2, 0, 0);
      B(h, len, C - 11, D - 3, D3.groove(), m, 8, 0);
      TB(h, len + (end ? 1 : 0), 3, D + 1, oak, m, C - 3, 0);
      if (s0 < c) TB(h, Math.min(c, s1) - s0, C - 12, 1.6, oak, (s0 + Math.min(c, s1)) / 2, 8.5, FR ? f - 1.6 : f - 0.9); // plain front of the corner box behind the TV cupboard
    });
    const r0 = Math.max(s0, c),
      n = Math.round((s1 - r0) / 3);
    if (n > 0) {
      const bw = (s1 - r0) / n;
      opt(FLT, h => {
        const finish = FR ? dividerWalnut() : oak;
        for (let i = 0; i < n; i++) TB(h, bw - 1.1, C - 12, 1.6, finish, r0 + bw * (i + 0.5), 8.5, f - 0.9);
      });
      opt(['walnutTop'], h => ledSlot(h, r0, s1 - 2, C - 3, f));
      const toe = h => s1 - 3 > Math.max(p0, c) && ledGlow(h, Math.max(p0, c), s1 - 3, f - 1.5);
      if (FR) opt(['walnutToe'], toe);
      else toe(g); // the piano divider has both lights
    }
    if (FR) {
      const xe = end ? xp : s1,
        seam = a + (DIV_LEAVES[5][1] + DIV_LEAVES[6][0]) / 20,
        hh = C - 12,
        zl = f - 0.6,
        cream = D3.paint();
      opt([...Object.keys(DIV_FRONT), 'F', 'G'], h => {
        B(h, xe - 3 - p0, 8, D - 6, D3.dark(), (p0 + xe - 3) / 2, 0, 0);
        if (end) {
          capR(h, s0, L / 2 + 0.5, -f - 0.5, f + 0.5, RP, 3, oak, C - 3);
          capR(h, xp, L / 2, -f + 1.6, f + 0.3, RP, C - 3, cream, 0);
        } else TB(h, len, 3, D + 1, oak, m, C - 3, 0);
      });
      opt(Object.keys(DIV_FRONT), h => TB(h, xe - s0, C - 11, D - 3, oak, (s0 + xe) / 2, 8, 0));
      const south = divVariant(g, 'divFront', ['F', 'G']),
        southDoor = dividerSouthDoor(south, a + DIV_LEAVES[6][0] / 10, a + DIV_LEAVES[6][1] / 10, hh, zl);
      {
        const back = -f + 1.6,
          front = zl - 0.9,
          t = 1.8;
        TB(south, seam - s0, C - 11, front - back, oak, (seam + s0) / 2, 8, (front + back) / 2);
        B(south, t, C - 11, front - back, cream, seam + t / 2, 8, (front + back) / 2);
        B(south, xe - seam - t, t, front - back, cream, (xe + seam + t) / 2, 8, (front + back) / 2);
      }
      opt(['E'], h => {
        const fixedStart = a + DIV_LEAVES[6][0] / 10,
          fixedEnd = dividerChairBay(h, seam, s1, f, C - 3);
        B(h, seam - p0, 8, D - 6, D3.dark(), (p0 + seam) / 2, 0, 0);
        B(h, seam - s0, C - 11, 1.8, cream, (s0 + seam) / 2, 8, -f + 0.9);
        TB(h, seam - s0, C - 11, D - 3.3, oak, (s0 + seam) / 2, 8, 0.15);
        TB(h, len + 1, 3, D + 1, oak, m, C - 3, 0);
        TB(h, fixedEnd - fixedStart, hh, 1.8, oak, (fixedStart + fixedEnd) / 2, 8.5, zl);
      });
      opt(['E', 'F'], h => dividerTopDrawers(h, a, hh, zl, southDoor, c, s1));
      opt(['G'], h => dividerCentreDrawers(h, a, hh, zl));
      for (const k in DIV_MIX) opt([k], h => dividerMix(h, DIV_MIX[k], a, C, f));
      for (const k in DIV_FRONT)
        opt([k], h => {
          const { c: col, rc, eastDrawers } = DIV_FRONT[k];
          DIV_LEAVES.forEach(([u0, u1], i) => {
            const x0 = a + u0 / 10,
              x1 = a + u1 / 10,
              finish = col[i] === 'w' ? oak : cream;
            if (x0 < s0 - 0.5 || x1 > s1) return;
            if (i === DIV_LEAVES.length - 1 && eastDrawers) dividerStack(h, (x0 + x1) / 2, x1 - x0, hh, zl, finish, eastDrawers);
            else P(h, leafRC(x1 - x0, hh, 1.8, rc[i] || ''), finish, (x0 + x1) / 2, 8.5 + hh / 2, zl);
          });
        });
    }
  }
  opt(FLT, h => TB(h, 1.6, C - 4, D - 1, oak, L / 2 - 0.3, 1, 0));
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
  const upright = (x, y, height) => TB(g, t, height, D, oak, x, y, 0);
  {
    const ct = top(steps[0]) - t, // corner behind the TV-wall tall cupboard
      y0 = corner ? yb : C,
      n = corner ? 3 : steps[0],
      ph = corner ? p2 : S;
    upright(a + t / 2, y0, ct - y0);
    for (let r = 1; r < n; r++) TB(g, c - a - t, t, D, oak, (a + t + c) / 2, y0 + r * ph - t, 0); // open both ways, like the stairs
  }
  // open shelves go down like stairs
  const rr = rng(5),
    cols = ['#cfc7b6', '#8a9680', '#b5674a', '#5f6f7a', '#e4dccb', '#c9a56c'];
  const books = m => (x, y) => {
    for (let i = 0; i < m; i++) {
      const w = 2.2 + rr() * 1.6,
        h = 20 + rr() * 6;
      B(g, w, h, 18, cols[(rr() * 6) | 0], x + w / 2, y, 0).userData.show = true;
      x += w + 0.2;
    }
  };
  const box = (x, y) => (B(g, 28, 18, 24, D3.linen(), x + 17, y, 0, 1).userData.show = true),
    cell = (v, w = cw - t) =>
      v === 'box' ? box : v === 'mags' ? books(10) : v ? (x, y) => decorCell(g, v, x - 1, x - 1 + w, y) : () => {};
  const fill = DECOR_DIV.cols.map(col => col.map(v => cell(v)));
  DECOR_DIV.corner
    .map(v => cell(v, c - a - t))
    .slice(0, corner ? 3 : steps[0])
    .forEach((fn, r) => fn(a + t + 0.5, corner ? yb + r * p2 : C + r * S)); // the corner cells
  const yc = open ? yb : C;
  upright(c + t / 2, yc, top(steps[0]) - yc - t);
  if (O?.staggered) {
    staggerShelf(g, g, a, c + t, t, D, C, S, oak, books);
    return;
  }
  TB(g, 36 + cw + t, t, D, oak, a + (36 + cw + t) / 2, top(steps[0]) - t, 0);
  for (let k = 0; k < steps.length; k++) {
    const rows = rowsOf(k),
      x0 = c + t + k * cw,
      x1 = x0 + cw - t,
      y0 = T(k, 0); // clear opening of this column; over the piano: 3-2-1 cells of ~30
    upright(x1 + t / 2, y0, T(k, rows) - y0 - t);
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
