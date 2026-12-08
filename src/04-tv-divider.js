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
  gap: () => mat('#8f877a'),
  dark: () => mat('#3d3730'),
  ink: () => mat('#2b2b2b', { roughness: 0.4 }),
  led: () => mat('#fff0d6', { emissive: '#ffd79a', emissiveIntensity: 0.95 }),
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
const VSLOT = { w: 1.2, h: 9, first: 5.5, pitch: 4.2, n: 4 }; // first slot clear of the hinge cups at the seam
function ventSlots(g, x, d, yc, z) {
  for (let k = 0; k < VSLOT.n; k++)
    B(g, VSLOT.w, VSLOT.h, 0.4, '#1f2124', x + d * (VSLOT.first + k * VSLOT.pitch), yc - VSLOT.h / 2, z - 0.15);
}
// floating TV cabinet door fronts (owner 2026-12-08): slot = 4 slots by the middle seam; flute = ribbed face with short slots in the grooves;
// slat = framed slats; grille = slats on a dark frame; see-through on doors 2 and 3 only, doors 1 and 4 the same face but solid; white or teak
const TV_FRONTS = [
    ['slot', '開槽'],
    ['flute', '直紋短槽'],
    ['slat', '直條鏤空'],
    ['grille', '整面格柵'],
  ],
  TV_COLS = [
    ['white', '白'],
    ['teak', '柚木'],
  ];
const TV_FRONT_TEXT = {
    slot: '中間兩扇門（門 2、3）靠中縫各開 4 條直向透氣槽：寬 1.2 × 高 9，間距 4.2，第一條離中縫 5.5（避開鉸鏈），上下置中。',
    flute:
      '四扇門正面做直紋：門板上貼凸條（寬約 1.8、間距 2.4、凸 0.8）；每扇門中間那段每隔一條凹溝開一條短透氣槽（寬 0.6 × 高 8，穿透門板，每扇約 6 條），遠看只看到直紋。',
    slat: '四扇門做成一樣的直條門：外框左右 4.5、上下 3.5（鉸鏈鎖在外框上），中間直條寬約 2.4、空隙 1.6。只有中間兩扇（門 2、3）鏤空：空隙上下通透，門後貼一層黑色透氣網布，看不到裡面的機器；最左、最右兩扇（門 1、4）門後封一片同色實心背板，不透氣。機上盒、遊戲機和監視器主機就放在這兩扇後面。遙控器的紅外線多半可以直接穿過空隙。',
    grille:
      '四扇門正面都貼一樣的直條（寬 2.2、厚 1.2、空隙 1.4），門縫剛好落在空隙裡，看起來是一整排格柵。只有中間兩扇（門 2、3）鏤空：直條貼在 1.8 厚的黑色外框上（左右 5、上下 3，鉸鏈鎖在框上），框後貼黑色透氣網布；最左、最右兩扇（門 1、4）直條貼在同色的 1.8 實心門板上，不透氣。機上盒、遊戲機和監視器主機就放在這兩扇後面。遙控器的紅外線多半可以直接穿過空隙。',
  },
  tvFrontText = () => {
    const [st, cl] = ((world && world.tvFront) || DEF3.tvFront).split('|');
    return TV_FRONT_TEXT[st] + (cl === 'teak' ? '門片柚木色（跟檯面同色）。' : '門片奶油白（跟櫃體同色）。');
  };
