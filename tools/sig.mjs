// usage: node sig.mjs <port> <outdir> [versions e.g. 0,1,2,3]
import { chromium } from 'playwright-core';
import fs from 'fs';
const [port, out, vs = '0,3'] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const exe = process.env.HOME + '/Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const b = await chromium.launch({ executablePath: exe, args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const pg = await b.newPage({ viewport: { width: 1300, height: 850 } }); const errs = []; pg.on('pageerror', e => errs.push(String(e)));
const url = `http://localhost:${port}/index.html`;
await pg.goto(url); await pg.addStyleTag({ content: '#hiddenList{display:none!important}' }); await pg.waitForTimeout(6000);
const snap = () => pg.evaluate(() => {
  world.group.updateMatrixWorld(true); const res = {}, hidden = [], seen = {};
  for (const o of world.group.children) {
    const n0 = o.userData.name || o.name || '?', k = (seen[n0] = (seen[n0] || 0) + 1), n = k > 1 ? n0 + '#' + k : n0;
    if (!o.visible || o.userData.state === 'hidden') { hidden.push(n); continue; }
    let h = 5381, cnt = 0; const add = s => { for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; };
    o.traverse(m => { if (!m.isMesh && !m.isLine && !m.isSprite) return; cnt++; const mt = Array.isArray(m.material) ? m.material[0] : m.material;
      add(m.geometry ? m.geometry.type + (m.geometry.attributes.position ? m.geometry.attributes.position.count : 0) : 's');
      add(m.matrixWorld.elements.map(v => Math.round(v * 50) / 50 + 0).join(','));
      if (mt) add((mt.color ? mt.color.getHexString() : '') + '|' + (mt.opacity ?? 1).toFixed(2) + '|' + (mt.map ? 1 : 0) + '|' + (mt.transparent ? 1 : 0) + (m.visible ? 'v' : 'h')); });
    res[n] = cnt + ':' + h + (o.userData.state === 'faded' ? 'f' : '');
  }
  return { vis: res, hidden };
});
const click = async sel => { if (await pg.$eval(sel, e => e.disabled)) return false; await pg.click(sel); await pg.waitForTimeout(350); return true; };
const R = { states: {}, never: null };
for (const v of vs.split(',')) {
  await click(`.versions button:has-text("${['現況','方案 1','方案 2','方案 3'][v]}")`); await pg.waitForTimeout(1500);
  R.states['v' + v] = await snap();
  for (const t of ['tgNight', 'tgFront']) { await click('#' + t); R.states[`v${v} ${t}`] = (await snap()).vis; await click('#' + t); }
  await click('[data-view="bird"]'); await pg.waitForTimeout(1500); await pg.screenshot({ path: `${out}/v${v}_bird.png` });
}
// option 3: every control
await click('.versions button:has-text("方案 3")'); await pg.waitForTimeout(1000);
const ever = new Set(), all = new Set();
const rec = async key => { const s = await snap(); R.states[key] = s.vis; for (const n in s.vis) ever.add(n); for (const n of [...Object.keys(s.vis), ...s.hidden]) all.add(n); };
await rec('3 start');
const attrs = async a => pg.$$eval(`[data-${a}]`, els => els.map(e => e.dataset[Object.keys(e.dataset)[0]]));
for (const p of await attrs('piano')) for (const s of await attrs('step')) { await click(`[data-piano="${p}"]`); if (await click(`[data-step="${s}"]`)) await rec(`piano ${p} step ${s}`); }
await click('[data-piano="no"]'); await click('[data-sofa="black"]'); await click('[data-step="4-3-2"]'); await rec('3 back');
for (const o of await attrs('office')) { await click(`[data-office="${o}"]`); await rec(`office ${o}`); }
await click('[data-office="10b"]');
for (const f of await attrs('floor')) { await click(`[data-floor="${f}"]`); await rec(`floor ${f}`); }
await click('[data-floor="straight"]'); await rec('3 end');
R.never = [...all].filter(n => !ever.has(n));
for (const v of await attrs('view')) { await click(`[data-view="${v}"]`); await pg.waitForTimeout(2200); await pg.screenshot({ path: `${out}/3_${v}.png` }); }
for (const d of ['tv_wall', 'tool', 'coat', 'divider']) {
  await pg.goto('about:blank'); await pg.goto(url + '#' + d); await pg.waitForTimeout(4000);
  R.states['detail ' + d] = await pg.evaluate(() => document.getElementById('dPanel').innerText.length + ':' + document.getElementById('dPanel').innerText.split('').reduce((h, c) => ((h << 5) + h + c.charCodeAt(0)) | 0, 5381));
  await pg.screenshot({ path: `${out}/d_${d}_closed.png` });
  await pg.click('[data-dact="open"]'); await pg.waitForTimeout(2500); await pg.screenshot({ path: `${out}/d_${d}_open.png` });
}
R.errors = errs;
fs.writeFileSync(`${out}/sig.json`, JSON.stringify(R, null, 1));
console.log('states', Object.keys(R.states).length, 'never shown', R.never.length, 'errors', errs.length ? errs : 0);
await b.close();
