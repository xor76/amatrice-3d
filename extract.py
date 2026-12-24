import osmium,json,sys
N={}
W=[]
for o in osmium.FileProcessor(sys.argv[1],osmium.osm.NODE|osmium.osm.WAY):
 if o.is_node():
  a=o.location.lon;b=o.location.lat
  if 13.284<a<13.295 and 42.625<b<42.632:N[o.id]=((a-13.287)*82000,(42.628-b)*111100)
 elif len(o.nodes)>1 and o.nodes[0].ref in N and all(n.ref in N for n in o.nodes):W.append([o.id,str(o.timestamp)[:10],dict(o.tags),[N[n.ref] for n in o.nodes]])
json.dump(W,open(sys.argv[2],'w'))