function tvFace(g, x0, x1, y0, y1, zf, style, col, seam, leaf) {
  // one door x0..x1, y0..y1, front at zf; seam: x of the middle seam on this door's hinge edge or null; leaf: draw the plain leaf too
  const teak = col === 'teak',
    bd = (w, h, d, x, y, z) => (teak ? TB(g, w, h, d, D3.oak(), x, y, z) : B(g, w, h, d, D3.paint(), x, y, z)),
    w = x1 - x0,
    h = y1 - y0,
    xm = (x0 + x1) / 2,
    see = style === 'slat' || style === 'grille',
    open = see && seam != null; // doors 2 and 3 see-through; doors 1 and 4 the same face but solid
  if (leaf && !see) bd(w, h, 1.8, xm, y0, zf - 0.9);
  if (style === 'slot' && seam != null) ventSlots(g, seam, seam < xm ? 1 : -1, (y0 + y1) / 2, zf + 0.1);
  if (style === 'flute') {
    const n = Math.floor(w / 2.4),
      p = w / n;
    for (let i = 0; i < n; i++) bd(p - 0.6, h, 0.8, x0 + p * (i + 0.5), y0, zf + 0.4); // ribs on the leaf
    for (let i = 1; i < n; i++)
      if (i % 2 === 0 && Math.abs(x0 + p * i - xm) < w * 0.25) B(g, 0.6, 8, 0.6, '#1f2124', x0 + p * i, (y0 + y1) / 2 - 4, zf + 0.3); // slots in the grooves
  }
  if (open)
    B(g, w - 1, h - 1, 0.2, '#16171a', xm, y0 + 0.5, zf - 1.9); // black breathable mesh behind
  else if (style === 'slat') bd(w - 1, h - 1, 0.2, xm, y0 + 0.5, zf - 1.9); // solid back board, door colour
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
      for (const x of [x0 + 2.5, x1 - 2.5]) B(g, 5, h, 1.8, D3.dark(), x, y0, zf - 0.9); // back frame, dark so the gaps read as one grille
      for (const y of [y0, y1 - 3]) B(g, w - 10, 3, 1.8, D3.dark(), xm, y, zf - 0.9);
    }
    for (let i = 0; i < n; i++) bd(p - 1.4, h, 1.2, x0 + p * (i + 0.5), y0, zf + 0.6);
  }
  return !see;
}
// closed cupboard: recessed dark plinth
function d3Tall(g, x0, x1, H, D, n, splits = [90, 205]) {
  const x = (x0 + x1) / 2,
    w = x1 - x0,
    ys = [8, ...splits, H];
  B(g, w, 8, D - 6, D3.dark(), x, 0, -3);
  B(g, w, H - 8, D - 2, D3.gap(), x, 8, -1);
  for (let k = 0; k < ys.length - 1; k++) d3Doors(g, x0, x1, ys[k], ys[k + 1], D / 2, n);
  B(g, w, 1.2, D, D3.paint(), x, H - 0.9, 0);
  for (const sx of [x0 - 0.1, x1 + 0.1]) B(g, 1.2, H - 8, D, D3.paint(), sx, 8, 0); // top and side panels in the door colour
}
// a few belongings on a shelf: books, vases, frames, small plants, boxes
function d3Deco(g, x0, x1, y, z, hMax, seed) {
  const r = rng(seed * 977 + 13),
    cols = ['#cfc7b6', '#8a9680', '#b5674a', '#5f6f7a', '#e4dccb', '#3f4a44', '#c9a56c'];
  let x = x0 + 3 + r() * 3;
  while (x < x1 - 9) {
    const k = r(),
      left = x1 - x;
    if (k < 0.42 && left > 16) {
      const n = 4 + ((r() * 5) | 0);
      for (let i = 0; i < n && x < x1 - 4; i++) {
        const t = 2 + r() * 2,
          h = Math.min(hMax - 4, 19 + r() * 9);
        B(g, t, h, 17, cols[(r() * 7) | 0], x + t / 2, y, z);
        x += t + 0.25;
      }
    } else if (k < 0.6) {
      const R = 4 + r() * 3,
        h = Math.min(hMax - 4, 13 + r() * 12),
        v = new THREE.LatheGeometry(
          [
            [R * 0.6, 0],
            [R, h * 0.35],
            [R * 0.8, h * 0.7],
            [R * 0.35, h * 0.88],
            [R * 0.45, h],
          ].map(p => new THREE.Vector2(...p)),
          18,
        );
      P(g, v, mat(cols[(r() * 7) | 0], { roughness: 0.35, side: THREE.DoubleSide }), x + R, y, z);
      x += R * 2 + 1;
    } else if (k < 0.74 && left > 18) {
      const h = Math.min(hMax - 4, 22);
      B(g, 17, h, 1.6, D3.ink(), x + 8, y, z - 4);
      B(g, 14, h - 3, 0.4, '#e8e2d4', x + 8, y + 1.5, z - 3);
      x += 19;
    } else if (k < 0.86 && hMax > 24 && left > 16) {
      const q = new THREE.Group();
      q.position.set(x + 8, y, z);
      plant(q, 17, 17, Math.min(hMax - 5, 26), '#efece6', Math.abs(seed + (x | 0)) + 1);
      g.add(q);
      x += 18;
    } else {
      B(g, 15, 11, 18, r() > 0.5 ? D3.linen() : mat('#a98b66'), x + 7.5, y, z, 1);
      x += 17;
    }
    x += 4 + r() * 9;
  }
}
// Living room's west side
const TVW = { orig: { tall: 105, disp: 38, a: -199.5, tv: -19.5 }, mid: { tall: 85.3, disp: 42.7, a: -147.5, tv: -38 } }; // only 'mid' is built now; 347 long, three equal columns (文公尺)
// horizontal lines shared with the divider beside it
const TVL = { low: 87, top: 219, pitch: 33, H: 253 }; // 87 / 219 on 2026-12-08 (文公尺)
// where the lit display column starts
function d3TvWall(g, k = 'orig') {
  const H = TVL.H,
    D = 35,
    oak = D3.oak(),
    f = D / 2,
    b = 199.5,
    t0 = b - TVW[k].tall, // 255: the band over the open cells is one cell high
    c0 = t0 - TVW[k].disp,
    a = TVW[k].a;
  d3Tall(g, t0, b, H, D, 2, [TVL.low, TVL.top]);
  const x = (c0 + t0) / 2,
    w = t0 - c0,
    lo = TVL.low,
    hi = TVL.top,
    rows = [0, 1, 2, 3].map(i => lo + i * TVL.pitch); // one lit display column
  B(g, w, 8, D - 6, D3.dark(), x, 0, -3);
  B(g, w, lo - 8, D - 2, D3.gap(), x, 8, -1);
  d3Doors(g, c0, t0, 8, lo, f, 1);
  B(g, w, H - hi, D - 2, D3.gap(), x, hi, -1);
  d3Doors(g, c0, t0, hi, H, f, 1);
  TB(g, w, hi - lo, 1.5, oak, x, lo, -f + 0.8);
  TB(g, 2, hi - lo, D, oak, t0 - 1, lo, 0); // the side toward the television is its own piece (d3TvSide)
  rows.forEach((y, i) => {
    TB(g, w - 2.4, 2, D - 1, oak, x - 0.8, y, 0);
    d3Deco(g, c0 + 4, t0 - 2, y + 2, -1, TVL.pitch - 2, [23, 42, 57, 34][i]);
    B(g, w - 6, 0.6, 1, D3.led(), x, y + TVL.pitch - 0.4, f - 4);
  });
  B(g, w, 1.2, D, D3.paint(), x, H - 0.9, 0);
  for (const [y, h] of [
    [8, lo - 8],
    [hi, H - hi],
  ])
    B(g, 1.2, h, D, D3.paint(), c0 - 0.1, y, 0);
  const L = c0 - a,
    m = (a + c0) / 2,
    nd = 4; // floating cabinet: four doors, as in the detail page
  B(g, L, 27, D - 2, D3.gap(), m, 18, -1);
  for (const [st] of TV_FRONTS)
    for (const [cl] of TV_COLS) {
      const q = new THREE.Group();
      q.userData.tvFront = st + '|' + cl;
      for (let i = 0; i < nd; i++) {
        const x0 = a + (L / nd) * i + 0.35,
          x1 = x0 + L / nd - 0.7;
        tvFace(q, x0, x1, 18.35, 44.65, f, st, cl, i === 1 ? m - 0.15 : i === 2 ? m + 0.15 : null, true);
      }
      g.add(q);
    } // every door front, one shown (setTvFront)
  TB(g, L, 3, D, oak, m, 45, 0);
  B(g, 1.2, 27, D, D3.paint(), a - 0.2, 18, 0);
  B(g, L - 14, 0.8, 1.6, D3.led(), m, 17, f - 10);
  for (const [y, z, w, d] of [
    [17.7, 0, 30, 10],
    [48, -f + 4.5, 40, 5],
  ])
    B(g, w, 0.3, d, '#3a3d40', m + L / 8, y, z); // NVR vents, behind door 3: bottom grille in, top grille out
  const tv = TVW[k].tv;
  B(g, 123, 71, 3.5, '#101113', tv, 80, -f + 2.4, 0.6);
  B(g, 121, 69, 0.2, mat('#171b20', { roughness: 0.15 }), tv, 81, -f + 4.3);
  B(g, 92, 6, 9, D3.ink(), tv, 48, -4, 2);
  const vase = new THREE.LatheGeometry(
      [
        [5, 0],
        [8, 9],
        [6.4, 18],
        [2.8, 23],
        [3.6, 26],
      ].map(p => new THREE.Vector2(...p)),
      20,
    ),
    vm = mat('#b5674a', { roughness: 0.4, side: THREE.DoubleSide });
  if (k === 'mid') {
    // a plant and a vase at the free end
    const q = new THREE.Group();
    q.position.set(a + 20, 48, 0);
    plant(q, 28, 28, 42, '#efece6', 3);
    g.add(q);
    P(g, vase, vm, a + 48, 48, 0);
    for (const [n, c] of [
      [0, '#8a9680'],
      [1, '#e4dccb'],
      [2, '#5f6f7a'],
    ])
      B(g, 26 - n * 2, 3, 19 - n, c, c0 - 22, 48 + n * 3, 0, 0.3);
  } else {
    const q = new THREE.Group();
    q.position.set(a + 27.5, 48, 0);
    plant(q, 30, 30, 44, '#efece6', 3);
    g.add(q);
    P(g, vase, vm, a + 59.5, 48, 0);
    for (const [n, c] of [
      [0, '#8a9680'],
      [1, '#e4dccb'],
      [2, '#5f6f7a'],
    ])
      B(g, 26 - n * 2, 3, 19 - n, c, a + 85.5, 48 + n * 3, 0, 0.3);
  }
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
    cols = ['#cfc7b6', '#8a9680', '#b5674a', '#5f6f7a', '#e4dccb', '#c9a56c'],
    pot = (x, y, c, h) =>
      P(
        g,
        new THREE.LatheGeometry(
          [
            [0.2, 0],
            [0.33, 0.28],
            [0.29, 0.62],
            [0.12, 0.86],
            [0.16, 1],
          ].map(q => new THREE.Vector2(q[0] * h, q[1] * h)),
          20,
        ),
        mat(c, { roughness: 0.4, side: THREE.DoubleSide }),
        x,
        y,
        0,
      );
  const books = m => (x, y) => {
    for (let i = 0; i < m; i++) {
      const w = 2.2 + rr() * 1.6,
        h = 20 + rr() * 6;
      B(g, w, h, 18, cols[(rr() * 6) | 0], x + w / 2, y, 0);
      x += w + 0.2;
    }
  };
  const box = (x, y) => B(g, 28, 18, 24, D3.linen(), x + 17, y, 0, 1),
    jar = (x, y) => pot(x + 17, y, '#e4dccb', 22),
    pile = (x, y) => [0, 1, 2].forEach(i => B(g, 24 - i * 2, 3, 18 - i, cols[i + 1], x + 15, y + i * 3, 0, 0.3));
  const fill = [
    [books(10), jar, books(5), box],
    [box, books(7), jar, books(6)],
    [pile, books(5)],
  ];
  [box, books(6), jar, pile].slice(0, corner ? 3 : steps[0]).forEach((fn, r) => fn(a + t + 0.5, corner ? yb + r * p2 : C + r * S)); // the corner cells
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
  if (steps.length > 2) pot(c + t + cw * 1.55, T(1, rowsOf(1)), '#b5674a', 20);
  if (!open) {
    const flat = steps[0] === steps[steps.length - 1],
      q = new THREE.Group();
    q.position.set(c + t + cw * (steps.length - 0.5) + (flat ? 32 : 0), flat ? C : top(steps[steps.length - 1]), 0);
    plant(q, 20, 20, 23, '#efece6', 5);
    g.add(q);
  } else Cyl(g, 11, 6, 6, mat('#8a9680', { roughness: 0.4 }), open ? 90 : 40, C, 0, 24);
}
