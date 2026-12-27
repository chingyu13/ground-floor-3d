function sofa(g, w, d, h, c, c2) {
  const arm = Math.min(22, w * 0.14),
    backD = Math.min(24, d * 0.25),
    baseH = h * 0.26,
    seatH = h * 0.44;
  const cush = lum(c) < 0.25 ? shade(c, 1.6) : shade(c, 0.93);
  B(g, w, baseH, d - 4, c, 0, 4, 0, 2); // base on short feet
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(g, 4, 4, 4, '#2b2522', sx * (w / 2 - 8), 0, sz * (d / 2 - 8));
  const inner = w - 2 * arm,
    n = inner > 170 ? 3 : inner > 100 ? 2 : 1,
    cw = inner / n;
  for (let k = 0; k < n; k++) {
    const x = -inner / 2 + cw * (k + 0.5);
    B(g, cw - 1.5, seatH - baseH, d - backD - 6, cush, x, baseH + 4, backD / 2 - 1, 5); // seat cushion
    B(g, cw - 1.5, h - seatH - 2, 16, cush, x, seatH + 4, -d / 2 + backD + 6, 6); // back cushion
  }
  B(g, w, h - 4, backD, c, 0, 4, -d / 2 + backD / 2, 3); // backrest
  for (const sx of [-1, 1]) B(g, arm, h * 0.62, d - 4, c, sx * (w / 2 - arm / 2), 4, 0, 4); // arms
}
function cornerSofa(g, w, d, h, c, c2) {
  c = '#d3cfc9'; // reads white-grey in the Planner renders
  const d1 = Math.min(d, 100),
    cw = Math.min(95, w * 0.36);
  const pillow = (x, z, col, tilt) => {
    const p = B(g, 44, 42, 13, col, x, h * 0.44, z, 6);
    p.rotation.x = -0.3;
    p.rotation.z = tilt;
  };
  [-0.42, -0.3, -0.1, 0.02, 0.22, 0.34].forEach((f, k) =>
    pillow(f * w, -d / 2 + 30, k % 2 ? c2 || '#c6af9f' : '#f5f3ef', ((k % 3) - 1) * 0.12),
  );
  const main = new THREE.Group();
  sofa(main, w, d1, h, c);
  main.position.z = -d / 2 + d1 / 2;
  g.add(main);
  const cush = lum(c) < 0.25 ? shade(c, 1.6) : shade(c, 0.93),
    len = d - d1;
  B(g, cw - 22, h * 0.3, len, c, w / 2 - cw / 2 - 11, 4, d / 2 - len / 2); // chaise base
  B(g, cw - 24, h * 0.14, len - 2, cush, w / 2 - cw / 2 - 11, h * 0.3 + 4, d / 2 - len / 2, 5);
  B(g, 22, h * 0.62, len, c, w / 2 - 11, 4, d / 2 - len / 2, 4); // outer arm
}
function chair(g, w, d, h, c, c2) {
  const seatH = Math.min(47, h * 0.5);
  legs(g, w - 4, d - 4, seatH - 5, c2 || shade(c, 0.6), 3.5, 2);
  B(g, w, 5, d, c, 0, seatH - 5, 0, 1.5);
  B(g, w, h - seatH, 5, c, 0, seatH, -d / 2 + 2.5, 1.5);
}
function officeChair(g, w, d, h, c, c2) {
  const dark = c2 || '#1e2226';
  for (let k = 0; k < 5; k++) {
    const leg = B(g, 4, 3, w / 2, dark, 0, 2, 0);
    leg.geometry.translate(0, 0, w / 4);
    leg.rotation.y = (k * Math.PI * 2) / 5;
    const wheel = Cyl(g, 2.5, 2.5, 3, dark, 0, 0, 0, 10);
    wheel.position.x = (Math.sin((k * Math.PI * 2) / 5) * w) / 2;
    wheel.position.z = (Math.cos((k * Math.PI * 2) / 5) * w) / 2;
  }
  Cyl(g, 2.5, 2.5, 38, '#8a9096', 0, 5, 0, 12);
  B(g, w * 0.75, 8, d * 0.7, c, 0, 43, 4, 3);
  const head = h > 105;
  B(g, w * 0.7, h - 60 - (head ? 18 : 0), 6, c, 0, 58, -d * 0.32, 3);
  if (head) {
    B(g, 3, 14, 3, dark, 0, h - 22, -d * 0.36);
    B(g, w * 0.45, 12, 5, c, 0, h - 12, -d * 0.34, 3);
  }
  for (const sx of [-1, 1]) B(g, 4, 18, d * 0.45, dark, sx * w * 0.37, 50, 2, 1);
}
function stool(g, w, d, h, c, c2) {
  const r = Math.min(w, d) / 2;
  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 2 + Math.PI / 4;
    Cyl(g, 1.3, 1.6, h - 4, c2 || shade(c, 0.6), Math.cos(a) * r * 0.7, 0, Math.sin(a) * r * 0.7, 8);
  }
  Cyl(g, r, r, 4, c, 0, h - 4, 0, 24);
}
function table(g, w, d, h, c, c2, top = 4) {
  B(g, w, top, d, c, 0, h - top, 0, 1);
  legs(g, w, d, h - top, c2 && lum(c2) < 0.5 ? c2 : shade(c, 0.7), 4.5, 3);
}
function coffeeTable(g, w, d, h, c) {
  B(g, w, 5, d, c, 0, h - 5, 0, 2);
  B(g, w - 8, 2, d - 8, shade(c, 0.92), 0, 8, 0);
  legs(g, w, d, h - 5, shade(c, 0.75), 4, 2);
}
function desk(g, w, d, h, c, c2) {
  B(g, w, 3.5, d, c, 0, h - 3.5, 0, 1);
  const lc = c2 && lum(c2) < 0.6 ? c2 : '#2a2d31';
  for (const sx of [-1, 1]) {
    B(g, 4, h - 3.5, d - 10, lc, sx * (w / 2 - 6), 0, 0);
    B(g, 5, 2, d - 6, lc, sx * (w / 2 - 6), 0, 0);
  }
  B(g, w - 14, 3, 2, lc, 0, h - 14, -d / 2 + 6);
}
// Cabinet with door / drawer seams on the front face
function cabinet(g, w, d, h, c, c2, kind) {
  const front = d / 2 + 0.15,
    hc = c2 && Math.abs(lum(c2) - lum(c)) > 0.15 ? c2 : lum(c) > 0.5 ? '#55595e' : '#c9ccd0';
  let y0 = 0;
  if (kind === 'base') {
    B(g, w - 4, 10, d - 6, '#3b3f44', 0, 0, -2);
    y0 = 10;
  }
  const bodyH = kind === 'base' ? h - 10 - 4 : h;
  B(g, w, bodyH, d, c, 0, y0, 0, 0.8);
  if (kind === 'base') B(g, w + 1, 4, d + 2, '#cfcbc4', 0, h - 4, 1, 0.5); // countertop
  const cols = Math.max(1, Math.round(w / (kind === 'drawers' ? 90 : 50)));
  const rows = kind === 'drawers' ? Math.max(2, Math.round(bodyH / 24)) : 1;
  for (let i = 1; i < cols; i++) B(g, 0.6, bodyH - 2, 0.4, seam, -w / 2 + (w / cols) * i, y0 + 1, front);
  for (let j = 1; j < rows; j++) B(g, w - 2, 0.6, 0.4, seam, 0, y0 + (bodyH / rows) * j, front);
  if (kind === 'base' && bodyH > 60) B(g, w - 2, 0.6, 0.4, seam, 0, y0 + bodyH - 17, front);
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const x = -w / 2 + (w / cols) * (i + 0.5),
        yy = y0 + (bodyH / rows) * (j + 0.5);
      if (rows > 1) B(g, Math.min(14, (w / cols) * 0.4), 1.5, 1.5, hc, x, yy, front + 0.7);
      else
        B(
          g,
          1.5,
          Math.min(14, bodyH * 0.25),
          1.5,
          hc,
          x + (i % 2 ? -1 : 1) * (w / cols / 2 - 5),
          kind === 'wall' ? y0 + 6 : y0 + bodyH - 22,
          front + 0.7,
        );
    }
}
function shelving(g, w, d, h, c) {
  const t = 2.5;
  for (const sx of [-1, 1]) B(g, t, h, d, c, sx * (w / 2 - t / 2), 0, 0);
  B(g, w - 2 * t, h, 1, shade(c, 0.85), 0, 0, -d / 2 + 0.5);
  const n = Math.max(2, Math.round(h / 38));
  for (let k = 0; k <= n; k++) B(g, w - 2 * t, t, d - 1, c, 0, Math.min((k * h) / n, h - t), 0.5); // shelves stop at the back panel
}
function fridge(g, w, d, h, c, c2) {
  B(g, w, h, d, c, 0, 0, 0, 1.5);
  B(g, w - 1, 0.6, 0.4, seam, 0, h * 0.62, d / 2 + 0.2);
  for (const y of [h * 0.62 - 30, h * 0.62 + 8]) B(g, 2, 24, 2.5, '#9aa0a6', w / 2 - 6, y, d / 2 + 1.2, 0.8);
}
function cooktop(g, w, d, h, c) {
  B(g, w, Math.max(h, 1), d, '#15171a', 0, 0, 0, 0.5);
  const sp = [
    [-0.25, -0.22],
    [0.25, -0.22],
    [-0.25, 0.22],
    [0.25, 0.22],
  ];
  for (const [fx, fz] of sp) {
    const ring = P(g, new THREE.TorusGeometry(Math.min(w, d) * 0.13, 0.8, 6, 24), '#6b6f74', fx * w, Math.max(h, 1) + 0.3, fz * d);
    ring.rotation.x = Math.PI / 2;
  }
}
function hood(g, w, d, h, c) {
  B(g, w, h * 0.45, d, c, 0, 0, 0, 1);
  B(g, w * 0.35, h * 0.55, d * 0.45, c, 0, h * 0.45, -d * 0.25, 1);
}
function boxAppliance(g, w, d, h, c) {
  B(g, w, h, d, c, 0, 0, 0, 1.5);
  B(g, w * 0.6, h * 0.6, 0.5, '#1a1d20', -w * 0.12, h * 0.2, d / 2 + 0.2);
}
function toilet(g, w, d, h, c) {
  B(g, w * 0.95, h * 0.5, d * 0.22, c, 0, h * 0.5, -d / 2 + d * 0.11, 2); // tank
  const bowl = Cyl(g, w * 0.42, w * 0.32, h * 0.48, c, 0, 0, d * 0.08, 24);
  bowl.scale.z = (d * 0.62) / (w * 0.84);
  const seat = Cyl(g, w * 0.46, w * 0.46, 3, shade(c, 0.96), 0, h * 0.48, d * 0.08, 24);
  seat.scale.z = (d * 0.64) / (w * 0.92);
}
function basin(g, w, d, h, c, z) {
  if (z > 25) Cyl(g, w * 0.14, w * 0.2, z, c, 0, -z, -d * 0.05, 16); // pedestal down to the floor
  B(g, w, h, d, c, 0, 0, 0, 3);
  B(g, w * 0.72, 1, d * 0.6, '#c3cbd0', 0, h - 0.6, d * 0.05, 0.4);
  Cyl(g, 1.2, 1.2, 12, '#a9b0b6', 0, h, -d / 2 + 6, 10);
}
function piano(g, w, d, h, c) {
  const dark = lum(c) > 0.4 ? '#1c1612' : c;
  B(g, w, h, d * 0.55, dark, 0, 0, -d / 2 + d * 0.275, 1); // upright body
  B(g, w, 8, d * 0.45, dark, 0, 64, d / 2 - d * 0.225, 1); // key bed
  B(g, w - 18, 1.6, d * 0.3, '#f6f4ef', 0, 72, d / 2 - d * 0.2); // white keys
  B(g, w - 18, 1.2, d * 0.1, '#111', 0, 73.4, d / 2 - d * 0.3); // black keys
  for (const sx of [-1, 1]) B(g, 6, 64, 6, dark, sx * (w / 2 - 6), 0, d / 2 - 6);
}
function tv(g, w, d, h, c) {
  B(g, w, h, Math.max(d, 3), '#121416', 0, 0, 0, 0.6);
  B(g, w - 3, h - 3, 0.3, '#20262c', 0, 1.5, Math.max(d, 3) / 2 + 0.1);
}
function speaker(g, w, d, h, c) {
  B(g, w, h, d, c, 0, 0, 0, 1.5);
  const cone = P(g, new THREE.CylinderGeometry(w * 0.3, w * 0.3, 1, 20), '#0e0f10', 0, h * 0.38, d / 2 + 0.3);
  cone.rotation.x = Math.PI / 2;
  const tw = P(g, new THREE.CylinderGeometry(w * 0.12, w * 0.12, 1, 16), '#0e0f10', 0, h * 0.78, d / 2 + 0.3);
  tw.rotation.x = Math.PI / 2;
}
function aircon(g, w, d, h, c) {
  B(g, w, h, d, '#f4f5f6', 0, 0, 0, Math.min(h, d) * 0.35);
  B(g, w * 0.85, 2, 0.5, '#3a4048', 0, h * 0.15, d / 2 + 0.1);
}
function curtain(g, w, d, h, c) {
  const geo = new THREE.PlaneGeometry(w, h - 4, Math.max(24, Math.round(w / 3)), 1),
    pos = geo.attributes.position,
    amp = Math.min(d / 2, 3);
  for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin((pos.getX(i) / 7) * Math.PI) * amp); // soft pleats every ~14 cm
  geo.computeVertexNormals();
  P(g, geo, mat(c, { roughness: 0.9, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }), 0, (h - 4) / 2, 0);
  Cyl(g, 1, 1, w + 10, '#8d8f92', 0, h - 2, 0, 8).rotation.z = Math.PI / 2;
}
function frame(g, w, d, h, c, c2, mirror) {
  B(g, w, h, Math.max(d, 1.5), c, 0, 0, 0);
  const face = mirror ? new THREE.MeshStandardMaterial({ color: 0xcfdbe2, metalness: 0.6, roughness: 0.08 }) : c2 || shade(c, 0.8);
  B(g, w - 6, h - 6, 0.4, face, 0, 3, Math.max(d, 1.5) / 2 + 0.1);
  if (mirror) B(g, w - 6, h - 6, 0.4, face, 0, 3, -Math.max(d, 1.5) / 2 - 0.5); // glass on both faces, so a flipped mirror still reads as one
}
// Framed artwork using a photo: dark wood molding, picture recessed behind it
function photoFrame(g, w, d, h, key) {
  const t = 2.6,
    dep = 3,
    wood = '#3a1513';
  B(g, w, t, dep, wood, 0, 0, 0);
  B(g, w, t, dep, wood, 0, h - t, 0);
  B(g, t, h - 2 * t, dep, wood, -(w - t) / 2, t, 0);
  B(g, t, h - 2 * t, dep, wood, (w - t) / 2, t, 0);
  B(g, w - 2 * t, h - 2 * t, 0.5, '#efe6da', 0, t, -dep / 2 + 0.25);
  photoFrame.mats[key] = photoFrame.mats[key] || new THREE.MeshStandardMaterial({ map: photoTex(key), roughness: 0.5 });
  P(g, new THREE.PlaneGeometry(w - 2 * t, h - 2 * t), photoFrame.mats[key], 0, h / 2, -dep / 2 + 0.6);
}
photoFrame.mats = {};
function plant(g, w, d, h, c, seed) {
  const r = rng(seed),
    green = ['#4e7d43', '#5f8f4e', '#6b9a57', '#4a7040'];
  if (w > 250) {
    // hedge
    const n = Math.round(w / 70);
    for (let k = 0; k < n; k++) {
      const s = P(
        g,
        new THREE.IcosahedronGeometry(0.5, 1),
        green[k % 4],
        -w / 2 + (w / n) * (k + 0.5),
        h * (0.45 + r() * 0.1),
        (r() - 0.5) * d * 0.2,
        { flatShading: true },
      );
      s.scale.set((w / n) * 1.35, h * (0.85 + r() * 0.2), d * (0.9 + r() * 0.2));
    }
    return;
  }
  const tree = h > 150 && w < 150;
  const potH = tree ? Math.min(40, h * 0.2) : Math.min(h * 0.32, 40),
    potR = Math.min(w, d) * (tree ? 0.3 : 0.32);
  Cyl(g, potR, potR * 0.78, potH, lum(c) > 0.8 ? '#ece9e4' : '#9a6a4f', 0, 0, 0, 18);
  Cyl(g, potR * 0.92, potR * 0.92, 1, '#5a4434', 0, potH - 0.5, 0, 18);
  if (tree) Cyl(g, 2.5, 3.5, h * 0.55, '#6d5440', 0, potH, 0, 8);
  const n = tree ? 4 : 5,
    top = h - potH,
    baseY = tree ? potH + h * 0.4 : potH;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * 6.283 + r(),
      rad = Math.min(w, d) * 0.22;
    const s = P(
      g,
      new THREE.IcosahedronGeometry(0.5, 1),
      green[(k + seed) % 4],
      Math.cos(a) * rad * (k ? 1 : 0),
      0,
      Math.sin(a) * rad * (k ? 1 : 0),
      { flatShading: true },
    );
    const sz = k ? 0.62 : 0.8,
      hh = (tree ? h - baseY : top) * (k ? 0.7 : 1);
    s.scale.set(w * sz, hh, d * sz);
    s.position.y = baseY + hh / 2 + (k ? r() * top * 0.1 : 0);
  }
}
function motorbike(g, w, d, h, c, c2) {
  const R = h * 0.27,
    tire = '#18191b';
  for (const s of [-1, 1]) {
    const t = P(g, new THREE.TorusGeometry(R * 0.78, R * 0.22, 10, 28), tire, 0, R, s * (d / 2 - R));
    t.rotation.y = Math.PI / 2;
    const hub = P(g, new THREE.CylinderGeometry(R * 0.3, R * 0.3, 8, 14), '#8e9399', 0, R, s * (d / 2 - R));
    hub.rotation.z = Math.PI / 2;
  }
  B(g, w * 0.28, h * 0.26, d * 0.42, '#3a3d41', 0, R * 0.7, -d * 0.02, 2); // engine block
  B(g, w * 0.42, h * 0.2, d * 0.26, c, 0, h * 0.58, d * 0.1, 6); // tank
  B(g, w * 0.34, h * 0.08, d * 0.3, '#1a1a1a', 0, h * 0.62, -d * 0.18, 3); // seat
  B(g, w * 0.3, h * 0.1, d * 0.2, c, 0, h * 0.55, -d * 0.36, 3); // tail
  const fork = B(g, 4, h * 0.55, 4, '#9aa0a6', 0, R, d / 2 - R * 1.25);
  fork.rotation.x = -0.35;
  B(g, w * 0.95, 2.5, 2.5, '#2a2c2f', 0, h * 0.88, d * 0.3); // handlebar
  B(g, 14, 10, 6, '#d8dde2', 0, h * 0.72, d * 0.38, 2); // headlight
}
function bicycle(g, w, d, h, c) {
  const R = h * 0.36;
  for (const s of [-1, 1]) {
    const t = P(g, new THREE.TorusGeometry(R * 0.9, 1.6, 6, 30), '#18191b', 0, R, s * (d / 2 - R));
    t.rotation.y = Math.PI / 2;
  }
  const bar = (len, y, z, rx) => {
    const b = B(g, 2.5, len, 2.5, c, 0, y, z);
    b.rotation.x = rx;
  };
  bar(d * 0.42, R * 0.6, 0, Math.PI / 2.3);
  bar(h * 0.55, R, -d * 0.08, -0.25);
  bar(h * 0.6, R, d * 0.25, 0.3);
  B(g, 8, 3, 18, '#1a1a1a', 0, h * 0.78, -d * 0.12, 1);
  B(g, w * 0.9, 2, 2, '#2a2c2f', 0, h * 0.9, d * 0.3);
}
function stairs(g, w, d, h, c) {
  const n = Math.max(4, Math.round(h / 18));
  for (let k = 0; k < n; k++) {
    const sh = (h * (k + 1)) / n;
    B(g, w, sh, d / n, shade(c, k % 2 ? 1 : 0.94), 0, 0, -d / 2 + (d / n) * (k + 0.5));
  }
}
// robot vacuum on its emptying and washing dock, back to the wall, front to +z (31.5 × 45 × 47.2; robot 10.6 high)
function robotDock(g) {
  const W = 31.5,
    H = 47.2,
    zb = -22.5,
    body = mat('#2a2c2f', { roughness: 0.45 }),
    dark = mat('#17181a', { roughness: 0.6 });
  B(g, W, 2, 45, dark, 0, 0, 0, 0.8); // base plate the robot drives onto
  B(g, W, 13, 6, body, 0, 2, zb + 3);
  for (const s of [-1, 1]) B(g, 1.5, 13, 24, body, s * (W / 2 - 0.75), 2, zb + 12);
  B(g, W, 15.5, 24, mat('#55585c', { roughness: 0.35 }), 0, 15, zb + 12, 1); // dust bag door
  for (const s of [-1, 1]) {
    B(g, W / 2 - 0.4, 14.5, 23, mat(s < 0 ? '#3b3e42' : '#8b9095', { roughness: 0.25 }), (s * W) / 4, 30.7, zb + 12, 1); // the two water tanks
    B(g, W / 2 - 0.4, 2, 24, dark, (s * W) / 4, H - 2, zb + 12, 0.8);
  }
  Cyl(g, 17.6, 17.6, 7, body, 0, 2.4, 7.5, 48); // robot, docked
  Cyl(g, 4.6, 4.6, 1.2, dark, 0, 9.4, 7.5, 32);
  B(g, 0.3, 0.3, 12, dark, 0, 9.3, 18);
}
