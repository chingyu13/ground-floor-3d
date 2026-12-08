// ---------- front, outside walls
const RM = {
  greige: () => mat('#aaa48e', { roughness: 0.45, metalness: 0.15 }),
  greigeD: () => mat('#98927d', { roughness: 0.5 }),
  glass: () =>
    smat(
      'frontGlass',
      () => new THREE.MeshStandardMaterial({ color: 0x93a1a5, transparent: true, opacity: 0.8, roughness: 0.18, depthWrite: false }),
    ),
  mesh: () =>
    smat(
      'doorMesh',
      () => new THREE.MeshStandardMaterial({ color: 0x5c625d, transparent: true, opacity: 0.6, roughness: 0.9, depthWrite: false }),
    ),
  steel: () => mat('#bcc0c2', { roughness: 0.32, metalness: 0.05 }),
  rust: () =>
    smat(
      'rust',
      () =>
        new THREE.MeshStandardMaterial({
          roughness: 0.5,
          metalness: 0.25,
          map: canvasTex(
            512,
            (g, s) => {
              const r = rng(91);
              g.fillStyle = '#a39b90';
              g.fillRect(0, 0, s, s);
              for (let i = 0; i < 260; i++) {
                g.fillStyle = `rgba(${r() > 0.5 ? '120,86,58' : '190,190,188'},${0.04 + r() * 0.12})`;
                g.fillRect(r() * s, r() * s, 4 + r() * 120, 2 + r() * 30);
              }
              for (let i = 0; i < 500; i++) {
                g.fillStyle = 'rgba(104,66,40,.35)';
                g.fillRect(r() * s, r() * s, 1 + r() * 3, 1 + r() * 3);
              }
            },
            120,
          ),
        }),
    ),
  brownTile: () =>
    smat(
      'brownTile',
      () =>
        new THREE.MeshStandardMaterial({
          roughness: 0.5,
          map: canvasTex(
            128,
            (g, s) => {
              g.fillStyle = '#d0c4b4';
              g.fillRect(0, 0, s, s);
              for (let y = 0; y < 2; y++)
                for (let x = 0; x < 2; x++) {
                  g.fillStyle = ['#8f6a55', '#86614c', '#98725c', '#8a6450'][y * 2 + x];
                  g.fillRect(x * 64 + 2, y * 64 + 2, 60, 60);
                }
            },
            20,
          ),
        }),
    ),
  concrete: () =>
    smat(
      'concrete',
      () =>
        new THREE.MeshStandardMaterial({
          roughness: 0.95,
          map: canvasTex(
            256,
            (g, s) => {
              const r = rng(44);
              g.fillStyle = '#8d8b85';
              g.fillRect(0, 0, s, s);
              for (let i = 0; i < 1600; i++) {
                g.fillStyle = `rgba(${r() > 0.5 ? '60,58,54' : '176,174,168'},.16)`;
                g.fillRect(r() * s, r() * s, 2 + r() * 9, 2 + r() * 5);
              }
            },
            140,
          ),
        }),
    ),
  asphalt: () =>
    smat(
      'asphalt',
      () =>
        new THREE.MeshStandardMaterial({
          roughness: 1,
          map: canvasTex(
            256,
            (g, s) => {
              const r = rng(45);
              g.fillStyle = '#6a6a6d';
              g.fillRect(0, 0, s, s);
              for (let i = 0; i < 3000; i++) {
                g.fillStyle = r() > 0.5 ? 'rgba(40,40,44,.35)' : 'rgba(150,150,154,.3)';
                g.fillRect(r() * s, r() * s, 2, 2);
              }
            },
            110,
          ),
        }),
    ),
  kraft: () => mat('#b08b5f', { roughness: 0.95 }),
  darkwood: () => mat('#4b1f14', { roughness: 0.3 }),
};
const textCanvas = (w, h, draw) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.encoding = THREE.sRGBEncoding;
  t.anisotropy = 4;
  return t;
};
const KAI = '"Kaiti TC","BiauKai","DFKai-SB","KaiTi",serif';
function couplet(text, vertical) {
  // red spring couplet with brush characters
  const n = text.length;
  return textCanvas(vertical ? 120 : 110 * n, vertical ? 108 * n : 120, (g, w, h) => {
    g.fillStyle = '#c4121f';
    g.fillRect(0, 0, w, h);
    const r = rng(n * 31);
    for (let i = 0; i < 500; i++) {
      g.fillStyle = 'rgba(240,190,90,.35)';
      g.fillRect(r() * w, r() * h, 2, 2);
    }
    g.fillStyle = '#17110f';
    g.font = `700 ${vertical ? 84 : 86}px ${KAI}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    [...text].forEach((c, i) => g.fillText(c, vertical ? w / 2 : ((i + 0.5) * w) / n, vertical ? ((i + 0.5) * h) / n : h / 2 + 4));
  });
}
function etched(w, h) {
  // clear border line and scrolled corners etched in the frosted glass
  const k = 3,
    t = textCanvas(Math.round(w * k), Math.round(h * k), (g, W, H) => {
      g.strokeStyle = 'rgba(52,60,62,.8)';
      g.lineWidth = 2;
      const m = 13;
      g.strokeRect(m, m, W - 2 * m, H - 2 * m);
      for (const [x, y, sx, sy] of [
        [m, m, 1, 1],
        [W - m, m, -1, 1],
        [m, H - m, 1, -1],
        [W - m, H - m, -1, -1],
      ]) {
        g.save();
        g.translate(x, y);
        g.scale(sx, sy);
        g.lineWidth = 2.6;
        for (const [cx, cy, r] of [
          [9, 9, 6],
          [23, 8, 6],
          [8, 23, 6],
          [36, 7, 4],
          [7, 36, 4],
        ]) {
          g.beginPath();
          g.arc(cx, cy, r, 0.4, 5.4);
          g.stroke();
        }
        g.restore();
      }
    });
  return new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, side: THREE.DoubleSide });
}
// Six-panel front, seen in the photos from the street and from inside
function realFront(sf, L, H, t, wallMat) {
  const al = RM.greige(),
    alD = RM.greigeD(),
    gl = RM.glass(),
    W = L - 10,
    x0 = -W / 2,
    out = -1;
  B(sf, L, H - 332 > 1 ? H - 332 : 1, t, wallMat, 0, Math.min(332, H - 1), 0);
  B(sf, L + 6, 46, 20, RM.rust(), 0, 288, out * (t / 2 + 8));
  B(sf, L + 6, 2, 22, alD, 0, 288, out * (t / 2 + 9)); // roller-shutter housing outside
  B(sf, L - 4, 38, 16, alD, 0, 290, t / 2 + 6, 0.6);
  B(sf, L - 4, 1, 16.4, RM.steel(), 0, 303, t / 2 + 6); // and its box inside
  for (const s of [-1, 1]) B(sf, 5, 288, 9, al, s * (W / 2 - 2.5), 0, 0);
  B(sf, W, 3, 10, al, 0, 0, 0);
  B(sf, W, 7, 9, al, 0, 215, 0);
  B(sf, W, 5, 9, al, 0, 283, 0);
  for (const k of [1, 2]) B(sf, 6, 61, 8, al, x0 + (W * k) / 3, 222, 0);
  for (let k = 0; k < 3; k++) {
    const w = W / 3 - 8,
      x = x0 + (W * (k + 0.5)) / 3;
    B(sf, w, 61, 0.8, gl, x, 222, 0);
    P(sf, new THREE.PlaneGeometry(w, 60), etched(w, 60), x, 252, out * 0.8);
  }
  const widths = [0.173, 0.145, 0.182, 0.182, 0.145, 0.173];
  let x = x0;
  widths.forEach((f, i) => {
    const w = W * f,
      c = x + w / 2,
      door = i === 2 || i === 3,
      z = door ? out * 1.5 : i === 1 || i === 4 ? 1 : 0;
    x += w;
    for (const s of [-1, 1]) B(sf, door ? 7.5 : 5.5, 212, 5, al, c + s * (w / 2 - (door ? 3.8 : 2.8)), 3, z);
    for (const [y, h] of [
      [3, 7],
      [64, 8],
      [208, 7],
    ])
      B(sf, w - 8, h, 5, al, c, y, z);
    B(sf, w - 10, 56, 2, al, c, 9, z);
    for (let k = 1; k < 5; k++) for (const s of [-1, 1]) B(sf, 0.5, 52, 0.4, alD, c - w / 2 + 6 + ((w - 12) * k) / 5, 11, z + s * 1.2);
    const gw = w - (door ? 15 : 11),
      gy = 72,
      gh = 136;
    if (!door) {
      B(sf, gw, gh, 0.8, gl, c, gy, z);
      P(sf, new THREE.PlaneGeometry(gw, gh), etched(gw, gh), c, gy + gh / 2, z + out * 0.7);
    } else {
      B(sf, gw, gh, 0.6, RM.mesh(), c, gy, z + 0.8);
      B(sf, gw, gh, 0.6, gl, c, gy, z + 1.8);
      for (let k = 0; k < 6; k++) B(sf, 2, gh, 1.6, al, c - gw / 2 + (gw * (k + 0.7)) / 6.4, gy, z + out * 1.4);
      for (const y of [106, 119, 171, 184]) B(sf, gw, 2.2, 1.8, al, c, y, z + out * 1.6);
      const gold = mat('#b5924a', { roughness: 0.4 });
      for (const s of [-1, 1]) B(sf, 0.8, gh, 0.6, gold, c + s * (gw / 2 - 0.2), gy, z + out * 2.4);
      for (const y of [gy, gy + gh - 0.8]) B(sf, gw, 0.8, 0.6, gold, c, y, z + out * 2.4);
      const hx = c + (i === 2 ? 1 : -1) * (w / 2 - 4);
      for (const s of [-1, 1]) {
        Cyl(sf, 1.1, 1.1, 24, RM.steel(), hx, 90, z + s * 6, 12);
        for (const y of [93, 110]) B(sf, 1.4, 1.4, 5, RM.steel(), hx, y, z + s * 4);
      }
      if (i === 2) B(sf, 4, 10, 2, RM.steel(), hx, 128, z + out * 3, 0.5);
    }
  });
  const hang = (tex, w, h, px, py) => {
    const m = P(
      sf,
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, side: THREE.DoubleSide }),
      px,
      py,
      out * 3.4,
    );
    m.rotation.y = Math.PI;
  };
  hang(couplet('遠名聲展大圖鴻', false), 116, 17, 0, 237);
  hang(couplet('財源更比水源長', true), 18, 116, W * 0.19 + 9 - 2, 146);
  hang(couplet('生意如同春意滿', true), 18, 116, -(W * 0.19 + 9 - 2), 146);
  for (const [px, h] of [
    [W / 3, 34],
    [-W / 3, 47],
  ]) {
    const r = Cyl(sf, 3, 3, W / 3 - 4, '#eeece6', 0, 0, 0, 16);
    r.rotation.z = Math.PI / 2;
    r.position.set(px, 284, t / 2 + 4);
    B(sf, W / 3 - 8, h, 0.5, mat('#e9e6de', { roughness: 0.95 }), px, 284 - h, t / 2 + 5);
  } // roller blinds
  B(sf, 24, 288, t + 8, RM.brownTile(), L / 2 + 10, 0, out * 2); // tiled pier toward the neighbour
  for (const [px, s] of [
    [L / 2 + 4, 1],
    [-L / 2 + 4, -1],
  ]) {
    B(sf, 12, 12, 8, '#d9cfb2', px, 292, out * (t / 2 + 21), 1);
    const c = Cyl(sf, 3.6, 3.6, 18, '#e6e4de', 0, 0, 0, 16);
    c.position.set(px - s * 4, 309, out * (t / 2 + 28));
    c.rotation.set(Math.PI / 2 - 0.35, 0, s * 0.4);
  } // cameras
}
function ovalGrille(grp, W, z0, z1, z) {
  // stainless window guard with nested capsules (living-room windows, outside)
  const st = RM.steel(),
    H = z1 - z0,
    n = 3,
    cw = W / n;
  const F = 2.4;
  for (const y of [z0 - 2, z1]) B(grp, W + 8, F, 9, st, 0, y, z);
  for (const s of [-1, 1]) B(grp, F, H + 4, 9, st, s * (W / 2 + 3), z0 - 2, z);
  for (let k = 0; k < n; k++)
    for (const r of [cw * 0.38, cw * 0.17]) {
      const x = -W / 2 + cw * (k + 0.5),
        big = r > cw * 0.25,
        lo = z0 + (big ? 4 : 20) + r,
        hi = z1 - (big ? 4 : 18) - r;
      for (const [y, rot] of [
        [hi, 0],
        [lo, Math.PI],
      ]) {
        const a = P(grp, new THREE.TorusGeometry(r, 0.8, 6, 20, Math.PI), st, x, y, z);
        a.rotation.z = rot;
      }
      for (const s of [-1, 1]) B(grp, 1.5, hi - lo, 1.5, st, x + s * r, lo, z);
    }
  for (const f of [0.25, 0.5, 0.72]) B(grp, W + 4, 1.8, 1.8, st, 0, z0 + H * f, z - 0.6);
}
function acUnit(g, len) {
  // outdoor unit on brackets under a corrugated lid; back to the wall at -z
  B(g, 84, 62, 34, '#dedcd5', 0, 0, 22, 2);
  const f = Cyl(g, 25, 25, 1.4, '#34383a', 0, 0, 0, 32);
  f.rotation.x = Math.PI / 2;
  f.position.set(-12, 31, 39.4);
  for (let k = 0; k < 9; k++) B(g, 54, 0.8, 1, '#8a8c8a', -12, 7 + k * 6, 40.4);
  const lid = B(g, 100, 1.6, 52, '#8d8778', 0, 70, 25);
  lid.rotation.x = 0.16;
  for (const s of [-1, 1]) {
    B(g, 3, 3, 40, '#6d6a62', s * 34, -3, 20);
    const b = B(g, 3, 44, 3, '#6d6a62', s * 34, -34, 16);
    b.rotation.x = 0.75;
    B(g, 1.6, 74, 1.6, '#6d6a62', s * 46, -3, 44);
  }
  if (len) Cyl(g, 3, 3, len, '#b5b0a3', 30, -len - 2, 4, 10);
}
function bush(g, x, y, z, w, h, cols, flower, seed) {
  const r = rng(seed);
  for (let k = 0; k < 15; k++) {
    const a = r() * 6.283,
      q = Math.sqrt(r()) * 0.34,
      s = P(
        g,
        new THREE.IcosahedronGeometry(0.5, 1),
        cols[k % cols.length],
        x + Math.cos(a) * q * w,
        y + h * (0.3 + r() * 0.45),
        z + Math.sin(a) * q * w,
        { flatShading: true, roughness: 0.95 },
      ),
      k2 = 0.42 + r() * 0.22;
    s.scale.set(w * k2, h * k2 * 1.05, w * k2);
    s.rotation.y = a;
  }
  if (flower)
    for (let k = 0; k < 16; k++) {
      const a = r() * 6.283;
      P(
        g,
        new THREE.IcosahedronGeometry(3 + r() * 2, 0),
        flower,
        x + Math.cos(a) * w * 0.44,
        y + h * (0.45 + r() * 0.4),
        z + Math.sin(a) * w * 0.44,
      );
    }
}
// Lane side: kerbed planter along the house
function laneGarden(g, x0) {
  const G1 = ['#33592c', '#3f6b35', '#4a7a3e'],
    G2 = ['#4f8a3a', '#62a046', '#3f7431'],
    Y = ['#8d9b3c', '#b0b34c', '#5e7d35'];
  B(g, 14, 34, 900, RM.concrete(), x0 + 88, 0, -110);
  B(g, 82, 26, 900, '#4a3f33', x0 + 41, 0, -110);
  B(g, 95, 34, 12, RM.concrete(), x0 + 47, 0, 346);
  for (const [z, w, h, c, f, s] of [
    [250, 118, 120, G1, 0, 1],
    [150, 130, 88, G2, 0, 2],
    [62, 78, 84, Y, 0, 3],
    [-6, 64, 62, G1, 0, 4],
    [-70, 56, 48, G2, 0, 5],
    [-140, 92, 76, G1, '#c9332b', 6],
    [-228, 96, 80, G1, '#c9332b', 7],
    [-318, 96, 74, G1, 0, 8],
    [-402, 90, 86, G2, 0, 9],
    [-480, 80, 70, G1, 0, 10],
  ])
    bush(g, x0 + 46, 22, z, w, h, c, f, s);
  for (const [x, z, r, h, col, pw, ph, c, f, s] of [
    [44, 742, 34, 38, '#5b5a60', 92, 78, G2, 0, 21],
    [34, 660, 17, 26, '#a9593a', 48, 44, G1, 0, 22],
    [58, 622, 18, 24, '#5c7c8c', 46, 36, G2, 0, 23],
    [30, 574, 20, 30, '#c7c2b4', 46, 52, G2, 0, 24],
    [62, 540, 15, 20, '#a9593a', 38, 34, G1, 0, 25],
    [32, 494, 19, 28, '#8fa3a8', 50, 58, G2, 0, 26],
    [60, 452, 16, 22, '#c89a3c', 40, 48, G1, '#a45cc0', 27],
    [34, 404, 18, 26, '#dcd8cc', 46, 62, G1, 0, 28],
  ]) {
    Cyl(g, r, r * 0.78, h, col, x0 + x, 0, z, 20);
    bush(g, x0 + x, h - 6, z, pw, ph, c, f, s);
  }
}
const bathLike = (key, base, joint, w, h) =>
  smat(
    key,
    () => {
      const t = canvasTex(
        256,
        (c, s) => {
          const r = rng(12);
          c.fillStyle = base;
          c.fillRect(0, 0, s, s);
          for (let i = 0; i < 90; i++) {
            c.fillStyle = `rgba(${r() > 0.5 ? '255,255,255' : '168,170,172'},.07)`;
            c.beginPath();
            c.ellipse(r() * s, r() * s, 10 + r() * 34, 5 + r() * 14, r() * 3, 0, 6.3);
            c.fill();
          }
          c.strokeStyle = joint;
          c.lineWidth = 2.2;
          for (let i = 0; i <= 2; i++) {
            c.beginPath();
            c.moveTo((i * s) / 2, 0);
            c.lineTo((i * s) / 2, s);
            c.moveTo(0, (i * s) / 2);
            c.lineTo(s, (i * s) / 2);
            c.stroke();
          }
        },
        40,
      );
      t.repeat.set(1 / (2 * w), 1 / (2 * h));
      return new THREE.MeshStandardMaterial({ map: t, roughness: 0.25, side: THREE.DoubleSide, emissive: 0x2c2c2a });
    },
    true,
  );
// Tiled wall face with rectangular holes: u along the wall, v up
function tiledFace(g, m, u0, u1, H, holes, pos) {
  const cuts = [...new Set([u0, u1, ...holes.flatMap(h => [Math.max(u0, h[0]), Math.min(u1, h[1])])])].sort((a, b) => a - b);
  for (let k = 0; k < cuts.length - 1; k++) {
    const a = cuts[k],
      b = cuts[k + 1],
      mid = (a + b) / 2,
      hs = holes.filter(h => h[0] < mid && h[1] > mid).sort((p, q) => p[2] - q[2]);
    let v = 0;
    const seg = [];
    for (const h of hs) {
      if (h[2] > v) seg.push([v, h[2]]);
      v = Math.max(v, h[3]);
    }
    if (v < H) seg.push([v, H]);
    for (const [p, q] of seg) {
      if (b - a < 0.5 || q - p < 0.5) continue;
      const geo = new THREE.PlaneGeometry(b - a, q - p),
        uv = geo.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, a + uv.getX(i) * (b - a), p + uv.getY(i) * (q - p));
      const mesh = new THREE.Mesh(geo, m);
      pos(mesh, mid, (p + q) / 2);
      g.add(mesh);
    }
  }
}
// The real kitchen. World x / z
function realKitchen(add3, W, E, N, S) {
  const lam = smat(
      'lam',
      () =>
        new THREE.MeshStandardMaterial({
          roughness: 0.45,
          map: canvasTex(
            256,
            (g, s) => {
              const r = rng(8);
              g.fillStyle = '#cfc4ad';
              g.fillRect(0, 0, s, s);
              for (let i = 0; i < 240; i++) {
                g.fillStyle = `rgba(${r() > 0.5 ? '238,228,208' : '160,142,116'},.1)`;
                g.beginPath();
                g.ellipse(r() * s, r() * s, 6 + r() * 26, 4 + r() * 10, r() * 3, 0, 6.3);
                g.fill();
              }
            },
            80,
          ),
        }),
    ),
    st = RM.steel(),
    dk = mat('#1f1d1b'),
    edge = mat('#a8977a');
  const bow = (g, x, y, z, v) => {
    const t = P(g, new THREE.TorusGeometry(5, 0.6, 6, 14, Math.PI), st, x, y, z);
    t.rotation.x = Math.PI / 2;
    if (v) t.rotation.set(0, Math.PI / 2, Math.PI / 2);
  };
  const fronts = (g, x0, n, w, y0, y1, z, hy) => {
    for (let k = 0; k < n; k++) {
      TB(g, w - 0.8, y1 - y0, 1.8, lam, x0 + w * (k + 0.5), y0, z);
      bow(g, x0 + w * (k + 0.5) + (k % 2 ? -1 : 1) * w * 0.2, hy, z + 1.4);
    }
  };
  add3('流理台（不鏽鋼檯面）', '300 × 58 × 82 cm', g => {
    const z = N + 29,
      f = N + 58,
      x0 = W + 42,
      x1 = 106,
      L = x1 - x0;
    B(g, L, 8, 50, dk, (x0 + x1) / 2, 0, z - 3);
    B(g, L, 70, 55, edge, (x0 + x1) / 2, 8, z - 1);
    for (let k = 0; k < 3; k++) {
      TB(g, 32, 22, 1.8, lam, x0 + 17, 9 + k * 23, f);
      bow(g, x0 + 17, 22 + k * 23, f + 1.4);
    }
    const s0 = x0 + 35;
    fronts(g, s0, 2, 37, 9, 60, f, 54);
    B(g, 74, 16, 2.4, st, s0 + 37, 61, f);
    for (const k of [0, 1]) {
      const q = Cyl(g, 3, 3, 3, dk, 0, 0, 0, 16);
      q.rotation.x = Math.PI / 2;
      q.position.set(s0 + 10 + k * 54, 69, f + 3);
    } // stove front
    fronts(g, s0 + 75, 4, (x1 - s0 - 75) / 4, 9, 77, f, 70);
    B(g, L, 4, 60, st, (x0 + x1) / 2, 78, z + 1, 1.4);
    B(g, L, 7, 2, st, (x0 + x1) / 2, 82, N + 1);
    B(g, 72, 1.6, 44, '#15171a', s0 + 37, 82, z + 2);
    for (const k of [0, 1]) {
      const r = P(g, new THREE.TorusGeometry(10, 1, 6, 20), '#44484b', s0 + 18 + k * 38, 84.5, z + 2);
      r.rotation.x = Math.PI / 2;
    }
    B(g, 62, 0.6, 40, mat('#5f6467', { roughness: 0.4 }), x1 - 40, 81.8, z + 2);
    B(g, 54, 0.5, 33, mat('#383c3f', { roughness: 0.5 }), x1 - 40, 82.3, z + 2);
    const tap = P(g, new THREE.TorusGeometry(9, 1.1, 8, 16, Math.PI), st, x1 - 46, 112, N + 12);
    tap.rotation.y = Math.PI / 2;
    B(g, 14, 5, 5, st, x1 - 46, 108, N + 3, 1);
    Cyl(g, 16, 10, 8, '#3a3d40', s0 + 56, 85, z + 2, 24);
    B(g, 26, 2, 3, dk, s0 + 78, 91, z + 8);
    Cyl(g, 14, 14, 17, '#c5371f', s0 - 2, 82, z - 4, 24);
    Cyl(g, 13, 14, 3, st, s0 - 2, 99, z - 4, 24); // wok, red steamer
    for (const [x, r, h, c] of [
      [x1 - 100, 7, 8, '#ece8de'],
      [x1 - 88, 5, 9, '#f2f0ea'],
      [x1 - 80, 4, 6, '#8a3a2a'],
      [x1 - 112, 4, 14, '#d9d3c4'],
    ])
      Cyl(g, r, r * 0.8, h, c, x, 82, z + 4, 16);
  });
  add3('流理台轉角（電鍋）', '40 × 58 × 108 cm', g => {
    B(g, 40, 8, 50, dk, W + 21, 0, N + 26);
    B(g, 40, 92, 56, edge, W + 21, 8, N + 28);
    TB(g, 38, 88, 1.8, lam, W + 21, 10, N + 57);
    B(g, 41, 4, 59, st, W + 21, 100, N + 30, 1);
    B(g, 28, 22, 30, '#e8e4da', W + 21, 104, N + 28, 8);
    B(g, 10, 4, 2, '#8d9092', W + 21, 110, N + 43, 1);
  });
  add3('吊櫃', '160 × 36 × 63 cm', g => {
    B(g, 160, 63, 34, edge, W + 81, 150, N + 17);
    fronts(g, W + 1, 4, 40, 151, 212, N + 35, 158);
    B(g, 164, 2, 37, edge, W + 81, 213, N + 18);
  });
  add3('抽油煙機', '80 × 50 cm', g => {
    const s = new THREE.Shape(
      [
        [0, 0],
        [50, 0],
        [52, 10],
        [24, 26],
        [0, 26],
      ].map(p => new THREE.Vector2(...p)),
    );
    const m = P(g, new THREE.ExtrudeGeometry(s, { depth: 80, bevelEnabled: false }), st, W + 81, 124, N);
    m.rotation.y = -Math.PI / 2;
    m.position.x = W + 162;
    B(g, 74, 1, 40, dk, W + 122, 123, N + 24);
    B(g, 30, 4, 1, '#2b2e31', W + 122, 128, N + 52);
  });
  add3('冰箱（不鏽鋼雙門）', '68 × 70 × 172 cm', g => {
    const x = E - 36,
      z = N + 108,
      f = x - 35;
    B(g, 68, 170, 68, '#8f9091', x, 2, z, 2);
    for (const [y, h] of [
      [4, 112],
      [119, 52],
    ])
      B(g, 3, h, 67, mat('#a5a29d', { roughness: 0.3, metalness: 0.04 }), f, y, z, 1);
    B(g, 3.4, 3, 67, '#c9c2a8', f, 116, z);
    for (const [dz, y, w, h, c] of [
      [-20, 140, 18, 25, '#f4f2ec'],
      [-3, 136, 10, 28, '#e79db5'],
      [13, 142, 24, 18, '#e8c437'],
    ])
      B(g, 0.4, h, w, c, f - 1.8, y, z + dz);
    B(g, 40, 8, 40, '#dfe3e6', x, 172, z, 3);
  });
  add3('黑色電器架（小烤箱）', '80 × 40 × 170 cm', g => {
    const x = W + 21,
      z = N + 104,
      bl = mat('#2a2c2e', { roughness: 0.5 });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(g, 2.4, 166, 2.4, bl, x + sx * 18, 4, z + sz * 38);
    for (const y of [8, 48, 88, 132, 166]) B(g, 38, 2, 78, bl, x, y, z);
    B(g, 1, 158, 76, bl, x - 18, 8, z);
    for (const y of [12, 52, 136]) B(g, 1, 32, 74, mat('#4b5053', { transparent: true, opacity: 0.75, roughness: 0.2 }), x + 18.5, y, z);
    B(g, 32, 28, 46, '#3a3d40', x, 90, z, 2);
    B(g, 1, 16, 34, '#14161a', x + 16.6, 94, z - 3);
    Cyl(g, 13, 13, 14, st, x, 168, z + 12, 24);
  });
  add3('黑色矮櫃（飲水機、瓶罐）', '130 × 50 × 78 cm', g => {
    const x = W + 72,
      z = S - 27;
    B(g, 128, 76, 48, '#26282a', x, 0, z, 1);
    B(g, 130, 2, 50, '#34373a', x, 76, z);
    for (let k = 0; k < 2; k++) B(g, 58, 60, 1, '#3b3f42', x - 31 + k * 62, 8, z - 25);
    B(g, 28, 46, 30, '#e9ebec', x + 40, 78, z + 4, 3);
    B(g, 26, 40, 28, '#dfe2e4', x + 2, 78, z + 8, 3);
    const r = rng(3);
    for (let k = 0; k < 9; k++)
      Cyl(g, 3, 3, 9 + r() * 5, ['#f1efe8', '#b8862f', '#8a2f5b', '#dfe3e6'][k % 4], x - 54 + k * 5.4, 78, z - 12 + (k % 2) * 9, 12);
  });
  add3('綠色鋁框餐車（杯子）', '90 × 48 × 88 cm', g => {
    const x = -8,
      z = S - 26,
      al = mat('#c9c6b8', { roughness: 0.35, metalness: 0.25 }),
      gr = mat('#2f5a44', { roughness: 0.3 });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) Cyl(g, 2, 2, 92, al, x + sx * 43, 0, z + sz * 22, 12);
    for (const y of [10, 46, 86]) for (const sz of [-1, 1]) B(g, 86, 3, 3, al, x, y, z + sz * 22);
    B(g, 86, 1.4, 44, gr, x, 86, z);
    for (const y of [12, 49]) {
      B(g, 84, 34, 1, gr, x, y, z - 21.4);
      for (const sx of [-1, 1]) B(g, 1, 34, 42, gr, x + sx * 42.4, y, z);
    }
    for (const [a, b, c] of [
      [-28, -8, '#f4f2ec'],
      [-16, 4, '#e07a2e'],
      [-4, -9, '#c8472e'],
      [10, 2, '#f4f2ec'],
      [24, -6, '#ece8de'],
    ])
      Cyl(g, 4.4, 3.8, 9, c, x + a, 88, z + b, 16);
  });
  add3('白色抽屜櫃', '40 × 42 × 100 cm', g => {
    const x = 62,
      z = S - 23;
    B(g, 40, 98, 42, '#cfcdc6', x, 0, z, 2);
    for (let k = 0; k < 5; k++) B(g, 37, 17, 1, '#e2e0da', x, 4 + k * 18.6, z - 21.4, 2);
    B(g, 36, 14, 34, mat('#dfe6ea', { transparent: true, opacity: 0.7 }), x, 100, z, 2);
  });
  add3('門邊的水桶、醃漬罐和甕', '', g => {
    const z = S - 46,
      x = E - 24;
    B(g, 22, 34, 15, '#e4e2da', x - 2, 0, z - 20, 4);
    Cyl(g, 5, 5, 4, '#2b4f9a', x + 2, 34, z - 20, 14);
    Cyl(g, 12, 12, 30, mat('#5a2a24', { transparent: true, opacity: 0.8, roughness: 0.1 }), x - 2, 0, z + 3, 20);
    Cyl(g, 10, 10, 5, '#c5281f', x - 2, 30, z + 3, 20);
    const v = new THREE.LatheGeometry(
      [
        [9, 0],
        [17, 14],
        [17, 26],
        [9, 36],
        [10, 40],
      ].map(p => new THREE.Vector2(...p)),
      22,
    );
    P(g, v, mat('#4a3a2c', { roughness: 0.4, side: THREE.DoubleSide }), x - 4, 0, z + 29);
    bush(g, x - 4, 38, z + 29, 20, 18, ['#4f8a3a', '#3f7431'], 0, 77);
  });
  add3(
    '日光燈',
    '',
    g => {
      B(g, 130, 4, 12, '#e9e7e0', -20, 384, (N + S) / 2 - 20);
      for (const s of [-1, 1]) {
        const t = Cyl(g, 1.6, 1.6, 122, mat('#ffffff', { emissive: '#fffdf2', emissiveIntensity: 0.9 }), 0, 0, 0, 10);
        t.rotation.z = Math.PI / 2;
        t.position.set(-20, 382, (N + S) / 2 - 20 + s * 3.4);
      }
    },
    true,
  );
}
function steelBackDoor(g, w, z0, h) {
  // steel door at the back of the kitchen with hooks on it
  const st = mat('#a3a6a8', { roughness: 0.4, metalness: 0.04 }),
    fr = mat('#5f6264', { roughness: 0.5 });
  for (const s of [-1, 1]) B(g, 4, z0 + h + 44, 12, fr, s * (w / 2 - 2), 0, 0);
  B(g, w, 4, 12, fr, 0, z0 + h - 2, 0);
  B(g, w, 4, 12, fr, 0, z0 + h + 40, 0);
  B(g, w - 9, h - 4, 4, st, 0, z0, 0);
  B(g, w - 8, 38, 0.6, RM.glass(), 0, z0 + h + 2, 0);
  for (const y of [10, 20, 30]) B(g, w - 8, 1.6, 2, RM.steel(), 0, z0 + h + y, 3);
  for (const x of [-24, -8, 10, 26]) B(g, 1.6, 12, 2, RM.steel(), x, z0 + h + 10 + (x % 4 ? 8 : 0), 3);
  B(g, 50, 2, 3, RM.steel(), -4, 160, 4);
  for (let k = 0; k < 7; k++) B(g, 1, 7, 2, RM.steel(), -26 + k * 7, 154, 5);
  B(g, 22, 30, 12, '#d8cfb4', -14, 118, 9, 2);
  B(g, 18, 24, 8, '#e6dfcc', 14, 122, 8, 3);
  const p = Cyl(g, 6, 6, 11, '#f5f4f0', 0, 0, 0, 18);
  p.rotation.z = Math.PI / 2;
  p.position.set(8, 108, 10);
  B(g, 16, 30, 7, '#c5281f', -20, 70, 7, 3);
  B(g, 15, 34, 7, '#d9cf3a', 10, 62, 7, 3);
}
// ---------- things standing around today (current version only) ----------
function box3(g, x, z, w, h, d, c, y = 0, open) {
  B(g, w, h, d, c, x, y, z);
  if (open) {
    B(g, w - 3, 0.6, d - 3, '#6d5236', x, y + h - 0.4, z);
    for (const s of [-1, 1]) {
      const f = B(g, w, 1, d * 0.4, c, x, y + h, z + s * d * 0.66);
      f.rotation.x = s * 0.5;
    }
  }
}
function garageClutter(g, W) {
  // west side of the garage: parcels, paper bags, tools, paper stock
  const K = RM.kraft(),
    K2 = mat('#a37d52', { roughness: 0.95 }),
    x = W + 30,
    r = rng(19);
  B(g, 44, 88, 92, '#9b9992', W + 23, 0, 500, 1);
  B(g, 1, 80, 44, '#aaa8a1', W + 45.6, 4, 478);
  B(g, 1, 80, 44, '#aaa8a1', W + 45.6, 4, 524); // grey cabinet
  B(g, 34, 82, 88, '#e6e2d8', W + 18, 0, 404, 1);
  for (const y of [4, 42]) B(g, 1, 34, 82, '#5b574f', W + 35.6, y, 404);
  for (let k = 0; k < 10; k++)
    B(g, 26, 26 + r() * 6, 2.4 + r() * 3, ['#e9e5da', '#c8423a', '#e0d7c2', '#b8b2a2'][k % 4], W + 18, 82, 370 + k * 5);
  for (let k = 0; k < 3; k++) B(g, 30, 5.2, 22, k % 2 ? '#2b4fa0' : '#f1efe8', W + 18, 82 + k * 5.4, 434);
  box3(g, x, 710, 58, 56, 52, K);
  box3(g, x + 2, 710, 42, 18, 36, K2, 56, true);
  box3(g, x + 6, 652, 56, 52, 48, K, 0, true);
  for (let k = 0; k < 12; k++) {
    const q = B(
      g,
      30,
      40 + r() * 12,
      1.2,
      ['#c8423a', '#3a7d4c', '#2d2b2a', '#e8d9b4', '#d89a2e', '#f1eee6'][k % 6],
      x + 4,
      34,
      634 + k * 3.2,
    );
    q.rotation.x = (r() - 0.5) * 0.2;
  }
  B(g, 44, 40, 20, '#e4b21f', x + 36, 42, 652, 2);
  box3(g, x + 4, 588, 58, 46, 70, K2, 0, true);
  B(g, 36, 26, 40, mat('#eef0f0', { transparent: true, opacity: 0.7 }), x + 4, 40, 576, 10);
  B(g, 20, 34, 30, '#8cc63a', x + 12, 40, 604, 8);
  box3(g, W + 66, 494, 36, 96, 28, K, 0, true);
  box3(g, W + 64, 446, 50, 26, 44, K2, 0, true);
  B(g, 22, 36, 12, '#8c1f27', W + 60, 24, 440, 1);
  B(g, 14, 30, 26, '#d94a2a', W + 46, 24, 462, 6);
  box3(g, W + 60, 398, 34, 30, 34, '#f2f0ea');
  B(g, 26, 34, 14, '#1f48b0', W + 74, 0, 560, 1);
  B(g, 42, 16, 34, '#1f6f74', W + 78, 0, 712, 2);
  B(g, 42, 15, 34, '#1b6468', W + 78, 16.5, 712, 2);
  B(g, 12, 3, 3, '#16181a', W + 78, 31, 712);
  Cyl(g, 4, 4, 34, '#1f6f74', W + 82, 33, 700, 14).rotation.x = 1.4; // tool cases, grinder
  for (const [dz, c] of [
    [0, '#22262b'],
    [7, '#2c5a8c'],
    [14, '#c9a43a'],
    [21, '#e9e7e0'],
  ]) {
    Cyl(g, 3, 1.4, 78, c, W + 10, 2, 722 + dz * 0.6, 10);
    const hk = P(g, new THREE.TorusGeometry(5, 1, 6, 12, Math.PI), '#1c1a18', W + 10, 82, 722 + dz * 0.6);
    hk.rotation.y = 0.6;
  } // umbrellas
  Cyl(g, 1.2, 1.2, 150, '#8f9496', W + 8, 2, 526, 8).rotation.x = -0.14;
  const px = W + 46,
    pz = 704; // inside the measured front (2026-12-08)
  Cyl(g, 18, 14, 30, '#e6e3da', px, 0, pz, 20);
  for (let k = 0; k < 9; k++) {
    const a = k * 0.7,
      l = P(
        g,
        new THREE.CircleGeometry(20 + (k % 3) * 4, 7),
        mat(k % 2 ? '#24512b' : '#2f6635', { side: THREE.DoubleSide, roughness: 0.5 }),
        px + Math.cos(a) * 34,
        62 + k * 8,
        pz - 10 + Math.sin(a) * 22,
      );
    l.rotation.set(-0.9 + Math.sin(a) * 0.4, a, 0);
    const s = Cyl(g, 0.8, 1, 60 + k * 7, '#3f6b35', px + Math.cos(a) * 16, 10, pz - 5 + Math.sin(a) * 10, 6);
    s.rotation.set(Math.sin(a) * 0.2, 0, -Math.cos(a) * 0.35);
  } // monstera
}
function shoeRack(g) {
  const bl = mat('#1d1e20', { roughness: 0.5 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) Cyl(g, 1.6, 1.6, 92, bl, sx * 32, 0, sz * 14, 10);
  for (const y of [12, 34, 56, 90]) B(g, 68, 2.4, 32, bl, 0, y, 0, 0.6);
  for (const y of [14.4, 36.4, 58.4])
    for (let k = 0; k < 5; k++)
      B(g, 9, 8, 25, ['#efece4', '#2d2b2a', '#7a4a2e', '#8a9680', '#5f6f7a'][((k + y) | 0) % 5], -26 + k * 13, y, 0, 2.6);
  for (const [x, c] of [
    [-18, '#23262a'],
    [14, '#c9c2ae'],
  ]) {
    const s = P(g, new THREE.SphereGeometry(14, 24, 16, 0, 6.3, 0, 1.9), c, x, 92, 0, { roughness: 0.25 });
    s.scale.set(1, 1.05, 1.15);
  }
}
function wallJars(g) {
  for (const [x, z, s, c] of [
    [0, 0, 1, '#4d3a2b'],
    [4, 46, 0.86, '#3b2620'],
  ]) {
    const v = new THREE.LatheGeometry(
      [
        [16, 0],
        [27, 18],
        [29, 36],
        [20, 56],
        [13, 60],
        [14, 66],
      ].map(p => new THREE.Vector2(p[0] * s, p[1] * s)),
      28,
    );
    P(g, v, mat(c, { roughness: 0.35, side: THREE.DoubleSide }), x, 0, z);
    Cyl(g, 15 * s, 15 * s, 7, '#e9e6dd', x, 64 * s, z, 22);
  }
}
function archShelf(g) {
  const bl = mat('#1b1b1c', { roughness: 0.4 });
  for (const s of [-1, 1]) for (const z of [-11, 11]) Cyl(g, 0.8, 0.8, 100, bl, s * 19, 0, z, 8);
  for (const z of [-11, 11]) {
    const a = P(g, new THREE.TorusGeometry(19, 0.8, 6, 18, Math.PI), bl, 0, 100, z);
  }
  for (const y of [8, 48, 92]) B(g, 38, 1, 22, bl, 0, y, 0);
  for (const [x, h, c] of [
    [-12, 24, '#c9d23a'],
    [-4, 22, '#e9ebec'],
    [4, 20, '#8a8a3a'],
  ])
    Cyl(g, 3, 3, h, c, x, 49, 0, 12);
  B(g, 18, 10, 12, '#a8322a', 8, 9, 0, 1);
  Cyl(g, 5, 5, 12, '#2b2d30', -9, 93, 0, 14);
  bush(g, -9, 104, 0, 12, 12, ['#4f8a3a'], 0, 5);
  Cyl(g, 5, 4, 14, mat('#d5e0df', { transparent: true, opacity: 0.6 }), 8, 93, 0, 14);
  bush(g, 8, 104, 0, 26, 20, ['#5e9a44', '#4a7a3e'], 0, 6);
}
function figurines(g) {
  // on the two dark sideboards: mascot in a yellow helmet, green gourd vase, tins
  const m = (geo, c, x, y, z) => P(g, geo, c, x, y, z, { roughness: 0.35 });
  B(g, 16, 6, 13, '#5a1f1a', 0, 0, 0, 0.6);
  B(g, 11, 12, 8, '#3f7fb0', 0, 6, 0, 3);
  m(new THREE.SphereGeometry(7, 20, 16), '#f0cda8', 0, 24, 0);
  const h = m(new THREE.SphereGeometry(8, 22, 14, 0, 6.3, 0, 1.6), '#e8b01e', 0, 25.5, 0);
  Cyl(g, 9.4, 9.4, 1, '#e8b01e', 0, 25, 1, 22);
  B(g, 4, 8, 4, '#f0cda8', -8, 14, 2, 1.8);
  const v = new THREE.LatheGeometry(
    [
      [6, 0],
      [11, 5],
      [12, 11],
      [8, 18],
      [7, 22],
      [5, 27],
      [2.4, 31],
      [2.6, 36],
    ].map(p => new THREE.Vector2(...p)),
    24,
  );
  P(g, v, mat('#6f9c92', { roughness: 0.2, side: THREE.DoubleSide }), 0, 0, 24);
  Cyl(g, 7.8, 7.8, 2, '#c9b184', 0, 18.5, 24, 20);
  m(new THREE.SphereGeometry(6, 18, 14), '#d99aa4', -3, 6, -15);
  for (const [z, c] of [
    [-40, '#8fb0c4'],
    [-54, '#b98b5c'],
    [-68, '#8fb0c4'],
  ])
    Cyl(g, 5.4, 5.4, 9, c, 0, 8, z, 18);
  Cyl(g, 3, 3, 22, mat('#dfe9ee', { transparent: true, opacity: 0.6 }), 2, 8, -84, 14);
  B(g, 12, 8, 24, '#b9bcc0', -2, 8, -104, 1);
}
function banner(g) {
  // red temple banner with gold fringe and a lantern, hung from the beam
  const t = textCanvas(1024, 220, (c, w, h) => {
    c.fillStyle = '#c0161e';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#f2c21d';
    c.fillRect(190, 18, w - 380, 100);
    c.strokeStyle = '#22355f';
    c.lineWidth = 5;
    c.strokeRect(196, 24, w - 392, 88);
    c.fillStyle = '#c0161e';
    c.font = `700 84px ${KAI}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    [...'平安賜福'].forEach((q, i) => c.fillText(q, 300 + i * 142, 72));
    const r = rng(5);
    for (let i = 0; i < 70; i++) {
      c.fillStyle = ['#2f5c9a', '#e8c35a', '#3f8a55', '#f1e3cc'][i % 4];
      c.beginPath();
      c.arc(30 + r() * (w - 60), 140 + r() * 66, 5 + r() * 9, 0, 6.3);
      c.fill();
    }
  });
  P(g, new THREE.PlaneGeometry(230, 48), new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.7 }), 0, 0, 0);
  for (let k = 0; k < 76; k++) B(g, 2, 9, 0.5, '#e0a21c', -114 + k * 3.04, -33, 0);
  const l = P(g, new THREE.SphereGeometry(24, 28, 18), mat('#c4161d', { roughness: 0.6, emissive: '#3a0405' }), -70, -44, 18);
  l.scale.y = 0.86;
  Cyl(g, 11, 11, 4, '#d9a520', -70, -26, 18, 20);
  Cyl(g, 11, 11, 4, '#d9a520', -70, -67, 18, 20);
  Cyl(g, 1.6, 2.6, 30, '#e8d21d', -70, -98, 18, 10);
}
function bathThings(g) {
  // bathroom, relative to the foot of the stair
  const rat = mat('#9c6a34', { roughness: 0.8 }),
    ye = mat('#e8b81c');
  Cyl(g, 19, 16, 34, '#b98d55', -104, 0, 136, 24);
  for (const y of [8, 27]) {
    const h = P(g, new THREE.TorusGeometry(18, 1, 6, 24), '#8a8f92', -104, y, 136);
    h.rotation.x = Math.PI / 2;
  }
  for (let k = 0; k < 5; k++) {
    B(g, 34, 9, 22, '#f1efe8', -104 + (k % 2) * 2, 35 + k * 9.4, 136, 2);
    B(g, 35, 2.4, 22.4, ye, -104 + (k % 2) * 2, 41 + k * 9.4, 136);
  }
  B(g, 30, 4, 26, rat, -74, 26, 96, 2);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) Cyl(g, 1.6, 2, 26, rat, -74 + sx * 12, 0, 96 + sz * 10, 10);
  for (const s of [-1, 1]) B(g, 24, 2, 2, rat, -74, 9, 96 + s * 10, 1);
  B(g, 46, 3, 28, '#17181a', -78, 44, 30);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(g, 3, 44, 3, '#17181a', -78 + sx * 20, 0, 30 + sz * 11);
  B(g, 34, 10, 22, ye, -78, 47, 30, 2);
  for (const [x, c, h] of [
    [-176, '#a8322a', 92],
    [-170, '#8a8f92', 104],
  ]) {
    const s = Cyl(g, 1.1, 1.1, h, c, x, 8, 14, 8);
    s.rotation.x = -0.08;
    B(g, 18, 9, 5, '#6d4a32', x, 0, 20, 1);
  }
  B(g, 24, 3, 22, '#7a8a78', -150, 0, 24, 1);
  Cyl(g, 15, 12, 26, '#b3301f', -262, 0, 22, 24);
}
// Which items are the real furniture in the photos
function realPiece(g, it, en) {
  const { w, d, h } = it,
    s = `${w}x${d}x${h}`;
  if (en === 'Straight') {
    const ww = w > 180 ? 203 : w > 120 ? 157 : w;
    return (
      leatherSofa(
        g,
        ww,
        d,
        h,
        w > 180
          ? [
              ['#8d8676', -0.45],
              ['#a65a22', 0.25],
            ]
          : [['#d0632a', 0.5]],
      ),
      ww > 180 ? '黑色皮沙發（三人座 203）' : '黑色皮沙發（二人座 157）'
    );
  } // owner measured: 203 and 157 wide
  if (en === 'Chairs' && w >= 60) return (leatherSofa(g, w, d, h), '黑色皮沙發（單人）');
  if (en === 'Dining tables' && s === '75x130x52') return (antiqueTable(g, w, d, h), '古典木茶几');
  if (en === 'Musical Instruments') return (lacePiano(g, w, d, h), '鋼琴（蕾絲蓋布）');
  if (en === 'Wardrobe' && s === '88x41x299') return (lCabinet(g, h), 'L 櫃（下層放鞋・中段掛外套・上層櫃子）');
  if (/Closets/.test(en) && (s === '112x40x130' || s === '105x50x64')) return 'L 櫃'; // merged into the L cabinet
  if (en === 'Wall-mounted' && (s === '3x55x291' || s === '3x51x291')) return 'L 櫃側板';
  if (en === 'Coffee tables' && (s === '91x73x40' || s === '125x90x40')) {
    g.userData.square = true;
    return (liftTable(g, w), '升降茶几');
  }
  if (en === 'Floor' && s === '165x35x230') return (staggerShelf(g, w, d, h), '書架（隔間）');
  if (en === 'Shoe storage' && s === '82x34x50') return (railBench(g, w, d, h), '換鞋凳');
  if (en === 'Cabinets' && s === '76x40x192') return (coatRack(g, w, d, h), '掛衣架');
  if (en === 'TV stands' && s === '182x48x64') return (flutedSideboard(g, w, d, h), '直紋矮櫃');
  if (en === 'Decor' && s === '87x3x100') return (canvasArt(g, w, d, h), '大橋黑白掛畫');
  if (en === 'Mirrors') return (ovalMirror(g, w, d, h), '長圓鏡（深咖啡框）');
  if (en === 'Clocks' && d <= 6 && Math.abs(w - h) < 3) return (wallClock(g, w), '透明壓克力掛鐘');
  if (en === 'Paintings' && s === '60x1x120') return (calendarSet(g), '電子鐘＋月曆');
  if (en === 'Toilets') return (creamToilet(g, w, d, h), '馬桶（米色）');
  if (en === 'Wash-basins' && it.z > 25) return (pedestalSink(g, w, d, h, it.z), '立柱洗手台＋鏡子、置物架');
  if (en === 'Accessories' && s === '26x50x135') return (showerSet(g, w, d, h), '淋浴龍頭');
  if (en === 'Computers' && s === '68x76x124') return (copier(g, w, d, h), '多功能影印機');
  if (en === 'Ottoman' && s === '40x85x36') return (shoeBench(g, w, d, h), '換鞋椅（坐墊）');
  if (en === 'Shoe storage' && s === '84x40x25') return '換鞋椅下層'; // part of the bench
  if (en === 'Partitions' && s === '183x1x301') return (entryScreen(g, w, d, h), '屏風（延伸到換鞋椅上方）');
  if (en === 'Fences and gates' && s === '102x2x143') return '屏風'; // overlapped the wardrobe front; the screen runs along the divider instead
  if (en === 'Fences and gates' && (s === '90x2x143' || s === '93x2x143')) return '屏風'; // stood right in front of the open shoe / coat cabinet
  if (en === 'Partitions' && h < 60 && !it.cols.length) return '隔板';
  if (en === 'Fences and gates' && d <= 4)
    return (screenPanel(g, w, d, h, color(it.cols[0], '#a86f45'), it.cols[1] !== undefined ? color(it.cols[1]) : null), '屏風');
  if (en === 'Computers' && s === '98x24x63') return (deskSetup(g, w, d, h), '電腦螢幕（Dell）');
  if (en === 'Desks' && h === 70 && (w === 160 || w === 120)) return (standDesk(g, w, d, h, it.z), '升降桌（白色）');
  if (en === 'Desks' && s === '138x78x81') return (steelDesk(g, w, d, h), '米色鐵製辦公桌');
  if (en === 'Desks' && s === '130x74x75') return (woodDesk(g, w, d, h), '實木書桌');
  if (en === 'TV stands' && d === 62 && h === 203) return (wallUnit(g, w, d, h), '實木電視牆櫃');
  if (en === 'TV stands' && s === '138x55x26') return '電視牆櫃上層'; // part of the wall unit above
  if (/Closets/.test(en) && s === '86x45x113' && it.z === 0) return (metalDesk(g, w, d, h), '灰色鐵製電腦桌');
  if (/Closets/.test(en) && s === '82x40x110') return (oldWoodCabinet(g, 81.5, 39, 105, 78.5), '實木鞋櫃（沿用）'); // 現況 unchanged: drawn as before
  if (/Closets/.test(en) && s === '80x40x102') return (sideboard(g, w, d, h, 1, 1), '實木矮櫃');
  if (en === 'Curtains, blinds' && d >= 12) return (romanShade(g, w, d, h), h < 60 ? '羅馬簾（收起）' : '羅馬簾（放下）');
  if (en === 'Garage' && w >= 70) return (turned(g, s => scooter(s, w, d, h)), '機車');
  if (en === 'Garage') return (turned(g, s => bicycle(s, w, d, h, '#8b1e24')), '腳踏車');
  return false;
}

