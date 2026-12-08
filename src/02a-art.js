// ---------- the family's wall pieces, drawn (no photos); same proportions as the old photo crops
const BRUSH = '"Kaiti TC", "STKaiti", "BiauKai", "DFKai-SB", "KaiTi", "Songti TC", serif';
function artCanvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  return c;
}
function speckle(g, x, y, w, h, n, cols, size, seed) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    g.fillStyle = cols[(r() * cols.length) | 0];
    g.globalAlpha = 0.25 + r() * 0.5;
    g.beginPath();
    g.arc(x + r() * w, y + r() * h, size * (0.3 + r()), 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 1;
}
function seal(g, x, y, s, text) {
  g.fillStyle = '#b3261e';
  g.fillRect(x, y, s, s);
  g.fillStyle = '#f4e9dc';
  g.font = `${s * 0.42}px ${BRUSH}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  [...text].forEach((ch, i) => g.fillText(ch, x + s * (i < 2 ? 0.72 : 0.28), y + s * (i % 2 ? 0.72 : 0.28)));
}
// columns of characters, right to left
function columns(g, text, x0, y0, colW, rowH, perCol, font, color) {
  g.font = font;
  g.fillStyle = color;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  [...text].forEach((ch, i) => g.fillText(ch, x0 - Math.floor(i / perCol) * colW, y0 + (i % perCol) * rowH));
}
const SUTRA =
  '觀自在菩薩行深般若波羅蜜多時照見五蘊皆空度一切苦厄舍利子色不異空空不異色色即是空空即是色受想行識亦復如是舍利子是諸法空相不生不滅不垢不淨不增不減是故空中無色無受想行識無眼耳鼻舌身意無色聲香味觸法無眼界乃至無意識界無無明亦無無明盡乃至無老死亦無老死盡無苦集滅道無智亦無得以無所得故菩提薩埵依般若波羅蜜多故心無罣礙無罣礙故無有恐怖遠離顛倒夢想究竟涅槃三世諸佛依般若波羅蜜多故得阿耨多羅三藐三菩提故知般若波羅蜜多是大神咒是大明咒是無上咒是無等等咒能除一切苦真實不虛故說般若波羅蜜多咒即說咒曰揭諦揭諦波羅揭諦波羅僧揭諦菩提薩婆訶';
function artSutra() {
  // 心經: red script on cream paper, a beige cloth mount with gold flecks
  return artCanvas(1536, 584, (g, w, h) => {
    g.fillStyle = '#e9e3d6';
    g.fillRect(0, 0, w, h);
    speckle(g, 0, 0, w, h, 1400, ['#c9ab7c', '#b8956a', '#d8c4a0'], 2.2, 3);
    g.fillStyle = '#e2d3bd';
    g.fillRect(165, 30, w - 330, h - 60);
    g.fillStyle = '#f5f0e4';
    g.fillRect(170, 68, w - 340, h - 150);
    speckle(g, 170, 68, w - 340, h - 150, 260, ['#d9b98c', '#e3cfae'], 2, 5);
    g.strokeStyle = '#8f8a80';
    g.lineWidth = 1.5;
    g.strokeRect(170, 68, w - 340, h - 150);
    const red = '#c8452d';
    columns(g, '般若波羅蜜多心經', 1300, 108, 0, 31, 99, `bold 30px ${BRUSH}`, red);
    columns(g, SUTRA, 1252, 108, 46, 31, 13, `bold 28px ${BRUSH}`, red);
    columns(g, '歲在癸未年夏', 1252 - 46 * 21, 140, 0, 30, 99, `24px ${BRUSH}`, red);
    seal(g, 1310, 395, 30, '心經印記');
    seal(g, 198, 448, 26, '書者之印');
  });
}
function artCrane() {
  // 鶴衝天: black brush on tan flecked paper, a small inscription and seal
  return artCanvas(386, 2048, (g, w, h) => {
    g.fillStyle = '#c9b48d';
    g.fillRect(0, 0, w, h);
    speckle(g, 0, 0, w, h, 420, ['#f6f1e6', '#ffffff'], 2.2, 7);
    g.fillStyle = '#16110e';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `bold 300px ${BRUSH}`;
    g.lineWidth = 14;
    g.strokeStyle = '#16110e';
    for (const [ch, y] of [
      ['鶴', 340],
      ['衝', 760],
      ['天', 1150],
    ]) {
      g.strokeText(ch, w / 2, y);
      g.fillText(ch, w / 2, y);
    }
    columns(g, '鶴立雞群一飛衝天', 300, 1390, 62, 62, 4, `bold 54px ${BRUSH}`, '#1d1712');
    columns(g, '庚辰仲夏', 120, 1440, 0, 46, 9, `40px ${BRUSH}`, '#1d1712');
    seal(g, 98, 1650, 44, '鶴天之印');
  });
}
function petal(g, len, wid) {
  g.beginPath();
  g.moveTo(0, 0);
  g.bezierCurveTo(wid, -len * 0.3, wid * 1.1, -len * 0.85, 0, -len);
  g.bezierCurveTo(-wid * 1.1, -len * 0.85, -wid, -len * 0.3, 0, 0);
}
function artCosmos() {
  // a framed cosmos print: gilt frame with a rope moulding, dark garden behind one pink flower
  return artCanvas(495, 640, (g, w, h) => {
    const fr = g.createLinearGradient(0, 0, w, h);
    fr.addColorStop(0, '#c08a43');
    fr.addColorStop(0.5, '#8d5a26');
    fr.addColorStop(1, '#b07a3a');
    g.fillStyle = fr;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#5e3a17';
    g.lineWidth = 3;
    g.setLineDash([7, 5]);
    g.strokeRect(40, 42, w - 80, h - 84);
    g.setLineDash([]);
    const x0 = 58,
      y0 = 62,
      pw = w - 116,
      ph = h - 124;
    const bg = g.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, 360);
    bg.addColorStop(0, '#2f4532');
    bg.addColorStop(1, '#151f18');
    g.fillStyle = bg;
    g.fillRect(x0, y0, pw, ph);
    const r = rng(11);
    for (let i = 0; i < 26; i++) {
      g.fillStyle = ['#7a4560', '#d7d1c8', '#5d7a4f', '#a85a77'][(r() * 4) | 0];
      g.globalAlpha = 0.18 + r() * 0.25;
      g.beginPath();
      g.arc(x0 + r() * pw, y0 + r() * ph, 6 + r() * 16, 0, Math.PI * 2);
      g.fill();
    } // out-of-focus flowers
    g.globalAlpha = 1;
    g.strokeStyle = '#41633a';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(w / 2 + 4, 330);
    g.quadraticCurveTo(w / 2 - 30, 450, w / 2 - 50, y0 + ph);
    g.stroke();
    g.save();
    g.translate(w / 2 + 2, 312);
    for (let i = 0; i < 8; i++) {
      g.save();
      g.rotate((i / 8) * Math.PI * 2 + 0.2);
      const pg = g.createLinearGradient(0, 0, 0, -140);
      pg.addColorStop(0, '#f4dbe9');
      pg.addColorStop(0.6, '#d88bb8');
      pg.addColorStop(1, '#a9457f');
      g.fillStyle = pg;
      petal(g, 135 + (i % 3) * 8, 44);
      g.fill();
      g.restore();
    }
    g.fillStyle = '#b07a2a';
    g.beginPath();
    g.arc(0, 0, 28, 0, Math.PI * 2);
    g.fill();
    speckle(g, -22, -22, 44, 44, 70, ['#e2b64a', '#7a4a17'], 2.2, 13);
    g.restore();
    g.fillStyle = '#e9e4da';
    g.font = 'italic 22px Georgia, serif';
    g.textAlign = 'left';
    g.fillText('2026', 86, 140);
  });
}
function artFuji() {
  // the cloth landscape: snowy mountain over a lake, cherry blossom, a red pagoda on the right
  return artCanvas(640, 709, (g, w, h) => {
    g.fillStyle = '#e6e3dc';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#cfcbc2';
    g.lineWidth = 1;
    for (let x = 0; x < w; x += 12)
      for (let y = 0; y < h; y += 12) {
        g.strokeRect(x + 3, y + 3, 6, 6);
      } // woven border pattern
    const x0 = 50,
      y0 = 45,
      pw = 530,
      ph = 605;
    g.save();
    g.beginPath();
    g.rect(x0, y0, pw, ph);
    g.clip();
    const sky = g.createLinearGradient(0, y0, 0, 330);
    sky.addColorStop(0, '#6fa3cf');
    sky.addColorStop(1, '#d9e4ea');
    g.fillStyle = sky;
    g.fillRect(x0, y0, pw, ph);
    const mt = g.createLinearGradient(0, 180, 0, 330);
    mt.addColorStop(0, '#5f7f9c');
    mt.addColorStop(1, '#3d5f7a');
    g.fillStyle = mt;
    g.beginPath();
    g.moveTo(x0, 300);
    g.lineTo(215, 186);
    g.lineTo(285, 184);
    g.lineTo(470, 290);
    g.lineTo(x0 + pw, 300);
    g.lineTo(x0 + pw, 340);
    g.lineTo(x0, 340);
    g.fill();
    g.fillStyle = '#f4f6f8';
    g.beginPath();
    g.moveTo(150, 242);
    g.lineTo(215, 186);
    g.lineTo(285, 184);
    g.lineTo(370, 236);
    for (let x = 370; x > 150; x -= 22) g.lineTo(x - 11, 244 + ((x / 22) % 2) * 14);
    g.fill(); // snow cap
    g.fillStyle = '#7fa3b4';
    g.fillRect(x0, 330, pw, 95); // lake
    g.fillStyle = '#2f3f3a';
    for (const [x, y, s] of [
      [110, 360, 40],
      [240, 348, 20],
      [320, 352, 26],
      [200, 378, 18],
    ])
      g.fillRect(x, y, s, 5);
    const r = rng(21);
    g.fillStyle = '#2f5a3b';
    for (let i = 0; i < 7; i++) {
      const x = 390 + i * 26,
        tH = 70 + r() * 40;
      g.beginPath();
      g.moveTo(x, 470);
      g.lineTo(x + 14, 470 - tH);
      g.lineTo(x + 28, 470);
      g.fill();
    } // cypress behind the pagoda
    const px = 530; // the pagoda's axis, cut by the right edge
    for (const [y, bw] of [
      [140, 110],
      [255, 135],
      [365, 160],
    ]) {
      g.fillStyle = '#f1ebe0';
      g.fillRect(px - bw / 2, y + 8, bw, 70);
      g.fillStyle = '#c23b22';
      for (let x = px - bw / 2 + 8; x < px + bw / 2; x += 22) g.fillRect(x, y + 12, 5, 62); // red posts
      g.fillRect(px - bw / 2, y + 46, bw, 7); // railing
      g.fillStyle = '#3a3d42';
      g.beginPath();
      g.moveTo(px - bw / 2 - 45, y - 6);
      g.quadraticCurveTo(px - bw / 2 - 10, y + 6, px - bw / 2 + 10, y - 22);
      g.lineTo(px + bw / 2 - 10, y - 22);
      g.quadraticCurveTo(px + bw / 2 + 10, y + 6, px + bw / 2 + 45, y - 6);
      g.lineTo(px + bw / 2 + 30, y + 10);
      g.lineTo(px - bw / 2 - 30, y + 10);
      g.fill(); // roof with upswept eaves
      g.fillStyle = '#c23b22';
      g.fillRect(px - bw / 2 - 30, y + 9, bw + 60, 4);
    }
    for (let i = 0; i < 1600; i++) {
      const x = x0 + r() * pw * 0.8,
        y = 420 + r() * 230;
      g.fillStyle = ['#f2c6d8', '#e9a6c2', '#f7dce7', '#d987ab'][(r() * 4) | 0];
      g.globalAlpha = 0.8;
      g.beginPath();
      g.arc(x, y, 4 + r() * 7, 0, Math.PI * 2);
      g.fill();
    } // cherry blossom
    g.globalAlpha = 1;
    g.strokeStyle = '#4a3328';
    g.lineWidth = 4;
    for (const [x, y] of [
      [150, 640],
      [330, 640],
      [470, 640],
    ]) {
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + 10, y - 60, x - 30, y - 110);
      g.stroke();
    }
    g.restore();
  });
}
function artCalendar() {
  // the wall calendar on December 2026: a snowy park photo over the month grid
  return artCanvas(400, 660, (g, w, h) => {
    g.fillStyle = '#eceae6';
    g.fillRect(0, 0, w, h);
    const sky = g.createLinearGradient(0, 60, 0, 280);
    sky.addColorStop(0, '#3f6fb2');
    sky.addColorStop(0.7, '#f0c48a');
    g.fillStyle = sky;
    g.fillRect(10, 62, 345, 360);
    g.fillStyle = '#9b6f5d';
    const r = rng(31);
    for (let x = 20; x < 340; x += 18) {
      const bh = 25 + r() * 60;
      g.fillRect(x, 255 - bh, 15, bh);
    } // skyline
    g.fillRect(222, 160, 10, 95);
    g.fillRect(240, 160, 10, 95); // twin towers
    g.fillStyle = '#eef1f5';
    g.fillRect(10, 255, 345, 167); // snow
    g.fillStyle = '#b9c4d6';
    g.beginPath();
    g.moveTo(150, 422);
    g.lineTo(200, 270);
    g.lineTo(225, 270);
    g.lineTo(300, 422);
    g.fill(); // path
    g.strokeStyle = '#3a2c25';
    g.lineWidth = 3;
    for (const x of [40, 90, 300]) {
      g.beginPath();
      g.moveTo(x, 300);
      g.lineTo(x + 8, 120);
      g.stroke();
    }
    g.fillStyle = '#fafafa';
    g.fillRect(10, 422, 380, 200);
    g.fillStyle = '#555';
    g.textAlign = 'center';
    g.font = '24px Georgia, serif';
    g.fillText('2026', 200, 446);
    g.textAlign = 'left';
    g.font = '18px Georgia, serif';
    g.fillText('12  December', 30, 472);
    const days = ['日', '一', '二', '三', '四', '五', '六'];
    g.font = '13px sans-serif';
    days.forEach((d, i) => {
      g.fillStyle = i ? '#555' : '#c0392b';
      g.fillText(d, 36 + i * 50, 496);
    });
    g.font = '15px sans-serif';
    for (let d = 1; d <= 31; d++) {
      const k = d + 1,
        c = k % 7; // 2026-12-01 is a Tuesday
      g.fillStyle = c ? '#444' : '#c0392b';
      g.fillText(String(d), 34 + c * 50, 520 + Math.floor(k / 7) * 22);
    }
  });
}
function artLedClock() {
  // the LED calendar clock: red digits in black windows on a grey oval
  return artCanvas(400, 370, (g, w, h) => {
    g.fillStyle = '#3c3d40';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#c9cbcd';
    g.beginPath();
    g.ellipse(w / 2, h / 2 + 5, 180, 140, -0.08, 0, Math.PI * 2);
    g.fill();
    const led = (x, y, ww, hh, txt, size) => {
      g.fillStyle = '#1a1112';
      g.fillRect(x, y, ww, hh);
      g.fillStyle = '#ff3b30';
      g.shadowColor = '#ff3b30';
      g.shadowBlur = 6;
      g.font = `bold ${size}px "Courier New", monospace`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(txt, x + ww / 2, y + hh / 2 + 1);
      g.shadowBlur = 0;
    };
    const label = (x, y, t, c = '#333') => {
      g.fillStyle = c;
      g.font = '15px sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(t, x, y);
    };
    led(118, 96, 56, 24, '2026', 20);
    label(186, 108, '年');
    led(206, 96, 30, 24, '12', 20);
    label(248, 108, '月');
    led(266, 96, 30, 24, '08', 20);
    label(308, 108, '日');
    g.fillStyle = '#1a1112';
    g.fillRect(70, 145, 260, 66);
    label(98, 178, '時間', '#e8e8e8');
    led(132, 152, 84, 52, '20', 46);
    led(230, 152, 84, 52, '26', 46);
    label(150, 245, '星期');
    led(176, 233, 24, 24, '2', 20);
    label(240, 245, '溫度');
    led(264, 233, 30, 24, '22', 20);
    label(306, 245, '度');
  });
}
// stand in for the old photo files under the same keys
function drawArt() {
  Object.assign(PHOTOS, {
    sutra: artSutra(),
    crane: artCrane(),
    cosmos: artCosmos(),
    fuji: artFuji(),
    calendar: artCalendar(),
    ledclock: artLedClock(),
  });
}
