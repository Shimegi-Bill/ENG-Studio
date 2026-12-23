"""聽寫核對＋自動重錄：python hear.py 清單.json 快取資料夾 Whisper資料夾 紀錄.json 第幾份 共幾份 [最多幾秒]
先十幾段一齊聽（快），有唔同先逐段聽；逐段都唔啱就換幾種錄法再聽，留最清嗰個。用音標比，所以 plane／plain 當啱。環境變數 HARD=1 ＝淨係將仲有唔同嗰啲用多幾種錄法再試"""
import json,os,re,subprocess,sys,time,difflib
import numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import say,gen
P2='ðə nˈɛkst wˈɜɹd. '
def dist(a,b):
    p=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        q=[i]
        for j,y in enumerate(b,1):q.append(min(p[j]+1,q[-1]+1,p[j-1]+(x!=y)))
        p=q
    return p[-1]
def snd(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
flat=lambda p:re.sub(r'[^\w]','',re.sub(r'[ˈˌ]','',p)).translate(str.maketrans('ɾTᵊᵻɐəʌ','ttəɪəəə'))
class Ear:
    def __init__(s,W,g):
        from faster_whisper import WhisperModel
        s.m=WhisperModel(W,device='cpu',compute_type='int8',cpu_threads=1);s.g=g;s.c={}
    def words(s,t):
        """逐個字轉音標，所以同音字當一樣"""
        t=re.sub(r"[^A-Za-z' ]",' ',say.norm(gen.who(t)[1].replace('’',"'"))[0].replace('-',' '));o=[]
        for w in t.split():
            k=w.lower()
            if k not in s.c:s.c[k]=flat(say.FIX.get(w) or say.RED.get(k) or s.g(k)[0])
            o.append(s.c[k])
        return o
    def hear(s,x):
        a,_=s.m.transcribe(x,beam_size=2,language='en',without_timestamps=True,condition_on_previous_text=False,temperature=0);return ' '.join(q.text.strip() for q in a)
    def one(s,x,t):
        z=np.zeros(4800,np.float32);h=s.hear(np.concatenate([z,x,z]));a,b=''.join(s.words(t)),''.join(s.words(h));return round(dist(a,b)/max(1,len(a)),3),h
if __name__=='__main__':
    HARD=os.environ.get('HARD');L=json.load(open(sys.argv[1]));C,W,out=sys.argv[2:5];i,n=int(sys.argv[5]),int(sys.argv[6]);lim=float(sys.argv[7]) if len(sys.argv)>7 else 1e9
    R=json.load(open(out)) if os.path.exists(out) else {};g=say.make();gb=say.make(True);E=Ear(W,g);V=None;T0=time.time();A=[]
    for x,tp in [(x,gen.tempo(p['n'],x)) for p in L for x in p['t']]:
        v,t=gen.who(x['t']);ps,at=say.phon(gb if v=='b' else g,t,x.get('at'),v=='b');k=gen.path(ps,at,tp,v)
        if int(k[:6],16)%n!=i:continue          # 跟檔名分工：清單加長咗，舊段仲係同一份聽，唔使重聽
        if (k not in R or HARD and R[k][0]>0) and os.path.exists(f'{C}/{k}.json'):A.append((k,x['t'],ps,at,tp,snd(f'{C}/{k}.mp3')))
    print(f'第 {i} 份：要聽 {len(A)} 段',flush=True);z=np.zeros(9600,np.float32)
    while A and time.time()-T0<lim:
        G=[];s=0
        while A and s<26*16000 and len(G)<14:
            if G and s+len(A[0][5])+9600>28*16000:break
            G.append(A.pop(0));s+=len(G[-1][5])+9600
        ex=[(w,j) for j,a in enumerate(G) for w in E.words(a[1])];h=E.words(E.hear(np.concatenate([y for a in G for y in(z,a[5])])));bad=set()
        for op,a0,a1,b0,b1 in difflib.SequenceMatcher(None,[w for w,_ in ex],h,False).get_opcodes():
            if op!='equal':bad|={ex[q][1] for q in range(max(0,a0-(op=='insert')),min(len(ex),max(a1,a0+1)))}
        for j,(k,t,ps,at,tp,x) in enumerate(G):
            if j not in bad and not HARD:R[k]=[0,t,'✓'];continue
            sc,hd=E.one(x,t);best=[sc,t,hd]
            if sc>(0 if gen.short(t) or HARD else .06):                # 換錄法
                V=(V or gen.Voice()).use(gen.who(t)[0])
                for pre,sp in ((True,1.0),(True,.84),(P2,.92),(P2,1.0),(False,.92),(False,1.0)) if gen.short(t) else ((True,.92),(True,1.0),(True,.84),(False,1.0))+(((False,.84),(False,1.08)) if HARD else ()):
                    w,o=gen.take(V,ps,at,tp,pre,sp);gen.save(f'{C}/_{i}',w,o,tp);s2,h2=E.one(snd(f'{C}/_{i}.mp3'),t)
                    if s2<best[0]-1e-6:
                        best=[s2,t,h2,sc,hd];o.update(t=t,ps=ps,tp=tp);gen.save(f'{C}/{k}',w,o,tp)
                    if best[0]==0:break
            R[k]=best
        json.dump(R,open(out+'.t','w'));os.replace(out+'.t',out)
    v=list(R.values());print(f'第 {i} 份：聽咗 {len(v)} 段，一次過啱 {sum(a[0]==0 and len(a)==3 for a in v)}，重錄後啱 {sum(a[0]==0 and len(a)>3 for a in v)}，仲有唔同 {sum(a[0]>0 for a in v)}，剩 {len(A)}，用咗 {time.time()-T0:.0f} 秒')
