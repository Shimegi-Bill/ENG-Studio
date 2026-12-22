# 彩色粉筆：手指抹開嘅底色 → 斜排筆觸（大至細）→ 白粉筆線；黑板紋理令粉筆有斷位
import sys,numpy as np,cv2
from scipy.ndimage import gaussian_filter as G
W,H=1200,900
def grain(seed,w=W,h=H):
    r=np.random.default_rng(seed);a=r.random((h,w)).astype('f4')
    p=G(a,.75);q=G(r.random((h,w)).astype('f4'),1.7);p=(p-p.mean())/p.std();q=(q-q.mean())/q.std();g=.8*p+.45*q;return (g/g.std()).astype('f4')          # 平均 0，標準差 1
def paint(k,seed=3):
    rng=np.random.default_rng(seed)
    f=cv2.imread(f'{k}-fill.png')[...,::-1].astype('f4')/255;ln=cv2.imread(f'{k}-line.png',0).astype('f4')/255
    # 手震：輕微扭曲
    dx=G(rng.standard_normal((H,W)).astype('f4'),26);dy=G(rng.standard_normal((H,W)).astype('f4'),26);dx*=2.2/dx.std();dy*=2.2/dy.std()
    yy,xx=np.mgrid[0:H,0:W].astype('f4');f=cv2.remap(f,xx+dx,yy+dy,1,borderMode=1);ln=cv2.remap(ln,xx+dx*.6+1,yy+dy*.6,1)
    lum=f.max(2);D=np.clip((lum-.07)/.83,0,1)**.95                     # 粉筆密度
    C=f/np.maximum(lum,.05)[...,None];C=C*.86+.14;C=np.clip(C*(0.72+.28*lum[...,None]),0,1)      # 粉筆色：偏粉
    gr=grain(5)
    out=np.zeros((H,W,3),'f4');al=np.zeros((H,W),'f4')
    # 底：抹開
    base=np.clip(G(D,3)*.62*(1+.10*G(gr,5)/G(gr,5).std()),0,1);out[:]=np.stack([G(C[...,i],3) for i in range(3)],2);al[:]=base
    # 方向：有邊就跟邊，冇邊就斜排
    L=G(lum,2.2);gx=cv2.Sobel(L,5,1,0);gy=cv2.Sobel(L,5,0,1);Jx=G(gx*gx,7);Jy=G(gy*gy,7);Jxy=G(gx*gy,7)
    th=.5*np.arctan2(2*Jxy,Jx-Jy)+np.pi/2;co=np.sqrt((Jx-Jy)**2+4*Jxy**2)/(Jx+Jy+1e-4);st=np.clip((Jx+Jy)*60,0,1)*co
    # 筆觸
    def layer(n,ln_,wd,op,err_t):
        nonlocal out,al
        cur=out*al[...,None];tar=C*D[...,None];e=G(np.abs(cur-tar).sum(2),2)
        p=(np.maximum(e-err_t,0)+.004).ravel();p/=p.sum();idx=rng.choice(H*W,n,p=p)
        rad=int(ln_*.75+wd+3)
        py,px=np.mgrid[-rad:rad+1,-rad:rad+1].astype('f4')
        for q in idx:
            y,x=divmod(int(q),W);d=D[y,x]
            a=th[y,x] if st[y,x]>.25 else -.92+rng.normal(0,.10)
            c,s=np.cos(a),np.sin(a);l=ln_*rng.uniform(.6,1.25)*.5;w=wd*rng.uniform(.75,1.25)*.5
            u=px*c+py*s;v=-px*s+py*c
            y0,y1,x0,x1=max(0,y-rad),min(H,y+rad+1),max(0,x-rad),min(W,x+rad+1)
            sy,sx=slice(y0-y+rad,y1-y+rad),slice(x0-x+rad,x1-x+rad)
            u=u[sy,sx];v=v[sy,sx]
            m=np.clip((l-np.abs(u))/3+.5,0,1)*np.clip((w-np.abs(v))/1.2+.5,0,1)
            pr=d*1.15-.25*np.abs(v)/w                                   # 力度
            cov=np.clip((pr*2.0-.5+gr[y0:y1,x0:x1]*.30),0,1)*m*op
            col=C[y,x]*(1+rng.normal(0,.045));
            A=al[y0:y1,x0:x1];O=out[y0:y1,x0:x1]
            # 暗位：筆觸同時擦走底色
            if d<.12: A*=1-m*.35;continue
            na=cov+A*(1-cov);O[:]=np.where(na[...,None]>1e-3,(col*cov[...,None]+O*(A*(1-cov))[...,None])/np.maximum(na,1e-3)[...,None],O);A[:]=np.maximum(na*(1-m*np.clip(A-d-.12,0,1)),0)
    layer(5200,58,13,.55,.05);layer(12000,30,7,.72,.05);layer(26000,15,4,.85,.06);layer(22000,8,2.6,.9,.09)
    # 細節：將原圖硬邊位補清
    det=np.clip(np.abs(lum-G(lum,3))*5,0,1)*np.clip(D*1.9-.35+gr*.26,0,1);out=out*(1-det[...,None]*.7)+C*det[...,None]*.7;al=np.clip(al+(D-al)*det*.8,0,1)
    dark=np.clip((.16-D)/.16,0,1)*np.clip(np.abs(lum-G(lum,6))*6,0,1);al*=1-dark*.75
    # 白粉筆線
    l=np.clip(G(ln,.7)*1.75-.38+gr*.30*np.clip(ln*3,0,1),0,1)*np.clip(G(ln,1)*3,0,1)*.9;hv=G(ln,5)*.16
    w=np.array([1,.985,.93]);l=np.clip(l+hv,0,1);na=l+al*(1-l);out=np.where(na[...,None]>1e-3,(w*l[...,None]+out*(al*(1-l))[...,None])/np.maximum(na,1e-3)[...,None],out);al=na
    # 黑板細孔＋邊位淡出
    al*=np.clip(1.02-.055*np.maximum(gr-.6,0)*2,0,1)
    ed=np.minimum.reduce([xx,W-1-xx,yy,H-1-yy]);n=cv2.resize(rng.standard_normal((H//9,W//9)).astype('f4'),(W,H),interpolation=2);hatch=np.sin((xx*.55+yy)*.16+n*1.2)
    al*=np.clip((ed-10+hatch*7+n*4+gr*7)/20,0,1)
    im=np.dstack([np.clip(out,0,1),np.clip(al,0,1)]);im=(im*255).astype('uint8')
    cv2.imwrite(f'{k}-chalk.png',cv2.cvtColor(im,cv2.COLOR_RGBA2BGRA));return im
for k in sys.argv[1:]: paint(k)
