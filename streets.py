from shapely.geometry import Polygon,LineString,Point
import csv,json
def point(v):
 a,b=v;x=a-179;z=b+125
 return [round(222+.94*x+.342*z,2),round(143-.342*x+.94*z,2)]
W=json.load(open('town.json'))
road=max(([point(v) for v in p] for i,d,t,p in W if 'Corso Umberto' in str(t)),key=len)
road=road[::-1]
route=LineString(road)
houses=[]
for i,name,h,tag in list(csv.reader(open('buildings.csv')))[1:]:
 if i in ('438754590','438785811'):continue
 p=next([point(v) for v in q] for j,d,t,q in W if j==int(i))
 shape=Polygon(p)
 if shape.distance(route)>10:continue
 houses.append([int(i),int(h),p,name])
if __name__=='__main__':
 print(road,len(houses))
 for i,h,p,name in sorted(houses,key=lambda a:a[2][0]): print(i,h,name,*map(round,Polygon(p).bounds))
# Include the bend up to the northwestern end of the mapped Corso.
road=[[10,79],[19,100],[18,122],[24,137],[37,145]]+road[1:]
route=LineString(road)
for i,d,t,P in W:
 if not 'building' in t or any(i==b[0] for b in houses) or i in (438754590,438785811):continue
 p=[point(v) for v in P]
 if len(p)<4 or min(x for x,z in p)<1 or min(z for x,z in p)<1 or min(x for x,z in p)>43: continue
 if Polygon(p).distance(route)<=10:
  for j,name,h,tag in list(csv.reader(open('buildings.csv')))[1:]:
   if int(j)==i:houses.append([i,int(h),p,name])

# Laterali.csv references, exterior face, finish, openings and balcony slots.
# The same footprint may already be rendered on Corso.
lanes=json.load(open('laterali.json'))
for key in lanes:
 i=int(key)
 if any(row[0]==i for row in houses):continue
 p=next([point(v) for v in q] for j,d,t,q in W if j==i)
 name,h=next((name,h) for j,name,h,tag in csv.reader(open('buildings.csv')) if j==key)
 houses.append([i,int(h),p,name])
