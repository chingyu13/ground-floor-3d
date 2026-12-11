# Simplified-Chinese copy of the standalone page for a mainland seller: python cn.py <in.html> <out.html>
import re, sys
from opencc import OpenCC
src = open(sys.argv[1], encoding='utf-8').read()
def sub(a, b, n=1):
    global src
    assert src.count(a) >= n, (a[:40], src.count(a))
    src = src.replace(a, b)
# wording for a seller who ships the boards and does not measure or install
sub('每座下面的分項：<span class="go">紅字</span>是確定要做的；<span class="ask">橘黃字</span>是想先了解價錢，再決定請貴公司施作，或是買相似的現成品。每一項分開報價，下面有附上項目表，謝謝！',
    '想請貴店照圖報價，每一項分開報。不需要上門丈量和安裝，貨寄到台灣。請一併告知：板材和五金的品牌、包裝方式、運費、交期。下面有附上項目表，謝謝！')
i = src.index('const QUOTE_NOTES = ['); j = src.index('];', i) + 2
src = src[:i] + """const QUOTE_NOTES = [
  '見光板、收邊條、踢腳板：含在價格內或另計。',
  '每一項的計算方式：按投影面積、按米或按件，面積怎麼算（階梯書架的缺角、屏風、直條門的補差、開孔每個多少）。',
  '板材和五金的品牌、系列、型號和數量；板材請附檢測報告。',
  '每一項的體積（立方米）和重量、包裝方式、交期。',
];""" + src[j:]
sub('請每一項分開報價（板材、門片、五金、安裝；五金另外列價也可以，數量是圖上算的）', '請每一項分開報價（板材、門片、五金請分開列價；五金數量是圖上算的）')
sub('尺寸是照平面圖換算的，以現場丈量為準；下料前請給業主看一次施工圖。', '尺寸是圖面尺寸，業主會自己到現場複核；下料前請給業主看一次生產圖。')
sub('尺寸單位 cm，照平面圖換算，以現場丈量為準。', '尺寸單位 cm（厘米），1 cm = 10 mm。')
sub('？先問價：由貴公司提供並裝好嵌入式延長線插座 13、14（自帶電線和插頭，像延長線，不接牆內配線），連下面的開孔一起要加多少。不做的話，這一條的孔和插座都不用。',
    '？插座 13、14 是嵌入式延長線插座（台灣規格，業主自己買），請只報開孔的價錢；開孔尺寸之後提供。')
