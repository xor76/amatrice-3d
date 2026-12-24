from anvil import save,np
from PIL import Image,ImageDraw
import json,random,math
W=json.load(open('town.json'))
def point(a,b):
 x=a-179;z=b+125
 return round(222+.94*x+.342*z),round(143-.342*x+.94*z)
A=np.zeros((112,288,512),dtype='uint16')
A[0]=7;A[1:63]=3;A[63]=2
def mask(p,w=0):
 im=Image.new('1',(512,288))
 if w:ImageDraw.Draw(im).line(p,1,w,joint='curve')
 else:ImageDraw.Draw(im).polygon(p,1)
 return np.asarray(im)
for i,d,t,P in W:
 p=[point(*v) for v in P]
 if 'highway' in t:
  w=7 if 'Corso' in str(t) else 3 if t['highway'] in ('steps','footway','path') else 4
  m=mask(p,w+2);A[63,m&(A[63]==2)]=1+256*6
  A[63,mask(p,w)]=4 if w<7 else 1
 if 'Piazza' in str(t) and p[0]==p[-1]:A[63,mask(p)]=98
from scipy.ndimage import distance_transform_cdt
M=np.zeros_like(A[0],dtype=np.uint8)
M[A[63]!=2]=1
rows=[]
for i,d,t,P in sorted(W,key=lambda w:w[2].get('height') in ('28','30')):
 if 'building' not in t or t['building'] in ('no','construction') or len(P)<4:continue
 p=[point(*v) for v in P]
 if any(x<1 or z<1 or x>=511 or z>=287 for x,z in p):continue
 m=mask(p)&~np.isin(A[63],[1,4])
 if m.sum()<6:continue
 rng=random.Random(i)
 church=t.get('amenity')=='place_of_worship'
 H=round(float(t['height'].split()[0])) if 'height' in t else 14 if church else rng.choice([8,10,11,11,12]) if m.sum()>55 else 6
 tower=H>=25
 wall=98 if tower or church else 159+14*256 if i==438754589 else rng.choice([24,24,159,1+3*256,1+4*256,98,159+256,159+8*256])
 roof=rng.choice([45,179,45,172])
 D=distance_transform_cdt(m,metric='taxicab')
 M[m]=3 if 'height' in t else 2
 rows.append([i,t.get('name',''),H,'height' in t])
 A[63,m]=98
 A[64:104,m]=0
 edge=[]
 for z,x in zip(*np.where(m)):
  h=63+H
  if D[z,x]==1:
   edge.append((z,x))
   A[64:h,z,x]=wall
   A[64:66,z,x]=4 if tower else 98
   u=x if not m[z+1,x] or not m[z-1,x] else z
   if tower:
    if u%3==0:A[h-5:h-2,z,x]=0
    A[h-7,z,x]=98+3*256
   elif u%4==1:
    for y in range(65,h-1,4 if not church else 8):
     A[y:y+2,z,x]=95+15*256
     A[y-1,z,x]=155
   elif u%4==2 and not church:A[65:h-1:4,z,x]=5+5*256
   A[h-1,z,x]=24 if not tower else 98
  else:A[67:h-1:4,z,x]=5
  rise=min(4,(D[z,x]-1)//2)
  A[h+rise:h+rise+2,z,x]=roof
 if edge:
  z,x=min(edge,key=lambda v:abs(v[0]-143)+.1*abs(v[1]-np.mean([a for a,b in p])))
  A[64:67,z,x]=5+5*256
  A[67,z,x]=89
 if i==438785811:
  for dx,dy in [(0,0),(1,0),(-1,0),(0,1),(0,-1)]:A[81+dy,137,219+dx]=155
  A[81,137,219]=173
print(len(rows),sum(r[-1] for r in rows))
assert not A[64:,143,196].any()
save(A,(196,143))
import csv
with open('buildings.csv','w') as f:
 w=csv.writer(f);w.writerow(['OSM way','Name','Wall blocks','Height tagged']);w.writerows(rows)
from PIL import ImageFont
im=Image.new('RGB',(1632,1080),'#faf6ea')
im.paste(Image.fromarray(np.array([[224,228,204],[255,255,255],[195,119,82],[34,102,107]],dtype='uint8')[M]).resize((1536,864),0),(48,112))
dr=ImageDraw.Draw(im)
def label(x,y,s,size=21):
 dr.text((x,y),s,font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',size),fill='#183438',stroke_width=3,stroke_fill='#faf6ea')
label(48,24,'AMATRICE    /    Centro storico                                     Minecraft    •    1 block ≈ 1 m',36)
for x,z,s in [(65,139,'Corso Umberto I'),(65,174,'Via Antonio Nibbi'),(66,201,'Via Conte Caponi'),(163,225,'Via Teatro Vecchio'),(225,126,'Torre Civica'),(245,174,'Via Nicola Rosei'),(170,257,'San Francesco'),(62,107,'Via Cola'),(400,110,"Sant’Agostino"),(215,161,'Via Roma')]:label(48+3*x,112+3*z,s)
dr.ellipse((628,533,644,549),fill='red')
label(48,1006,'Red dot   Spawn      /      Teal   Recorded height      /      Clay   Estimated height      /      © OpenStreetMap contributors, ODbL  •  2017',22)
im.save('Amatrice.png')