// One model per distinct item
const MODELS = new Map();
function modelFor(it, en) {
  const key = [en, it.w, it.d, it.h, it.z, ...it.cols].join('|');
  if (!MODELS.has(key)) MODELS.set(key, buildFurniture(it, en));
  const t = MODELS.get(key),
    m = t.clone();
  m.userData = { ...t.userData };
  return m;
}
function buildFurniture(it, en) {
  const g = new THREE.Group();
  const label = realPiece(g, it, en);
  if (label) {
    g.userData.label = label;
    return g;
  }
  const { w, d, h } = it,
    c = color(it.cols[0]),
    c2 = it.cols[1] !== undefined ? color(it.cols[1]) : null;
  const seed = Math.abs(Math.round(it.x * 7 + it.y * 13));
  switch (true) {
    case en === 'Straight':
      sofa(g, w, d, h, c, c2);
      break;
    case en === 'Corner':
      cornerSofa(g, w, d, h, c, c2);
      break;
    case en === 'Chairs':
      w >= 60 ? sofa(g, w, d, h, c, c2) : chair(g, w, d, h, c, c2);
      break;
    case en === 'Office chairs':
      officeChair(g, w, d, h, it.w === 74 && it.h === 118 ? '#46494e' : c, '#26282b');
      break;
    case en === 'Bar chairs' || en === 'Stools':
      stool(g, w, d, h, c, c2);
      break;
    case en === 'Ottoman':
      B(g, w, h, d, c, 0, 0, 0, 6);
      break;
    case en === 'Coffee tables':
      coffeeTable(g, w, d, h, c);
      break;
    case en === 'Dining tables' || en === 'Tables':
      table(g, w, d, h, c, c2);
      break;
    case en === 'Desks':
      w > 100 ? desk(g, w, d, h, c, c2) : table(g, w, d, h, c, c2);
      break;
    case en === 'Computers' && d < 40: {
      // monitors on a desk
      const n = w > 80 ? 2 : 1;
      for (let k = 0; k < n; k++) {
        const x = n === 2 ? ((k ? 1 : -1) * w) / 4 : 0;
        B(g, 4, h * 0.35, 4, '#2a2d31', x, 0, -2);
        B(g, 16, 1.5, 14, '#2a2d31', x, 0, -2);
        const s = new THREE.Group();
        tv(s, w / n - 4, 2.5, h * 0.62, c);
        s.position.set(x, h * 0.35, 0);
        g.add(s);
      }
      break;
    }
    case en === 'Computers':
      desk(g, w, d, Math.min(h, 75), '#e8e8e6', '#2a2d31');
      {
        const s = new THREE.Group();
        tv(s, w * 0.7, 2.5, Math.max(h - 85, 30), c);
        s.position.set(0, 85, -d * 0.3);
        g.add(s);
        B(g, 4, 10, 4, '#2a2d31', 0, 75, -d * 0.3);
      }
      break;
    case en === 'Cabinets' && it.z > 100:
      cabinet(g, w, d, h, c, c2, 'wall');
      break;
    case en === 'Cabinets' && h > 150:
      cabinet(g, w, d, h, c, c2, 'tall');
      break;
    case en === 'Cabinets' && h >= 70 && d >= 50:
      cabinet(g, w, d, h, c, c2, 'base');
      break;
    case en === 'Hanging cabinets':
      cabinet(g, w, d, h, c, c2, 'wall');
      break;
    case /Closets|Wardrobe/.test(en):
      cabinet(g, w, d, h, c, c2, h > 150 ? 'tall' : 'drawers');
      break;
    case en === 'Dressers' || en === 'Shoe storage':
      cabinet(g, w, d, h, c, c2, 'drawers');
      break;
    case en === 'TV stands' || en === 'Floor':
      h > 150 || en === 'Floor' ? shelving(g, w, d, h, c) : cabinet(g, w, d, h, c, c2, h < 40 ? 'wall' : 'drawers');
      break;
    case en === 'Appliances' && h > 150:
      fridge(g, w, d, h, c, c2);
      break;
    case en === 'Appliances' && h < 10:
      cooktop(g, w, d, h, c);
      break;
    case en === 'Appliances' && it.z > 120:
      hood(g, w, d, h, c);
      break;
    case en === 'Appliances':
      boxAppliance(g, w, d, h, c);
      break;
    case en === 'Toilets':
      toilet(g, w, d, h, c);
      break;
    case en === 'Wash-basins':
      basin(g, w, d, h, c, it.z);
      break;
    case en === 'Musical Instruments':
      piano(g, w, d, h, c);
      break;
    case en === 'Video and TV' && d <= 8:
      tv(g, w, d, h, c);
      break;
    case en === 'Audio' && h > 40:
      speaker(g, w, d, h, c);
      break;
    case en === 'Climate':
      aircon(g, w, d, h, c);
      break;
    case en === 'Curtains, blinds':
      h > 60 ? curtain(g, w, d, h, c) : B(g, w, h, d, c, 0, 0, 0, 2);
      break;
    case en === 'Mirrors':
      frame(g, w, d, h, c, c2, true);
      break;
    case en === 'Halloween' && w > 100 && !!PHOTOS.sutra:
      photoFrame(g, w, d, h, 'sutra');
      break; // 心經書法 above the sofa
    case d <= 6 && h > 20 && w > 20 && /Paintings|Decor|Halloween|Christmas|Clocks|Easter/.test(en):
      frame(g, w, d, h, c, c2);
      break;
    case /Trees and plants|Plants|Vases/.test(en):
      plant(g, w, d, h, c, seed);
      break;
    case en === 'Garage':
      w >= 70 ? motorbike(g, w, d, h, c, c2) : bicycle(g, w, d, h, c);
      break;
    case en === 'Stairs':
      stairs(g, w, d, h, c);
      break;
    default:
      B(g, w, h, d, c, 0, 0, 0, Math.min(w, d, h) > 25 ? 2 : 1);
  }
  return g;
}

