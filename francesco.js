// Local +Z points west into the square. OSM 438759237, 438798658.
{
 const g=new T.Group();scene.add(g);g.position.set(193.5,0,263.5);g.rotation.y=-Math.PI/2;
 const ivory=0xe6d6ba,grey=0x9b9080,dark=0x201e20,timber=0x46281d;
 const block=(x,y,z,w,h,d,m)=>cuboid(193.5-z,y,263.5+x,w,h,d,m,-Math.PI/2);
 // Southern wings continue past the map boundary. Clip at the south edge.
 for(const [x,w] of [[187,14],[196.5,5],[222,6]]){
  const front=x===187?274.85:273;
  const depth=288-front;
  cuboid(x,4.7,front+depth/2,w,9.4,depth,0xcab59c);
  cuboid(x,9.5,front+depth/2,w+.42,.28,depth+.48,0x864532);
  for(let y of [2.4,6.85])for(let k=0;k<Math.floor(w/2.5);k++){
   let u=x-w/2+(k+.5)*w/Math.floor(w/2.5);
   cuboid(u,y,front-.05,1.34,2.1,.16,ivory);
   cuboid(u,y,front-.16,1.1,1.84,.1,0x303738);
   cuboid(u,y-.98,front-.24,1.55,.14,.42,grey);
   for(let dx of [-.78,.78])cuboid(u+dx,y,front-.18,.42,1.86,.13,0x524237);
  }
 }
 for(let i=0;i<15;i++)block(0,(15-i)*.068,.8+i*.44,5.66,.018,.052,0xd4cbbc);
 const wall=(x,y,z,w,h,d)=>stone(new T.BoxGeometry(w,h,d),x,y,z,g);
 const ring=(x,y,z,r,w,m,end=Math.PI*2)=>part(new T.RingGeometry(r-w,r,64,1,0,end),m,x,y,z,g);
 function rod(x,y,X,Y,z,r,m){
  const o=part(new T.CylinderGeometry(r,r,Math.hypot(X-x,Y-y),10),m,(x+X)/2,(y+Y)/2,z,g);
  o.rotation.z=Math.atan2(y-Y,x-X)+Math.PI/2;
 }
 wall(0,6.45,-18.5,13,12.9,37);
 for(const [x,z,r,h] of [[0,-37,6.4,12.85],[8,-41,3.8,9]]){
  stone(new T.CylinderGeometry(r,r,h,8),x,h/2,z,g);
  part(new T.ConeGeometry(r+.3,2,8),0x914828,x,h+1,z,g);
 }
 for(let side of [-1,1]){
  box(7.05,.24,37.5,0xa3583d,side*3.32,13.93,-18.5,g).rotation.z=-side*.31;
  for(let j=0;j<5;j++){
   let z=-5-j*6.6;
   block(side*6.51,9,z,.12,3,1.22,grey);
   block(side*6.58,9,z,.06,2.7,.87,dark);
   block(side*6.64,9,z,.05,2.7,.06,iron);
  }
 }
 wall(0,8,0,13.7,16,.68);
 for(let side of [-1,1])wall(side*6.49,8,.35,.72,16.1,.38);
 for(let y of [1,9.12,15.85,16.07])block(0,y,.39,13.88,.17,.45,grey);
 block(0,16.72,.1,.08,1.35,.09,iron);block(0,16.98,.1,.83,.08,.09,iron);
 // Recessed circular glazing and square iron lattice.
 ring(0,11.98,.42,2.13,2.13,0x20232b);
 for(let r of [2.16,2.29,2.42])ring(0,11.98,.55,r,.132,r===2.29?grey:ivory);
 for(let i=-5;i<=5;i++){
  let t=i*.36,l=2*Math.sqrt(4.41-t*t);
  block(t,11.98,.47,.036,l,.045,0x655f59);
  block(0,11.98+t,.47,l,.036,.045,0x655f59);
 }
 // Nested archivolts, triangular hood and pinnacles.
 block(0,2.77,.44,2.76,3.66,.19,timber);
 for(let side of [-1,1]){
  for(let k=0;k<4;k++){
   block(.68*side,1.47+.85*k,.55,1.15,.74,.06,0x6a4432);
   block(.68*side,1.47+.85*k,.59,.97,.55,.04,timber);
  }
  block(.19*side,2.6,.64,.08,.28,.09,0xb9975a);
  wall(side*2.39,3.48,.55,.37,5.1,.6);
  part(new T.ConeGeometry(.31,1.14,4),ivory,side*2.39,6.59,.55,g);
  rod(side*2.39,5.85,0,8.85,.68,.14,ivory);
  for(let j=1;j<10;j++)part(new T.OctahedronGeometry(.15),ivory,side*2.39*j/10,8.97-.3*j,.7,g);
 }
 ring(0,4.59,.5,1.4,1.4,0x816956,Math.PI);
 block(0,4.56,.69,4.94,.18,.52,ivory);
 for(let j=0;j<6;j++){
  const r=1.48+j*.154,m=j%2?ivory:grey;
  ring(0,4.59,.68+j*.034,r,.16,m,Math.PI);
  for(let side of [-1,1]){
   rod(side*(r-.08),1,side*(r-.08),4.52,.68+j*.034,.088,m);
   block(side*(r-.08),1.25,.71,.18,.48,.42,ivory);
  }
 }
 for(let i=0;i<15;i++)block(0,(15-i)*.034,.58+i*.44,5.65,(15-i)*.068,.46,0xbab1a0);
 // Convent gate with a recessed grille and paired openings above.
 for(let x of [7.05,11.05])wall(x,3.9,-.35,.64,7.8,1.15);
 wall(9.05,5.67,-.35,3.4,.74,1.15);
 wall(9.05,7.63,-.35,3.4,.42,1.15);
 wall(9.05,6.74,-.35,.35,1.5,1.15);
 for(let i=-16;i<=16;i++){
  let h=5.34-3.36-Math.sqrt(1.7**2-(i*.102)**2);
  block(9.05+i*.102,5.34-h/2,-.34,.104,h,1.1,grey);
  if(i%2===0)block(9.05+i*.102,1.9,-.15,.044,3.8,.05,iron);
 }
 ring(9.05,3.36,.25,1.99,.31,grey,Math.PI);
 for(let y of [.35,2.8,3.75])block(9.05,y,-.15,3.45,.09,.08,iron);
 const paving=paint(512,(c,n)=>{
  c.fillStyle='#484641';c.fillRect(0,0,n,n);
  for(let j=0;j<32;j++)for(let i=-1;i<16;i++){
   let v=101+(i*47+j*13+i*j*7)%39;
   c.fillStyle='rgb('+v+','+(v-3)+','+(v-7)+')';
   c.fillRect(i*32+(j%2)*16,j*16,31,15);
  }
 });
 paving.wrapS=paving.wrapT=T.RepeatWrapping;paving.repeat.set(5,6);
 part(new T.PlaneGeometry(19,25),new T.MeshStandardMaterial({map:paving}),0,.051,12.5,g).rotation.x=-Math.PI/2;
 for(let side of [-1,1]){
  block(side*3,.06,12.5,.18,.04,25,0xc1b8a8);
  lamp(186,263.5+side*4.6);
 }
}
