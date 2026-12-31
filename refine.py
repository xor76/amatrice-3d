from streets import houses,road,lanes
import json
import re
from stream_tiles import generate
context,links=generate(houses)
from pathlib import Path
s=open('viewer').read()
ways={i:P for i,d,t,P in json.load(open('town.json'))}
def plan(i):
    return [[round(222+.94*(x-179)+.342*(z+125)),round(143-.342*(x-179)+.94*(z+125))] for x,z in ways[i]]
park=[plan(i) for i in [438808253,438808670,438808672,438808673,438808674,438808675]]
ends=open('estremi.js').read().replace('GARDEN_PLAN',json.dumps(park))
s=s[:s.index('let clock=')]+open('tower').read()+open('municipio.js').read()+open('details.js').read()+open('junction.js').read()+open('addresses.js').read()+open('laterali.js').read().replace('LANE_DATA',json.dumps(lanes))+open('surface.js').read()+open('orsini.js').read()+open('corso.js').read().replace('const detail=new',ends+open('piazza.js').read()+open('agostino.js').read()+open('francesco.js').read()+'const detail=new').replace('ROADRUNS',open('roads.json').read()).replace('CENTERLINE',json.dumps(road))+open('natale.js').read()+open('stream.js').read().replace('TILE_LINKS',links)+s[s.index('let ctx='):]
s=s.replace('let x=a[j]', 'let x=a[j]').replace('for(let q=0;q<12;q++)','if(x>=217&&x<=221&&z>=132&&z<=137)continue;for(let q=0;q<12;q++)')
s=s.replace('[212,146,.72]','[197,143,1.18]').replace('===2?.94:.1','===2?.48:.23').replace('p.set(147,62,222);yaw=.74;pitch=-.49;places.selectedIndex=0;mode(true)','p.set(174,1.75,143);yaw=1.57;pitch=.14;places.selectedIndex=1;mode(false)').replace('home.onclick=reset','home.onclick=()=>{p.set(147,62,222);yaw=.74;pitch=-.49;places.selectedIndex=0;mode(true)}').replace('No historical','Tower references from <a href="https://commons.wikimedia.org/wiki/File:Amatrice_-_Corso.jpg">2008</a> and <a href="https://commons.wikimedia.org/wiki/File:2012-02-26_Corso_Amatrice.jpg">2012</a>. Tower dimensions and details are approximations. No historical')
s=s.replace('MONTI_HERE',open('monti.js').read().replace('TERRAIN_DATA',open('terrain.json').read()))
html=s.replace('LICENSEHERE',open('LICENSE').read()).replace('THREEHERE',open('three.js').read()).replace('DATAHERE',context)
# Six versions of index.html preceded the first numbered release.
output = Path("index.html")
previous = output.read_text(encoding="utf-8") if output.exists() else ""
match = re.search(r'<span id="build">(?:Build|Versione) ([0-9]+)</span>', previous)
number = int(match[1]) if match else 6
if html.replace("__BUILD__", f"{number:03d}") != previous:
    number += 1
    output.write_text(html.replace("__BUILD__", f"{number:03d}"), encoding="utf-8")
print(f"Build {number:03d}")
