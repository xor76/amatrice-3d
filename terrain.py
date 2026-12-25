"""Generate the Monti della Laga mesh and winter colours from Copernicus GLO-30."""
import base64, gzip, io, json, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates, gaussian_filter

with tempfile.TemporaryDirectory() as tmp:
    raw=Path(tmp)/'dem.bin'
    subprocess.run(['gdal_translate','-q','-of','ENVI','-ot','Float32',sys.argv[1],str(raw)],check=True)
    dem=np.fromfile(raw,dtype='<f4').reshape(3600,3600)
# Invert the plan rotation in build.py. Sample the 1 arcsecond pixel centres.
n=448
axis=np.linspace(-17920,17920,n*3+1,dtype=np.float32)
x,z=axis[None,:],axis[:,None]
east,south=.94*x-.342*z,.342*x+.94*z
row=(43-42.628+(south-125)/111100)*3600
col=(.287+(east+179)/82000)*3600
assert min(row.min(),col.min())>=0 and max(row.max(),col.max())<3599
h=map_coordinates(dem,[row,col],order=1)
assert 0<h.min()<900 and 2400<h.max()<3000
dist=np.hypot(x,z)
clip=lambda a:np.clip(a,0,1)
# Keep the existing playable rectangle flat and blend into the valley.
blend=clip((dist-430)/550)
height=(h-954)*blend**2*(3-2*blend)-1
grid=np.rint(height[::3,::3]).astype('<i2')
delta=np.diff(grid,axis=1,prepend=np.zeros((n+1,1),dtype='<i2'))
rng=np.random.default_rng(42)
def noise(r):
    a=gaussian_filter(rng.standard_normal(h.shape,dtype=np.float32),r)
    return a/a.std()
grain=noise(.45)
patch=noise(3)+.55*noise(11)
dz,dx=np.gradient(h,80/3)
slope=np.hypot(dx,dz)
light=clip((.47+.82*dx-.24*dz)/np.sqrt(1+slope**2))
def mix(a,b,t):
    return a+(np.array(b,dtype=np.float32)-a)*t[:,:,None]
base=mix(np.array([53,70,66],dtype=np.float32),[128,125,93],clip((h-1550)/240+patch*.29+grain*.14))
base=mix(base,[132,125,124],clip((slope-.42)*2.5))
snow=clip((h-1850+100*patch+83*grain-310*slope-145*dz)/175)
base=mix(base,[207,217,238],snow)
base*=((.56+light*.85)+grain*.045)[:,:,None]
base+=light[:,:,None]*np.array([22,3,-4])
base=mix(base,[139,145,179],1-np.exp(-dist/15700))
image=io.BytesIO()
Image.fromarray(np.uint8(np.clip(base,0,255))).save(image,'JPEG',quality=91)
enc=lambda b:base64.b64encode(b).decode()
Path('terrain.json').write_text(json.dumps(dict(n=n,width=35840,grid=enc(gzip.compress(delta.tobytes(),mtime=0)),surface=enc(image.getvalue()))))
print('Summit',h.max(),'town',h[n*3//2,n*3//2])
