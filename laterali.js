// Keyed to Laterali.csv. Bay order follows increasing x or z.
// G grille, D timber door, A arch, F grilled arch, S/B roller, M salon,
// E beauty shop, P pharmacy, V games room. L08 has the butcher at the corner.
const laneSurvey=LANE_DATA;
const finishes={brick:0xbd7655,stone:0xb4a48b,white:0xeee7d9,sand:0xd9bf99,coral:0xd98968,
 peach:0xe6b69b,gold:0xe3b469,grey:0xc2bdb2};
function laneFace(B,e,H,id,record){
 const [ref,dir,tone,pattern,balconies]=record;
 const {L,x,z,c,s}=e,angle=-Math.atan2(s,c),pitch=L/pattern.length;
 const floor=H/Math.max(2,Math.round(H/3.5)),trim=0xb6ab99;
 function place(geo,mat,u,y,d){
  const obj=part(geo,mat,x+c*u-s*d,y,z+s*u+c*d,scene);
  obj.rotation.y=angle;return obj
 }
 function board(u,y,d,w,h,text,bg,fg){
  place(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:lettering(text,bg,fg,w/h)}),u,y,d);
 }
 if(ref==="Orsini"){
  board(L-.99,3.54,.20,1.56,.49,"PIAZZA ORSINI","#ded7c3","#54493b");
  board(pitch/2,3.08,.24,3.24,.51,"Taverna dei Baccari","#552d20","#ffdfa1");
 }
 function pot(u,y,d){
  place(new T.CylinderGeometry(.16,.11,.25,8),0x9c5037,u,y+.13,d);
  place(new T.IcosahedronGeometry(.2,1),0x415633,u,y+.38,d);
  for(let k=-1;k<=1;k++)B(u+k*.12,y+.53,d,.092,.1,.11,k?0xc9283d:0xf65e74);
 }
 function grille(u,y,w,h,d,tint=metal){
  for(let r=-3;r<=3;r++)B(u+w*r/8,y,d,.028,h,.032,tint);
  for(let r=-2;r<=2;r++)B(u,y+r*h/5,d,w,.03,.035,tint);
 }
 if(tone==='stone'){
  const geo=new T.PlaneGeometry(L,H),uv=geo.attributes.uv;
  for(let i=0;i<4;i++)uv.setXY(i,uv.getX(i)*L/4,uv.getY(i)*H/4);
  place(geo,masonry,L/2,H/2,.095);
 }else{
  B(L/2,H/2,.05,L,H,.045,finishes[tone]);
  B(L/2,.47,.093,L,.94,.045,tone==='coral'?0x998e84:0xb3a99b);
 }
 if(tone==='brick')for(let k=1;k<H/.21;k++)B(L/2,k*.21,.086,L,.016,.018,0xefbc94);
 if(ref==='L39'&&dir==='N'){
  const geo=new T.PlaneGeometry(L,1.55),uv=geo.attributes.uv;
  for(let k=0;k<4;k++)uv.setXY(k,uv.getX(k)*L/4,uv.getY(k)*.4);
  place(geo,masonry,L/2,.775,.124);
 }
 B(.13,H/2,.17,.085,H,.09,0x684f41);
 for(let i=0;i<pattern.length;i++){
  const u=(c+s<0?pattern.length-i-.5:i+.5)*pitch;
  streetTrim(B,u,pitch,floor,H,id+i,i,false);
  const code=pattern[i],butcher=ref==='L08'&&code==='M',salon=ref==='L03'&&code==='M';
  const w=Math.min(pitch-.47,'SBMPV'.includes(code)?2.27:code==='G'?1.04:1.43);
  const arch='AFM'.includes(code)&&!butcher;
  const y=code==='G'?1.53:0,h=code==='G'?1.13:arch?2.8-w/2:2.62;
  const base=y||h/2;
  B(u,base,.15,w+.26,h+.19,.14,trim);
  B(u,base,.235,w,h,.066,code==='D'||code==='A'?0x593724:0x353c3e);
  if(arch)for(const [r,m,d] of [[w/2+.13,trim,.218],[w/2,0x332c28,.255]])
   place(new T.CircleGeometry(r,24,0,Math.PI),m,u,h,d);
  if('GF'.includes(code))grille(u,base,w,h,.32,ref==='L40'?0x23614c:metal);
  if('AD'.includes(code)&&!(ref==='L16'&&i<3)){
   for(let side of [-1,1]){
    for(let k=0;k<3;k++)B(u+side*w*.24,h*(k+.5)/3,.286,w*.4,h*.26,.044,0x754933);
    B(u+side*.1,1.04,.34,.06,.12,.07,0xce995a);
   }
   if(arch)for(let k=-3;k<=3;k++){
    const a=k*.41;
    place(new T.BoxGeometry(.029,w*.48,.035),metal,u+Math.sin(a)*w*.24,h+Math.cos(a)*w*.24,.3).rotation.set(0,angle,-a,'YXZ');
   }
  }
  if(salon||'SB'.includes(code)){
   B(u,h/2,.29,w,h,.06,ref==='L33'?0x396047:code==='B'?0x864939:0x818583);
   for(let k=.14;k<h;k+=.14)B(u,k,.33,w,.016,.024,0x484441);
   if(salon)pot(u-w*.55,0,.49);
  }
  if(ref==='L16'&&i<3){place(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:shopTextures[2]}),u,h/2,.31);grille(u,base,w,h,.36)}
  if(butcher||'EPV'.includes(code)){
   place(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:shopTextures[code==='P'?1:10]}),u,h/2,.31);
   if(code==='E'){
    place(new T.SphereGeometry(1,20,10,0,Math.PI*2,0,Math.PI/2),0xe796ae,u,2.52,.25).scale.set(1.13,.77,1.02);
    board(u,2.53,1.29,1.98,.25,'Estetica Arianna','#edabb9','#863546');
    board(u-pitch,3.09,.35,Math.min(pitch,2.86),.47,'Estetica Arianna','#d5aa76','#802d23');
    pot(u-1,0,.53);pot(u+1,0,.53);
   }else if(code==='P'){
    B(u,2.73,.63,w+.19,.085,.99,0xf6eacf,.26);
    if(pattern[i+1]==='P'){
     board(u-pitch/2,3.28,.41,pitch+w,.61,'FARMACIA','#eeebdc','#175744');
     B(u+w/2,3.6,.64,.12,.75,.22,0x108342);
     B(u+w/2,3.6,.64,.12,.22,.75,0x108342);
    }
   }else board(u,2.94,.37,w,.39,butcher?'MACELLERIA':'Punto Match','#fff4de',butcher?'#423632':'#883635');
  }
  if(ref==='L16'&&i===1){
   board(u,2.81,.36,2.1,.42,'De Silvestri','#795238','#f7eed9');
   pot(u+.98,0,.57);
  }
  if(salon&&i===0){
   B(u,3.92,.8,.08,.08,1.56,metal);
   B(u,3.46,1.08,.085,1.02,.92,metal);
   for(let side of [-1,1])for(let [title,Y] of [['COIFFEUR',3.65],['MARISA',3.24]]){
    const map=lettering(title,'#f1bf31','#8b281d',2.1);
    place(new T.PlaneGeometry(.86,.41),new T.MeshBasicMaterial({map}),u+side*.05,Y,1.08).rotation.y+=side*Math.PI/2;
   }
  }
  for(let level=1;level*floor<H-.1;level++){
   const balcony=level===1&&balconies.includes(String(i)),Y=level*floor;
   const wh=balcony?2.22:1.54,cy=Y+(balcony?1.27:1.48);
   B(u,cy,.16,1.42,wh+.19,.14,trim);
   B(u,cy,.25,1.19,wh,.06,0x394244);
   B(u,cy,.3,.065,wh,.045,0x604231);
   B(u,cy-wh/2,.32,1.45,.09,.38,trim);
   glazing(B,u,cy,wh,id+i+level,balcony);
   if(pitch>2.54&&tone!=='stone')for(let side of [-1,1]){
    const a=u+side*.92,tint=['L04','L26','L35','L40'].includes(ref)?0x355d49:ref==='L22'?0x617784:0x67493b;
    B(a,cy,.19,.53,wh,.09,tint);
    for(let k=-4;k<=4;k++)B(a,cy+k*wh/10,.25,.49,.026,.03,metal);
   }
   if(balcony){
    const span=['L19','L27','L35','L38'].includes(ref)?pitch:Math.min(2.42,pitch-.1);
    B(u,Y,.5,span,.15,1,trim);
    B(u,Y+1,.97,span,.064,.06,metal);
    for(let k=0;k<12;k++)B(u+span*(k/11-.5),Y+.51,.97,.027,.99,.032,metal);
    for(let side of [-1,1])B(u+side*span/2,Y+1,.57,.047,.05,.84,metal);
    if(['L01','L04','L28','L29','L38'].includes(ref))pot(u+.43,Y+.1,.72);
   }
  }
 }
}
