// Detail pages are for the cabinet makers: specs, build notes and blanks the quote must fill. Family-facing notes live in 設計決定.md.
// spec rows: [label, value or null (= 待定, still to be decided with the owner), hint]
const COMMON_SPEC = [
  ['板材', 'EGGER、Kronospan、Kaindl、Finsa、台灣龍疆，或同等級品牌', '報價單請附品牌、系列和保固年限'],
  ['淺色', '工具櫃、電視高櫃櫃體：EGGER U115 ST9 克拉米色', '電視高櫃的門由業主自備'],
  [
    '木紋色',
    '電視牆、隔間櫃：胡桃木（電視高櫃台灣做的木紋板：EGGER H1369 ST40 卡塞拉栗黑橡木）；工具櫃：EGGER H7536 STU9 安達盧西亞核桃木',
    '圖上寫「木紋」的板件；請帶最接近的色卡給業主比對',
  ],
  ['甲醛等級', 'E1（歐規 EN 717-1）', ''],
  ['防潮規格', 'V313', ''],
  ['封邊方式', 'EVA 熱熔', ''],
  ['門片表面', '霧面', ''],
  [
    '鉸鏈',
    'Blum、Hettich Sensys／Intermat（俗稱黑騎士）、Salice、Grass、Häfele，或同等級品牌',
    '角度和數量照貴公司標準做法；報價單請附型號和保固年限',
  ],
  [
    '反彈器',
    'Blum TIP-ON、Hettich Push to Open、Salice Push、Grass Tipmatic，或同等級品牌；跟鉸鏈同品牌同系統',
    '報價單請附型號和保固年限',
  ],
  ['抽屜滑軌', '川湖 King Slide、Repon 火車頭，或同等級品牌；側裝三節式鋼珠滑軌', '報價單請附型號和保固年限'],
];
const QUOTE_NOTES = [
  '每座的總價（含稅或未稅），包含上面的門片、抽屜數量。',
  '見光板、收邊條、踢腳板、櫃頂封板：含在總價內或另計（另計的話每處的價錢）。電視牆矮櫃中間兩片散熱門：開槽、直條鏤空、格柵三種做法請分別報價。',
  '安裝、搬運（一樓）、拆舊櫃清運（如有）、插座開孔、穿線缺口、檢修口等開孔（位置見各櫃「要開的孔」和「插座位置」；插座和配線由水電做；插座開孔 7.5 × 5.5，不放鐵盒）、施工期間地面保護、丈量設計費（成交是否折抵）。',
  '板材和五金的品牌、系列、型號，各自的保固年限；施工保固幾年。',
];
// the house piece whose frame each detail page is drawn in: its floor is borrowed from there
const DETAIL_HOME = {
  tool: /^系統櫃・工具高櫃/,
  tv_wall: /^系統櫃・電視牆/,
  tv_ver2: /^系統櫃・電視(牆|櫃 ver2)/,
  coat: /^系統櫃・外套櫃＋穿鞋椅（掛畫版）/,
  divider: /^系統櫃・隔間（錯落階梯）$/,
};
const DETAILS = {
  tool: {
    title: '工具高櫃＋重機器下櫃（系統櫃）',
    short: '工具櫃',
    match: /^系統櫃・(工具高櫃|重機器下櫃|工具牆|工具牆的門)|^高櫃側面內嵌展示格|^舊實木鞋櫃|^舊灰色系統櫃/,
    sub: '大門進來左手邊整面。',
    colors: '櫃體和門 EGGER U115 ST9 克拉米色；工具牆的門和細格、檯面、側面展示格 EGGER H7536 STU9 安達盧西亞核桃木',
    facts: [
      ['寬', '266'],
      ['高', '253'],
      ['深', '85 / 50 / 33'],
    ],
    spec: [
      ['抽屜', '1 個：三節式鋼珠滑軌，側裝，高 45 mm，深 50', '滑軌品牌見上面'],
      ['工具牆的門', '三片核桃木平板長門，把手做在門邊：左右兩片切斜邊，中間 SFJB', '做法照貴公司；做不到請先說'],
      ['展示格的燈', null, '工具牆細格、高櫃側面展示格：線燈請另外報價'],
      ['落地板件', '一般板', '重機器下櫃和高櫃下段沒有底板，側板直接站在磁磚上，是承重件'],
      ['櫃頂到天花板', '留空，不封板', '天花板有裝潢'],
    ],
    build: toolWallDetail,
    hardware: [
      '櫃體、門片 18 mm，背板 8 mm。',
      'HINGES',
      '高櫃抽屜：三節式鋼珠滑軌，木紋小把手；右邊固定板裝一支同款。',
      '工具牆的門每片 4 個鉸鏈，請確認不會下垂。',
      '舊鞋櫃那格上面的重量：中間立板、正面固定板、牆上兩支 L 鐵件撐，請廠商確認。',
    ],
    notes: [
      '高櫃 253 比板材 244 長，分 0～108.5 和 108.5～253 兩段。',
      '工具牆北端側板鎖實牆；南端在窗戶前面，上端怎麼固定請現場確認。不鎖鐵窗。',
      '工具牆三片長門的鉸鏈由左到右：右、左、右；最右片旁邊是高櫃，限開 90°。',
      '活動層板避開門鉸鏈（離地約 195 和 244）。',
      '現場丈量後先出施工圖給業主確認。',
    ],
  },
  tv_wall: {
    title: '電視牆（系統櫃）',
    short: '電視牆',
    match: /^系統櫃・電視牆/,
    modes: TV_FRONTS.map(([k, t]) => ['f:' + k, t]), // the floating cabinet's door front
    setMode: k => setTvFront(k.slice(2)),
    sub: '分 4 個箱體做好，到現場組裝。',
    colors: '奶油白、胡桃木',
    facts: [
      ['寬', '347'],
      ['高', '253'],
      ['深', '35'],
    ],
    spec: [
      ['高櫃主體中立板', '櫃底到 120，87 和 120 兩片層板固定', '87～153 兩層放文件（較重）；上面 81.7 寬的活動層板只承輕物'],
      ['燈', '沒有燈條、線燈', '不用留燈的線路；插座和吊扇開關的開孔、走線另外有，見電視牆那一頁'],
      ['西牆結構', '磚牆', '可以鎖'],
      ['櫃頂到天花板', '留空，不封板', '天花板有裝潢'],
    ],
    build: () => walnutDetail(tvWallDetail()),
    hardware: ['櫃體、門片 18 mm，背板 8 mm。', 'HINGES', '活動層板 3.2 cm 一段可調。', '懸空矮櫃用吊碼鎖磚牆。'],
    notes: [
      '高櫃 253 比板材 244 長，分主體 8～219 和頂箱 219～253。',
      '展示格的層板用隱藏鐵件固定，不能只靠背板。',
      '電視先放檯面上，以後才掛牆。',
      '牆上的插座 3 不移，在高櫃背板後面。',
      '現場丈量後先出施工圖給業主確認。',
    ],
  },
  coat: {
    title: '外套櫃＋穿鞋椅＋玄關隔屏（系統櫃）',
    short: '外套櫃＋玄關隔屏',
    match:
      /^系統櫃・外套櫃＋穿鞋椅（掛畫版）|^系統櫃・外套櫃＋穿鞋椅門片（掛畫版・隱藏可看裡面）|^玄關隔屏（木條格柵＋植栽，下面兩層鞋櫃）|^花槽下鞋櫃門/,
    sub: '大門進來右手邊。靠東牆放、不鎖牆，跟玄關隔屏接成 L 形。',
    colors: '奶油白、煙棕紅橡',
    facts: [
      ['寬（沿東牆）', '254.3'],
      ['高', '213'],
      ['深', '60'],
      ['隔屏長', '112'],
      ['隔屏深', '28'],
    ],
    spec: [
      ['抽屜', '1 個（安全帽格的薄抽屜）：三節式鋼珠滑軌，側裝，深 40', '滑軌品牌見上面'],
      ['隔屏木條＋上下橫桿', '木紋色板材裁條（1.8 × 4）', '跟櫃子同一種板材；條的寬度和間距可以照貴公司現成的格柵調整'],
      [
        '隔屏的直條',
        '立體直條紋，在門板、花槽前板和背板上（圖上畫每條約 2.6 寬 × 1.2 厚、間隔 0.9，只是示意）',
        '貴公司有現成的格柵板／直條板材（木紋色）就直接用；沒有再用系統板裁條貼，不用實木',
      ],
      ['掛衣桿', '橢圓鋁合金衣桿（系統櫃標準款）', ''],
      ['花槽接水盤', '不鏽鋼 304', '約 106 × 18 × 15，不開孔、不漏水'],
      [
        '落地板件',
        '外套櫃本體：一般板＋底部防護；坐凳和安全帽格：一般板＋底部防護；屏風下面（花槽＋鞋櫃）：發泡板',
        '這些板件直接站在地上，玄關平常會用拖把拖地，板子底邊會碰到水',
      ],
      ['隔屏西端', '不加柱子或鐵件', '靠東端跟外套櫃鎖在一起'],
      [
        '固定方式',
        '靠牆、不固定在牆上（可以移動）',
        '背面靠著東牆放，不鑽孔、不用防倒鐵件；防傾倒靠跟隔屏接成 L、跟矮櫃和安全帽格鎖成一體',
      ],
    ],
    build: coatDetail,
    hardware: [
      '櫃體、門片 18 mm，背板 8 mm；椅面 4 厚；外套櫃兩端各加 12 mm 封板。',
      'HINGES',
      '外套櫃兩扇大門裝木紋直把手，其他用反彈器。',
      '掛衣桿兩支（約 57 和 42）。',
      '薄抽屜：三節式鋼珠滑軌，深 40。',
      '隔屏鞋櫃門連直條 3 厚，每片 2 個厚門鉸鏈。',
      '花槽：304 不鏽鋼接水盤 106 × 18 × 15，四角焊接、不開孔；木板內側上防水漆。',
      '隔屏上橫桿東端：從外套櫃裡鎖 2 支長螺絲，頂上再鎖一片 L 鐵片。',
    ],
    notes: [
      '不鑽牆：外套櫃、安全帽格、矮櫃鎖成一整排，再跟隔屏鎖成 L 形。隔屏鎖好前要先撐住。請確認夠不夠穩。',
      '東牆有一根白色凸條（約 9 寬、凸 4），櫃背要避開。',
      '先裝外套櫃，再裝隔屏。',
      '衣櫃左門開到約 95° 會碰到隔屏；右門開大會碰到拉出的抽屜。不用加限位。',
      '現場丈量後先出施工圖給業主確認。',
    ],
  },
  divider: {
    title: '隔間櫃・錯落階梯書架（系統櫃）',
    short: '隔間櫃',
    match: /^系統櫃・隔間（錯落階梯）$/,
    sub: '辦公室和客廳中間：下櫃是胡桃木格柵門，朝辦公室那面也是胡桃木，檯面底下藏一條燈往下照；上面是錯落階梯書架。',
    colors: '整座胡桃木',
    facts: [
      ['長', '262.5'],
      ['高', '219 / 87'],
      ['深', '36'],
    ],
    spec: [
      ['檯面', '兩片木紋板（1.8 cm，下面再一片胡桃木頂板 1.8）', '跟門板切齊，底下不刻槽'],
      ['門的格柵', '賣家現成的胡桃木格柵板', '門連格柵共 1.8 厚；每條的寬和溝深是估的'],
      ['東端', '木紋側門，不鎖地板', ''],
      ['摺疊椅尺寸', null, '圖上先當 41 寬 × 72 高 × 5 厚、5 張，還沒買'],
      [
        '燈',
        'LED 燈條 1 條（0.5 寬 × 0.2 厚），暖黃光 3000 K',
        '直接貼在檯面底下、格柵門正上方，光順著格柵的溝往下照，不刻槽；門上縫 0.5；線從檯面西端的缺口上來，插轉角格裡的插座 10，帶調光器；燈自己買自己裝',
      ],
      ['轉角下櫃', '不開門', '跟門 1 那格之間的隔板只做後半，前半空著，從門 1 伸手拿'],
      ['落地板件', '一般板＋防潮', '東端那格底板直接在地上'],
    ],
    hardware: [
      '櫃體、門、書架都是 18 mm。朝辦公室是一片 18 mm 斯諾胡桃背板，櫃子裡面看到的也是它。',
      '書架三合一＋木榫鎖死；立板從下櫃頂板往上鎖。',
      'HINGES',
      '燈業主自己裝。',
      '固定：最西邊的立板用 4 支螺絲鎖磚牆；轉角格用 3 支 L 鐵件鎖電視高櫃側板。',
    ],
    notes: [
      '262.5 比板材 244 長，要分段：下櫃和背板 105.9／103.6／53，檯面 146.3＋116.2。',
      '書架請提供每層承重；上面三層只放輕的。',
      '先裝電視高櫃並鎖牆，再裝隔間櫃。',
      '門 1 鉸鏈一定在右邊，不然會撞到電視高櫃。',
      '共用立板的鉸鏈上下錯開約 5；活動層板避開鉸鏈（離地約 17 和 75）。',
      '現場丈量後先出施工圖給業主確認。',
    ],
    build: () => walnutDetail(dividerDetail()),
  },
  floor: {
    title: '木地板（SPC 石塑地板）',
    short: '木地板',
    match: /^$/,
    get sub() {
      return '客廳、辦公區、拱門到樓梯前一整片。藍色是不鋪的地方。';
    },
    facts: [], // per garage line, from the build
    get modes() {
      return current === 4 ? null : FLOOR_MODES; // 方案 4: decided, no versions
    },
    common: false,
    views: [
      ['top', '俯視'],
      ['south', '從大門看'],
      ['north', '從樓梯看'],
    ],
    partsTitle: '範圍（點一下看那一塊）',
    how: '鋪法',
    spec: [
      ['材料', 'SPC 石塑卡扣地板；民景、樂邁、太格，或同等級品牌', '報價單請附品牌、系列、總厚度、耐磨層厚度和保固年限'],
      ['顏色', '淺色木紋（網頁上畫的灰米木色）', '請帶實品樣板給業主挑'],
      ['總厚度／耐磨層', null, '要跟車庫石材、廚房磁磚的高低差一起看'],
      ['鋪設方向', null, '請師傅建議'],
      ['現有地面', null, '現場確認要不要整平或拆除（2 m 內高低差 3 mm 以內）'],
      ['防潮墊', null, '照品牌規範'],
      ['踢腳板', null, '牆邊的暗紅色踢腳保留；要蓋住伸縮縫'],
      ['跟車庫的交界', '古銅色收邊條（寬約 1.8）', 'T 型或高低差收邊條看兩邊的高度；圓角和曲線版要用可以彎的款式'],
      ['廚房門口收邊', null, ''],
      ['系統櫃底下', null, '先鋪地板，或繞著櫃子鋪'],
    ],
    build: floorDetail,
    hardware: [
      '浮貼卡扣，不上膠、不打釘。',
      '牆邊、櫃邊、門檻、樓梯邊留伸縮縫（一般 8～10 mm），用踢腳板或收邊條蓋住。',
      '整片最長約 10.2 m：拱門下要不要加伸縮收邊條，照品牌規範。',
    ],
    notes: [
      '系統櫃很重：先鋪地板還是繞著櫃子鋪，先跟櫃子廠商排好順序。',
      '樓梯第一階和扶手柱繞著切，邊上用矽利康或收邊條收。',
      '鋼琴約 200～250 公斤，加琴腳墊。',
      '面積請現場丈量。',
    ],
    quote: [
      '每坪單價（連工帶料）、坪數和損耗。',
      '收邊條、防潮墊、踢腳板、整平、拆除清運、搬家具：含在內或另計。',
      '品牌、系列、厚度、保固年限。',
    ],
  },
};
DETAILS.coat_testing = {
  ...DETAILS.coat,
  title: '外套櫃＋玄關隔屏・參考圖風格（試做）',
  short: '外套櫃試做',
  match: /^系統櫃・外套櫃＋玄關隔屏（方案 4/, // the piece in 方案 4
  sub: '照賣家訂做的版本：外套櫃、安全帽格、穿鞋椅、玄關隔屏。',
  facts: DETAILS.coat.facts.map(q => (q[0] === '隔屏深' ? ['隔屏深', '27'] : q)),
  build: coatTestDetail,
  modes: [
    ['', '隔屏木條'],
    ['s:seller', '木條 5、間隔約 5'],
    ['s:wide', '木條 5、間隔約 7.5'],
  ], // slat spacing: about 5 or about 7.5 (owner 2026-12-18)
  setMode: k => (CT.screen = k.slice(2)),
  spec: DETAILS.coat.spec.filter(([k]) => !/隔屏|花槽|抽屜|落地/.test(k)),
  hardware: [
    '櫃體、門片 18 mm，背板 8 mm；椅面 4 厚。',
    'HINGES',
    '外套櫃兩扇大門裝木紋直把手，其他門用反彈器。',
    '掛衣桿兩支（約 57 和 42）。',
    '薄抽屜：三節式鋼珠滑軌，深 40。',
    '隔屏上端只靠一支橫條，穩不穩請賣家評估。',
  ],
  notes: [
    '不鑽牆：外套櫃、安全帽格、矮櫃鎖成一整排，再跟隔屏鎖成 L 形。隔屏鎖好前要先撐住。',
    '東牆有一根白色凸條（約 9 寬、凸 4），櫃背要避開。',
    '先裝外套櫃，再裝隔屏。',
  ],
};
// a detail page in the chosen colours (奶油白＋胡桃木)
function detailChosenTones(m) {
  const p = D3.paint(),
    cream = new THREE.MeshStandardMaterial({ color: new THREE.Color('#dad0c2').convertSRGBToLinear(), roughness: 0.6 });
  m.group.traverse(o => {
    if (o.material === p) o.material = cream;
  });
  return walnutDetail(m);
}
// a detail page whose wood is 胡桃木 (TV wall, divider)
function walnutDetail(m) {
  walnutWood(m.group);
  for (const d of m.doors) d.mat = d.leaf.material; // the see-through switch puts this back
  return m;
}
DETAILS.tv_ver2 = {
  ...DETAILS.tv_wall,
  colors: '奶油白、胡桃木；高櫃和展示格下櫃的櫃體 EGGER U115 ST9 克拉米色，台灣做的木紋板 EGGER H1369 ST40 卡塞拉栗黑橡木',
  title: '電視牆・二版（方案 4）',
  short: '電視牆二版',
  match: /^系統櫃・電視櫃 ver2/, // the piece in 方案 4
  modes: [
    ['', '展示格的插座、開關'],
    ['n:up', '直的'],
    ['n:flat', '橫的'],
  ],
  setMode: k => setNiche(k.slice(2)),
  sub: '懸空矮櫃南端圓角，中間兩扇門上緣做低當扣手。',
  notes: [
    '高櫃 253 比板材 244 長，分主體 8～219 和頂箱 219～253。',
    '插座 7、16、17 由水電埋在牆裡。',
    '電視先放檯面上，以後才掛牆。',
    '現場丈量後先出施工圖給業主確認。',
  ],
  build: () => detailChosenTones(tvWallDetail(35, { round: 13.1, front: 'scoop', shelf: true, wall: true })),
};
const detailOf = name => {
  const k = Object.keys(DETAILS).find(k => DETAILS[k].match.test(name || ''));
  return k;
};

