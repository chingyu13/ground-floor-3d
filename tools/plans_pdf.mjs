import { chromium } from 'playwright-core';
const exe = process.env.HOME + '/Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const b = await chromium.launch({ executablePath: exe, args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const pg = await b.newPage({ viewport: { width: 1700, height: 1200 } }); pg.setDefaultTimeout(240000); const errs = []; pg.on('pageerror', e => errs.push(String(e)));
// optional 5th argument: the house version to draw from (4 = 方案 4, whose TV sheet is the second version)
if (process.argv[5]) {
  await pg.goto('file://' + process.argv[2] + '?only=' + process.argv[3]); await pg.waitForTimeout(6000);
  await pg.click(`.versions button[data-v="${process.argv[5]}"]`); await pg.waitForTimeout(2000);
  await pg.evaluate(() => (location.hash = '#plans')); await pg.waitForTimeout(7000);
} else { await pg.goto('file://' + process.argv[2] + '?only=' + process.argv[3] + '#plans'); await pg.waitForTimeout(7000); }
console.log('overflow', await pg.$$eval('.plsheet', e => e.map((s, i) => [i + 1, s.querySelector('.plbody').scrollHeight - s.querySelector('.plbody').clientHeight, s.querySelector('.plbody').scrollWidth - s.querySelector('.plbody').clientWidth].join(' '))));
console.log(await pg.$$eval('.pltb', e => e.map(x => x.children[1].innerText)));
const els = await pg.$$('.plsheet'); for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: `cn${i + 1}.png` });
await pg.pdf({ path: process.argv[4], format: 'A3', landscape: true, printBackground: true, preferCSSPageSize: true });
console.log(errs); await b.close();
