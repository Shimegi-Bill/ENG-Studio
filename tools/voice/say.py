"""將 App 嘅字變做「點樣讀」：數字、時間、銀碼、日期寫返做字，人名同同形字改正，再轉音標（misaki）。"""
import re
O='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
T='x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
MON='January February March April May June July August September October November December'.split()
ORD={'one':'first','two':'second','three':'third','five':'fifth','eight':'eighth','nine':'ninth','twelve':'twelfth'}
def num(n):
    if n<20:return O[n]
    if n<100:return T[n//10]+('-'+O[n%10] if n%10 else '')
    if n<1000:return O[n//100]+' hundred'+(' '+num(n%100) if n%100 else '')
    if n<10**6:return num(n//1000)+' thousand'+(' '+num(n%1000) if n%1000 else '')
    return num(n//10**6)+' million'+(' '+num(n%10**6) if n%10**6 else '')
def ordn(n):
    a=num(n);h,s,t=a.rpartition('-')
    return h+s+(ORD[t] if t in ORD else t[:-1]+'ieth' if t.endswith('y') else t+'th')
def dec(s):
    a,_,b=s.replace(',','').partition('.');return num(int(a))+(' point '+' '.join(O[int(c)] for c in b) if b else '')
def year(n):
    a,b=divmod(n,100)
    if 2000<=n<2010:return num(n)
    return num(a)+(' hundred' if not b else ' oh '+O[b] if b<10 else ' '+num(b))
def money(m):
    s=m.group(1).replace(',','');a,_,b=s.partition('.');n=int(a);one=m.group(2)      # a $50 fine ＝fifty dollar fine
    r=num(n)+(' dollar' if n==1 or one else ' dollars')
    return r+(' and '+num(int(b))+' cents' if b and int(b) else '')+(one or '')
ADJ=r'(?= (?:fine|late fee|note|ticket|gift|coupon|deposit|discount|voucher|loan|bill|job|bag|lunch|tip|coin|charge|credit|phone)\b)'
def clock(m):
    h,b,ap=int(m[1]),m[2],m[3]
    return num(h)+(('' if ap else " o'clock") if b=='00' else ' oh '+O[int(b)] if b[0]=='0' else ' '+num(int(b)))+(ap or '')
RULES=[
 (r'\bGustav I(?:II|ii)\b',lambda m:'Gustav the Third'),(r'^I(?:II|ii)$',lambda m:'the Third'),
 (r'\b221 B\b',lambda m:'two two one B'),(r'\bB C\. (?=[A-Z])',lambda m:'B C; '),
 (r'\bBoxes 10-20\b',lambda m:'Boxes ten to twenty'),(r' \.\.\. ',lambda m:'… '),
 (r' \(\d\)',lambda m:''),   # 設計圖嘅號碼唔讀
 (r'\b(\d{1,2}):(\d\d)( [ap]\.m\.)?',clock),(r'\b(\d{1,2})\.(\d\d)( [ap]\.m\.)',clock),(r'\bm²',lambda m:'square meters'),(r'\b(\d{1,2})(?:st|nd|rd|th)\b',lambda m:ordn(int(m[1]))),
 (r'\$([\d,]*\d(?:\.\d\d)?)()'+ADJ,lambda m:money(type('M',(),{'group':lambda s,i:[0,m[1],' '][i]})()).rstrip()),
 (r'\$([\d,]*\d(?:\.\d\d)?)()',money),
 (r'\b(\d{1,2}) or (?=\d{1,2} (?:'+'|'.join(MON)+r')\b)',lambda m:'the '+ordn(int(m[1]))+' or '),
 (r'\b((?:Flight|Room|Bus|bus|Flat|room|flight) \d)0(\d)\b',lambda m:m[1][:-1]+O[int(m[1][-1])]+' oh '+O[int(m[2])]),
 (r'\b(\d+) GB(?= plan)',lambda m:num(int(m[1]))+' gigabyte'),
 (r'\b(\d{1,2}) ('+'|'.join(MON)+r')\b',lambda m:'the '+ordn(int(m[1]))+' of '+m[2]),
 (r'\b(1[5-9]|20)(\d)0s\b',lambda m:(num(int(m[1]))+' hundreds' if m[2]=='0' else num(int(m[1]))+' '+(num(int(m[2])*10)[:-1]+'ies' if m[2]!='1' else 'tens'))),
 (r'(?<![\d,.$])(\d{4})(?!\d|,\d|%)',lambda m:year(int(m[1]))),
 (r'\b([\d,]*\d(?:\.\d+)?)%',lambda m:dec(m[1])+' percent'),
 (r'\b(\d+) GB\b',lambda m:num(int(m[1]))+' gigabytes'),
 (r'\b\d[\d,]*\.\d+\b',lambda m:dec(m[0])),
 (r'\b\d{1,3}(?:,\d{3})+\b|\b\d+\b',lambda m:' '.join(O[int(c)] for c in m[0]) if len(m[0])>4 and ',' not in m[0] else num(int(m[0].replace(',','')))),
 (r'\bfour C\.',lambda m:'four see.'),(r'\bkm\b',lambda m:'kilometers'),(r'\bincl\.',lambda m:'including'),(r'\bexc\.',lambda m:'except'),(r'\bMon\.',lambda m:'Monday.'),
 (r'\b([Aa])pprox\b\.?',lambda m:m[1]+'pproximately'),(r'…',lambda m:','),(r'×',lambda m:'by'),
]
def norm(t,at=()):
    """回 (新字, 新位置)：每條規則換完，磁石位置跟住郁"""
    at=list(at)
    for rx,fn in RULES:
        o='';p=0;mv=[]
        for m in re.finditer(rx,t):
            o+=t[p:m.start()];n=fn(m)
            if m.start()==0 or re.search(r'[.!?]["”]? $',t[:m.start()]):n=n[:1].upper()+n[1:]
            mv.append((m.start(),m.end(),len(o),len(n)));o+=n;p=m.end()
        if mv:
            o+=t[p:];w=[]
            for a in at:
                d=0
                for s,e,ns,nl in mv:
                    if a>=e:d=ns+nl-e
                    elif a>=s:d=ns-a
                w.append(a+d)
            at=w;t=o
    return t,at
# 人名、地名、外來字：音標自己定
FIX={'Ms':'mˈɪz','Ea-nasir':'ˌAə nɑsˈɪɹ',"Ea-nasir's":'ˌAə nɑsˈɪɹz','Nanni':'nˈɑni',"Nanni's":'nˈɑniz','Ng':'ˈɪŋ','Wong':'wˈɔŋ','Hong':'hˈɔŋ','Kong':'kˈɔŋ','Fong':'fˈɔŋ',"Fong's":'fˈɔŋz','Cheung':'ʧˈʌŋ','Au':'ˈW','Siu':'sjˈu','Lok':'lˈɑk','Mak':'mˈɑk','Pak':'pˈɑk',"Pak's":'pˈɑks',
 'Behrman':'bˈɛɹmən','Chekhov':'ʧˈɛkɔf','Ebbinghaus':'ˈɛbɪŋhˌWs','Haldane':'hˈɔldAn','Itaru':'ɪtˈɑɹu','Karin':'kˈɑɹɪn','Kamikatsu':'kˌɑmikˈɑtsu','Mathilde':'mətˈɪld','Maupassant':'mˌOpəsˈɑnt','Momofuku':'mˌOmOfˈuku',
 'Otsuchi':'ˈOtsuʧˌi','Sasaki':'səsˈɑki','Velmara':'vɛlmˈɑɹə','Frisch':'fɹˈɪʃ','Fok':'fˈOk','WiFi':'wˈIfˌI','wifi':'wˈIfˌI','ke-tsiap':'kˈA ʧˈɑp','kintsugi':'kɪntsˈuɡi','komorebi':'kˌOmOɹˈAbi','yuenyeung':'jˌuɛnjˈʌŋ','gursha':'ɡˈʊɹʃə','Payeng':'pˈIɛŋ','Gomera':'ɡOmˈɛɹə','Yeung':'jˈʌŋ','Buren':'bjˈʊɹən','Karen':'kˈɛɹən','Lena':'lˈinə','Riverton':'ɹˈɪvəɹtᵊn','detail':'dˈitˌAl','details':'dˈitˌAlz',
 'Chiune':'ʧiˈunA','Sugihara':'sˌuɡihˈɑɹə','Nair':'nˈIəɹ','Provine':'pɹOvˈIn','Lol':'ˌɛlˌOˈɛl',
 'Chaika':'ʧˈIkə','Sagan':'sˈAɡən','Hokusai':'hˈOkʊsˌI','Osei':'ˌOsˈA',
 'Semmelweis':'sˈɛməlvˌIs','Barbier':'bɑɹbjˈA','Boateng':'bwˈɑtɛŋ','Ellory':'ˈɛləɹi',
 'Ito':'ˈitO','Kikunae':'kˌikunˈɑA','Ikeda':'ikˈAdə','taikun':'tˈIkun','Nansen':'nˈɑnsən','Fridtjof':'fɹˈɪtjɔf','Chagall':'ʃəɡˈɑl','Wakayama':'wˌɑkəjˈɑmə','Dagen':'dˈɑɡən','assis':'ɑsˈi','Ivo':'ˈivO','wimmen':'wˈɪmɪn','Fell':'fˈɛl',
 'Shizo':'ʃˈizO','Kanakuri':'kˌɑnəkˈuɹi','Vincenzo':'vɪnʧˈɛnzO','Peruggia':'pəɹˈuʤə','Ise':'ˈisA','Vigdís':'vˈɪɡdis','Finnbogadóttir':'fˈɪnbOɡəˌdɔtɪɹ','Olsen':'ˈOlsən','Westbay':'wˈɛstbA','Tarn':'tˈɑɹn','Haddad':'hədˈæd','Aston':'ˈæstən','Edie':'ˈidi','Libary':'lˈIbəɹi','Achebe':'əʧˈAbA','Antheil':'ˈæntˌIl','Magie':'məɡˈi','Brandes':'bɹˈændəs','Medellín':'mˌɛdəjˈin','Lamarr':'ləmˈɑɹ','Aegean':'iʤˈiən',"Magie's":'məɡˈiz',"Achebe's":'əʧˈAbAz','Eleanor':'ˈɛlənˌɔɹ',"Eleanor's":'ˈɛlənˌɔɹz','Pujol':'puʒˈɔl','Junko':'ʤˈunkO','Tabei':'təbˈA','Legrand':'ləɡɹˈænd','Vavilov':'vˈævəlˌɔf',"Xi'an":'ʃˌiˈɑn','Fauja':'fˈWʤə','Singh':'sˈɪŋ','Wojtek':'vˈYtɛk','Weizenbaum':'wˈIzᵊnbˌWm','Kongo':'kˈɑŋɡO','Gumi':'ɡˈumi','Petrov':'pˈɛtɹɔf','Stanislav':'stˈænɪslˌɑv','Tolstoy':'tˈOlstY','Galyn':'ɡˈælɪn','Susman':'sˈʌsmən','Kowalska':'kOvˈɑlskə','Duarte':'dwˈɑɹtA','Margery':'mˈɑɹʤəɹi','ELIZA':'ɪlˈIzə','Noor':'nˈʊɹ','Greenwave':'ɡɹˈinwAv','Northgate':'nˈɔɹθɡAt','alleged':'əlˈɛʤd','Belville':'bˈɛlvɪl','Loewi':'lˈOi','Kubla':'kˈublə','Savant':'səvˈɑnt','Diego':'diˈAɡO','pursued':'pəɹsˈud','Quist':'kwˈɪst','Ines':'ɪnˈɛs','Courtenay-Latimer':'kˈɔɹtnilˈæTəməɹ','Ilse':'ˈɪlsə','Okafor':'ˈOkəfˌɔɹ','Pfungst':'fˈʊŋst','Wilde':'wˈIld','Hatteras':'hˈæTəɹəs','Osten':'ˈɔstᵊn','Hans':'hˈɑnz','Rahman':'ɹˈɑmɑn','Vip':'vˌiˌIpˈi','Adeyemi':'ˌɑdəjˈɛmi','Hanne':'hˈɑnə','Hirata':'hɪɹˈɑtə','Shigemi':'ʃˌiɡˈɛmi','Jerzy':'jˈɛɹzi','Barry':'bˈɛɹi','Malcom':'mˈælkəm','McLean':'məklˈAn','Tamati':'tˈɑmɑti','horsed':'hˈɔɹst','Clara':'klˈɛɹə',"Clara's":'klˈɛɹəz'}
# 口語黐埋一齊讀嘅字
RED={'bi':'bˈi','da':'dˈɑ','dontcha':'dˈOnʧə','aww':'ˈɔ','brr':'bˈɜɹ','shh':'ʃˈʃ','ugh':'ˈʌɡ','hmm':'hˈʌm','okaaay':'ˌOkˈA','bidakupadotigolabubidaku':'bidˈɑkupɑdˈOtiɡOlˈɑbubidˈɑku','oll':'ˈɔl','korrect':'kəɹˈɛkt'}
# 同形字：(邊啲句, 邊個字, 音標)
HOM=[
 (r'^(The more you read|By the time you read this|["“]?I never read polls|Others follow what you read|who argue that|Those who argue|I read (one|at|my)|When you read)','read','ɹˈid'),
 (r'\b(used to (be|wash)$|^used to$)','used','jˈust'),
 (r'\bgot used to|get used to','used','jˈust'),(r'10,000 used to|ten thousand used to','used','jˈust'),
 (r'\bam used to','used','jˈust'),(r'^Polish your','polish','pˈɑlɪʃ'),(r'^used to do$','used','jˈust'),(r'\bNo\.','no.','nˈO.'),(r'^objects$','objects','ˈɑbʤəkts'),(r'^elaborate$','elaborate','əlˈæbəɹət'),(r'^When you read this','read','ɹˈid'),(r'\bused to (set$|getting)','used','jˈust'),(r'^extract$','extract','ˈɛkstɹˌækt'),(r'\bheard the door close\b','close','klˈOz'),(r'\bthe rich (house)','house','hˈWz'),(r'^read lips$','read','ɹˈid'),(r'broadcast it live','live','lˈIv'),(r'^We export','export','ɪkspˈɔɹt'),(r'\bused to waiting|^was used to$','used','jˈust'),(r'^Sow ','sow','sˈO'),(r'^Shred the letter','read','ɹˈid'),(r'^Bow once','bow','bˈW'),(r'sixty years, and read it','read','ɹˈɛd'),(r'present or past','present','pɹˈɛzᵊnt'),(r'^present$','present','pɹˈɛzᵊnt'),(r'^excuse$','excuse','ɪkskjˈus'),(r'^refund$','refund','ɹˈifˌʌnd'),
 (r'^Having read them','read','ɹˈɛd'),
 (r'seen it all their lives','lives','lˈIvz'),
]
def make(brit=False):
    import warnings;warnings.filterwarnings('ignore')
    from misaki import en,espeak
    return en.G2P(trf=False,british=brit,fallback=espeak.EspeakFallback(british=brit))
def phon(g,t,at=None,uk=False):
    """回 (音標, 每粒磁石由第幾個音標開始)"""
    x,a=norm(t,at or ());_,tk=g(x);ps='';c=0;pos=[]
    for k in tk:
        p=k.phonemes or '';w=k.text
        if w in FIX:p=FIX[w]
        elif w.lower() in RED:p=RED[w.lower()]
        if uk and (w in FIX or w.lower() in RED):p=p.replace('O','Q').replace('ɾ','t')
        for rx,h,v in HOM:
            if w.lower()==h and re.search(rx,t):p=v
        pos.append((c,len(ps)));ps+=p+k.whitespace;c+=len(w)+len(k.whitespace)
    ps=ps.strip()
    if ps[-1:] not in '.?!':ps=ps.rstrip(',;:—')+'.'      # 有句號先收得自然
    return ps,([next((p for o,p in pos if o>=s),len(ps)) for s in a] if at else None)
if __name__=='__main__':
    import sys
    for l in sys.stdin:print(norm(l.strip())[0])
