// #coat_testing: the coat cabinet in the reference style (cream body, round ends, oak top, framed slat screen); #coat is untouched
const CT = { bench: 'c', scr: 'round', div: 'white', cap: 13, R: 13.5, SJ: 2, toe: 2, tilt: 62, shoe: [27.5, 6] }; // bench end cap width, half the screen's depth (27 deep: indoor slippers slanted at 62°, no drawers, a set-back wood door: owner 2026-12-14), slope of the shoe boards, the largest shoe (size 24.5: length, height), screen partition (local x), bench gap above the floor
function coatTestDetail(house) {
  // house: built as a piece of 方案 4, without the borrowed floor
  const b0 = COAT.b;
  COAT.b = b0 - CT.cap; // the low run is drawn 13 shorter; the round cap fills the rest of the 254.3
  COAT.q1 = COAT.TW - DT.T / 2; // the upright under the helmet cell stands right under the cell's south side (owner 2026-12-14)
  let m;
  try {
    m = coatDetail();
  } finally {
    COAT.b = b0;
    delete COAT.q1;
  }
  const g = m.group,
    stuff = m.stuff,
    oak = D3.oak(),
    p = D3.paint(),
    { T, DR } = DT,
    { t, D } = COAT,
    f = D / 2,
    zb = -D / 2;
  // the original entry screen: its group, its contents and its doors go
  const isScreen = o => o.isGroup && o.position.x === -140.2 && o.position.z === 86;
  m.doors = m.doors.filter(d => !isScreen(d.pv.parent));
  for (const par of [g, stuff]) par.children.filter(isScreen).forEach(o => par.remove(o));
  const oldPlate = o => {
    const b = new THREE.Box3().setFromObject(o);
    return o.isMesh && b.min.y > COAT.H - 0.01 && b.max.y < COAT.H + 0.31 && b.max.x < -120;
  };
  g.children.filter(oldPlate).forEach(o => g.remove(o)); // the old screen's L plate on the wardrobe roof
  const halfCyl = (q, r, h, mt, x, y, z, t0 = Math.PI, tl = Math.PI, open = false) => {
    const geo = new THREE.CylinderGeometry(r, r, h, 40, 1, open, t0, tl),
      pp = geo.attributes.position,
      nn = geo.attributes.normal,
      uv = geo.attributes.uv;
    for (let i = 0; i < pp.count; i++)
      if (Math.abs(nn.getY(i)) > 0.5)
        uv.setXY(i, pp.getX(i) + x, pp.getZ(i) + z); // UVs in cm like TB, so the grain runs on from the board beside it
      else uv.setXY(i, Math.atan2(pp.getX(i), pp.getZ(i)) * r, pp.getY(i) + y + h / 2);
    return P(q, geo, mt, x, y + h / 2, z);
  };

  // bench end: a quarter-round cap 13 wide, oak top following the curve
  {
    const x0 = b0 - CT.cap,
      r = CT.cap,
      zc = f - r;
    dBoard(g, r, 40 - CT.toe, zc - zb, p, x0 + r / 2, CT.toe, (zb + zc) / 2);
    halfCyl(g, r, 40 - CT.toe, p, x0, CT.toe, zc, 0, Math.PI / 2);
    B(g, r - 3, CT.toe, zc - zb, D3.dark(), x0 + (r - 3) / 2, 0, (zb + zc) / 2); // dark plinth set back, like under the doors
    halfCyl(g, r - 3, CT.toe, D3.dark(), x0, 0, zc, 0, Math.PI / 2);
    TB(g, r, 4, zc - zb, oak, x0 + r / 2, 40, (zb + zc) / 2);
    halfCyl(g, r, 4, oak, x0, 40, zc, 0, Math.PI / 2);
  }

  // the seat pad and back pads run on over the round cap to the end of the bench (owner 2026-12-12); the pad's front corner follows the curve
  {
    const tb = t + COAT.TW,
      padM = mat('#c3bbab', { roughness: 0.95 }),
      xa = tb + 1,
      xb = b0 - 1,
      r = CT.cap - 1,
      sh = new THREE.Shape(); // drawn in (x, -z), then laid flat
    for (const o of stuff.children.filter(
      o => o.isMesh && (o.material === padM || (o.material === D3.linen() && Math.abs(o.position.y - 46.5) < 0.01)),
    ))
      stuff.remove(o);
    sh.moveTo(xa, -29);
    sh.lineTo(xb - r, -29);
    sh.absarc(xb - r, -29 + r, r, -Math.PI / 2, 0, false);
    sh.lineTo(xb, 23);
    sh.lineTo(xa, 23);
    P(
      stuff,
      new THREE.ExtrudeGeometry(sh, { depth: 5, bevelEnabled: false, curveSegments: 12 }).rotateX(-Math.PI / 2),
      D3.linen(),
      0,
      44,
      0,
    );
    for (let k = 0; k < 2; k++) B(stuff, (xb - xa) / 2 - 0.6, 36, 10, padM, xa + ((xb - xa) / 2) * (k + 0.5), 50, zb + 5.4, 3);
  }
  for (const d of m.doors) if (d.label === '矮櫃門 4') d.max = Math.PI / 2; // stops at 90° beside the round cap
  // bench doors, three orders to compare (CT.bench, north to south): a = cream, round cream, wood; b = wood, wood, round cream;
  // c = wood, round cream, cream. The round door is always one whole cream door whose free edge laps over a wood door set back in the carcass.
  const TOE = CT.toe,
    RD = 6,
    zfr = D / 2 - DR,
    bm = CT.bench,
    [bd2, bd3, bd4] = ['矮櫃門 2', '矮櫃門 3', '矮櫃門 4'].map(n => m.doors.find(d => d.label === n)),
    xm = (bd2.pv.position.x + bd3.pv.position.x) / 2; // the two side panels between the boxes
  let xs = xm;
  if (bm === 'c') {
    // doors 2 and 3 open as a pair: both re-hinged, and the partition moves south to between doors 3 and 4
    for (const d of [bd2, bd3]) {
      d.pv.position.x += d.s * d.leaf.geometry.parameters.width;
      for (const o of d.pv.children) o.position.x *= -1;
      d.s *= -1;
    }
    xs = bd3.pv.position.x + 0.15;
    for (const o of g.children.filter(o => o.isMesh)) {
      const bb = new THREE.Box3().setFromObject(o);
      if (bb.max.y > 40.01 || bb.min.y < -0.01 || bb.min.x < t - 0.01 || bb.max.x > b0 - CT.cap + 0.01) continue;
      const fit = (x0, x1) => {
        const k = (x1 - x0) / (bb.max.x - bb.min.x);
        o.position.x = x0 + k * (o.position.x - bb.min.x);
        o.scale.x *= k;
      };
      if (bb.min.x > xm - T - 1.5 && bb.max.x < xm + T + 1.5)
        o.position.x += xs - xm; // the panels and their pin holes
      else if (Math.abs(bb.max.x - (xm - T)) < 0.6 && bb.min.x < xm - T - 5)
        fit(bb.min.x, xs - T); // the north box grows
      else if (Math.abs(bb.min.x - (xm + T)) < 0.6 && bb.max.x > xm + T + 5) fit(xs + T, bb.max.x); // the south box shrinks
    }
    for (const o of [...stuff.children]) {
      const bb = new THREE.Box3().setFromObject(o);
      if (bb.max.y < 40 && bb.max.x > xs - T - 0.2 && bb.min.x < xs + T + 0.2 && bb.min.x > t) stuff.remove(o); // a shoe where the partition now stands
    }
  }
  const round = { a: bd3, b: bd4, c: bd3, d: bd3 }[bm],
    inset = { a: [bd4], b: [bd2, bd3], c: [bd2], d: [bd4] }[bm],
    behind = { a: bd4, b: bd3, c: bd2, d: bd4 }[bm]; // the wood door that runs on behind the round door
  if (bm === 'd') {
    // the north bay as two drawers with a wood band between them, like the seller's sample: the band is the finger pull too
    const w2 = bd2.leaf.geometry.parameters.width,
      xa = Math.min(bd2.pv.position.x, bd2.pv.position.x + bd2.s * w2),
      xb = xa + w2,
      floorB = g.children.find(o => {
        const bb = o.isMesh && new THREE.Box3().setFromObject(o);
        return bb && Math.abs(bb.max.x - (xm - T)) < 0.6 && Math.abs(bb.min.y - 3) < 0.01 && Math.abs(bb.max.y - 3 - T) < 0.01;
      }),
      xi = new THREE.Box3().setFromObject(floorB).min.x, // the box's inside faces
      BY = 19.8,
      BH = 2.2;
    g.remove(bd2.pv);
    m.doors.splice(m.doors.indexOf(bd2), 1);
    for (const o of g.children.filter(o => o.isMesh)) {
      const bb = new THREE.Box3().setFromObject(o);
      if (Math.abs(bb.min.y - 20.4) < 0.01 && bb.min.x > xi - 0.5 && bb.max.x < xm - T + 0.5 && bb.max.x - bb.min.x > 10)
        g.remove(o); // no loose shelf here
      else if (bb.min.x > xm - T - 1.3 && bb.max.x < xm - T + 0.01 && bb.min.z > 15 && bb.max.y < 40 && bb.max.y - bb.min.y < 6)
        g.remove(o); // door 2's hinge plates
    }
    for (const o of [...stuff.children]) {
      const bb = new THREE.Box3().setFromObject(o);
      if (bb.max.y < 40 && bb.min.x > xi - 1 && bb.max.x < xm) stuff.remove(o); // the shoes that stood here
    }
    B(g, xm - T - xi, BH, T, oak, (xi + xm - T) / 2, BY, zfr - T / 2);
    for (const [y0, y1, n] of [
      [3 + T + 0.3, BY, '矮櫃抽屜（下）'],
      [BY + BH, 40, '矮櫃抽屜（上）'],
    ]) {
      const dr = dDrawer(g, m.doors, xa - 0.15, xb + 0.15, y0, y1, zfr, 50, n, { part: bd2.part, inner: [xi, xm - T] });
      dr.pv.children.filter(o => o.isMesh && o.geometry.parameters && o.geometry.parameters.width === 12).forEach(o => dr.pv.remove(o)); // no pull
      if (y0 < 10) {
        const hh = y1 - DT.gap / 2 - TOE; // the lower front runs down over the bottom board, level with the doors
        dr.leaf.geometry = new THREE.BoxGeometry(xb - xa, hh, DR);
        dr.leaf.position.y = TOE - dr.pv.position.y + hh / 2;
      }
    }
  }
  for (const d of bm === 'd' ? [bd3, bd4] : [bd2, bd3, bd4]) {
    d.pv.children.filter(o => o.isMesh && o !== d.leaf && Math.abs(o.position.z - (DR + 0.05)) < 0.01).forEach(o => d.pv.remove(o));
    const w = d.leaf.geometry.parameters.width,
      top = d.leaf.geometry.parameters.height,
      h0 = top - (TOE - d.pv.position.y),
      r = d === round ? RD : 0,
      in4 = inset.includes(d),
      e0 = (d.s * w) / 2,
      nd = T / 2 + 0.15, // door 2's north edge meets a single upright, not two side panels: half a board less to step in
      a0 = in4 ? -e0 + d.s * (d === bd2 && bm === 'c' ? nd : T + 0.2) : -e0, // hinge edge
      e = d === behind ? e0 + d.s * (RD + 1) : in4 ? e0 - d.s * (d === bd2 ? nd : T + 0.2) : e0, // free edge, leaf-centred
      lo4 = 3 + T + 0.3,
      hi4 = 40 - T - 0.2,
      h = in4 ? hi4 - lo4 : h0,
      sh = new THREE.Shape();
    sh.moveTo(a0, -h / 2);
    sh.lineTo(e - d.s * r, -h / 2);
    if (r) sh.quadraticCurveTo(e, -h / 2, e, -h / 2 + r);
    sh.lineTo(e, h / 2 - r);
    if (r) sh.quadraticCurveTo(e, h / 2, e - d.s * r, h / 2);
    sh.lineTo(a0, h / 2);
    const geo = new THREE.ExtrudeGeometry(sh, { depth: DR, bevelEnabled: false, curveSegments: 10 });
    geo.translate(0, 0, -DR / 2);
    d.leaf.geometry.dispose();
    d.leaf.geometry = geo;
    d.leaf.position.y = (in4 ? lo4 : TOE) - d.pv.position.y + h / 2;
    if (in4) {
      d.leaf.material = d.mat = oak;
      for (const o of d.pv.children) o.position.z -= DR + 0.3; // hinges and latch plate go in with it
    }
  }
  if (bm === 'b') B(g, 2 * T + 0.4, 37, 0.2, oak, xm, 3, zfr + 0.1); // between the two wood doors the panel edges are faced in wood
  if (bm === 'a' || bm === 'd') B(g, T, 40 - TOE, DR, p, b0 - CT.cap - T / 2, TOE, zfr + DR / 2); // beside the set-back wood door the end panel's edge is packed out level with the round end
  // the bench side panels get a toe notch at the front (3 deep, as high as the gap under the doors), so no white foot shows below the doors
  for (const o of g.children.filter(o => o.isMesh)) {
    const bb = new THREE.Box3().setFromObject(o);
    if (bb.min.y > 0.01 || Math.abs(bb.max.y - 40) > 0.01 || Math.abs(bb.max.x - bb.min.x - T) > 0.05 || Math.abs(bb.max.z - zfr) > 0.01)
      continue;
    if (bb.min.x < t + 5 || bb.max.x > b0 - CT.cap + 0.01) continue;
    const q = new THREE.Shape();
    q.moveTo(-bb.max.z + 3, 0);
    q.lineTo(-bb.min.z, 0);
    q.lineTo(-bb.min.z, 40);
    q.lineTo(-bb.max.z, 40);
    q.lineTo(-bb.max.z, TOE);
    q.lineTo(-bb.max.z + 3, TOE);
    o.geometry = new THREE.ExtrudeGeometry(q, { depth: T, bevelEnabled: false })
      .rotateY(Math.PI / 2)
      .translate(bb.min.x - o.position.x, -o.position.y, -o.position.z);
    if (CT.div === 'wood' && Math.abs(bb.min.x - (t + COAT.TW - T)) < 0.05) o.material = oak; // the upright under the helmet cell's south side: cream or wood (CT.div)
  }
  g.children
    .filter(o => {
      const bb = new THREE.Box3().setFromObject(o);
      return (
        o.isMesh &&
        bb.min.y > -0.01 &&
        bb.max.y < 3.01 &&
        Math.abs(bb.max.z - zfr) < 0.01 &&
        bb.min.x >= t - 0.01 &&
        bb.max.x <= b0 - CT.cap + 0.01
      );
    })
    .forEach(o => {
      o.material = D3.dark();
      o.position.z -= 3;
    }); // the front rails under the doors step back and go dark: the doors seem to float
  // every shoe board is wood: the bench boxes' bottoms (3) and loose shelves (20.4) too
  for (const o of g.children.filter(o => o.isMesh)) {
    const bb = new THREE.Box3().setFromObject(o);
    if (
      [3, 20.4].some(y => Math.abs(bb.min.y - y) < 0.01) &&
      Math.abs(bb.max.y - bb.min.y - T) < 0.01 &&
      bb.min.x > t - 0.5 &&
      bb.max.x < b0 - CT.cap + 0.5
    )
      o.material = oak;
  }
  // the helmet cell like the photo: round top corner, no handle on the drawer, the cream board under it set back 3 as a finger groove
  {
    const dw = m.doors.find(d => /^安全帽格上的薄抽屜/.test(d.label));
    if (dw)
      dw.pv.children
        .filter(o => o.isMesh && o.geometry.parameters && o.geometry.parameters.width === 12 && o.geometry.parameters.height === 0.8)
        .forEach(o => dw.pv.remove(o));
    g.children
      .filter(o => {
        const bb = new THREE.Box3().setFromObject(o);
        return (
          o.isMesh &&
          Math.abs(bb.min.y - 73.8) < 0.01 &&
          Math.abs(bb.max.y - 75.6) < 0.01 &&
          bb.min.x > t - 0.01 &&
          bb.max.x < t + COAT.TW + 0.01
        );
      })
      .forEach(o => {
        const bb = new THREE.Box3().setFromObject(o);
        o.scale.z = (bb.max.z - 3 - bb.min.z) / (bb.max.z - bb.min.z); // front edge 3 back, back edge stays on the back panel
        o.position.z = (bb.min.z + bb.max.z - 3) / 2;
      });
    const tb = t + COAT.TW,
      TH = COAT.TH,
      RC = 4, // as big as the drawer slide below the corner allows
      cx = tb - RC,
      cy = TH - RC,
      boxOf = o => new THREE.Box3().setFromObject(o),
      near = (a, b) => Math.abs(a - b) < 0.01;
    for (const o of g.children.filter(o => o.isMesh)) {
      const bb = boxOf(o);
      if (near(bb.min.y, TH - T) && near(bb.max.y, TH) && near(bb.min.x, t) && near(bb.max.x, tb)) {
        o.scale.x = (cx - t) / (tb - t);
        o.position.x = (t + cx) / 2;
      } else if (near(bb.min.x, tb - T) && near(bb.max.x, tb) && near(bb.min.y, 44) && near(bb.max.y, TH - T)) {
        o.scale.y = (cy - 44) / (TH - T - 44);
        o.position.y = (44 + cy) / 2;
      }
    }
    const ring = new THREE.Shape();
    ring.moveTo(RC, 0);
    ring.absarc(0, 0, RC, 0, Math.PI / 2, false);
    ring.lineTo(0, RC - T);
    ring.absarc(0, 0, RC - T, Math.PI / 2, 0, true);
    const rg = new THREE.ExtrudeGeometry(ring, { depth: D, bevelEnabled: false, curveSegments: 12 });
    rg.translate(0, 0, -D / 2);
    P(g, rg, p, cx, cy, 0); // the bent corner between the top and the south side
    if (dw) {
      const w = dw.leaf.geometry.parameters.width,
        h = dw.leaf.geometry.parameters.height,
        ccx = cx - dw.pv.position.x,
        ccy = cy - dw.pv.position.y - h / 2,
        rr = w / 2 - ccx,
        sh = new THREE.Shape();
      sh.moveTo(-w / 2, -h / 2);
      sh.lineTo(w / 2, -h / 2);
      sh.lineTo(w / 2, ccy);
      sh.absarc(ccx, ccy, rr, 0, Math.PI / 2, false);
      sh.lineTo(-w / 2, h / 2);
      const geo = new THREE.ExtrudeGeometry(sh, { depth: DR, bevelEnabled: false, curveSegments: 10 });
      geo.translate(0, 0, -DR / 2);
      dw.leaf.geometry.dispose();
      dw.leaf.geometry = geo; // drawer front follows the round corner
    }
  }
  // the screen, in its own frame: x along it (west end -56, wardrobe +56), +z the entry side
  const L = 112,
    W1 = L / 2,
    R = CT.R,
    RC = CT.cap, // the west end is square; only its entry-side corner is rounded, like the bench end (owner 2026-12-14)
    XC = -W1 + RC,
    SJ = CT.SJ,
    zF = R,
    zf = zF - DR,
    TOP = 62, // as high as the wardrobe door beside it allows: it starts at 64.2 (owner 2026-12-14)
    S = 3, // oak top
    yb = TOP - S,
    H = COAT.H,
    sg = new THREE.Group(),
    sgU = new THREE.Group(), // 4d, the screen above the counter: hidden on its own
    ss = new THREE.Group(),
    SX = -140.2 + R - 14; // the living-room face stays where it was
  // the west end piece of a board: square to the living room (zn = its north edge), the entry-side corner rounded
  const endCap = (q, h, mt, y, inset = 0, zn = -R) => {
    TB(q, RC - inset, h, R - RC - zn, mt, XC - (RC - inset) / 2, y, (zn + R - RC) / 2);
    halfCyl(q, RC - inset, h, mt, XC, y, R - RC, 1.5 * Math.PI, Math.PI / 2);
  };
  for (const q of [sg, sgU, ss]) {
    q.position.set(SX, 0, 86);
    q.rotation.y = Math.PI / 2;
  }
  g.add(sg, sgU);
  stuff.add(ss);
  m.hide = [
    { key: '4d', label: '4d 屏風', objs: [sgU] },
    { key: '4e', label: '4e 抽屜＋鞋櫃', objs: [sg, ss] },
  ];
  const shell = p.clone();
  shell.userData.creamShell = true; // recoloured with the rest at the end
  shell.side = THREE.DoubleSide;
  halfCyl(sg, RC, yb, shell, XC, 0, R - RC, 1.5 * Math.PI, Math.PI / 2, true); // bent corner panel, open to the left bay
  dBoard(sg, T, yb, 2 * R - RC - T, p, -W1 + T / 2, 0, (-R + T + R - RC) / 2); // flat west end panel
  dBoard(sg, L, yb, T, p, 0, 0, -R + T / 2); // plain back toward the living room
  B(sg, W1 - XC - 2, 3, 2 * R - 6, D3.dark(), (XC + W1) / 2 + 1, 0, -1); // recessed plinth
  const shelf = (y, x0, x1) => {
    TB(sg, x1 - x0, T, 2 * R - T - DR, oak, (x0 + x1) / 2, y, (-R + T + zf) / 2);
    if (x0 === XC) endCap(sg, T, oak, y, T, -R + T);
  };
  shelf(3, XC, W1); // bottom board
  for (const x of [XC + T / 2, SJ]) dBoard(sg, T, yb - 3 - T, 2 * R - T - DR, p, x, 3 + T, (-R + T + zf) / 2); // both doors hang on these; the rounded end beyond the west one stays empty
  const DG = 1.5; // shadow gap under the top, like the photo
  // CT.scr, two fronts to compare: 'plain' = two flat cream doors; 'round' = like the bench doors, a cream door rounded on its free edge, lapping over a wood door set back in the carcass
  if (CT.scr === 'plain')
    for (const [x0, x1, n] of [
      [XC, SJ, '隔屏鞋櫃左門'],
      [SJ, W1, '隔屏鞋櫃右門'],
    ])
      dDoor(sg, m.doors, x0, x1, 0.7, yb - DG, zf, 'L', n, { part: 'H', max: x0 === XC ? Math.PI / 2 : undefined }); // the west door stops at 90°, clear of the round end
  else {
    const RD = 6,
      d = dDoor(sg, m.doors, XC, SJ + T / 2 + RD + 1, 0.7, yb - DG, zf, 'L', '隔屏鞋櫃左門', { part: 'H', max: Math.PI / 2 }), // stops at 90°, clear of the round end
      { width: w, height: h } = d.leaf.geometry.parameters,
      e = (d.s * w) / 2,
      q = new THREE.Shape();
    q.moveTo(-e, -h / 2);
    q.lineTo(e - d.s * RD, -h / 2);
    q.quadraticCurveTo(e, -h / 2, e, -h / 2 + RD);
    q.lineTo(e, h / 2 - RD);
    q.quadraticCurveTo(e, h / 2, e - d.s * RD, h / 2);
    q.lineTo(-e, h / 2);
    d.leaf.geometry = new THREE.ExtrudeGeometry(q, { depth: DR, bevelEnabled: false, curveSegments: 10 }).translate(0, 0, -DR / 2);
    // hinged on the middle partition, behind the cream door's lap: no side panel shows at the wardrobe end (owner)
    const o = dDoor(sg, m.doors, SJ + T / 2, W1 - 0.3, 3 + T + 0.2, yb - DG - 0.1, zf - DR - 0.3, 'L', '隔屏鞋櫃右門（木紋）', {
      part: 'H',
      max: Math.PI / 2,
    });
    o.leaf.material = o.mat = oak;
  }
  dBoard(sg, W1 - XC, DG, T, oak, (XC + W1) / 2, yb - DG, zf - T / 2); // the gap under the top: a recessed wood strip (owner 2026-12-14)
  // two fixed boards sloping down to the back, a lip at the low end: shoes go in toe first (owner 2026-12-14: no drawers, a thinner screen)
  const th = (CT.tilt * Math.PI) / 180,
    [SL, SH] = CT.shoe,
    cs = Math.cos(th),
    sn = Math.sin(th),
    zLow = -R + T + SH * sn + 0.3, // low end of a board: the shoe's upper leans back to the back panel
    tierY = k => 3 + T + 1.5 + k * 22,
    slant = (q, w, h, d, mt, x, k, along, up, r = 0) => {
      // a box lying on tier k's slope: its centre `along` up the slope and `up` off the board's top face
      const o = B(q, w, h, d, mt, x, 0, 0, r);
      o.position.set(x, tierY(k) + along * sn + up * cs, zLow + along * cs - up * sn);
      o.rotation.x = -th;
      return o;
    };
  for (let k = 0; k < 2; k++)
    for (const [x0, x1] of [
      [XC + T, SJ - T / 2],
      [SJ + T / 2, W1 - T],
    ]) {
      slant(sg, x1 - x0, T, SL, oak, (x0 + x1) / 2, k, SL / 2, -T / 2);
      slant(sg, x1 - x0, 7, T, oak, (x0 + x1) / 2, k, -T / 2, 3.5 - T);
    }
  TB(sg, W1 - XC, S, 2 * R - T, oak, (XC + W1) / 2, yb, T / 2); // plain oak top, round west end; its living-room edge is rebated 1.8 for the slats
  endCap(sg, S, oak, yb, 0, -R + T);
  // each slat in its own notch (1.8 deep) on the living-room edge of the counter and of the top: no frame, screwed sideways into both board edges
  const LW = W1 - XC,
    ns = 9, // from the west end: the living-room edge is straight all the way now
    sw = 6, // slat width
    gap = (L - ns * sw) / ns;
  const capY = H + 0.5, // the wardrobe's left door (top 212.8) swings under the wide top
    capE = 10; // the top runs on over the wardrobe roof and is screwed down there
  TB(sgU, LW, S, 2 * R - T, oak, (XC + W1) / 2, capY, T / 2); // wide top, round west end like the counter, rebated the same way
  TB(sgU, capE, S, 2 * R, oak, W1 + capE / 2, capY, 0);
  endCap(sgU, S, oak, capY, 0, -R + T);
  TB(sgU, capE, 0.5, 2 * R - 2, p, W1 + capE / 2, H, 0); // spacer on the wardrobe roof
  for (let k = 0; k < ns; k++)
    for (const [q, y] of [
      [sg, yb],
      [sgU, capY],
    ])
      TB(q, gap, S, T, oak, -W1 + sw * (k + 1) + gap * (k + 0.5), y, -R + T / 2); // the board between two notches: one notch per slat (owner 2026-12-12)
  for (let k = 0; k < ns; k++) TB(sgU, sw, capY + S - yb, T, oak, -W1 + (sw + gap) * k + sw / 2, yb, -R + T / 2); // each stands on the back panel, from the counter's underside to the top's top
  {
    // a thin solid board on the counter against the slats' entry side: 15 high at the west end, 35 at the wardrobe, rising in an S (owner 2026-12-14)
    const q = new THREE.Shape(),
      n = 32;
    q.moveTo(-W1, TOP);
    q.lineTo(W1, TOP);
    for (let i = n; i >= 0; i--) {
      const u = i / n;
      q.lineTo(-W1 + L * u, TOP + 15 + 20 * u * u * u * (u * (6 * u - 15) + 10)); // flat at both ends, steep in the middle
    }
    P(sgU, new THREE.ExtrudeGeometry(q, { depth: DT.BK, bevelEnabled: false }), oak, 0, 0, -R + T);
  }
  // shoes on the sloping boards, toe down at the back, two pairs a bay and tier; real plants in pots at the west end, clear of the wardrobe door
  const cols = ['#efece4', '#2d2b2a', '#7a4a2e', '#5f6f7a', '#b5674a', '#8a9680', '#c9b38c'];
  for (let tier = 0; tier < 2; tier++)
    for (const [x0, x1, bi] of [
      [XC + T, SJ - T / 2, 0],
      [SJ + T / 2, W1 - T, 1],
    ])
      for (let k = 0; k < 2; k++) {
        const col = cols[(k + bi * 2 + tier * 3) % 7],
          cx = x0 + 11 + k * (x1 - x0 - 22);
        for (const sd of [-1, 1]) {
          slant(ss, 9, 4.5, SL - 1.5, col, cx + sd * 5.2, tier, (SL - 1.5) / 2 + 0.3, 2.25, 2);
          slant(ss, 8.6, SH, 13, col, cx + sd * 5.2, tier, SL - 7.5, SH / 2, 2.5);
        }
      }
  decor(ss, 'pothos', XC + 4, TOP, 5);
  decor(ss, 'poinsettia', XC + 34, TOP, 6);

  // parts and dimensions: the screen's three parts and the bench cap are new
  const f1 = v => +v.toFixed(1),
    sx = SX,
    keep = m.parts.filter(q => !'HIJ'.includes(q.key));
  m.parts = [
    ...keep.map(q =>
      q.key === 'E'
        ? {
            ...q,
            name: '矮櫃一整排＋尾端圓弧收邊',
            dim: `${f1(b0 - CT.cap - t)} × 40 × ${D}，開放鞋架 ${f1(COAT.TW - T / 2)}＋3 格各 ${f1((b0 - CT.cap - t - COAT.TW + T / 2) / 3)}；收邊 ${CT.cap}`,
            text: `跟原版一樣兩個有底板的箱體、門兩兩對開，只是整排短 ${CT.cap}；安全帽格正下方的開放鞋架維持 ${f1(COAT.TW - T / 2)} 寬，它南邊那片立板正對安全帽格的南側板（上下同一條線；這片立板可切換奶油白或木紋，現在看的是${CT.div === 'wood' ? '木紋' : '奶油白'}），其餘三格平分、各 ${f1((b0 - CT.cap - t - COAT.TW + T / 2) / 3)}；尾端加一段 ${CT.cap} 寬的實心圓弧收邊（靠走道那個角 R${CT.cap}），木紋椅面跟著做圓角。總長還是 254.3。箱子裡的底板和活動層板都用木紋（鞋櫃裡的層板一律木紋）。門片照參考圖：奶油白平板、不裝把手（反彈器），不做黑色底條和透氣縫；圓角門的做法三種排法都一樣：一整片奶油白門板，開的那一邊上下兩個角倒 R${RD} 圓角，蓋在旁邊退進櫃身約 2 的木紋門前面約 7 cm，圓角缺口露出後面的木紋（先開白門才開得了那扇木紋門）；木紋門那一箱的上橫條正面也貼木紋。${
              {
                a: '現在看的是「白、白圓角、木」（由北到南）：中間那扇圓角朝南，最南那扇是木紋門。',
                b: '現在看的是「木、木、白圓角」（由北到南）：最南那扇白門圓角朝北，北邊兩扇是木紋門，兩扇木紋門中間的側板前緣貼木紋。',
                d: '現在看的是「抽屜、白圓角、木」（由北到南）：最北那一格改成上下兩個奶油白抽屜（面板各約 18 高、深 50），中間夾一條 2.2 高的木紋橫條，退在面板後面，高度對到左邊開放鞋架的層板；這條凹槽也是抽屜的手指扣手，所以抽屜不裝把手。這一格不放鞋。其餘跟「白、白圓角、木」一樣。',
                c: '現在看的是「木、白圓角、白」（由北到南）：北邊兩扇改成對開（最北的木紋門鉸鏈在北、中間的白門鉸鏈在南、圓角朝北），所以兩個箱體中間的隔板往南移到中間門和最南門之間，北邊變成一個約 67 寬的雙門箱體、南邊一個約 32 寬的單門箱體。',
              }[bm]
            }`,
          }
        : q,
    ),
    {
      key: 'H',
      name: '隔屏下段・斜放鞋櫃＋圓角端',
      dim: `${L} × ${yb} × ${2 * R}，門 ${f1(SJ - XC)} 和 ${f1(W1 - SJ)} 白門 ${f1(SJ + T / 2 + 7 - XC)} 寬（兩個角 R6）蓋過木紋門 7，西端朝玄關的角導圓 R${RC}`,
      box: [sx - R, 0, f, sx + R, yb, f + L],
      cam: [sx + 300, 110, 156],
      text: `不做抽屜。奶油白櫃身；${CT.scr === 'plain' ? '現在看的是「整片白門」：每格一片奶油白平板門，一路開到檯面下面，鉸鏈都在西邊（左門掛圓角起點的立板，右門掛中間立板）。' : '現在看的是「白圓角＋木紋」，門照穿鞋椅矮櫃那邊的做法：左邊一片奶油白平板門（鉸鏈在西邊），開的那一邊上下兩個角導圓 R6；右邊一片木紋門退進櫃體裡約 2 cm（鉸鏈也在西邊、鎖在中間立板上，被白門蓋住；東邊直接到外套櫃，不另外加側板），白門的圓角邊蓋在木紋門前面約 7 cm，圓角缺口露出後面的木紋。要先開白門才能開木紋門。'}都不裝把手，用反彈器。隔屏深 ${2 * R}：木紋門退進去 2 cm，所以斜板斜到 ${CT.tilt}°，放的是室內拖鞋。門上緣跟檯面之間留一條 ${DG} 高、退進去的奶油白板條。隔屏深 ${2 * R}，淨深 ${f1(2 * R - 2 * T)}。裡面兩層固定的木紋斜板（斜 ${CT.tilt}°，靠客廳那邊低、靠門那邊高，上下兩層間距 22），低的那端一條 7 高的擋條：鞋子鞋尖朝下斜著放進去，每層每格 2 雙，共 8 雙。照 24.5 號的鞋（外長約 ${SL}、鞋身高約 ${SH}）排的；高筒鞋、靴子放不進去。西端是平的側板，朝玄關那個角用圓弧彎板（R${RC}，到地，跟穿鞋椅末端同一種弧），朝客廳那邊是直角；圓角那 ${RC} cm 裡面空著，用一片立板跟左格隔開，左門的鉸鏈鎖在這片立板上。斜板怎麼固定在立板上請提供做法。`,
    },
    {
      key: 'I',
      name: '隔屏・木紋檯面',
      dim: `${L} × ${2 * R} × ${S}，頂離地 ${TOP}，西端朝玄關的角導圓`,
      box: [sx - R, yb, f, sx + R, TOP, f + L],
      cam: [sx + 260, 170, 156],
      text: `一片 ${S} cm 木紋平板，不開孔，西端朝玄關的角導圓 R${RC}；靠客廳那一邊照木條的位置切缺口。檯面頂離地 ${TOP}（衣櫃左門下緣 64.2，還有約 2 cm）。盆栽直接放在板子上，放西邊那一半，東邊 45 cm 是衣櫃左門掃過的範圍。`,
    },
    {
      key: 'J',
      name: '隔屏上段・扁木條（卡在檯面和頂板的缺口裡）',
      dim: `頂板 ${f1(LW + capE)} × ${2 * R} × ${S}（西端朝玄關的角導圓 R${RC}，頂 ${f1(capY + S)}），扁木條 ${ns} 支（${sw} × 1.8），間隔 ${f1(gap)}`,
      box: [sx - R, TOP, f, sx - R + 6, H, f + L],
      cam: [sx + 420, 150, 216],
      text: `木條朝玄關那一面、貼著木條立一片薄的木紋實心板（8 mm，站在檯面上，長 ${L}）：西端高 15、東端靠外套櫃高 35，上緣是一條 S 形弧線（兩端平、中間陡）。沒有下橫框和立框。檯面和頂板靠客廳那一邊，每支木條的位置各切一個缺口（ㄩ 形：寬同木條、深 1.8、整片板厚），${ns} 支扁木條（${sw} 寬、1.8 厚，平面朝玄關和客廳，間隔 ${f1(gap)}）下端卡在檯面的缺口、上端卡在頂板的缺口，跟板子的北邊齊平，從客廳那側橫著鎖螺絲進板子側邊（每端 2 支、先鑽孔，加膠）。木條下端坐在朝客廳的背板上。缺口照木條的寬度和間隔切，所以這兩個尺寸要先定下來。螺絲頭朝客廳，之後被沙發擋住。最上面一片 ${S} cm 木紋頂板蓋滿整個深度 ${2 * R}，西端朝玄關的角導圓、跟檯面一樣。頂板底離地 ${capY}：外套櫃左門的門頂在 212.8，開門時從頂板下面掃過（頂 ${f1(capY + S)}）。頂板東端多伸 ${capE} 壓在外套櫃頂上，墊 0.5 墊片從下面鎖住。`,
    },
  ];
  const pD = m.parts.find(q => q.key === 'D');
  if (pD)
    pD.text +=
      ' 試做版照參考圖：抽屜面板不裝把手；安全帽格頂板和南側板的轉角做成 R4 圓弧（彎板），抽屜面板那個角跟著倒圓；抽屜底下那片固定板（奶油白）往內退 3，正面看是一條同色的凹槽，手指從抽屜下緣勾著拉。';
  m.dims = m.dims
    .map(d => (/^木條＋橫桿/.test(d[3]) ? [...d.slice(0, 3), `木條 ${f1(capY + S - yb)}（頂板頂 ${f1(capY + S)}）`] : d))
    .filter(d => !/^(門 56|花槽|隔屏深)/.test(d[3]))
    .concat([
      [[sx + R, 0, f], [sx + R, 0, f + W1 - SJ], [14, 0, 0], `門 ${f1(W1 - SJ)}`],
      [[sx + R, 0, f + W1 - SJ], [sx + R, 0, f + W1 - XC], [14, 0, 0], `門 ${f1(SJ - XC)}`],
      [[sx + R, 0, f + W1 - XC], [sx + R, 0, f + L], [14, 0, 0], `圓角 ${RC}`],
      [[sx - R, TOP, f + L], [sx + R, TOP, f + L], [0, 8, 8], `隔屏深 ${2 * R}`],
      [[b0 - CT.cap, 0, f + 2], [b0, 0, f + 2], [0, 0, 12], `圓弧 ${CT.cap}`],
    ]);
  // around a set-back oak door only wood shows: that box's front top rail is wood too
  for (const o of g.children.filter(o => o.isMesh)) {
    const bb = new THREE.Box3().setFromObject(o);
    if (
      Math.abs(bb.max.y - 40) < 0.01 &&
      Math.abs(bb.min.y - (40 - T)) < 0.01 &&
      Math.abs(bb.max.z - zfr) < 0.01 &&
      bb.min.x > t - 0.01 &&
      { a: [0, 1], b: [1, 1], c: [1, 0], d: [0, 1] }[bm][(bb.min.x + bb.max.x) / 2 < xs ? 0 : 1]
    )
      o.material = oak;
  }
  // this page's own colours: cream and warm walnut, like the photos (the house tones stay as they are)
  const cream = house ? p : new THREE.MeshStandardMaterial({ color: new THREE.Color('#e1d9cc').convertSRGBToLinear(), roughness: 0.6 }), // in the house: the house's own materials, so the colour picker reaches them
    walnut = house ? oak : oak.clone();
  if (!house) {
    walnut.userData = {}; // a clone carries the tone record as plain data
    walnut.color = new THREE.Color('#9a8072').convertSRGBToLinear();
  }
  const shell2 = cream.clone();
  shell2.userData = {};
  if (cream.userData.tone0) shell2.color.copy(cream.userData.tone0); // starts from the untoned colour, so the colour picker finds it
  shell2.side = THREE.DoubleSide;
  const swap = mt =>
    mt && mt.userData.creamShell ? shell2 : mt === p ? cream : mt === oak || (mt && mt.map && mt.map === oak.map) ? walnut : mt;
  g.traverse(o => o.isMesh && !Array.isArray(o.material) && (o.material = swap(o.material)));
  for (const d of m.doors) d.mat = d.leaf.material; // the see-through switch puts this back
  for (const d of m.dims)
    d[4] = /^木條 /.test(d[3]) ? '4d' : /^(隔屏長|隔屏深|鞋櫃 42|抽屜|門 54|門 45|圓角)/.test(d[3]) ? '4e' : undefined; // dimensions hide with their piece
  grainUV(g);
  m.mode = ['b:' + bm, 's:' + CT.scr, 'v:' + CT.div];
  if (house) m.stuff.children.filter(o => o.userData.art).forEach(o => m.stuff.remove(o)); // in the house the two paintings are pieces of their own
  if (!house) coatTestFloor(m);
  return m;
}
// wood pieces made as plain boxes carry 0..1 texture coordinates: give them coordinates in cm, like TB, so the grain shows
function grainUV(root) {
  root.traverse(o => {
    if (!o.isMesh || Array.isArray(o.material) || !o.material.map || !o.geometry.attributes.uv || !o.geometry.attributes.normal) return;
    const p = o.geometry.attributes.position,
      n = o.geometry.attributes.normal,
      uv = o.geometry.attributes.uv;
    for (let i = 0; i < uv.count; i++) if (uv.getX(i) < -0.001 || uv.getX(i) > 1.001 || uv.getY(i) < -0.001 || uv.getY(i) > 1.001) return;
    for (let i = 0; i < p.count; i++) {
      const ax = Math.abs(n.getX(i)),
        ay = Math.abs(n.getY(i));
      if (ay > 0.5) uv.setXY(i, p.getX(i), p.getZ(i));
      else if (ax > 0.5) uv.setXY(i, p.getZ(i), p.getY(i));
      else uv.setXY(i, p.getX(i), p.getY(i));
    }
    uv.needsUpdate = true;
  });
}
// the house's own floors around the cabinet (wood, garage stone, the edge strip), cut to the detail's floor area
function coatTestFloor(m, name = /^系統櫃・外套櫃＋(穿鞋椅（掛畫版）|玄關隔屏)/, dz = 0) {
  // the house this cabinet stands in: the plan on screen if it has the piece, else 方案 4 or 3 (built now if need be), so 現況 gets the floor too
  const has = w => w && w.group && w.group.children.find(o => name.test(o.userData.name || ''));
  if (typeof world === 'undefined' || !world) return;
  const world0 = [world, worlds[4], worlds[3]].find(has) || [4, 3].map(v => (worlds[v] = worlds[v] || buildVersion(v))).find(has);
  if (!world0) return;
  const home = has(world0),
    line = world0.floorLine || DEF3.floor;
  world0.group.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().makeTranslation(0, 0, dz).multiply(home.matrixWorld.clone().invert()), // dz: this page's wall stands off the house piece's back
    half = m.span / 2 + 160,
    x0 = m.center[0] - half,
    x1 = m.center[0] + half,
    z0 = m.wallZ,
    z1 = m.wallZ + 420,
    planes = [
      new THREE.Plane(new THREE.Vector3(1, 0, 0), -x0),
      new THREE.Plane(new THREE.Vector3(-1, 0, 0), x1),
      new THREE.Plane(new THREE.Vector3(0, 0, 1), -z0),
      new THREE.Plane(new THREE.Vector3(0, 0, -1), z1),
    ];
  if (DV.renderer) DV.renderer.localClippingEnabled = true;
  const clipped = new Map(),
    clip = mt => {
      if (!clipped.has(mt)) clipped.set(mt, Object.assign(mt.clone(), { clippingPlanes: planes }));
      return clipped.get(mt);
    },
    shown = o => {
      for (let q = o; q && q !== world0.group; q = q.parent) if (!q.visible) return false;
      return true;
    };
  for (const o of world0.group.children) {
    if (!((o.isMesh && o.rotation.x === -Math.PI / 2) || o.userData.floorLine) || !shown(o)) continue;
    if (o.userData.floorLine && ![].concat(o.userData.floorLine).includes(line)) continue; // a plan not shown yet still has every outline switched on
    const c = o.clone(true);
    c.traverse(q => {
      if (q.isMesh) {
        q.material = Array.isArray(q.material) ? q.material.map(clip) : clip(q.material);
        q.receiveShadow = true;
        q.castShadow = false;
      }
    });
    c.matrixAutoUpdate = false;
    c.matrix.multiplyMatrices(inv, o.matrixWorld);
    m.group.add(c); // in the cabinet group, so the 'show things' switch leaves it on
  }
}
