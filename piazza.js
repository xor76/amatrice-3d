// Piazza Cacciatori del Tevere, OSM 299122307. Elevations are estimates.
{
 const outline=[[215.3,137.6],[224,137.7],[226.4,137.7],[224.3,124.8],[223.2,119],[222.2,112.7],[219.4,113],[214.8,113.4],[213.2,114.2],[212,116.2]];
 const paving=paint(512,(c,n)=>{
  c.fillStyle='#beb8ae';c.fillRect(0,0,n,n);
  for(let j=0;j<24;j++)for(let k=-1;k<12;k++){
   let v=110+((j*13+k*31+j*k+100)%42);
   c.fillStyle='rgb('+v+','+(v-4)+','+(v-5)+')';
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
 // July 2011 Street View supplied by the user. Local +Z points toward the tap.
 const f=new T.Group();scene.add(f);f.position.set(216.22,.05,120.14);f.rotation.y=-.43;
 const marble=0xe3e1d8;
 function oval(w,h,d,y,z,m){
  const o=part(new T.CylinderGeometry(1,1,h,48),m,0,y,z,f);
  o.scale.set(w/2,1,d/2);
 }
 oval(.93,.15,1.66,.08,.04,0xbfbeb6);
 oval(.76,.25,1.49,.27,.05,marble);
 oval(.65,.012,.72,.4,.37,0x928e81);
 oval(.51,.012,.56,.41,.38,0x62584a);
 box(.36,1.69,.32,marble,0,1.21,-.055,f);
 box(.42,.09,.38,0xd3d1c9,0,2.035,-.055,f);
 box(.19,1.13,.08,0xcac7bd,0,.98,.14,f);
 for(let i=-3;i<=3;i++){
  const o=part(new T.SphereGeometry(.089,12,10),marble,.044*i,2.03,.14,f);
  o.scale.set(.65,1.48,1);o.rotation.z=-i*.22;
 }
 box(.22,.22,.21,0xaaa79c,0,1.88,.18,f);
 box(.26,.06,.21,marble,0,1.73,.18,f);
 part(new T.CylinderGeometry(.032,.042,.19,12),0xa18248,0,1.02,.245,f).rotation.x=Math.PI/2;
 part(new T.CylinderGeometry(.035,.035,.075,12),0x876938,0,.99,.33,f);
 for(let i=-1;i<=1;i++)box(.026,.21,.012,0x865834,i*.032,.51,.185,f);
 // San Giovanni. The main walls follow the mapped outline including its rear projection.
 const footprint=[[224.3,124.8],[222.2,112.7],[261.5,112.5],[261.6,118.6],[265.1,118.6],[265.5,125],[256.2,125.1]];
 const shape=new T.Shape(footprint.map(([x,z])=>new T.Vector2(x,-z)));
 const nave=new T.ExtrudeGeometry(shape,{depth:11.5,bevelEnabled:false});
 nave.rotateX(-Math.PI/2);stone(nave,0,0,0,scene);
 for(let side of [-1,1])box(36.9,.22,6.6,0x964e38,243.3,12.41,118.85+side*3.1,scene).rotation.x=side*.31;
 box(4.4,.24,6.8,0x894834,263.5,11.56,121.84,scene);
 const g=new T.Group();scene.add(g);g.position.set(223.22,0,119);g.rotation.y=-1.399;
 const B=(x,y,z,w,h,d,m)=>box(w,h,d,m,x,y,z,g);
 const plaster=0xe59176,trim=0xa09376;
 B(0,6.925,0,12.32,13.85,.56,plaster);
 B(0,.35,.3,12.32,.7,.25,0xa69e8c);
 for(let y of [10.96,11.14,12.87,13.14,13.49,13.78])
  B(0,y,.34,12.55,y<12?.065:.23,y<12?.16:(y-12.4)*.68,0xcf795c);
 function curve(x,y,z,r,w,start,length,m){
  part(new T.RingGeometry(r-w,r,48,1,start,length),m,x,y,z,g);
 }
 for(let s of [-1,1]){
  for(let x of [2.4,5.69]){
   B(s*x,6.53,.39,.87,13,.29,plaster);
   for(let y of [.76,.95,11,11.85])B(s*x,y,.52,1.05,.15,.44,trim);
   B(s*x,11.45,.49,.9,.79,.31,trim);
   for(let k of [-1,1])part(new T.TorusGeometry(.14,.047,8,18),trim,s*x+k*.46,11.68,.74,g);
   B(s*x,13.21,.56,1.1,.69,.66,0xd78365);
  }
  let x=4.05*s;
  B(x,5.32,.31,1.39,2.11,.04,0xbf765f);
  for(let k of [-1,1])B(x+k*.74,5.32,.37,.09,2.12,.13,trim);
  part(new T.CircleGeometry(.71,32,0,Math.PI),0x896654,x,6.36,.34,g);
  curve(x,6.36,.43,.79,.1,0,Math.PI,trim);
  B(x,4.23,.42,1.68,.13,.34,trim);
  B(x,4.05,.43,.42,.3,.28,trim);
  B(s*1.17,2.47,.5,.31,4.36,.42,trim);
  for(let y of [.51,4.16,4.57])B(s*1.17,y,.53,.45,.16,.51,trim);
  B(s*1.03,8.85,.45,.19,2.36,.31,trim);
  curve(s*.34,10.15,.62,.93,.21,s<0?1.57:0,1.57,trim);
 }
 B(0,2.32,.39,2.1,4,.21,wood);
 for(let i=0;i<4;i++)for(let j=0;j<7;j++){
  const x=(i-1.5)*.49,y=.7+j*.53;
  B(x,y,.518,.44,.47,.07,0x956445);B(x,y,.565,.35,.38,.04,wood);
  B(x,y,.6,.27,.29,.05,0x805034);
 }
 B(0,4.67,.43,2.69,.82,.29,trim);
 B(0,5.04,.55,3.35,.17,.55,trim);
 for(let r of [1.91,2.03,2.14])curve(0,3.81,.65,r,.12,.637,1.868,r===2.03?0x79674c:trim);
 B(0,8.86,.34,1.94,2.13,.08,0x455158);
 B(0,8.86,.43,.085,2.14,.12,wood);
 for(let y of [7.71,10,10.18])B(0,y,.48,y>10?2.74:2.28,.19,.4,trim);
 for(let j=0;j<14;j++){
  let a=j*Math.PI/7;
  part(new T.SphereGeometry(.105,8,6),trim,.3*Math.sin(a),11+.3*Math.cos(a),.58,g);
 }
 for(let j=0;j<2;j++){
  const step=part(new T.CylinderGeometry(1,1,.16,48),0xbab1a0,0,.13+.16*j,.35,g);
  step.scale.set(2.35-.26*j,1,1.99-.34*j);
 }
 for(let z of [115,125]){
  for(let j=0;j<10;j++)cuboid(216,.48+Math.max(0,j-5)*.09,z+(j<6?j*.08:0),2,.046,.054,0xa6a7a3);
  for(let x of [215.3,216.7])part(new T.TorusGeometry(.32,.036,8,16,Math.PI),iron,x,.15,z+.21,scene).rotation.y=Math.PI/2;
  cuboid(214.25,.25,z,.96,.49,.67,0x918a7c);
  for(let j=0;j<9;j++){
   let x=214.25+.32*Math.sin(j*2.4),v=z+.2*Math.cos(j*2.4);
   part(new T.IcosahedronGeometry(.17),0x44633a,x,.58,v,scene);
   part(new T.IcosahedronGeometry(.078),0xc43c58,x,.72,v,scene);
  }
 }
}
// North side along Via Luigi Spinosi. Preserve the opening onto the lane.
for(const [x,w,z,tint] of [[215,8,109,0xe6c6a4],[221,4,108,0xe8dbc4],[225.5,5,109,0xd39878]]){
 stone(new T.BoxGeometry(w,10.16,.22),x,5.08,z,scene);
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

cuboid(216,3.62,109.62,5.4,.15,1.23,0x685343);
for(let j=0;j<32;j++)cuboid(213.4+j*.17,4.18,110.2,.03,1,.03,iron);
cuboid(216,4.7,110.2,5.4,.05,.06,iron);
for(let j=0;j<24;j++){
 const x=213.6+j*.21;
 part(new T.IcosahedronGeometry(.18),0x384f2f,x,4.35,110.26,scene);
 part(new T.IcosahedronGeometry(.098),0xc52c43,x,4.48+.09*Math.sin(j),110.38,scene);
}
