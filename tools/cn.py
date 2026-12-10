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
  '每一項的價格（含板材、門板、五金），未稅／含稅請註明。',
  '見光板、收邊條、踢腳板：含在價格內或另計。',
  '板材和五金的品牌、系列、型號，環保等級（E0／ENF 等）。',
  '包裝方式、寄到台灣的運費和方式（集運或專線）、交期。',
  '是否附安裝圖、五金包和預先打好的孔；運送損壞或缺件怎麼補。',
];""" + src[j:]
sub('每項含它自己的板材、門片、五金、安裝', '每項含它自己的板材、門片、五金')
sub('尺寸是照平面圖換算的，以現場丈量為準；下料前請給業主看一次施工圖。', '尺寸是圖面尺寸，業主會自己到現場複核；下料前請給業主看一次生產圖。')
sub('尺寸單位 cm，照平面圖換算，以現場丈量為準。', '尺寸單位 cm（厘米）。')
sub('？先問價：由貴公司提供並裝好嵌入式延長線插座 13、14（自帶電線和插頭，像延長線，不接牆內配線），連下面的開孔一起要加多少。不做的話，這一條的孔和插座都不用。',
    '？插座 13、14 是嵌入式延長線插座（台灣規格，業主自己買），請只報開孔的價錢；開孔尺寸之後提供。')
sub('請帶色卡，先用不加價的標準色報價', '請提供色卡照片，先用不加價的標準色報價')
sub('請帶實品樣板給業主挑', '請提供樣板照片')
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
             ('水电', '电工'), ('橘黄字', '橙色字'), ('塑合板', '颗粒板'), ('发泡板', 'PVC 发泡板'), ('施工图', '图纸'), ('报价单', '报价')]:
    src = src.replace(a, b)
open(sys.argv[2], 'w', encoding='utf-8').write(src)
print('ok', len(cache), 'runs')
