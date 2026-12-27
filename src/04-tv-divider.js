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
  const all = ((nicheTurn === 'flat' && c.flat) || c.pts).map(p => new THREE.Vector3(...at(p))),
    cut = all.findIndex(p => p.x > xMax), // it goes on past the page's cabinet: a short end, then stop
    q = cut < 0 ? all : [...all.slice(0, cut), all[cut].clone().setX(xMax)],
    path = new THREE.CurvePath();
  for (let i = 1; i < q.length; i++) path.add(new THREE.LineCurve3(q[i - 1], q[i]));
  P(g, new THREE.TubeGeometry(path, q.length * 16, 0.45, 8, false), mat(c.col, { roughness: 0.5 }), 0, 0, 0).userData = {
    owned: `${name}：${c.size}`,
    cord: true,
  }; // always shown, left off the 施工圖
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
const ledStrip = (g, w, x, y, z, h = 0.6, d = 1.2) => B(g, w, h, d, mat('#000000', { emissive: '#ffdcae', emissiveIntensity: 1 }), x, y, z);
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
const STAG = { w: [109.1, 84.6, 56.9, 33.3], split: [54.2, 29.7] }; // widths from the bottom up, and where the two lower rows' middle posts stand (the seller's drawing)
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
// the divider as the seller's designer drew it (owner 2026-12-27), cm from the west wall: 18 mm boards everywhere, front and back flush with the counter
const SD = {
  L: 262.5,
  D: 36,
  T: 1.8,
  kick: 5,
  box: [0, 105.9, 209.5], // where each carcass starts; the last one is the folding chairs' bay
  dock: 50, // centre of the full partition beside the robot vacuum's bay: 0..49.1 has no back, bottom or plinth (owner 2026-12-27)
  posts: [70.5, 140.4], // the partitions' centres
  shelf: 36, // the shelf's second upright starts here
  door: [36.8, 70.5, 105.9, 140.4, 174.45, 208.5, 260.7], // door seams; the last one is a fixed panel
  joint: 146.3, // the counter's joint, on the boxes' top board
  notch: [33.1, 34.1], // the light cord's way up, 1.8 in from the front edge
  groove: [0.4, 1], // from the front edge; 0.3 deep
  cord: [6, 13, 5], // phone cords at the wall: width, height in the front panel (up to the tall cabinet's notch), height in the plinth and the back
};
const SD_LEAF = 1.2; // a door is 1.8 thick with its slats: 1.2 behind, 0.6 of slat
// counter in two pieces with the light's groove and the notch
function sdCounter(g, a, C, oak) {
  const f = SD.D / 2,
    { T, L, joint, notch, groove } = SD,
    y = C - T,
    z1 = f - groove[0],
    z0 = f - groove[1],
    part = (u0, u1, v, h, q0, q1) => TB(g, u1 - u0, h, q1 - q0, oak, a + (u0 + u1) / 2, v, (q0 + q1) / 2);
  for (const [x0, x1] of [
    [0, joint],
    [joint, L],
  ]) {
    const end = Math.min(x1, L - T);
    for (const [u0, u1, zf] of x0
      ? [[x0, x1, f]]
      : [
          [x0, notch[0], f],
          [notch[0], notch[1], f - 1.8],
          [notch[1], x1, f],
        ]) {
      part(u0, u1, y + 0.3, T - 0.3, -f, zf);
      part(u0, u1, y, 0.3, -f, Math.min(zf, z0));
      if (zf < f) continue;
      part(u0, u1, y, 0.3, z1, f);
      if (u0 === 0) part(u0, u1, y, 0.3, z0, z1);
    }
    if (end < x1) part(end, x1, y, 0.3, z0, z1);
  }
}
// slats and their light on a door or panel whose left edge (dir 1) or right edge (dir -1) is the group's origin, back at z 0
function sdSlats(pv, w, h, dir, slat) {
  const n = Math.round(w / 3),
    bw = w / n,
    m = ledPlane(w, 30, 1); // the light runs down between the slats, which hide the rest
  B(pv, w, h, 0.3, D3.groove(), (dir * w) / 2, 0, SD_LEAF - 0.1);
  for (let k = 0; k < n; k++) TB(pv, bw - 1.1, h, SD.T - SD_LEAF, slat, dir * bw * (k + 0.5), 0, (SD_LEAF + SD.T) / 2);
  for (const x of [0.15, w - 0.15]) TB(pv, 0.32, h + 0.02, SD_LEAF + 0.02, slat, dir * x, -0.01, SD_LEAF / 2); // edge band
  m.position.set((dir * w) / 2, h - 15, SD_LEAF + 0.15);
  m.userData.noHit = true;
  pv.add(m);
  return m;
}
// front panel of the corner box and the office back's west end: cut out at the wall for the phone cords
function sdPhoneCut(g, a, x1, y1, h, z, m, x0 = 0) {
  const c = x0 + SD.cord[0];
  return [TB(g, x1 - c, y1, SD.T, m, a + (c + x1) / 2, 0, z), TB(g, SD.cord[0], y1 - h, SD.T, m, a + (x0 + c) / 2, h, z)];
}
// office back from the vacuum's bay to x1: a strip on the partition's edge, then the cords' cut beside it
function sdBack(g, a, x1, y1, m) {
  const z = -SD.D / 2 + SD.T / 2,
    p = SD.dock - SD.T / 2;
  return [TB(g, SD.T, y1, SD.T, m, a + SD.dock, 0, z), ...sdPhoneCut(g, a, x1, y1, SD.cord[2], z, m, p + SD.T)];
}
// the uprights and shelves of the bay at the wall
function sdCorner(g, a, C, S, oak) {
  const { T, D, shelf } = SD,
    H = C + 4 * S;
  for (const x of [0, shelf]) TB(g, T, H - T - C, D, oak, a + x + T / 2, C, 0);
  for (let k = 1; k < 4; k++) TB(g, shelf - T, T, D, oak, a + (T + shelf) / 2, C + k * S - T, 0);
}
function d3StaggerDivider(g) {
  const { T, D, L, door, shelf } = SD,
    f = D / 2,
    a = -DIV.L / 2,
    C = TVL.low,
    S = TVL.pitch,
    yc = C - T,
    zf = f - T,
    slat = dividerWalnut(),
    mid = (x0, x1) => a + (x0 + x1) / 2;
  const bay = SD.dock - T / 2, // the vacuum's bay ends here
    dz = zf - 0.2 + f - T,
    zm = (T - 0.2 - T) / 2,
    pt = D3.paint();
  sdBack(g, a, L - T, yc, slat); // walnut toward the office
  B(g, L - T - bay, yc - SD.kick, dz, D3.groove(), mid(bay, L - T), SD.kick, zm);
  B(g, T, yc, dz, pt, a + T / 2, 0, zm);
  B(g, T, SD.kick, dz - SD.cord[0], pt, a + SD.dock, 0, zm - SD.cord[0] / 2);
  B(g, 0.3, yc - SD.kick, dz, pt, a + bay - 0.15, SD.kick, zm);
  B(g, bay, T, dz, pt, mid(0, bay), yc - T, zm);
  TB(g, SD.box[2] - bay - T, SD.kick, T, slat, mid(bay + T, SD.box[2]), 0, zf - 0.2 - T / 2); // plinth behind the doors
  sdPhoneCut(g, a, door[0] - 0.15, yc, SD.cord[1], f - T / 2, slat);
  for (let i = 0; i < 6; i++) {
    const q = new THREE.Group(),
      w = door[i + 1] - door[i] - 0.3,
      h = yc - 1.4;
    q.position.set(a + door[i] + 0.15, 1, zf);
    g.add(q);
    TB(q, w, h, SD_LEAF - 0.3, slat, w / 2, 0, (SD_LEAF - 0.3) / 2);
    sdSlats(q, w, h, 1, slat);
  }
  ledStrip(g, L - T - door[0], mid(door[0], L - T), yc + 0.05, f - (SD.groove[0] + SD.groove[1]) / 2, 0.2, 0.5);
  sdCounter(g, a, C, slat);
  TB(g, T, yc - 1.4, D, slat, a + L - T / 2, 1, 0); // the chair bay's side door
  sdCorner(g, a, C, S, slat);
  const rr = rng(5),
    cols = ['#cfc7b6', '#8a9680', '#b5674a', '#5f6f7a', '#e4dccb', '#c9a56c'],
    books = m => (x, y) => {
      for (let i = 0; i < m; i++) {
        const w = 2.2 + rr() * 1.6,
          h = 20 + rr() * 6;
        B(g, w, h, 18, cols[(rr() * 6) | 0], x + w / 2, y, 0).userData.show = true;
        x += w + 0.2;
      }
    };
  DECOR_DIV.corner.forEach((v, k) => {
    const x = a + T,
      y = C + k * S;
    if (v === 'box') B(g, 28, 18, 24, D3.linen(), x + 17.5, y, 0, 1).userData.show = true;
    else if (v) decorCell(g, v, x - 0.5, x + shelf - T - 0.5, y);
  });
  staggerShelf(g, g, a, a + shelf + T, T, D, C, S, slat, books);
}
function d3Divider(g, steps = [4, 3, 2], O) {
  const D = (O && O.deep) || 35;
  {
    const h = new THREE.Group();
    h.position.z = 16 - D / 2;
    g.add(h);
    g = h;
  } // 35 deep everywhere
  if (O?.staggered) return d3StaggerDivider(g);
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
    const p0 = s0 + (s0 === a || s1 === L / 2 ? 3 : 0), // plinth 3 short of the wall too: the phone cords pass there
      end = s1 === L / 2;
    if (open) B(g, len, C - 11, 1.6, D3.paint(), m, 8, -f + 0.8);
    else TB(g, len, C - 11, 1.6, dividerWalnut(), m, 8, -f + 0.8); // walnut toward the office too (owner 2026-12-26)
    B(g, s1 - 3 - p0, 8, D - 6, D3.dark(), (p0 + s1 - 3) / 2, 0, 0);
    B(g, len, C - 11, D - 3, D3.groove(), m, 8, 0);
    TB(g, len + (end ? 1 : 0), 3, D + 1, oak, m, C - 3, 0);
    if (s0 < c) TB(g, Math.min(c, s1) - s0, C - 12, 1.6, oak, (s0 + Math.min(c, s1)) / 2, 8.5, open ? f - 0.9 : f - 1.6); // plain front of the corner box behind the TV cupboard
    const r0 = Math.max(s0, c),
      n = Math.round((s1 - r0) / 3);
    if (n > 0) {
      const bw = (s1 - r0) / n,
        finish = open ? oak : dividerWalnut(); // fluted doors, a line light under the counter (decided, owner 2026-12-25)
      for (let i = 0; i < n; i++) TB(g, bw - 1.1, C - 12, 1.6, finish, r0 + bw * (i + 0.5), 8.5, f - 0.9);
      ledSlot(g, r0, s1 - 2, C - 3, f);
      if (open && s1 - 3 > Math.max(p0, c)) ledGlow(g, Math.max(p0, c), s1 - 3, f - 1.5); // the piano divider has both lights
    }
  }
  TB(g, 1.6, C - 4, D - 1, oak, L / 2 - 0.3, 1, 0);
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
