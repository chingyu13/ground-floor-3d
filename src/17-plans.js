// ---------- 施工圖 (#plans): plan and elevations for the cabinet maker, drawn from the detail models, 1/30 on A3
const PLANS = ['tv_wall', 'divider', 'tool', 'coat'];
const PL = { s: 30, pad: 34, txt: 6.5, small: 5 }; // scale; margins, dimension text and label sizes in drawing cm
const plR = v => Math.round(v * 10) / 10;
const plSvg = (w, h, body, mm = true) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${plR(w)} ${plR(h)}" ${mm ? `style="width:${plR((w / PL.s) * 10)}mm;height:${plR((h / PL.s) * 10)}mm"` : ''}>${body}</svg>`;
const plLine = (x1, y1, x2, y2, cls = '') => `<line x1="${plR(x1)}" y1="${plR(y1)}" x2="${plR(x2)}" y2="${plR(y2)}" class="${cls}"/>`;
const plText = (x, y, t, cls = '', size = PL.txt, rot = 0) =>
  `<text x="${plR(x)}" y="${plR(y)}" font-size="${size}" class="${cls}"${rot ? ` transform="rotate(${rot} ${plR(x)} ${plR(y)})"` : ''}>${esc(t)}</text>`;
const plUniq = (vs, tol = 0.6) => vs.sort((a, b) => a - b).filter((v, i, a) => !i || v - a[i - 1] > tol);
// view: 'front' looks along -z (x to the right); 'left' stands at -x (z to the right); 'right' stands at +x
const plProj = view => b =>
  view === 'left'
    ? { x0: b.min.z, x1: b.max.z, z0: -b.max.x, z1: -b.min.x }
    : view === 'right'
      ? { x0: -b.max.z, x1: -b.min.z, z0: b.min.x, z1: b.max.x }
      : { x0: b.min.x, x1: b.max.x, z0: b.min.z, z1: b.max.z };
