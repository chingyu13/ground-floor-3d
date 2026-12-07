const DETAILS = {
  tool: {
    title: '工具高櫃＋重機器下櫃（系統櫃）',
    short: '工具櫃',
    match:
      /^系統櫃・(工具高櫃|重機器下櫃|洞洞板工具牆|工具牆格柵對開門|木直條滑門)|^高櫃側面(內嵌展示格|柚木層架)|^舊實木鞋櫃|^舊灰色系統櫃/,
    sub: '大門進來左手邊整面：工具高櫃（下段左邊放施工圖、右邊嵌沿用的實木鞋櫃）、重機器下櫃、上方洞洞板工具牆。奶油白門片、柚木檯面。',
    facts: [
      ['寬', '282.6'],
      ['高', '250'],
      ['深', '85 / 50 / 33'],
    ],
    build: toolWallDetail,
    hardware: [
      '板材：櫃體 18 mm，背板 8 mm，門片 18 mm（顏色跟櫃體一樣）。門沒有把手，用反彈器。',
      'HINGES',
      '高櫃下段左格：85 深的櫃子放 42 深的圖本，後面會空出約 38 cm，要先拿開圖本才拿得到，只適合放很少用的東西。想把深度用滿，可以把下層改成一個重型全拉式拉籃（滑軌 80 cm、承重 60 公斤以上），圖本封面朝門一本一本往後排，約可放 18 本；要加錢，請屋主決定。',
      '系統櫃廠商不提供的東西：舊實木鞋櫃（業主既有）、工具牆門上的鐵網、照片和玩偶、柚木層板上的擺設、櫃子裡放的工具。細節頁取消「放的東西」後剩下的才是廠商要做的。',
      '放實木鞋櫃那一格朝客廳的一面沒有側板（櫃子要從那邊推進去、門朝客廳開），上面橫板和上櫃的重量靠四個地方：中間立板、正面那片落地的固定板、後面牆上的兩支 L 型鐵件（各 5 寬，貼牆 25、托板 45，膨脹螺絲鎖實牆；離開口邊緣 9 和 30 cm，從客廳看不到）、上櫃背板和頂上兩個防傾 L 鐵片鎖牆。圖上有畫出鐵件和螺絲位置。這是設計上的判斷，沒有做結構計算，請廠商確認。',
      '活動層板的位置都畫了層板粒和一排孔（5 mm 孔、間距 3.2 cm，圖上只畫層板上下各 4 個）；實際請廠商整排鑽，之後才能調高度。',
      '洞洞板上掛的工具都畫了掛鉤，掛鉤是買洞洞板時配的現成品，不是廠商做的。',
      '工具牆右門（靠高櫃那扇）和高櫃上面左邊的兩扇門，鉸鏈在同一個角落，都用 90° 限位鉸鏈（這頁就是畫開到 90°）：工具牆的門連直條 3.3 cm 厚，開超過 90° 會斜到高櫃前面，擋到高櫃的門和抽屜。兩扇都開到底時門面幾乎貼在一起，門上有掛東西的話不要同時全開。',
      '高櫃抽屜用三節式鋼珠滑軌（側裝，高 45 mm，每邊留 1.3 cm），深 50（櫃深 85，抽屜後面空著）。面板上一支柚木小把手（約 12 長），用一般滑軌，不用反彈式；右邊固定板裝一支一樣的把手，左右對稱。',
      '高櫃和重機器下櫃的活動層板都用層板粒，3.2 cm 一段可調。重機器下櫃的層板用 25 mm 厚板。',
      '工具牆的門：一組對開 2 片，各 88 × 162，門板 18 mm 正面貼柚木直條（每片 22 條，約 3 寬 × 1.2 厚）。門片 88 寬比一般系統櫃門（60 以內）寬很多、連格柵約 20 公斤：每片至少 5 個鉸鏈，請廠商確認不會下垂，不行就改 4 片。門打開會伸出檯面外約 65 cm；檯面靠門那 23 cm 要留空，門才開得了。門上掛的東西（已定案）：右邊那片（靠高櫃）掛一片 62 × 94 的黑色鐵網夾照片，幾乎不凸出；左邊那片（靠大門）鎖 2 個黑色鐵網層架（長 56／44 × 深 10，凸出門面約 11 cm）放玩偶。每件都鎖在單一片門內，不跨門縫。',
      '門上的鐵網用黑色掛鉤掛：掛鉤鎖進格柵木條（螺絲不穿過 18 mm 門板）。照片鐵網上緣 4 個、下緣 2 個；每個鐵網層架上緣 3 個、下緣 2 個，共 16 個。下緣那幾個是防止開關門時鐵網晃動。',
    ],
    notes: [
      '高櫃朝客廳那面是一整片側板，正面上 45｜45、下 45｜45。那片側板外面鎖四片柚木厚橫板（深 15、厚 5；長 50／46／40／70，離地 218／186／165／122），上下間距故意不一樣（32／21／43）、左右錯開，顏色和其他柚木一樣，背後是素面側板、不貼直條。厚板是空心盒＋隱藏支架，支架從櫃內穿過側板鎖。靠走道的轉角留 14 cm 不裝板。',
      '正面左右對稱：下段左邊門＋抽屜 45｜右邊假門＋假抽屜 45，門和抽屜的分縫在離地 88（跟重機器下櫃檯面切齊），上段門縫對齊中間那片隔板。所以實木鞋櫃那格做 45 寬（實木櫃 39，不推到底），高櫃從 90.2 加寬到 95.8，多出來的 5.6 往客廳那邊長，靠重機器下櫃那邊不動。',
      '高櫃 250 比板材 244 長，分成下段（0～108.5，嵌舊櫃）和上段箱體（108.5～250），接縫藏在 108.5 那條線。',
      '高櫃要 85 深：實木鞋櫃長 81.5，加正面假門 1.8 和推入空隙約 1 cm。',
      '下段沒有底板，北側（客廳那側）開口給實木鞋櫃從客廳推進去；上段箱體北端下方用壁掛鐵件鎖牆撐住。',
      '高櫃加寬後北邊 5.6 cm 超過地板交界線（z 448）：交界線在高櫃這段沿著高櫃正面轉進去，高櫃底下整片都鋪磁磚，舊櫃才不會一邊站磁磚一邊站木地板。',
      '重機器下櫃不做底板、門片離地 0.5，地面要平。',
      '重機器下櫃左格的活動直立隔板：放在正中間、調整腳頂緊時，它剛好在工具牆那支短立板的正下方，會幫忙撐住檯面中段，檯面比較不會下垂；放在旁邊或三分之二處就幾乎沒有幫助。因為它會被拿走，檯面和工具牆的設計不能靠它：沒有它也要撐得住。重的機器都放地上，所以這片主要是分隔，調整腳旋到不會晃就好，用一般的調整腳即可。鋁 U 槽內寬 2 cm、深 1.5 cm、長約 39，鎖在柚木檯面底下，前端離門約 7 cm，避開反彈器。隔板下面兩支調整腳要有橡膠墊，才不會刮地板。三個位置是暫定的，要加或改位置只要多鎖一條槽。',
      '工具牆的洞洞板在不開的窗戶前面，鎖在外框側板、中間立板和窗戶兩側的實牆上，不鎖鐵窗。',
      '工具牆裡面怎麼受力（都用系統櫃板材）：兩邊側板和中間立板都站在柚木檯面上，重量往下傳到重機器下櫃的側板和中立板，一路到地。下面兩層固定層板（112、150）用三合一鎖在側板和中間立板上，中間再有短立板撐著，跨距從 85 變成約 42，下垂只剩原來的八分之一左右；每一小格（約 42 寬）放 20 公斤以內。這兩層也可以改用 25 mm 厚板。上面兩層活動層板跨 85、只靠層板粒，每片 15 公斤以內，放輕的。固定層板也把又高又淺的箱體（162 高、33 深）拉住，不會外張。更重的機器放下櫃的地上。活動層板不要調到門鉸鏈的高度（離地約 193／241），會卡到鉸鏈座。',
      '尺寸照平面圖換算，下單前要到現場量；兩個舊櫃的尺寸是實測。',
    ],
  },
  tv_wall: {
    title: '電視牆（系統櫃）',
    short: '電視牆',
    match: /^系統櫃・電視牆/,
    sub: '奶油白門片、柚木展示格。拆成 4 個箱體在工廠做好，到現場組裝；電視另外掛牆。',
    facts: [
      ['寬', '348.5'],
      ['高', '255'],
      ['深', '35'],
    ],
    build: tvWallDetail,
    hardware: [
      '板材：櫃體 18 mm，背板 8 mm，門片 18 mm（顏色跟櫃體一樣）。',
      '門沒有把手，用反彈器：按一下門就彈開。',
      'HINGES',
      '層板用層板粒，可以每 3.2 cm 調一次高度。',
      '懸空矮櫃用吊碼鎖進實牆；牆要是磚牆或 RC，輕隔間要先補強。',
      '展示格和懸空矮櫃下方用 LED 鋁條燈，開關接在牆上。',
    ],
    notes: [
      '高櫃 255 比板材 244 長，所以分成「高櫃主體 8～222」和「頂箱 222～255」兩段，接縫藏在 222 那條門縫。',
      '展示格朝電視那側不加側板時，層板要用隱藏式鐵件鎖進牆，不能只靠背板。',
      '電視掛牆不靠櫃子。施工前先在牆裡埋電源和 HDMI 穿線管，從電視後面走到懸空矮櫃的線孔。',
      '原本在西牆離地 115 的插座 3 會被高櫃蓋住，請水電移到電視後面（往南約 2.2 m，同樣離地 115，電視會擋住）。',
      '尺寸是照平面圖換算的，下單前要到現場量。',
    ],
  },
  coat: {
    title: '外套櫃＋穿鞋椅＋玄關隔屏（系統櫃）',
    short: '外套櫃＋玄關隔屏',
    match:
      /^系統櫃・外套櫃＋穿鞋椅（掛畫版）|^系統櫃・外套櫃＋穿鞋椅門片（掛畫版・隱藏可看裡面）|^玄關隔屏（細圓木柱＋植栽，下面兩層鞋櫃）|^花槽下鞋櫃門/,
    sub: '大門進來右手邊靠東牆：外套衣櫃（下面三層開放鞋架、中間掛外套、上面放帽子安全帽）、安全帽格、穿鞋椅和椅子下的矮櫃。奶油白門片、柚木椅面。朝客廳那面是整片側板，掛鶴衝天。外套櫃正面最北邊接玄關隔屏（121 長：下面兩層鞋櫃、柚木直條門 2 片，中間花槽，上面細圓木柱到 225），兩座做成一個 L。',
    facts: [
      ['寬（沿東牆）', '251.3'],
      ['高', '225'],
      ['深', '60'],
      ['隔屏長', '121'],
      ['隔屏深', '28'],
    ],
    build: coatDetail,
    hardware: [
      '板材：櫃體 18 mm，背板 8 mm，門片 18 mm（顏色跟櫃體一樣）。外套櫃兩端各加一片 12 mm 見光側封板（60 深，蓋住門片側邊）。',
      '板子厚度只有三種：白色櫃體板（側板、立板、頂板、層板、門）全部 18 mm；柚木層板（鞋架、帽架）也是 18 mm；只有穿鞋椅那片柚木椅面是 4 cm（要坐人、138 長，做厚才不會彎，也是整座的一條重點線）。畫面上有些地方看起來比較厚，是兩片板併在一起（例如外套櫃側板 18 mm 外面再貼一片 12 mm 封板、矮櫃中間兩個箱體的側板併排）。',
      '外套櫃中段兩扇大門裝柚木直把手（46 長）；上段兩扇和矮櫃四扇沒有把手，用反彈器。',
      'HINGES',
      '掛衣桿：橢圓或圓鋁管兩支（約 60 和 45 長），兩頭用桿座鎖在立板上，中心離地 175，離上面帽架約 6 cm。',
      '鞋架和帽架是柚木色層板，固定（鎖死），不用層板粒。',
      '矮櫃：全部用系統櫃板材，每格一片活動層板（層板粒，3.2 cm 一段可調）；跟對面重機器下櫃同一種。',
      '安全帽格上的薄抽屜用三節式鋼珠滑軌（側裝，每邊留 1.3 cm），深 40；面板一支小把手。衣櫃右門（靠安全帽格那扇）用 90° 限位鉸鏈：開超過 90° 門板會斜到安全帽格前面，抽屜拉出來時會碰到。',
      '柚木椅面一片 138 × 60 × 4，從下面的拉條往上鎖。坐墊用魔鬼氈固定，可以拆下來洗；靠背墊背後一片薄板鎖在牆上。',
      '系統櫃廠商不提供的東西：坐墊、靠背墊（另外訂做）、兩幅掛畫（家裡原有的鶴衝天和山水布）、花槽裡的植物。細節頁取消「放的東西」後剩下的才是廠商要做的。',
      '朝客廳那面：鶴衝天用掛畫鉤鎖在側板上（側板 18 mm＋封板 12 mm，螺絲用 25 mm 以內，不要穿進衣櫃）。',
      '玄關隔屏的板材：側板、背板、立板、層板、花槽前板、門片都是 18 mm（柚木色）。柚木直條約 2.6 寬 × 1.2 厚、間隔 0.9，用貼的：貼在朝客廳的背板、花槽前板和兩扇門上。最長的板是 121（背板、層板、橫桿），木柱一支 168，244 的料都裁得出來。',
      '隔屏鞋櫃門：每片約 60 × 41，門板加直條共 3 cm 厚、約 5 公斤，各 2 個鉸鏈（用全鋼的厚門鉸鏈）。不裝把手，用反彈器。右門掛在中間立板上，那片立板同時掛門、撐層板和花槽底板。',
      '花槽：不鏽鋼（或 FRP）接水盤一個，約 115 × 18 × 15，不開孔，上緣摺邊蓋住木板。裡面 3 個可拆塑膠內盒（各約 38 × 17 × 11，底部有洞，墊高 2 cm）。花槽底板和內側四面先上防水漆。',
      '圓木柱：柚木圓棒直徑約 2.3（現成 2.4 也可以）共 17 支，上下橫桿各鑽 2.5 cm 深的孔，上膠插入。下橫桿 121 × 4.6 × 4 鎖在背板上緣，兩頭卡進兩端側板；上橫桿 121 × 5 × 4。',
      '上橫桿東端：從外套櫃裡面穿過最北邊那片固定面板鎖 2 支長螺絲，頂上再鎖一片 L 形平鐵片（一邊在橫桿上、一邊在外套櫃頂板上）。隔屏背板的東端也從外套櫃側板裡面鎖過來。',
    ],
    notes: [
      '這裡畫的是跟全屋頁同一座櫃子，只是照實際做法補上板子。跟全屋頁不一樣的地方：（1）下段鞋架和離地 64 那片固定層板 108 寬，18 mm 板跨不過去（超過約 90 cm 會下垂），所以加一片立板（對齊門縫），鞋架層板分成左右兩片；（2）最左邊 15 cm 固定面板後面加一支 10 cm 深的立料（不是整片立板，裡面空間不隔開），左邊那扇門的鉸鏈鎖在這支上；（3）矮櫃做成兩個箱體併在一起，中間是兩片側板，四扇門的鉸鏈都鎖得到；（4）帽架上緣對齊 183 那條門縫。外面看起來都一樣。',
      '外套櫃側板 222 長（3～225），一片 244 的板裁得出來，不用分段。最長的橫板是柚木椅面 138。隔屏最長的是木柱 168 和 121 的板。',
      '衣櫃裡的中隔板和下段鞋架的立板都對齊兩扇門的門縫（離櫃子北側 63.5 cm），開門時門縫後面就是隔板，不會看到板子擋在門洞中間。',
      '靠隔屏的兩扇左門（衣櫃左門、上櫃左門）一定要用 95° 鉸鏈或加限位，這頁就是畫開到 95°：門邊離上橫桿約 4.7 cm，把手離木柱約 5.3 cm。用一般 110° 的鉸鏈會撞到木柱和上橫桿（開到 100° 時門邊離上橫桿只剩約 0.4 cm）。其他門照一般開到約 100°～110°。',
      '衣櫃門從離地 64 開始，會掃過隔屏花槽靠衣櫃那 48 cm 的上方：那一段只能種 62 cm 以下的矮植物。',
      '玄關隔屏跟外套櫃做成一個 L，這頁一起畫。隔屏東端頂在外套櫃正面最北邊（28 寬、58 高），北側面跟外套櫃北側面切齊，上橫桿鎖在外套櫃上。下面兩層鞋板（離地 3 和 21.6）跟外套櫃的鞋架在轉角對接，用木榫或連接螺絲接起來，所以外套櫃鞋架正面不能加門或擋板。先裝外套櫃，再裝隔屏。',
      '隔屏跟全屋頁不一樣的地方（外面看起來一樣）：（1）全屋頁的兩片門只是一片面板，這裡補上門要掛的板子：西端一片側板、中間一片立板。兩扇門都掛左邊、往走道那邊開，因為東端要跟外套櫃連通、沒有側板可以掛，門如果朝外套櫃開也會擋住外套櫃的鞋架。（2）鞋櫃層板 119 長，18 mm 板跨不過去，中間立板把它分成兩格各 58.7，中層層板分成左右兩片。（3）朝客廳那面加一片 18 mm 背板（到離地 54），直條貼在上面，層板從背後鎖，整座才不會歪。（4）木柱下面加一支柚木下橫桿（離地 54～58，在花槽後緣），木柱插在橫桿上；全屋頁的木柱是直接立在花槽裡。（5）花槽裡加接水盤和可拆內盒。（6）鞋子畫 8 雙（全屋頁 6 雙）。',
      '隔屏鞋櫃門開到底：兩扇都伸出隔屏正面約 56 cm；左門會超出隔屏西端約 13 cm 到走道上，開著時走過要留意。兩扇門連直條 3 cm 厚又緊鄰，右門鉸鏈那一邊最靠邊的一條直條要內縮一點或把門縫加大到約 0.5 cm，請廠商裝好鉸鏈實際試開，確定只開右門時不會磨到左門。要加第 3 個鉸鏈的話，中間那個要避開離地 21.6 的層板。',
      '花槽只有 16 深（離地 42～58，因為衣櫃門從 64 開始要掃過上面），內盒土深約 11 cm：虎尾蘭、白鶴芋選 5 吋左右的小盆。接水盤不開排水孔，水多了從內盒旁邊看得到，用海綿吸掉；澆水少量多次。木頭不能直接碰土和水。',
      '隔屏西端沒有落地的柱子：上橫桿靠東端鎖在外套櫃和 17 支木柱撐住。粗估用 10 公斤的力推西端頂部會晃約 1 cm，平常不會有感覺，但不要靠在上面或掛重物。想更穩的話有兩個做法，都會改外觀，要屋主決定：把最西邊那支圓木柱換成 4 × 5 的方柱（從花槽裡面往上到橫桿），或上橫桿加一支細鐵件接天花板。',
      '風水：朝客廳那面封到地，從客廳看不到鞋子；矮櫃和隔屏鞋櫃的鞋子都在門後面。外套櫃下段鞋架朝玄關是開放的，如果長輩希望連玄關也看不到鞋子，可以改放收納籃，或跟廠商討論加門（要避開隔屏那 28 cm）。',
      '矮櫃沒有底板、門片離地約 1 cm，地面要平。兩個箱體靠上面前後的拉條和柚木椅面固定，背後要鎖牆。',
      '外套櫃北側靠著東牆那根白色凸條（約 9 寬、凸出 4 cm），高櫃要鎖牆防傾倒。安全帽格和靠背墊都在窗台（90）以下。',
      '尺寸照平面圖換算，下單前要到現場量。',
    ],
  },
  divider: {
    title: '隔間櫃・階梯書架 4-3-2（系統櫃）',
    short: '隔間櫃',
    match: /^系統櫃・隔間（4-3-2 階梯）$/,
    sub: '辦公室和客廳中間的隔間櫃。靠西牆那端是 222 高的柚木開放書架，往東一階一階降到 90 高的檯面。下櫃朝客廳開門（柚木直條門 5 扇，加一片固定直條板），東端一扇側門，朝辦公室是整面奶油白背板。拆成 4 個下櫃箱體、檯面兩片和書架板件，到現場組裝。',
    facts: [
      ['長', '269.5'],
      ['高', '222 / 90'],
      ['深', '35'],
    ],
    build: dividerDetail,
    hardware: [
      '板材：下櫃箱體 18 mm（奶油白），箱體自己的背板 8 mm；朝辦公室那面外面再貼一片 18 mm 奶油白見光背板。門片 18 mm，正面貼柚木直條（約 1.9 寬 × 1.2 厚、間隔 1.1），連直條共 3 cm 厚。',
      '書架用柚木色 25 mm 厚板，深 35。立板和層板用三合一＋木榫鎖死；立板底部從下櫃頂板下面往上鎖長螺絲，穿過檯面鎖進立板。',
      'HINGES',
      '門沒有把手，用反彈器。門 1～5 每扇約 35～38 寬 × 79 高，連直條約 6 公斤，各 2 個鉸鏈；東端側門 34.5 × 86（到地），柚木面、沒有直條，2 個鉸鏈，要用厚門專用的鉸鏈（門厚 3 cm）。門 2 和門 3 用 90° 的鉸鏈。',
      '下櫃每格一片活動層板，用層板粒，3.2 cm 一段可調。',
      '檯面：柚木 3 cm 厚、36 深，分兩片（154.3 和 130.3），接縫底下用檯面連接螺栓拉緊。跟電視牆懸空矮櫃的檯面用同一種料。',
      '底座：8 cm 高黑色內縮踢腳，做成框架（長料分兩段）或用調整腳加踢腳板，地面不平靠這裡調水平。',
      '固定：書架最西邊的立板鎖進西牆（4 支，牆要是磚牆或 RC）；轉角格的奶油白背板鎖在電視牆高櫃的側板上（8 支短螺絲，中間約 0.8 cm 的縫先墊實）。4 個下櫃箱體互相用連接螺絲鎖在一起，再鎖在底座上。',
    ],
    notes: [
      '這裡畫的是跟全屋頁同一座櫃子，只是照實際做法補上板子。跟全屋頁不一樣的地方（外面看起來一樣）：（1）全屋頁的下櫃是一整塊，這裡拆成 4 個箱體（寬 36／73.3／105.5／53），第二、三個裡面各一片立板，都在書架立板的正下方；門 4、5 後面是同一格（內寬約 67，層板用 25 mm 厚板），其他層板都不超過 35 cm；最後一個是放摺疊椅的格子，從東端開。（2）全屋頁的直條正面是一整片，這裡分成 6 扇門，門縫藏在直條的縫裡；每扇門自己排直條（中心距約 2.9～3.05，全屋頁是 3.0），最後一段（摺疊椅那格）53 寬，是固定的直條板，不是門。（3）書架板厚全屋頁畫 2.6，這裡用現成的 25 mm 厚板，每格淨寬 33.5（全屋頁 33.4）；格子的中心距 36 和層板上緣高度 123／156／189／222 都不變。（4）朝辦公室的奶油白背板和轉角格的背板，全屋頁畫 1.6 厚，這裡是 18 mm 板。（5）檯面全屋頁是一片 270.5 長，這裡分兩片，西端切齊牆面。（6）最東端的柚木側板全屋頁凸出櫃尾 0.5，這裡切齊 269.5，只有檯面凸出 0.5。（7）轉角下櫃（電視牆高櫃後面那 36 cm）正面補一片固定面板；全屋頁那裡沒有畫板子。（8）黑色踢腳全屋頁是一整塊，這裡是框架。',
      '整座 269.5 比板材 244 長，所以長的東西都分段：下櫃 4 個箱體；見光背板 109.3＋158.5；檯面 145.3＋124.8；踢腳兩段。最長的一片板是 158.5，書架立板最長 129.5。背板的接縫從辦公室看得到一條直縫（離西牆 109 cm，對齊 189 那一階盡頭的立板）；檯面的接縫壓在最後一支立板下面，只在前後緣各露出一小段。',
      '檯面想要整片沒有接縫的話，要改用 300 長的柚木實木拼板（集成材）整片做：顏色和木紋跟系統板的柚木色會有一點差，價錢也比較高。要屋主決定；現在畫的是兩片。',
      '書架的重量怎麼往下傳：5 支立板都站在檯面上，每一支的正下方都有下櫃的側板或中立板，一路到踢腳框和地板。下櫃的隔間位置是照立板排的，所以 6 扇門的寬度不完全一樣（41.2／38.1／38.1／43／43／43）。',
      '防傾倒：書架 222 高、只有 35 深，兩面開放沒有背板。往客廳或辦公室倒的方向，靠西端鎖牆和鎖電視牆高櫃；左右搖晃的方向，靠轉角格那片 18 mm 背板和鎖死的層板。所以電視牆高櫃要先裝好、鎖牆，再裝隔間櫃。離牆最遠的那一階（156 高）只靠層板和檯面連回去，用力推會有一點晃：不要讓小孩攀爬，也請廠商確認立板和檯面之間要不要加隱藏鐵件。',
      '摺疊椅那格是暫定的：椅子還沒決定。這一格裡面不做踢腳、底板直接在地上（底下墊片調水平），側門到地，內高 83.4：摺起來 82 以內的椅子都放得下，90 以上的還是不行。現在照白色那張畫（摺起來高 72、厚 5；寬約 41 是照商品圖估的），並排放 5 張，從東端的側門拿。內長 53；內寬上面 30.2，最下面 8 cm 因為朝客廳那片黑色踢腳板只有 28.4，所以還是 5 張。朝客廳的黑色踢腳整排連續；朝辦公室那面的背板在這 53 cm 直接到地。東端到東牆約 100 cm，側門（34.5 寬）打開和抽椅子都要用到這塊地方，不能放東西。這一格東端沒有側板，靠朝客廳的固定板、朝辦公室的背板、上下兩片板和隔壁箱體鎖在一起；側門的鉸鏈鎖在辦公室那面的 18 mm 背板上。',
      '櫃尾（東端）沒有靠牆，只有 90 高，靠西端的固定和整座的重量站著。擔心被撞歪的話，可以在踢腳框裡面用 2 個 L 形鐵片鎖地板，但要在地板上鑽孔：要屋主決定。',
      '門打開會伸出正面約 38 cm。全屋頁上門前面是空的：地毯離正面 75 cm，三人座沙發在櫃尾的東邊。門 1 緊靠電視牆高櫃（高櫃比櫃面凸出 82.5），所以鉸鏈一定要在右邊。',
      '門連直條 3 cm 厚，比一般門厚：門 1 和門 2、門 3 和門 4 各自背對背鎖在同一片立板的兩邊，兩扇都開超過 90° 會互相碰到，所以門 1～4 用 90° 鉸鏈（這頁就是畫開到 90°），同一片立板兩邊的鉸鏈上下錯開約 5 cm，螺絲才不會對頂。其他門鉸鏈那一邊最靠邊的一條直條要內縮一點，或把門縫加大到約 0.5 cm，請廠商裝好鉸鏈實際試開，確定開門不會磨到隔壁那扇。',
      '轉角下櫃（西牆起 36 cm、電視牆高櫃後面）現在是封死的空箱。要不要利用要屋主決定：可以在辦公室那面的背板上開一扇奶油白的門（約 36 × 79，反彈器），裡面就多一格收納，但辦公室那面會多一圈門縫，不再是整片素面。',
      '下櫃的活動層板不要調到鉸鏈的高度（離地約 17 和 68），會卡到鉸鏈座。',
      '安裝順序：電視牆高櫃 → 踢腳框調水平 → 4 個箱體併好互鎖 → 見光背板和東端柚木側板 → 檯面 → 書架（從靠牆那排往外裝）→ 門片。',
      '尺寸照平面圖換算，下單前要到現場量；西牆如果不垂直，靠牆那片立板要現場修邊。',
    ],
  },
};
const detailOf = name => Object.keys(DETAILS).find(k => DETAILS[k].match.test(name || ''));

