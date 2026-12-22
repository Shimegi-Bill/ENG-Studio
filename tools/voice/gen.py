"""錄音：python gen.py 清單.json 快取資料夾 第幾份 共幾份 [最多幾秒]（可以分份並行、停咗再行）
把聲 Kokoro-82M（Apache-2.0）af_heart；要 onnx、onnxruntime、misaki、ffmpeg。環境變數 KOKORO ＝模型資料夾
試過嘅做法（用 hear.py 聽寫核對）：叫模型讀慢會多咗雜音 → 原速錄，之後先拉長；單字直接讀會變「a client」→ 前面先讀 hello 再剪走"""
import json,os,sys,time,hashlib,subprocess
import numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import say
K=os.environ.get('KOKORO','kokoro')+'/';SR=24000;N=240;MP3=1105/SR   # mp3 開頭一定多呢段靜音
PRE='həlˈO. ';VER=2;LEAD=.12
def model():
    """速度本來係一個數；改做每個音一個，先可以淨係拉長 hello 後面嗰個停頓"""
    import onnxruntime as ort
    f=K+'model-ps.onnx'
    if not os.path.exists(f):
        import onnx
        m=onnx.load(K+'model.onnx');d=[i for i in m.graph.input if i.name=='speed'][0].type.tensor_type.shape.dim
        while len(d):d.pop()
        d.add().dim_value=1;d.add().dim_param='sequence_length';del m.graph.value_info[:];onnx.save(m,f)
    o=ort.SessionOptions();o.intra_op_num_threads=1;o.inter_op_num_threads=1
    return ort.InferenceSession(f,o,providers=['CPUExecutionProvider'])
class Voice:
    def __init__(s,name='af_heart'):
        s.m=model();s.voc=json.load(open(K+'tokenizer.json'))['model']['vocab'];s.sty=np.fromfile(K+name+'.bin',np.float32).reshape(-1,1,256)
    def run(s,ps,sp,pre=False):
        q=(PRE if pre else '')+ps;v=np.full((1,len(q)+2),sp,np.float32)
        if pre:v[0,len(PRE)-1:len(PRE)+1]=.4
        w,d=s.m.run(None,{'input_ids':np.array([[0,*[s.voc[c] for c in q],0]],np.int64),'style':s.sty[min(len(q),509)],'speed':v})
        return w.reshape(-1),np.cumsum(np.concatenate([[0],np.maximum(1,np.rint(d.reshape(-1)))]))[(len(PRE) if pre else 0):]*600     # d[1+i] ＝第 i 個音由第幾格開始
def cut(w,d,pre):
    """剪走頭尾靜音（前留 0.03 秒、後留 0.1 秒）同 hello；大細聲拉到一樣"""
    f=len(w)//N;e=np.sqrt((w[:f*N].reshape(f,N)**2).mean(1)+1e-12);a0=0
    if pre:
        lo=int(np.where(e>e.max()*.2)[0][0])+8;hi=int((d[1]+1200)/N);z=e[lo:hi]<=max(e.max()*.008,e[lo:hi].min()*2.5);best=(0,0);i=0
        for j,v in enumerate(list(z)+[False]):
            if not v:best=max(best,(j-i,j));i=j+1
        if best[0]<8:return None
        a0=lo+best[1]-2
    on=np.where(e[a0:]>max(e[a0:].max()*.012,8e-4))[0]+a0
    a=max(0,int(on[0]*N-.03*SR));b=min(len(w),int((on[-1]+1)*N+.1*SR));w=w[a:b].copy();x=e[a0:]
    w*=min(.115/np.sqrt((x[x>x.max()*.1]**2).mean()),.89/np.abs(w).max())
    n=int(SR*.006);w[:n]*=np.linspace(0,1,n);n=int(SR*.03);w[-n:]*=np.linspace(1,0,n)
    return w,a
def tempo(pack):return .76 if pack[0] in 'swctxq' else .82      # 基本句每分鐘約 180 字，文章約 195 字
def key(*a):return hashlib.sha1('|'.join(map(str,a)).encode()).hexdigest()[:20]
def path(ps,at,tp):return key(VER,ps,at,tp,*([LEAD] if at else []))
def take(V,ps,at,tp,pre=False,sp=.92):
    w,d=V.run(ps,sp,pre);r=cut(w,d,pre)
    if r is None:return take(V,ps,at,tp,False,sp)
    w,a=r;o={'s':round(len(w)/SR/tp,3)}
    if at:                                        # 真聲比模型報嘅時間早：由字前面空格一半計，再早 LEAD 秒（用 Whisper 對過）
        T=[0]
        for p in at[1:]:T.append(max(T[-1]+60,round((((d[1+p]+d[p])/2-a)/SR-LEAD)/tp*1000+MP3*1000)))
        o['at']=T;o['l']=LEAD
    return w,o
def save(f,w,o,tp):
    subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={tp}','-c:a','libmp3lame','-b:a','32k','-write_xing','0','-id3v2_version','0','-map_metadata','-1','-f','mp3',f+'.mp3'],input=(np.clip(w,-1,1)*32767).astype('<i2').tobytes(),check=True)
    json.dump(o,open(f+'.json','w'))
short=lambda t:len(t.split())<=2
if __name__=='__main__':
    L=json.load(open(sys.argv[1]));C=sys.argv[2];i,n=int(sys.argv[3]),int(sys.argv[4]);lim=float(sys.argv[5]) if len(sys.argv)>5 else 1e9
    V=Voice();g=say.make();T0=time.time();done=sec=0
    for x,tp in [(x,tempo(p['n'])) for p in L for x in p['t']][i::n]:
        ps,at=say.phon(g,x['t'],x.get('at'));f=f'{C}/{path(ps,at,tp)}'
        if os.path.exists(f+'.json'):continue
        if time.time()-T0>lim:print('未完');break
        assert all(c in V.voc for c in ps),(x['t'],ps)
        w,o=take(V,ps,at,tp,short(x['t']));o.update(t=x['t'],ps=ps,tp=tp);save(f,w,o,tp);done+=1;sec+=o['s']
        if done%50==0:print(done,round(time.time()-T0),flush=True)
    print(f'第 {i} 份：做咗 {done} 段、{sec:.0f} 秒聲，用咗 {time.time()-T0:.0f} 秒')
