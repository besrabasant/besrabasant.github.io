import sys,numpy as np
from PIL import Image
from PIL import ImageFilter
def gaussian_filter(a,s):
    r=int(3*s+.5);k=np.exp(-.5*(np.arange(-r,r+1)/s)**2);k/=k.sum()
    for ax in(0,1):
        pad=[(0,0),(0,0)];pad[ax]=(r,r);b=np.pad(a,pad,mode='edge')
        a=sum(k[i]*np.take(b,range(i,i+a.shape[ax]),axis=ax) for i in range(2*r+1))
    return a
def shift(a,d,**_):
    y=np.clip(np.arange(a.shape[0])-d[0],0,a.shape[0]-1);x=np.clip(np.arange(a.shape[1])-d[1],0,a.shape[1]-1)
    return a[y][:,x]
def maximum_filter(a,n):
    return np.asarray(Image.fromarray((a*255).astype('uint8')).filter(ImageFilter.MaxFilter(n))).astype(float)/255
src,matte,out=sys.argv[1:4]
im=np.asarray(Image.open(src).convert('RGB').resize((1344,756),Image.LANCZOS)).astype(float)/255
m=np.asarray(Image.open(matte).convert('L').resize((1344,756))).astype(float)/255
m=maximum_filter((m>.5).astype(float),5); m=gaussian_filter(m,1.2)
h,w=m.shape; Y,X=np.mgrid[0:h,0:w]
bg=im.copy()
# fill offset source from background only, so the subject does not ghost outward
wt=1-m;
for c in range(3):
    f=gaussian_filter(im[...,c]*wt,14)/np.maximum(gaussian_filter(wt,14),1e-3); bg[...,c]=im[...,c]*wt+f*m
lum=bg@np.array([.3,.59,.11])
hi=np.clip((lum-.10)/.9,0,1)
# ghosts appear only where the shifted light differs, so flat bright areas keep their colour
red=np.clip(shift(hi,(1,-6))-hi,0,1)[...,None]*np.array([1.,.10,.22]); cyan=np.clip(shift(hi,(-1,6))-hi,0,1)[...,None]*np.array([.04,.72,1.])
split=np.clip(bg+np.maximum(red,cyan)*.8,0,1)
sub=im.copy(); sub[...,0]=shift(im[...,0],(0,-1),order=1,mode='nearest'); sub[...,2]=shift(im[...,2],(0,1),order=1,mode='nearest')
o=sub*m[...,None]+split*(1-m[...,None])
L=gaussian_filter(o@np.array([.3,.59,.11]),2.5)
p=5.; a=np.deg2rad(45); u=(X*np.cos(a)+Y*np.sin(a))/p; v=(-X*np.sin(a)+Y*np.cos(a))/p
dot=(np.cos(2*np.pi*u)+np.cos(2*np.pi*v))/2
hat=np.cos(2*np.pi*(X*np.cos(np.deg2rad(62))+Y*np.sin(np.deg2rad(62)))/6.)
band=lambda x,lo,hi,s:1/(1+np.exp(-(x-lo)/s))*1/(1+np.exp((x-hi)/s))
gy,gx=np.gradient(gaussian_filter(L,5)); edge=np.clip(np.hypot(gx,gy)/.008,0,1); edge=gaussian_filter(edge,5)
wd=band(L,.5,.92,.04); wh=band(L,.09,.36,.04)*edge
kd=1-m; kh=.25*m+1.0*(1-m)  # no dots on the subject, so skin stays clean
d=np.clip(dot*3,-1,1); g=np.clip(hat*2.5,-1,1)
o=o*(1+(.07*kd*wd*d+.15*kh*wh*g)[...,None])
Image.fromarray((np.clip(o,0,1)*255).astype('uint8')).save(out,quality=92)
