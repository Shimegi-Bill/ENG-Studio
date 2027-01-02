# 將 fontsource 切碎咗嘅楷書合返，再只留 App 用到嘅字
# 喺一個暫時資料夾行：npm i --prefix npm @fontsource/lxgw-wenkai-tc && pip install fonttools brotli && python3 呢個檔
import glob,re,subprocess,os,sys
from fontTools.ttLib import TTFont
from fontTools.merge import Merger
from fontTools import subset
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../');J=('data.js','pos.js','route.js','route2.js','route3.js','route4.js','route5.js','route6.js','route7.js','route8.js','route9.js','route10.js','route11.js','route12.js','route13.js','route14.js','route15.js','route16.js','route17.js','route18.js','route19.js','gist.js','books.js','dict.js');txt=''.join(open(R+f,encoding='utf8').read() for f in('index.html',)+J+tuple('yue/'+f for f in J))   # 書面語（根目錄）同口語（yue/）兩套都要
need={c for c in txt if '\u2e80'<=c<='\uffef' or ord(c)>0x20000}|set('・，。？！：；「」（）、…—')
base='npm/node_modules/@fontsource/lxgw-wenkai-tc/files/';got=set();parts=[];os.makedirs('kai',exist_ok=True)
for f in sorted(glob.glob(base+'*-700-normal.woff2')):
    t=TTFont(f);cm=set(map(chr,t.getBestCmap()));u=(cm&need)-got
    if not u: continue
    got|=u;o=subset.Options();o.layout_features=[];o.hinting=False;o.notdef_outline=True;o.name_IDs=['*'];o.drop_tables+=['GSUB','GPOS','GDEF','vhea','vmtx','VORG','BASE','DSIG','STAT','MERG','meta'];s=subset.Subsetter(o);s.populate(text=''.join(u));s.subset(t);t.flavor=None;p=f'kai/{len(parts)}.ttf';t.save(p);parts.append(p)
m=Merger().merge(parts);m.flavor='woff2';out=R+'fonts/kai.woff2';m.save(out);print(len(need),'需要',len(got),'有；冇：',''.join(sorted(need-got)),os.path.getsize(out)//1024,'KB',len(parts),'份')
