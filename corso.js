// Plan coordinates in metres, with positive z toward Piazza Orsini.
const spine=CENTERLINE;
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
// Low tiled wall between the fruit shop and Gioni.
{
 const wall=part(new T.PlaneGeometry(7.7,2.47),masonry,288.16,1.235,149.83,scene);
 wall.rotation.y=Math.PI;
 cuboid(288.16,2.52,149.97,7.76,.14,.53,0x824733);
 for(let k=0;k<48;k++)cuboid(284.4+k*.16,2.61,149.96,.122,.11,.58,0xb36a4a);
 for(const [r,m,z] of [[.98,0xb3a38b,149.76],[.78,0x56372e,149.66]]){
  cuboid(288.16,.83,z,2*r,1.66,.08,m);
  part(new T.CircleGeometry(r,28,0,Math.PI),m,288.16,1.66,z,scene).rotation.y=Math.PI;
 }
 for(let k=0;k<5;k++)cuboid(288.16,.27+k*.35,149.58,1.52,.04,.055,metal);
}
const palette=[0xe9c999,0xefdbbd,0xd38760,0xe6b3a2,0xf5cd82,0xdfc9af,0xe0b68a];
function buildFrontages(frontages){
for(let [id,H,P,name] of frontages){
 if(id===438754595)orsini();
 if(id===438743996)continue; // Dedicated Sant’Agostino model
 const church=/San Giuseppe|Santa Maria|Agostino/.test(name),bar=id===438795093,cafe=id===438754556;
 const record=blocks[id],kind=record?.[2];const color=laneSurvey[id]&&!record?finishes[laneSurvey[id][2]]:record?record[0]:church?0xb5aa98:bar?0xe4aca2:cafe?0xe0a065:id===438754545?0xc4784e:id===438754589?0xb85b45:palette[id%7];
 let pts=P.slice(0,-1).map(([x,z])=>new T.Vector2(x,z));
 if(!T.ShapeUtils.isClockWise(pts))pts.reverse();
 const shape=new T.Shape(pts);
 function solid(y,h,m,bevel=0){
 let geom=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:!!bevel,bevelSegments:1,bevelSize:bevel,bevelThickness:bevel});
 geom.rotateX(Math.PI/2);
 if(!bevel)plasterUV(geom);
 part(geom,bevel?m:limewash(m),0,y+h,0,scene)
 }
 solid(0,H,color);solid(H,.16,0x603e30,.19);roofscape(pts,H,id);
 let edges=pts.map((u,j)=>{
 let v=pts[(j+1)%pts.length],dx=v.x-u.x,dz=v.y-u.y,L=Math.hypot(dx,dz);
 return {x:u.x,z:u.y,L,c:dx/L,s:dz/L,near:dist(u.x+dx/2,u.y+dz/2)}
 });
 let principal=edges.filter(e=>e.L>3).sort((a,b)=>a.near-b.near)[0];
 const lane=laneSurvey[id];
 const sideEdge=lane&&edges.filter(e=>({S:e.c,N:-e.c,E:-e.s,W:e.s,NE:-(e.c+e.s)*.707,SW:(e.c+e.s)*.707})[lane[1]]>.8)
  .sort((a,b)=>b.L-a.L)[0];
 for(let e of edges){
 const {x,z,L,c,s,near}=e;
 if(L<1)continue;
 let angle=-Math.atan2(s,c);
 // Clockwise outlines have the exterior on the left.
 function B(u,y,v,w,h,d,m,r=0){cuboid(x+c*u-s*v,y,z+s*u+c*v,w,h,d,m,angle,r)}
 B(L/2,H-.14,.13,L,.23,.35,wood);
 B(L/2,.32,.04,L,.64,.1,0x988978);
 if(id===438754595&&s>.9&&L>10){laneFace(B,e,H,id,["Orsini","W","coral","DSG","1"]);continue}
 if(e===sideEdge){laneFace(B,e,H,id,lane);continue}
 if(lane&&!record&&L<3)continue;
 if(church){
 if(e!==principal)continue;
 B(L/2,2,.09,2.7,4,.28,stoneTrim);B(L/2,1.87,.25,2.25,3.74,.12,wood);
 if(kind==='whitechurch'||kind==='suffragio'){
 for(let side of [-1,1]){
 B(L/2+side*1.57,2,.22,.34,4.15,.42,stoneTrim);
 if(kind==='suffragio')B(L/2+side*3.1,8.48,.21,1.24,2.76,.18,0x514b42)
 }
 let arch=part(new T.RingGeometry(1.35,1.72,24,1,0,Math.PI),stoneTrim,x+c*L/2-s*.23,4,z+s*L/2+c*.23,scene);arch.rotation.y=angle;
 for(let row=0;row<5;row++)for(let col=-1.5;col<=1.5;col++)
  B(L/2+col*.51,.43+row*.7,.34,.45,.61,.09,0x683824);
 for(let side of [-1,1])for(let y of [.38,3.78,4.03])
  B(L/2+side*1.57,y,.28,.52,.18,.57,stoneTrim);
 if(kind==='whitechurch'){
  B(L/2,4.13,.25,3.89,.23,.55,stoneTrim);
  B(L/2,5.51,.32,.52,.58,.34,stoneTrim);
 }
 if(kind==='suffragio'){let med=part(new T.CircleGeometry(1,24),0xaa8060,x+c*L/2-s*.15,7.3,z+s*L/2+c*.15,scene);med.rotation.y=angle;med.scale.y=1.3}
 continue
 }
 for(let [r,d,m] of [[1.82,.1,stoneTrim],[1.5,.15,0x424044],[.33,.23,stoneTrim]]){
 let rosette=part(new T.CircleGeometry(r,36),m,x+c*L/2-s*d,H*.61,z+s*L/2+c*d,scene);rosette.rotation.y=angle}
 for(let k=0;k<8;k++){let arm=part(new T.BoxGeometry(.09,3,.1),stoneTrim,x+c*L/2-s*.2,H*.61,z+s*L/2+c*.2,scene);arm.rotation.set(0,angle,k*Math.PI/8,'YXZ')}
 continue
 }
 const known=record&&e===principal;let front=near<12||e===principal, bays=Math.max(1,Math.round(L/(2.95+.29*(id%5)))),pitch=L/bays;
 if(L<2.1)continue;
 if(known){
 bays=record[1].split('|').length;pitch=L/bays;
 if(kind==='cafe'){bays=7;pitch=L/bays}
 if(id===438795098||id===438795101||kind==='palace'||kind==='stonebase'||kind==='antiques'||kind==='weathered'){
 let height=kind==='stonebase'||id===438795101?3.55:H-.18,width=kind==='antiques'?L*.8:L;
 let wall=new T.PlaneGeometry(width,height),uv=wall.attributes.uv;
 for(let q=0;q<4;q++)uv.setXY(q,uv.getX(q)*width/5.4,uv.getY(q)*height/5.4);
 part(wall,masonry,x+c*width/2-s*.094,height/2,z+s*width/2+c*.094,scene).rotation.y=angle
 }
 }
 let levels=Math.max(2,Math.round(H/3.55)),storey=H/levels;
 const profile=known?survey2011[id]:undefined;
 if(front){
 B(L/2,storey/2,.03,L,storey,.09,profile?.[3]??(bar?0xcbbba7:0xbcae9c));
 B(L/2,storey,.12,L,.17,.25,stoneTrim);
 B(.14,H/2,.11,.09,H,.12,0x523b30);
 if(bar||id===438754545)for(let k=0;k<10;k++)for(let end of [.3,L-.3])B(end,k*.39+.2,.13,.61,.364,.26,0xd8c6ae);
 }
 for(let j=0;j<bays;j++){
 let u=pitch*(j+.5),n=id+j,parcel=Math.floor(j/(2+id%3)),style=(id*7+parcel*5)%11;
 let shop=!lane&&e===principal&&(bar&&j<5||cafe&&j>=bays-2||!bar&&!cafe&&style%4!==0&&j%4!==2&&n%5!==1);
 let blind=[green,wood,0x64695e,0x75463a,0x434b54][style%5];
 function panel(y,d,w,h,map){
 let o=part(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}),x+c*u-s*d,y,z+s*u+c*d,scene);
 o.rotation.y=angle
 }
 if(!record&&front&&L>10){
 let tint=[0xe8c69f,0xe3aa7b,0xf2dba9,0xc98d72,0xf1dfc7][style%5];
 if(!bar&&!cafe&&id!==438754545&&id!==438754589){
 if(style===4||style===7){
 let geo=new T.PlaneGeometry(pitch,H-.24);let uv=geo.attributes.uv;
 for(let k=0;k<4;k++)uv.setXY(k,(uv.getX(k)*pitch+u)/5.4,uv.getY(k)*H/5.4);
 part(geo,masonry,x+c*u-s*.025,H/2,z+s*u+c*.025,scene).rotation.y=angle
 }else B(u,H/2,.016,pitch,H-.28,.022,tint)
 }
 if(j>0&&j%(2+id%3)===0)B(u-pitch/2,H/2,.135,.105,H,.125,0x654b3f)
 }
 let slot=c>0?j:bays-1-j,word=known&&record[1].split('|')[slot];
 if(known)shop=!!word||(bar&&j<3)||(cafe&&j>=bays-2)||kind==='rieti'||kind==='etruria'||kind==='hardware'&&slot<=2||kind==='antiques'&&slot===1;
 const carriage=known&&kind==='gateway'&&slot===1;
 const palazzo=known&&kind==='palace';
 let w=shop?Math.min(1.95+style%3*.28,pitch-.38):Math.min(1.25+.19*(n%3),pitch-.24);
 let top=Math.min(storey-.13,2.65+.14*(style%4));
 if(word==='Trattoria'){w=1.65;top=2.92}
 if(carriage){w=pitch-.56;top=3.45}
 const opening=profile?.[0][slot];
 if(profile)blind=profile[2];
 const edicola=known&&kind==='news';
 if(edicola){
  // Western end of the row is next to the bank. Distances along the wall in metres.
  u=[7.31,4.64,.98][slot];
  const trim=0xddd0b6,frame=0x383232;
  if(slot===2){
   B(L/2,1.75,.096,L,3.5,.034,color);
   B(L/2,3.5,.18,L,.2,.16,color);
   for(const [r,m,d] of [[.85,trim,.18],[.68,0x56352c,.22]]){
    B(u,.88,d,2*r,1.76,.06,m);
    part(new T.CircleGeometry(r,32,0,Math.PI),m,x+c*u-s*d,1.76,z+s*u+c*d,scene).rotation.y=angle;
   }
   for(const side of [-1,1]){
    for(let k=0;k<3;k++)B(u+side*.33,.32+k*.56,.263,.53,.46,.05,0x684137);
    B(u+side*.09,1,.31,.05,.14,.05,0xba9250);
   }
   B(u,2.58,.22,.21,.23,.17,trim);
   for(const [r,m,d] of [[.26,trim,.17],[.21,frame,.21]]){
    const eye=part(new T.CircleGeometry(r,28),m,x+c*u-s*d,3.01,z+s*u+c*d,scene);
    eye.scale.x=.7;eye.rotation.y=angle;
   }
   u=2.58;
   panel(2.42,.26,1.64,.44,lettering('IL TEMPO','#ae192e','#fff',3.73));
   panel(2.14,.26,1.64,.13,lettering('IL QUOTIDIANO INDIPENDENTE','#ae192e','#fff',12.6));
   B(u,1.06,.29,.49,.95,.32,0xa62924);
   B(u,1.52,.29,.54,.08,.39,0xbb342a);
   B(u,1.34,.46,.35,.055,.03,frame);
   B(u,1.14,.46,.23,.12,.02,trim);
   u=1.99;panel(1.95,.26,.23,.18,lettering('86','#ded2b7','#352d25',1.28));
   u=.98;
  }else{
   const news=slot===0,W=news?1.94:2.29,Y=news?1.54:1.39,h=news?1.38:2.78;
   B(u,Y,.19,W,h,.15,frame);
   panel(Y,.27,W-.12,h-.14,shopTextures[news?6:1]);
   B(u,Y,.29,.065,h,.06,frame);
   B(u,Y-h/2,.27,W+.1,.09,.32,frame);
   if(news){
    for(const side of [-1,1]){
     const a=u+side*.35;
     B(a,.45,.65,.59,.9,.09,0xb7a052);
     B(a,.05,.65,.63,.08,.43,frame);
     u=a;
     panel(.77,.71,.55,.13,lettering(side<0?'Il Messaggero':'IL TEMPO','#fff1b1','#452735',4.23));
     for(let k=0;k<7;k++)B(a,.18+k*.075,.71,.38+.082*Math.cos(k),.035,.02,k%3?frame:0x9b2622);
     u-=side*.35;
    }
   }
   // Evergreen trim below the two fascia boards.
   for(let k=0;k<19;k++){
    const a=u+(k-9)*W/18,y=Y+h/2+.11+.035*Math.sin(k*4);
    B(a,y,.32,.16,.18,.18,k%2?0x224c32:0x365a30);
    if(k%3===1)B(a,y,.43,.09,.1,.09,k%2?0xb92427:0xf4cb76);
   }
  }
 }else if(opening==='S'||opening==='B'){
  const W=Math.min(pitch-.32,2.56);
  B(u,1.4,.15,W+.24,2.8,.18,stoneTrim);
  B(u,1.34,.26,W,2.68,.09,opening==='S'?0x888d90:0x684937);
  for(let k=1;k<22;k++)B(u,k*.12,.32,W,.018,.024,opening==='S'?0x505456:0x42322b);
  B(u,.13,.35,.29,.05,.06,metal);
 }else if(opening==='H'||opening==='F'){
  const R=Math.min(.76,pitch*.38),Y=opening==='H'?1.93:2.06;
  for(const [r,m,d] of [[R+.15,0x9c9587,.18],[R,0x383432,.23]]){
   const cap=part(new T.CircleGeometry(r,24,0,Math.PI),m,x+c*u-s*d,Y,z+s*u+c*d,scene);
   cap.rotation.y=angle;
   B(u,Y-(opening==='H'?.09:Y/2),d,r*2,opening==='H'?.19:Y,.065,m);
  }
  for(let k=-4;k<=4;k++){
   const a=k*.31,b=u+Math.sin(a)*R/2;
   part(new T.BoxGeometry(.032,R,.036),0x928478,x+c*b-s*.29,Y+Math.cos(a)*R/2,z+s*b+c*.29,scene).rotation.set(0,angle,-a,'YXZ');
  }
  if(opening==='F')for(let k=-3;k<=3;k++)B(u+k*R/4,1,.31,.033,2,.03,metal);
 }else if(shop&&word!=='Trattoria'){
 B(u,top/2,.11,w+.26,top,.18,stoneTrim);
 let display=bar&&j<3?1:cafe?5:(style+3*j)%6;
 if(known){
  display=word==='PIZZERIA'||word==='ALIMENTARI'||word==='FRUTTERIA'?0:
   word==='PROFUMERIA'||word==='FARMACIA'||word==='ANTIQUARIATO MOBILI'||word==='BAR'?1:
   word==='Il Messaggero'||word==='GIONI'?4:word==='PESCHERIA'||word==='Sapore di Mare'||kind==='etruria'?5:3;
  if(word==='BAR TABACCHI'||word==='BAR LA LANTERNA'||bar&&j<3)display=1;
 }
 if(word==='Il Messaggero')display=6;
 if(word==='FRUTTERIA')display=7;
 if(word==='Maria Sport'||word==='BIANCHERIA'||word==='Sì Moda')display=2;
 if(kind==='hardware')display=slot<3?9:slot===5?8:10;
 if(word==='FERRAMENTA')display=9;
 if(word==='GIONI'||word==='CENTRO STAMPA & SERVIZI')display=11;
 if(word==='ACCONCIATORE')display=12;
 if(word==='Sapore di Mare'||word==='RISTORANTE'||word==='PESCHERIA'||word==='BAR LA LANTERNA'||word==='ARTE')display=10;
 panel(top/2-.06,.215,w,top-.12,shopTextures[display]);
 if(!(kind==='hardware'&&slot===1)&&kind!=='rieti')shopfront(B,u,x,z,c,s,angle,w,top);
 B(u,.1,.25,w+.3,.17,.48,0xb7aa97);
 let canopy=known?(word==='GIOCHI'||bar&&j<3||cafe&&slot>=5||kind==='grocer'&&slot>=3||kind==='sisal'||word==='BAR'||word==='BAR TABACCHI'||word==='BAR LA LANTERNA'||word==='FARMACIA'||kind==='antiques'&&slot===1):style===1||style===6||style===9;
 if(canopy){
 if(!known&&style===6)B(u,2.68,.37,w,.24,.065,0xe3c583);
 let aw=kind==="antiques"?0x847f79:word==='FARMACIA'?0x137969:kind==='antiques'?0x88868b:known&&!bar&&!cafe?0xe5d6bd:bar?0x9c303e:cafe?0xf9edce:[0x587260,0xdcad61,0xaf4934][style%3];
 let depth=word==='ACCONCIATORE'?1.43:word==='BAR TABACCHI'?1:kind==='sisal'||word==='GIOCHI'||id===438769217?1:bar?1.49:cafe?(j===0?1.04:1.32):1.04+.14*(style%3);
 B(u,2.88,depth/2+.18,pitch-.12,.09,depth+.13,aw,.38);
 B(u,2.81-depth*.19,depth+.16,pitch-.12,.23,.06,aw);
 if(word==='FARMACIA'||bar){
  B(u,2.81-depth*.19,depth+.2,pitch-.14,.035,.04,0xf5dfc1);
 }else if(id===438769217){
  const stripe=(pitch-.12)/15;
  for(let k=-7;k<=7;k+=2){
   B(u+k*stripe,2.936,depth/2+.18,stripe,.016,depth+.13,0xc89283,.38);
   B(u+k*stripe,2.81-depth*.19,depth+.2,stripe,.23,.022,0xc89283);
  }
 }else if(word==='BAR LA LANTERNA'){
  panel(2.81-depth*.19,depth+.2,pitch-.18,.22,lettering(word,'#efe4ce','#4b3027',(pitch-.18)/.22));
 }else for(let k=-2;k<=2;k++)B(u+k*pitch*.19,2.94,depth/2+.18,style===6?.21:.03,.018,depth+.13,0xffe8c2,.38);
 }else B(u,top,.18,w+.38,.16,.51,0x8e7358);
 if((bar&&j===0)||(cafe&&j===bays-1)){
 let sign=bar?enamel('BAR','#822632'):tobacco;
 B(u,bar?3.74:4.18,.81,.079,.08,1.66,metal);
 let board=part(new T.PlaneGeometry(bar?1.12:.59,bar?.61:1.14),new T.MeshBasicMaterial({map:sign,side:T.DoubleSide}),x+c*u-s*1.03,bar?3.4:3.58,z+s*u+c*1.03,scene);board.rotation.y=angle+Math.PI/2;
 let back=board.clone();back.rotation.y+=Math.PI;back.material=board.material;back.position.x-=c*.01;back.position.z-=s*.01;scene.add(back);board.material.side=T.FrontSide;
 }
 }else if(!carriage&&(opening&&opening!=="."?opening==="G":palazzo?slot!==2:j%3===1&&bays>2)){
 B(u,1.72,.1,1.52,1.79,.16,stoneTrim);B(u,1.72,.2,1.28,1.54,.06,0x384347);
 if(!palazzo)for(let r=-3;r<=3;r++)B(u+r*.18,1.72,.27,.031,1.58,.04,metal);
 if(palazzo){
  for(let side of [-1,1])for(let k=-2;k<=2;k++){
   const a=u+k*.25;
   part(new T.BoxGeometry(.033,1.56-Math.abs(k)*.35,.035),metal,x+c*a-s*.31,1.72,z+s*a+c*.31,scene).rotation.set(0,angle,side*.67,'YXZ');
  }
  B(u,.29,.15,.87,.41,.13,0x423e38);
 }
 B(u,.89,.23,1.69,.13,.43,stoneTrim)
 }else{
 let arched=opening&&opening!=="."?opening==="A":front&&pitch>2.6&&(kind==="arch"||kind==="gateway"&&slot===1||n%2===0);
 let y=arched?top-w/2:top-.12;
 B(u,y/2,.115,w+.28,y,.17,stoneTrim);B(u,y/2,.205,w,y,.085,wood);
 if(arched){
 for(let [rad,m,d] of [[w/2+.14,stoneTrim,.19],[w/2,wood,.24]]){
 let arch=part(new T.CircleGeometry(rad,26,0,Math.PI),m,x+c*u-s*d,y,z+s*u+c*d,scene);arch.rotation.y=angle}
 }
 if(word==='Trattoria'){
  for(let side of [-1,1]){
   B(u+side*.4,y/2,.27,.76,y,.08,0x874624);
   for(let k=0;k<3;k++)B(u+side*.4,.35+.69*k,.32,.6,.54,.07,0x69391f);
   B(u+side*.1,1.05,.38,.07,.18,.09,0xb7884f);
  }
  part(new T.CircleGeometry(.71,28,0,Math.PI),0x241e1a,x+c*u-s*.31,y,z+s*u+c*.31,scene).rotation.y=angle;
  B(u,y+.33,.34,.09,.72,.07,wood);
 }else if(carriage){
  // Double timber leaves with a planked arch and two iron ring pulls.
  for(let k=0;k<16;k++){
   const a=w*((k+.5)/16-.5),h=y+Math.sqrt(w*w/4-(Math.abs(a)+w/32)**2);
   B(u+a,h/2,.27,w/16-.009,h,.045,[0x61412c,0x714832,0x583726,0x69402c][k%4]);
  }
  B(u,y,.32,w,.12,.08,0x483021);
  B(u,y/2,.32,.08,y,.08,0x483021);
  for(let side of [-1,1]){
   for(let dy of [.24,y-.24]){
    B(u+side*w*.36,dy,.35,w*.26,.067,.042,metal);
    B(u+side*w*.47,dy,.35,.065,.26,.045,metal);
   }
   const a=u+side*.17;
   part(new T.TorusGeometry(.076,.015,8,18),0x99713e,x+c*a-s*.38,1.05,z+s*a+c*.38,scene).rotation.y=angle;
  }
  B(u,top+.035,.24,.27,.31,.25,stoneTrim);
 }else
 for(let side of [-1,1]){
 for(let r=0;r<3;r++)B(u+side*w*.24,y*(r+.5)/3,.263,w*.39,y*.26,.036,[0x724131,0x455448,0x89553a][style%3]);
 B(u+.09*side,1.06,.31,.06,.12,.07,0xd3a354)
 }
 B(u,.06,.36,w+.32,.1,.55,stoneTrim)
 }
 if(known&&kind==='rieti'&&!j){
  for(let r=0;r<Math.floor((H-4.42)/.19);r++)
   B(L/2,4.42+r*.19,.018,L,.016,.018,0xd18c6f);
 }
 if(known&&kind==='wine'&&slot>=3){
  for(let side of [-1,1])for(let q=0;q<6;q++)
   B(u+side*(pitch*.5-.16),.25+q*.5,.16,.31,.48,.21,0xc8bfab);
 }
 if(front)streetTrim(B,u,pitch,storey,H,n,j,shop);
 if(known)historicBay(B,x,z,c,s,angle,u,slot,bays,pitch,id,record);
 junctionDetail(B,x,z,c,s,angle,u,j,bays,pitch,id,e===principal);
 for(let f=1;f<levels;f++){
 let y=(f+.44+.035*(style%3))*storey,balcony=front&&(f===1&&(bar||j===Math.floor(bays/2)&&style!==4)||style===3&&j%2===1),h=balcony?storey*.8:storey*(.43+.06*(style%4));
 if(edicola){
  if(slot===2)continue;
  balcony=false;y=4.26;h=1.27;
 }
 if(profile){
  balcony=(f===1||id===438754588)&&profile[1].includes(String(slot));
  h=balcony?storey*.75:Math.min(1.7,storey*.49);
  y=balcony?storey+.19+h/2:(f+.46)*storey;
 }
 if(palazzo){balcony=f===1&&(slot===1||slot===4);h=balcony?storey*.8:1.75;y=balcony?storey+.18+h/2:(f+.45)*storey}
 B(u,y,.065,1.55,h+.24,.16,stoneTrim);
 B(u,y,.16,1.21,h,.08,[0x344048,0x5b6971,0x344146,0x807d72][(n+f)%4]);
 B(u,y,.21,.066,h,.04,wood);B(u,y+.19,.21,1.22,.058,.04,wood);
 B(u,y-h/2-.09,.21,1.77,.13,.47,stoneTrim);
 if(front&&!edicola)glazing(B,u,y,h,n+f,balcony);
 if(edicola){
  for(let k=-2;k<=2;k++)B(u+k*.22,y,.27,.034,h,.04,metal);
  for(let k=-1;k<=1;k++)B(u,y+k*.34,.27,1.22,.034,.04,metal);
  continue;
 }
 if(!front)continue;
 if(id===438795103||id===438795102){
  B(u,y-h/2+.62,.49,1.46,.06,.06,metal);
  for(let k=-5;k<=5;k++)B(u+.135*k,y-h/2+.29,.49,.027,.69,.038,metal);
  continue;
 }
 if((n+f)%5===0){
 B(u,y,.263,1.22,h,.075,blind);
 for(let r=1;r<12;r++)B(u,y-h/2+r*h/12,.309,1.17,.029,.02,0x302d29);
 B(u,y,.33,.06,h,.04,wood)
 }else if(pitch>2.65&&id!==438754545&&style%3!==0)for(let sign of [-1,1]){
 B(u+sign*.96,y,.14,.55,h,.11,blind);
 for(let r=1;r<9;r++)B(u+sign*.96,y-h/2+r*h/9,.202,.49,.027,.02,0x302d29)
 }
 if(!balcony&&style%3===0){
 B(u,y+h/2+.23,.2,1.85,.13,.45,stoneTrim);
 if(n%2)for(let r=-4;r<=4;r++)B(u+r*.16,y-h/2+.28,.5,.028,.7,.035,metal);
 if(n%2)B(u,y-h/2+.63,.5,1.44,.05,.05,metal)
 }
 // December 2011: grilled openings and a projecting stone balustrade.
 if(palazzo&&f===1&&(slot===1||slot===4)){
  const Y=storey+.08,W=Math.min(pitch,2.77);
  B(u,Y,.74,W,.22,1.48,stoneTrim);
  B(u,Y+.2,1.32,W,.15,.28,0xb6a48c);
  B(u,Y+1.06,1.32,W,.14,.31,stoneTrim);
  for(let k=0;k<10;k++){
   let a=u+W*((k+.5)/10-.5);
   for(let [r1,r2,dy,h] of [[.078,.115,.35,.17],[.065,.115,.61,.35],[.112,.065,.88,.2]]){
    part(new T.CylinderGeometry(r1,r2,h,8),stoneTrim,x+c*a-s*1.32,Y+dy,z+s*a+c*1.32,scene)
   }
  }
  for(let side of [-1,1]){
   B(u+side*W*.33,Y-.26,.56,.27,.39,.95,0xb6a48c);
   B(u+side*W*.33,Y-.53,.38,.22,.21,.56,stoneTrim);
   B(u+side*W*.48,Y+.59,1.32,.19,1,.28,stoneTrim);
  }
  for(let end of [u-W/2+.08,u+W/2-.08]){
  B(end,Y+1.06,.74,.24,.14,1.38,stoneTrim);
  for(let k=0;k<4;k++)B(end,Y+.56,.38+k*.26,.14,.98,.14,stoneTrim);
  }
  continue;
 }
 if(balcony&&!(kind==="credit"&&f===1)){
 let Y=y-h/2-.05,W=bar||id===438982514||id===438772570?pitch:Math.min(2.16,pitch-.12);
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
}
// The 2008 intersection view shows pavement seating and parasols by the bar.
function terrace(x,z){
 let canopy=part(new T.ConeGeometry(1.09,.44,8),new T.MeshStandardMaterial({color:0xfff4db,side:T.DoubleSide}),x,2.52,z,scene);
 part(new T.CylinderGeometry(1.09,1.09,.14,8,1,true),new T.MeshStandardMaterial({color:0xf9eccc,side:T.DoubleSide}),x,2.24,z,scene);
 cuboid(x,1.36,z,.052,2.72,.052,wood);
 part(new T.CylinderGeometry(.42,.42,.074,18),stoneTrim,x,.78,z,scene);
 for(let side of [-1,1]){
 let a=x+side*.68;
 cuboid(a,.46,z,.42,.055,.44,0x71412e);
 for(let k of [-.16,.16]){
 cuboid(a+side*.17,.46,z+k,.035,.92,.035,metal);
 cuboid(a-side*.17,.24,z+k,.035,.48,.035,metal)
 }
 cuboid(a+side*.17,.83,z,.045,.15,.42,0x71412e)
 }
}
terrace(227.55,139.76);terrace(230.12,139.79);
for(let [x,z] of [[211,146.52],[213,146.52],[157,146.1],[254,147.85],[278,148.38],[52,149.33],[99,139.42],[309,140.93]]){
 part(new T.CylinderGeometry(.34,.22,.53,12),0xa95939,x,.31,z,scene);
 part(new T.CylinderGeometry(.38,.38,.09,12),0xc87648,x,.56,z,scene);
 for(let i=0;i<5;i++){
 let ang=i*2.52;
 let leaf=part(new T.IcosahedronGeometry(.26,0),[0x47582a,0x64783f,0x344c31][i%3],x+.16*Math.cos(ang),.84+i*.085,z+.16*Math.sin(ang),scene);
 leaf.scale.y=1.65
 }}
cuboid(214.12,3.54,146.69,.06,.085,.98,metal);
cuboid(214.12,3.03,146.32,.15,.9,.29,0x126543);
cuboid(214.12,3.03,146.32,.15,.29,.9,0x126543);
for(let x of [214.035,214.205]){
 cuboid(x,3.03,146.32,.025,.79,.18,0x42c66f);
 cuboid(x,3.03,146.32,.025,.18,.79,0x42c66f)
}
// Dark volcanic setts at 12.5 cm pitch. Keep one world-space pattern through junctions.
const setts=paint(1024,(c,n)=>{
 let state=721;
 const rand=()=>((state=state*16807%2147483647)/2147483647);
 c.fillStyle='#484541';c.fillRect(0,0,n,n);
 for(let j=0;j<32;j++)for(let i=0;i<32;i++){
  const x=i*32+(j%2)*16,y=j*32,v=85+Math.floor(rand()*54);
  const pts=[[3,2],[28,2],[31,6],[30,27],[26,30],[5,30],[1,26],[1,6]].map(([u,w])=>[u+rand()*2-1,w+rand()*2-1]);
  for(let offset of x>n-32?[x,x-n]:[x]){
   c.save();c.translate(offset,y);
   c.beginPath();for(let point of pts)c.lineTo(...point);c.closePath();
   c.fillStyle='rgb('+v+','+(v+1)+','+(v+4)+')';c.fill();
   c.clip();c.lineWidth=3;c.strokeStyle='#22202455';c.stroke();
   c.fillStyle='#fff5db35';c.fillRect(2,2,28,2);
   for(let q=0;q<80;q++){c.fillStyle=q%2?'#ffffff1c':'#201c1733';c.fillRect(rand()*32,rand()*32,2,2)}
   c.restore();
  }
 }
});
setts.wrapS=setts.wrapT=T.RepeatWrapping;
const pavement=new T.MeshStandardMaterial({map:setts,bumpMap:setts,bumpScale:.035,roughness:.88});
{
 const pos=[],uv=[],indices=[];
 for(const [x,z,end] of ROADRUNS){
  const k=pos.length/3;
  for(const [u,v] of [[x,z],[x,z+1],[end,z+1],[end,z]]){
   pos.push(u,.029,v);uv.push(u/4,-v/4);
  }
  indices.push(k,k+1,k+2,k,k+2,k+3);
 }
 const mesh=new T.BufferGeometry();
 mesh.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 mesh.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 mesh.setIndex(indices);mesh.computeVertexNormals();scene.add(new T.Mesh(mesh,pavement));
}
// Continuous street surface with stone edge courses
for(let k=1;k<spine.length;k++){
 let [x,z]=spine[k-1],[X,Z]=spine[k],a=Math.atan2(Z-z,X-x),L=Math.hypot(X-x,Z-z);
 cuboid((x+X)/2,.009,(z+Z)/2,L+.4,.014,11.4,0xa9a294,-a);
 let strip=new T.PlaneGeometry(L+.1,6.86),uv=strip.attributes.uv;
 for(let i=0;i<4;i++){
  let u=(uv.getX(i)-.5)*(L+.1),v=(.5-uv.getY(i))*6.86;
  uv.setXY(i,((x+X)/2+u*Math.cos(a)-v*Math.sin(a))/4,-((z+Z)/2+u*Math.sin(a)+v*Math.cos(a))/4);
 }
 part(strip,pavement,(x+X)/2,.046,(z+Z)/2,scene).rotation.set(-Math.PI/2,-a,0,'YXZ');
 for(let d of [0,-3.49,3.49,-3.08,3.08]){
 cuboid((x+X)/2-Math.sin(a)*d,d===0?.025:.051,(z+Z)/2+Math.cos(a)*d,L+.16,.033,d===0?6.86:d===3.49||d===-3.49?.22:.06,d===0?0x807d79:0xd9d3be,-a)
 }
}
for(let x of [214,224])for(let i=-4;i<=4;i++)cuboid(x,.06,143.4+i*.7,2.3,.018,.34,0xede7d7);
for(let x of [48,78,115,157,180,211,225,249,277,309,340,371,404,445,484]){
 let k=spine.findIndex(p=>p[0]>=x),[u,v]=spine[k-1],[X,Z]=spine[k];
 lamp(x,v+(Z-v)*(x-u)/(X-u)+(x%2?3.63:-3.63))
}
const detail=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial(),batches.length);
batches.forEach(([mat,color],i)=>{detail.setMatrixAt(i,mat);detail.setColorAt(i,new T.Color(color))});scene.add(detail);