const DV = { open: null };
function dLabel(text) {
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
  g.fillStyle = '#b5532f';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, w / 2, 24);
  const t = new THREE.CanvasTexture(c);
  t.encoding = THREE.sRGBEncoding;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
  sp.scale.set((w / 46) * 7.5, 7.5, 1);
  sp.renderOrder = 20;
  return sp;
}
function dDims(list) {
  const g = new THREE.Group(),
    lm = new THREE.LineBasicMaterial({ color: 0xb5532f, depthTest: false, transparent: true, opacity: 0.9 }),
    V = a => new THREE.Vector3(...a);
  for (const [p0, p1, off, text] of list) {
    const o = V(off),
      A = V(p0),
      Bv = V(p1),
      a = A.clone().add(o),
      b = Bv.clone().add(o),
      dir = b.clone().sub(a).normalize(),
      n = o.lengthSq() ? o.clone().normalize() : new THREE.Vector3(0, 1, 0),
      t = n.clone().multiplyScalar(2.2);
    const k = dir.clone().add(n).multiplyScalar(1.6); // 45° tick at each end, extension lines back to the object
    const pts = [A, a.clone().add(t), Bv, b.clone().add(t), a, b, a.clone().sub(k), a.clone().add(k), b.clone().sub(k), b.clone().add(k)];
    const ln = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), lm);
    ln.renderOrder = 19;
    g.add(ln);
    const lb = dLabel(text);
    lb.position.copy(a.clone().add(b).multiplyScalar(0.5)).addScaledVector(n, 5);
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
  sc.add(new THREE.HemisphereLight(0xffffff, 0xb9b2a6, 0.7));
  const sun = new THREE.DirectionalLight(0xfff6e8, 0.75);
  sun.position.set(-150, 420, 520);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -320, right: 320, top: 320, bottom: -80, near: 50, far: 1500 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 1;
  sc.add(sun);
  const fill = new THREE.DirectionalLight(0xffffff, 0.25);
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
    const h = rc.intersectObjects(
      DV.doors.map(d => d.leaf),
      false,
    )[0];
    return h && h.object.userData.door;
  };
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
      if (d.slide) {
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
    if (o.userData.stuff) o.visible = on;
  });
}
let dToastT = 0;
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
  for (const d of DV.doors) d.leaf.material = on ? ghost : D3.paint();
}
function dView(name, instant) {
  const [cx, cy, cz] = DV.center,
    cam = DV.camera,
    t = Math.tan((cam.fov * Math.PI) / 360),
    fit = Math.max((DV.span / 2 + 70) / (t * cam.aspect), 190 / t) * 1.05; // whole cabinet plus its dimension lines in view
  const P = { front: [cx, cy + 10, fit], left: [cx - fit * 0.55, cy + 60, fit * 0.8], right: [cx + fit * 0.55, cy + 60, fit * 0.8] }[name];
  DV.fly = { p: new THREE.Vector3(...P), t: new THREE.Vector3(cx, cy, cz) };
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
  for (const d of DV.doors) if (!d.fixed) d.target = on && d.part === key ? DT.open : 0;
  if (!on) {
    dView('front');
    return;
  }
  btn.setAttribute('aria-pressed', 'true');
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
  root.add(m.group, m.stuff);
  m.group.traverse(o => {
    if (o.isMesh) o.castShadow = o.receiveShadow = true;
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
  DV.dims = dDims(m.dims);
  DV.dims.visible = document.getElementById('dDims').checked;
  root.add(DV.dims);
  DV.stuff = m.stuff;
  DV.scene.add(root);
  dLatchSnap(root, m.doors, m.stuff);
  dStuffShow(document.getElementById('dStuff').checked);
  Object.assign(DV, { doors: m.doors, parts: m.parts, center: m.center, span: m.span });
  dGhost(document.getElementById('dGhost').checked);
  const hinges = m.doors.reduce((n, d) => n + d.hinges, 0),
    fixed = m.doors.filter(d => d.fixed);
  document.getElementById('dPanel').innerHTML =
    `<header><div class="eyebrow">細節 · #${key}</div><h1>${esc(def.title)}</h1><p class="sub">${esc(def.sub)}</p>
    <dl class="facts">${def.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)} cm</dd>`).join('')}<dt>門片／抽屜</dt><dd>${m.doors.length}</dd><dt>鉸鏈</dt><dd>${hinges} 個</dd></dl></header>
    <section><h2>組成（點一下看那一段，門會打開）</h2><ul class="dparts">${m.parts.map(p => `<li><button type="button" data-dpart="${p.key}" aria-pressed="false"><b>${esc(p.name)}<em>${esc(p.dim)}</em></b><span>${esc(p.text)}</span></button></li>`).join('')}</ul></section>
    <section><h2>五金與做法</h2><ul class="dlist">${def.hardware.map(t => `<li>${esc(t === 'HINGES' ? `西德鉸鏈，開到約 110°：門高 100 以下 2 個、160 以下 3 個、更高 4 個，共 ${hinges} 個。用反彈器的門要配反彈器專用的無緩衝鉸鏈（緩衝鉸鏈會把門吸住、彈不開）；有把手的門用緩衝鉸鏈。反彈器圖上都有畫：裝在門開口那一側、鎖在櫃內的橫板上，門背面對應位置貼一片鐵片；門高超過 120 的上下各一顆。` : t)}</li>`).join('')}</ul></section>
    <section><h2>施工要注意</h2><ul class="dlist warn">${[...(fixed.length ? [`鋼琴塞進隔間櫃（全屋頁的選項）時：${fixed.map(d => d.label).join('、')}固定不開。`] : []), ...def.notes].map(t => `<li>${esc(t)}</li>`).join('')}</ul></section>`;
  document.getElementById('detail').hidden = false;
  DV.open = key;
  document.title = `${def.short}・一樓改造`;
  dView('front', true);
}
function closeDetail() {
  if (!DV.open) return;
  DV.open = null;
  document.getElementById('detail').hidden = true;
  document.title = '一樓改造平面圖';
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
document.getElementById('versions').innerHTML = [0, 3]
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
for (const id of ['tgFurniture', 'tgCut', 'tgGarden', 'tgFront', 'tgNight'])
  document.getElementById(id).addEventListener('change', () => {
    if (boxesBefore && id === 'tgCut') boxesBefore[0] = document.getElementById(id).checked;
    if (boxesBefore && id === 'tgFront') boxesBefore[1] = document.getElementById(id).checked;
    applyToggles();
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
    loadPhoto('sutra', 'tex/heart_sutra.jpg?v=6'),
    loadPhoto('crane', 'tex/calligraphy_crane.jpg?v=1'),
    loadPhoto('cosmos', 'tex/cosmos_frame.jpg?v=1'),
    loadPhoto('fuji', 'tex/landscape_cloth.jpg?v=2'),
    loadPhoto('calendar', 'tex/calendar.jpg?v=7'),
    loadPhoto('ledclock', 'tex/led_clock.jpg?v=6'),
  ])
    .then(([d]) => {
      data = d;
      init();
      msg.remove();
      showVersion(3);
      routeDetail(); // opened straight at #tv_wall
    })
    .catch(err => {
      msg.textContent = '模型資料載入失敗，請重新整理頁面。';
      console.error(err);
    });
}