sub('請帶實品樣板給業主挑', '請提供樣板照片')
# mainland spec: one standard every seller quotes to
i = src.index('const COMMON_SPEC = ['); j = src.index('];', i) + 2
src = src[:i] + """const COMMON_SPEC = [
  ['板材', 'ENF 級多層實木板；千年舟、兔寶寶，或同等級品牌', '櫃體、門板、層板 18 mm，背板 8～9 mm，書架 25 mm；報價請附品牌、系列和檢測報告'],
  ['環保等級', 'ENF（GB/T 39600-2021）', ''],
  ['暖白色號', null, '請先寄色卡照片選色，用不加價的標準色報價；出貨附色卡和修補蠟筆'],
  ['木紋色', '還沒定：柚木、胡桃木、煙燻橡木、原色橡木', '圖上寫「木紋」的板件；請先寄色卡照片選色'],
  ['封邊方式', '全櫃 PUR 同色封邊', ''],
  ['門片表面', '霧面', ''],
  ['鉸鏈', 'Blum 百隆、Hettich 海蒂詩、DTC 東泰、悍高，或同等級品牌', '反彈器的門用無彈簧（反彈專用）鉸鏈；有把手的門用阻尼鉸鏈。報價請附型號和數量'],
  ['反彈器（碰碰開）', 'Blum TIP-ON、Hettich Push to Open、DTC 東泰，或同等級品牌；跟鉸鏈同品牌同系統', '報價請附型號和數量'],
  ['抽屜滑軌', '托底緩衝滑軌：DTC 東泰、悍高，或 Blum、Hettich', '報價請寫明品牌和型號'],
];""" + src[j:]
# all four cabinets for a seller: no outlet sheet, own intro
sub2 = lambda a, b: src.replace(a, b) if a in src else (_ for _ in ()).throw(AssertionError(a[:40]))
src = sub2('PL_ALL = PL_SHOW.length === PLANS.length', 'PL_ALL = false')
src = sub2('`這份是其中 ${PL_SHOW.length} 座系統櫃。`', '`共 ${PL_SHOW.length} 座系統櫃。`')
# one more sheet: how to price, pack, freeze sizes and pay
TERMS = [
  ('計價', ['每一項（1a、1b…）分開報價，並寫明計算方式：按投影面積、按米或按件，面積怎麼算。', '階梯書架的缺角是否扣除、屏風按組或按平方米、直條門補差是哪幾片門、開孔幾個和每個的價錢，請在報價上列出。']),
  ('尺寸', ['下料尺寸以本圖標註為準（單位 cm，1 cm = 10 mm）；需要改動請先書面確認。', '下料前請提供生產圖和板件清單給業主確認。', '現場尺寸由業主自己丈量；靠牆、到頂的地方業主會另外告知要留的縫和收口條位置。']),
  ('試組裝和包裝', ['出貨前請在廠內預組裝並拍照或錄影：門關起來、門全開、背面、直條門。', '每片板編號貼標，附板件清單和組裝圖，編號對得上。', '包裝方式（建議全封閉木箱）、送到哪個集運倉、每一項的體積和重量，請寫明。', '請附備用五金、收口條和修補蠟筆。']),
  ('付款和售後', ['款項只走淘寶平台。', '訂金比例、尾款什麼時候付，請寫明。', '板件做錯或缺件：補件的運費由誰負擔、需要幾天，請寫明。']),
]
terms = ''.join('<h3>%s</h3><ul>%s</ul>' % (h, ''.join('<li>%s</li>' % t for t in ts)) for h, ts in TERMS)
src = sub2("  sheets.push([\n    '—',\n    '施工重點（圖上看不出來的）',", "  sheets.push(['—', '報價、尺寸、包裝、付款', `<div class=\"pltext cols build\">" + terms + "</div>`]);\n  sheets.push([\n    '—',\n    '施工重點（圖上看不出來的）',")
sub("'照「分項報價表」每一項（1a、1b…）分開報價，再加總；業主可能只做其中幾項。', ...QUOTE_NOTES", '...QUOTE_NOTES')
# the seller prices everything: no "sure / ask first" colours
i = src.index('const PL_ASK = {'); j = src.index('};', i) + 2
src = src[:i] + 'const PL_ASK = {};' + src[j:]
sub('<p><span class="go">紅字</span>確定要做；<span class="ask">橘黃字</span>先問價</p>', '')
src = src.replace("'？", "'")
sub('有些項目業主還沒決定要不要做：請每一項分開報價', '請每一項分開報價')
# self-installed: holes for the wall screws drilled at the factory
sub("    'Wi-Fi 機的線：", "    '書架最西邊靠牆那片立板：請先鑽好 3～4 個鎖牆用的小孔（上下平均分開），業主自己鎖進磚牆；孔徑和位置請貴店建議。',\n    'Wi-Fi 機的線：")
cc = OpenCC('tw2sp'); cache = {}
def conv(m):
    t = m.group(0)
    if t not in cache: cache[t] = cc.convert(t)
    return cache[t]
src = re.sub(r'[⺀-鿿豈-﫿＀-￯　-〿]+', conv, src)
for a, b in [('系统柜', '定制柜'), ('贵公司', '贵店'), ('厂商', '商家'), ('公分', '厘米'), ('门片', '门板'), ('层板粒', '层板托'), ('把手', '拉手'), ('安全帽', '头盔'),
             ('穿鞋椅', '换鞋凳'), ('隔屏', '屏风'), ('花槽', '花箱'), ('延长线式的嵌入插座', '嵌入式排插'), ('嵌入式延长线插座', '嵌入式排插'), ('延长线', '排插'),
             ('水电', '电工'), ('橘黄字', '橙色字'), ('塑合板', '颗粒板'), ('发泡板', 'PVC 发泡板'), ('施工图', '图纸'), ('报价单', '报价'), ('三节式钢珠滑轨，侧装', '托底缓冲滑轨'), ('系统板', '同款板材')]:
    src = src.replace(a, b)
src = re.sub(r'三节式钢珠滑轨（侧装[^）]*）', '托底缓冲滑轨（留的空隙照贵店标准）', src)
open(sys.argv[2], 'w', encoding='utf-8').write(src)
print('ok', len(cache), 'runs')
