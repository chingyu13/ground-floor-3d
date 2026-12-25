// Detail pages of the divider's door-front options (the 下櫃門板 buttons): #divider_walnut … #divider_G. #divider stays the 施工圖 version.
// c: colour of the corner's fixed front, doors 1–5 and the last bay (c cream, w wood); rc: rounded corners per door;
// post: rounded cream end post; top: three upper drawers; stack: three drawers in the middle or at the east end
const DIV_PAGES = {
  walnut: {
    name: '胡桃木格柵（無燈）',
    tab: '格柵無燈',
    slat: dividerWalnut,
    sub: '賣家現成的胡桃木格柵板貼在門片上，其他（檯面、書架、轉角固定板、東端側門）是同色的胡桃木平板。東端側門收摺疊椅。',
  },
  walnutTop: {
    name: '胡桃木格柵（上線燈）',
    tab: '格柵上線燈',
    slat: dividerWalnut,
    lit: 'top',
    sub: '跟無燈那款一樣，只在檯面底下刻一條凹槽放燈，前緣跟格柵門的面切齊，光從格柵的溝往下照。門高度不變。',
  },
  walnutToe: {
    name: '胡桃木格柵（下線燈）',
    tab: '格柵下線燈',
    slat: dividerWalnut,
    lit: 'toe',
    sub: '跟無燈那款一樣，只在踢腳加一條燈，往下照地板。門片高度不變。',
  },
  B: {
    name: 'B 左白右木紋',
    tab: 'B 左白右木',
    flat: true,
    post: true,
    c: 'ccccwww',
    rc: { 3: 'tr br' },
    rcText: { A: '門 3 靠木紋那側（右邊）的兩個角導圓 R4。' },
    sub: '平板門：西邊到門 3 是奶油白，門 4 往東整段木紋。東端是奶油白圓角立柱，摺疊椅格改從客廳那面開門。',
  },
  C: {
    name: 'C 中間一對木紋',
    tab: 'C 中間木紋',
    flat: true,
    post: true,
    stack: 'east',
    c: 'cccwwcc',
    rc: { 2: 'tr br', 5: 'tl bl' },
    rcText: { A: '門 2 靠木紋那側（右邊）的兩個角導圓 R4。', B: '門 5 靠木紋那側（左邊）的兩個角導圓 R4。' },
    sub: '平板門：門 3、4 是木紋，其他奶油白。東端是三個抽屜加奶油白圓角立柱，沒有放摺疊椅的格子。',
  },
  D: {
    name: 'D 全白平門',
    tab: 'D 全白',
    flat: true,
    post: true,
    c: 'ccccccc',
    sub: '全部奶油白平板門，直角，門縫露出木色。東端是奶油白圓角立柱，摺疊椅格改從客廳那面開門。',
  },
  E: {
    name: 'E 木色橫條＋東側木門',
    tab: 'E 橫條＋東側門',
    flat: true,
    top: true,
    c: 'ccccccw',
    sub: '上排三個抽屜、下面五扇奶油白平板門，中間一條木色橫條。東端直角：木紋側門收摺疊椅，朝客廳是木紋固定板。',
  },
  F: {
    name: 'F 白色圓弧＋南面開門',
    tab: 'F 圓弧＋南面門',
    flat: true,
    top: true,
    post: true,
    c: 'ccccccc',
    sub: '上排三個抽屜、下面五扇奶油白平板門。木色橫條在客廳可見的櫃面上左右置中。東端為奶油白圓角立柱，摺疊椅格從南面開門。',
  },
  G: {
    name: 'G 白圓角門＋中間三抽',
    tab: 'G 中間三抽',
    flat: true,
    stack: 'mid',
    post: true,
    c: 'wwccccw',
    rc: { 2: 'tl bl', 5: 'tr br' },
    rcText: { A: '門 2 靠木紋那側（左邊）的兩個角導圓 R4。' },
    sub: '西端木門，中間三個奶油白大抽屜，左右各一扇奶油白圓角門。最東邊朝南的摺疊椅門是木紋，旁邊是奶油白圓角立柱。',
  },
  H: {
    ...DIV_MIX.H,
    name: 'H 白框包格柵',
    tab: 'H 白框格柵',
    door: '全部貼現成的胡桃木格柵板',
    sub: '檯面和東端側板改奶油白，跟電視牆高櫃連成一個框，胡桃木格柵退在框裡面 1.5 cm。摺疊椅格從客廳那面開門。',
  },
  J: {
    ...DIV_MIX.J,
    name: 'J 平板夾格柵',
    tab: 'J 平板夾格柵',
    door: '門 1 和最後一段是胡桃木平板，中間門 2～5 貼格柵板',
    sub: '兩端平板用跟檯面、書架一樣的胡桃木，中間四扇是胡桃木格柵，比平板凸出 1.2 cm。東端側門收摺疊椅。',
  },
  K: {
    ...DIV_MIX.K,
    name: 'K 左白右格柵',
    tab: 'K 左白右格柵',
    door: '門 1～3 奶油白平板；門 4 往東貼胡桃木格柵板，轉過東端側門',
    sub: '書架下面是奶油白平門，沒有書架的那一段才做胡桃木格柵，格柵繞過東端轉角。東端側門收摺疊椅。',
  },
  L: {
    ...DIV_MIX.L,
    name: 'L 奶油白格柵圓角',
    tab: 'L 白格柵圓角',
    door: '全部奶油白格柵',
    sub: '格柵改成跟櫃子一樣的奶油白，靠凹凸的影子表現，東端圓角立柱也包格柵。檯面和書架留木紋。摺疊椅格從客廳那面開門。',
  },
};
const divPage = () => 'divider_' + ((world && world.divFront) || DEF3.divFront);
// what the maker reads, put together from each option's flags
function divPageText(V) {
  const base = DETAILS.divider,
    { flat, post, top, stack, lit } = V,
    mid = stack === 'mid',
    chair = stack !== 'east',
    drawers = top || stack;
  const cut = post ? '109.3＋144.8' : '109.3＋151',
    counter = top || mid ? '109.3＋153.3' : '145.3＋117.3';
  const spec = [
    base.spec[0],
    flat
      ? ['門片', '18 mm 平板、霧面，不貼直條', '奶油白和木紋的分法照圖']
      : ['門的格柵', '賣家現成的胡桃木格柵板', '圖上每條約 1.9 寬 × 1.2 厚、顏色都是估的；請給實際的寬、厚和色樣'],
    ...(drawers ? [['抽屜', '3 個：反彈滑軌，25 cm 長，不裝把手', '圖上抽屜盒深 27；滑軌型式請賣家建議']] : []),
    [
      '東端',
      V.frame ? '奶油白側板，3 cm 厚、到地' : post ? `奶油白圓角立柱，8 寬、R8${V.mix ? '，包格柵' : ''}` : '木紋側門，不鎖地板',
      '',
    ],
    ...(chair ? [['摺疊椅尺寸', null, '圖上先當 41 寬 × 72 高 × 5 厚、5 張，還沒買']] : []),
    ...(lit
      ? [
          [
            '燈',
            'LED 燈條 1 條，暖黃光 3000 K，鋁槽加霧面罩',
            '放在檯面底下的凹槽裡（寬 1.8 × 深 1）；線從凹槽西端的缺口直接上來，插轉角格裡的插座 10，帶調光器；燈自己買自己裝',
          ],
        ]
      : []),
    base.spec[3],
    ...(post ? [] : [base.spec[4]]),
  ];
  if (V.mix) return divMixText(V, spec, base);
  if (!flat)
    return {
      spec,
      hardware: [
        '板材：下櫃箱體 18 mm（暖白），箱體自己的背板 8 mm；朝辦公室那面外面再貼一片 18 mm 暖白見光背板。門片 18 mm，正面貼現成的胡桃木格柵板，連格柵約 3 cm 厚（照實際格柵板的厚度改）。',
        ...base.hardware.slice(1),
        ...(lit
          ? [
              lit === 'top'
                ? '上線燈：檯面底下刻凹槽，寬 1.8 × 深 1，離檯面前緣 0.5（前緣跟格柵門的面切齊），兩端不切通；格柵的溝要通到門頂，上端不要封邊；西端從檯面前緣往裡切一個缺口（寬 2 × 深 2.3，切穿），電線往上接插座 10。燈由業主自己裝。'
                : '下線燈：燈條貼在踢腳板正面最上面，從轉角下櫃以東到側門。',
              ...(lit === 'top'
                ? []
                : [
                    '電：隔間櫃沒有插座。電線從踢腳台離西牆那 3 cm 的空隙出來，接辦公桌後面的插座；變壓器建議放在踢腳台裡面靠西端，要能拿出來換。',
                  ]),
            ]
          : []),
      ],
      notes: base.notes.map(t => t.replaceAll('直條板', '格柵板').replaceAll('直條', '格柵')),
    };
  const hardware = [
    '板材：下櫃箱體 18 mm（暖白），箱體自己的背板 8 mm；朝辦公室那面外面再貼一片 18 mm 暖白見光背板。門片、抽屜面板 18 mm 平板。箱體、立板、層板的前緣封邊用木紋色：門縫和圓角後面會露出來。',
    base.hardware[1],
    'HINGES',
    `門沒有把手，用反彈器，每扇 2 個鉸鏈。${mid ? '門 1、2' : '門 1、2 和門 3、4 各自'}共用同一片立板，用半蓋鉸鏈。${post ? '' : `東端側門 34.5 × 83（到地），木紋，2 個鉸鏈。`}`,
    ...(drawers ? ['抽屜：反彈滑軌（25 cm），面板跟門同一個面，抽屜盒 18 mm、深 27，櫃內淨深約 30。'] : []),
    ...(top ? ['木色橫條：2.3 高，薄木紋板嵌平或貼在門片最上緣，木紋走橫向，在門縫處斷開，兩端做圓頭。'] : []),
    ...(stack ? ['抽屜之間的木紋橫板：2.3 高，鎖在箱體前緣，比抽屜面退 0.9。'] : []),
    ...(post
      ? [
          '圓角立柱：8 寬 × 35 深，朝客廳的角 R8，用彎板或現成的圓弧收邊料，裡面加立料，鎖在最後一個箱體的側板上，從地面到檯面底。檯面東端同一個角切 R8。',
        ]
      : []),
    `下櫃每格一片活動層板，用層板粒，3.2 cm 一段可調。${mid ? '' : '門 4、5 後面那格跨距約 60，層板用 25 mm 厚板。'}`,
    base.hardware[5],
    base.hardware[6],
    base.hardware[7],
  ];
  const notes = [
    `下櫃拆成 4 個箱體（寬 37.3／72／97.9／${post ? '46.8，加 8 的立柱' : '53'}）。`,
    `整座 262 比板材 244 長，長的東西都分段：見光背板 ${cut}；檯面 ${counter}；踢腳兩段。`,
    top
      ? '書架最下層中間和最東邊兩支立板的正下方是上排抽屜，立板到不了頂，重量壓在檯面和櫃頂板上（跨距約 68 和 64）。檯面和櫃頂板要上膠鎖成一體（合起來 4.8 厚），請廠商確認放滿書會不會往下彎、磨到抽屜；不夠的話在檯面底下加鋼扁條，或把上排抽屜分成 5 個小的、立板做到頂。'
      : mid
        ? '書架最東邊那支立板的正下方是中間三抽，沒有立板，重量壓在檯面和櫃頂板上（跨距約 64）。檯面和櫃頂板要上膠鎖成一體（合起來 4.8 厚），請廠商確認放滿書會不會往下彎、磨到抽屜；不夠的話在檯面底下加鋼扁條。最下層中間那支落在門 2 那格上面，跨距約 35。'
        : base.notes[2].replace(/門縫對著下櫃.*$/, ''),
    base.notes[3],
    ...(post
      ? [
          chair
            ? '摺疊椅格在踢腳台上面，內高只有 72.4：椅子摺起來高過 72 就放不進去，要改成底板直接落地。門寬約 46，打開會伸進客廳約 47 cm。'
            : '東端抽屜拉出來會伸進客廳約 22 cm。這一款摺疊椅要另外找地方放。',
        ]
      : [base.notes[4].replace('朝客廳的固定板', '朝客廳的木紋固定板')]),
    base.notes[5],
    '門打開會伸出正面約 36 cm。門 1 緊靠電視牆高櫃（高櫃比櫃面凸出 85.3），所以鉸鏈一定要在右邊。',
    `${mid ? '門 1 和門 2' : '門 1 和門 2、門 3 和門 4'} 鎖在同一片立板的兩邊，鉸鏈上下錯開約 5 cm，螺絲才不會對頂；兩扇都開大會互相碰到，業主說沒關係。`,
    `下櫃的活動層板不要調到鉸鏈的高度（離地約 17 和 ${top ? 59 : 75}），會卡到鉸鏈座。`,
    '這是比較用的款式，還沒定案；尺寸是照平面圖換算的，選定後請現場丈量再出施工圖。',
  ];
  return { spec, hardware, notes };
}
// H–L: fluted doors next to plain ones
function divMixText(V, spec, base) {
  const { frame, post, wrap, mix } = V,
    cream = mix[1] === 'k';
  spec[1] = [
    '門片',
    V.door,
    cream
      ? '賣家說現成格柵板只有胡桃木色：奶油白要另外問（白色 PVC 格柵板，或密底板銑槽烤漆）'
      : '圖上每條約 1.9 寬 × 1.2 厚、顏色都是估的；請給實際的寬、厚和色樣',
  ];
  if (frame) spec[0] = ['檯面', '兩片系統板（奶油白 3 cm）', '跟東端側板同一種料'];
  const thick = t =>
    t
      .replace(
        '；東端側門 34.5 × 83（到地），木紋面、沒有直條',
        post ? '；最後一段的門約 46～51 寬' : `；東端側門約 34.5 × 83（到地），${wrap ? '胡桃木，外面貼格柵' : '胡桃木平板'}`,
      )
      .replaceAll('直條', '格柵');
  return {
    spec,
    hardware: [
      `板材：下櫃箱體 18 mm（暖白），箱體自己的背板 8 mm；朝辦公室那面外面再貼一片 18 mm 暖白見光背板。格柵門是 18 mm 門片加格柵板，共約 3 cm 厚${mix.includes('p') || mix.includes('c') ? '；平板門 18 mm，門面退 1.2' : ''}。${mix.includes('p') ? '平板跟檯面、書架同一種板；格柵是另一種木色，先拿兩塊色樣並排看。' : ''}`,
      ...base.hardware.slice(1, 5).map(thick),
      frame ? '檯面：奶油白 3 cm 厚、36 深，分兩片，壓在東端側板上，前緣跟側板切齊。' : base.hardware[5],
      ...(post && !frame
        ? [
            '圓角立柱：8 寬 × 35 深，朝客廳的角 R8，格柵條沿著弧面和東面貼一圈，鎖在最後一個箱體的側板上，從地面到檯面底。檯面同一個角切 R8。',
          ]
        : []),
      ...(frame ? ['東端側板：奶油白 3 cm 厚、36 深，從地面到檯面底，鎖在最後一個箱體的側板上。'] : []),
      ...base.hardware.slice(6),
    ],
    notes: [
      `下櫃拆成 4 個箱體（寬 37.3／72／97.9／${frame ? '51.8，加 3 的側板' : post ? '46.8，加 8 的立柱' : '53'}）。`,
      `整座 262 比板材 244 長，長的東西都分段：見光背板 ${post ? (frame ? '109.3＋149.8' : '109.3＋144.8') : '109.3＋151'}；檯面 145.3＋${frame ? '116.7' : '117.3'}；踢腳兩段。`,
      base.notes[2].replace(/門縫對著下櫃.*$/, ''),
      base.notes[3],
      post
        ? '摺疊椅格在踢腳台上面，內高只有 72.4：椅子摺起來高過 72 就放不進去，要改成底板直接落地。'
        : base.notes[4].replace('朝客廳的固定板', `朝客廳的固定${wrap ? '格柵板' : '平板'}`),
      base.notes[5],
      base.notes[6],
      ...(mix.includes('n') || cream ? [base.notes[7].replaceAll('直條', '格柵')] : []),
      base.notes[8],
      '這是比較用的提案，還沒定案；選定後請現場丈量再出施工圖。',
    ],
  };
}
for (const key in DIV_PAGES) {
  const V = Object.assign(DIV_PAGES[key], { key });
  DETAILS['divider_' + key] = {
    ...DETAILS.divider,
    ...divPageText(V),
    title: `隔間櫃・${V.name}`,
    short: `隔間櫃 ${V.tab}`,
    sub: V.sub + '上面的書架是錯落階梯。',
    modes: [
      ...Object.keys(DIV_PAGES).map(k => ['p:' + k, DIV_PAGES[k].tab]),
      ...(V.top
        ? [
            ['', '橫條起點'],
            ['s:2', '第 2 扇'],
            ['s:3', '第 3 扇'],
          ]
        : []),
    ],
    setMode: m => {
      const v = m.slice(2);
      if (m[0] === 's') world.divStart = v;
      else {
        DV.open = 'divider_' + v; // the click handler redraws this page and keeps the camera
        history.replaceState(null, '', '#' + DV.open);
      }
      syncDivider();
    },
    build: () => {
      if (world.divFront !== key) {
        world.divFront = key; // back in the house, the same option shows
        syncDivider();
      }
      return walnutDetail(dividerDetail(V));
    },
  };
  DETAIL_HOME['divider_' + key] = DETAIL_HOME.divider;
}
// the detail pages and the 施工圖 show the real boards too
for (const key in DETAILS) {
  const paint =
    key === 'tv_ver2'
      ? m => tvBoards(m.group, 'page')
      : key === 'tool'
        ? m => paintBoards(m.group, 'beige', 'dark', 'page')
        : key === 'coat_testing'
          ? m => paintBoards(m.group, 'cream', 'redoak', 'page')
          : /^divider/.test(key)
            ? m => paintBoards(m.group, 'cream', 'walnut', 'page')
            : null;
  if (!paint) continue;
  const build = DETAILS[key].build;
  DETAILS[key].build = (...a) => {
    const m = build(...a);
    paint(m);
    for (const d of m.doors) d.mat = d.leaf.material; // the see-through switch puts this back
    return m;
  };
}
