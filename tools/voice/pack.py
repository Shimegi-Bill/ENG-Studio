"""打包：python pack.py 清單.json 快取資料夾 版本 → ../../audio/<包>.mp3 ＋ ../../voice.js
包 ＝ID3 頭（TXXX，JSON：[[核對碼, 位元組, 每粒磁石第幾毫秒]…]）＋逐段 mp3，所以每個檔都係正常 mp3，自己都聽得"""
import json,os,re,sys,glob
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import gen,say
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..')
A='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
def norm(t):
    t=re.sub(r'[“”"]','',t.lower().replace('’',"'"));t=re.sub(r'[\s\u2009]+',' ',t);return re.sub(r'[.,;:]+$','',t).strip()
def h(t,s):
    b=t.encode('utf-16-le')
    for i in range(0,len(b),2):s=((s^(b[i]|b[i+1]<<8))*16777619)&0xffffffff
    return s
def code(t):
    x=h(t,2166136261);return A[x&63]+A[x>>6&63]+A[x>>12&63]+A[x>>18&63]+A[x>>24&63]
def grp(n):
    """太細嘅包合埋（預覽頁一個版本最多 512 個檔）：第 1–18 站五課閱讀 → 一個檔、之後兩個檔；招式兩站一個；第七程每站重音、人傾、聽熟一個；「平時讀」每站一個；連載書兩集一個；淺書三本、深書兩本一個；骨架、限時讀、細讀、片語兩站一個；散字 64 份 → 32；測試 A、B 一個；句型、字庫兩關／兩站一個"""
    m=re.match(r'r(\d+)-(\d)$',n)
    if m:return f"r{m[1]}c" if int(m[1])<=18 else f"r{m[1]}{'a' if int(m[2])<3 else 'b'}"
    m=re.match(r'(t|q|k-[a-z])(\d+)$',n)
    if m and m[1] in('k-b','k-d'):k=int(m[2]);z=3 if m[1]=='k-b' else 2;return f"{m[1]}{(k-1)//z*z+1}{' abc'[z]}"
    if m:
        k=int(m[2]);return f"q{k%32}" if m[1]=='q' else f"{m[1]}{(k-1)//2*2+1}{'' if m[1]=='t' else 'a'}"
    m=re.match(r'([sw])(\d+)$',n)
    if m:return f"{m[1]}{(int(m[2])-1)//2*2+1}c"
    n=re.sub(r'^(x\d+)-\d$',r'\1',n);m=re.match(r'([bvyx])(\d+)$',n)
    if m:return f"{m[1]}{(int(m[2])-1)//2*2+1}b"
    return re.sub(r'^rt[AB]$','rt',re.sub(r'^(x\d+)-\d$',r'\1',re.sub(r'^[eh](\d+)$',r'm\1',n)))
def main():
    L=json.load(open(sys.argv[1]));C=sys.argv[2];ver=sys.argv[3];os.makedirs(R+'/audio',exist_ok=True)
    g=say.make();gb=say.make(True)
    def find(x,p):                                      # 用返錄嗰陣同一條路徑，唔會攞錯舊錄法
        v,t=gen.who(x['t']);ps,at=say.phon(gb if v=='b' else g,t,x.get('at'),v=='b');f=f"{C}/{gen.path(ps,at,gen.tempo(p['n'],x),v)}"
        return (f+'.mp3',json.load(open(f+'.json'))) if os.path.exists(f+'.json') else None
    P={};seen={};miss=n=0;tot=sec=0;Q={}
    for p in L:
        H,B,C5=Q.setdefault(grp(p['n']),([],[],[]))
        for x in p['t']:
            r=find(x,p)
            if not r:miss+=1;print('未錄：',x['t']) if miss<20 else 0;continue
            f,d=r;k=norm(x['t']);q=code(k);v=h(k,40389)
            assert q not in seen,('撞碼',seen.get(q),k);seen[q]=k
            b=open(f,'rb').read();H.append([v,len(b)]+([d['at']] if 'at' in d else []));B.append(b);C5.append(q);n+=1;sec+=d['s']
    for nm,(H,B,C5) in Q.items():
        if not B:continue
        j=b'\x00eng\x00'+json.dumps(H,separators=(',',':')).encode();s=len(j);z=s+10;ss=lambda v:bytes([v>>21&127,v>>14&127,v>>7&127,v&127])
        o=b'ID3\x04\x00\x00'+ss(z)+b'TXXX'+ss(s)+b'\x00\x00'+j+b''.join(B)
        open(f'{R}/audio/{nm}.mp3','wb').write(o);P[nm]=''.join(C5);tot+=len(o)
    for f in glob.glob(R+'/audio/*.mp3'):
        if os.path.basename(f)[:-4] not in P:print('多咗舊檔，自己睇過先刪：',f)
    open(R+'/voice.js','w').write('/* 自動產生（tools/voice/pack.py）：每包有邊幾段錄音，每段 5 個字母 */\nwindow.ENG_VOICE='+json.dumps({'v':ver,'p':P},separators=(',',':'))+';\n')
    print(f'{len(P)} 包 {n} 段（未錄 {miss}），{sec/60:.0f} 分鐘聲，{tot/1e6:.1f}MB，目錄 {os.path.getsize(R+"/voice.js")/1e3:.0f}KB')
if __name__=='__main__':main()
