import { chromium } from 'playwright-core';
import fs from 'fs';
const out = process.argv[2];
const img = n => `data:image/jpeg;base64,${fs.readFileSync('tvp/' + n + '.jpg').toString('base64')}`;
// all numbers in mm. X from the south end, y from the floor, z from the wall
const L = 2190, CAP = 131, D = 350, Y0 = 180, YC = 450, YT = 468, T = 18, BK = 18, YS = 306, Y4 = 250;
const doors = [[132.5, 611.5, 'L'], [614.5, 1093.5, 'L'], [1096.5, 1575.5, 'R'], [1578.5, 2188.5, 'R']], dy0 = 181.5, dy1 = 448.5;
const parts = [[604, 622], [1086, 1104], [1568, 1586]], bays = [[149, 604], [622, 1086], [1104, 1568], [1586, 2172]];
const outl = [[794, 914], [1276, 1396]], louv = [[704, 1004], [1186, 1486]], plate = [995, 1075];
const scr = [[226, 392], [526, 392], [226, 230], [526, 230], ...[854, 1336, 1879].flatMap(x => [[x - 150, 392], [x + 150, 392]])];
const r = v => Math.round(v * 10) / 10;
const mk = k => { // drawing helpers for one scale (k = paper mm per real mm)
  const fs_ = 3 / k, sw = 0.22 / k, tk = 1.2 / k;
  const Yp = y => YT - y;
  const t = (x, y, s, a = 'middle', rot = 0, cls = '') => `<text x="${r(x)}" y="${r(y)}" font-size="${r(fs_)}" text-anchor="${a}" class="${cls}"${rot ? ` transform="rotate(${rot} ${r(x)} ${r(y)})"` : ''}>${s}</text>`;
  const ln = (x1, y1, x2, y2, c = 'o') => `<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}" class="${c}"/>`;
  const rc = (x, y, w, h, c = 'o') => `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" class="${c}"/>`;
  const dH = (x1, x2, y, s, dy = -0.9 / k) => ln(x1, y, x2, y, 'd') + ln(x1, y - tk, x1, y + tk, 'd') + ln(x2, y - tk, x2, y + tk, 'd') + t((x1 + x2) / 2, y + dy, s ?? Math.round(x2 - x1), 'middle', 0, 'dt');
  const dV = (y1, y2, x, s, side = -1) => ln(x, y1, x, y2, 'd') + ln(x - tk, y1, x + tk, y1, 'd') + ln(x - tk, y2, x + tk, y2, 'd') + t(x + side * 0.9 / k, (y1 + y2) / 2, s ?? Math.round(Math.abs(y2 - y1)), 'middle', -90, 'dt');
  const note = (x, y, s, a = 'start') => t(x, y, s, a, 0, 'nt');
  const lead = (x1, y1, x2, y2, s, a = 'start') => ln(x1, y1, x2, y2, 'ld') + `<circle cx="${r(x1)}" cy="${r(y1)}" r="${r(0.5 / k)}" class="dot"/>` + note(x2 + (a === 'start' ? 1 : -1) / k, y2 + 1 / k, s, a);
  const svg = (x0, y0, w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${r(x0)} ${r(y0)} ${r(w)} ${r(h)}" style="width:${r(w * k)}mm;height:${r(h * k)}mm;--sw:${r(sw)}">${body}</svg>`;
  return { Yp, t, ln, rc, dH, dV, note, lead, svg, u: 1 / k };
};
// ---- sheet 1: plan and door elevation
let h = mk(1 / 7), u = h.u;
const scoop = (x0, x1, s) => { const yt = h.Yp(dy1), yb = h.Yp(dy0), X = d => (s === 'L' ? x0 + d : x1 - d), xs = s === 'L' ? x1 : x0; return `<path class="o door" d="M${X(0)} ${yb} L${xs} ${yb} L${xs} ${yt + 50} L${X(200)} ${yt + 50} C${X(140)} ${yt + 50} ${X(140)} ${yt} ${X(80)} ${yt} L${X(0)} ${yt} Z"/>`; };
const plan = h.svg(-250, -150, L + 500, D + 380,
  h.ln(-200, 0, L + 200, 0, 'wall') + h.note(L + 60, -12, '墙') +
  `<path class="o" d="M0 0 L${L} 0 L${L} ${D} L${CAP} ${D} A${CAP} ${CAP} 0 0 1 0 ${D - CAP} Z"/>` + h.ln(CAP, 0, CAP, D, 'o') +
  h.rc(CAP, 0, T, D - T, 'o bd') + h.rc(L - T, 0, T, D - T, 'o bd') + parts.map(([a, b]) => h.rc(a, BK, b - a, D - T - BK, 'o bd')).join('') + h.ln(CAP, D - T, L, D - T, 'h') +
  h.rc(149, 0, 455, BK, 'chan') + h.rc(1568, 0, 604, BK, 'chan') + h.rc(604, 0, 964, BK, 'h') +
  outl.map(([a, b]) => h.rc(a, 0, b - a, 6, 'o plate')).join('') + h.rc(plate[0], 0, 80, 6, 'o plate') +
  louv.map(([a, b]) => h.rc(a, 125, b - a, 100, 'h') + h.rc(a, 30, b - a, 30, 'vent')).join('') + h.rc(770, 0, 60, 30, 'hole') + h.rc(L - T, 0, T, 30, 'hole') +
  h.dH(0, L, -105, '2190（总长）') + h.dH(0, CAP, -55, '131') + bays.map(([a, b]) => h.dH(a, b, -55, String(b - a))).join('') +
  h.dV(0, D, -90, '350（深，含门）') + h.dV(0, D - CAP, -200, '220') +
  h.lead(400, BK / 2, 400, D + 130, '格 1、格 4：背板 18，贴墙', 'middle') + h.lead(1300, BK / 2, 1160, D + 200, '格 2、3：下层没有背板（虚线＝上层那条背板，高 126），墙上的插座、出线盖板直接露出来', 'middle') + h.lead(1336, 45, 1336, D + 130, '台面散热孔（格 2、格 3 各一条，靠墙）：位置示意，开孔尺寸待定', 'middle') +
  h.lead(40, D - 40, -40, D + 90, '朝客厅的角做圆弧，台面同弧', 'start') + h.lead(854, 175, 640, D + 60, '底板透气孔（两处）：位置示意，开孔尺寸待定', 'middle') + h.lead(800, 20, 560, 110, '格 2 底板靠墙U 形缺口 60 × 30', 'end') +
  h.lead(L - 9, 15, L - 120, 120, '北侧板靠墙缺口 30 × 50', 'end') +
  h.note(1800, D + 60, '正面（门朝客厅）', 'middle') + h.note(-200, 50, '南') + h.note(L + 40, 50, '北（靠高柜）') +
  h.note(376, 250, '格 1', 'middle') + h.note(854, 300, '格 2', 'middle') + h.note(1336, 300, '格 3', 'middle') + h.note(1879, 250, '格 4', 'middle'));
const front = h.svg(-250, -150, L + 500, YT + 300,
  h.ln(-200, YT, L + 200, YT, 'wall') + h.rc(0, 0, L, 18, 'o wood') + h.rc(0, 18, CAP, 270, 'o door') +
  doors.map(([a, b, s], i) => (i === 1 || i === 2 ? scoop(a, b, s) : h.rc(a, h.Yp(dy1), b - a, dy1 - dy0, 'o door')) + `<path class="sw" d="M${s === 'L' ? a : b} ${h.Yp(dy1)} L${s === 'L' ? b : a} ${h.Yp((dy0 + dy1) / 2)} L${s === 'L' ? a : b} ${h.Yp(dy0)}"/>` + h.note((a + b) / 2, 180, `门 ${i + 1}`, 'middle')).join('') +
  h.dH(0, L, -110, '2190') + h.dH(0, CAP, 330, '131', 26) + doors.map(([a, b]) => h.dH(a, b, 330, String(b - a), 26)).join('') +
  h.dV(0, 18, L + 60, '18', 1) + h.dV(18, 288, L + 60, '270', 1) + h.dV(288, YT, L + 60, '180（离地）', 1) + h.dV(0, 288, L + 170, '288（柜高）', 1) + h.dV(h.Yp(dy1), h.Yp(dy0), -60, '门高 267') +
  h.dH(614.5, 694.5, 75, '80', 26) + h.dH(694.5, 814.5, 75, '120', 26) + h.dV(19.5, 69.5, 1050, '50', 1) +
  h.lead(950, 50, 950, -50, '门 2、3 上缘往中缝低 50：平 80 → 曲线 120 → 平到中缝（透气、当拉手）', 'middle') +
  h.lead(60, 150, -60, 380, '圆弧端：封闭，不开门', 'start') + h.lead(1950, 9, 1950, -50, '台面 18 厚，烟棕红橡', 'middle') + h.note(-200, YT - 10, '地面'));
// ---- sheet 2: interior and back
const inside = (back) => { const X = x => x, R = (a, b, y1, y2, c) => h.rc(Math.min(X(a), X(b)), h.Yp(y2), Math.abs(b - a), y2 - y1, c);
  return h.ln(-200, YT, L + 200, YT, 'wall') + R(0, L, YC, YT, 'o wood') + R(0, CAP, Y0, YC, 'o door') + R(CAP, L, Y0, YC, 'o') +
    R(CAP + T, L - T, Y0 + T, YC - T, 'wf') +
    R(149, 604, 198, 432, 'o bd') + R(604, 1568, YS, 432, 'o bd') + R(1568, 2172, Y4, 432, 'o bd') +
    outl.map(([a, b]) => R(a, b, 208, 278, back ? 'box' : 'o plate')).join('') + R(plate[0], plate[1], 208, 288, back ? 'box' : 'o plate') +
    (back ? '' : parts.map(([a, b]) => R(a, b, Y0 + T, YC - T, 'o')).join('') + bays.map(([a, b]) => R(a, b, 306, 324, 'o shelf')).join('')) +
    (back ? parts.map(([a, b]) => R(a, b, Y0 + T, YC - T, 'h')).join('') : '') +
    R(L - T, L, 200, 250, 'hole') + R(770, 830, Y0, Y0 + T, 'hole') +
    scr.map(([x, y]) => `<circle cx="${X(x)}" cy="${h.Yp(y)}" r="7" class="scr"/>`).join('') +
    (back ? '' : louv.map(([a, b]) => R(a, b, Y0, Y0 + T, 'vent') + R(a, b, YC - T, YT, 'vent')).join('')); };
const inner = h.svg(-250, -150, L + 500, YT + 300, inside(false) +
  bays.map(([a, b]) => h.dH(a, b, 345, String(Math.round(b - a)), 26)).join('') + h.dV(h.Yp(432), h.Yp(198), -60, '净高 234') + h.dV(h.Yp(306), h.Yp(198), 250, '108') + h.dV(h.Yp(432), h.Yp(324), 250, '108') +
  h.dV(h.Yp(432), h.Yp(YS), 730, '126') + h.dV(h.Yp(432), h.Yp(Y4), 2050, '182') + h.dV(h.Yp(Y4), h.Yp(198), 2050, '52') +
  h.dH(0, L, -60, '2190') +
  bays.map(([a, b]) => h.note((a + b) / 2, h.Yp(330), '活', 'middle')).join('') +
  h.lead(390, h.Yp(260), 300, -20, '格 1：背板到底', 'middle') + h.lead(1000, h.Yp(380), 1000, -20, '格 2、3：只有上层有背板（高 126），下层不做背板', 'middle') + h.lead(1800, h.Yp(380), 1800, -20, '格 4：背板做到离地 250，底下留 52 走线', 'middle') +
  h.lead(1336, h.Yp(243), 1500, 400, '墙上的插座、出线盖板（水电做，不在柜体上）', 'middle') + h.lead(854, h.Yp(189), 854, 400, '底板透气孔', 'middle') + h.lead(1336, h.Yp(459), 1336, -105, '顶板＋台面散热孔（格 2、格 3）：开孔尺寸待定，散热片自备', 'middle') +
  h.lead(L - 9, h.Yp(225), L + 30, 330, '缺口 30 × 50') + h.lead(226, h.Yp(230), 150, 400, '● 从背板锁墙的位置（示意）', 'middle'));
const backv = h.svg(-250, -110, L + 500, YT + 230, inside(true) +
  h.dH(604, 1568, 345, '964（格 2、3）', 26) + h.dH(1568, 2172, 345, '604（格 4）', 26) + h.dH(149, 604, 345, '455（格 1）', 26) + h.dH(0, L, -60, '2190') +
  h.dV(h.Yp(432), h.Yp(YS), 730, '126') + h.dV(h.Yp(432), h.Yp(Y4), 2050, '182') + h.dV(h.Yp(432), h.Yp(198), 250, '234') +
  h.lead(900, h.Yp(250), 900, 400, '格 2、3 下层：没有背板（灰色＝墙上的插座、出线盖板）', 'middle') + h.lead(1900, h.Yp(224), 1900, -20, '格 4 底下留 52', 'middle') + h.lead(376, h.Yp(300), 376, -20, '格 1 到底', 'middle') +
  h.lead(800, h.Yp(189), 640, 400, '格 2 底板靠墙U 形缺口 60 × 30', 'end') + h.lead(L - 9, h.Yp(225), L + 30, 330, '北侧板缺口 30 × 50') + h.note(-200, 60, '南') + h.note(L + 150, 60, '北'));
// ---- sheet 3: sections
h = mk(1 / 4.5);
const sec = (kind) => { const Y = h.Yp, R = (z1, z2, y1, y2, c) => h.rc(z1, Y(y2), z2 - z1, y2 - y1, c); let s = h.ln(0, -40, 0, YT, 'wall') + h.ln(-60, YT, D + 80, YT, 'wall') + R(0, D, YC, YT, 'o wood') + R(BK, D - T, YC - T, YC, 'o bd') + R(0, D - T, Y0, Y0 + T, 'o bd');
  if (kind === 'A') s += `<path class="o bd" d="M${D - T} ${Y(dy0)} L${D} ${Y(dy0)} L${D} ${Y(dy1 - 50)} L${D - T} ${Y(dy1 - 50)} Z"/>` + h.ln(D - T, Y(dy1), D, Y(dy1), 'h') + h.ln(D - T, Y(dy1 - 50), D - T, Y(dy1), 'h') + h.ln(D, Y(dy1 - 50), D, Y(dy1), 'h');
  else s += R(D - T, D, dy0, dy1, 'o bd');
  if (kind === 'A') s += R(0, BK, YS, 450, 'o bd') + R(BK + 10, 312, 306, 324, 'o shelf') + R(0, 6, 208, 278, 'o plate') + R(-45, 0, 213, 273, 'box') + R(30, 60, 432, YT, 'vent') + `<circle cx="-4" cy="${Y(392)}" r="5" class="scr"/>` + h.ln(-30, Y(392), BK, Y(392), 'ld') +
    h.dV(Y(432), Y(YS), 60, '126', 1) + h.dH(BK, BK + 10, Y(324) - 14, '10') + h.dH(BK + 10, 312, Y(324) - 40, '284（活动层板深）') +
    h.lead(9, Y(380), 150, Y(390), '上层背板 18，贴墙、锁墙') + h.lead(4, Y(243), 110, Y(225), '墙上的插座（水电做）；下层没有背板') + h.lead(BK + 5, Y(315), 150, Y(345), '层板后缘留 10，电线往下') + h.lead(45, Y(455), 150, Y(414), '散热孔穿过台面和顶板（尺寸待定）') + h.lead(D - 9, Y(dy1 - 25), D + 20, Y(dy1 + 60), '上缘低 50');
  if (kind === 'B') s += R(0, BK, Y4, 450, 'o bd') + R(BK, 312, 306, 324, 'o shelf') + `<circle cx="-4" cy="${Y(392)}" r="5" class="scr"/>` + h.ln(-30, Y(392), BK, Y(392), 'ld') +
    h.dV(Y(432), Y(Y4), 60, '182', 1) + h.dV(Y(Y4), Y(198), 60, '52', 1) + h.dH(BK, 312, Y(324) - 40, '294（活动层板深）') + h.lead(9, Y(380), 110, Y(400), '背板 18，贴墙、锁墙') + h.lead(9, Y(224), 110, Y(215), '底下留 52 走线（网线、光纤）');
  if (kind === 'C') s += R(0, BK, 198, 450, 'o bd') + R(BK, 312, 306, 324, 'o shelf') + `<circle cx="-4" cy="${Y(392)}" r="5" class="scr"/>` + h.ln(-30, Y(392), BK, Y(392), 'ld') + `<circle cx="-4" cy="${Y(230)}" r="5" class="scr"/>` + h.ln(-30, Y(230), BK, Y(230), 'ld') + h.dH(BK, 312, Y(324) - 40, '294（活动层板深）') + h.lead(9, Y(350), 110, Y(400), '背板 18 到底，贴墙、锁墙');
  s += h.dH(0, D, -30, '350') + h.dH(D - T, D, Y(Y0) + 28, '18', 14) + h.dH(0, BK, Y(Y0) + 28, '18', 14) + h.dV(0, 18, D + 50, '18', 1) + h.dV(18, 288, D + 50, '270', 1) + h.dV(288, YT, D + 50, '180', 1) + h.note(-50, 100, '墙', 'middle') + h.note(D + 60, YT - 8, '地面');
  return h.svg(-90, -75, D + 210, YT + 110, s); };
const fig = (s, c) => `<figure>${s}<figcaption>${c}</figcaption></figure>`;
const tbl = (hd, rows) => `<table><thead><tr>${hd.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(rw => `<tr>${rw.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const N = 4, sheet = (no, t, sc, body) => `<section><header><b>电视悬空柜</b><span>${t}</span></header><div class="body">${body}</div><footer><div><b>工程名称</b>1F 定制柜</div><div><b>图名</b>${t}</div><div><b>比例</b>${sc}</div><div><b>单位</b>mm</div><div><b>图号</b>${no} / ${N}</div></footer></section>`;
const html = `<!doctype html><meta charset="utf-8"><style>
@page{size:A3 landscape;margin:9mm}*{box-sizing:border-box}body{margin:0;font-family:'PingFang SC',sans-serif;color:#111;font-size:9.5pt}
section{height:279mm;display:flex;flex-direction:column;page-break-after:always;border:.4mm solid #111}section:last-child{page-break-after:auto}
header{display:flex;gap:8mm;align-items:baseline;padding:2.5mm 4mm;border-bottom:.3mm solid #111}header b{font-size:14pt}header span{font-size:11pt}
.body{flex:1;display:flex;flex-wrap:wrap;gap:3mm 8mm;align-items:center;justify-content:center;padding:3mm;overflow:hidden}
footer{display:flex;border-top:.3mm solid #111}footer div{padding:1.5mm 4mm;border-right:.2mm solid #111;font-size:8.5pt}footer b{margin-right:2mm;color:#555;font-weight:400}
figure{margin:0;text-align:center}figcaption{font-size:9.5pt;font-weight:600;margin-top:1mm}
svg{display:block}svg *{vector-effect:none}.o{fill:#fff;stroke:#111;stroke-width:var(--sw)}.door{fill:#f6efe4}.wood{fill:#b89a80}.bd{fill:#e9e2d6}.shelf{fill:#dfe9f2}.plate{fill:#fff}
.h{fill:none;stroke:#555;stroke-width:var(--sw);stroke-dasharray:calc(var(--sw)*6) calc(var(--sw)*4)}.chan{fill:#e9e2d6;stroke:#111;stroke-width:var(--sw)}.chan2{fill:#f7e3a1;stroke:#a07a00;stroke-width:var(--sw)}
.hole{fill:#222}.wf{fill:#efefef;stroke:none}.scr{fill:#111}.box{fill:#9aa0a6;stroke:#555;stroke-width:var(--sw)}.vent{fill:#888}.wall{stroke:#111;stroke-width:calc(var(--sw)*3)}.d{stroke:#b4532a;stroke-width:calc(var(--sw)*.8);fill:none}.dt{fill:#b4532a}
.ld{stroke:#333;stroke-width:calc(var(--sw)*.7)}.dot{fill:#333}.nt{fill:#111}.sw{fill:none;stroke:#888;stroke-width:calc(var(--sw)*.7);stroke-dasharray:calc(var(--sw)*8) calc(var(--sw)*5)}
table{border-collapse:collapse;font-size:8.6pt}th,td{border:.2mm solid #444;padding:.9mm 2.2mm;text-align:left;vertical-align:top}th{background:#eee}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:4mm 8mm;align-items:start;width:100%;align-self:start}.cols h3{margin:0 0 1.2mm;font-size:10.5pt}.cols ol{margin:0;padding-left:5mm;line-height:1.55}
.pics{display:grid;grid-template-columns:1fr 1fr;gap:4mm;width:100%}.pics img{width:100%;max-height:112mm;object-fit:cover;border:.2mm solid #999}
</style>
${sheet(1, '正立面内部结构图・背板图', '1 : 7', fig(inner, '正立面：内部结构图（拿掉门板）') + fig(backv, '背板图（同样从正面看；拿掉门板、层板，立板画虚线）'))}
${sheet(2, '平面图・正立面门板图', '1 : 7', fig(plan, '平面图（在层板下面剖切，从上往下看；墙在上）') + fig(front, '正立面：门板图'))}
${sheet(3, '剖面图', '1 : 4.5', fig(sec('A'), 'A–A：格 2、格 3（下层不做背板）') + fig(sec('B'), 'B–B：格 4（底下留 52 走线）') + fig(sec('C'), 'C–C：格 1'))}
${sheet(4, '3D 参考图', '—', `<div class="pics">${fig(`<img src="${img('p1')}">`, '外观')}${fig(`<img src="${img('p2')}">`, '门打开')}${fig(`<img src="${img('p3')}">`, '背面（从墙那侧看）')}${fig(`<img src="${img('p4')}">`, '背面近看：格 2、3 下层没有背板，格 4 底下留 52')}</div>`)}`;
fs.writeFileSync('tvcad.html', html);
const b = await chromium.launch({ executablePath: process.env.HOME + '/Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing' });
const pg = await b.newPage(); await pg.goto('file://' + process.cwd() + '/tvcad.html'); await pg.waitForTimeout(800);
await pg.pdf({ path: out, format: 'A3', landscape: true, printBackground: true, preferCSSPageSize: true });
await pg.setViewportSize({ width: 1587, height: 1123 });
await b.close();