const plFacing = d => {
  const n = new THREE.Vector3(0, 0, 1).transformDirection(d.pv.matrixWorld);
  return n.x < -0.7 ? 'left' : n.x > 0.7 ? 'right' : 'front';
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
    if (!o.isMesh || o.isInstancedMesh || skip.has(o) || o.userData.latch || !/Box|Cylinder|Extrude/.test(o.geometry.type)) return;
    let own = null;
    for (let q = o; q && !own; q = q.parent) if (q.userData.owned) own = q;
    if (own) {
      own.userData.plBox ||= new THREE.Box3().setFromObject(own);
      return void owned.add(own);
    }
    b.setFromObject(o);
    b.getSize(v);
    if (Math.max(v.x, v.y) < 5) return; // hinges, latches, pins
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
function plElevation(m, mode, view = 'front', crop) {
  m.group.updateMatrixWorld(true);
  const pj = plProj(view);
  let sh = plShapes(m, mode, view);
  if (crop)
    sh = Object.assign(
      sh.filter(r => Math.min(r.x1, crop[1]) - Math.max(r.x0, crop[0]) > Math.min(20, (r.x1 - r.x0) / 2)),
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
  const x0 = Math.min(...sh.map(r => r.x0)),
    x1 = Math.max(...sh.map(r => r.x1)),
    y0 = Math.min(...sh.map(r => r.y0)),
    y1 = Math.max(...sh.map(r => r.y1)),
    P = PL.pad,
    W = x1 - x0 + 2 * P + 12,
    H = y1 - y0 + 2 * P + 10,
    X = x => x - x0 + P + 12,
    Y = y => y1 - y + P;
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
        s += plText(X(mx), Y((lo + hi) / 2) + PL.small / 2, `淨高 ${plR(clear)}`, 'clr', PL.small);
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
  }
  const by = Y(y0) + 12,
    rx = X(x1) + 12;
  s += plChain(xs, by, true, X, Y, Y(y0) + 2) + plChain([x0, x1], by + 13, true, X, Y, by);
  s += plChain(ys, rx, false, X, Y, X(x1) + 2) + plChain([y0, y1], rx + 13, false, X, Y, rx);
  return { svg: plSvg(W + 14, H + 14, s), w: x1 - x0, h: y1 - y0 };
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
function plPlan(img, keys, crop, scale) {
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
  const W = x1 - x0,
    H = z1 - z0;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${plR(x0)} ${plR(z0)} ${plR(W)} ${plR(H)}" class="plan" style="width:${plR((W / scale) * 10)}mm;height:${plR((H / scale) * 10)}mm">${s}</svg>`;
}
const PL_NOTES = [
  'D = 深度。固 = 固定層板（鎖死）；活 = 活動層板（層板粒，3.2 cm 一段可調）。抽 H = 抽屜側板高。淨高 = 兩片板之間的空間。',
  '門板圖的虛線：開門方向，尖端那一邊是鉸鏈。灰底是柚木色板件，白底是奶油白櫃體／門片。',
  '尺寸單位 cm，照平面圖換算；請現場丈量後依現場尺寸放樣，出正式施工圖給業主確認。',
];
function plSheet(no, total, title, body, scale) {
  const d = new Date();
  return `<section class="plsheet"><div class="plbody">${body}</div>
    <footer class="pltb"><div><b>工程名稱</b>一樓改造 一樓</div><div><b>圖名</b>${esc(title)}</div><div><b>比例</b>1/${scale}</div><div><b>單位</b>cm</div>
    <div><b>日期</b>${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}</div><div><b>圖號</b>${no} / ${total}</div>
    <ol class="plnotes">${PL_NOTES.map(t => `<li>${esc(t)}</li>`).join('')}</ol></footer></section>`;
}
function buildPlans() {
  const img = plPlanImage(),
    sheets = [];
  const list = PLANS.map((k, i) => {
    const b = plFoot(k);
    return `<li><b>${i + 1}</b> ${esc(DETAILS[k].title)}${b ? `　約 ${plR(Math.max(b.max.x - b.min.x, b.max.z - b.min.z))} × ${plR(Math.min(b.max.x - b.min.x, b.max.z - b.min.z))}` : ''}</li>`;
  }).join('');
  let html = plSheet(
    1,
    '…',
    '一樓平面配置（系統櫃位置）',
    `<figure class="plfig">${plPlan(img, PLANS, null, 50)}<figcaption>一樓平面配置 1/50（上方為北，牆面切在 120 cm 高）</figcaption></figure><ul class="pllist">${list}</ul>`,
    '50（平面）',
  );
  PLANS.forEach((k, i) => {
    const def = DETAILS[k],
      m = def.build(),
      b = plFoot(k),
      key = b ? plPlan(img, [k], [b.min.x - 120, b.max.x + 120, b.min.z - 120, b.max.z + 120], 100) : '',
      views = m.group.updateMatrixWorld(true) || ['front', ...['left', 'right'].filter(v => m.doors.some(d => plFacing(d) === v))];
    views.forEach((v, j) => {
      const us = m.doors.filter(d => plFacing(d) === v).map(d => plProj(v)(new THREE.Box3().setFromObject(d.leaf))),
        crop = j ? [Math.min(...us.map(b => b.x0)) - 1, Math.max(...us.map(b => b.x1)) + 1] : null, // a side view shows only the piece with those doors
        door = plElevation(m, 'door', v, crop),
        inn = plElevation(m, 'in', v, crop),
        side = j ? '（側面）' : '';
      sheets.push([
        `${i + 1}${views.length > 1 ? `-${j + 1}` : ''}　${def.title}${side}`,
        `<figure class="plkey">${key}<figcaption>位置 1/100</figcaption></figure>
       <figure class="plfig">${door.svg}<figcaption>${esc(def.short)}${side}－門板</figcaption></figure>
       <figure class="plfig">${inn.svg}<figcaption>${esc(def.short)}${side}－內配</figcaption></figure>`,
      ]);
    });
  });
  return (
    html.replace('1 / …', `1 / ${sheets.length + 1}`) +
    sheets.map(([t, body], i) => plSheet(i + 2, sheets.length + 1, t, body, 30)).join('')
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