const DV = { open: null };
function dLabel(text, k = 1, col = '#b5532f') {
  text = zh(text);
  const font = '500 30px "Noto Sans TC", "PingFang TC", sans-serif',
    m = document.createElement('canvas').getContext('2d');
  m.font = font;
  const w = Math.ceil(m.measureText(text).width) + 26,
    c = document.createElement('canvas');
  c.width = w;
  c.height = 46;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(251,252,252,.94)';
  g.beginPath();
  g.roundRect ? g.roundRect(0, 0, w, 46, 10) : g.rect(0, 0, w, 46);
  g.fill();
  g.font = font;
  g.fillStyle = col;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, w / 2, 24);
  const t = new THREE.CanvasTexture(c);
  t.encoding = THREE.sRGBEncoding;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
  sp.scale.set((w / 46) * 7.5 * k, 7.5 * k, 1);
  sp.renderOrder = 20;
  return sp;
}
function dDims(list, k = 1) {
  const g = new THREE.Group(),
    lm = new THREE.LineBasicMaterial({ color: 0xb5532f, depthTest: false, transparent: true, opacity: 0.9 }),
    V = a => new THREE.Vector3(...a);
  for (const [p0, p1, off, text, key] of list) {
    const o = V(off),
      A = V(p0),
      Bv = V(p1),
      a = A.clone().add(o),
      b = Bv.clone().add(o),
      dir = b.clone().sub(a).normalize(),
      n = o.lengthSq() ? o.clone().normalize() : new THREE.Vector3(0, 1, 0),
      t = n.clone().multiplyScalar(2.2 * k);
    const q = dir
      .clone()
      .add(n)
      .multiplyScalar(1.6 * k); // 45° tick at each end, extension lines back to the object
    const pts = [A, a.clone().add(t), Bv, b.clone().add(t), a, b, a.clone().sub(q), a.clone().add(q), b.clone().sub(q), b.clone().add(q)];
    const ln = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), lm);
    ln.renderOrder = 19;
    ln.userData.hideKey = key; // goes away with the piece it measures
    g.add(ln);
    const lb = dLabel(text, k);
    lb.position.copy(a.clone().add(b).multiplyScalar(0.5)).addScaledVector(n, 5 * k);
    lb.userData.hideKey = key;
    lb.userData.text = text;
    g.add(lb);
  }
  return g;
}
function initDetail() {
  if (DV.renderer) return;
  const st = document.getElementById('dstage');
  const r = (DV.renderer = new THREE.WebGLRenderer({ antialias: true }));
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  r.shadowMap.enabled = true;
  r.shadowMap.type = THREE.PCFSoftShadowMap;
  r.outputEncoding = THREE.sRGBEncoding;
  st.prepend(r.domElement);
  const sc = (DV.scene = new THREE.Scene());
  sc.background = new THREE.Color(0xe9edf0);
  DV.camera = new THREE.PerspectiveCamera(38, 1, 5, 5000);
  DV.controls = new THREE.OrbitControls(DV.camera, r.domElement);
  DV.controls.enableDamping = true;
  DV.controls.minDistance = 40;
  DV.controls.maxDistance = 2500;
  DV.controls.addEventListener('start', () => {
    DV.fly = null;
  });
  // 自然光 (about 4000 K) fluorescent tubes overhead, a little in front (owner 2026-12-16); 0.7 sky washed the cream out to white
  sc.add(new THREE.HemisphereLight(0xfff6ec, 0xc4beb4, 0.62)); // overhead-only read too dark (owner 2026-12-16)
  const sun = (DV.sun = new THREE.DirectionalLight(0xfff3e6, 0.78));
  sun.position.set(-60, 420, 400);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -320, right: 320, top: 320, bottom: -80, near: 50, far: 1500 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 1;
  sc.add(sun);
  const fill = new THREE.DirectionalLight(0xfff6ec, 0.2);
  fill.position.set(300, 150, 300);
  sc.add(fill);
  new ResizeObserver(() => {
    const w = st.clientWidth,
      h = st.clientHeight;
    if (!w || !h) return;
    r.setSize(w, h, false);
    DV.camera.aspect = w / h;
    DV.camera.updateProjectionMatrix();
  }).observe(st);
  let down = null;
  const rc = new THREE.Raycaster(),
    v = new THREE.Vector2();
  const leafAt = e => {
    const b = r.domElement.getBoundingClientRect();
    v.set(((e.clientX - b.left) / b.width) * 2 - 1, (-(e.clientY - b.top) / b.height) * 2 + 1);
    rc.setFromCamera(v, DV.camera);
    const h = rc
      .intersectObjects(
        DV.doors.flatMap(d => [d.leaf, ...(d.grab || [])]),
        false,
      )
      .find(h => h.object.userData.hollow || shown(h.object)); // a click in a gap of the lattice counts too
    return h && h.object.userData.door;
  };
  // right-click without dragging hides a piece the page offers (m.hide); the toolbar button brings them back
  let rdown = null;
  r.domElement.addEventListener('pointerdown', e => (rdown = e.button === 2 ? [e.clientX, e.clientY] : null));
  r.domElement.addEventListener('pointerup', e => {
    if (e.button !== 2 || !rdown || !DV.hide || Math.hypot(e.clientX - rdown[0], e.clientY - rdown[1]) > 4) return;
    const b = r.domElement.getBoundingClientRect();
    v.set(((e.clientX - b.left) / b.width) * 2 - 1, (-(e.clientY - b.top) / b.height) * 2 + 1);
    rc.setFromCamera(v, DV.camera);
    const h = rc.intersectObject(DV.root, true).find(h => h.object.isMesh && shown(h.object)),
      under = (o, g) => {
        for (; o; o = o.parent) if (o === g) return true;
        return false;
      },
      it = h && DV.hide.find(t => t.objs.some(g => under(h.object, g)));
    if (!it) return;
    for (const g of it.objs) g.visible = false;
    it.off = true;
    dHideBtn();
    dToast(`已隱藏「${it.label}」，上面的「恢復隱藏」可以叫回來。`);
  });
  document.getElementById('dUnhide').addEventListener('click', () => {
    for (const t of DV.hide || []) {
      for (const g of t.objs) g.visible = true;
      t.off = false;
    }
    dHideBtn();
  });
  // pieces the family already owns (userData.owned = name): hover shows the name
  const shown = o => {
    for (; o; o = o.parent) if (!o.visible) return false;
    return true;
  };
  const ownedAt = e => {
    const b = r.domElement.getBoundingClientRect();
    v.set(((e.clientX - b.left) / b.width) * 2 - 1, (-(e.clientY - b.top) / b.height) * 2 + 1);
    rc.setFromCamera(v, DV.camera);
    const h = DV.root && rc.intersectObject(DV.root, true).find(h => h.object.isMesh && shown(h.object));
    for (let o = h && h.object; o; o = o.parent) if (o.userData.owned) return o;
    return null;
  };
  const tip = document.getElementById('dTip');
  r.domElement.addEventListener('pointerdown', e => {
    down = [e.clientX, e.clientY];
  });
  r.domElement.addEventListener('pointermove', e => {
    const o = e.buttons ? null : ownedAt(e),
      b = st.getBoundingClientRect();
    tip.hidden = !o;
    if (o) {
      tip.textContent = o.userData.owned;
      tip.style.left = e.clientX - b.left + 14 + 'px';
      tip.style.top = e.clientY - b.top + 14 + 'px';
    }
    r.domElement.style.cursor = DV.doors && leafAt(e) ? 'pointer' : '';
  });
  r.domElement.addEventListener('pointerleave', () => {
    tip.hidden = true;
  });
  r.domElement.addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 4 || e.button !== 0) return;
    const d = leafAt(e);
    if (!d) return;
    if (d.fixed) {
      dToast(`「${d.label}」是固定門：鋼琴塞進隔間櫃時打不開，從旁邊那扇伸手拿。`);
      return;
    }
    d.target = d.target ? 0 : DT.open;
    if (d.after && d.target) d.after.target = DT.open;
    if (d.slideX && !d.target) for (const q of DV.doors) if (q.after === d) q.target = 0;
  });
  r.domElement.addEventListener('contextmenu', e => e.preventDefault());
  (function tick() {
    requestAnimationFrame(tick);
    if (!DV.open) return;
    for (const d of DV.doors) {
      const wait =
        (d.after && d.target && d.after.angle < DT.open * 0.97) ||
        (d.slideX && !d.target && DV.doors.some(q => q.after === d && q.angle > 0.03));
      if (!wait) d.angle += (d.target - d.angle) * 0.16; // a drawer behind a sliding panel and the panel take turns
      if (Math.abs(d.target - d.angle) < 0.002) d.angle = d.target;
      if (d.lift) {
        const dy = (d.angle / DT.open) * d.lift; // a loose piece lifts straight up, with what stands on it
        d.pv.position.y = d.y0 + dy;
        for (const o of d.follow || []) o.position.y = o.userData.y0 + dy;
      } else if (d.slideX) d.pv.position.x = d.x0 + (d.angle / DT.open) * d.slideX;
      else if (d.slide) {
        d.pv.position.z = d.z0 + (d.angle / DT.open) * d.slide;
        for (const m of d.mid || []) m.position.z = d.midZ + ((d.angle / DT.open) * d.slide) / 2;
      } else d.pv.rotation.y = -d.s * Math.min(d.angle, d.max || 9);
      doorLight(d, d.angle);
    }
    if (DV.fly) {
      DV.camera.position.lerp(DV.fly.p, 0.12);
      DV.controls.target.lerp(DV.fly.t, 0.12);
      if (DV.camera.position.distanceTo(DV.fly.p) < 0.5) DV.fly = null;
    }
    // down to 4 cm off the floor, looking up from there (owner 2026-12-25); never under the floor
    const t = DV.controls.target;
    DV.controls.maxPolarAngle = Math.acos(THREE.MathUtils.clamp((4 - t.y) / Math.max(DV.camera.position.distanceTo(t), 1), -0.98, 0.98));
    DV.controls.update();
    r.render(DV.scene, DV.camera);
  })();
  document.getElementById('detail').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('data-dback')) {
      location.hash = '';
      return;
    }
    if (b.dataset.dmode) {
      const def = DETAILS[DV.open];
      if (def.setMode) def.setMode(b.dataset.dmode);
      else setFloor(b.dataset.dmode); // the floor page's versions = the house view's garage line
      renderRooms();
      zhRedraw();
      return;
    }
    if (b.dataset.dview) {
      dView(b.dataset.dview);
      return;
    }
    if (b.dataset.dact) {
      for (const d of DV.doors) if (!d.fixed) d.target = b.dataset.dact === 'open' ? DT.open : 0;
      return;
    }
    if (b.dataset.dpart) dFocus(b.dataset.dpart, b);
  });
  document.getElementById('dDims').addEventListener('change', e => {
    if (DV.dims) DV.dims.visible = e.target.checked;
  });
  document.getElementById('dStuff').addEventListener('change', e => dStuffShow(e.target.checked));
  document.getElementById('dCellLight').addEventListener('change', e => setCellLight(e.target.checked));
  document.getElementById('dGhost').addEventListener('change', e => {
    dGhost(e.target.checked);
  });
}
// contents: the stuff group plus anything tagged userData.stuff (things the cabinet maker does not supply)
function dStuffShow(on) {
  if (!DV.root) return;
  DV.stuff.visible = on;
  DV.root.traverse(o => {
    if (o.userData.stuff || o.userData.gear) o.visible = on;
  });
}
let dToastT = 0;
function dHideBtn() {
  const offKeys = (DV.hide || []).filter(t => t.off).map(t => t.key);
  if (DV.dims) for (const o of DV.dims.children) if (o.userData.hideKey) o.visible = !offKeys.includes(o.userData.hideKey);
  const n = offKeys.length,
    b = document.getElementById('dUnhide');
  b.hidden = !n;
  b.textContent = `恢復隱藏（${n}）`;
}
function dToast(t) {
  const el = document.getElementById('dToast');
  el.textContent = t;
  el.hidden = false;
  clearTimeout(dToastT);
  dToastT = setTimeout(() => {
    el.hidden = true;
  }, 3200);
}
function dGhost(on) {
  const ghost =
    DV.ghostM ||
    (DV.ghostM = new THREE.MeshStandardMaterial({
      color: D3.paint().color,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      roughness: 0.6,
    }));
  ghost.color.copy(D3.paint().color);
  for (const d of DV.doors) if (!d.lift) d.leaf.material = on ? ghost : d.mat || D3.paint();
}
function dView(name, instant) {
  const [cx, cy, cz] = DV.center,
    cam = DV.camera,
    t = Math.tan((cam.fov * Math.PI) / 360),
    fit = Math.max((DV.span / 2 + 70) / (t * cam.aspect), 190 / t) * 1.05; // whole cabinet plus its dimension lines in view
  const P = { front: [cx, cy + 10, fit], left: [cx - fit * 0.55, cy + 60, fit * 0.8], right: [cx + fit * 0.55, cy + 60, fit * 0.8] }[name],
    C = DV.cams && DV.cams[name]; // pages with their own cameras (the floor: [position, target])
  DV.sun.castShadow = !(DV.flat && name === 'top'); // plan views read shadows as objects
  DV.fly = C
    ? { p: new THREE.Vector3(...C[0]), t: new THREE.Vector3(...C[1]) }
    : { p: new THREE.Vector3(...P), t: new THREE.Vector3(cx, cy, cz) };
  if (instant) {
    DV.camera.position.copy(DV.fly.p);
    DV.controls.target.copy(DV.fly.t);
    DV.fly = null;
  }
  for (const b of document.querySelectorAll('[data-dview]')) b.setAttribute('aria-pressed', b.dataset.dview === name);
}
function dFocus(key, btn) {
  const p = DV.parts.find(x => x.key === key),
    on = btn.getAttribute('aria-pressed') !== 'true';
  for (const b of document.querySelectorAll('[data-dpart]')) b.setAttribute('aria-pressed', 'false');
  if (DV.hl) {
    DV.scene.remove(DV.hl);
    DV.hl = null;
  }
  for (const d of DV.doors) if (!d.fixed) d.target = on && [].concat(d.part).includes(key) ? DT.open : 0;
  if (!on) {
    dView(DV.view0);
    return;
  }
  btn.setAttribute('aria-pressed', 'true');
  if (DV.flat) DV.sun.castShadow = false; // the floor's parts are seen from above
  const [x0, y0, z0, x1, y1, z1] = p.box,
    box = new THREE.Box3(new THREE.Vector3(x0, y0, z0), new THREE.Vector3(x1, y1, z1)).expandByScalar(1);
  DV.hl = new THREE.Box3Helper(box, 0xb5532f);
  DV.hl.material.depthTest = false;
  DV.hl.renderOrder = 18;
  DV.scene.add(DV.hl);
  const c = box.getCenter(new THREE.Vector3()),
    sz = Math.max(x1 - x0, (y1 - y0) * 1.4);
  DV.fly = { p: p.cam ? new THREE.Vector3(...p.cam) : new THREE.Vector3(c.x + sz * 0.25, c.y + sz * 0.15, z1 + 60 + sz * 1.1), t: c };
}
// rebuild the open detail page and keep the view (owner 2026-12-14); also redraws its canvas labels in the other script
function zhRedraw() {
  const p0 = DV.camera.position.clone(),
    t0 = DV.controls.target.clone(),
    v0 = [...document.querySelectorAll('[data-dview][aria-pressed=true]')].map(q => q.dataset.dview);
  openDetail(DV.open);
  DV.fly = null;
  DV.camera.position.copy(p0);
  DV.controls.target.copy(t0);
  for (const q of document.querySelectorAll('[data-dview]')) q.setAttribute('aria-pressed', v0.includes(q.dataset.dview));
}
// the hint shows only where the value is still open
const specRows = rows =>
  rows
    .map(([k, v, h]) => `<dt>${esc(k)}</dt><dd>${v ? esc(v) : `<span class="tbd">待定</span>${h ? `<small>${esc(h)}</small>` : ''}`}</dd>`)
    .join('');
