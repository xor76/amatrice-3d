exec(open('build.py').read().split('save(A,')[0])
import base64,gzip
# Encode horizontal runs of road cells before replacing the building meshes.
roads=np.isin(A[63],[1,4])
runs=[]
for z,row in enumerate(roads):
 edges=np.flatnonzero(np.diff(np.r_[False,row,False]))
 runs.extend([int(x),z,int(end)] for x,end in edges.reshape(-1,2))
assert sum(end-x for x,z,end in runs)==roads.sum()
open("roads.json","w").write(json.dumps(runs,separators=(",",":")))
V=A[63:100].copy()
hall=mask([point(*v) for i,d,t,P in W if i==438754590 for v in P])
V[1:,hall]=0;V[0,hall]=4
V[1:]=np.where((V[1:]==0)&(np.maximum.accumulate(V[:0:-1],axis=0)[::-1]>0),98,V[1:])
from streets import houses
for i,H,P,name in houses:
 m=mask([(round(x),round(z)) for x,z in P]);V[1:,m]=0;V[0,m]=4
sf=mask([point(*v) for i,d,t,P in W if i==438759237 for v in P])
V[1:,sf]=0;V[0,sf]=4
bell=mask([point(*v) for i,d,t,P in W if i==438790785 for v in P])
V[1:,bell]=0;V[0,bell]=4
giovanni=mask([point(*v) for i,d,t,P in W if i==438794976 for v in P])
V[1:,giovanni]=0;V[0,giovanni]=4
h=len(V)-1-(V[::-1]>0).argmax(0)
for i,H,P,name in houses:h[mask([(round(x),round(z)) for x,z in P])]=H+2
h[sf]=16
h[bell]=34
h[giovanni]=16
h[275:,180:194]=10;h[273:,194:199]=10;h[273:,219:225]=10
np.save('/tmp/h',h)
colors={0:'000000',2:'99aa71',1:'938f85',1537:'ccc3ad',4:'aaa69b',98:'c6b8a4',24:'f2d6a4',159:'f4d6be',415:'dfa170',3743:'b86450',2207:'b5a69c',769:'eee4cf',1025:'e2daca',45:'ba583b',172:'b34e34',179:'ce7148',3935:'314349',155:'ffefcd',1285:'524536',89:'ffce72',5:'795543',866:'8e8477',173:'272324'}
out=[]
shade=h.copy()
for j in range(1,43):
 dz,dx=round(j*.55),round(j*.82)
 shade[dz:,dx:]=np.maximum(shade[dz:,dx:],h[:-dz,:-dx]-j)
for k,(axis,s) in enumerate([(0,1),(1,1),(1,-1),(2,1),(2,-1)]):
 y,z,x=np.where((V>0)&(np.roll(V,-s,axis)==0))
 v=V[y,z,x]
 c=np.array([list(bytes.fromhex(colors[int(i)])) for i in v])
 sh=shade[z,x]>np.maximum(y,h[z,x])
 c=(c*np.where(sh[:,None],.73,1)*np.random.default_rng(k).uniform(.94,1.055,(len(v),1))).clip(0,255)
 out.append(np.column_stack([x,x>>8,z,z>>8,y,np.full_like(y,k),c]).astype('uint8'))
raw=h.astype('uint8').tobytes()+np.concatenate(out).tobytes()
open('data','w').write(base64.b64encode(gzip.compress(raw,5,mtime=0)).decode())
