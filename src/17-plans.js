// ---------- 施工圖 (#plans): plan and elevations for the cabinet maker, drawn from the detail models, 1/30 on A3
const PLANS = ['tv_wall', 'divider', 'tool', 'coat'];
// sub-items the maker prices one by one (some are options): [letter, name, part keys, needs]
const PL_SUBS = {
  tv_wall: [
    ['a', '懸空矮櫃', ['E']],
    ['b', '高櫃（含展示格、頂箱）', ['A', 'B', 'C', 'D']],
  ],
  divider: [
    ['a', '矮櫃（下櫃＋柚木檯面）', ['A', 'B', 'C', 'F', 'G']],
    ['b', '展示格（階梯書架＋轉角格）', ['D', 'E'], '站在 2a 的檯面上，重量經 2a 的立板傳到地'],
  ],
  tool: [
    ['a', '左櫃（重機器下櫃＋工具牆）', ['E', 'F']],
    ['b', '右高櫃', ['A', 'B', 'C']],
    ['c', '橫桿（高櫃側面柚木層板 4 片）', ['G'], '鎖在 3b 朝客廳的側板上'],
  ],
  coat: [
    ['a', '外套櫃本體', ['A', 'B', 'C', 'G']],
    ['b', '安全帽格＋薄抽屜', ['D'], '用 4a 的側板，站在 4c 的柚木椅面上'],
    ['c', '坐凳（矮櫃一整排＋柚木椅面）', ['E', 'F']],
    ['d', '屏風（圓木柱＋上橫桿）', ['J'], '木柱插在 4e 花槽的下橫桿，上橫桿鎖在 4a'],
    ['e', '屏風下花圃＋鞋櫃', ['H', 'I'], '東端沒有側板，跟 4a 的鞋架連通'],
  ],
};
// orange on sheet 1: the owner wants the price first, then picks this maker or a ready-made piece (a string: only that part of the item)
const PL_ASK = { '2a': 1, '2b': 1, '3a': '門片（重機器下櫃門、工具牆直條門）', '3c': 1, '4a': 1, '4b': 1, '4c': 1, '4d': 1, '4e': 1 };
const plSubHtml = u =>
  PL_ASK[u.id] === 1
    ? `<span class="ask">${u.id} ${esc(u.name)}</span>`
    : `<span class="go">${u.id} ${esc(u.name)}</span>${PL_ASK[u.id] ? `<span class="ask">${u.id} 的${esc(PL_ASK[u.id])}</span>` : ''}`;
// the sub-items of one model: id, name, needs, its parts and their boxes, its doors
function plSubs(k, m) {
  const n = PLANS.indexOf(k) + 1,
    subs = (PL_SUBS[k] || [['', '', m.parts.map(p => p.key)]]).map(([l, name, keys, needs]) => ({
      id: `${n}${l}`,
      name,
      keys,
      needs,
      parts: [],
      doors: [],
    }));
  const of = key => subs.find(u => u.keys.includes(key)) || subs[0];
  for (const p of m.parts) of(p.key).parts.push(p);
  for (const d of m.doors) of([].concat(d.part)[0]).doors.push(d);
  for (const u of subs)
    u.boxes = u.parts.map(p => new THREE.Box3(new THREE.Vector3(...p.box.slice(0, 3)), new THREE.Vector3(...p.box.slice(3))));
  return subs.filter(u => u.parts.length);
}
const PL = { s: 30, pad: 34, txt: 6.5, small: 5 }; // scale; margins, dimension text and label sizes in drawing cm
const plR = v => Math.round(v * 10) / 10;
const plSvg = (w, h, body, mm = true) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${plR(w)} ${plR(h)}" ${mm ? `style="width:${plR((w / PL.s) * 10)}mm;height:${plR((h / PL.s) * 10)}mm"` : ''}>${body}</svg>`;
const plLine = (x1, y1, x2, y2, cls = '') => `<line x1="${plR(x1)}" y1="${plR(y1)}" x2="${plR(x2)}" y2="${plR(y2)}" class="${cls}"/>`;
const plText = (x, y, t, cls = '', size = PL.txt, rot = 0) =>
  `<text x="${plR(x)}" y="${plR(y)}" font-size="${size}" class="${cls}"${rot ? ` transform="rotate(${rot} ${plR(x)} ${plR(y)})"` : ''}>${esc(t)}</text>`;
const plUniq = (vs, tol = 0.6) => vs.sort((a, b) => a - b).filter((v, i, a) => !i || v - a[i - 1] > tol);
// view: 'front' looks along -z (x to the right); 'left' stands at -x (z to the right); 'right' stands at +x; 'back' stands at -z
const plProj = view => b =>
  view === 'left'
    ? { x0: b.min.z, x1: b.max.z, z0: -b.max.x, z1: -b.min.x }
    : view === 'right'
      ? { x0: -b.max.z, x1: -b.min.z, z0: b.min.x, z1: b.max.x }
      : view === 'back'
        ? { x0: -b.max.x, x1: -b.min.x, z0: -b.max.z, z1: -b.min.z }
        : { x0: b.min.x, x1: b.max.x, z0: b.min.z, z1: b.max.z };
