import numpy as np,cv2
from scipy.ndimage import gaussian_filter as G, gaussian_filter1d as G1
from PIL import Image
r=np.random.default_rng(4);N=768
nz=lambda s,*a:(lambda x:(x-x.mean())/x.std())(G(r.standard_normal((N,N)),s,mode='wrap'))
# 黑板：擦過嘅痕（弧形）＋粉塵
y,x=np.mgrid[0:N,0:N].astype('f4');sm=np.zeros((N,N))
for _ in range(15):
    cx,cy=r.uniform(0,N,2);R=r.uniform(260,620);wd=r.uniform(26,60);a0=r.uniform(0,6.28);sp=r.uniform(.5,1.1);am=r.uniform(.3,1)
    for ox in(-N,0,N):
        for oy in(-N,0,N):
            dx=x-cx-ox-R*np.cos(a0+3.14);dy=y-cy-oy-R*np.sin(a0+3.14);d=np.hypot(dx,dy);an=np.angle(np.exp(1j*(np.arctan2(dy,dx)-a0)))
            m=np.clip(1-np.abs(d-R)/wd,0,1)**.6*np.clip(1-np.abs(an)/sp*1.0,0,1)
            if m.max()>0: sm+=am*m*(1+.45*np.sin(d*.55+cx))
sm=G(sm,1.4,mode='wrap');v=nz(60)*1.3+nz(14)*.55+nz(.8)*1.5+sm*4.2+np.clip(nz(.7)-2.9,0,3)*9
b=np.stack([np.clip(c+v*k,0,255) for c,k in((22,1.02),(49,1.05),(43,1.0))],2).astype('uint8');Image.fromarray(b).save('board.webp',quality=86,method=6)
# 木：橫紋
w,h=900,150;yy,xx=np.mgrid[0:h,0:w].astype('f4')
a=G1(G1(r.standard_normal((h,w)),70,axis=1,mode='wrap'),.8,axis=0);a/=a.std();bb=G1(G1(r.standard_normal((h,w)),160,axis=1,mode='wrap'),5,axis=0);bb/=bb.std()
ring=np.sin(yy*.33+bb*2.1+np.sin(xx/w*6.283)*1.5);fine=G1(r.standard_normal((h,w)),9,axis=1,mode='wrap');fine/=fine.std()
t=.5*ring+.55*a+.22*fine;base=np.array([112,70,41]);W=np.stack([np.clip(c+t*k,0,255) for c,k in zip(base,(15,11,8))],2).astype('uint8');Image.fromarray(W).save('wood.webp',quality=84,method=6)
# 粉筆粒 mask
M=256;p=G(r.standard_normal((M,M)),.62,mode='wrap');q=G(r.standard_normal((M,M)),1.5,mode='wrap');g=.8*p/p.std()+.45*q/q.std();g/=g.std()
al=(np.clip(.86+g*.30,.12,1)*255).astype('uint8');im=np.zeros((M,M,4),'uint8');im[...,:3]=255;im[...,3]=al;Image.fromarray(im).save('grain.webp',quality=70,method=6)
