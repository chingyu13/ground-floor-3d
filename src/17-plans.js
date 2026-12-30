// ---------- 施工圖 (#plans): plan and elevations for the cabinet maker, drawn from the detail models, 1/30 on A3
const PLANS = ['tv_wall', 'divider', 'tool', 'coat'],
  PL_BOUGHT = ['coat']; // ordered from a ready-made seller (owner 2026-12-14): left out unless ?only= names it
// ?only=divider,coat in the address: sheets for those cabinets only (their numbers stay the same)
const PL_ONLY = (new URLSearchParams(location.search).get('only') || '').split(',').filter(k => PLANS.includes(k)),
  PL_SHOW = PL_ONLY.length ? PLANS.filter(k => PL_ONLY.includes(k)) : PLANS.filter(k => !PL_BOUGHT.includes(k)),
  PL_ALL = !PL_ONLY.length,
  plNo = k => PLANS.indexOf(k) + 1;
// on 方案 4 the TV sheet draws the second version (#tv_ver2)
const plTv2 = () => typeof current !== 'undefined' && current === 4,
  plDef = k => (k === 'tv_wall' && plTv2() ? Object.assign(Object.create(DETAILS.tv_ver2), { title: DETAILS.tv_wall.title }) : DETAILS[k]);
const PL_NAME = { tv_wall: '電視櫃', divider: '隔間櫃', tool: '工具櫃', coat: '外套櫃' }; // short name in the top left corner of each cabinet sheet
// sub-items the maker prices one by one (some are options): [letter, name, part keys, needs]
const PL_SUBS = {
  tv_wall: [
    ['a', '懸空矮櫃', ['E']],
    ['b', '高櫃（含展示格、頂箱）', ['A', 'B', 'C', 'D']],
  ],
  divider: [
    ['a', '矮櫃（下櫃＋木紋檯面）', ['A', 'B', 'C', 'F', 'G']],
    ['b', '展示格（階梯書架＋轉角格）', ['D', 'E'], '站在 2a 的檯面上，重量經 2a 的立板傳到地'],
  ],
  tool: [
    ['a', '左櫃（重機器下櫃＋工具牆）', ['E', 'F']],
    ['b', '右高櫃', ['A', 'B', 'C']],
    ['c', '展示格（高櫃朝客廳那面，內縮）', ['G'], '嵌在 3b 上段裡，背板就是 3b 的側板'],
  ],
  coat: [
    ['a', '外套櫃本體', ['A', 'B', 'C', 'G']],
    ['b', '安全帽格＋薄抽屜', ['D'], '用 4a 的側板，站在 4c 的木紋椅面上'],
    ['c', '坐凳（矮櫃一整排＋木紋椅面）', ['E', 'F']],
    ['d', '屏風（木條格柵＋上橫桿）', ['J'], '木條接在 4e 花槽的下橫桿，上橫桿鎖在 4a'],
    ['e', '屏風下花圃＋鞋櫃', ['H', 'I'], '東端沒有側板，跟 4a 的鞋架連通'],
  ],
};
// orange on sheet 1: the owner wants the price first, then picks this maker or a ready-made piece (a string: only that part of the item)
// what drives each sub-item's price, written on the quote table
const PL_SUBSPEC = {
  '1a': [
    '暖白櫃體 18 mm，懸空（底離地 18），鎖在磚牆上',
    '木紋檯面 3 cm 厚 × 219 長',
    '門 4 扇，反彈器；中間兩扇是散熱門（開槽或格柵），外面兩扇做成同一種樣式',
    '背板和側板開插座孔 3 處',
  ],
  '1b': [
    '暖白櫃體 18 mm，主體＋頂箱，連踢腳總高 253',
    '門 8 扇，反彈器 10 個（高過 120 的 2 扇上下各裝 1 個）；較高的門 3 個鉸鏈（照門板圖）',
    '木紋色開放展示格 4 格',
    '背板往前退 3 cm 留線槽（側板做到牆）；背板開弱電檢修口 28 × 12 一處、插座孔 4 處',
    '展示格靠高櫃的側板穿線孔 1 處（網路線）',
    '插座走線：從離地 114～122 的出線盒經背板後面的線槽到吊扇開關 9、插座 10、12、15 和展示格下櫃的插座 11',
  ],
  '2a': [
    '暖白櫃體 18 mm，朝客廳的前緣封胡桃木邊',
    '木紋檯面 18 mm，下面一片胡桃木頂板 18 mm（板不夠長要接時，接縫放在書架立板正下方）',
    '木紋格柵門 5 扇＋固定格柵板 1 片（門連格柵厚 18 mm）',
    '東端側門 1 扇，木紋面',
    '朝辦公室一片 18 mm 木紋背板，分三片，做到地板',
    '走線缺口見隔間櫃那一頁',
  ],
  '2b': ['木紋色 18 mm 板，深 36', '開放格，沒有門、沒有背板，兩面見光'],
  '3a': [
    '克拉米色櫃體 18 mm；下櫃深 50，上面工具牆深 33',
    '下櫃 4 扇門，落地、沒有底板；右格一片可拿掉的厚層板（25 mm，後緣開ㄩ形缺口 2.2 × 12.3）；左右格中間各一片靠背板的固定立板，深 30／15',
    '木紋檯面',
    '工具牆：背板蓋住後面的鐵窗；左邊兩排開放細格（核桃木，每格淨寬 20.8、深 20，每排三格），右邊三格各 4 片層板：從上往下第 2 片固定，其他活動',
    '工具牆的門：核桃木平板長門 3 片，各約 43 × 167，每片 4 個鉸鏈；左右兩片切斜邊、中間 SFJB 把手，不用反彈器（下櫃 4 扇門用）',
  ],
  '3b': [
    '克拉米色櫃體 18 mm，深 85（比一般深），分三段',
    '門 5 扇，反彈器',
    '抽屜 1 個；抽屜和旁邊假門板各裝 1 支木質把手（業主自備）',
    '下段右格留空，放業主的舊鞋櫃（不做）',
  ],
  '3c': [
    '核桃木 18 mm，淨寬 79.6 × 淨高 140.9 × 深 18，縮進高櫃、不凸出來',
    '橫板 2 片錯開、短立板 2 片，背板同色，沒有格柵',
    '線燈業主自備，裝電池',
  ],
  '4a': [
    '暖白櫃體 18 mm，高 213，不到天花板',
    '大門 2 扇，木紋直把手，每扇 3 個鉸鏈',
    '下段開放鞋架：木紋層板 3 層',
    '掛衣桿 2 支、木紋帽架 1 片',
    '兩端各加一片 12 mm 見光側封板',
  ],
  '4b': ['暖白 18 mm 開放格', '薄抽屜 1 個，小把手'],
  '4c': ['暖白櫃體 18 mm', '木紋椅面 4 cm 厚 × 148 × 60（要坐人）', '門 3 扇，反彈器，門上有透氣縫', '每格一片活動層板'],
  '4d': ['木紋色板材裁條 16 支：1.8 × 4 × 151', '上下橫桿各 1 支，長 112'],
  '4e': [
    '木紋色 18 mm；落地板件用防潮材質',
    '木紋立體直條門 2 扇；花槽前板和朝客廳的背板也貼直條',
    '花槽內 304 不鏽鋼接水盤（約 106 × 18 × 15）',
  ],
};
const PL_ASK = { '2a': 1, '2b': 1, '4a': 1, '4b': 1, '4c': 1, '4d': 1, '4e': 1 };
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
  if (mode === 'in') m.group.traverse(o => o.userData.plFace === view && o.traverse(c => skip.add(c))); // a fixed front panel hides the inside like a door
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
      if (own.userData.decor) return; // decorations are not the vendor's business
      own.userData.plBox ||= new THREE.Box3().setFromObject(own);
      return void owned.add(own);
    }
    b.setFromObject(o);
    b.getSize(v);
    if (Math.max(v.x, v.y) < 5) return; // hinges, latches, pins
    for (let q = o; q; q = q.parent) if (q.userData.stuff) return; // no display items
    const c = o.material.color || new THREE.Color(1, 1, 1),
      teak = o.material.userData?.wood || (c.r > c.g * 1.15 && c.g > c.b * 1.1);
    out.push({ ...pj(b), y0: b.min.y, y1: b.max.y, o, teak, cyl: /Cylinder/.test(o.geometry.type), door: doorOf.get(o) });
  });
  out.sort((a, c) => a.z1 - c.z1 || (c.x1 - c.x0) * (c.y1 - c.y0) - (a.x1 - a.x0) * (a.y1 - a.y0));
  out.owned = [...owned].map(q => ({
    ...pj(q.userData.plBox),
    y0: q.userData.plBox.min.y,
    y1: q.userData.plBox.max.y,
    name: q.userData.plName || q.userData.owned.split('（')[0],
    fill: !!q.userData.plName,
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
function plElevation(m, mode, view = 'front', crop, subs = [], xray) {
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
  const nb = xray && m.notch,
    nr =
      nb &&
      pj(new THREE.Box3(new THREE.Vector3(nb.x0, nb.y0, nb.z0), new THREE.Vector3(nb.x1, nb.y1, nb.z1)).applyMatrix4(m.group.matrixWorld)),
    nt = nb && { ...nr, y0: nb.y0, y1: nb.y1, t: `穿線缺口 ${plR(nr.x1 - nr.x0)} × ${plR(nb.y1 - nb.y0)}・離地 ${nb.y0}～${nb.y1}` };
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
      nt ? textW(nt.t) + 4 - (nt.x0 - x0) : 0, // the notch label runs left
      ...outBoxes
        .filter(r => view === 'front' && r.x1 - r.x0 < 3 && PL_OUT_SIDE[r.n] && r.x0 < x0 + 3)
        // side labels run left
        .map(r => x0 - r.x0 + 4 + textW(`${plOutName(r.n)}・離地 00（${PL_OUT_SIDE[r.n]}）`)),
    ), // left and top margins: room for what sticks out only
    T = Math.max(10, ...own.map(b => b.y1 - y1 + 10)),
    W = x1 - x0 + P + L,
    H = y1 - y0 + P + T + 10,
    X = x => x - x0 + L,
    Y = y => y1 - y + T;
  let s = `<rect x="0" y="0" width="${plR(W)}" height="${plR(H)}" class="bg"/>`;
  s += plLine(X(x0) - 15, Y(0), X(x1) + 15, Y(0), 'floor');
  for (const r of sh) {
    const cls = r.door && r.o === r.door.leaf ? (r.teak ? 'leaf teak' : 'leaf') : r.teak ? 'teak' : r.cyl ? 'cyl' : 'part';
    s += `<rect x="${plR(X(r.x0))}" y="${plR(Y(r.y1))}" width="${plR(r.x1 - r.x0)}" height="${plR(r.y1 - r.y0)}" class="${cls}"/>`;
  }
  for (const b of own) {
    const bx0 = Math.max(b.x0, x0 - 30),
      bx1 = Math.min(b.x1, x1 + 30);
    if (bx1 - bx0 < 1) continue;
    s += `<rect x="${plR(X(bx0))}" y="${plR(Y(b.y1))}" width="${plR(bx1 - bx0)}" height="${plR(b.y1 - b.y0)}" class="own"/>`;
    if (b.fill) {
      const cs = [...b.name],
        pitch = (b.y1 - b.y0) / (cs.length + 1),
        fs = Math.min(pitch * 0.8, (bx1 - bx0) * 0.7, 7);
      cs.forEach((c, k) => (s += plText(X((bx0 + bx1) / 2), Y(b.y1) + pitch * (k + 1) + fs * 0.35, c, 'ownl halo', fs)));
    } // a reserved space: its name runs down the whole box
    else s += plText(X((bx0 + bx1) / 2), Y(b.y1) - 2, b.name, 'ownl', PL.small);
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
        if (d.scoop) {
          // the top edge dips toward the seam: flat by the hinge, a smooth run down, then flat at the lower height
          const { dip, flat, run } = TV_SCOOP,
            sg = Math.sign(fx - hx),
            cv = [...Array(13)].map((_, i) => [hx + sg * (flat + (run * i) / 12), b.y1 - (dip * (1 - Math.cos((Math.PI * i) / 12))) / 2]),
            pts = [[hx + sg * flat, b.y1], ...cv, [fx, b.y1 - dip]].map(([u, v]) => `${plR(X(u))},${plR(Y(v))}`).join(' ');
          s += `<polygon points="${pts} ${plR(X(fx))},${plR(Y(b.y1) - 1)} ${plR(X(hx + sg * flat))},${plR(Y(b.y1) - 1)}" fill="#fff"/>`;
          s += `<polyline points="${pts}" class="leaf" fill="none"/>`;
          if (!s.includes('上緣往中縫低'))
            s += plText(X(fx), Y(b.y0) + 16, `門 2、3 上緣往中縫低 ${dip}（平 ${flat}、弧 ${run}）`, 'reachl halo', PL.small); // once, under the seam
        }
      }
      if (d.fixed) s += plText(X((a + c) / 2), Y(lo) - 4, '固定', 'lbl', PL.small);
      else if (d.hinges > 2) s += plText(X((a + c) / 2), Y((lo + hi) / 2) + 12, `鉸鏈 ${d.hinges} 個`, 'reachl halo', PL.small); // only where it is more than the usual two
    }
  } else {
    const cells = /front|back/.test(view) ? (m.cells || []).map(b => ({ ...pj(b), y0: b.min.y, y1: b.max.y })) : [];
    const vert = sh.filter(
        r => !(cells.length && r.o.userData.stag) && !r.cyl && r.x1 - r.x0 <= 2.6 && r.y1 - r.y0 >= 15 && r.z1 - r.z0 >= 10,
      ),
      hor = sh.filter(r => !r.cyl && r.y1 - r.y0 <= 5 && r.x1 - r.x0 >= 10 && r.z1 - r.z0 >= 10);
    const cuts = plUniq([x0, x1, ...vert.map(r => (r.x0 + r.x1) / 2)], 3);
    for (const c of cuts) if (c - x0 > 3 && x1 - c > 3) xs.push(c);
    for (let i = 1; i < cuts.length; i++) {
      const a = cuts[i - 1],
        c = cuts[i],
        mx = (a + c) / 2;
      if (c - a < 12) continue;
      const above = cells.some(b => mx > b.x0 - 3 && mx < b.x1 + 3) ? Math.min(...cells.map(b => b.y0)) : Infinity, // those openings carry their own labels
        hs = hor.filter(r => r.x0 < mx && r.x1 > mx && r.y0 < above).sort((p, q) => p.y0 - q.y0);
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
    for (const b of cells)
      ['寬 ' + plR(b.x1 - b.x0), '淨高 ' + plR(b.y1 - b.y0)].forEach(
        (t, k) => (s += plText(X((b.x0 + b.x1) / 2), Y((b.y0 + b.y1) / 2) - 1 + k * (PL.small + 1.5), t, 'clr', PL.small)),
      );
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
        h.lines.forEach((t, k) => (s += plText(X(h.x) - 18, Y(h.y0 + 3) + k * (PL.small + 1.5), t, 'reachl halo', PL.small)));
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
    const n = plOutName(o.userData.outlet),
      h = `離地 ${plR(bb.min.y)}`;
    if (side && r.x1 > x1 - 3)
      [`${n}・${h}（${side}）`, ...(PL_OUT_FEED[o.userData.outlet] || [])].forEach(
        (t, j) => (s += plText(X(r.x0) - 1.5, Y(bb.min.y) + 4 + (j + 1) * (PL.small + 1.5), t, 'outl2 halo end', PL.small)),
      );
    // right end: label runs back over the cabinet, under the mark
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
  if (nt) {
    s += `<rect x="${plR(X(nt.x0))}" y="${plR(Y(nt.y1))}" width="${plR(nt.x1 - nt.x0)}" height="${plR(nt.y1 - nt.y0)}" class="notch"/>`;
    s += plText(X(nt.x0) - 2, Y(nt.y0) + PL.small + 2.5, nt.t, 'reachl halo end', PL.small);
  } // cable notch at the back corner of every upright, seen through the side
  if (mode === 'in' && view === 'front') {
    const ns = [];
    m.group.traverse(o => {
      if (!o.userData.cableNotch) return;
      const b = new THREE.Box3().setFromObject(o);
      ns.push({ ...pj(b), y0: b.min.y, y1: b.max.y });
    });
    ns.sort((p, q) => p.x0 - q.x0);
    for (const r of ns)
      s += `<rect x="${plR(X(r.x0))}" y="${plR(Y(r.y1))}" width="${plR(r.x1 - r.x0)}" height="${plR(r.y1 - r.y0)}" class="notch"/>`;
    if (ns.length)
      s += plText(
        X(ns[0].x0),
        Y(Math.min(...ns.map(r => r.y0))) + PL.small + 2,
        `穿線缺口（側板靠牆那邊，深 3）・離地 ${[...new Set([...ns].sort((p, q) => p.y0 - q.y0).map(r => plR(r.y0) + '～' + plR(r.y1)))].join('、')}（${ns.length} 處，紅色）`,
        'reachl halo',
        PL.small,
      );
  } // the same notches from the front, one mark an upright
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
  const by = Y(y0) + 12,
    rx = X(x1) + 12,
    inCrop = r => !crop || Math.min(r.x1, crop[1]) - Math.max(r.x0, crop[0]) > 2,
    subB = u => u.boxes.map(pj).filter(inCrop),
    allB = (m.plSubs || []).flatMap(subB), // dimensions measure the cabinet pieces only, not outlets or things beside them
    ext = (bs, a, b) => (bs.length ? [Math.max(x0, Math.min(...bs.map(r => r.x0))), Math.min(x1, Math.max(...bs.map(r => r.x1)))] : [a, b]),
    [ax0, ax1] = ext(allB, x0, x1),
    dxs = [ax0, ...xs.filter(x => x > ax0 + 0.5 && x < ax1 - 0.5), ax1];
  s += plChain(dxs, by, true, X, Y, Y(y0) + 2) + plChain([ax0, ax1], by + 13, true, X, Y, by);
  s += plChain(ys, rx, false, X, Y, X(x1) + 2) + plChain([y0, y1], rx + 13, false, X, Y, rx);
  return { svg: plSvg(W + 14, Y(y0) + 32, s), w: ax1 - ax0, bw: ax1 - ax0, h: y1 - y0, mm: ((W + 14) / PL.s) * 10 }; // bottom cut just under the dimension chains, so the caption sits close
}
// the cabinet in its room, like the detail page: 'shut' (front left, things on), 'empty' (open, front right, things off), 'full' (open, front, things on)
const PL_SHOTS = {
  shut: { dir: [-0.6, 0.3, 1], d: 1, w: 1100, cap: '門關起來' },
  empty: { dir: [0.62, 0.12, 0.8], d: 1, w: 1100, cap: '門全開（不放東西）' },
  full: { dir: [0, 0.08, 1], d: 1, w: 1500, cap: '門全開（放東西的樣子）' },
};
function plShot(def, mode, subs = []) {
  const V = PL_SHOTS[mode],
    open = mode !== 'shut',
    things = mode !== 'empty',
    m = def.build(),
    sc = new THREE.Scene(),
    sun = new THREE.DirectionalLight(0xffffff, 0.75),
    fill = new THREE.DirectionalLight(0xffffff, 0.3);
  sc.background = new THREE.Color(0xffffff);
  sc.add(new THREE.HemisphereLight(0xffffff, 0xb3b3b3, 0.7), sun, fill, m.group);
  if (things && m.stuff) sc.add(m.stuff);
  for (const d of m.doors)
    if (open && !d.fixed) {
      if (d.slide) {
        d.pv.position.z = d.z0 + d.slide;
        for (const q of d.mid || []) q.position.z = d.midZ + d.slide / 2;
      } else d.pv.rotation.y = -d.s * Math.min(DT.open, d.max || 9);
      doorLight(d, DT.open);
    }
  const drop = [];
  m.group.traverse(o => {
    if (o.userData.cord || (!things && o.userData.stuff)) drop.push(o);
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
  // sub-items ringed on the closed picture, so the elevations stay clean (owner 2026-12-09)
  let ring = '';
  for (const u of mode === 'shut' ? subs : []) {
    const pts = u.boxes
      .flatMap(b =>
        [0, 1, 2, 3, 4, 5, 6, 7].map(
          i => new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z),
        ),
      )
      .map(p => p.project(cam))
      .map(p => [((p.x + 1) / 2) * w, ((1 - p.y) / 2) * h])
      .sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    const cross = (o, p, q) => (p[0] - o[0]) * (q[1] - o[1]) - (p[1] - o[1]) * (q[0] - o[0]),
      half = ps =>
        ps.reduce((hl, p) => {
          while (hl.length > 1 && cross(hl[hl.length - 2], hl[hl.length - 1], p) <= 0) hl.pop();
          return [...hl, p];
        }, []),
      hull = [...half(pts).slice(0, -1), ...half([...pts].reverse()).slice(0, -1)],
      t = [hull.reduce((n, p) => n + p[0], 0) / hull.length, hull.reduce((n, p) => n + p[1], 0) / hull.length - 26]; // tag in the middle
    ring += `<polygon points="${hull.map(p => p.map(plR).join(',')).join(' ')}" class="sub3${PL_ASK[u.id] === 1 ? ' ask' : ''}"/><rect x="${plR(t[0] - 30)}" y="${plR(t[1] + 6)}" width="60" height="40" rx="6" class="subt${PL_ASK[u.id] === 1 ? ' ask' : ''}"/><text x="${plR(t[0])}" y="${plR(t[1] + 36)}" class="subn${PL_ASK[u.id] === 1 ? ' ask' : ''}" font-size="30">${u.id}</text>`;
  }
  return [url, ring && `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${ring}</svg>`];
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
    if (o.visible && o.userData.state !== 'hidden' && plDef(key).match.test(o.userData.name || '')) b.expandByObject(o);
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
  if (scale <= 50)
    PL_BOUGHT.filter(k => !keys.includes(k)).forEach(k => {
      const bs = world.group.children
        .filter(o => o.visible && o.userData.state !== 'hidden' && plDef(k).match.test(o.userData.name || ''))
        .map(o => new THREE.Box3().setFromObject(o));
      if (!bs.length) return;
      for (const b of bs)
        s += `<rect x="${plR(b.min.x)}" y="${plR(b.min.z)}" width="${plR(b.max.x - b.min.x)}" height="${plR(b.max.z - b.min.z)}" class="bought"/>`;
      const b = bs.reduce((m, c) => ((c.max.x - c.min.x) * (c.max.z - c.min.z) > (m.max.x - m.min.x) * (m.max.z - m.min.z) ? c : m));
      s += plText((b.min.x + b.max.x) / 2, (b.min.z + b.max.z) / 2 + 3, '業主另購', 'boughtl halo', 13);
    }); // pieces bought ready-made: space to leave clear
  outs.forEach(o => {
    const p = o.position,
      n = (o.userData.name.match(/(?:插座|吊扇開關) (\d+)/) || [])[1],
      k = (PL_OUTLETS.find(r => r[0] === n) || [])[1] || 'hit',
      dx = p.x < 0 ? 16 : -16;
    if (n)
      s +=
        `<rect x="${plR(p.x - 5)}" y="${plR(p.z - 6)}" width="10" height="12" class="outl ${k}"/>` +
        plText(p.x + dx, p.z + 6, n, 'outn ' + k, 18); // the weak-current box sits under outlet 3: one mark
  });
  const W = x1 - x0,
    H = z1 - z0;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${plR(x0)} ${plR(z0)} ${plR(W)} ${plR(H)}" class="plan" style="width:${plR((W / scale) * 10)}mm;height:${plR((H / scale) * 10)}mm">${s}</svg>`;
}
const PL_OUT_SIDE = {
  9: '在側板上，朝南',
  12: '在側板上，朝南',
  15: '在側板上，朝南',
  8: '在側板上，朝南',
  11: '在側板上，朝南',
  10: '在北側板上',
}; // outlets seen edge-on in the front elevations
const plOutName = n => (n === '9' ? '吊扇開關 9' : `插座 ${n}`);
const PL_OUT_WALL = new Set(['3', '10', '17']); // on the bare wall, not cabinet work: left off the elevations
const PL_OUT_FEED = { 10: ['電線從高櫃裡來，接插座 3 的出線盒'] };
// [number, kind, where, lower edge, note]; kind: wall = on the wall today and untouched, hit = on the wall but behind a cabinet, new = made on a cabinet
const PL_OUTLETS = [
  ['1', 'wall', '東牆，電子鐘旁', '約 210', '不動'],
  ['2', 'wall', '東牆（有定時器）', '115', '不動'],
  ['4', 'wall', '西牆，隔間櫃北邊 17 cm', '115', '不動'],
  ['5', 'wall', '西牆，辦公室', '115', '不動'],
  ['6', 'wall', '西牆，電視牆南端外面', '115', '不動'],
  [
    '3',
    'hit',
    '西牆，電視牆高櫃左下那格的後面（北緣離北牆 370）',
    '114',
    '不移。之後不裝面板、只出線，在高櫃背板後面的線槽裡。吊扇開關 9 和插座 10、11、12、15 從這個出線盒接線',
  ],
  [
    '弱電',
    'hit',
    '弱電：牆上兩個面板並排（電話兩孔、網路一孔），插座 3 正下方',
    '30',
    '面板由水電裝（台灣規格），在高櫃背板後面的線槽裡；背板開一個檢修口框住兩個面板。網路線經高櫃背板後面的線槽和櫃子後面的通道拉到懸空矮櫃第 3 格，電話線往隔間櫃（業主自己拉）',
  ],
  [
    '10',
    'new',
    '隔間櫃轉角格最下面那格裡，電視牆高櫃北側板上，靠西牆角',
    '91',
    '橫式 12 × 7，面板朝北。高櫃北側板開孔 7.5 × 5.5，插座本體在高櫃裡；線從插座 3 的出線盒在高櫃背板後面的線槽往北拉，背板靠北側板鑽小孔進櫃',
  ],
  [
    '7',
    'new',
    '懸空矮櫃第 2 格，背板內側，左右置中',
    '30',
    '橫式 12 × 7（台灣一連）。背板開孔 7.5 × 5.5，線走背板後面的通道。背板是 0.8 薄板的話，插座位置在背板後面加一塊 1.8 墊板（約 12 × 8），一起開孔',
  ],
  ['16', 'new', '懸空矮櫃第 3 格，背板內側，左右置中', '30', '同插座 7'],
  [
    '8',
    'new',
    '懸空矮櫃南側板外面，前後置中',
    '30',
    '橫式 12 × 7，面板朝南。側板開孔 7.5 × 5.5，插座本體在第 1 格裡面。門 1 開到 120° 不會撞到插頭',
  ],
  ['11', 'new', '展示格下櫃南側板，檯面上方，前後置中', '53', '橫式 12 × 7，面板朝南。側板開孔 7.5 × 5.5，插座本體在下櫃裡面'],
];
// the three plates in the display cells, as turned now
function plNicheRows() {
  const flat = nicheTurn === 'flat',
    at = n => `中心離地 ${nicheAt(n)[0]}、離牆 ${nicheAt(n)[1]}`,
    low = (n, h) => String(plR(nicheAt(n)[0] - h / 2)),
    side = '靠高櫃的側板，靠牆';
  return [
    [
      '9',
      'new',
      `木紋展示格由上往下第 3 格，${side}`,
      low(9, flat ? 7.6 : 12.7),
      `吊扇開關＋USB-A＋USB-C，業主已買：Panasonic WTGF14746MB（三路開關）。${flat ? '面板 12.7 寬 × 7.6 高，橫的裝（開關朝外、USB 靠牆），開孔 7.5 寬 × 5.5 高，用螺絲直接鎖在側板上（左右孔距 8.35）' : '面板 7.6 寬 × 12.7 高，直的裝（開關在上），開孔 5.5 寬 × 7.5 高，用螺絲直接鎖在側板上（上下孔距 8.35）'}；面板朝南，${at(9)}。後面深 3.4（兩片側板共 3.6 厚），再留接線的空間。USB 接常電，不經過吊扇開關`,
    ],
    [
      '12',
      'new',
      `木紋展示格最下面那格，${side}`,
      low(12, flat ? 3.5 : 8.5),
      `黑色單孔插座。窄面板 ${flat ? '8.5 寬 × 3.5 高，橫的裝，開孔 5 寬 × 2.4 高' : '3.5 寬 × 8.5 高，直的裝，開孔 2.4 寬 × 5 高'}，面板朝南，${at(12)}。盒子在高櫃裡面。Panasonic 插座 WNF1101MB＋框 WCN3701＋蓋板 WCFF8501B`,
    ],
    [
      '15',
      'new',
      `木紋展示格由上往下第 2 格，${side}`,
      low(15, flat ? 3.5 : 13),
      `黑色單孔插座＋網路插座，Wi-Fi 機用。窄面板 ${flat ? '13 寬 × 3.5 高，橫的裝（插座朝外、網路靠牆），開孔 9.5 寬 × 2.4 高' : '3.5 寬 × 13 高，直的裝（網路在上），開孔 2.4 寬 × 9.5 高'}，面板朝南，${at(15)}。電源線和網路線在後面要隔開，不放同一個盒子。Panasonic 插座 WNF1101MB＋網路插座 NRF3170MB（Cat6）＋框 WCN3702＋蓋板 WCFF8502B`,
    ],
  ];
}
const PL_OUT_V3 = Object.fromEntries(['7', '8', '11', '16', '17'].map(n => [n, PL_OUTLETS.find(r => r[0] === n)]));
const PL_OUT_KIND = {
  wall: '牆上既有（不動）',
  hit: '牆上既有，被櫃子擋住（櫃子要配合）',
  elec: '水電新增，明裝（櫃子不用做）',
  new: '做在系統櫃上（新增；櫃子開孔）',
  inwall: '水電新增，埋在牆裡（櫃子背板開孔對著它）',
};
const PL_HOLES = {
  tv_wall: [
    '高櫃留線槽：側板做到牆，背板往前退 3 cm，頂板、底板、層板只做到背板；中立板不用開缺口。南側板靠牆那一邊開一個缺口 3 × 5（離地 20～25），往南接展示格下櫃和懸空矮櫃後面的通道。北側板不開缺口：高櫃的踢腳台後面離牆留 3 cm、不封，電話、傳真線在線槽裡往下到地板，從側板底下出來，貼牆進隔間櫃的缺口。懸空矮櫃的隔板不用開。業主自己拉線。',
    '高櫃背板：牆上兩個弱電面板開檢修口約 28 × 12（離地 27.5～39.5），現場對位置。原插座 3 的出線盒在線槽裡，只出線，背板不用切口。',
    '吊扇開關 9 和插座 10、11、12、15 的電從原插座 3 的出線盒接，在高櫃背板後面的線槽走；到插座的位置背板鑽小孔（約 ø2）進櫃。',
    'Wi-Fi 機放展示格由上往下第 2 格：網路線從懸空矮櫃第 3 格走櫃後通道，經高櫃南側板靠牆的缺口進背板後面的線槽往上，穿背板（ø2.5，離地 168），接到插座 15 面板上的網路插座；展示格的層板和背板都不開孔。',
    '開孔：插座 7、16、8、11、12、15、10 和吊扇開關 9，見「插座位置」。',
    '矮櫃中間兩片門要散熱，目前考慮三種：開槽／四片都貼直條、中間兩片鏤空／格柵（中間兩片鏤空）。可現場討論。',
  ],
  divider: [
    `檯面底下不刻槽，跟門板切齊；燈條業主自己貼在檯面底下、格柵門正上方。門上緣離檯面 ${SD.top} cm。檯面靠牆那頭的缺口照舊（寬 1 × 深 1.8，切穿），燈線從這裡上來。`,
    '靠西牆的下角開缺口，前後打通，電話、傳真線從這裡穿到辦公室：正面固定板、踢腳板、辦公室背板都是寬 6 × 高 5。',
  ],
  tool: ['重機器下櫃（左側下方）沒有底板、沒有踢腳：側板直接站在地上，機器直接放地上推進去。', '重機器下櫃四扇一般平板門，下緣離地 2 cm。'],
  coat: ['矮櫃門要透氣（圖上畫門上面兩條透氣縫，款式可提供貴公司現有的與業主討論）。'],
};
// spec rows left off 規格表 2: structure already in 施工重點, or too fine for a quote
const PL_SPEC_SKIP = ['高櫃主體中立板', '東端', '轉角下櫃', '隔屏西端', '固定方式'];
// 施工重點: only what the drawings can't show (the detail pages are short too)
const PL_BUILD = {
  common: [
    '板材：圖上照櫃體、層板、門片 18 mm，背板 8 mm 畫（例外寫在各座）。',
    '鉸鏈：用規格表上的品牌，角度照貴公司標準做法；數量每扇 2 個，門板圖上另外標「鉸鏈 N 個」的門照圖。',
    `把手：只有${PL_SHOW.includes('coat') ? '外套櫃中段兩扇大門、' : ''}工具高櫃的抽屜（和旁邊固定板，2 支業主自備）${PL_SHOW.includes('coat') ? '、安全帽格的薄抽屜' : ''}有把手，工具牆三片長門的把手做在門邊，其他門都用反彈器。`,
    '活動層板用層板粒，可以調高低。',
    '櫃子裡不裝燈（沒有燈條、線燈），只有隔間櫃檯面底下業主自己貼燈條。工具牆細格和高櫃側面展示格的線燈業主自備，裝電池，不用配線。插座、網路線的走線另外有，見各櫃「要開的孔」。',
    '尺寸是照平面圖換算的，以現場丈量為準；下料前請給業主看一次施工圖。',
  ],
  tv_wall: [
    '高櫃 253 比板材 244 長：圖上分成主體（8～219）和頂箱（219～253），接縫在 219 那條門縫；有其他分法請提出。',
    '懸空矮櫃離地 18（掃地機器人要進得去）。西牆是磚牆，可以鎖；請提供固定方式和承重。',
    '木紋展示格朝電視那側沒有側板（要開放的樣子）；層板的固定方式和承重請提供。',
    '高櫃離地 87 和 120 兩片固定層板要放文件（較重），請提供承重。',
    '懸空矮櫃和展示格下櫃後面要能走線（圖上畫背板離牆 4 cm），高櫃背板往前退 3 cm 留線槽，兩條接通；要開的孔見上面「要開的孔」。',
    '電視先用現有的 40 吋，連腳架放在懸空矮櫃檯面上；以後才換掛牆的（圖上畫的是掛牆後的樣子）。請提供檯面的承重。牆上不另外做電視插座，電視的電源線和 HDMI 從檯面後緣的空隙下去，接懸空矮櫃裡的插座 7。',
  ],
  divider: [
    '262.5 比板材 244 長：下櫃分三段（105.9＋103.6＋53），檯面兩片（146.3＋116.2），接縫壓在書架立板正下方。',
    '書架是木紋色 18 mm 板；靠牆兩支立板的正下方有下櫃的側板或隔板；其他立板站在檯面或下一層的層板上，上面三層只放輕的東西。',
    '轉角下櫃：正面是固定板、不開門；跟門 1 那格之間只有一片隔板，在書架立板正下方，只做後半（辦公室那半，深 15），前半從底到頂空著（圖上虛線框），從門 1 伸手拿。',
    '東端放圖本那格（圖上紅框）底板直接到地。其他格底下是 5 cm 胡桃木踢腳板，門板蓋到快到地板。',
    '書架兩面開放、沒有背板：請提供固定方式和每格的承重數字。西牆是磚牆，可以鎖。',
  ],
  tool: [
    '重機器下櫃沒有底板（機器直接放地上推進去），側板站在磁磚上。活動層板要放重物（圖上畫 25 mm 厚），請提供承重。左右格正中間各一片固定立板（左格深 30、右格深 15，靠背板，前面空著），站在地上、頂到檯面，前端下面加 L 型鐵件。右格活動層板後緣中間開ㄩ形缺口（寬 2.2 × 深 12.3）卡住立板，立板兩側也裝層板粒。',
    '高櫃下段沒有底板，北面開口給舊實木鞋櫃推進去（預留區見圖）。上段的重量怎麼撐，圖上畫的是中間立板、正面落地固定板和牆上兩支 L 型鐵件，只是示意；請提供貴公司的做法。',
    '高櫃 253 比板材 244 長：圖上分下段（0～108.5）和上段（108.5～253）；有其他分法請提出。',
    '工具牆三片長門的鉸鏈由左到右：右、左、右（中間和右邊那片對開）。把手：左右兩片切斜邊、中間 SFJB（門邊下半段）。最右片旁邊是高櫃，限開 90°。每片 4 個鉸鏈。',
    '高櫃上段右邊兩扇門的鉸鏈鎖在正中間的立板，往左開（右邊讓給展示格）。',
    '工具牆北端靠實牆，南端在窗戶前面（沒有牆可以鎖）；固定方式請提供。',
    '工具牆的層板放工具：活動層板每片約 15 公斤，請提供承重。',
  ],
  coat: [
    '外套櫃從離地 3 到櫃頂 213（不到天花板，不疊頂箱），兩端見光；掛衣桿兩支，中心離地 171。',
    '這一組希望不鎖牆、不鑽牆。圖上是外套櫃、安全帽格、矮櫃和隔屏互相鎖成 L 形站穩，只是示意；請提供貴公司的做法。東牆有一根白色凸條（約 9 寬、凸 4），櫃背要避開。',
    '隔屏：16 支直立木條（板材裁條）＋上下橫桿，東端接在外套櫃上；固定方式請提供。',
    '花槽：裡面放不鏽鋼接水盤（不漏水），盆栽連濕土約 30 公斤；防水做法請提供。',
  ],
};
const PL_NOTES = [
  'D = 深度。固 = 固定層板（鎖死）；活 = 活動層板（層板粒，3.2 cm 一段可調）。抽 H = 抽屜側板高。淨高 = 兩片板之間的空間。',
  '門板圖的虛線：開門方向，尖端那一邊是鉸鏈。灰底是木紋色板件（電視牆、隔間櫃胡桃木，工具櫃 EGGER H7536 核桃木），白底是淺色櫃體／門片（工具櫃、電視高櫃櫃體 EGGER U115 克拉米色）。',
  '尺寸單位 cm，照平面圖換算，以現場丈量為準。',
];
function plSheet(no, total, title, body, scale) {
  const d = new Date();
  return `<section class="plsheet"><div class="plbody">${body}</div>
    <footer class="pltb"><div><b>工程名稱</b>1F 系統櫃</div><div><b>圖名</b>${esc(title)}</div><div><b>比例</b>1/${scale}</div><div><b>單位</b>cm</div>
    <div><b>日期</b>${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}</div><div><b>圖號</b>${no} / ${total}</div>
    <ol class="plnotes">${PL_NOTES.map(t => `<li>${esc(t)}</li>`).join('')}</ol></footer></section>`;
}
// the TV sheet's texts for the second version: swapped in when 方案 4 is shown
const PL_TV1 = { '1a': PL_SUBSPEC['1a'], '1b': PL_SUBSPEC['1b'], holes: PL_HOLES.tv_wall, build: PL_BUILD.tv_wall };
const PL_TV2 = {
  '1a': [
    '18 mm 板，懸空離地 23，兩端上方吊碼掛牆',
    '南端圓角 R13（檯面一起）',
    '門 4 扇：中間 2 扇上緣做低（看門板圖），不裝反彈器',
    '每格 1 片活動層板',
  ],
  '1b': [
    ...PL_TV1['1b'].slice(0, 3),
    '高櫃背板退 3 cm（側板做到牆）、展示格下櫃背板退 5 cm',
    '業主自備（18 mm）：門板（鉸鏈孔已打好，上下鉸鏈離門邊 10）和五金（鉸鏈、底座、反彈器）；胡桃木展示格一整座，寬 42.7 × 深 33.2 × 高 130',
    '貴公司：櫃體、開孔和全部安裝。展示格的位置留空（高 132），業主的展示格放在下櫃上，正面和門切齊，後面離牆 1.8，左邊緣墊一條 1.8 厚的櫃體同色板',
    '頂箱左邊 42.7 底下沒有東西撐，請鎖牆',
  ],
  holes: [
    '高櫃：背板離牆 3 cm，側板做到牆；踢腳台後面也離牆 3、不封（電話線貼地往北出去）',
    '展示格下櫃：背板離牆 5 cm，側板只做到背板',
    '懸空矮櫃：背板都貼牆；下層只在中間隔板兩邊各 30.9（共 61.8 寬、高 12.5）不做背板；以南做到底，以北到北端離底板 5 走線',
    '靠牆缺口 3 × 5（圖上紅色）：高櫃南側板離地 20～25、懸空矮櫃北側板離地 25～30；另外高櫃南側板離地 60～63 一個 3 × 3（插座 11 的線）',
    '懸空矮櫃第 2 格底板：靠牆、緊鄰中間隔板ㄩ形缺口 6 × 3（充電座的線）；底板其餘做到牆',
    '高櫃背板檢修口 28 × 12（離地 27.5～39.5）',
    'NICHE',
    '穿線孔：高櫃背板在插座旁邊 ø2，離地 168 再一個 ø2.5（網路線）。展示格的層板、背板不開孔',
    '業主的展示格側板已經開好孔：展示格放好後，高櫃側板照著開（兩片共 3.6 厚）',
  ],
  // outlet rows that differ on 方案 4: 7 and 16 in the wall, 17 behind the TV (owner 2026-12-17)
  outlets: {
    11: [
      '11',
      'new',
      '展示格下櫃南側板，檯面上方，前後置中（中心離牆 19.1）',
      '58',
      '橫式 12 × 7，面板朝南。側板開孔 7.5 × 5.5，插座本體在下櫃裡面',
    ],
    7: [
      '7',
      'inwall',
      '懸空矮櫃第 2 格下層的牆上（沒有背板那段），中心在中間隔板往南 22',
      '25.3',
      '四插座（上下兩排），面板 12 寬 × 11.5 高，中心離地 31，埋在牆裡，直接露在櫃子裡',
    ],
    16: ['16', 'inwall', '懸空矮櫃第 3 格下層的牆上（沒有背板那段），中心在中間隔板往北 14', '25.3', '同插座 7'],
    17: [
      '17',
      'inwall',
      '電視後面的牆上，懸空矮櫃中間隔板往南 22（插座 7 正上方）',
      '85.5',
      '橫式 12 × 7，埋在牆裡。旁邊（中間隔板往南 8）一個出線蓋板，牆裡一條管直直往下接到第 2 格下層牆上的出線蓋板（中心離地 31，緊靠中間隔板）：機上盒、監視器主機的線走這條管到電視。電視放在檯面上或掛牆都遮得住',
    ],
  },
  build: PL_TV1.build.map(s =>
    s.startsWith('懸空矮櫃和展示格下櫃後面要能走線')
      ? '櫃子後面的線槽、通道要接通（見「要開的孔」）。'
      : s.startsWith('木紋展示格朝電視那側')
        ? '展示格是業主自備的一整座，不用做；放上去的做法見 1b。'
        : s.replace('懸空矮櫃離地 18', '懸空矮櫃離地 23'),
  ),
};
function buildPlans() {
  const T2 = plTv2() ? PL_TV2 : PL_TV1;
  Object.assign(PL_SUBSPEC, { '1a': T2['1a'], '1b': T2['1b'] });
  PL_HOLES.tv_wall = T2.holes.map(t =>
    t !== 'NICHE'
      ? t
      : nicheTurn === 'flat'
        ? '插座孔 7.5 × 5.5：9、10、11；橫的 5 × 2.4：12、9.5 × 2.4：15'
        : '插座孔 7.5 × 5.5：10、11；直的 5.5 × 7.5：9；直的 2.4 × 5：12、2.4 × 9.5：15',
  );
  for (const r of plNicheRows()) {
    const i = PL_OUTLETS.findIndex(q => q[0] === r[0]);
    i < 0 ? PL_OUTLETS.push(r) : (PL_OUTLETS[i] = r);
  }
  PL_BUILD.tv_wall = T2.build;
  for (const n of ['7', '8', '11', '16', '17']) {
    const i = PL_OUTLETS.findIndex(r => r[0] === n),
      r = plTv2() ? PL_TV2.outlets[n] : PL_OUT_V3[n];
    if (i >= 0) r ? (PL_OUTLETS[i] = r) : PL_OUTLETS.splice(i, 1);
    else if (r) PL_OUTLETS.push(r);
  } // 方案 4's outlet rows in, or 方案 3's back
  const img = plPlanImage(),
    sheets = [],
    models = [];
  const built = PL_SHOW.map(k => {
      const m = plDef(k).build();
      m.plSubs = plSubs(k, m);
      return [k, m, m.plSubs];
    }),
    subLine = subs => subs.map(plSubHtml).join('');
  const sz = []; // overall width × depth of each cabinet, as the elevations measure it
  built.forEach(([k, m, subs], i) => {
    const def = plDef(k),
      b = plFoot(k),
      key = b ? plPlan(img, [k], [b.min.x - 120, b.max.x + 120, b.min.z - 120, b.max.z + 120], 100) : '',
      views = m.group.updateMatrixWorld(true) || ['front', ...['left', 'right', 'back'].filter(v => m.doors.some(d => plFacing(d) === v))];
    const fig = (e, cap) => ({
      html: `<figure class="plfig">${e.svg}<figcaption>${esc(cap)}</figcaption></figure>`,
      mm: Math.max(e.mm, cap.length * 4.6) + 10,
    });
    const mk = whole =>
      views.map((v, j) => {
        const us = m.doors.filter(d => plFacing(d) === v).map(d => plProj(v)(new THREE.Box3().setFromObject(d.leaf))),
          crop = j && !(whole && v === 'right') ? [Math.min(...us.map(b => b.x0)) - 1, Math.max(...us.map(b => b.x1)) + 1] : null, // a side view shows only the piece with those doors
          door = plElevation(m, 'door', v, crop, subs),
          inn = plElevation(m, 'in', v, crop),
          lab = j ? { left: '左側面', right: '右側面', back: '背面・朝辦公室' }[v] : '',
          side = lab ? `${lab}－` : '';
        if (!j && !sz[i]) sz[i] = [door.bw, door.w];
        return Object.assign([fig(door, `${side}門板`), fig(inn, `${side}內配`)], { lab });
      });
    const groups = mk(false);
    const xr = plElevation(m, 'door', 'right', null, subs, true);
    sz[i].splice(1, 0, xr.w);
    const paged = groups => {
      const pages = []; // drawings side by side, a new sheet when the row is full
      for (const g of groups) {
        const w = g.reduce((n, f) => n + f.mm, 0),
          last = pages.at(-1);
        if (last && last.w + w <= 410) {
          last.figs.push(...g);
          last.w += w;
          if (g.lab) last.labs.push(g.lab);
        } else pages.push({ figs: [...g], w, labs: g.lab ? [g.lab] : [] });
      }
      return pages;
    };
    groups[0].push(fig({ ...xr, svg: xr.svg.replace('<svg ', '<svg class="xray" ') }, '側視（從右側看，透視）')); // boards drawn see-through
    if (m.side) groups[0].push(fig(plElevation({ ...m, ...m.side, doors: [], plSubs: [] }, 'in', 'right'), m.side.cap)); // what is set into the side, on its own
    let pages = paged(groups);
    if (pages.length > 1 && views.includes('right')) {
      const one = paged(mk(true)); // the whole right side instead of the see-through view and the cropped pair: one sheet (owner 2026-12-09)
      if (one.length < pages.length) pages = one;
    }
    const li = subs.flatMap(u => {
      const a = PL_ASK[u.id];
      return a === 1
        ? [`<li class="ask"><b>${u.id}</b>${esc(u.name)}</li>`]
        : [`<li class="go"><b>${u.id}</b>${esc(u.name)}</li>`, ...(a ? [`<li class="ask"><b></b>${u.id} 的${esc(a)}</li>`] : [])];
    });
    const top = `<div class="plrow top"><div class="plleft"><figure class="plkey">${key}<figcaption>位置 1/100</figcaption></figure>
       <div class="plsubs"><h4>分項（右邊第一張圖的虛線）</h4><p><span class="go">紅字</span>確定要做；<span class="ask">橘黃字</span>先問價</p><ul>${li.join('')}</ul></div></div>
       ${Object.keys(PL_SHOTS)
         .map(k => {
           const [url, ring] = plShot(def, k, subs);
           return `<figure class="pl3d"><div><img src="${url}" alt="">${ring}</div><figcaption>${PL_SHOTS[k].cap}</figcaption></figure>`;
         })
         .join('')}</div>`;
    const holes = `<div class="plholes"><h4>要開的孔／要注意</h4><ul>${(PL_HOLES[k] || []).map(t => (t[0] === '？' ? `<li class="ask">${esc(t.slice(1))}</li>` : `<li>${esc(t)}</li>`)).join('')}</ul></div>`;
    pages.forEach((p, q) =>
      sheets.push([
        30,
        `${plNo(k)}${pages.length > 1 ? `-${q + 1}` : ''}　${def.title}${q ? `（${p.labs.join('、')}）` : ''}`,
        `<div class="plhead"><span class="plname">${plNo(k)}　${PL_NAME[k]}</span>${plLink(k)}</div>${q ? '' : top + holes}<div class="plrow">${p.figs.map(f => f.html).join('')}</div>`,
      ]),
    );
    models.push([k, def, m, subs]);
  });
  const list = built.map(([k, , subs], i) => `<li><b>${plNo(k)}</b> ${esc(plDef(k).title)}<small>${subLine(subs)}</small></li>`).join('');
  const fb = PL_SHOW.map(plFoot).filter(Boolean),
    zc = [img.x0, img.x1, Math.min(...fb.map(b => b.min.z)) - 90, Math.max(...fb.map(b => b.max.z)) + 25]; // only the rooms with cabinets
  const html = plSheet(
    1,
    '…',
    '一樓平面配置（系統櫃位置）',
    `<div class="plhead"><h1 class="pltitle">1F 系統櫃詢價</h1>${plLink('home')}</div><div class="plcover"><figure class="plfig plmain">${plPlan(img, PL_SHOW, zc, 40)}<figcaption>一樓平面配置 1/40（上方為北，牆面切在 120 cm 高）</figcaption></figure>
     <div class="plside"><div><p class="plintro">${PL_ALL ? '總共 3 座系統櫃。大門進來右邊的外套櫃、穿鞋椅和玄關隔屏業主已另外訂購，不在這份詢價內（平面圖上灰色虛線框，那塊地方請留空）。' : `這份是其中 ${PL_SHOW.length} 座系統櫃。`}每座下面的分項：<span class="go">紅字</span>是確定要做的；<span class="ask">橘黃字</span>是想先了解價錢，再決定請貴公司施作，或是買相似的現成品。每一項分開報價，下面有附上項目表，謝謝！</p><ul class="pllist">${list}</ul></div><div class="plovs">${plOverview()
       .map(
         (u, q) => `<figure class="plov"><img src="${u}" alt=""><figcaption>${q ? '從客廳東南角看' : '站在大門口看'}</figcaption></figure>`,
       )
       .join('')}</div></div></div>`,
    '40（平面）',
  );
  const li = a => a.map(t => `<li>${esc(t)}</li>`).join(''),
    row = ([k, v, h]) =>
      `<tr><th>${esc(k)}</th><td>${v ? esc(v) : '<b class="tbd">待定：＿＿＿＿＿＿</b>'}</td><td>${esc(h || '')}</td></tr>`,
    count = ds => {
      const hinged = ds.filter(d => !d.slide && !d.slideX && !d.fixed);
      return [
        ['門片', `${hinged.length} 扇`],
        ['抽屜', `${ds.filter(d => d.slide).length} 個`],
        ['鉸鏈', `${ds.reduce((n, d) => n + (d.slide || d.fixed ? 0 : d.hinges || 0), 0)} 個`],
        ['反彈器', `${ds.reduce((n, d) => n + (d.latches ? d.latches.length : 0), 0)} 個`],
      ];
    },
    size = (u, all) => {
      const sz = bs => bs.reduce((a, c) => a.union(c), new THREE.Box3()).getSize(new THREE.Vector3()),
        v = sz(u.boxes),
        w = sz(all.flatMap(s => s.boxes)),
        alongX = w.x >= w.z; // width runs along the cabinet's long side, also for a piece deeper than wide
      return `${plR(alongX ? v.x : v.z)} × ${plR(v.y)} × ${plR(alongX ? v.z : v.x)}`;
    };
  // 分項報價表: every sub-item priced on its own line with what drives its price; two cabinets a sheet
  const qLeft = true, // the "if left out" column
    qSum = true, // subtotals, the fill-in header and the options/total sheet, the way local vendors lay out a quote
    qFill = '<td></td>'.repeat(qLeft ? 4 : 3),
    qCols = qLeft ? 11 : 10,
    qVendor = `<p class="qfill">報價廠商：<i></i>聯絡人／電話：<i></i>報價日期：<i></i>報價有效期限：<i></i>預計工期（天）：<i></i>施工保固（年）：<i></i></p>`,
    qHead = `<p>有些項目業主還沒決定要不要做：請每一項分開報價（板材、門片、五金、安裝；五金另外列價也可以，數量是圖上算的）。某一項不做時，旁邊那項要補的側板或收邊，請寫在「不做時要補」那一欄並另外報價。</p>`,
    qRows = ([k, d, , subs]) => [
      `<tr class="grp"><th colspan="${qCols}">${plNo(k)}　${esc(d.title)}</th></tr>`,
      ...subs.map(u => {
        const c = count(u.doors),
          ask = PL_ASK[u.id];
        return `<tr><th>${u.id}</th><td>${esc(u.name)}${ask ? `<small class="ask">${ask === 1 ? '先問價，再決定做不做' : `${esc(ask)}先問價，請分開報`}</small>` : ''}</td><td>${u.parts.map(p => esc(p.name)).join('<br>')}</td><td>${size(u, subs)}</td><td>${c[0][1]}／${c[1][1]}</td><td>${parseInt(c[2][1])}／${parseInt(c[3][1])}／${parseInt(c[1][1])}</td><td class="spec"><ul>${li(PL_SUBSPEC[u.id] || [])}</ul>${u.needs ? `<small>${esc(u.needs)}</small>` : ''}</td>${qFill}</tr>`;
      }),
      ...(qSum ? [`<tr class="sum"><th colspan="7">${plNo(k)}　${esc(d.short)}　小計</th>${qFill}</tr>`] : []),
    ];
  for (let q = 0; q < models.length; q += 2) {
    const last = q + 2 >= models.length;
    sheets.push([
      '—',
      `分項報價表${models.length > 2 ? `（${q / 2 + 1}）` : ''}${last && !qSum ? '、報價單要記載' : ''}`,
      `<div class="pltext"><h3>分項報價表</h3>${q ? '' : qHead + (qSum ? qVendor : '')}
     <table class="pltab sub"><tr><th>編號</th><th>項目</th><th>包含</th><th>約 寬 × 高 × 深</th><th>門／抽屜</th><th>鉸鏈／反彈器／滑軌（組）</th><th>規格（會影響報價的）</th><th>板材與門片<br>（元）</th><th>五金與安裝<br>（元）</th><th>小計<br>（未稅）</th>${qLeft ? '<th>不做時要補<br>側板／收邊</th>' : ''}</tr>
     ${models
       .slice(q, q + 2)
       .flatMap(qRows)
       .join('')}</table>
     ${last && !qSum ? `<h3>報價單要記載</h3><ol>${li(['照「分項報價表」每一項（1a、1b…）分開報價，再加總；業主可能只做其中幾項。', ...QUOTE_NOTES])}</ol>` : ''}</div>`,
    ]);
  }
  if (qSum) {
    // options, extras and totals: one line each, "included or extra" stated
    const ids = models.flatMap(([, , , subs]) => subs.map(u => u.id)),
      go = ids.filter(i => PL_ASK[i] !== 1),
      ask = ids.filter(i => PL_ASK[i] === 1),
      has = i => ids.includes(i),
      opt = [
        ...(has('1a')
          ? ['開槽', '直條鏤空', '格柵'].map((t, i) => [
              '選配（1a）',
              `散熱門做法 ${'ABC'[i]}：${t}`,
              '懸空矮櫃中間兩扇散熱門；外面兩扇做成同一種樣式',
              '加價',
            ])
          : []),
        ['收邊', '見光板、收邊條、踢腳板', '分項報價沒含的話，請寫怎麼算和大約多少；櫃頂都留空不封板', '內含／另計'],
        [
          '開孔',
          '插座開孔、穿線缺口、檢修口',
          '位置見各櫃「要開的孔」和「插座位置」；插座和配線由貴公司或業主做都可以，以貴公司方便為主，事前跟業主說一聲就好',
          '內含／另計',
        ],
        ['工程', '一樓搬運、組裝安裝、地面保護', '', '內含／另計'],
        ['工程', '拆舊櫃清運（如有）', '', '另計'],
        ['設計', '現場丈量、施工圖', '下料前給業主確認施工圖；成交是否全額折抵', '另計（可折抵）'],
      ],
      tot = [
        [`確定要做的 小計（${go.join('、')}）`],
        ...(ask.length ? [[`先問價的 小計（${ask.join('、')}）`]] : []),
        [`${models.length} 座全部做 合計`],
        ['選配和雜項 小計'],
        ['總計（未稅）'],
        ['營業稅 5%'],
        ['總報價（含稅）'],
      ];
    sheets.push([
      '—',
      '選配、雜項和總價',
      `<div class="pltext"><h3>選配和雜項（請寫內含或另計）</h3>
     <table class="pltab sub opt"><tr><th>類別</th><th>項目</th><th>說明</th><th>內含／另計</th><th>金額（未稅）</th><th>廠商備註、做法</th></tr>
     ${opt.map(r => `<tr><th>${esc(r[0])}</th><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td></td><td></td></tr>`).join('')}</table>
     <h3>總價</h3>
     <table class="pltab sub tot"><tr><th>項目</th><th>板材與門片（元）</th><th>五金與安裝（元）</th><th>金額（未稅）</th></tr>
     ${tot.map((r, i) => `<tr><th>${esc(r[0])}</th>${i < 3 ? '<td></td><td></td>' : '<td class="na" colspan="2"></td>'}<td></td></tr>`).join('')}</table>
     <p>報價單請一併寫明：板材和五金的品牌、系列、型號，各自的保固年限。</p></div>`,
    ]);
  }
  // 規格表: common spec and each cabinet's own; sizes are only on the quote table, per sub-item
  sheets.push([
    '—',
    '規格表（板材、五金和個別規格）',
    `<div class="pltext"><h3>共同規格（每座都一樣）</h3><table class="pltab">${COMMON_SPEC.map(row).join('')}</table>
     <h3>各座個別規格（尺寸和五金數量在分項報價表）</h3><table class="pltab"><tr>${models.map(([k, d]) => `<th>${plNo(k)}　${esc(d.short)}</th>`).join('')}</tr>
     <tr>${models
       .map(
         ([, d]) =>
           `<td class="l">${(d.spec || [])
             .filter(([k]) => !PL_SPEC_SKIP.includes(k))
             .map(([k, v, h]) => `<p><b>${esc(k)}</b>　${v ? esc(v) : '<b class="tbd">待定</b>'}${h ? `<small>${esc(h)}</small>` : ''}</p>`)
             .join('')}</td>`,
       )
       .join('')}</tr></table></div>`,
  ]);
  // 插座位置: plan and the outlet table, three kinds apart
  const outs = world.group.children.filter(o => (o.userData.outlet || /^弱電出線盒/.test(o.userData.name || '')) && o.visible);
  if (PL_ALL)
    sheets.push([
      '50（平面）',
      '插座位置',
      `<figure class="plfig">${plPlan(img, PL_SHOW, null, 50, outs)}<figcaption><span class="k wall">■</span>牆上既有　<span class="k hit">■</span>被櫃子擋住　<span class="k elec">■</span>水電明裝　<span class="k new">■</span>做在系統櫃上</figcaption></figure>
     <div class="pltext half"><h3>插座（插座和配線由貴公司或業主做都可以，以貴公司方便為主，事前跟業主說一聲就好）</h3><p style="font-size:7.5pt;margin:0 0 1mm">做在櫃子上的橫式 12 × 7 插座不放鐵盒：開孔 7.5 × 5.5（寬 × 高），面板背面安裝框左右兩個橢圓孔（間距 8.35）用螺絲直接鎖在 1.8 板上，所以孔不能開更寬。</p>
     <table class="pltab plouts"><tr><th>#</th><th style="width:62mm">位置</th><th>下緣離地</th><th>做法</th></tr>${Object.keys(PL_OUT_KIND)
       .map(
         k =>
           `<tr class="kind ${k}"><td colspan="4">${PL_OUT_KIND[k]}</td></tr>` +
           PL_OUTLETS.filter(r => r[1] === k)
             .map(
               r =>
                 `<tr><td class="n ${k}">${esc(r[0])}</td><td class="l">${esc(r[2])}</td><td>${esc(r[3])}</td><td class="l">${esc(r[4])}</td></tr>`,
             )
             .join(''),
       )
       .join('')}</table></div>`,
    ]);
  // 施工重點: one sheet, only what the drawings can't show
  sheets.push([
    '—',
    '施工重點（圖上看不出來的）',
    `<div class="pltext cols build"><h3>每座共通</h3><ul>${li(PL_BUILD.common)}</ul>${models.map(([k, d]) => `<h3>${plNo(k)}　${esc(d.title)}</h3><ul>${li(PL_BUILD[k] || [])}</ul>`).join('')}</div>`,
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
  document.title = '一樓平面圖';
}
function routePlans() {
  if (location.hash === '#plans' && world) openPlans();
  else closePlans();
}
addEventListener('hashchange', routePlans);
