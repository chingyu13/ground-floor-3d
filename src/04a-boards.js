// The real boards, from the owner's photos of the samples side by side (2026-12-25; woods again 2026-12-27, light on and off), balanced on the cream sample; hex = as seen on screen
const SAMPLE = {
  cream: { hex: '#f7f1e4', name: '奶油白（暖逸）' },
  redoak: { hex: '#7b5c4c', name: '煙棕紅橡（暖逸）', line: '#553b30', hi: '#94735f', n: 300 },
  walnut: { hex: '#6a5448', name: '胡桃木（暖逸）', line: '#49372f', hi: '#806554', n: 220, band: 0.16 },
  beige: { hex: '#efe3d2', name: 'U115 ST9 克拉米色（EGGER，台灣廠商）' },
  dark: { hex: '#50433b', name: 'H1369 ST40 卡塞拉栗黑橡木（EGGER，台灣廠商）', line: '#382d27', hi: '#66574c', n: 260 },
  andalusia: {
    hex: '#8c664c',
    name: 'H7536 STU9 安達盧西亞核桃木（EGGER，台灣廠商）',
    line: '#4b3325',
    hi: '#a88062',
    n: 240,
    band: 0.16,
    streaks: 9,
  }, // tool cabinet (owner 2026-12-27)
  // the family's own wood cabinet: body, mouldings in shade, top edge
  oldwood: { hex: '#6b3f25', name: '舊實木鞋櫃', line: '#4a2813', hi: '#834f2f', n: 200, band: 0.12 },
  oldwoodDeep: { hex: '#5b341d', name: '舊實木鞋櫃', line: '#40220f', hi: '#6e4127', n: 160 },
  oldwoodLite: { hex: '#7d4a2b', name: '舊實木鞋櫃', line: '#5a3219', hi: '#956040', n: 200 },
};
// how much of the colour goes on the material so that the lit front reads as the sample: [light boards, wood, own glow of the light boards]
const SAMPLE_LIT = { house: [0.9, 0.95, 0.12], page: [0.75, 0.75, 0.06] };
function sampleMat(key, scene = 'house', side = THREE.FrontSide) {
  return smat(`board ${key} ${scene} ${side}`, () => {
    const b = SAMPLE[key],
      [light, wood, glow] = SAMPLE_LIT[scene],
      m = new THREE.MeshStandardMaterial({ roughness: b.line ? 0.6 : 0.65, side });
    if (b.line) {
      m.map = boardGrain(key);
      m.color.setScalar(wood);
    } else {
      m.color.set(b.hex).convertSRGBToLinear();
      m.emissive.copy(m.color).multiplyScalar(glow);
      m.color.multiplyScalar(light);
    }
    m.userData = { fixedTone: true, board: key, wood: !!b.line };
    return m;
  });
}
// under the room lights (full-height walls) every upright face gets about a fifth less light than from above with the walls cut: make it up on the boards
function boardLight(indoors) {
  const [light, wood, glow] = SAMPLE_LIT.house;
  for (const k in SM) {
    const m = SM[k],
      b = SAMPLE[m.userData.board];
    if (!b || !/ house /.test(k)) continue;
    if (b.line) m.color.setScalar(wood * (indoors ? 1.22 : 1));
    else {
      m.color.set(b.hex).convertSRGBToLinear();
      m.emissive.copy(m.color).multiplyScalar(glow + (indoors ? 0.19 : 0));
      m.color.multiplyScalar(light);
    }
  }
}
const boardMaps = {};
function boardGrain(key) {
  const { hex, line, hi, n, band = 0.07, streaks = 0 } = SAMPLE[key];
  return (boardMaps[key] ||= canvasTex(
    1024,
    (g, s) => {
      const r = rng(23);
      g.fillStyle = hex;
      g.fillRect(0, 0, s, s);
      const stroke = (x, w, c, a) => {
        g.strokeStyle = c;
        g.globalAlpha = a;
        g.lineWidth = w;
        for (const X of [x - s, x, x + s]) {
          g.beginPath();
          g.moveTo(X, 0);
          g.bezierCurveTo(X + 8, s * 0.33, X - 8, s * 0.66, X, s);
          g.stroke();
        }
      };
      for (let i = 0; i < 9; i++) stroke(r() * s, 40 + r() * 70, i % 2 ? hi : line, band); // wide soft bands
      for (let i = 0; i < n; i++) stroke(r() * s, 0.8 + r() * 2.2, r() > 0.5 ? line : hi, 0.12 + r() * 0.3);
      for (let i = 0; i < streaks; i++) {
        const x = r() * s; // a few dark veins side by side, as on the sample
        for (let k = 0; k < 4; k++) stroke(x + (r() - 0.5) * 70, 4 + r() * 9, line, 0.2 + r() * 0.3);
      }
      g.globalAlpha = 1;
    },
    70,
  ));
}
// put real boards on a cabinet drawn in the stand-in cream and wood; light and wood name the boards, pick(mesh) may answer another light board
function paintBoards(root, light, wood, scene = 'house', pick) {
  const oak = D3.oak(),
    paint = new THREE.Color(TONE_REF.paint),
    teak = new THREE.Color(TONE_REF.wood),
    groove = new THREE.Color('#8b7256'),
    near = (m, c, d) => {
      const a = (m.userData.tone0 || m.color).clone().convertLinearToSRGB();
      return Math.max(Math.abs(a.r - c.r), Math.abs(a.g - c.g), Math.abs(a.b - c.b)) * 255 <= d;
    },
    swap = (m, o) => {
      if (!m || !m.color || m.userData.board) return m;
      const key =
        m === dividerWalnut()
          ? 'walnut'
          : m === taiwanWood()
            ? 'dark'
            : m === oak || (m.map && m.map === oak.map) || (!m.map && near(m, teak, 6))
              ? wood
              : !m.map && near(m, paint, 10)
                ? (pick && pick(o)) || light
                : null;
      if (wood === 'andalusia' && !m.map && near(m, groove, 2)) return mat('#3f2d22', { roughness: 0.8 }); // between the slats and behind them: the same wood in shadow
      return key ? sampleMat(key, scene, m.side) : m;
    };
  root.updateMatrixWorld(true);
  root.traverse(o => {
    if (!o.isMesh) return;
    const was = o.material;
    o.material = Array.isArray(o.material) ? o.material.map(m => swap(m, o)) : swap(o.material, o);
    if (wood === 'andalusia' && o.material !== was && o.material.map) {
      o.geometry.computeBoundingBox();
      const v = o.geometry.boundingBox.getSize(new THREE.Vector3()),
        uv = o.geometry.attributes.uv;
      if (v.x > v.y * 3) for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i), uv.getX(i)); // counters and boards: grain along the length
    }
  });
  return root;
}
// the TV wall: north of the floating cabinet the Taiwan maker builds the boxes, the doors on them are the Taobao seller's
function tvBoards(root, scene) {
  const c0 = 199.5 - TVW.mid.tall - TVW.mid.disp,
    inv = new THREE.Matrix4(),
    box = new THREE.Box3(),
    v = new THREE.Vector3();
  root.updateMatrixWorld(true);
  inv.copy(root.matrixWorld).invert();
  return paintBoards(root, 'cream', 'walnut', scene, o => {
    o.geometry.computeBoundingBox();
    box.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld).applyMatrix4(inv);
    box.getSize(v);
    const door = v.z < 2.5 && box.max.z > 17;
    return (box.min.x + box.max.x) / 2 > c0 - 0.5 && !door ? 'beige' : 'cream';
  });
}
// 方案 4: who makes what (設計決定.md, 配色和材料)
function houseBoards(g) {
  for (const c of g.children) {
    const n = c.userData.name || '';
    if (/^系統櫃・隔間/.test(n)) paintBoards(c, 'cream', 'walnut');
    else if (/^系統櫃・電視/.test(n)) tvBoards(c, 'house');
    else if (/^系統櫃・外套櫃/.test(n)) paintBoards(c, 'cream', 'redoak');
    else if (/^系統櫃・(工具|重機器)|^高櫃側面內嵌展示格/.test(n)) paintBoards(c, 'beige', 'andalusia');
  }
}