const plFacing = d => {
  const n = new THREE.Vector3(0, 0, 1).transformDirection(d.pv.matrixWorld);
  return n.x < -0.7 ? 'left' : n.x > 0.7 ? 'right' : n.z < -0.7 ? 'back' : 'front';
};
// every box-like mesh of a detail model seen from one side (doors closed), farthest first
function plShapes(m, mode, view = 'front') {
  const pj = plProj(view);
  m.group.updateMatrixWorld(true);
  const skip = new Set(),
    doorOf = new Map(),
    out = [],
    owned = new Set(),
    b = new THREE.Box3(),
    v = new THREE.Vector3();
  m.stuff.traverse(o => skip.add(o));
  for (const d of m.doors) d.pv.traverse(o => (mode === 'in' && plFacing(d) === view ? skip.add(o) : doorOf.set(o, d)));
  m.group.traverse(o => {
    if (
      !o.isMesh ||
      o.isInstancedMesh ||
      skip.has(o) ||
      o.userData.latch ||
      o.userData.outlet ||
      o.userData.wallBox ||
      !/Box|Cylinder|Extrude/.test(o.geometry.type)
    )
      return;
    let own = null;
    for (let q = o; q && !own; q = q.parent) if (q.userData.owned) own = q;
    if (own) {
      own.userData.plBox ||= new THREE.Box3().setFromObject(own);
      return void owned.add(own);
    }
    b.setFromObject(o);
    b.getSize(v);
    if (Math.max(v.x, v.y) < 5) return; // hinges, latches, pins
    for (let q = o; q; q = q.parent) if (q.userData.stuff) return; // no display items
    const c = o.material.color || new THREE.Color(1, 1, 1),
      teak = c.r > c.g * 1.15 && c.g > c.b * 1.1;
    out.push({ ...pj(b), y0: b.min.y, y1: b.max.y, o, teak, cyl: /Cylinder/.test(o.geometry.type), door: doorOf.get(o) });
  });
  out.sort((a, c) => a.z1 - c.z1 || (c.x1 - c.x0) * (c.y1 - c.y0) - (a.x1 - a.x0) * (a.y1 - a.y0));
  out.owned = [...owned].map(q => ({
    ...pj(q.userData.plBox),
    y0: q.userData.plBox.min.y,
    y1: q.userData.plBox.max.y,
    name: q.userData.owned.split('（')[0],
  }));
  return out;
}
// a chain of dimensions along x (at drawing y) or along y (at drawing x)
function plChain(pts, at, horiz, X, Y, ext) {
  let s = '';
  pts = plUniq(pts.slice());
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    if (horiz) {
      s += plLine(X(p), at, X(p), ext, 'ext') + plLine(X(p) - 1.6, at + 1.6, X(p) + 1.6, at - 1.6, 'tick');
      if (i) {
        const seg = p - pts[i - 1],
          narrow = seg * 1 < PL.txt * 1.6;
        s += plText((X(p) + X(pts[i - 1])) / 2, at - 1.8 - (narrow && i % 2 ? PL.txt : 0), plR(seg), 'dim', narrow ? PL.small : PL.txt);
      }
    } else {
      s += plLine(ext, Y(p), at, Y(p), 'ext') + plLine(at - 1.6, Y(p) + 1.6, at + 1.6, Y(p) - 1.6, 'tick');
      if (i) {
        const seg = p - pts[i - 1],
          narrow = seg < PL.txt * 1.6;
        s += plText(
          at - 1.8 - (narrow && i % 2 ? PL.txt : 0),
          (Y(p) + Y(pts[i - 1])) / 2,
          plR(seg),
          'dim',
          narrow ? PL.small : PL.txt,
          -90,
        );
      }
    }
  }
  s += horiz ? plLine(X(pts[0]), at, X(pts.at(-1)), at, 'dl') : plLine(at, Y(pts[0]), at, Y(pts.at(-1)), 'dl');
  return s;
}
// one elevation: 'door' = the front as built (門板), 'in' = doors off (內配)
function plElevation(m, mode, view = 'front', crop, subs = []) {
  m.group.updateMatrixWorld(true);
  const pj = plProj(view);
  let sh = plShapes(m, mode, view);
  if (crop)
    sh = Object.assign(
      sh
        .filter(r => Math.min(r.x1, crop[1]) - Math.max(r.x0, crop[0]) > Math.min(20, (r.x1 - r.x0) / 2))
        .map(r => ({ ...r, x0: Math.max(r.x0, crop[0]), x1: Math.min(r.x1, crop[1]) })),
      { owned: sh.owned },
    ); // mostly inside
  if (mode === 'door') {
    const leaves = sh.filter(r => r.door && r.o === r.door.leaf);
    sh = Object.assign(
      sh.filter(
        r => r.door || !leaves.some(l => r.x0 >= l.x0 - 1 && r.x1 <= l.x1 + 1 && r.y0 >= l.y0 - 1 && r.y1 <= l.y1 + 1 && r.z0 < l.z0),
      ),
      { owned: sh.owned },
    ); // what stands behind a closed door is not seen
  }
  const own = (sh.owned || []).filter(b => !crop || (b.x1 > crop[0] && b.x0 < crop[1]));
  sh = sh.slice();
  const outBoxes = [];
  m.group.traverse(o => {
    if (!o.userData.outlet || PL_OUT_WALL.has(o.userData.outlet)) return;
    const b = new THREE.Box3().setFromObject(o);
    outBoxes.push({ ...pj(b), y0: b.min.y, y1: b.max.y, n: o.userData.outlet });
  }); // outlets beside the cabinet widen the margin; their boxes also keep 淨高 labels clear
  const textW = t => [...t].reduce((w, c) => w + (c.charCodeAt(0) > 255 ? 1 : 0.55), 0) * PL.small; // rough label width
  const x0 = Math.min(...sh.map(r => r.x0)),
    x1 = Math.max(...sh.map(r => r.x1)),
    y0 = Math.min(...sh.map(r => r.y0)),
    y1 = Math.max(...sh.map(r => r.y1)),
    P = PL.pad,
    outs = outBoxes.filter(r => r.x1 - r.x0 >= 3 && (!crop || (r.x1 > crop[0] - 30 && r.x0 < crop[1]))),
    L = Math.max(
      16,
      ...own.map(b => x0 - Math.max(b.x0, x0 - 30) + 4),
      ...outs.map(r => x0 - (r.x0 + r.x1) / 2 + 9),
      ...outBoxes
        .filter(r => view === 'front' && r.x1 - r.x0 < 3 && PL_OUT_SIDE[r.n] && r.x0 < x0 + 3)
        // side labels run left
        .map(r => x0 - r.x0 + 4 + textW(`插座 ${r.n}・離地 00（${PL_OUT_SIDE[r.n]}）`)),
    ), // left and top margins: room for what sticks out only
    T = Math.max(10, ...own.map(b => b.y1 - y1 + 10)),
    W = x1 - x0 + P + L,
    H = y1 - y0 + P + T + 10,
    X = x => x - x0 + L,
    Y = y => y1 - y + T;
  let s = `<rect x="0" y="0" width="${plR(W)}" height="${plR(H)}" class="bg"/>`;
  s += plLine(X(x0) - 15, Y(0), X(x1) + 15, Y(0), 'floor');
  for (const r of sh) {
    const cls = r.door && r.o === r.door.leaf ? 'leaf' : r.teak ? 'teak' : r.cyl ? 'cyl' : 'part';
    s += `<rect x="${plR(X(r.x0))}" y="${plR(Y(r.y1))}" width="${plR(r.x1 - r.x0)}" height="${plR(r.y1 - r.y0)}" class="${cls}"/>`;
  }
  for (const b of own) {
    const bx0 = Math.max(b.x0, x0 - 30),
      bx1 = Math.min(b.x1, x1 + 30);
    if (bx1 - bx0 < 1) continue;
    s += `<rect x="${plR(X(bx0))}" y="${plR(Y(b.y1))}" width="${plR(bx1 - bx0)}" height="${plR(b.y1 - b.y0)}" class="own"/>`;
    s += plText(X((bx0 + bx1) / 2), Y(b.y1) - 2, b.name, 'ownl', PL.small);
  }
  const xs = [x0, x1],
    ys = [y0, y1],
    inside = (a, b) => !crop || (a >= crop[0] - 1 && b <= crop[1] + 1);
  if (mode === 'door' && view !== 'front' && !crop) for (const r of sh) if (r.y1 - r.y0 > 60 && r.x1 - r.x0 > 20) xs.push(r.x0, r.x1); // depth steps
  if (mode === 'door') {
    for (const d of m.doors) {
      if (plFacing(d) !== view) continue;
      const bb = new THREE.Box3().setFromObject(d.leaf),
        b = { ...pj(bb), y0: bb.min.y, y1: bb.max.y },
        g = DT.gap / 2,
        [a, c, lo, hi] = [b.x0 - g, b.x1 + g, b.y0 - g, b.y1 + g];
      if (!inside(a, c)) continue;
      xs.push(a, c);
      ys.push(lo, hi);
      if (d.slide) s += plText(X((a + c) / 2), Y((lo + hi) / 2) + PL.small / 2, '抽', 'lbl', PL.small);
      else {
        const p = new THREE.Vector3().setFromMatrixPosition(d.pv.matrixWorld),
          hu = pj(new THREE.Box3(p, p)).x0,
          [hx, fx] = Math.abs(hu - b.x0) < Math.abs(hu - b.x1) ? [b.x0, b.x1] : [b.x1, b.x0],
          ym = (b.y0 + b.y1) / 2;
        s += `<polyline points="${plR(X(fx))},${plR(Y(b.y1))} ${plR(X(hx))},${plR(Y(ym))} ${plR(X(fx))},${plR(Y(b.y0))}" class="swing"/>`;
      }
      if (d.fixed) s += plText(X((a + c) / 2), Y(lo) - 4, '固定', 'lbl', PL.small);
    }
  } else {
    const vert = sh.filter(r => !r.cyl && r.x1 - r.x0 <= 2.6 && r.y1 - r.y0 >= 15 && r.z1 - r.z0 >= 10),
      hor = sh.filter(r => !r.cyl && r.y1 - r.y0 <= 5 && r.x1 - r.x0 >= 10 && r.z1 - r.z0 >= 10);
    const cuts = plUniq([x0, x1, ...vert.map(r => (r.x0 + r.x1) / 2)], 3);
    for (const c of cuts) if (c - x0 > 3 && x1 - c > 3) xs.push(c);
    for (let i = 1; i < cuts.length; i++) {
      const a = cuts[i - 1],
        c = cuts[i],
        mx = (a + c) / 2;
      if (c - a < 12) continue;
      const hs = hor.filter(r => r.x0 < mx && r.x1 > mx).sort((p, q) => p.y0 - q.y0);
      for (let k = 1; k < hs.length; k++) {
        const lo = hs[k - 1].y1,
          hi = hs[k].y0,
          clear = hi - lo;
        if (clear < 9) continue;
        const ob = outBoxes.find(r => r.x1 - r.x0 >= 3 && r.x0 > a && r.x1 < c && r.y0 > lo - 1 && r.y1 < hi); // an outlet's label owns the middle
        s += !ob
          ? plText(X(mx), Y((lo + hi) / 2) + PL.small / 2, `淨高 ${plR(clear)}`, 'clr', PL.small)
          : ob.x0 + ob.x1 < 2 * mx
            ? plText(X(c) - 2, Y(lo + 3), `淨高 ${plR(clear)}`, 'clr end', PL.small)
            : plText(X(a) + 2, Y(lo + 3), `淨高 ${plR(clear)}`, 'clr start', PL.small); // bottom corner away from the outlet
        if (k === hs.length - 1 || k === 1) {
          const dz = Math.max(...hs.slice(k - 1, k + 1).map(r => r.z1 - r.z0));
          if (k === hs.length - 1) s += plText(X(a) + 2.5, Y(hi) + PL.small + 1.5, `D${Math.round(dz)}`, 'dd', PL.small);
        }
      }
    }
    for (const r of hor) if (r.o.userData.shelf) s += plText(X(r.x1) - 3, Y(r.y1) - 1, r.o.userData.shelf, 'sh', PL.small - 0.5);
    for (const r of sh)
      if (r.cyl && r.x1 - r.x0 > 20 && r.y1 - r.y0 < 5) s += plText(X((r.x0 + r.x1) / 2), Y(r.y1) - 1.5, '衣桿', 'lbl', PL.small);
    for (const d of m.doors)
      if (d.slide && plFacing(d) === view) {
        const bb = new THREE.Box3().setFromObject(d.leaf),
          b = { ...pj(bb), y0: bb.min.y, y1: bb.max.y };
        if (!inside(b.x0, b.x1)) continue;
        s += `<rect x="${plR(X(b.x0))}" y="${plR(Y(b.y1))}" width="${plR(b.x1 - b.x0)}" height="${plR(b.y1 - b.y0)}" class="drawer"/>`;
        s += plText(X((b.x0 + b.x1) / 2), Y((b.y0 + b.y1) / 2) + PL.small / 2, `抽 H${plR(b.y1 - b.y0 - 3)}`, 'lbl', PL.small);
      }
    for (const r of hor) if (r.x1 - r.x0 > (x1 - x0) * 0.55 && ys.every(y => Math.abs(y - r.y1) > 5)) ys.push(r.y1); // main levels only
    if (view === 'front')
      for (const h of m.reach || []) {
        s += `<rect x="${plR(X(h.x) - 5)}" y="${plR(Y(h.y1))}" width="10" height="${plR(h.y1 - h.y0)}" class="reach"/>`;
        h.lines.forEach((t, k) => (s += plText(X(h.x) - 18, Y(h.y0 + 12) + k * (PL.small + 1.5), t, 'reachl', PL.small)));
      } // a reach-through cut in two side panels, seen edge-on
  }
  m.group.traverse(o => {
    if (!o.userData.outlet || PL_OUT_WALL.has(o.userData.outlet)) return;
    const bb = new THREE.Box3().setFromObject(o),
      r = pj(bb);
    const side = view === 'front' && r.x1 - r.x0 < 3 && PL_OUT_SIDE[o.userData.outlet];
    if ((r.x1 - r.x0 < 3 && !side) || !inside(r.x0, r.x1)) return; // edge-on in this view
    if (side) [r.x0, r.x1] = [(r.x0 + r.x1) / 2 - 1.5, (r.x0 + r.x1) / 2 + 1.5]; // on a side panel: a thin mark at its edge
    const cx = X((r.x0 + r.x1) / 2);
    s += `<rect x="${plR(X(r.x0))}" y="${plR(Y(bb.max.y))}" width="${plR(r.x1 - r.x0)}" height="${plR(bb.max.y - bb.min.y)}" class="outd"/>`;
    const n = `插座 ${o.userData.outlet}`,
      h = `離地 ${plR(bb.min.y)}`;
    if (side && r.x1 > x1 - 3)
      [`${n}・${h}（${side}）`, ...(PL_OUT_FEED[o.userData.outlet] || [])].forEach(
        (t, j) => (s += plText(X(r.x0) - 1.5, Y(bb.min.y) + 4 + (j + 1) * (PL.small + 1.5), t, 'outl2 halo end', PL.small)),
      ); // right end: label runs back over the cabinet, under the mark
    else if (side)
      s += plText(X(r.x0) - 1.5, Y(bb.max.y) - 2, `${n}・${h}（${side}）`, 'outl2 halo end', PL.small); // label clear of the cabinet
    else if (r.x1 <= x0 || r.x0 >= x1)
      s += plText(cx, Y(bb.max.y) - 2, n, 'outl2 halo', PL.small) + plText(cx, Y(bb.min.y) + PL.small + 1, h, 'outl2 halo', PL.small); // outside the cabinet: narrow, two lines
    else s += plText(cx, Y(bb.max.y) - 2, `${n}・${h}`, 'outl2 halo', PL.small);
  }); // owner's outlets, numbered as on the 插座 sheet
  if (view === 'front')
    m.group.traverse(o => {
      if (!o.userData.wallBox) return;
      const bb = new THREE.Box3().setFromObject(o),
        r = pj(bb),
        cx = X((r.x0 + r.x1) / 2);
      if (!inside(r.x0, r.x1)) return;
      s += `<rect x="${plR(X(r.x0))}" y="${plR(Y(bb.max.y))}" width="${plR(r.x1 - r.x0)}" height="${plR(bb.max.y - bb.min.y)}" class="wbox"/>`;
      const [t, up] = o.userData.wallBox;
      s += plText(cx, up ? Y(bb.max.y) - 2 : Y(bb.min.y) + PL.small + 1, `${t}・離地 ${plR(bb.min.y)}`, 'wboxl halo', PL.small);
    }); // boxes already in the wall behind the cabinet: where the electrician's wires start
  for (const k of m.noKick || []) {
    if (mode === 'door' && view === 'front') continue; // the living-room plinth strip runs on there as a trim
    const r = pj(k.box),
      yt = k.box.max.y;
    if (!inside(r.x0, r.x1)) continue;
    s += `<rect x="${plR(X(r.x0))}" y="${plR(Y(yt))}" width="${plR(r.x1 - r.x0)}" height="${plR(yt)}" class="reach"/>`;
    k.lines.forEach(
      (t, j) => (s += plText(X((r.x0 + r.x1) / 2), Y(yt) - 2 - (k.lines.length - 1 - j) * (PL.small + 1.5), t, 'reachl halo', PL.small)),
    );
  } // a bay standing on the floor with no plinth
  for (const u of subs) {
    const fd = u.doors.map(plFacing);
    if (fd.length && !fd.includes(view)) continue; // drawn where its doors face
    let rs = u.boxes.map(b => ({ ...pj(b), y0: b.min.y, y1: b.max.y })).filter(r => fd.length || r.x1 - r.x0 >= (r.z1 - r.z0) * 0.6); // no doors: not edge-on
    if (crop)
      rs = rs
        .filter(r => Math.min(r.x1, crop[1]) - Math.max(r.x0, crop[0]) > 2)
        .map(r => ({ ...r, x0: Math.max(r.x0, crop[0]), x1: Math.min(r.x1, crop[1]) }));
    if (!rs.length) continue;
    const U = {
      x0: Math.min(...rs.map(r => r.x0)),
      x1: Math.max(...rs.map(r => r.x1)),
      y0: Math.min(...rs.map(r => r.y0)),
      y1: Math.max(...rs.map(r => r.y1)),
    };
    if (rs.reduce((n, r) => n + (r.x1 - r.x0) * (r.y1 - r.y0), 0) > (U.x1 - U.x0) * (U.y1 - U.y0) * 0.97) rs = [U]; // one rectangle when the parts fill it
    for (const r of rs)
      s += `<rect x="${plR(X(r.x0) + 0.8)}" y="${plR(Y(r.y1) + 0.8)}" width="${plR(r.x1 - r.x0 - 1.6)}" height="${plR(r.y1 - r.y0 - 1.6)}" class="sub"/>`;
    const t = rs.reduce((a, r) => (r.y1 > a.y1 + 1 || (Math.abs(r.y1 - a.y1) <= 1 && r.x0 < a.x0) ? r : a)),
      w = Math.min(14, t.x1 - t.x0 - 2);
    s += `<rect x="${plR(X(t.x0) + 1.5)}" y="${plR(Y(t.y1) + 1.5)}" width="${plR(w)}" height="9" rx="1.5" class="subt"/>`;
    s += plText(X(t.x0) + 1.5 + w / 2, Y(t.y1) + 8.4, u.id, 'subn', 7);
  }
  const by = Y(y0) + 12,
    rx = X(x1) + 12,
    inCrop = r => !crop || Math.min(r.x1, crop[1]) - Math.max(r.x0, crop[0]) > 2,
    subB = u => u.boxes.map(pj).filter(inCrop),
    allB = (m.plSubs || []).flatMap(subB), // dimensions measure the cabinet pieces only, not outlets or things beside them
    bodyB = (m.plSubs || []).filter(u => !PL_EXTRA.includes(u.id)).flatMap(subB),
    ext = (bs, a, b) => (bs.length ? [Math.max(x0, Math.min(...bs.map(r => r.x0))), Math.min(x1, Math.max(...bs.map(r => r.x1)))] : [a, b]),
    [ax0, ax1] = ext(allB, x0, x1),
    [bx0, bx1] = ext(bodyB, ax0, ax1),
    split = bx0 - ax0 > 1 || ax1 - bx1 > 1, // an add-on (3c) sticks out past the cabinet: cabinet total and overall total apart
    dxs = [ax0, ...xs.filter(x => x > ax0 + 0.5 && x < ax1 - 0.5), ax1];
  s += plChain(dxs, by, true, X, Y, Y(y0) + 2) + plChain(split ? [ax0, bx0, bx1, ax1] : [ax0, ax1], by + 13, true, X, Y, by);
  if (split) {
    s += plChain([ax0, ax1], by + 26, true, X, Y, by + 13);
    s +=
      plText(X(ax0) - 9, by + 13 + PL.small / 2, '櫃子', 'lbl', PL.small) +
      plText(X(ax0) - 9, by + 26 + PL.small / 2, `含 ${PL_EXTRA.join('、')}`, 'lbl', PL.small);
  }
  s += plChain(ys, rx, false, X, Y, X(x1) + 2) + plChain([y0, y1], rx + 13, false, X, Y, rx);
  return { svg: plSvg(W + 14, Y(y0) + 32 + (split ? 15 : 0), s), w: ax1 - ax0, bw: bx1 - bx0, h: y1 - y0, mm: ((W + 14) / PL.s) * 10 }; // bottom cut just under the dimension chains, so the caption sits close
}
// the cabinet in its room, like the detail page: 'shut' (front left, things on), 'empty' (open, front right, things off), 'full' (open, front, things on)
const PL_SHOTS = {
  shut: { dir: [-0.6, 0.3, 1], d: 1, w: 1100, cap: '門關起來' },
  empty: { dir: [0.62, 0.12, 0.8], d: 1, w: 1100, cap: '門全開（不放東西）' },
  full: { dir: [0, 0.08, 1], d: 1, w: 1500, cap: '門全開（放東西的樣子）' },
};
function plShot(def, mode) {
  const V = PL_SHOTS[mode],
    open = mode !== 'shut',
    things = mode !== 'empty',
    m = def.build(),
    sc = new THREE.Scene(),
    sun = new THREE.DirectionalLight(0xfff6e8, 0.75),
    fill = new THREE.DirectionalLight(0xffffff, 0.3);
  sc.background = new THREE.Color(0xffffff);
  sc.add(new THREE.HemisphereLight(0xffffff, 0xb9b2a6, 0.7), sun, fill, m.group);
  if (things && m.stuff) sc.add(m.stuff);
  for (const d of m.doors)
    if (open && !d.fixed) {
      if (d.slide) {
        d.pv.position.z = d.z0 + d.slide;
        for (const q of d.mid || []) q.position.z = d.midZ + d.slide / 2;
      } else d.pv.rotation.y = -d.s * Math.min(DT.open, d.max || 9);
    }
  const drop = [];
  m.group.traverse(o => {
    if (!things && o.userData.stuff) drop.push(o);
    else if (o.isMesh) o.castShadow = o.receiveShadow = true;
  });
  for (const o of drop) o.removeFromParent();
  if (m.stuff)
    m.stuff.traverse(o => {
      if (o.isMesh) o.castShadow = true;
    });
  sc.updateMatrixWorld(true);
  const bb = new THREE.Box3(); // the cabinet itself frames the picture, not the walls or the things on it
  m.group.traverse(o => {
    if (o.isMesh && o.geometry.type !== 'PlaneGeometry' && !o.userData.stuff && !o.userData.owned) bb.expandByObject(o);
  });
  const c = bb.getCenter(new THREE.Vector3()),
    r = bb.getSize(new THREE.Vector3()).length() / 2,
    [cx] = m.center || [c.x],
    half = (m.span || r * 2) / 2 + 160,
    wz = m.wallZ ?? -17.6;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(half * 2, 420), mat(tones.floor, { roughness: 0.85 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(cx, 0, 210 + wz);
  floor.receiveShadow = true;
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(half * 2, 300), mat('#ece8df', { roughness: 0.9 }));
  wall.position.set(cx, 150, wz);
  wall.receiveShadow = true;
  if (!m.noFloor) sc.add(floor);
  if (!m.noBackWall) sc.add(wall);
  sun.position.set(c.x - 150, 420, c.z + 520);
  sun.target.position.copy(c);
  sc.add(sun.target);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -r * 2, right: r * 2, top: r * 2, bottom: -r * 2, near: 50, far: 2000 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 1;
  fill.position.set(c.x + 300, 150, c.z + 300);
  const w = V.w,
    h = 1000,
    cam = new THREE.PerspectiveCamera(32, w / h, 5, 8000),
    S = bb.getSize(new THREE.Vector3()),
    dir = new THREE.Vector3(...V.dir).normalize(),
    corners = [0, 1, 2, 3, 4, 5, 6, 7].map(
      i => new THREE.Vector3(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z),
    ),
    fits = d => {
      cam.position.copy(c).addScaledVector(dir, d);
      cam.lookAt(c);
      cam.updateMatrixWorld();
      return corners.every(p => {
        const q = p.clone().project(cam);
        return Math.abs(q.x) < 0.9 && Math.abs(q.y) < 0.88;
      });
    };
  let lo = S.length() / 2,
    hi = lo * 8; // closest distance where every corner of the cabinet stays in the frame
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2;
    if (fits(mid)) hi = mid;
    else lo = mid;
  }
  fits(hi * V.d);
  const sz = renderer.getSize(new THREE.Vector2()),
    pr = renderer.getPixelRatio();
  renderer.setPixelRatio(1);
  renderer.setSize(w, h, false);
  renderer.render(sc, cam);
  const url = renderer.domElement.toDataURL('image/jpeg', 0.9);
  renderer.setPixelRatio(pr);
  renderer.setSize(sz.x, sz.y, false);
  render();
  return url;
}
// two eye-level pictures of the whole room for sheet 1: from the front door, and from the living room's south-east corner
function plOverview() {
  const cut = document.getElementById('tgCut'),
    front = document.getElementById('tgFront'),
    was = [cut.checked, front.checked];
  cut.checked = false;
  front.checked = true;
  applyToggles();
  const D = world.size.d,
    w = 1200,
    h = 1000,
    sz = renderer.getSize(new THREE.Vector2()),
    pr = renderer.getPixelRatio();
  renderer.setPixelRatio(1);
  renderer.setSize(w, h, false);
  const V = EYE_VIEWS(D),
    urls = [V.front, V.inside].map(({ pos: p, tgt: t }) => {
      const cam = new THREE.PerspectiveCamera(64, w / h, 5, 20000);
      cam.position.set(...p);
      cam.lookAt(...t);
      renderer.render(scene, cam);
      return renderer.domElement.toDataURL('image/jpeg', 0.88);
    });
  renderer.setPixelRatio(pr);
  renderer.setSize(sz.x, sz.y, false);
  [cut.checked, front.checked] = was;
  applyToggles();
  render();
  return urls;
}
// top view of the house in 方案 3 with the walls cut at 1.2 m: one picture shared by every sheet
function plPlanImage() {
  const cut = document.getElementById('tgCut'),
    was = cut.checked;
  if (!was) {
    cut.checked = true;
    applyToggles();
  }
  const bb = new THREE.Box3().setFromObject(world.group);
  const pad = 30,
    x0 = Math.max(bb.min.x, -260) - pad,
    x1 = Math.min(bb.max.x, 260) + pad,
    z0 = Math.max(bb.min.z, -420) - pad,
    z1 = Math.min(bb.max.z, 760) + pad,
    k = 2.2,
    cam = new THREE.OrthographicCamera((x0 - x1) / 2, (x1 - x0) / 2, (z1 - z0) / 2, (z0 - z1) / 2, 10, 4000);
  cam.position.set((x0 + x1) / 2, 1500, (z0 + z1) / 2);
  cam.up.set(0, 0, -1);
  cam.lookAt((x0 + x1) / 2, 0, (z0 + z1) / 2);
  const sz = renderer.getSize(new THREE.Vector2()),
    pr = renderer.getPixelRatio();
  renderer.setPixelRatio(1);
  renderer.setSize(Math.round((x1 - x0) * k), Math.round((z1 - z0) * k), false);
  renderer.render(scene, cam);
  const url = renderer.domElement.toDataURL('image/jpeg', 0.88);
  renderer.setPixelRatio(pr);
  renderer.setSize(sz.x, sz.y, false);
  if (!was) {
    cut.checked = false;
    applyToggles();
  }
  render();
  return { url, x0, x1, z0, z1 };
}
// the pieces of a detail page as they stand in the house (shown ones only), footprint in x/z
function plFoot(key) {
  const b = new THREE.Box3();
  for (const o of world.group.children)
    if (o.visible && o.userData.state !== 'hidden' && DETAILS[key].match.test(o.userData.name || '')) b.expandByObject(o);
  return b.isEmpty() ? null : b;
}
function plPlan(img, keys, crop, scale, outs = []) {
  const [x0, x1, z0, z1] = crop || [img.x0, img.x1, img.z0, img.z1];
  let s = `<image href="${img.url}" x="${plR(img.x0)}" y="${plR(img.z0)}" width="${plR(img.x1 - img.x0)}" height="${plR(img.z1 - img.z0)}" class="pimg"/>`;
  keys.forEach(k => {
    const b = plFoot(k);
    if (!b) return;
    const w = b.max.x - b.min.x,
      d = b.max.z - b.min.z,
      n = PLANS.indexOf(k) + 1;
    s += `<rect x="${plR(b.min.x)}" y="${plR(b.min.z)}" width="${plR(w)}" height="${plR(d)}" class="foot"/>`;
    s += plLine(b.min.x, b.min.z, b.max.x, b.max.z, 'footx') + plLine(b.max.x, b.min.z, b.min.x, b.max.z, 'footx');
    s += `<circle cx="${plR((b.min.x + b.max.x) / 2)}" cy="${plR((b.min.z + b.max.z) / 2)}" r="9" class="numc"/>`;
    s += plText((b.min.x + b.max.x) / 2, (b.min.z + b.max.z) / 2 + 4, n, 'num', 12);
  });
  outs.forEach(o => {
    const p = o.position,
      n = (o.userData.name.match(/插座 (\d+)/) || [])[1],
      dx = p.x < 0 ? 16 : -16;
    s += `<rect x="${plR(p.x - 5)}" y="${plR(p.z - 6)}" width="10" height="12" class="outl"/>` + plText(p.x + dx, p.z + 6, n, 'outn', 18);
  });
  const W = x1 - x0,
    H = z1 - z0;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${plR(x0)} ${plR(z0)} ${plR(W)} ${plR(H)}" class="plan" style="width:${plR((W / scale) * 10)}mm;height:${plR((H / scale) * 10)}mm">${s}</svg>`;
}
const PL_OUT_SIDE = { 9: '在側板上，朝南', 8: '在側板上，朝南', 11: '在側板上，朝南', 10: '在北側板上' }; // outlets seen edge-on in the front elevations
const PL_OUT_WALL = new Set(['3']); // on the bare wall, not cabinet work: left off the elevations
const PL_OUT_FEED = { 10: ['電線從這側靠牆進來，接牆上的插座 4'] };
const PL_OUTLETS = [
  ['1', '東牆，電子鐘旁', '約 210', '不受影響'],
  ['2', '東牆，插座 6 正對面（有定時器）', '115', '不受影響'],
  [
    '3',
    '西牆',
    '115',
    '圖上畫的是原位置（2026-12-09 實量：北緣離北牆 370），在電視牆高櫃左下那格的後面。不移（屋主 2026-12-09）：高櫃背板對著它開檢修口，這個出線盒給插座 9（含吊扇開關）、11、12 接線。電視、聲霸的電源接懸空矮櫃裡的插座 7',
  ],
  [
    '4',
    '西牆',
    '115',
    '2026-12-09 實量：北緣離北牆 234.5，在隔間櫃北邊約 17 cm，沒有被櫃子蓋住，不用移（之前以為會被蓋住）。插座 10、13～15 的線從這個插座拉',
  ],
  ['5', '西牆（北緣在插座 4 北緣往北 163.5）', '115', '不受影響'],
  ['6', '西牆', '115', '不受影響（電視牆南端外面）'],
  [
    '7',
    '懸空矮櫃第 2 格背板上（新增）',
    '30',
    '插座做在系統櫃裡面：裝在第 2 格（由左數）背板內側、左右置中，插座盒在背板上，背板不挖洞露出牆。牆上原位置留出線盒，線經背板後面的通道接到背板上的插座盒。電視、聲霸、機上盒、數據機、掃地機器人充電座、監視器主機用（接延長線）。橫式面板 12 × 7',
  ],
  [
    '16',
    '懸空矮櫃第 3 格背板上（新增）',
    '30',
    '做法同插座 7，裝在第 3 格（由左數）背板內側，在第 3 格左右置中，高度同插座 7。數據機、網路交換器、監視器主機用。橫式面板 12 × 7',
  ],
  [
    '8',
    '懸空矮櫃南側板（新增）',
    '30',
    '不在西牆上：裝在懸空矮櫃南側板外面，橫式面板（寬 12 × 高 7），前後置中（中心離牆約 16.5），面板朝南；插座盒裝在第 1 格裡面，線從背板後面的通道接牆上的出線盒；側板對插座開孔。門 1 開到 120° 不會撞到插頭',
  ],
  [
    '9',
    '柚木展示格第 3 格側板的角落（新增，含吊扇開關）',
    '145',
    '柚木展示格由上往下第 3 格，裝在靠高櫃那片側板上、面板朝南，位置在靠牆、靠上面層板的角落（中心離牆約 7.5，上緣離上面層板約 3），從正面不顯眼。兩個黑色小模組並排：一個吊扇開關＋一個插座（含框約 7 × 4.8）。牆上原插座 3 的面板本來就有吊扇開關，被高櫃擋住，所以移到這裡；線從高櫃後面牆上的原出線盒穿過高櫃側板過來，插座盒做在高櫃裡面',
  ],
  [
    '10',
    '隔間櫃轉角格（新增）',
    '91',
    '轉角格最下面那格，裝在電視牆高櫃北側板上、靠牆角（明裝插座盒，橫式面板 12 × 7，中心離牆約 9.5），從辦公室用。水電從插座 4（西牆、下緣 115，在隔間櫃北邊約 17 cm）拉兩～三條線過來，沿牆走、藏在柚木立板後面，從轉角出來接到側板上；幾條線、北側板要裝幾個插座，請施工方確認',
  ],
  [
    '11',
    '電視牆展示格下櫃南側板（新增）',
    '53',
    '檯面上方，橫式面板（寬 12 × 高 7），前後置中（中心離牆約 16.5），面板朝南；插座盒裝在下櫃裡面，線從下櫃後面的通道接牆上的出線盒；側板對插座開孔',
  ],
  [
    '12',
    '柚木展示格最下面那格背板（新增）',
    '91',
    '柚木展示格由上往下第 4 格（最下面，放鹽燈）：黑色兩孔小插座一個（嵌入式單插座模組，直式，含框約 3 × 4.8），裝在柚木背板上、離高櫃側板約 8；插座盒在背板後面，線從展示格下櫃後面的通道往上拉；背板以實際模組尺寸開孔',
  ],
  [
    '13',
    '隔間櫃書架第 2 排最下面那格（新增）',
    '約 110',
    '備用（檯燈、充電）。單孔小插座（業主指定的嵌入式單孔接地模組，型號如 WNF1101H，直式，含框約 3 × 4.8；顏色依序選咖啡色＞灰＞黑＞牙色），裝在這一格西側的柚木立板上、靠辦公室側（中心離板緣約 6），面板朝東。線從插座 4 來，走 120 高層板底面的線槽（見「櫃子要開的孔」）',
  ],
  ['14', '隔間櫃書架第 3 排最下面那格（新增）', '約 110', '做法同插座 13，裝在這一格西側的立板上。備用（檯燈、充電）'],
  [
    '15',
    '隔間櫃 3 階上面的立板（新增）',
    '189',
    '給 Wi-Fi 機用（放在 3 階頂上，不放櫃子裡）。模組同插座 13，裝在 4 階那排東側立板高出 3 階的那一段，面板朝東；電線和網路線從 120 高的線槽沿這片立板往上',
  ],
];
const PL_HOLES = {
  get tv_wall() {
    return [
      '1a 懸空矮櫃：背板離牆 4 cm（側板、底板做到牆，後面是走線散熱通道）。分四格（三片固定隔板），中間兩扇門對開。第 2、3 格放機器：各格中心底板開鋁通風百葉約 30 × 10（冷空氣從下面進）；背板最上面各開一個穿線孔約 8 × 4（下緣離地 38.5，中心離中間隔板 10）。熱氣主要從中間兩扇鏤空門出去，一部分經穿線孔進通道、從檯面的散熱片出去。檯面後緣對著通道挖一條長方形槽約 100 × 3（離牆 0.5～3.5，以中間隔板為中心），左右各蓋一片有孔的鋁散熱片（各約 47 × 3），中間留約 6 cm 空隙不蓋：電視和聲霸的線從空隙下到通道，再從第 2、3 格背板上面的穿線孔進櫃子，機器的線也走這兩個孔（檯面不另開穿線孔）。三片隔板靠背板的角落各開穿線缺口約 5 × 5（離地 20～25），數據機和交換器放第 3 格，線由業主自己拉。插座 7、16 各裝在第 2、3 格背板內側（每格左右置中、下緣離地 30，在機器上方）（插座盒做在背板上，背板不開大洞）；南側板外面對插座 8 開孔，插座盒裝在第 1 格裡面（下緣離地 30、中心離牆約 16.5，橫式面板），線走背板後面的通道。第 2 格底板靠後緣、插座 7 旁開小線孔約 3 × 2.5，充電座的線從這裡下到地上。' +
        tvFrontText(),
      '1b 展示格下櫃：背板一樣離牆 4 cm；左側板靠牆那段開孔約 3 × 10 接矮櫃的通道；數據機搬走後，背板的散熱縫和展示格層板後緣的縫都取消；高櫃左側板（朝展示格那面，含柚木側板）在由上往下第 3 格對插座 9 開孔（兩個黑色小模組並排，含框約 7 × 4.8：吊扇開關＋插座；下緣離地約 145、中心離牆約 7.5，在靠牆靠上的角落），插座盒做在高櫃裡面，線接高櫃後面牆上原插座 3 的出線盒；最下面那格的柚木背板對插座 12 開孔（黑色兩孔小插座一個，含框約 3 × 4.8，下緣離地約 91）；下櫃南側板在檯面上方對插座 11 開孔，插座盒裝在下櫃裡面（下緣離地 53、中心離牆約 16.5，橫式面板）。',
      '弱電穿線缺口（屋主 2026-12-09：只留洞，線業主自己拉）：牆上的弱電出線盒（光纖、電視線）在原插座 3 正下方、離地 30，2026-12-09 實量在高櫃左下那格的後面（中心離高櫃左側板外面約 9，面板邊緣離側板約 1.2，請現場對位置）。①高櫃背板對著出線盒和原插座 3 開檢修口約 16 × 12（中心離地 30）。②從懸空矮櫃到高櫃，每一片立著的板子靠背板的角落都開一個穿線缺口約 5 × 5、離地 20～25、同一高度對齊：懸空矮櫃三片隔板、矮櫃和展示格下櫃之間的側板、展示格下櫃和高櫃之間的兩片側板、高櫃中立板、高櫃右側板（朝隔間櫃）。往左：光纖、電視線拉到懸空矮櫃第 3 格的數據機。往右：電話、傳真（影印機）、Wi-Fi 機的線穿到隔間櫃轉角格。踢腳台裡面不用再留空腔。',
    ];
  }, // the door front follows setTvFront
  divider: [
    '轉角格最下面那格：西端柚木立板靠客廳那一端，在插座高度（約 91～98）留一個小缺口讓插座 10 的線通過（線從隔間櫃北邊的插座 4 沿牆過來）。',
    '書架走線（插座 13、14、15 和 Wi-Fi 機的網路線）：120 高那片層板（轉角格到第 3 排）底面、離辦公室側板緣約 1 cm，銑一條約 1.2 × 1.2 的線槽，用同色柚木條蓋住；經過的每片立板在線槽位置鑽 ø2 穿線孔（網路線水晶頭要過得去）。4 階那一排的東側立板，靠辦公室側板緣由 120 往上到 190 也銑同樣的線槽。三個單孔插座以實際模組尺寸在立板上開孔（立板 2.6 cm 厚，模組深度請施工方確認，不夠就用明裝薄型盒）。',
    '電話、傳真、Wi-Fi 機的線（接電視牆高櫃右側板的穿線缺口，離地 20～25）：④轉角下櫃朝電視牆高櫃那一面（西端）在同一位置開 5 × 5 缺口，線進到轉角下櫃裡面；⑤轉角下櫃底板靠西牆、靠辦公室側鑽 ø3 孔，線下到踢腳台；朝辦公室那一面的踢腳板靠西牆處開 3 × 3 缺口，電話線和傳真線從這裡出來，貼西牆牆腳或隔間櫃踢腳板走壓條；⑥Wi-Fi 機那條線往上：轉角下櫃的頂板（87 那片）靠西牆、靠辦公室側鑽 ø2 孔，線進到轉角格最下面那格，接 120 高的線槽。',
  ],
  tool: ['3a 重機器下櫃四扇門上段各一組透氣百葉（位置見門板圖）。'],
  coat: ['4c 矮櫃門上面兩條透氣縫（位置見門板圖）。'],
};
// sub-items that hang outside the cabinet body: dimensioned apart from the cabinet's own total
const PL_EXTRA = ['3c'];
// spec rows left off 規格表 2: structure already in 施工重點, or too fine for a quote
const PL_SPEC_SKIP = ['高櫃主體中立板', '東端', '轉角下櫃', '隔屏西端', '固定方式'];
// 施工重點: only what the drawings can't show (the detail pages on the site keep the long notes)
const PL_BUILD = {
  common: [
    '板材：櫃體、層板、門片 18 mm，背板 8 mm（例外寫在各座）。',
    '鉸鏈：用規格表上的品牌，角度和數量照貴公司標準做法。',
    '把手：只有外套櫃中段兩扇大門、工具高櫃的抽屜（和旁邊固定板）有柚木把手，其他門都用反彈器。',
    '活動層板用層板粒，可以調高低。',
    '圖上的物品、植物、電視、舊櫃子都不在施工範圍。',
    '尺寸是照平面圖換算的：請現場丈量，出正式施工圖給業主確認後再下料。',
  ],
  tv_wall: [
    '高櫃 253 比板材 244 長：分成高櫃主體（8～219）和頂箱（219～253），接縫藏在 219 那條門縫。',
    '懸空矮櫃離地 18（掃地機器人進得去），用吊碼鎖進西牆（磚牆）。',
    '柚木展示格朝電視那側沒有側板：層板用隱藏鐵件鎖進牆，不能只靠背板。',
    '高櫃中立板從櫃底做到 120，87 和 120 兩片固定層板放文件（較重）。',
    '懸空矮櫃和展示格下櫃的背板離牆 4 cm，側板和底板做到牆，後面圍成一條走線散熱通道（開孔見「櫃子要開的孔」那頁）。',
    '電視掛牆，不靠櫃子；牆上不另外做電視插座，電視的電源線和 HDMI 從檯面後緣的空隙下到通道，接懸空矮櫃裡的插座 7。',
  ],
  divider: [
    '262 比板材 244 長：下櫃拆 4 個箱體，檯面兩片（145.3＋117.3），接縫都壓在書架立板正下方。',
    '書架是柚木色 25 mm 厚板，每支立板正下方都有下櫃的側板或中立板，重量一路傳到地，所以門寬不完全一樣。',
    '轉角下櫃：正面是固定板、不開門；跟門 1 那格之間的兩片側板挖開口（圖上虛線框），從門 1 伸手拿。',
    '固定：書架最西邊的立板鎖進西牆（磚牆）；轉角格層板下面用隱藏 L 鐵件鎖在電視牆高櫃側板上，所以電視牆要先裝好。',
    '東端摺疊椅那格（圖上紅框）沒有踢腳台：底板直接放在地上（用墊片調水平），側門到地。其他格都站在 8 cm 黑色踢腳台上；朝客廳那面的黑色踢腳在這一段是一片飾板，看起來整排連續。',
    '書架兩面開放、沒有背板：請確認左右方向夠不夠穩，不夠的話提出加隱藏鐵件的做法。',
  ],
  tool: [
    '重機器下櫃沒有底板，側板直接站在磁磚上（地面要平），活動層板用 25 mm 厚板。左格活動隔板插在檯面下 3 條鋁 U 槽裡，只是分隔、不承重。',
    '高櫃下段沒有底板，北面開口給舊實木鞋櫃推進去。上面的重量靠中間立板、正面那片落地固定板（要鎖進橫板，不是貼皮）和牆上兩支 L 型鐵件（圖上有畫）：這是設計判斷，請廠商確認。',
    '高櫃 253 分下段（0～108.5）和上段箱體（108.5～253），接縫在 108.5。',
    '工具牆的門兩片各約 20 公斤（貼直條），每片至少 5 個鉸鏈，請確認不會下垂。',
    '工具牆北端側板鎖進實牆；南端側板站在窗戶前面，下端鎖在重機器下櫃上，上端怎麼固定請現場確認。',
    '工具牆承重：固定層板每小格 20 公斤以內，活動層板每片 15 公斤以內。',
  ],
  coat: [
    '外套櫃一個箱體（離地 3～213）做到頂，兩端加 12 mm 見光封板；掛衣桿兩支，中心離地 171。',
    '不鎖牆：外套櫃、安全帽格、矮櫃用連接螺絲鎖成一排，隔屏東端也鎖在外套櫃上，靠 L 形站穩。請確認夠不夠，不夠的話提出不鑽牆的做法。東牆有一根白色凸條（約 9 寬、凸 4），櫃背要避開。',
    '安裝順序：外套櫃 → 矮櫃和安全帽格 → 隔屏（裝好鎖上之前先暫時撐住）。',
    '隔屏：16 支圓木柱插進上下橫桿；上橫桿東端從外套櫃裡面鎖，頂上加一片 L 形鐵片。',
    '花槽：304 不鏽鋼接水盤（四角焊接、焊道打磨），花槽木頭內側先上防水漆；盆栽連濕土約 30 公斤。',
  ],
};
const PL_NOTES = [
  'D = 深度。固 = 固定層板（鎖死）；活 = 活動層板（層板粒，3.2 cm 一段可調）。抽 H = 抽屜側板高。淨高 = 兩片板之間的空間。',
  '門板圖的虛線：開門方向，尖端那一邊是鉸鏈。灰底是柚木色板件，白底是奶油白櫃體／門片。',
  '尺寸單位 cm，照平面圖換算；請現場丈量後依現場尺寸放樣，出正式施工圖給業主確認。',
];
function plSheet(no, total, title, body, scale) {
  const d = new Date();
  return `<section class="plsheet"><div class="plbody">${body}</div>
    <footer class="pltb"><div><b>工程名稱</b>1F 系統櫃</div><div><b>圖名</b>${esc(title)}</div><div><b>比例</b>1/${scale}</div><div><b>單位</b>cm</div>
    <div><b>日期</b>${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}</div><div><b>圖號</b>${no} / ${total}</div>
    <ol class="plnotes">${PL_NOTES.map(t => `<li>${esc(t)}</li>`).join('')}</ol></footer></section>`;
}
function buildPlans() {
  const img = plPlanImage(),
    sheets = [],
    models = [];
  const built = PLANS.map(k => {
      const m = DETAILS[k].build();
      m.plSubs = plSubs(k, m);
      return [k, m, m.plSubs];
    }),
    subLine = subs => subs.map(plSubHtml).join('');
  const sz = []; // overall width × depth of each cabinet, as the elevations measure it
  built.forEach(([k, m, subs], i) => {
    const def = DETAILS[k],
      b = plFoot(k),
      key = b ? plPlan(img, [k], [b.min.x - 120, b.max.x + 120, b.min.z - 120, b.max.z + 120], 100) : '',
      views = m.group.updateMatrixWorld(true) || ['front', ...['left', 'right', 'back'].filter(v => m.doors.some(d => plFacing(d) === v))];
    const fig = (e, cap) => ({
      html: `<figure class="plfig">${e.svg}<figcaption>${esc(cap)}</figcaption></figure>`,
      mm: Math.max(e.mm, cap.length * 4.6) + 10,
    });
    const groups = views.map((v, j) => {
      const us = m.doors.filter(d => plFacing(d) === v).map(d => plProj(v)(new THREE.Box3().setFromObject(d.leaf))),
        crop = j ? [Math.min(...us.map(b => b.x0)) - 1, Math.max(...us.map(b => b.x1)) + 1] : null, // a side view shows only the piece with those doors
        door = plElevation(m, 'door', v, crop, subs),
        inn = plElevation(m, 'in', v, crop),
        lab = j ? { left: '左側面', right: '右側面', back: '背面・朝辦公室' }[v] : '',
        side = lab ? `${lab}－` : '';
      if (!j) sz[i] = [door.bw, door.w];
      return Object.assign([fig(door, `${side}門板`), fig(inn, `${side}內配`)], { lab });
    });
    const xr = plElevation(m, 'door', 'right', null, subs);
    sz[i].splice(1, 0, xr.w);
    groups[0].push(fig({ ...xr, svg: xr.svg.replace('<svg ', '<svg class="xray" ') }, '側視（從右側看，透視）')); // boards drawn see-through
    const pages = []; // drawings side by side, a new sheet when the row is full
    for (const g of groups) {
      const w = g.reduce((n, f) => n + f.mm, 0),
        last = pages.at(-1);
      if (last && last.w + w <= 395) {
        last.figs.push(...g);
        last.w += w;
        if (g.lab) last.labs.push(g.lab);
      } else pages.push({ figs: [...g], w, labs: g.lab ? [g.lab] : [] });
    }
    const li = subs.flatMap(u => {
      const a = PL_ASK[u.id];
      return a === 1
        ? [`<li class="ask"><b>${u.id}</b>${esc(u.name)}</li>`]
        : [`<li class="go"><b>${u.id}</b>${esc(u.name)}</li>`, ...(a ? [`<li class="ask"><b></b>${u.id} 的${esc(a)}</li>`] : [])];
    });
    const top = `<div class="plrow top"><div class="plleft"><figure class="plkey">${key}<figcaption>位置 1/100</figcaption></figure>
       <div class="plsubs"><h4>分項（圖上紅色虛線）</h4><p><span class="go">紅字</span>確定要做；<span class="ask">橘黃字</span>先問價</p><ul>${li.join('')}</ul></div></div>
       ${Object.keys(PL_SHOTS)
         .map(k => `<figure class="pl3d"><img src="${plShot(def, k)}" alt=""><figcaption>${PL_SHOTS[k].cap}</figcaption></figure>`)
         .join('')}</div>`;
    pages.forEach((p, q) =>
      sheets.push([
        30,
        `${i + 1}${pages.length > 1 ? `-${q + 1}` : ''}　${def.title}${q ? `（${p.labs.join('、')}）` : ''}`,
        `${q ? '' : top}<div class="plrow">${p.figs.map(f => f.html).join('')}</div>`,
      ]),
    );
    models.push([k, def, m, subs]);
  });
  const list = built
    .map(
      ([k, , subs], i) =>
        `<li><b>${i + 1}</b> ${esc(DETAILS[k].title)}<span class="sz">約 ${plR(sz[i][0])} × ${plR(sz[i][1])}${sz[i][2] - sz[i][0] > 1 ? `（加側面柚木層板，總長 ${plR(sz[i][2])}）` : ''}</span><small>${subLine(subs)}</small></li>`,
    )
    .join('');
  const fb = PLANS.map(plFoot).filter(Boolean),
    zc = [img.x0, img.x1, Math.min(...fb.map(b => b.min.z)) - 90, Math.max(...fb.map(b => b.max.z)) + 25]; // only the rooms with cabinets
  const html = plSheet(
    1,
    '…',
    '一樓平面配置（系統櫃位置）',
    `<figure class="plfig plmain"><h1 class="pltitle">1F 系統櫃詢價</h1>${plPlan(img, PLANS, zc, 40)}<figcaption>一樓平面配置 1/40（上方為北，牆面切在 120 cm 高）</figcaption></figure>
     <div class="plside"><div><p class="plintro">總共 4 座系統櫃，預計做其中 3～4 座。每座下面的分項：<span class="go">紅字</span>是確定要做的；<span class="ask">橘黃字</span>是想先了解價錢，再決定請貴公司施作，或是買相似的現成品。每一項分開報價（3a 的門片也跟櫃體分開報），下面有附上項目表，謝謝！</p><ul class="pllist">${list}</ul></div><div class="plovs">${plOverview()
       .map(
         (u, q) => `<figure class="plov"><img src="${u}" alt=""><figcaption>${q ? '從客廳東南角看' : '站在大門口看'}</figcaption></figure>`,
       )
       .join('')}</div></div>`,
    '40（平面）',
  );
  const li = a => a.map(t => `<li>${esc(t)}</li>`).join(''),
    row = ([k, v, h]) =>
      `<tr><th>${esc(k)}</th><td>${v ? esc(v) : '<b class="tbd">待定：＿＿＿＿＿＿</b>'}</td><td>${esc(h || '')}</td></tr>`,
    count = ds => {
      const hinged = ds.filter(d => !d.slide && !d.fixed);
      return [
        ['門片', `${hinged.length} 扇`],
        ['抽屜', `${ds.filter(d => d.slide).length} 個`],
        ['鉸鏈', `${ds.reduce((n, d) => n + (d.hinges || 0), 0)} 個`],
        ['反彈器', `${ds.reduce((n, d) => n + (d.latches ? d.latches.length : 0), 0)} 個`],
      ];
    },
    size = u => {
      const b = u.boxes.reduce((a, c) => a.union(c), new THREE.Box3()),
        v = b.getSize(new THREE.Vector3());
      return `${plR(Math.max(v.x, v.z))} × ${plR(v.y)} × ${plR(Math.min(v.x, v.z))}`;
    };
  // 分項報價表: every sub-item priced on its own line, so the owner can leave the options out
  sheets.push([
    '—',
    '分項報價表、報價單要記載',
    `<div class="pltext"><h3>分項報價表</h3><p>有些項目業主還沒決定要不要做：請每一項分開報價（每項含它自己的板材、門片、五金、安裝）。某一項不做時，旁邊那項要補的側板或收邊，請寫在「不做時要補」那一欄並另外報價。</p>
     <table class="pltab sub"><tr><th>編號</th><th>項目</th><th>包含</th><th>約 寬 × 高 × 深</th><th>門／抽屜</th><th>跟別項的關係</th><th>報價（廠商填）</th><th>不做時要補（廠商填）</th></tr>
     ${models
       .flatMap(([, d, , subs], i) => [
         `<tr class="grp"><th colspan="8">${i + 1}　${esc(d.title)}</th></tr>`,
         ...subs.map(u => {
           const c = count(u.doors);
           const ask = PL_ASK[u.id];
           return `<tr><th>${u.id}</th><td>${esc(u.name)}${ask ? `<small class="ask">${ask === 1 ? '先問價，再決定做不做' : `${esc(ask)}先問價，請分開報`}</small>` : ''}</td><td>${u.parts.map(p => esc(p.name)).join('<br>')}</td><td>${size(u)}</td><td>${c[0][1]}／${c[1][1]}</td><td>${esc(u.needs || '可以單獨做')}</td><td></td><td></td></tr>`;
         }),
       ])
       .join('')}</table>
     <h3>報價單要記載</h3><ol>${li(['照「分項報價表」每一項（1a、1b…）分開報價，再加總；業主可能只做其中幾項。', ...QUOTE_NOTES])}</ol></div>`,
  ]);
  // 規格表: what the quote and the signed drawing must name
  sheets.push([
    '—',
    '規格表（板材、五金、尺寸和個別規格）',
    `<div class="pltext"><h3>共同規格（四座都一樣）</h3><table class="pltab">${COMMON_SPEC.map(row).join('')}</table>
     <h3>各座尺寸和個別規格</h3><table class="pltab"><tr><th></th>${models.map(([, d], i) => `<th>${i + 1}　${esc(d.short)}</th>`).join('')}</tr>
     ${[...new Set(models.flatMap(([, d, m]) => (m.facts || d.facts).map(x => x[0])))].map(f => `<tr><th>${esc(f)}</th>${models.map(([, d, m]) => `<td>${esc(((m.facts || d.facts).find(x => x[0] === f) || [])[1] || '—')}</td>`).join('')}</tr>`).join('')}
     ${[0, 1].map(q => `<tr><th>${count([])[q][0]}</th>${models.map(([, , m]) => `<td>${count(m.doors)[q][1]}</td>`).join('')}</tr>`).join('')}
     <tr><th>個別規格</th>${models
       .map(
         ([, d]) =>
           `<td class="l">${(d.spec || [])
             .filter(([k]) => !PL_SPEC_SKIP.includes(k))
             .map(([k, v, h]) => `<p><b>${esc(k)}</b>　${v ? esc(v) : '<b class="tbd">待定</b>'}${h ? `<small>${esc(h)}</small>` : ''}</p>`)
             .join('')}</td>`,
       )
       .join('')}</tr></table>
     </div>`,
  ]);
  // 插座位置: plan and the outlet table
  const outs = world.group.children.filter(o => o.userData.outlet && o.visible);
  sheets.push([
    '50（平面）',
    '插座位置',
    `<figure class="plfig">${plPlan(img, PLANS, null, 50, outs)}<figcaption>藍色方塊＝插座（編號見右表）</figcaption></figure>
     <div class="pltext half"><h3>插座（插座盒、配線和移位由水電做，不在系統櫃報價內；裝在櫃子上的插座，櫃子要配合開孔）</h3>
     <table class="pltab" style="font-size:10pt;line-height:1.35"><tr><th>#</th><th style="width:46mm">位置</th><th>下緣離地</th><th>跟櫃子的關係</th></tr>${PL_OUTLETS.map(r => `<tr>${r.map((c, i) => `<td class="${i === 3 ? 'l' : ''}">${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>`,
  ]);
  // 開孔: every hole the maker has to cut, own sheet (the outlet table fills the one above)
  sheets.push([
    '—',
    '櫃子要開的孔（線孔、散熱孔、插座孔）',
    `<div class="pltext cols build">${models.map(([k, d], i) => `<h3>${i + 1}　${esc(d.title)}</h3><ul>${li(PL_HOLES[k] || [])}</ul>`).join('')}
     <h3>燈</h3><ul><li>沒有燈條、線燈，櫃子不用預留線路和開關。</li></ul></div>`,
  ]);
  // 施工重點: one sheet, only what the drawings can't show
  sheets.push([
    '—',
    '施工重點（圖上看不出來的）',
    `<div class="pltext cols build"><h3>四座共通</h3><ul>${li(PL_BUILD.common)}</ul>${models.map(([k, d], i) => `<h3>${i + 1}　${esc(d.title)}</h3><ul>${li(PL_BUILD[k] || [])}</ul>`).join('')}</div>`,
  ]);
  return (
    html.replace('1 / …', `1 / ${sheets.length + 1}`) +
    sheets.map(([sc, t, body], i) => plSheet(i + 2, sheets.length + 1, t, body, sc)).join('')
  );
}
function openPlans() {
  let el = document.getElementById('plans');
  if (!el) {
    el = document.createElement('div');
    el.id = 'plans';
    document.body.append(el);
  }
  el.innerHTML = `<div class="plbar"><button type="button" id="plBack">← 回到全屋</button><button type="button" id="plPrint">列印／存成 PDF（A3 橫式）</button></div>${buildPlans()}`;
  el.hidden = false;
  document.body.classList.add('plans-on');
  document.getElementById('plBack').onclick = () => (location.hash = '');
  document.getElementById('plPrint').onclick = () => print();
  document.title = '系統櫃施工圖・一樓改造';
}
function closePlans() {
  const el = document.getElementById('plans');
  if (!el || el.hidden) return;
  el.hidden = true;
  document.body.classList.remove('plans-on');
  document.title = '一樓改造平面圖';
}
function routePlans() {
  if (location.hash === '#plans' && world) openPlans();
  else closePlans();
}
addEventListener('hashchange', routePlans);
