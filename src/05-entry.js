// Entry along the garage's east wall
const COAT = { a: -153, t: -48, b: 100, H: 213, D: 60, TW: 37, TH: 88, hat: 178, rail: 171, NI: { y0: 100, y1: 220, d: 20, w: 50 } }; // TW/TH: helmet cell under the window sill, one door wide; b: four doors of 37, 254.3 long (文公尺)

const NOT_C3 = ['straight', 'rounded']; // garage lines that keep the low door under the helmet cell
const COAT_SH = [79.8, 99]; // two loose shelves in the south (right) hanging bay, undersides; short jackets above
const COAT_NI_FLAT = { y0: 46, y1: 46, d: 0, w: 50, flat: true, sd: 12 }; // chosen instead of the small niche
// the other left/right arrangement
function d3Entry(g, NI = COAT.NI) {
  const oak = D3.oak(),
    b = COAT.b,
    back = -30,
    { a, t, H, D, TW, TH } = COAT,
    big = NI.y1 - NI.y0 > 60,
    cut = big ? 0 : NI.d,
    hc = big ? NI.d : 0,
    tb = t + TW,
    e = b,
    d = D,
    z = back + d / 2,
    p = D3.paint(),
    w0 = t - a,
    m = (a + t) / 2;
  // Low part: oak shoe boards at 3 / 21.6 / 40.2
  B(g, w0 - 4, 3, D - 6, D3.dark(), m, 0, -3);
  B(g, w0, H - 3, 1.5, p, m, 3, back + 0.8);
  B(g, w0 - cut, 2, D - 2, p, m + cut / 2, 62, -1);
  B(g, w0, 2, D - 2, p, m, H - 2, -1);
  // living-room side (north)
  if (NI.flat) {
    B(g, 1.8, H - 3, D - 2, p, a + 0.8, 3, -1); // plain side panel; the little board outside is its own piece (d3CoatBoard)
  } else {
    B(g, 1.8, NI.y0 - 3, D - 2, p, a + 0.8, 3, -1);
    B(g, 1.8, H - NI.y1, D - 2, p, a + 0.8, NI.y1, -1);
    B(g, 1.8, NI.y1 - NI.y0, 5, p, a + 0.8, NI.y0, -27.5);
    B(g, 1.8, NI.y1 - NI.y0, 3, p, a + 0.8, NI.y0, 26.5);
    {
      const xm = a + 1.7 + (NI.d - 1.7) / 2,
        dd = NI.d - 1.7;
      B(g, 1.2, NI.y1 - NI.y0, NI.w, p, a + NI.d + 0.6, NI.y0, 0);
      TB(g, dd, 1.8, NI.w + 3.6, oak, xm, NI.y0 - 1.8, 0);
      TB(g, dd, 1.8, NI.w + 3.6, oak, xm, NI.y1, 0); // back and sides in the cabinet's cream, only the horizontal boards are teak
      for (const sz of [-1, 1]) B(g, dd, NI.y1 - NI.y0, 1.8, p, xm, NI.y0, sz * (NI.w / 2 + 0.9));
      B(g, 1, 0.6, NI.w - 4, D3.led(), a + 4, NI.y1 - 0.6, 0);
      if (big) for (const y of [NI.y0 + 28, NI.y0 + 58, NI.y0 + 88]) TB(g, dd, 2, NI.w, oak, xm, y, 0); // three teak shelves: four levels of 30, like the tall cabinet's old recess
      const brass = mat('#c2a060', { roughness: 0.3, metalness: 0.2 }),
        vase = (y, z, h, c) =>
          P(
            g,
            new THREE.LatheGeometry(
              [
                [0.2, 0],
                [0.33, 0.3],
                [0.3, 0.62],
                [0.12, 0.86],
                [0.16, 1],
              ].map(v => new THREE.Vector2(v[0] * h, v[1] * h)),
              20,
            ),
            mat(c, { roughness: 0.4, side: THREE.DoubleSide }),
            a + 10,
            y,
            z,
          );
      const frame = (y, z, h, w) => {
          B(g, 1.4, h, w, D3.ink(), a + 13, y, z);
          B(g, 0.3, h - 3.5, w - 3, '#e8e2d4', a + 12.2, y + 1.8, z);
        },
        pot = (y, z, h, seed) => {
          const q = new THREE.Group();
          q.position.set(a + 10, y, z);
          plant(q, 12, 12, h, '#efece6', seed);
          g.add(q);
        };
      if (big) {
        pot(NI.y0, -14, 20, 9);
        frame(NI.y0, 8, 16, 12);
        vase(NI.y0 + 30, -14, 18, '#b5674a');
        vase(NI.y0 + 30, -4, 12, '#e4dccb');
        frame(NI.y0 + 30, 12, 14, 18);
        for (const z of [-12, -3]) {
          B(g, 1, 14, 3.2, '#a8452f', a + 12, NI.y0 + 68, z);
          P(g, new THREE.CylinderGeometry(4, 4, 0.8, 24), brass, a + 12.6, NI.y0 + 66, z).rotation.z = Math.PI / 2;
        }
        frame(NI.y0 + 60, 12, 15, 20); // medals
        B(g, 10, 2, 10, mat('#2b2b2b'), a + 10, NI.y0 + 90, -12);
        B(g, 3, 16, 3, brass, a + 10, NI.y0 + 92, -12);
        B(g, 10, 3, 7, brass, a + 10, NI.y0 + 108, -12);
        pot(NI.y0 + 90, 12, 20, 11);
      } else {
        vase(NI.y0, -13, 18, '#b5674a');
        frame(NI.y0, 4, 16, 12);
        pot(NI.y0, 16, 18, 9);
      }
    }
  }
  B(g, 1.8, H - 3, D - 2, p, t - 0.8, 3, -1);
  B(g, 1.8, H - 64, D - 2, p, m, 64, -1);
  B(g, 1.8, 62 - 4.8, D - 2, p, m, 4.8, -1); // centre panel through the shoe tiers too (as in the detail page)
  openShoes(g, a + 0.1, t, 3, D, 2, 18.6, cut); // three open tiers: the lower two continue into the screen's box
  TB(g, w0 - 3 - hc, 1.8, D - 5, oak, m + hc / 2, COAT.hat, -1); // fixed teak hat shelf; the body is one box 3..213
  const coats = ['#2d3a4a', '#7a5c3e', '#9b9b95', '#b5674a', '#5d6b57', '#3e2f2a', '#c9b38c', '#48545c'];
  for (const s of [0, 1]) {
    const x0 = s ? a + 3 + w0 / 2 : a + 3 + hc,
      rl = s ? w0 / 2 - 5 : w0 / 2 - 5 - hc,
      r = Cyl(g, 1.3, 1.3, rl, mat('#c9cdd1', { roughness: 0.3 }), 0, 0, 0, 10);
    r.rotation.z = Math.PI / 2;
    r.position.set(x0 + rl / 2 - 0.5, COAT.rail, 0);
    for (let k = 0; k < (s ? 5 : big ? 5 : 8); k++) {
      const h = s ? 52 + ((k * 3) % 5) * 2 : 62 + ((k * 37) % 5) * 10,
        c = mat(coats[(k + s * 3) % 8], { roughness: 0.95 });
      B(g, 4.2, h, 44, c, x0 + 5 + k * (s ? 8 : 6), COAT.rail - 4 - h, 0, 2);
    } // long coats end above the 64 board, short jackets above the loose shelves
  }
  for (const y of COAT_SH) B(g, w0 / 2 - 3.4, 1.8, D - 9, p, m + w0 / 4 - 0.4, y, 0.5); // loose shelves in the south bay
  for (const [y, h, c, k] of [
    [64, 12, '#7a5c3e', 0],
    [64, 11.5, '#2d2b2a', 1],
    [COAT_SH[0] + 1.8, 12, '#b5674a', 0],
    [COAT_SH[0] + 1.8, 11.5, '#c9b38c', 1],
  ])
    B(g, 16, h, 11, mat(c, { roughness: 0.8 }), m + w0 / 4 + (k ? 10 : -9.5), y, 6, 2.5); // bags under the short jackets
  B(g, 30, 22, 24, D3.linen(), a + 18.9, COAT.hat + 1.8, -16, 1); // over the hat shelf: hats box, helmets and a bag, as in the detail page
  B(g, 13, 20, 26, mat('#c9b38c', { roughness: 0.9 }), m + 8.4, COAT.hat + 1.8, 0, 3);
  // helmet column (35 wide, over the first low door; no north side of its own
  const fullHelmet = (x, y, zz, c, dir) => {
    const q = new THREE.Group();
    q.position.set(x, y, zz);
    q.rotation.y = (dir * Math.PI) / 2;
    g.add(q);
    const sh = P(
      q,
      new THREE.SphereGeometry(14, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.8),
      mat(c, { roughness: 0.28, side: THREE.DoubleSide }),
      0,
      12.5,
      0,
    );
    sh.scale.set(1, 1.02, 1.1); // 31 long (owner's largest, measured)
    const v = P(
      q,
      new THREE.SphereGeometry(14.3, 22, 10, -Math.PI * 0.32, Math.PI * 0.64, Math.PI * 0.34, Math.PI * 0.2),
      mat('#3a3f46', { roughness: 0.1, metalness: 0.2 }),
      0,
      12.5,
      0,
    );
    v.scale.set(1, 1.02, 1.1);
  };
  const openHelmet = (x, y, zz, c) => {
    const q = P(
      g,
      new THREE.SphereGeometry(12.5, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
      mat(c, { roughness: 0.3, side: THREE.DoubleSide }),
      x,
      y,
      zz,
    );
    q.scale.set(1, 1.2, 1.12);
    B(g, 14, 1, 4, mat('#2b2b2b'), x, y + 0.2, zz + 14);
  };
  {
    const iw = TW - 1.8,
      xm = t + iw / 2;
    B(g, 1.8, TH - 44, D - 2, p, tb - 0.9, 44, -1);
    B(g, iw, TH - 44, 1.5, p, xm, 44, back + 0.8);
    TB(g, TW, 4, D, oak, t + TW / 2, 40, 0);
    B(g, TW, 1.8, D, p, t + TW / 2, TH - 1.8, 0); // white top (owner's call), 18 mm like the sides
    // thin drawer over the helmets: wallet and keys
    B(g, iw, 1.8, D - 2, p, xm, 75.8, -1);
    B(g, iw - 0.5, 8.3, 1.8, p, xm, 77.75, D / 2 - 0.9, 0.2);
    B(g, 12, 0.8, 0.8, D3.dark(), xm, 80, D / 2 + 0.3);
    fullHelmet(xm, 44, 13.5, '#1f2226', 1);
    fullHelmet(xm, 44, -14.5, '#f2f2ef', 1);
    fullHelmet(t - 16.9, COAT.hat + 1.8, 8, '#2c4a7a', 0);
    openHelmet(a + 35.7, COAT.hat + 1.8, 11, '#c9cdd1');
  } // wardrobe top cupboard, south half
  // bench, as deep as the coat cabinet
  const w = e - tb,
    x = (tb + e) / 2,
    L = b - tb,
    c = (tb + b) / 2,
    one = L < 80,
    h0 = 40,
    f = z + d / 2;
  const cl = (t + b) / 2;
  for (const xx of [cl, b - 0.9]) B(g, 1.8, h0, d - 1.8, p, xx, 0, z - 0.9);
  B(g, b - t - 1.8, h0, 1, p, (t + b - 1.8) / 2, 0, back + 0.5);
  TB(g, L, 4, d, oak, c, h0, z); // the low cupboard runs from the wardrobe's side to the end
  // the bench doors are drawn with the wardrobe doors
  const bays = [
    [t + 0.2, cl - 0.9],
    [cl + 0.9, b - 1.8],
  ]; // two boxes, each with a bottom at 3 and one loose shelf
  const sc = ['#efece4', '#2d2b2a', '#7a4a2e', '#5f6f7a', '#b5674a', '#8a9680'];
  bays.forEach(([x0, x1], i) => {
    const cx = (x0 + x1) / 2,
      tag = o => (i ? o : (o.userData.floorLine = NOT_C3));
    tag(B(g, x1 - x0, 1.8, d - 4, p, cx, 3, z - 1)); // bottom
    tag(B(g, x1 - x0 - 0.4, 1.8, d - 8, p, cx, 20.4, z - 1.5)); // loose board shelf on pins
    for (const [y, r] of [
      [4.8, 0],
      [22.2, 1],
    ])
      for (let k = 0; k < 3; k++)
        for (const zz of [back + 16, f - 18])
          for (const s2 of [-1, 1])
            tag(B(g, 8.5, 9, 26, sc[(k * 2 + r + i + (zz > 0 ? 1 : 0)) % 6], x0 + 13 + k * 21 + s2 * 4.6, y, zz, 2.5));
  });
  {
    // 'curve3': no door under the helmet cell, the wardrobe's open teak shoe tiers run on into it
    const oc = new THREE.Group(),
      x0 = t + 0.9,
      x1 = tb - 1.8,
      cx = (x0 + x1) / 2;
    oc.userData.floorLine = ['curve3'];
    B(oc, 1.8, h0, d - 1.8, p, tb - 0.9, 0, z - 0.9); // partition on the floor line
    B(oc, x1 - x0, 3, D - 6, D3.dark(), cx, 0, -3);
    for (const y of [3, 21.6]) TB(oc, x1 - x0, 1.8, D - 4.7, oak, cx, y, 0.15);
    const xr = (tb + cl - 0.9) / 2;
    B(oc, cl - 0.9 - tb, 1.8, d - 4, p, xr, 3, z - 1); // the remaining door's bottom and shelf
    B(oc, cl - 0.9 - tb - 0.4, 1.8, d - 8, p, xr, 20.4, z - 1.5);
    for (const [y, c1] of [
      [4.8, '#5f6f7a'],
      [22.2, '#efece4'],
    ])
      for (const zz of [back + 16, f - 18]) for (const s2 of [-1, 1]) B(oc, 8.5, 9, 26, c1, xr + s2 * 4.6, y, zz, 2.5);
    for (const [y, c1] of [
      [4.8, '#2d2b2a'],
      [23.4, '#b5674a'],
    ])
      for (const s2 of [-1, 1]) B(oc, 8.5, 9, 26, c1, cx + s2 * 4.6, y, f - 18, 2.5);
    g.add(oc);
  }
  B(g, w - 2, 5, d - 8, D3.linen(), x, 44, z + 3, 2.2); // seat pad and a flat padded back: nothing sticks out
  {
    const n = Math.max(1, Math.round((w - 2) / 45));
    for (let k = 0; k < n; k++)
      B(g, (w - 2) / n - 0.6, 36, 10, mat('#c3bbab', { roughness: 0.95 }), tb + 1 + ((w - 2) / n) * (k + 0.5), 50, back + 5.4, 3);
  } // 10 cm back pads: the seat is 60 deep, about 50 to sit on
  B(g, 36, 26, 10, D3.sage(), x, 50, back + 16, 5).rotation.x = -0.16;
}
function d3CoatBoard(g) {
  // one teak board screwed to the outside of the coat cabinet's living-room side
  const NI = COAT_NI_FLAT,
    { a } = COAT,
    oak = D3.oak(),
    x = a - 1.3 - NI.sd / 2,
    y = NI.y0 + 3;
  TB(g, NI.sd, 3, NI.w, oak, x, NI.y0, 0);
  P(
    g,
    new THREE.LatheGeometry(
      [
        [0.2, 0],
        [0.33, 0.3],
        [0.3, 0.62],
        [0.12, 0.86],
        [0.16, 1],
      ].map(v => new THREE.Vector2(v[0] * 16, v[1] * 16)),
      20,
    ),
    mat('#b5674a', { roughness: 0.4, side: THREE.DoubleSide }),
    x,
    y,
    -14,
  );
  B(g, 1.4, 16, 12, D3.ink(), x + 3, y, 3);
  B(g, 0.3, 12.5, 9, '#e8e2d4', x + 2.2, y + 1.8, 3);
  {
    const q = new THREE.Group();
    q.position.set(x, y, 17);
    plant(q, 10, 10, 16, '#efece6', 9);
    g.add(q);
  }
}
function d3CoatDoors(g, N = COAT.NI) {
  const { a, t, H, D } = COAT,
    w = t - a,
    f = D / 2;
  {
    const L = COAT.b - t,
      nd = 4,
      dw = L / nd;
    for (let k = 0; k < nd; k++) {
      const x = t + dw * (k + 0.5),
        dg = new THREE.Group();
      B(dg, dw - 0.7, 38.7, 1.8, D3.paint(), x, 1, f - 0.9, 0.3);
      B(dg, dw - 0.7, 2, 0.3, D3.dark(), x, 1, f + 0.05);
      B(dg, 14, 0.7, 0.3, D3.dark(), x, 35, f + 0.05);
      B(dg, 14, 0.7, 0.3, D3.dark(), x, 32.6, f + 0.05);
      if (!k) dg.userData.floorLine = NOT_C3; // the door under the helmet cell
      g.add(dg);
    }
  } // bench: one pair per bay, vent slots
  const fx = a + 15,
    dw = (t - fx) / 2; // a 15 cm fixed panel at the north end clears the dowels
  for (const [y0, y1] of [[64, H]]) {
    B(g, 15 - 0.7, y1 - y0 - 0.7, 1.8, D3.paint(), a + 7.5, y0 + 0.35, f - 0.9, 0.3);
    for (const k of [0, 1]) B(g, dw - 0.7, y1 - y0 - 0.7, 1.8, D3.paint(), fx + dw * (k + 0.5), y0 + 0.35, f - 0.9, 0.3);
  } // wardrobe doors
  B(g, 1.2, H - COAT.TH, D, D3.paint(), t + 0.75, COAT.TH, 0); // wardrobe's south cap above the helmet cell
  if (N.flat) B(g, 1.2, H - 3, D, D3.paint(), a - 0.7, 3, 0);
  else {
    B(g, 1.2, N.y0 - 3, D, D3.paint(), a - 0.7, 3, 0);
    B(g, 1.2, H - N.y1, D, D3.paint(), a - 0.7, N.y1, 0);
    for (const sz of [-1, 1]) B(g, 1.2, N.y1 - N.y0, (D - N.w) / 2, D3.paint(), a - 0.7, N.y0, (sz * (D + N.w)) / 4);
  } // north cap with the niche opening
  for (const s of [-1, 1]) B(g, 1.4, 46, 1.6, D3.oak(), (fx + t) / 2 + s * 4, 100, f + 0.8, 0.5);
}
// Entry screen: thin round dowels from a planter up to the ceiling
const PB = { D: 28, H: 58, n: 26, T: 42 };
const pbRibs = (g, L, y, h, z) => {
  const n = Math.round((L / 92) * PB.n),
    bw = L / n;
  for (let k = 0; k < n; k++) TB(g, bw - 0.9, h, 1.4, D3.oak(), -L / 2 + bw * (k + 0.5), y, z);
};
// Low planting for the screen's trough beside the wardrobe doors
function lowPlanting(g, L, ys, f, seed) {
  // the west end (x < -L/2 + 46) is outside the wardrobe door's swing
  const r = rng(seed),
    leafG = new THREE.SphereGeometry(1, 8, 6),
    greens = ['#2f6b3a', '#3f7f45', '#4f8f4c', '#679f57'],
    pothos = ['#5b8f3c', '#7fae4a', '#a9c46a'];
  const leaf = (x, y, z, sx, sz, c, ry, rx) => {
    const m = P(g, leafG, mat(c, { roughness: 0.6 }), x, y, z);
    m.scale.set(sx, 0.45, sz);
    m.rotation.set(rx, ry, 0);
    return m;
  };
  {
    const x0 = -L / 2 + 12;
    for (let i = 0; i < 9; i++) {
      const hh = 24 + r() * 14,
        a = i * 2.3,
        bl = B(g, 3.2, hh, 0.5, mat(i % 2 ? '#3d6b3a' : '#4f7d45', { roughness: 0.55 }), x0 + Math.cos(a) * 3, ys - 1, 1 + Math.sin(a) * 3); // snake plant
      bl.rotation.set((r() - 0.5) * 0.3, a, (r() - 0.5) * 0.3);
      B(g, 0.5, hh * 0.9, 0.55, mat('#c9c46a'), x0 + Math.cos(a) * 3 + 1.4, ys - 1, 1 + Math.sin(a) * 3).rotation.copy(bl.rotation);
    }
  }
  {
    const x0 = -L / 2 + 26;
    for (let i = 0; i < 11; i++) {
      const a = i * 2.4 + r() * 0.3,
        len = 12 + r() * 6,
        tilt = 0.35 + r() * 0.35,
        st = Cyl(g, 0.3, 0.3, len, '#4c7a3c', 0, 0, 0, 5); // peace lily: leaves on stems, two white flowers
      st.position.set(
        x0 + (Math.sin(a) * Math.sin(tilt) * len) / 2,
        ys + (Math.cos(tilt) * len) / 2,
        1 + (Math.cos(a) * Math.sin(tilt) * len) / 2,
      );
      st.rotation.set(Math.cos(a) * tilt, 0, -Math.sin(a) * tilt);
      const tip = [x0 + Math.sin(a) * Math.sin(tilt) * len, ys + Math.cos(tilt) * len, 1 + Math.cos(a) * Math.sin(tilt) * len];
      leaf(tip[0], tip[1] + 2, tip[2], 3, 6.5, i % 3 ? '#2f6b3a' : '#3a7a40', a, -0.9).rotation.order = 'YXZ';
    }
    for (const [dx, hh] of [
      [-2, 30],
      [3, 26],
    ]) {
      Cyl(g, 0.25, 0.25, hh, '#5a8a48', x0 + dx, ys, 1, 5);
      const fl = leaf(x0 + dx, ys + hh + 2.5, 1.5, 2.2, 3.6, '#f4f2ea', 0, -1.3);
      fl.scale.y = 0.8;
    }
  }
  const n = Math.max(3, Math.round((L - 46) / 11));
  for (let k = 0; k < n; k++) {
    // the low part, where the doors pass over: under 62
    const cx = -L / 2 + 50 + (k * (L - 60)) / (n - 1),
      type = k % 3; // the last clump stays 10 in from the wardrobe
    if (type === 0)
      for (let i = 0; i < 26; i++) {
        const a = i * 2.4 + r(),
          rr = 1 + r() * 6.5;
        leaf(
          cx + Math.cos(a) * rr,
          ys + 0.8 + (6.5 - rr) * 0.65 + r() * 0.6,
          Math.sin(a) * rr * 0.9 + 2,
          2.4,
          1.8,
          greens[(i + k) % 4],
          a,
          -1 + r() * 0.7,
        );
      }
    // rosette, leaves cupped upward
    else if (type === 1)
      for (let i = 0; i < 22; i++) {
        const hh = 4 + r() * 2,
          bl = P(
            g,
            new THREE.ConeGeometry(0.35, hh, 4),
            mat(greens[i % 2], { roughness: 0.7 }),
            cx + (r() - 0.5) * 9,
            ys + hh / 2,
            1 + (r() - 0.5) * 10,
          );
        bl.rotation.set((r() - 0.5) * 0.8, 0, (r() - 0.5) * 0.8);
      }
    // mondo grass
    else {
      for (let i = 0; i < 14; i++) {
        const a = i * 2.4,
          rr = 1 + (i % 4) * 1.4;
        leaf(cx + Math.cos(a) * rr, ys + 1.2 + r() * 3, Math.sin(a) * rr + 3, 2.4, 2, pothos[i % 3], a, -0.7 + r() * 0.5);
      }
      for (const dx of [-3, 1, 4]) {
        // pothos vines trailing over the entry edge
        let x = cx + dx,
          z = 6;
        const pts = [];
        while (z < f + 1) {
          pts.push([x, ys + 1, z]);
          z += 2.2;
          x += (r() - 0.5) * 1.5;
        }
        for (let yy = ys - 1; yy > ys - 10 - r() * 9; yy -= 2.4) pts.push([x + (r() - 0.5) * 2.4, yy, f + 1.2]);
        pts.forEach(([px, py, pz], i) => leaf(px, py, pz, 2.1, 1.6, pothos[i % 3], r() * 3, pz > f ? 1.3 : -0.3));
      }
    }
  }
}
function d3DowelScreen(g, L, H, join = false) {
  // join: the east end butts the coat cabinet's front and its shoe boards run on
  const oak = D3.oak(),
    p = D3.paint(),
    { D, H: h, T } = PB,
    f = D / 2;
  B(g, L - 1, 3, D - 4, D3.dark(), 0, 0, 0);
  B(g, L - 1, h - 4, 1, D3.gap(), 0, 3, -f + 1.6);
  pbRibs(g, L, 0, h, -f + 0.7); // back, toward the living room
  for (const sx of [-1, 1]) {
    const y0 = join && sx > 0 ? 42 : 0;
    TB(g, 1.6, h - y0, D - 3.2, oak, sx * (L / 2 - 0.8), y0, -0.6);
  } // stop behind the ribbed doors // east side
  for (const y of [3, 21.6, 40.2]) TB(g, L - (join ? 1.6 : 3.2), 1.8, D - 4.7, oak, join ? 0.8 : 0, y, 0.15); // floor, middle shelf
  const cols = ['#efece4', '#2d2b2a', '#7a4a2e', '#5f6f7a', '#b5674a', '#8a9680'];
  for (let r = 0; r < 2; r++)
    for (let k = 0; k < 3; k++)
      for (const s of [-1, 1]) {
        const c = cols[(k + r * 3) % 6],
          x = (k - 1) * 29.4,
          y = 4.8 + r * 18.6,
          z = s * 4.8 - 0.6;
        B(g, 27, 4.5, 8.6, c, x, y, z, 2);
        B(g, 14, 9, 8, c, x - 6, y, z, 2.5);
      }
  const [so, op] = grilleSets(g);
  B(so, L - 3, h - T - 3, D - 3, D3.gap(), 0, T, 0);
  pbRibs(so, L, T, h - T, f - 0.7);
  B(op, L - 6, h - T - 5, D - 8, mat('#b9bcc0', { roughness: 0.35, metalness: 0.5 }), 0, T + 1, -1); // the stainless tray shows between the slats
  grilleLeaf(op, -L / 2 + 0.5, L / 2 - 0.5, T, h, f, 1.4, false);
  B(g, L - 4, 1, D - 4, '#4a3b2c', 0, h - 3, 0);
  if (join)
    lowPlanting(g, L, h - 2, f, 31); // from the entry: plants first, then the dowels
  else {
    const np = Math.round(L / 19);
    for (let k = 0; k < np; k++) {
      const q = new THREE.Group();
      q.position.set(-L / 2 + 12 + (k * (L - 24)) / (np - 1), 44, 3);
      plant(q, 20, 20, 38 + (k % 2) * 8, '#4a3b2c', 21 + k);
      g.add(q);
    }
  }
  const m = Math.round(L / 7.2);
  for (let k = 0; k < m; k++) Cyl(g, 1.15, 1.15, H - h + 2 - 4, oak, -L / 2 + 2 + ((L - 4) * k) / (m - 1), h - 2, -f + 3.3, 12); // dowels on the living-room side, in line with the coat cabinet's north side
  TB(g, L, 4, 5, oak, 0, H - 4, -f + 3.3); // top rail; the screen stops short of the ceiling and is fixed to the coat cabinet
}
// The family's calligraphy 鶴衝天
function d3Crane(g) {
  const s = 90 / 528,
    wood = mat('#3b2620', { roughness: 0.45 }),
    X = px => (px - 291) * s,
    Y = py => (765 - py) * s;
  for (const px of [230, 253, 278, 303, 328, 352]) B(g, 1.2, 90, 1.2, wood, X(px), 0, 0);
  for (const py of [313, 683]) B(g, (375 - 210) * s, 1.3, 1.4, wood, X(292.5), Y(py) - 0.65, 1.2);
  const tex = photoTex('crane'),
    m = tex ? new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }) : mat('#d9c49a', { roughness: 0.8 });
  P(g, new THREE.PlaneGeometry((330 - 258) * s, Y(313) - Y(683) - 1.3), m, X(294), (Y(313) + Y(683)) / 2, 0.8);
}
// A framed print from the owner's photo
function d3Framed(g, key, w, h) {
  B(g, w, h, 2.5, mat('#9a6b3a', { roughness: 0.45 }), 0, 0, 1.25);
  const tex = photoTex(key);
  if (tex) P(g, new THREE.PlaneGeometry(w - 0.2, h - 0.2), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }), 0, h / 2, 2.52);
}
// The cloth landscape
function d3ClothScroll(g, key, w, h) {
  const rod = mat('#1c1c1e', { roughness: 0.35 }),
    tex = photoTex(key);
  P(
    g,
    new THREE.PlaneGeometry(w, h),
    tex ? new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }) : mat('#d9d2c4'),
    0,
    2 + h / 2,
    0.9,
  );
  for (const y of [1, h + 3]) {
    const c = Cyl(g, 1, 1, w + 5, rod, 0, 0, 0, 12);
    c.rotation.z = Math.PI / 2;
    c.position.set(0, y, 1);
  }
  for (const sx of [-1, 1]) {
    const dx = w / 2 - 2,
      dy = 11,
      L = Math.hypot(dx, dy),
      q = Cyl(g, 0.15, 0.15, L, '#2b2b2b', 0, 0, 0, 5);
    q.position.set((sx * dx) / 2, h + 3 + dy / 2, 1);
    q.rotation.z = sx * Math.atan2(dx, dy);
  }
  B(g, 1.2, 1.2, 1.5, mat('#b9bdc1', { metalness: 0.5, roughness: 0.4 }), 0, h + 13.4, 0.75);
}
function d3PlanterDoors(g, L) {
  const [so, op] = grilleSets(g);
  B(so, L / 2 - 0.5, PB.T - 4, 0.6, D3.gap(), -L / 4, 3.2, PB.D / 2 - 1.8);
  B(so, L / 2 - 0.5, PB.T - 4, 0.6, D3.gap(), L / 4, 3.2, PB.D / 2 - 1.8);
  pbRibs(so, L, 0.6, PB.T - 1.2, PB.D / 2 - 0.7);
  for (const s of [-1, 1]) grilleLeaf(op, s < 0 ? -L / 2 + 0.25 : 0.25, s < 0 ? -0.25 : L / 2 - 0.25, 0.6, PB.T - 0.6, PB.D / 2, 2); // 2 deep: clear of the shelves
}
