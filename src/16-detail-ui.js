// Detail pages are for the cabinet makers: specs, build notes and blanks the quote must fill. Family-facing notes live in 設計決定.md.
// spec rows: [label, value or null (= 待定, still to be decided with the owner), hint]
const COMMON_SPEC = [
  ['板材', 'EGGER、Kronospan、Kaindl、Finsa、台灣龍疆，或同等級品牌', '報價單請附品牌、系列和保固年限'],
  ['暖白色號', null, '請先用貴公司目錄裡不加價的標準色報價'],
  ['木紋色', '電視牆、隔間櫃：胡桃木；工具櫃：EGGER H1369 ST40 卡塞拉棕黑橡木', '圖上寫「木紋」的板件；請帶最接近的色卡給業主比對'],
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
    match: /^系統櫃・(工具高櫃|重機器下櫃|工具牆|工具牆格柵對開門|木直條滑門)|^高櫃側面(內嵌展示格|木紋層架)|^舊實木鞋櫃|^舊灰色系統櫃/,
    sub: '大門進來左手邊整面：工具高櫃（下段左格新做、右格嵌業主既有的實木鞋櫃）、重機器下櫃、上方工具牆。暖白門片、木紋檯面。',
    facts: [
      ['寬', '266'],
      ['高', '253'],
      ['深', '85 / 50 / 33'],
    ],
    spec: [
      ['抽屜', '1 個：三節式鋼珠滑軌，側裝，高 45 mm，深 50', '滑軌品牌見上面'],
      [
        '工具牆門的直條',
        '立體直條紋（圖上畫每條約 3 寬 × 1.2 厚，只是示意）',
        '貴公司有現成的格柵板／直條板材（木紋色）就直接用；沒有再用系統板裁條貼，不用實木',
      ],
      ['落地板件', '一般板', '重機器下櫃和高櫃下段沒有底板，側板直接站在磁磚上，是承重件'],
      ['櫃頂到天花板', '留空，不封板', '天花板有裝潢'],
    ],
    build: toolWallDetail,
    hardware: [
      '板材：櫃體 18 mm，背板 8 mm，門片 18 mm（顏色跟櫃體一樣）。門沒有把手，用反彈器（高櫃抽屜和右邊固定板除外，見下面）。',
      'HINGES',
      '高櫃抽屜：三節式鋼珠滑軌（側裝，高 45 mm，每邊留 1.3 cm），深 50（櫃深 85，抽屜後面空著）。面板一支木紋小把手（約 12 長），一般滑軌，不用反彈式；右邊固定板裝一支同款把手，左右對稱。',
      '活動層板用層板粒：5 mm 孔、間距 3.2 cm，整排鑽（圖上只畫層板上下各 4 個）。重機器下櫃的活動層板用 25 mm 厚板。',
      '工具牆的門：對開 2 片，各 85.4 × 167，正面是木紋色立體直條紋：有現成的格柵板／直條板材就直接用，沒有再用 18 mm 門板貼直條。每片估約 20 公斤（依板材），各 4 個鉸鏈，請確認不會下垂，有疑慮先跟業主討論。門打開會伸出檯面外約 62 cm，檯面靠門那 23 cm 要留空。',
      '工具牆右門（靠高櫃那扇）和高櫃上面左邊兩扇門，鉸鏈在同一個角落，兩邊同時開大會互相碰到；業主說碰到沒關係，不另外加限位，鉸鏈角度照廠商標準（圖上畫開到 90°）。',
      '門上的鐵網和掛鉤業主自己裝：掛鉤只鎖進直條木條，不穿過 18 mm 門板。',
      '放實木鞋櫃那一格朝客廳沒有側板（舊櫃從那邊推進去、門朝客廳開）。上面橫板和上櫃的重量靠四個地方：中間立板、正面那片落地的固定板、後面牆上兩支 L 型鐵件（各 5 寬，貼牆 25、托板 45，膨脹螺絲鎖實牆；離開口邊緣 9 和 30 cm）、上櫃背板和頂上兩個防傾 L 鐵片鎖牆。圖上有畫鐵件和螺絲位置。這是設計上的判斷，沒有做結構計算，請廠商確認。',
      '不在施工範圍：圖上勾「放的東西」才出現的都不是（含業主既有的實木鞋櫃）。',
    ],
    notes: [
      '高櫃朝客廳那面是一整片側板，外面鎖四片木紋厚橫板（深 15、厚 5；長 50／46／40／70，離地 218／186／165／122），背後是素面側板、不貼直條。厚板是空心盒＋隱藏支架，支架從櫃內穿過側板鎖。靠走道的轉角留 14 cm 不裝板。',
      '高櫃 90 寬，正面左右對稱：下段左邊門＋抽屜 45｜右邊固定板（做成假門＋假抽屜）45；門和抽屜的分縫在離地 86（跟重機器下櫃檯面切齊），上段門縫對齊中間那片隔板。實木鞋櫃那格內寬約 44.1（北面下段沒有側板），舊櫃本體 46.5 深，靠到隔板，前面凸出高櫃北面約 2.9 cm。',
      '右邊那片固定板（42.3 × 106，18 mm）從地板頂到上面的橫板，是這一格前面的「腳」：要落地並鎖進橫板和中間立板，不能只是貼上去的薄面板。',
      '高櫃 253 比板材 244 長，分成下段（0～108.5，嵌舊櫃）和上段箱體（108.5～253），接縫藏在 108.5 那條線。工具高櫃、工具牆、電視牆和外套櫃都做到 253（跟東牆窗頂同高）。',
      '高櫃 85 深：實木鞋櫃平台 82（實量），加正面固定板 1.8 和推入空隙約 1 cm。',
      '下段沒有底板，北側（客廳那側）開口給實木鞋櫃推進去；上段箱體北端下方用壁掛鐵件鎖牆撐住。高櫃底下整片是磁磚（木地板交界線沿高櫃正面轉進去）。',
      '重機器下櫃不做底板、門片離地 0.5，地面要平。',
      '重機器下櫃左格正中間的立板是固定的（18 mm，高 81.5、深 30）：靠背板，頂到檯面底、站在地上，鎖檯面和背板，前端下面加 L 型鐵件鎖地，免得被機器撞歪。前面約 17 cm 空著，方便推機器和拉線。',
      '工具牆在不開的鐵窗前面，用一般背板蓋住，鎖在外框側板和中間立板上，不鎖鐵窗；南端露出約 8 cm 沒關係。北端（靠高櫃那側）的側板鎖進窗戶旁邊的實牆；南端那片側板站在窗戶前面，那一側沒有實牆可鎖：側板下端鎖在重機器下櫃上，上端怎麼固定請廠商現場確認。',
      '工具牆受力：兩邊側板和中間立板都站在木紋檯面上，重量往下傳到重機器下櫃的側板和中立板，一路到地。下面兩層固定層板（112、150）用三合一鎖在側板和中間立板上，中間再加短立板撐，跨距約 42，每一小格放 20 公斤以內（也可以改 25 mm 厚板）。上面兩層活動層板跨 85、只靠層板粒，每片 15 公斤以內。固定層板也把 165 高、33 深的箱體拉住，不會外張。活動層板不要調到門鉸鏈的高度（離地約 195／244）。',
      '尺寸是照平面圖換算的（兩個舊櫃是實測），請現場丈量後出施工圖給業主確認。',
    ],
  },
  tv_wall: {
    title: '電視牆（系統櫃）',
    short: '電視牆',
    match: /^系統櫃・電視牆/,
    modes: TV_FRONTS.map(([k, t]) => ['f:' + k, t]), // the floating cabinet's door front
    setMode: k => setTvFront(k.slice(2)),
    sub: '暖白門片、木紋展示格。拆成 4 個箱體在工廠做好，到現場組裝；電視先放在矮櫃檯面上，以後才改掛牆。',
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
    hardware: [
      '板材：櫃體 18 mm，背板 8 mm，門片 18 mm（顏色跟櫃體一樣）。',
      '門沒有把手，用反彈器：按一下門就彈開。',
      'HINGES',
      '層板用層板粒，3.2 cm 一段可調。',
      '懸空矮櫃用吊碼鎖進西牆（磚牆），用磚牆用的膨脹螺絲。',
    ],
    notes: [
      '高櫃 253 比板材 244 長，分成「高櫃主體 8～219」和「頂箱 219～253」兩段，接縫藏在 219 那條門縫。',
      '展示格朝電視那側沒有側板，層板要用隱藏式鐵件鎖進牆，不能只靠背板。',
      '走線散熱通道：懸空矮櫃和展示格下櫃的背板離牆 4 cm，側板和底板做到牆，櫃子後面形成一條封起來的通道；高櫃背板往前退 3 cm，背板後面是線槽，跟這條通道接通，所有電線都在通道裡走，從前面和下面都看不到。懸空矮櫃四扇門各開 4 條直向透氣槽（中間兩扇是散熱用，外面兩扇做成同樣式）。冷空氣從懸空矮櫃底板的百葉和門上的透氣槽進、熱空氣從中間兩扇門出去，一部分經背板上面的小穿線孔進通道、從檯面後緣的鋁散熱片出去。開孔位置見圖。',
      '電視先用現有的 Sony 40 吋，連腳架放在懸空矮櫃檯面上；以後才換掛牆的（圖上畫的是掛牆後的樣子）。牆上不另外做電視插座：電視的電源線和 HDMI 從電視後面往下，經檯面後緣兩片散熱片中間的空隙進通道，接懸空矮櫃裡的插座 7 和機上盒（電視下緣到檯面約 32 cm 這段線露在牆上，前面有聲霸擋住一部分；想完全藏起來可以請水電在牆裡埋一段穿線管）。',
      '機上盒的遙控器是紅外線，門關著會收不到：業主自己買一條紅外線延長線（接收頭貼在檯面上、聲霸旁邊，線從檯面後面兩片散熱片中間的空隙穿下去），櫃子不用另外開孔。遊戲機手把是藍牙，關門也能用。',
      '西牆離地 115 的插座 3 不移（屋主 2026-12-09），留在高櫃左下那格的後面，背板對著它開檢修口。電視的電用懸空矮櫃裡的插座 7。',
      '尺寸是照平面圖換算的，請現場丈量後出施工圖給業主確認。',
    ],
  },
  coat: {
    title: '外套櫃＋穿鞋椅＋玄關隔屏（系統櫃）',
    short: '外套櫃＋玄關隔屏',
    match:
      /^系統櫃・外套櫃＋穿鞋椅（掛畫版）|^系統櫃・外套櫃＋穿鞋椅門片（掛畫版・隱藏可看裡面）|^玄關隔屏（木條格柵＋植栽，下面兩層鞋櫃）|^花槽下鞋櫃門/,
    sub: '大門進來右手邊靠東牆：外套衣櫃（下面三層開放鞋架、中間掛衣、上面帽架）、安全帽格、穿鞋椅和椅子下的矮櫃。暖白門片、木紋椅面。朝客廳那面是整片側板。外套櫃正面最北邊接玄關隔屏（112 長：下面兩層鞋櫃、木紋直條門 2 片，中間花槽，上面直立木條格柵到 213），兩座做成一個 L。外套櫃靠著東牆放，但不固定在牆上（不鑽孔、不用防倒鐵件）。',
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
      '板材：白色櫃體板（側板、立板、頂板、層板、門）全部 18 mm，背板 8 mm；木紋層板（鞋架、帽架）18 mm；只有穿鞋椅的木紋椅面是 4 cm（148 長，要坐人）。外套櫃兩端各加一片 12 mm 見光側封板（60 深，蓋住門片側邊）。圖上看起來比較厚的地方是兩片板併在一起（側板＋封板、矮櫃兩個箱體併排的側板）。',
      '外套櫃中段兩扇大門裝木紋直把手（46 長）；上段兩扇和矮櫃四扇沒有把手，用反彈器。',
      'HINGES',
      '掛衣桿兩支（約 57 和 42 長），兩頭用桿座鎖在立板上，中心離地 171，離上面帽架約 6 cm。',
      '木紋層板：帽架、鞋架 40.2 那片、隔屏鞋櫃右格 21.6 那片固定（鎖死）；其他 21.6 那片（外套櫃鞋架左右兩格、安全帽格下開放鞋架、隔屏鞋櫃左格）是活動的，用層板粒。',
      '衣櫃右格（短外套）兩片活動層板，矮櫃每格一片活動層板，都用層板粒（3.2 cm 一段可調）。',
      '安全帽格上的薄抽屜：三節式鋼珠滑軌（側裝，每邊留 1.3 cm），深 40，面板一支小把手。衣櫃右門（靠安全帽格那扇）開大會碰到拉出來的抽屜，抽屜關上再開門就好，不另外加限位（圖上畫開到 90°）。',
      '木紋椅面一片 148 × 60 × 4，從下面的拉條往上鎖。',
      '朝客廳那面：書法用掛畫鉤鎖在側板上（側板 18 mm＋封板 12 mm），螺絲用 25 mm 以內，不要穿進衣櫃。',
      '玄關隔屏的板材：側板、背板、立板、層板、花槽前板、門片都是 18 mm（木紋色）。木紋直條約 2.6 寬 × 1.2 厚、間隔 0.9，貼在朝客廳的背板、花槽前板和兩扇門上。最長的板是 112（背板、層板、橫桿），木條一支 151。',
      '隔屏鞋櫃門：每片約 55.7 × 41，門板加直條共 3 cm 厚、約 5 公斤，各 2 個鉸鏈（全鋼的厚門鉸鏈）。不裝把手，用反彈器。右門掛在中間立板上，那片立板同時掛門、撐層板和花槽底板。',
      '花槽：304 不鏽鋼接水盤一個，約 106 × 18 × 15，不開孔，四個角焊接（不要只折彎黏合）、焊道打磨過，上緣摺邊蓋住木板。盆栽連濕土和水約 30 公斤。花槽底板和內側四面先上防水漆，木頭不接觸土和水。',
      '木條格柵：木紋色 18 mm 板裁成 4 cm 寬的長條共 16 支（淨高 151），窄邊朝客廳，中心間距 7.2。上下端接在橫桿上。下橫桿 112 × 4.6 × 4 鎖在背板上緣，兩頭卡進兩端側板；上橫桿 112 × 5 × 4。',
      '上橫桿東端：從外套櫃裡面穿過最北邊那片固定面板鎖 2 支長螺絲，頂上再鎖一片 L 形平鐵片（一邊在橫桿上、一邊在外套櫃頂板上）。隔屏背板的東端也從外套櫃側板裡面鎖過來。',
      '不在施工範圍：圖上勾「放的東西」才出現的都不是（坐墊、靠背墊、掛畫、植物）。',
    ],
    notes: [
      '外套櫃正面由北到南：固定面板 15、衣櫃門 45、45，接安全帽格 37 和穿鞋椅；下面矮櫃四扇門各 37（平分），第一扇跟安全帽格同寬、對齊。外套櫃下段鞋架和離地 64 那片固定層板 101.5 寬，加一片立板（對齊上面兩扇門的門縫，離櫃子北側 60）分成左右兩格（約 57 和 42）；衣櫃裡的中隔板也對齊同一條門縫。',
      '最左邊 15 cm 固定面板（避開隔屏的木條）後面加一支 10 cm 深的立料（不是整片立板，裡面空間不隔開），左邊那扇門的鉸鏈鎖在這支上，從 64 通到櫃頂。',
      '矮櫃做成兩個箱體併在一起，中間是兩片側板，四扇門的鉸鏈都鎖得到。安全帽格北側不另做側板，直接用外套櫃的側板（內寬 35.2），抽屜那一段（離地 75.6～86.2）左邊墊一片 1.8 板給滑軌鎖，抽屜面板也跟著內縮 1.8。',
      '外套櫃 213 高，比板材 244 短：一個箱體從離地 3 做到櫃頂 213（不到天花板），側板和兩端 12 mm 見光封板都是一片，沒有接縫。帽架是箱體裡面一片固定木紋層板（離地 178）。最長的板是側板 210，最長的橫板是木紋椅面 134.7。',
      '靠隔屏的衣櫃左門開到約 95° 會碰到隔屏的木條和上橫桿（圖上畫開到 95°）；業主說碰到沒關係，不另外加限位。鉸鏈角度照廠商標準。',
      '玄關隔屏跟外套櫃做成一個 L：隔屏東端頂在外套櫃正面最北邊（28 寬、58 高），北側面跟外套櫃北側面切齊。下面兩層鞋板（離地 3 和 21.6）跟外套櫃的鞋架在轉角對接，用木榫或連接螺絲接起來，所以外套櫃鞋架正面不加門或擋板。先裝外套櫃，再裝隔屏。',
      '隔屏鞋櫃：西端一片側板、中間一片立板，兩扇門都掛左邊、往走道那邊開（東端跟外套櫃連通，沒有側板可以掛）。層板 110 長，中間立板分成兩格各 54.2，中層層板分左右兩片。朝客廳那面一片 18 mm 背板到離地 54，直條貼在上面，層板從背後鎖。木條下端接在花槽後緣的木紋下橫桿（離地 54～58）。',
      '隔屏鞋櫃門開到底：兩扇都伸出隔屏正面約 52 cm，左門超出隔屏西端約 13 cm。兩扇門連直條 3 cm 厚又緊鄰：右門鉸鏈那一邊最靠邊的一條直條內縮一點，或把門縫加大到約 0.5 cm；裝好鉸鏈實際試開，確定只開右門時不會磨到左門。要加第 3 個鉸鏈的話，中間那個要避開離地 21.6 的層板。',
      '花槽內高 16（離地 42～58），因為衣櫃門從離地 64 開始，會掃過花槽靠衣櫃那 45 cm 的上方。',
      '矮櫃是兩個一般有底板的箱體：底板離地 3，前緣下面一條拉條；門片離地約 1 cm，地面要平。兩個箱體靠上面前後的拉條和木紋椅面固定。',
      '不固定在牆上：整座背面靠著東牆放，不鑽孔、不用防倒鐵件，可以移動。外套櫃 213 高、60 深，單獨站會往前倒，所以外套櫃、安全帽格和矮櫃之間用連接螺絲鎖成一整排（254.3 長），隔屏東端也鎖在外套櫃正面：隔屏伸出 112 cm 頂住地面，外套櫃就不會往前倒。隔屏要在外套櫃裝好、鎖上之後才算穩，安裝時先暫時撐住。請廠商確認這樣夠不夠，不夠的話提出不鑽牆的做法。外套櫃北側東牆上有一根白色凸條（約 9 寬、凸出 4 cm），櫃子背面要避開，請現場量。安全帽格和靠背墊都在窗台（離地 90）以下。',
      '尺寸是照平面圖換算的，請現場丈量後出施工圖給業主確認。',
    ],
  },
  divider: {
    title: '隔間櫃・錯落階梯書架（系統櫃）',
    short: '隔間櫃',
    match: /^系統櫃・隔間（錯落階梯）$/,
    sub: '辦公室和客廳中間的隔間櫃。靠西牆那端是 219 高的木紋開放書架，往東一階一階降到 87 高的檯面。下櫃朝客廳開門（木紋直條門 5 扇，加一片固定直條板），東端一扇側門，朝辦公室是整面暖白背板。拆成 4 個下櫃箱體、檯面兩片和書架板件，到現場組裝。',
    facts: [
      ['長', '262'],
      ['高', '219 / 87'],
      ['深', '35'],
    ],
    spec: [
      ['檯面', '兩片系統板（木紋色 3 cm）', ''],
      [
        '門的直條',
        '立體直條紋（圖上畫每條約 1.9 寬 × 1.2 厚，只是示意）',
        '貴公司有現成的格柵板／直條板材（木紋色）就直接用；沒有再用系統板裁條貼，不用實木',
      ],
      ['東端', '不鎖地板', ''],
      ['轉角下櫃', '不開門', '跟門 1 那格之間的兩片側板只做後半，前半空著，從門 1 伸手拿'],
      ['落地板件', '一般板＋防潮', '東端那格底板直接在地上'],
    ],
    build: () => walnutDetail(dividerDetail()),
    hardware: [
      '板材：下櫃箱體 18 mm（暖白），箱體自己的背板 8 mm；朝辦公室那面外面再貼一片 18 mm 暖白見光背板。門片 18 mm，正面貼木紋直條（約 1.9 寬 × 1.2 厚、間隔 1.1），連直條共 3 cm 厚。',
      '書架用木紋色 25 mm 厚板，深 35。立板和層板用三合一＋木榫鎖死；立板底部從下櫃頂板下面往上鎖長螺絲，穿過檯面鎖進立板。',
      'HINGES',
      '門沒有把手，用反彈器。門 1～5 每扇約 31～38 寬 × 76 高，連直條約 6 公斤，各 2 個鉸鏈；東端側門 34.5 × 83（到地），木紋面、沒有直條，2 個鉸鏈，用厚門專用的鉸鏈（門厚 3 cm）。',
      '下櫃每格一片活動層板，用層板粒，3.2 cm 一段可調。門 4、5 後面那格跨距約 59，層板用 25 mm 厚板；其他層板都不超過 35 cm。',
      '檯面：木紋 3 cm 厚、36 深，分兩片，接縫底下用檯面連接螺栓拉緊。跟電視牆懸空矮櫃的檯面用同一種料。',
      '底座：8 cm 高黑色內縮踢腳，做成框架（長料分兩段）或用調整腳加踢腳板，地面不平靠這裡調水平。',
      '固定：書架最西邊的立板鎖進西牆（4 支，西牆是磚牆）；轉角格每片層板下面一支隱藏 L 鐵件，鎖在電視牆高櫃的側板上（共 3 支，中間的縫先墊實）。4 個下櫃箱體互相用連接螺絲鎖在一起，再鎖在底座上。',
    ],
    notes: [
      '下櫃拆成 4 個箱體（寬 37.3／72／97.9／53），第二、三個裡面各一片立板。最後一個是東端開門的格子。6 扇門的門縫藏在直條的縫裡；最後一段 53 寬是固定的直條板，不是門。',
      '整座 262 比板材 244 長，長的東西都分段：下櫃 4 個箱體；見光背板 109.3＋151；檯面 145.3＋117.3；踢腳兩段。最長的一片板是 151，書架立板最長 129.5。背板接縫在離西牆 109 cm（下櫃箱體的接縫）；檯面接縫壓在書架最東邊那支立板下面。',
      '書架的重量往下傳：靠牆那兩支立板（整支到頂）和最東邊那支，正下方都有下櫃的側板或中立板，一路到踢腳框和地板；最下層中間那支（離西牆約 91.5）落在門 2 那格上面，跨距約 35，由檯面加櫃頂板承受。往上每層的立板站在下一層的層板上（淨跨最多約 52），所以上面三層只放輕的東西，請提供每層的承重數字。門縫對著下櫃的立板，所以門的寬度不完全一樣（門 1～5：36.9／35.1／35.1／31.4／31.4，最後一段固定板 53）。',
      '防傾倒：書架 219 高、只有 35 深，兩面開放沒有背板（轉角格也是開放格，不封背板）。前後方向靠西端鎖牆和鎖電視牆高櫃；左右方向只靠鎖死的層板和立板，沒有背板撐：請確認立板和層板的接合夠不夠，或在轉角格加隱藏鐵件。所以電視牆高櫃要先裝好、鎖牆，再裝隔間櫃。離牆最遠的那一階（120 高）只靠層板和檯面連回去：請確認立板和檯面之間要不要加隱藏鐵件。',
      '東端那格（內長 53）不做踢腳，底板直接在地上（底下墊片調水平），側門到地，內高約 80.4。朝客廳的黑色踢腳整排連續（那一段是飾板）；朝辦公室的背板在這 53 cm 直接到地。這一格東端沒有側板，靠朝客廳的固定板、朝辦公室的背板、上下兩片板和隔壁箱體鎖在一起；側門的鉸鏈鎖在辦公室那面的 18 mm 背板上。東端到東牆約 130 cm。',
      '櫃尾（東端）沒有靠牆，只有 87 高，靠西端的固定和整座的重量站著。',
      '門打開會伸出正面約 38 cm。門 1 緊靠電視牆高櫃（高櫃比櫃面凸出 85.3），所以鉸鏈一定要在右邊。',
      '門連直條 3 cm 厚：門 1 和門 2、門 3 和門 4 各自背對背鎖在同一片立板的兩邊，兩扇都開大會互相碰到；業主說碰到沒關係，不另外加限位（圖上畫開到 90°）。同一片立板兩邊的鉸鏈上下錯開約 5 cm，螺絲才不會對頂。其他門鉸鏈那一邊最靠邊的一條直條內縮一點，或把門縫加大到約 0.5 cm；裝好鉸鏈實際試開，確定開門不會磨到隔壁那扇。',
      '下櫃的活動層板不要調到鉸鏈的高度（離地約 17 和 75），會卡到鉸鏈座。',
      '尺寸是照平面圖換算的，請現場丈量後出施工圖給業主確認；西牆如果不垂直，靠牆那片立板要現場修邊。',
    ],
  },
  floor: {
    title: '木地板（SPC 石塑地板）',
    short: '木地板',
    match: /^$/,
    get sub() {
      return `客廳＋辦公區一整片，穿過拱門到樓梯前、廚房門口。${current === 4 ? '跟車庫的交界是一條曲線，接到安全帽格南緣。' : '跟車庫的交界有三個版本（上面可以切換，目前預設曲線接安全帽格）。'}藍色是不鋪的地方；櫃子和鋼琴不是地板師傅的範圍，只畫出來看位置。`;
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
      ['總厚度／耐磨層', null, '跟車庫石材、廚房磁磚的高低差會決定收邊條的款式'],
      ['鋪設方向', null, '網頁上畫成東西向只是示意；常見是順著長邊（南北 834）或順著從大門看進來的方向，請師傅建議'],
      ['現有地面', null, '現場確認是什麼地面、平整度夠不夠（一般要求 2 m 內高低差 3 mm 以內），要不要先整平或拆除'],
      ['防潮墊', null, '底板自帶 IXPE 墊或另鋪，照品牌規範'],
      ['踢腳板', null, '牆邊現有暗紅色油漆踢腳保留；伸縮縫要被蓋住'],
      ['跟車庫的交界', '古銅色收邊條（寬約 1.8）', 'T 型或高低差收邊條看兩邊的高度；圓角和曲線版要用可以彎的款式'],
      ['廚房門口收邊', null, '跟廚房磁磚的收邊條款式'],
      ['系統櫃底下', null, '先鋪地板再裝櫃，或櫃子先裝、地板繞著櫃子鋪（見下面「施工要注意」）'],
    ],
    build: floorDetail,
    hardware: [
      '浮貼卡扣，不上膠、不打釘，照品牌的施工規範。',
      '牆邊、櫃邊、門檻邊、樓梯邊都留伸縮縫（照品牌規範，一般 8～10 mm），用踢腳板或收邊條蓋住。',
      '整片最長約 10.2 m（廚房牆到車庫交界）、最寬 3.92 m：要不要在拱門下加伸縮收邊條，照品牌規範。',
    ],
    notes: [
      '上面會站四座系統櫃：電視牆（沿西牆，347 長）、隔間櫃（262 長）、玄關隔屏和外套櫃。卡扣地板被很重的櫃子壓住會不能伸縮，請師傅說明這間要先鋪地板再裝櫃，還是櫃子位置留空、繞著櫃子鋪；跟系統櫃廠商排好施工順序。',
      '廚房門下緣離地約 1 cm：如果門往樓梯這側開，鋪了地板要確認門還開得動，不夠要修門。',
      '廁所門有 12 高的門檻（磁磚墊高），地板頂到門檻邊，不用另外收邊。',
      '樓梯第一階和扶手柱要繞著切，邊上留伸縮縫，用矽利康或收邊條收。',
      '鋼琴（直立式，約 200～250 公斤）會放在地板上：腳下加琴腳墊，搬動時不要直接拖。',
      '面積照平面圖換算（牆面到牆面），請現場丈量後報價。',
    ],
    quote: [
      '每坪單價（含料、含工）、坪數和損耗怎麼算。',
      '收邊條（車庫交界、廚房門口、樓梯、牆邊）、防潮墊、踢腳板：含在單價內或另計。',
      '現有地面整平、拆除、清運（如需要），家具搬移（鋼琴另請專業搬運）。',
      '品牌、系列、厚度、保固年限；施工保固幾年。',
    ],
  },
};
DETAILS.coat_testing = {
  ...DETAILS.coat,
  title: '外套櫃＋玄關隔屏・參考圖風格（試做）',
  short: '外套櫃試做',
  match: /^系統櫃・外套櫃＋玄關隔屏（方案 4/, // the piece in 方案 4
  sub: '試做版，照參考圖的風格：奶油白平板門、圓弧收邊、木紋檯面；上段是扁木條，下端卡在檯面靠客廳那邊、一支一個的缺口裡，上面一支跟木條一樣窄的橫條。隔屏下面是鞋櫃（每格兩片活動平層板、不做抽屜），上面一片木紋平板，不做花槽；隔屏深 27（比原版少 1）。位置、外套櫃本體和隔屏長度都跟原版一樣（隔屏 112、整排 254.3）；原版還在 #coat。',
  facts: DETAILS.coat.facts.map(q => (q[0] === '隔屏深' ? ['隔屏深', '27'] : q)),
  build: coatTestDetail,
  modes: [
    ['', '隔屏木條'],
    ['s:seller', '木條 5、間隔約 5'],
    ['s:wide', '木條 5、間隔約 7.5'],
  ], // slat spacing: about 5 or about 7.5 (owner 2026-12-18)
  setMode: k => (CT.screen = k.slice(2)),
  spec: DETAILS.coat.spec.filter(([k]) => !/隔屏|花槽/.test(k)),
  hardware: [
    ...DETAILS.coat.hardware.filter(t => !/隔屏|花槽|木條|148 長/.test(t)),
    '隔屏：櫃身、背板、門都是奶油白 18 mm，門片平板、反彈器；西端朝玄關那個角用圓弧彎板（R13，跟穿鞋椅末端一樣的一般圓弧收邊料），朝客廳那邊是直角。上面 1.8 cm 木紋檯面，同一個角導圓。',
    '隔屏上段：扁木條（18 mm 木紋板裁條），沒有下橫框、木條後面不做背板（照賣家 2026-12-18）：5 寬木條（間隔約 5 是 10 支、約 7.5 是 8 支，可切換），最西邊一片 10 深的南北向立板；檯面靠客廳那邊每支木條各切一個 1.8 深的缺口，木條下端卡進去、從客廳那側橫鎖螺絲；最上面一支 3 cm 高、1.8 深的木紋橫條（跟木條一樣窄，不做整片頂板）壓在木條頂端，橫條底 213.5，東端壓在外套櫃頂上鎖住。上端只靠這支橫條，穩不穩請廠商評估。',
    '隔屏鞋櫃：每格兩片木紋活動平層板，分三層、每層淨高約 17.3，踢腳 5；左邊奶油白平板門（開的那邊兩個角導圓 R6），右邊木紋門退進櫃體約 2 cm，白門蓋過木紋門約 7 cm，跟穿鞋椅矮櫃那邊同一種做法；反彈器、不裝把手。門上緣跟檯面之間留 1.5 的內凹的木紋板條。不做抽屜。',
    '矮櫃尾端：13 寬實心圓弧收邊（R13），椅面木紋板跟著切圓角。',
  ],
  notes: [
    '這是試做，給業主比較風格用，不是施工版。',
    '隔屏鞋櫃：西端朝玄關的角導圓，左右兩格靠中間立板分（門 45 和 54），兩扇門的鉸鏈都在西邊：左門掛圓角起點的立板，右邊木紋門掛中間立板。圓角裡面空著、用立板隔開。深 27（淨深 23.4，右格少 2），平層板三層，放室內拖鞋：24.5 號（外長約 27.5）要橫著放、每層每格 1 雙；外出鞋放外套櫃的鞋架。',
    '矮櫃整排短 13（尾端圓弧），四扇門各 33.75；鞋子每格還是 3 雙寬。穿鞋椅坐的地方少 13。',
    '尺寸是照平面圖換算的，請現場丈量後出施工圖給業主確認。',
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
  title: '電視牆・二版（方案 4）',
  short: '電視牆二版',
  match: /^系統櫃・電視櫃 ver2/, // the piece in 方案 4
  modes: null,
  setMode: null,
  sub: '跟方案 3 的電視牆（#tv_wall）一樣，只差兩點：懸空矮櫃南端做圓角（R13，跟穿鞋椅尾端同一種弧），矮櫃的門不開槽，中間兩扇的上緣往中縫低 5 cm（＼＿＿ ＿＿／），透氣兼扣手；每格加一片活動層板，分上下兩層；尺寸照賣家定稿：四扇門一樣寬、最北 9 cm 固定板；背板貼牆、吊碼掛牆，下層中間 61.8 寬不做背板、直接看到牆上的插座。',
  build: () => detailChosenTones(tvWallDetail(35, { round: 13.1, front: 'scoop', shelf: true, wall: true })),
};
const detailOf = name => {
  const k = Object.keys(DETAILS).find(k => DETAILS[k].match.test(name || ''));
  return k === 'divider' ? divPage() : k; // the divider opens at the door front the house shows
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
  DV.controls.maxPolarAngle = Math.PI * 0.52;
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
      .find(h => shown(h.object));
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
  });
  r.domElement.addEventListener('contextmenu', e => e.preventDefault());
  (function tick() {
    requestAnimationFrame(tick);
    if (!DV.open) return;
    for (const d of DV.doors) {
      d.angle += (d.target - d.angle) * 0.16;
      if (Math.abs(d.target - d.angle) < 0.002) d.angle = d.target;
      if (d.lift) {
        const dy = (d.angle / DT.open) * d.lift; // a loose piece lifts straight up, with what stands on it
        d.pv.position.y = d.y0 + dy;
        for (const o of d.follow || []) o.position.y = o.userData.y0 + dy;
      } else if (d.slide) {
        d.pv.position.z = d.z0 + (d.angle / DT.open) * d.slide;
        for (const m of d.mid || []) m.position.z = d.midZ + ((d.angle / DT.open) * d.slide) / 2;
      } else d.pv.rotation.y = -d.s * Math.min(d.angle, d.max || 9);
    }
    if (DV.fly) {
      DV.camera.position.lerp(DV.fly.p, 0.12);
      DV.controls.target.lerp(DV.fly.t, 0.12);
      if (DV.camera.position.distanceTo(DV.fly.p) < 0.5) DV.fly = null;
    }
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
    <section><h2>${esc(def.partsTitle || '組成（點一下看那一段，門會打開）')}</h2><ul class="dparts">${m.parts.map(p => `<li><button type="button" data-dpart="${p.key}" aria-pressed="false"><b>${esc(p.name)}<em>${esc(p.dim)}</em></b><span>${esc(p.text)}</span></button></li>`).join('')}</ul></section>
    <section><h2>規格（「待定」的項目會再跟業主確認）</h2><dl class="dspec">${[...(def.common === false ? [] : COMMON_SPEC), ...(def.spec || [])].map(([k, v, h]) => `<dt>${esc(k)}</dt><dd>${v ? esc(v) : '<span class="tbd">待定</span>'}${h ? `<small>${esc(h)}</small>` : ''}</dd>`).join('')}</dl></section>
    <section><h2>${esc(def.how || '五金與做法')}</h2><ul class="dlist">${def.hardware.map(t => `<li>${esc(t === 'HINGES' ? `西德鉸鏈，角度和數量照廠商標準做法，不用加價的廣角款（圖上照門高 100 以下 2 個、160 以下 3 個、更高 4 個畫，共 ${hinges} 個，只是參考）。用反彈器的門要配反彈器專用的無緩衝鉸鏈（緩衝鉸鏈會把門吸住、彈不開）；有把手的門用緩衝鉸鏈。反彈器圖上都有畫：裝在門開口那一側、鎖在櫃內的橫板上，門背面對應位置貼一片鐵片；門高超過 120 的上下各一顆。` : t)}</li>`).join('')}</ul></section>
    <section><h2>施工要注意</h2><ul class="dlist warn">${[...(fixed.length ? [`鋼琴放進隔間櫃時：${fixed.map(d => d.label).join('、')}固定不開。`] : []), ...(m.notes || []), ...def.notes].map(t => `<li>${esc(t)}</li>`).join('')}</ul></section>
    <section><h2>報價單要記載</h2><ol class="dlist">${(def.quote || QUOTE_NOTES).map(t => `<li>${esc(t)}</li>`).join('')}</ol></section>`;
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
  const k = decodeURIComponent(location.hash.slice(1));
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