function openDetail(key) {
  const def = DETAILS[key];
  initDetail();
  if (DV.root) DV.scene.remove(DV.root);
  if (DV.hl) {
    DV.scene.remove(DV.hl);
    DV.hl = null;
  }
  const m = def.build(),
    root = (DV.root = new THREE.Group());
  if (DETAIL_HOME[key]) coatTestFloor(m, DETAIL_HOME[key]); // the floor the house will really have
  root.add(m.group, m.stuff);
  m.group.traverse(o => {
    if (o.isMesh && !o.userData.glow) o.castShadow = o.receiveShadow = true;
  });
  m.stuff.traverse(o => {
    if (o.isMesh) o.castShadow = true;
  });
  const [cx] = m.center,
    half = m.span / 2 + 160;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(half * 2, 420), mat(tones.floor, { roughness: 0.85 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(cx, 0, 210 + (m.wallZ ?? -17.6));
  floor.receiveShadow = true;
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(half * 2, 300), mat('#ece8df', { roughness: 0.9 }));
  wall.position.set(cx, 150, m.wallZ ?? -17.6);
  wall.receiveShadow = true;
  root.add(floor, wall);
  wall.visible = !m.noBackWall;
  floor.visible = !m.noFloor;
  DV.dims = dDims(m.dims, m.dimScale);
  DV.dims.visible = document.getElementById('dDims').checked;
  root.add(DV.dims);
  DV.stuff = m.stuff;
  DV.scene.add(root);
  dLatchSnap(root, m.doors, m.stuff);
  dStuffShow(document.getElementById('dStuff').checked);
  document.getElementById('dCellLightLbl').hidden = key !== 'tool';
  const views = def.views || [
    ['front', '正面'],
    ['left', '從左邊看'],
    ['right', '從右邊看'],
  ];
  Object.assign(DV, { doors: m.doors, parts: m.parts, center: m.center, span: m.span, cams: m.cams, flat: !!m.flat, view0: views[0][0] });
  document.getElementById('dViews').innerHTML = views
    .map(([k, t]) => `<button type="button" data-dview="${k}" aria-pressed="false">${t}</button>`)
    .join('');
  for (const id of ['dDoorSeg', 'dGhostLbl']) document.getElementById(id).hidden = !m.doors.length;
  const ms = document.getElementById('dModes');
  ms.hidden = !def.modes;
  ms.innerHTML = (def.modes || [])
    .map(([k, t]) =>
      k
        ? `<button type="button" data-dmode="${k}" aria-pressed="${[].concat(m.mode).includes(k)}">${t}</button>`
        : `<span class="dsep">${t}</span>`,
    )
    .join('');
  DV.hide = m.hide || null;
  dHideBtn();
  document.getElementById('dHint').textContent =
    (m.doors.length ? '點門可以開關 · ' : '') +
    '拖曳旋轉 · 右鍵拖曳平移 · 滾輪縮放' +
    (m.hide ? ` · 右鍵點${m.hide.map(t => t.label).join('、')}可隱藏` : '');
  dGhost(document.getElementById('dGhost').checked);
  const hinges = m.doors.reduce((n, d) => n + d.hinges, 0),
    fixed = m.doors.filter(d => d.fixed);
  document.getElementById('dPanel').innerHTML =
    `<header><div class="eyebrow">細節 · #${key}</div><h1>${esc(def.title)}</h1><p class="sub">${esc(def.sub)}</p>
    <dl class="facts">${(m.facts || def.facts).map(([k, v, u = 'cm']) => `<dt>${esc(k)}</dt><dd>${esc(v)} ${u}</dd>`).join('')}${m.doors.length ? `<dt>門片／抽屜</dt><dd>${m.doors.filter(d => !d.lift).length}</dd><dt>鉸鏈</dt><dd>${hinges} 個</dd>` : ''}</dl></header>
    <section><h2>${esc(def.partsTitle || '組成（點一下看那一段）')}</h2><ul class="dparts">${m.parts.map(p => `<li><button type="button" data-dpart="${p.key}" aria-pressed="false"><b>${esc(p.name)}<em>${esc(p.dim)}</em></b><span>${esc(p.text)}</span></button></li>`).join('')}</ul></section>
    <section><h2>規格</h2><dl class="dspec">${specRows([...(def.colors ? [['顏色', def.colors]] : []), ...(def.spec || [])])}</dl>
    ${def.common === false ? '' : `<details class="dmore"><summary>板材和五金品牌</summary><dl class="dspec">${specRows(COMMON_SPEC.filter(r => !/色/.test(r[0])))}</dl></details>`}</section>
    <section><h2>${esc(def.how || '做法')}</h2><ul class="dlist">${def.hardware.map(t => `<li>${esc(t === 'HINGES' ? `鉸鏈約 ${hinges} 個，照廠商標準角度。反彈器的門配無彈簧、不帶緩衝的鉸鏈；門高超過 120 裝兩個反彈器。` : t)}</li>`).join('')}</ul></section>
    <section><h2>注意</h2><ul class="dlist warn">${[...(fixed.length ? [`鋼琴放進隔間櫃時：${fixed.map(d => d.label).join('、')}固定不開。`] : []), ...(m.notes || []), ...def.notes].map(t => `<li>${esc(t)}</li>`).join('')}</ul></section>
    ${def.quote ? `<section><h2>報價單要記載</h2><ol class="dlist">${def.quote.map(t => `<li>${esc(t)}</li>`).join('')}</ol></section>` : ''}`;
  document.getElementById('detail').hidden = false;
  DV.open = key;
  document.title = `${def.short}・一樓改造`;
  dView(DV.view0, true);
}
function closeDetail() {
  if (!DV.open) return;
  DV.open = null;
  document.getElementById('detail').hidden = true;
  document.title = '一樓平面圖';
  render();
}
function routeDetail() {
  let k = decodeURIComponent(location.hash.slice(1));
  if (/^divider_/.test(k)) history.replaceState(null, '', '#' + (k = 'divider')); // links to the dropped door options
  if (DETAILS[k] && world) openDetail(k);
  else closeDetail();
}
addEventListener('hashchange', routeDetail);
addEventListener('keydown', e => {
  if (e.key === 'Escape' && DV.open) location.hash = '';
});

// ---------- boot ----------
document.getElementById('versions').innerHTML = [0, 3, 4]
  .map(i => `<button type="button" data-v="${i}" aria-pressed="false" title="${VERSIONS[i].name}">${VERSIONS[i].short}</button>`)
  .join('');
document.getElementById('versions').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) showVersion(+b.dataset.v);
});
document.querySelector('.views').addEventListener('click', e => {
  const b = e.target.closest('button[data-view]');
  if (b) setView(b.dataset.view);
});
document.getElementById('undoBtn').addEventListener('click', () => undo(false));
document.getElementById('redoBtn').addEventListener('click', () => undo(true));
for (const id of ['tgShow', 'tgCut', 'tgGarden', 'tgCords', 'tgFront', 'tgNight'])
  document.getElementById(id).addEventListener('change', () => {
    if (boxesBefore && id === 'tgCut') boxesBefore[0] = document.getElementById(id).checked;
    if (boxesBefore && id === 'tgFront') boxesBefore[1] = document.getElementById(id).checked;
    applyToggles();
  });