// Walls, windows, doors
function structure(grp, name, size) {
  grp.userData = { name, size, kind: 'wall' };
  grp.userData.pick = grp;
}

// ---------- windows, modelled on the photos ----------
function inPoly([x, y], pts) {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i],
      [xj, yj] = pts[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
const WIN = {};
function winMats() {
  if (WIN.alu) return WIN;
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d'); // patterned glass: small raised squares
  g.fillStyle = '#c9d3d1';
  g.fillRect(0, 0, 32, 32);
  g.fillStyle = '#e9efee';
  g.fillRect(3, 3, 26, 26);
  g.fillStyle = '#d8e0de';
  g.fillRect(8, 8, 16, 16);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.encoding = THREE.sRGBEncoding;
  WIN.glass = new THREE.MeshStandardMaterial({
    map: t,
    transparent: true,
    opacity: 0.72,
    roughness: 0.2,
    metalness: 0.05,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  WIN.alu = new THREE.MeshStandardMaterial({ color: new THREE.Color('#f3f2ec').convertSRGBToLinear(), roughness: 0.45, metalness: 0.1 });
  WIN.bars = new THREE.MeshStandardMaterial({ color: new THREE.Color('#e4e4de').convertSRGBToLinear(), roughness: 0.5 });
  WIN.steel = new THREE.MeshStandardMaterial({ color: new THREE.Color('#b4b8ba').convertSRGBToLinear(), roughness: 0.3, metalness: 0.08 });
  WIN.lock = new THREE.MeshStandardMaterial({ color: new THREE.Color('#9da3a8').convertSRGBToLinear(), roughness: 0.3, metalness: 0.8 });
  return WIN;
}
function buildWindow(grp, parts, T, inside, grille, oval) {
  const M = winMats();
  parts.sort((p, q) => p.z - q.z);
  const W = parts[0].w,
    z0 = Math.max(0, parts[0].z),
    z1 = Math.max(...parts.map(p => p.z + p.h)),
    H = z1 - z0;
  const bar = (w, h, x, y, z, d, m = M.alu) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    b.position.set(x, y + h / 2, z);
    b.castShadow = true;
    grp.add(b);
    return b;
  };
  const pane = (w, h, x, y, z) => {
    const geo = new THREE.PlaneGeometry(w, h),
      uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * w) / 2.2, (uv.getY(i) * h) / 2.2); // ~2 cm pattern squares
    const m = new THREE.Mesh(geo, M.glass);
    m.position.set(x, y + h / 2, z);
    grp.add(m);
  };
  const F = 5,
    D = 7; // outer frame: 5 cm face, 7 cm deep, centred in the wall
  bar(W, F, 0, z0, 0, D);
  bar(W, F, 0, z1 - F, 0, D);
  bar(F, H, -W / 2 + F / 2, z0, 0, D);
  bar(F, H, W / 2 - F / 2, z0, 0, D);
  bar(W + 4, 2, 0, z0 - 2, inside * (T / 2 - 1), 4); // sill lip on the room side
  const split = parts.length > 1 ? parts[1].z : null;
  const lowTop = split !== null ? split : z1 - F;
  if (split !== null) {
    // transom: bar, then two fixed panes over it
    bar(W - 2 * F, 6, 0, split - 3, 0, D);
    const tw = W - 2 * F,
      th = z1 - F - (split + 3);
    if (W > 60) {
      bar(4, th, 0, split + 3, 0, D);
      pane(tw / 2 - 2, th, -tw / 4 - 1, split + 3, 0);
      pane(tw / 2 - 2, th, tw / 4 + 1, split + 3, 0);
    } else pane(tw, th, 0, split + 3, 0);
  }
  const lw = W - 2 * F,
    lh = lowTop - (split !== null ? 3 : 0) - (z0 + F),
    ly = z0 + F;
  if (lw > 55) {
    // two sliding sashes that overlap in the middle
    const sw = lw / 2 + 2,
      S = 4;
    for (const k of [-1, 1]) {
      const sx = k * (lw / 2 - sw / 2),
        sz = k * 1.6;
      bar(sw, S, sx, ly, sz, 2.5);
      bar(sw, S, sx, ly + lh - S, sz, 2.5);
      bar(S, lh, sx - sw / 2 + S / 2, ly, sz, 2.5);
      bar(S, lh, sx + sw / 2 - S / 2, ly, sz, 2.5);
      pane(sw - 2 * S, lh - 2 * S, sx, ly + S, sz);
    }
    bar(2, 6, -2, ly + lh * 0.5, inside * 3.5, 1.5, M.lock); // crescent lock where the sashes meet
  } else pane(lw, lh, 0, ly, 0);
  const oz = -inside * (T / 2 - 1.5);
  if (grille) {
    // stainless grille with a sunburst arch, room side
    const gz = inside * (T / 2 + 2.5),
      R = W / 2 - 2,
      spring = z1 - R - 2,
      st = M.steel;
    bar(W, 2, 0, z0, gz, 2, st);
    bar(2, H, -W / 2 + 1, z0, gz, 2, st);
    bar(2, H, W / 2 - 1, z0, gz, 2, st);
    for (let x = -W / 2 + 10; x < W / 2 - 5; x += 9) bar(1.2, spring - z0, x, z0, gz, 1.2, st);
    for (const y of [z0 + H * 0.3, spring]) bar(W, 1.6, 0, y, gz, 1.6, st);
    const arc = new THREE.Mesh(new THREE.TorusGeometry(R, 1, 6, 28, Math.PI), st);
    arc.position.set(0, spring, gz);
    grp.add(arc);
    const hub = new THREE.Mesh(new THREE.TorusGeometry(7, 0.8, 6, 16, Math.PI), st);
    hub.position.set(0, spring, gz);
    grp.add(hub);
    for (let k = 1; k < 8; k++) {
      const t = (k / 8) * Math.PI,
        len = R - 7,
        sp = new THREE.Mesh(new THREE.BoxGeometry(len, 1.1, 1.1), st);
      sp.position.set(Math.cos(t) * (7 + len / 2), spring + Math.sin(t) * (7 + len / 2), gz);
      sp.rotation.z = t;
      grp.add(sp);
    }
  } else if (oval) ovalGrille(grp, W, z0, z1, -inside * (T / 2 + 3.5));
  else if (H > 35) {
    // white security bars on the outside (鐵窗)
    for (let x = -W / 2 + 12; x < W / 2 - 6; x += 12) bar(1.4, H - 4, x, z0 + 2, oz, 1.4, M.bars);
    for (const f of [0.35, 0.7]) bar(W - 4, 1.6, 0, z0 + H * f, oz, 1.6, M.bars);
  }
}

const GARDEN_MATS = new Map();
function gardenMat(m, plane, side) {
  const key = m.uuid + side;
  if (!GARDEN_MATS.has(key)) {
    const c = m.clone();
    c.clippingPlanes = [plane];
    GARDEN_MATS.set(key, c);
  }
  return GARDEN_MATS.get(key);
}
