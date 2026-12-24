import numpy as np, nbtlib as n,io,zlib,struct,os
from nbtlib import Compound as C,Int as I,Byte as B,String as S,Long as L,List
def save(A,spawn):
 os.makedirs('Amatrice/region',exist_ok=True)
 data=C(DataVersion=I(1343),LevelName=S('Amatrice | Centro storico'),RandomSeed=L(123),generatorName=S('flat'),generatorVersion=I(0),generatorOptions=S('3;minecraft:bedrock,62*minecraft:dirt,minecraft:grass;1;'),MapFeatures=B(0),GameType=I(1),allowCommands=B(1),SpawnX=I(spawn[0]),SpawnY=I(64),SpawnZ=I(spawn[1]),Time=L(2000),DayTime=L(2000),initialized=B(1),version=I(19133),GameRules=C(spawnRadius=S('0'),doDaylightCycle=S('false'),doMobSpawning=S('false'),doFireTick=S('false')))
 n.File({'Data':data},gzipped=True).save('Amatrice/level.dat')
 r=bytearray(8192)
 for x in range(A.shape[2]//16):
  for z in range(A.shape[1]//16):
   a=A[:,16*z:16*z+16,16*x:16*x+16]
   sky=np.minimum.accumulate((a[::-1]==0).astype(np.uint8),axis=0)[::-1]*15
   sections=List[C]()
   for y in range(len(a)//16):
    s=sky[y*16:y*16+16].flatten()
    b=a[y*16:y*16+16].flatten()
    if not b.any():continue
    sections.append(C(Y=B(y),Blocks=n.ByteArray(b%256),Data=n.ByteArray((b[::2]>>8)|((b[1::2]>>8)<<4)),SkyLight=n.ByteArray(s[::2]+16*s[1::2]),BlockLight=n.ByteArray(np.zeros(2048))))
   level=C(xPos=I(x),zPos=I(z),LastUpdate=L(0),InhabitedTime=L(0),TerrainPopulated=B(1),LightPopulated=B(0),Sections=sections,Biomes=n.ByteArray([1]*256),HeightMap=n.IntArray((len(a)-(a[::-1]!=0).argmax(0)).flatten()),Entities=List[C](),TileEntities=List[C]())
   f=io.BytesIO()
   n.File({'DataVersion':I(1343),'Level':level}).write(f)
   b=zlib.compress(f.getvalue())
   b=struct.pack('>IB',len(b)+1,2)+b
   b+=bytes(-len(b)%4096)
   struct.pack_into('>I',r,4*(x+32*z),(len(r)//4096)*256+len(b)//4096)
   r.extend(b)
 open('Amatrice/region/r.0.0.mca','wb').write(r)
