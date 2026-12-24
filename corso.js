// Plan coordinates in metres, with positive z toward Piazza Orsini.
const frontages=FRONTAGES, spine=CENTERLINE;
const batches=[],unit=new T.Object3D();
function cuboid(x,y,z,w,h,d,color,angle=0,slope=0){
 unit.position.set(x,y,z);unit.rotation.set(slope,angle,0,'YXZ');unit.scale.set(w,h,d);unit.updateMatrix();
 batches.push([unit.matrix.clone(),color])
}
function dist(x,z){
 let best=Infinity;
 for(let j=1;j<spine.length;j++){
  const [u,v]=spine[j-1],a=spine[j][0]-u,b=spine[j][1]-v;
  const k=Math.max(0,Math.min(1,((x-u)*a+(z-v)*b)/(a*a+b*b)));
  best=Math.min(best,Math.hypot(x-u-k*a,z-v-k*b))
 }
 return best
}
const stoneTrim=0xe6d7bd,metal=0x343032;
function lamp(x,z){
 cuboid(x,1.9,z,.09,3.8,.09,metal);
 cuboid(x,.47,z,.23,.94,.23,metal);
 cuboid(x,3.45,z,1.1,.07,.07,metal);
 for(let q of [-.49,0,.49]){
 let y=q?3.81:4.08;
 cuboid(x+q,y,z,.26,.54,.26,0xffe6ae);
 for(let k of [-.13,.13])cuboid(x+q+k,y,z,.026,.55,.29,metal);
 cuboid(x+q,y+.3,z,.39,.09,.39,metal);cuboid(x+q,y+.39,z,.14,.12,.14,metal);
 cuboid(x+q,y-.31,z,.29,.11,.29,metal)
 }
}
const palette=[0xe9c999,0xefdbbd,0xd38760,0xe6b3a2,0xf5cd82,0xdfc9af,0xe0b68a];
for(let [id,H,P,name] of frontages){
 const church=/San Giuseppe|Santa Maria|Agostino/.test(name),bar=id===438795093,cafe=id===438754556;
 const color=church?0xb5aa98:bar?0xe9aca0:cafe||id===438754545?0xd59361:id===438754589?0xb85b45:palette[id%7];
 let pts=P.slice(0,-1).map(([x,z])=>new T.Vector2(x,z));
 if(!T.ShapeUtils.isClockWise(pts))pts.reverse();
 const shape=new T.Shape(pts);
 function solid(y,h,m,bevel=0){
 let geom=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:!!bevel,bevelSegments:1,bevelSize:bevel,bevelThickness:bevel});
 geom.rotateX(Math.PI/2);part(geom,m,0,y+h,0,scene)
 }
 solid(0,H,color);solid(H,.16,0x603e30,.19);solid(H+.23,.55,0xb55d40,.12);
 let edges=pts.map((u,j)=>{
 let v=pts[(j+1)%pts.length],dx=v.x-u.x,dz=v.y-u.y,L=Math.hypot(dx,dz);
 return {x:u.x,z:u.y,L,c:dx/L,s:dz/L,near:dist(u.x+dx/2,u.y+dz/2)}
 });
 let principal=edges.filter(e=>e.L>3).sort((a,b)=>a.near-b.near)[0];
 for(let e of edges){
 const {x,z,L,c,s,near}=e;
 if(L<1)continue;
 let angle=-Math.atan2(s,c);
 // Clockwise outlines have the exterior on the left.
 function B(u,y,v,w,h,d,m,r=0){cuboid(x+c*u-s*v,y,z+s*u+c*v,w,h,d,m,angle,r)}
 B(L/2,H-.14,.13,L,.23,.35,wood);
 B(L/2,.32,.04,L,.64,.1,0x988978);
 if(church){
 if(e!==principal)continue;
 B(L/2,2,.09,2.7,4,.28,stoneTrim);B(L/2,1.87,.25,2.25,3.74,.12,wood);
 for(let [r,d,m] of [[1.82,.1,stoneTrim],[1.5,.15,0x424044],[.33,.23,stoneTrim]]){
 let rosette=part(new T.CircleGeometry(r,36),m,x+c*L/2-s*d,H*.61,z+s*L/2+c*d,scene);rosette.rotation.y=angle}
 for(let k=0;k<8;k++){let arm=part(new T.BoxGeometry(.09,3,.1),stoneTrim,x+c*L/2-s*.2,H*.61,z+s*L/2+c*.2,scene);arm.rotation.set(0,angle,k*Math.PI/8,'YXZ')}
 continue
 }
 let front=near<12||e===principal, bays=Math.max(1,Math.round(L/3.45)),pitch=L/bays;
 if(L<2.1)continue;
 let levels=Math.max(2,Math.round(H/3.55)),storey=H/levels;
 if(front){
 B(L/2,storey/2,.03,L,storey,.09,bar?0xcbbba7:0xbcae9c);
 B(L/2,storey,.12,L,.17,.25,stoneTrim);
 B(.14,H/2,.11,.09,H,.12,0x523b30);
 if(bar||id===438754545)for(let k=0;k<10;k++)for(let end of [.3,L-.3])B(end,k*.39+.2,.13,.61,.364,.26,0xd8c6ae);
 }
 for(let j=0;j<bays;j++){
 let u=pitch*(j+.5),n=id+j,shop=front&&(bar||cafe||n%3!==0)&&e===principal,blind=[green,wood,0x65665a,0x794635][id%4];
 let w=shop?Math.min(2.42,pitch-.45):1.31;
 B(u,1.46,.11,w+.28,2.92,.1,stoneTrim);B(u,1.37,.18,w,2.74,.08,wood);
 for(let side of [-1,1]){
 B(u+side*w*.24,1.56,.235,w*.435,shop?2.08:1.55,.04,shop?0x34434a:0x805038);
 B(u+side*w*.24,.27,.25,w*.43,.34,.06,0x76513c)
 }
 if(shop){
 if(n%3===0||bar||cafe){
 let signColor=bar?0x8e2536:cafe?0x344c50:0x684938;
 B(u,2.73,.315,w,.39,.13,signColor);
 B(u,2.73,.39,w-.14,.035,.025,0xeccd8c)
 }
 if(!bar&&!cafe&&n%3===1)B(u,1.3,.27,.065,2.41,.06,wood);

 B(u,2.24,.27,w,.065,.07,wood);
 for(let k=0;k<5;k++)B(u+w*(k-2)/6,.67,.27,.17,.13+.07*((n+k)%3),.05,[0xc88440,0x9b523a,0xdbc38d][k%3]);
 if((bar&&j<5)||(cafe&&j>=bays-3)||n%4===0){
 let aw=bar?0x9c303e:cafe?0xf9edce:[0x587260,0xdcad61,0xaf4934][id%3];
 B(u,2.93,.77,pitch-.12,.09,1.54,aw,.38);
 B(u,2.54,1.46,pitch-.12,.23,.06,aw);
 for(let k=-1;k<=1;k++)B(u+k*pitch*.31,2.986,.77,.038,.02,1.54,0xffe8c2,.38)
 }}
 for(let f=1;f<levels;f++){
 let y=(f+.48)*storey,balcony=front&&(f===1&&(bar||n%3===0)||n%8===0),h=balcony?storey*.84:storey*.57;
 B(u,y,.065,1.55,h+.24,.16,stoneTrim);
 B(u,y,.16,1.21,h,.08,0x344048);
 B(u,y,.21,.066,h,.04,wood);B(u,y+.19,.21,1.22,.058,.04,wood);
 B(u,y-h/2-.09,.21,1.77,.13,.47,stoneTrim);
 if(!front)continue;
 if(pitch>2.65&&id!==438754545)for(let sign of [-1,1]){
 B(u+sign*.96,y,.14,.55,h,.11,blind);
 for(let r=1;r<9;r++)B(u+sign*.96,y-h/2+r*h/9,.202,.49,.027,.02,0x302d29)
 }
 if(balcony){
 let Y=y-h/2-.05,W=bar?pitch:2.16;
 B(u,Y,.54,W,.16,1.08,stoneTrim);
 for(let k=0;k<12;k++)B(u+(k/11-.5)*W,Y+.55,1.04,.032,1,.04,metal);
 for(let Y2 of [.23,1.06])B(u,Y+Y2,1.04,W,.044,.05,metal);
 for(let q of [-1,1])B(u+q*W/2,Y+1.06,.56,.05,.05,1,metal);
 if(n%2){
 B(u,Y+.71,1.13,.87,.24,.25,0x9c492c);
 for(let k=-3;k<=3;k++){B(u+.13*k,Y+.91,1.15,.15,.19,.19,0x42633b);B(u+.13*k,Y+1+.05*Math.sin(k*4),1.22,.11,.11,.12,k%2?0xb31936:0xe65b71)}
 }}
 }
 }
 }
}
// Continuous street surface with stone edge courses
for(let k=1;k<spine.length;k++){
 let [x,z]=spine[k-1],[X,Z]=spine[k],a=Math.atan2(Z-z,X-x),L=Math.hypot(X-x,Z-z);
 cuboid((x+X)/2,.009,(z+Z)/2,L+.4,.014,11.4,0xa9a294,-a);
 for(let d of [0,-3.49,3.49,-3.08,3.08]){
 cuboid((x+X)/2-Math.sin(a)*d,d===0?.025:.051,(z+Z)/2+Math.cos(a)*d,L+.16,.033,d===0?6.86:d===3.49||d===-3.49?.22:.06,d===0?0x807d79:0xd9d3be,-a)
 }
}
for(let x of [214,224])for(let i=-4;i<=4;i++)cuboid(x,.06,143.4+i*.7,2.3,.018,.34,0xede7d7);
for(let x of [48,78,115,157,184,211,225,249,277,309,340,371,404,445,484]){
 let k=spine.findIndex(p=>p[0]>=x),[u,v]=spine[k-1],[X,Z]=spine[k];
 lamp(x,v+(Z-v)*(x-u)/(X-u)+(x%2?3.63:-3.63))
}
const detail=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial(),batches.length);
batches.forEach(([mat,color],i)=>{detail.setMatrixAt(i,mat);detail.setColorAt(i,new T.Color(color))});scene.add(detail);
