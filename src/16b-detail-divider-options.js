// Detail pages of the divider's door-front options (the 下櫃門板 buttons): #divider_walnut … #divider_G. #divider stays the 施工圖 version.
// c: colour of the corner's fixed front, doors 1–5 and the last bay (c cream, w wood); rc: rounded corners per door;
// post: rounded cream end post; top: three upper drawers; stack: three drawers in the middle or at the east end
const DIV_PAGES = {
  walnut: {
    name: '胡桃木格柵（無燈）',
    tab: '格柵無燈',
    slat: dividerWalnut,
    sub: '胡桃木格柵門，其他是同色平板。東端側門收摺疊椅。',
  },
  walnutTop: {
    name: '胡桃木格柵（上線燈）',
    tab: '格柵上線燈',
    slat: dividerWalnut,
    lit: 'top',
    sub: '胡桃木格柵門，檯面底下藏一條燈往下照。',
  },
  walnutToe: {
    name: '胡桃木格柵（下線燈）',
    tab: '格柵下線燈',
    slat: dividerWalnut,
    lit: 'toe',
    sub: '胡桃木格柵門，踢腳藏一條燈照地板。',
  },
  B: {
    name: 'B 左白右木紋',
    tab: 'B 左白右木',
    flat: true,
    post: true,
    c: 'ccccwww',
    rc: { 3: 'tr br' },
    rcText: { A: '門 3 靠木紋那側（右邊）的兩個角導圓 R4。' },
    sub: '平板門：門 1～3 奶油白，門 4 往東木紋。摺疊椅格從客廳開門。',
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
    sub: '平板門：門 3、4 木紋，其他奶油白。東端是三個抽屜。',
  },
  D: {
    name: 'D 全白平門',
    tab: 'D 全白',
    flat: true,
    post: true,
    c: 'ccccccc',
    sub: '全部奶油白平板門。摺疊椅格從客廳開門。',
  },
  E: {
    name: 'E 木色橫條＋東側木門',
    tab: 'E 橫條＋東側門',
    flat: true,
    top: true,
    c: 'ccccccw',
    sub: '上排三個抽屜、下面五扇奶油白門，中間一條木色橫條。東端側門收摺疊椅。',
  },
  F: {
    name: 'F 白色圓弧＋南面開門',
    tab: 'F 圓弧＋南面門',
    flat: true,
    top: true,
    post: true,
    c: 'ccccccc',
    sub: '上排三個抽屜、下面五扇奶油白門，木色橫條置中。摺疊椅格從客廳開門。',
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
    sub: '中間三個大抽屜，左右各一扇奶油白圓角門，兩端木紋門。',
  },
  H: {
    ...DIV_MIX.H,
    name: 'H 白框包格柵',
    tab: 'H 白框格柵',
    door: '全部貼現成的胡桃木格柵板',
    sub: '奶油白檯面和側板包成框，胡桃木格柵退 1.5。摺疊椅格從客廳開門。',
  },
  J: {
    ...DIV_MIX.J,
    name: 'J 平板夾格柵',
    tab: 'J 平板夾格柵',
    door: '門 1 和最後一段是胡桃木平板，中間門 2～5 貼格柵板',
    sub: '兩端胡桃木平板，中間四扇格柵。東端側門收摺疊椅。',
  },
  K: {
    ...DIV_MIX.K,
    name: 'K 左白右格柵',
    tab: 'K 左白右格柵',
    door: '門 1～3 奶油白平板；門 4 往東貼胡桃木格柵板，轉過東端側門',
    sub: '書架下面奶油白平門，其他胡桃木格柵。東端側門收摺疊椅。',
  },
  L: {
    ...DIV_MIX.L,
    name: 'L 奶油白格柵圓角',
    tab: 'L 白格柵圓角',
    door: '全部奶油白格柵',
    sub: '格柵改成奶油白，檯面和書架留木紋。摺疊椅格從客廳開門。',
  },
};
const divPage = () => 'divider_' + ((world && world.divFront) || DEF3.divFront);
// what the maker reads, put together from each option's flags
function divPageText(V) {
  const base = DETAILS.divider,
    { flat, post, top, stack, lit } = V,
    chair = stack !== 'east',
    drawers = top || stack;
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
  if (V.mix)
    spec[1] = [
      '門片',
      V.door,
      V.mix[1] === 'k'
        ? '賣家說現成格柵板只有胡桃木色：奶油白要另外問（白色 PVC 格柵板，或密底板銑槽烤漆）'
        : '圖上每條約 1.9 寬 × 1.2 厚、顏色都是估的；請給實際的寬、厚和色樣',
    ];
  if (V.frame) spec[0] = ['檯面', '兩片系統板（奶油白 3 cm）', '跟東端側板同一種料'];
  return { spec, ...divWords(V) };
}
// 做法 and 注意 of the divider, for the 施工圖 version ({}) and every option
function divWords(V) {
  const { flat, post, top, stack, lit, frame, mix } = V,
    mid = stack === 'mid',
    chair = stack !== 'east',
    plain = mix && /[pc]/.test([].concat(mix).join('')),
    cut = post ? (frame ? '109.3＋149.8' : '109.3＋144.8') : '109.3＋151',
    counter = top || mid ? '109.3＋153.3' : frame ? '145.3＋116.7' : '145.3＋117.3';
  return {
    hardware: [
      `櫃體 18 mm、背板 8 mm，朝辦公室外加一片 18 mm 見光背板。${flat ? '門片 18 mm 平板，箱體前緣封木紋邊。' : `格柵門連格柵約 3 厚${plain ? '，平板門 18 mm' : ''}。`}`,
      '書架 25 mm 厚板，三合一＋木榫鎖死；立板從下櫃頂板往上鎖。',
      'HINGES',
      flat ? '共用立板的兩扇門用半蓋鉸鏈。' : '格柵門用厚門鉸鏈。',
      ...(top || stack ? ['抽屜：反彈滑軌 25 cm。'] : []),
      ...(top ? ['木色橫條：2.3 高，貼在門片最上緣，兩端圓頭。'] : []),
      ...(post ? [frame ? '東端側板 3 厚，到地。' : `圓角立柱 8 × 35，R8，到地${mix ? '，外面包格柵' : ''}；檯面同一個角切圓。`] : []),
      ...(lit === 'top' ? ['燈業主自己裝。'] : lit ? ['電線從踢腳靠西牆的空隙出來，接辦公桌後面的插座。變壓器放踢腳裡靠西端。'] : []),
      '固定：最西邊的立板用 4 支螺絲鎖磚牆；轉角格用 3 支 L 鐵件鎖電視高櫃側板。',
    ],
    notes: [
      `262 比板材 244 長，要分段：下櫃 4 個箱體（37.3／72／97.9／${frame ? '51.8＋側板 3' : post ? '46.8＋立柱 8' : '53'}），見光背板 ${cut}，檯面 ${counter}，踢腳兩段。`,
      ...(top || mid
        ? ['書架有立板落在抽屜上方，重量壓在檯面和櫃頂板上：兩片要上膠鎖成一體，請確認承重。']
        : ['書架請提供每層承重；上面三層只放輕的。']),
      '先裝電視高櫃並鎖牆，再裝隔間櫃。',
      ...(post && chair ? ['摺疊椅格內高只有 72.4，椅子摺起來不能超過 72。'] : []),
      '門 1 鉸鏈一定在右邊，不然會撞到電視高櫃。',
      `共用立板的鉸鏈上下錯開約 5；活動層板避開鉸鏈（離地約 17 和 ${top ? 59 : 75}）。`,
      '現場丈量後先出施工圖給業主確認。',
    ],
  };
}
Object.assign(DETAILS.divider, divWords({}));
for (const key in DIV_PAGES) {
  const V = Object.assign(DIV_PAGES[key], { key });
  DETAILS['divider_' + key] = {
    ...DETAILS.divider,
    ...divPageText(V),
    title: `隔間櫃・${V.name}`,
    short: `隔間櫃 ${V.tab}`,
    sub: V.sub,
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
