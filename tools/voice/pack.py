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
def main():
    L=json.load(open(sys.argv[1]));C=sys.argv[2];ver=sys.argv[3];os.makedirs(R+'/audio',exist_ok=True)
    have={}
    for f in glob.glob(C+'/*.json'):
        if os.path.basename(f)[0]=='_':continue
        d=json.load(open(f))
        if 'at' in d and d.get('l')!=gen.LEAD:continue      # 舊校準
        have[d['t']]=(f[:-5]+'.mp3',d)
    P={};seen={};miss=n=0;tot=sec=0
    for p in L:
        H=[];B=[];c=''
        for x in p['t']:
            if x['t'] not in have:miss+=1;continue
            f,d=have[x['t']];k=norm(x['t']);q=code(k);v=h(k,40389)
            assert q not in seen,('撞碼',seen.get(q),k);seen[q]=k
            b=open(f,'rb').read();H.append([v,len(b)]+([d['at']] if 'at' in d else []));B.append(b);c+=q;n+=1;sec+=d['s']
        if not B:continue
        j=b'\x00eng\x00'+json.dumps(H,separators=(',',':')).encode();s=len(j);z=s+10;ss=lambda v:bytes([v>>21&127,v>>14&127,v>>7&127,v&127])
        o=b'ID3\x04\x00\x00'+ss(z)+b'TXXX'+ss(s)+b'\x00\x00'+j+b''.join(B)
        open(f'{R}/audio/{p["n"]}.mp3','wb').write(o);P[p['n']]=c;tot+=len(o)
    for f in glob.glob(R+'/audio/*.mp3'):
        if os.path.basename(f)[:-4] not in P:print('多咗舊檔，自己睇過先刪：',f)
    open(R+'/voice.js','w').write('/* 自動產生（tools/voice/pack.py）：每包有邊幾段錄音，每段 5 個字母 */\nwindow.ENG_VOICE='+json.dumps({'v':ver,'p':P},separators=(',',':'))+';\n')
    print(f'{len(P)} 包 {n} 段（未錄 {miss}），{sec/60:.0f} 分鐘聲，{tot/1e6:.1f}MB，目錄 {os.path.getsize(R+"/voice.js")/1e3:.0f}KB')
if __name__=='__main__':main()
