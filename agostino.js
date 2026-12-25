// OSM 438743996. Local X runs along the front, +Z faces the Corso.
{
 const g=new T.Group(),angle=-.608;
 g.position.set(414.84,0,143.545);g.rotation.y=angle;scene.add(g);
 const pale=0xffedd0,sand=0xd4b990,shadow=0x493d32;
 const wall=(x,y,z,w,h,d)=>stone(new T.BoxGeometry(w,h,d),x,y,z,g);
 const b=(x,y,z,w,h,d,m)=>cuboid(414.84+.821*x-.571*z,y,143.545+.571*x+.821*z,w,h,d,m,angle);
 function ring(x,y,r,width,z,color,arc=2*Math.PI){
  part(new T.RingGeometry(r-width,r,80,1,0,arc),color,x,y,z,g);
 }
 function beam(x,y,X,Y,z,w,m){
  box(w,Math.hypot(X-x,Y-y),w,m,(x+X)/2,(y+Y)/2,z,g).rotation.z=Math.atan2(x-X,Y-y);
 }
 wall(0,6.6,-16.1,14.22,13.2,31.9);
 for(let side of [-1,1]){
  box(7.65,.24,32,0x985139,side*3.58,14.21,-16.1,g).rotation.z=-side*.31;
  for(let j=0;j<4;j++){
   let z=-4-j*6.4;
   b(side*7.12,9,z,.14,3.8,1.46,sand);
   b(side*7.21,9,z,.08,3.4,1.15,shadow);
   b(side*7.28,9,z,.07,3.4,.08,iron);
  }
  wall(side*6.56,8,.09,1.27,16,.68);
 }
 wall(0,8,-.12,14.4,16,.72);
 for(let y of [.42,9.52,15.78,16.02])b(0,y,.27,14.72,.16,.48,sand);
 b(0,16.85,0,.08,1.65,.09,iron);b(0,17.13,0,.9,.09,.09,iron);
 // Openwork rose, with two rings of trefoil-like lobes.
 const cy=12.19;
 ring(0,cy,2.22,2.22,.31,0x28272a);
 for(let r of [2.16,2.27,2.4])ring(0,cy,r,.133,.46,r===2.27?sand:pale);
 for(let j=0;j<16;j++){
  const a=j*Math.PI/8,x=Math.cos(a),y=Math.sin(a);
  beam(.35*x,cy+.35*y,1.89*x,cy+1.89*y,.51,.092,pale);
  for(let r of [1.13,1.76]){
   const t=a+Math.PI/16;
   ring(r*Math.cos(t),cy+r*Math.sin(t),r*.195+.045,.082,.55,pale);
  }
 }
 ring(0,cy,.48,.14,.56,pale);ring(0,cy,.19,.19,.57,sand);
 b(0,8.52,.38,1.12,.8,.2,pale);
 part(new T.OctahedronGeometry(.32),sand,0,8.52,.51,g);
 // Recessed wooden leaves, stepped archivolts and carved gable.
 b(0,2.44,.38,2.75,3.94,.19,0x532c1b);
 ring(0,4.4,1.49,1.49,.39,0x9a8162,Math.PI);
 b(0,4.35,.61,3.02,.28,.46,pale);
 for(let j=0;j<6;j++){
  const r=1.55+j*.156,m=j%2?pale:sand;
  ring(0,4.4,r,.17,.5+j*.062,m,Math.PI);
  for(let side of [-1,1]){
   part(new T.CylinderGeometry(.103,.103,3.64,10),m,side*(r-.08),2.52,.52+j*.062,g);
   b(side*(r-.08),4.34,.69,.19,.22,.52,m);
  }
 }
 for(let s of [-1,1]){
  for(let j=0;j<5;j++)for(let k=0;k<2;k++){
   let x=s*(.35+.66*k),y=1.02+j*.72;
   b(x,y,.5,.56,.63,.08,0x905637);b(x,y,.56,.43,.48,.055,0x673920);
  }
  b(s*2.39,2.78,.53,.34,4.54,.6,pale);
  b(s*2.39,.92,.6,.62,.65,.76,sand);
  beam(s*2.42,5.08,0,7.63,.69,.2,pale);
  for(let j=0;j<13;j++)part(new T.OctahedronGeometry(.14),pale,s*j*.19,7.77-j*.2,.71,g);
 }
 for(let i=0;i<5;i++)b(0,(5-i)*.065,1.03+i*.38,6.75,(5-i)*.13,.42,0xc0b29c);
 // Campanile, OSM 438790785. Four open arches framing the bell.
 const t=new T.Group();scene.add(t);t.position.set(435.96,0,125.76);t.rotation.y=angle;t.scale.y=34/30;
 stone(new T.BoxGeometry(5.36,23.7,7),0,11.85,0,t);
 for(let s of [-1,1])for(let q of [-1,1])stone(new T.BoxGeometry(1.48,5.7,2.3),s*1.94,26.5,q*2.35,t);
 for(let i=0;i<4;i++){
  const face=new T.Group();face.rotation.y=i*Math.PI/2;t.add(face);
  const z=i%2?3.5:2.68;
  part(new T.RingGeometry(1.2,1.53,40,1,0,Math.PI),sand,0,27.28,z+.04,face);
  for(let s of [-1,1])box(.25,3.64,.18,sand,1.32*s,25.48,z,face);
  for(let j=-10;j<=10;j++){
   let h=2.1-Math.sqrt(1.44-(j*.115)**2);
   box(.12,h,.62,0xb7a58b,j*.115,29.38-h/2,z-.31,face);
  }
 }
 for(let y of [23.68,29.48,29.87])box(5.96,.29,7.54,sand,0,y,0,t);
 box(6.23,.14,7.8,0x79432b,0,30,0,t);
 box(.2,2.4,.2,iron,0,28.22,0,t);
 part(new T.LatheGeometry([[.1,0],[1.08,0],[.8,.29],[.54,1.32],[.36,1.47],[0,1.5]].map(p=>new T.Vector2(...p)),24),0x554937,0,25.62,0,t);
 part(new T.SphereGeometry(.21),iron,0,25.46,0,t);
 // Forecourt and diagonal pedestrian crossing.
 b(0,.026,3.08,14.6,.046,6.14,0x998e7e);
 for(let i=-5;i<=5;i++)b(i*.79,.09,6.46,.42,.022,2.06,0xede6d9);
 for(let x of [-5.1,4.8]){
  b(x,.42,1.32,2.4,.13,.56,0x774632);b(x,.81,1.09,2.4,.38,.09,0x794932);
  for(let s of [-1,1])b(x+s*.91,.3,1.27,.1,.6,.45,iron);
 }
}