// fold the right column away or bring it back; the house and the detail pages share the state
for (const tab of document.querySelectorAll('.sidetab'))
  tab.addEventListener('click', () => {
    const cols = [...document.querySelectorAll('.panel, .dpanel')];
    if (!document.body.classList.contains('side-off')) for (const c of cols) c.dataset.top = c.scrollTop;
    const off = document.body.classList.toggle('side-off');
    if (!off) for (const c of cols) c.scrollTop = c.dataset.top || 0;
    for (const t of document.querySelectorAll('.sidetab')) {
      t.setAttribute('aria-expanded', String(!off));
      t.title = zh(off ? '打開右側選項' : '收起右側選項');
      t.setAttribute('aria-label', t.title);
    }
  });

if (!window.THREE || !THREE.OrbitControls) {
  msg.textContent = '3D 元件載入失敗，請確認網路連線後重新整理。';
} else {
  Promise.all([
    fetch('house.json').then(r => {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }),
    loadPhoto('mosaic', 'tex/floor_mosaic.jpg?v=6'),
    loadPhoto('granite', 'tex/floor_granite.jpg?v=6'),
    drawArt(),
  ])
    .then(([d]) => {
      data = d;
      init();
      msg.remove();
      showVersion(4); // 方案 4 is the design (owner 2026-12-23)
      routeDetail(); // opened straight at #tv_wall
      routePlans(); // or at #plans
    })
    .catch(err => {
      msg.textContent = '模型資料載入失敗，請重新整理頁面。';
      console.error(err);
    });
}
