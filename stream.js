// The height and collision maps stay local. The detailed geometry is fetched
// only around the camera. Each tile owns its meshes and private textures.
const tileNames=TILE_LINKS, townScene=scene, coarseBox=new T.BoxGeometry();
const skylineMaterial=new T.MeshStandardMaterial({roughness:1});
const mobile=matchMedia('(pointer:coarse)').matches||innerWidth<700;
const radius=mobile?46:62;
const tileState=tileNames.map((file,i)=>{
 const x=i%11*48,z=Math.floor(i/11)*48,rows=[];
 // Low resolution silhouettes share one draw call per cell.
 for(let v=z;v<z+48;v+=3){
  for(let u=x;u<Math.min(x+48,512);){
   const H=a[147456+(v+1)*512+u+1];
   let end=u+3;
   while(end+1<Math.min(x+48,512)&&a[147456+(v+1)*512+end+1]===H)end+=3;
   if(H>1)rows.push([u,end,H,v]);
   u=end
  }
 }
 const proxy=new T.InstancedMesh(coarseBox,skylineMaterial,rows.length*2);
 rows.forEach(([u,end,h,v],k)=>{
  for(let roof=0;roof<2;roof++){
   unit.position.set((u+end)/2,roof?h:h/2,v+1.5);
   unit.rotation.set(0,0,0);unit.scale.set(end-u,roof?.62:h,3);unit.updateMatrix();
   proxy.setMatrixAt(k*2+roof,unit.matrix);
   proxy.setColorAt(k*2+roof,new T.Color(roof?0x884735:0xc2aa90))
  }
 });
 scene.add(proxy);
 return {file,x,z,proxy,retry:0}
});
function instanceBoxes(items){
 const boxes=new T.InstancedMesh(coarseBox,reliefMaterial,items.length);
 items.forEach(([m,color],i)=>{boxes.setMatrixAt(i,m);boxes.setColorAt(i,new T.Color(color))});
 return boxes
}
function releaseTile(group){
 const shared=new Set([streetGlass,reliefMaterial,masonry,tilesMaterial,...limeMaterials.values()]);
 const live=new Set();
 for(const cell of tileState)if(cell.group&&cell.group!==group)
  cell.group.traverse(o=>{if(o.material?.map)live.add(o.material.map)});
 for(const cache of [junctionInk,signs])for(const [key,tex] of cache)
  if(!live.has(tex))cache.delete(key);
 const permanent=new Set([...live,...shopTextures,checkCloth,tobacco,rock,plasterNoise]);
 group.traverse(o=>{
  if(o.isInstancedMesh)o.dispose();
  if(o.geometry&&o.geometry!==coarseBox)o.geometry.dispose();
  if(!o.material||shared.has(o.material))return;
  const tex=o.material.map;
  if(tex&&!permanent.has(tex))tex.dispose();
  o.material.dispose()
 });
 group.removeFromParent()
}
function assembleTile(bytes){
 const size=new DataView(bytes.buffer).getUint32(0,true);
 const plans=JSON.parse(new TextDecoder().decode(bytes.subarray(4,4+size)));
 const group=new T.Group(),offset=batches.length;
 // Existing builders target scene and batches synchronously. Restore both
 // before yielding, including on malformed or incomplete tile input.
 try{
  scene=group;
  buildFrontages(plans);
  if(batches.length>offset)group.add(instanceBoxes(batches.slice(offset)));
  group.traverse(o=>{if(o.isMesh){o.castShadow=!o.material.isMeshBasicMaterial&&o.material!==streetGlass;o.receiveShadow=true}});
  group.add(voxelMesh(bytes.subarray(4+size)));
  return group
 }catch(err){releaseTile(group);throw err}
 finally{scene=townScene;batches.length=offset}
}
let tilesChanged=false;
let lastCellX,lastCellZ,lastHigh,shadowX,shadowZ;
const nearQueue=[];
const shade=sun.shadow;
r.shadowMap.enabled=true;
r.shadowMap.type=T.PCFSoftShadowMap;
shade.mapSize.setScalar(mobile?768:1536);
Object.assign(shade.camera,{left:-36,right:36,top:36,bottom:-36,near:1,far:170});
shade.camera.updateProjectionMatrix();shade.normalBias=.038;shade.bias=-.00022;
shade.autoUpdate=false;
scene.add(sun.target);
scene.traverse(o=>{
 if(o.material===pavement){o.receiveShadow=true;o.castShadow=false}
 if(o===detail){o.receiveShadow=true;o.castShadow=true}
});
sun.intensity=1.42;
function requestCell(cell){
 const control=new AbortController();
 cell.control=control;
 fetch('tiles/'+cell.file,{signal:control.signal}).then(async res=>{
  if(!res.ok)throw Error('HTTP '+res.status);
  const bytes=new Uint8Array(await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  if(cell.control!==control)return;
  cell.bytes=bytes
 }).catch(err=>{
  if(!control.signal.aborted){
   cell.retry=performance.now()+8000;
   console.warn(cell.file,err);
  }
 }).finally(()=>{if(cell.control===control)cell.control=null})
}
function updateTiles(pos,now){
 const high=pos.y>65;
 if(Math.hypot(pos.x-shadowX,pos.z-shadowZ)>9||shadowX===undefined){
  shadowX=pos.x;shadowZ=pos.z;
  sun.target.position.set(pos.x,0,pos.z);
  sun.position.set(pos.x-46,72,pos.z+21);shade.needsUpdate=true
 }
 if(lastHigh!==high||lastCellX===undefined||Math.hypot(pos.x-lastCellX,pos.z-lastCellZ)>2){
  lastCellX=pos.x;lastCellZ=pos.z;lastHigh=high;
  nearQueue.length=0;
  for(const cell of tileState){
   const d=Math.hypot(Math.max(0,Math.abs(pos.x-cell.x-24)-24),Math.max(0,Math.abs(pos.z-cell.z-24)-24));
   cell.distance=d;
   if(d<=radius&&!high)nearQueue.push(cell);
   else if(high||d>radius+12){
    cell.control?.abort();cell.control=null;cell.bytes=null;
    if(cell.group){
     releaseTile(cell.group);cell.group=null;cell.proxy.visible=true;shade.needsUpdate=true;dirty=true
    }
   }
  }
  nearQueue.sort((a,b)=>a.distance-b.distance)
 }
 let pending=tileState.filter(c=>c.control).length;
 let built=false;
 for(const cell of nearQueue){
  if(cell.group||cell.control||cell.retry>now)continue;
  if(cell.bytes){
   if(built)continue;
   try{
    cell.group=assembleTile(cell.bytes);
    scene.add(cell.group);cell.proxy.visible=false;tilesChanged=true;
   }catch(err){console.error(cell.file,err);cell.retry=Infinity}
   cell.bytes=null;built=true
  }else if(pending<3){requestCell(cell);pending++}
 }

 // Draw the closest block first, then coalesce background updates.
 if(tilesChanged){
  const done=nearQueue.every(c=>c.group||c.retry>now);
  if(done||nearQueue.filter(c=>c.group).length===1){
   shade.needsUpdate=done;dirty=true;tilesChanged=false
  }
 }
}
