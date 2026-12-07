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
const TVW = { orig: { tall: 105, a: -199.5, tv: -19.5 }, mid: { tall: 82.5, a: -149, tv: -35 } }; // only 'mid' is built now
// horizontal lines shared with the divider beside it
const TVL = { low: 80, top: 212, pitch: 33, H: 255 }; // lowered 10 cm on 2026-12-07
// where the lit display column starts
function d3TvWall(g, k = 'orig') {
  const H = TVL.H,
    D = 35,
    oak = D3.oak(),
    f = D / 2,
    b = 199.5,
    t0 = b - TVW[k].tall, // 255: the band over the open cells is one cell high
    c0 = t0 - 38,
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
    nd = Math.max(2, Math.round(L / 64)); // floating cabinet
  B(g, L, 27, D - 2, D3.gap(), m, 18, -1);
  d3Doors(g, a, c0, 18, 45, f, nd);
  TB(g, L, 3, D, oak, m, 45, 0);
  B(g, 1.2, 27, D, D3.paint(), a - 0.2, 18, 0);
  B(g, L - 14, 0.8, 1.6, D3.led(), m, 17, f - 10);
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
function d3Divider(g, steps = [3, 2, 1], O) {
  const D = (O && O.deep) || 35;
  {
    const h = new THREE.Group();
    h.position.z = 16 - D / 2;
    g.add(h);
    g = h;
  } // 35 deep everywhere
  const L = 284,
    oak = D3.oak(),
    f = D / 2,
    t = 2.6,
    S = 33,
    cw = 39,
    a = -L / 2,
    c = a + 36,
    C = TVL.low,
    top = n => C + n * S; // C: counter height, the line shared with the TV wall // a..c
  const tbl = O && O.table,
    tx = c + t + steps.length * cw; // tbl: the low end's top is a swivel-and-unfold table; tx: where the shelves end
  const open = O && O.x,
    segs = open
      ? [
          [a, open[0] - 1.8],
          [open[1] + 1.8, L / 2],
        ]
      : tbl
        ? [
            [a, tx],
            [tx, L / 2, DIV_TABLE.drop],
          ]
        : [[a, L / 2]],
    inOpen = x => open && x > open[0] && x < open[1],
    bridge = open ? O.piano + 2 : 0; // the legs stand beside the base, not inside it
  const yb = bridge + 4,
    p2 = open ? (top(steps[0]) - yb) / 3 : S,
    T = open ? (k, n) => (inOpen(c + t + k * cw + cw - t) ? yb : C) + n * (inOpen(c + t + k * cw + cw - t) ? p2 : S) : (k, n) => top(n);
  const rowsOf = k => (O && inOpen(c + t + k * cw + cw - t) ? 3 - k : steps[k]);
  for (const [s0, s1, dr = 0] of segs) {
    const m = (s0 + s1) / 2,
      len = s1 - s0;
    B(g, len - (s1 === L / 2 ? 6 : 3), 8, D - 6, D3.dark(), m - (s1 === L / 2 ? 0 : 1.5), 0, 0);
    B(g, len, C - 11 - dr, D - 3, D3.gap(), m, 8, 0);
    B(g, len, C - 11 - dr, 1.6, D3.paint(), m, 8, -f + 0.8);
    if (!tbl) TB(g, len + (s1 === L / 2 ? 1 : 0), 3, D + 1, oak, m, C - 3, 0);
    else if (!dr) {
      TB(g, len, 3, D + 1, oak, m, C - 3, 0);
      TB(g, 1.6, DIV_TABLE.drop + 3, D + 1, oak, s1 - 0.8, C - 3 - DIV_TABLE.drop, 0);
    } // with the table: the counter board stops at the shelves' end
    const r0 = Math.max(s0, c),
      n = Math.round((s1 - r0) / 3);
    if (n > 0) {
      const bw = (s1 - r0) / n;
      for (let k = 0; k < n; k++) TB(g, bw - 1.1, C - 12 - dr, 1.6, oak, r0 + bw * (k + 0.5), 8.5, f - 0.9);
    }
  } // ribbed oak front, opens to the living room
  TB(g, 1.6, C - 11 - (tbl ? DIV_TABLE.drop : 0), D - 1, oak, L / 2 - 0.3, 8, 0);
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
    const ct = top(steps[0]) - t; // corner behind the TV-wall tall cupboard
    TB(g, t, ct - C, D, oak, a + t / 2, C, 0);
    B(g, c - a - t, ct - C, 1.6, D3.paint(), (a + t + c) / 2, C, f - 0.8);
    for (let r = 1; r < steps[0]; r++) TB(g, c - a - t, t, D - 1.6, oak, (a + t + c) / 2, C + r * S - t, -0.8);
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
  [box, books(6), jar, pile].slice(0, steps[0]).forEach((fn, r) => fn(a + t + 0.5, C + r * S)); // the corner cells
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
  }
  if (tbl) d3DividerTable(g, tx, L / 2, D, tbl);
  else Cyl(g, 11, 6, 6, mat('#8a9680', { roughness: 0.4 }), open ? 90 : 40, C, 0, 24);
}
const DIV_TABLE = { block: 10, th: 2, y: 76, gap: 2, drop: 1.5 }; // y: underside of the lower leaf
function d3DividerTable(g, x0, e, D, state) {
  // the low end of the divider as a table
  const oak = D3.oak(),
    { block, th, y, gap } = DIV_TABLE,
    xa = x0 + block,
    len = e - xa,
    isOpen = state === 'open',
    steel = mat('#8f9396', { roughness: 0.4 });
  TB(g, e - x0, 0.5, D, oak, (x0 + e) / 2, y - 0.5, 0); // teak face on the cabinet's own top, seen when the table is out
  TB(g, block - 0.3, 2 * th, D, oak, isOpen ? e - 22 : x0 + block / 2, y, 0); // the lift-out block
  const T = new THREE.Group();
  T.position.set(xa + D / 2, y, 0);
  if (isOpen) T.rotation.y = -Math.PI / 2;
  g.add(T); // pivot: a steel pin half a depth in from the table's end
  Cyl(g, 1.2, 1.2, 3, steel, xa + D / 2, y - 3.4, 0, 12);
  TB(T, len, th, D, oak, len / 2 - D / 2, 0, 0);
  TB(T, len, th, D, oak, len / 2 - D / 2, isOpen ? 0 : th, isOpen ? -D : 0); // lower leaf; upper leaf folded on top
  const xl = len - D / 2 + gap + 1.5;
  for (const z of [-D / 2 + 2, D / 2 - 2]) TB(T, 3, y, 4, oak, xl, -y, z);
  for (const yy of [-y + 8, -12]) TB(T, 3, 4, D - 8, oak, xl, yy, 0);
  TB(T, gap + 3, th, D, oak, len - D / 2 + (gap + 3) / 2, 0, 0); // leg frame fixed under the table's free end
  if (isOpen) {
    for (const x of [len * 0.45, len - D / 2 - 4]) B(T, 3, 2, D * 1.5, steel, x, -2, -D * 0.75); // two pull-out bars under the unfolded leaf
    const lin = mat('#c9b38c', { roughness: 0.8 });
    for (const [sx, sz, dir] of [
      [xa - 26, 46, 1],
      [xa - 26, 92, 1],
      [xa + 2 * D + 26, 46, -1],
      [xa + 2 * D + 26, 92, -1],
    ]) {
      TB(g, 40, 3, 40, oak, sx, 42, sz);
      B(g, 36, 1.5, 36, lin, sx, 45, sz, 0.6);
      for (const [dx, dz] of [
        [-17, -17],
        [17, -17],
        [-17, 17],
        [17, 17],
      ])
        TB(g, 3, 42, 3, oak, sx + dx, 0, sz + dz);
      for (const dz of [-17, 17]) TB(g, 3, 38, 3, oak, sx - dir * 18.5, 45, sz + dz);
      TB(g, 2, 14, 37, oak, sx - dir * 18.5, 68, sz);
    }
  } // four chairs (seat 45) around the 80-high table
}
