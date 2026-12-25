// Piazza Cacciatori del Tevere, OSM 299122307. Elevations are estimates.
{
 const outline=[[215.3,137.6],[224,137.7],[226.4,137.7],[224.3,124.8],[223.2,119],[222.2,112.7],[219.4,113],[214.8,113.4],[213.2,114.2],[212,116.2]];
 const paving=paint(512,(c,n)=>{
  c.fillStyle='#594f46';c.fillRect(0,0,n,n);
  for(let j=0;j<24;j++)for(let k=-1;k<12;k++){
   let v=110+((j*13+k*31+j*k+100)%42);
   c.fillStyle='rgb('+v+','+(v-6)+','+(v-12)+')';
   c.fillRect((k+.5*(j%2))*n/12,j*n/24,n/12-1.6,n/24-1.6);
  }
 });
 paving.wrapS=paving.wrapT=T.RepeatWrapping;paving.repeat.set(.22,.22);
 const floor=new T.ShapeGeometry(new T.Shape(outline.map(([x,z])=>new T.Vector2(x,-z))));
 part(floor,new T.MeshStandardMaterial({map:paving}),0,.043,0,scene).rotation.x=-Math.PI/2;
 const cream=0xe6d6be,edge=0xb6a58e,wood=0x5c3626;
 for(let i=0;i<outline.length;i++){
  const [x,z]=outline[i],[X,Z]=outline[(i+1)%outline.length];
  cuboid((x+X)/2,.05,(z+Z)/2,Math.hypot(X-x,Z-z),.035,.16,edge,-Math.atan2(Z-z,X-x));
 }
 // Drinking water node 4364709470. The stonework and spouts are conjectural.
 const f=new T.Group();scene.add(f);f.position.set(216.22,.05,120.14);
 function disk(r,y,h,m,n=8){return part(new T.CylinderGeometry(r,r,h,n),m,0,y,0,f)}
 function turn(points,m){
  let obj=part(new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),40),m,0,0,0,f);
  obj.material.side=T.DoubleSide;
 }
 disk(1.97,.055,.11,edge);disk(1.78,.16,.12,cream);
 disk(1.57,.4,.43,0xa09380);disk(1.66,.645,.1,cream);
 const water=new T.MeshStandardMaterial({color:0x468f94,roughness:.19,metalness:.22});
 disk(1.45,.703,.023,water);
 for(let i=0;i<8;i++){
  let a=(i+.5)*Math.PI/4;
  box(1.31,.16,.23,cream,1.43*Math.sin(a),.75,1.43*Math.cos(a),f).rotation.y=a;
 }
 turn([[.58,.7],[.58,.84],[.41,.94],[.32,1.12],[.32,1.53],[.44,1.59],[.44,1.7],[.27,1.76],[.24,2.1],[.08,2.25]],cream);
 part(new T.SphereGeometry(.17,16,12),edge,0,2.31,0,f);
 for(let i=0;i<4;i++){
  const arm=new T.Group();f.add(arm);arm.rotation.y=i*Math.PI/2;
  part(new T.CylinderGeometry(.065,.065,.37,12),0x55452d,0,1.37,.46,arm).rotation.x=Math.PI/2;
  const stream=new T.QuadraticBezierCurve3(new T.Vector3(0,1.37,.64),new T.Vector3(0,1.36,1.03),new T.Vector3(0,.71,1.13));
  part(new T.TubeGeometry(stream,14,.024,6,false),new T.MeshBasicMaterial({color:0xb1dae1}),0,0,0,arm);
  for(let r of [.085,.15])part(new T.TorusGeometry(r,.009,5,20),0xade0df,0,.72,1.13,arm).rotation.x=Math.PI/2;
 }
 // San Giovanni. The main walls follow the mapped outline including its rear projection.
 const footprint=[[224.3,124.8],[222.2,112.7],[261.5,112.5],[261.6,118.6],[265.1,118.6],[265.5,125],[256.2,125.1]];
 const shape=new T.Shape(footprint.map(([x,z])=>new T.Vector2(x,-z)));
 const nave=new T.ExtrudeGeometry(shape,{depth:11.5,bevelEnabled:false});
 nave.rotateX(-Math.PI/2);stone(nave,0,0,0,scene);
 for(let side of [-1,1])box(36.9,.22,6.6,0x964e38,243.3,12.41,118.85+side*3.1,scene).rotation.x=side*.31;
 box(4.4,.24,6.8,0x894834,263.5,11.56,121.84,scene);
 const g=new T.Group();scene.add(g);g.position.set(223.22,0,119);g.rotation.y=-1.399;
 const B=(x,y,z,w,h,d,m)=>box(w,h,d,m,x,y,z,g);
 const arc=(r,y,z,m,w,end=Math.PI)=>part(new T.RingGeometry(r-w,r,48,1,0,end),m,0,y,z,g);
 stone(new T.BoxGeometry(12.32,13.85,.52),0,6.925,0,g);
 for(let s of [-1,1]){
  B(s*5.7,6.94,.34,.72,13.85,.26,edge);
  B(s*1.6,2.42,.49,.42,3.8,.47,cream);
  B(s*1.6,4.27,.55,.63,.24,.55,edge);
  for(let i=0;i<4;i++){
   B(s*.68,1.12+i*.87,.53,1.19,.76,.1,0x815338);
   B(s*.68,1.12+i*.87,.59,1.01,.57,.055,wood);
  }
  B(s*.18,2.14,.65,.075,.32,.09,0xbc9553);
 }
 for(let y of [.44,6.77,13.49,13.8])B(0,y,.35,12.6,.19,.46,cream);
 B(0,14.58,0,.09,1.49,.09,iron);B(0,14.85,0,.89,.085,.09,iron);
 B(0,2.43,.39,2.82,3.75,.15,wood);
 arc(1.42,4.26,.39,0x343032,1.42);
 for(let j=0;j<3;j++)arc(1.56+j*.15,4.26,.56+j*.06,j%2?edge:cream,.16);
 for(let j=-2;j<=2;j++)B(j*.42,4.8,.46,.045,1.03,.05,iron);
 B(0,4.25,.54,3.32,.19,.38,cream);
 B(0,9.96,.32,2.44,3.46,.17,cream);B(0,9.96,.43,2.06,3.06,.08,0x30363c);
 for(let x of [-.63,0,.63])B(x,9.96,.5,.055,3.1,.07,iron);
 for(let y of [9.44,10.48])B(0,y,.5,2.1,.05,.06,iron);
 B(0,11.81,.49,2.97,.19,.54,cream);
 for(let i=0;i<5;i++)B(0,.063*(5-i),.65+i*.46,4.89,.126*(5-i),.51,0xcbbb9f);
 lamp(215,130);lamp(220.6,114.15);
}
// North side along Via Luigi Spinosi. Preserve the opening onto the lane.
for(const [x,w,z,tint] of [[215,8,109,0xe6c6a4],[221,4,108,0xe8dbc4],[225.5,5,109,0xd39878]]){
 cuboid(x,5.08,z,w,10.16,.19,tint);
 cuboid(x,10.15,z,w,.16,.46,0x654638);
 cuboid(x,.36,z,w,.72,.26,0xa39a8b);
 const n=Math.round(w/2.7);
 for(let i=0;i<n;i++){
  const u=x-w/2+w*(i+.5)/n;
  for(let y of [1.71,4.89,8.13]){
   const door=y<2&&i===0;
   cuboid(u,door?1.5:y,z+.14,1.49,door?3:2.06,.14,0xf2e5ce);
   cuboid(u,door?1.44:y,z+.23,1.22,door?2.88:1.82,.08,door?0x543329:0x37434a);
   if(door)continue;
   cuboid(u,y,z+.29,.054,1.85,.06,0x967964);
   cuboid(u,y-1,z+.26,1.7,.12,.43,0xe6dac4);
   for(let side of [-1,1])cuboid(u+side*.93,y,z+.18,.48,1.85,.1,x===215?0x465746:0x734937);
  }
 }
}
