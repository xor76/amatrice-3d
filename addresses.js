// West to east within each footprint. Blank bays are intentionally unlettered.
// Entries specify plaster, bay sequence, and optional façade type.
const blocks={
438772705:[0xe48473,'|||||','theatre'],
438772568:[0xe6d6ba,'|'],438772570:[0xe0d5c2,'|RISTORANTE · ALBERGO|'],
438939964:[0xf2e5d6,'||','arch'],438770464:[0xe6d7bd,'|'],
438770465:[0xe2c499,'||'],438939966:[0xe4ddca,'||RISTORANTE|','stonebase'],
438746929:[0xeee6d4,'','whitechurch'],438939972:[0xe1d2b9,'|'],
438939973:[0xf3e7d5,'|','arch'],438746934:[0xde9068,'|||||','arch'],
438939974:[0xe4c3b4,'||||','credit'],438939975:[0xece3d6,'||||||'],
438769217:[0xe1b087,'BAR|'],438746930:[0xe6cf9e,'||'],
438769219:[0xe6cdab,'PRO LOCO'],438939982:[0xe7dacc,'||Maria Sport|'],
438746924:[0xe9cf9e,'','suffragio'],438939981:[0xdedbc9,"BAR TAZZA D’ORO||",'sisal'],
438769220:[0xe1c59c,''],438754544:[0xd4c4ae,'|','etruria'],
438754558:[0xe4aa97,'|||BAR|','weathered'],438754542:[0xe1cfab,'|Il Messaggero|PROFUMERIA','news'],
438754560:[0xc89181,'|'],438754543:[0xd5a45d,'|TITO CAPRICCIOLI||PIZZERIA|BAR','hardware'],
438754555:[0xcabda6,'||ALIMENTARI|FRUTTERIA|','grocer'],
438754556:[0xe0a065,'||||||','cafe'],438754545:[0xc4784e,'vodafone||||||||','gateway'],
438795093:[0xe4aca2,'|||PESCHERIA|||BAR TABACCHI|FARMACIA','wine'],
438982514:[0xe6d7b6,'|'],438754589:[0xb86044,'||','rieti'],
438795094:[0xe5b197,'||'],438754588:[0xe6c79c,'||'],
438795095:[0xbca78f,'ANTIQUARIATO MOBILI|||ALIMENTARI|ALIMENTARI|','antiques'],
438754587:[0xece8d9,'||'],438795096:[0xe4b377,'||'],
438795098:[0xe4ba74,'|'],438754597:[0xd8b28a,'GIONI|||','souvenir'],
438795099:[0xe7e2d7,'|'],438759290:[0xf0dda0,'||||'],
438795101:[0xe7a181,'|||'],438795102:[0xe9c9b9,'||'],
438759297:[0xb2a58f,'|||||','palace'],438795103:[0xe5c7ac,'|'],
438795104:[0xeacaae,'||'],438759304:[0xf2e6d6,'Sapori di Mare||||','sea'],
439798316:[0xdfd3c3,''],438794059:[0xe1ccae,''],
438794058:[0xead6b8,'|'],438759306:[0xe18c52,'BAR LA LANTERNA||'],
439798310:[0xe3c7ac,'Trattoria||','arch'],438756503:[0xeddabd,'||||','arch'],
438756504:[0xe8c69e,'|'],438743996:[0xb5a28a,'','agostino']
};
function historicBay(B,x,z,c,s,angle,u,j,bays,pitch,id,record){
 const [tone,names,kind]=record,label=names.split('|')[j];
 function plaque(text,y,width,h,bg,fg,depth=.34,offset=0){
  let map=lettering(text,bg,fg,width/h);
  let face=part(new T.PlaneGeometry(width,h),new T.MeshBasicMaterial({map}),x+c*(u+offset)-s*depth,y,z+s*(u+offset)+c*depth,scene);
  face.rotation.y=angle
 }
 // Two outward-facing panels so the lettering reads in both directions.
 function blade(y,width,h,map){
  const reach=width+.28;
  B(u,y+h/2+.12,reach/2,.065,.07,reach,metal);
  B(u,y,.14+width/2,.075,h+.055,width+.055,metal);
  for(let end of [.23,reach-.23])B(u,y+h/2+.06,end,.035,.15,.035,metal);
  for(let side of [-1,1]){
   const a=u+side*.041,d=.14+width/2;
   let face=part(new T.PlaneGeometry(width,h),new T.MeshBasicMaterial({map}),
    x+c*a-s*d,y,z+s*a+c*d,scene);
   face.rotation.y=angle+side*Math.PI/2;
  }
 }
 if(label==='RISTORANTE · ALBERGO'){
  blade(3.92,1.52,.71,paint(512,(g,N)=>{
   g.fillStyle='#653126';g.fillRect(0,0,N,N);
   g.strokeStyle=g.fillStyle='#ffeac4';g.lineWidth=7;g.strokeRect(12,12,488,488);
   g.scale(1,2.14);g.textAlign='center';g.font='bold 66px Georgia';
   g.fillText('RISTORANTE',256,100,458);g.fillText('ALBERGO',256,193,428);
  }));
 }
 if(kind==='stonebase'&&label==='RISTORANTE'){
  blade(4.78,.53,3.54,paint(1024,(g,N)=>{
   g.fillStyle='#fff2cd';g.fillRect(0,0,N,N);
   g.scale(6.68,1);g.font='bold 92px Georgia';g.textAlign='center';g.fillStyle='#962e22';
   [...label].forEach((ch,k)=>g.fillText(ch,76,94+99*k));
  }));
 }
 if(label==='BAR TABACCHI')blade(4.04,.71,.86,lettering('T','#182e50','#fff',.83));
 const w=Math.min(2.82,pitch-.22);
 if(label){
 let [paper,ink]=({
 'vodafone':['#bf1630','#fff'],'PESCHERIA':['#206b90','#fff'],'ALIMENTARI':['#213465','#faf5db'],
 'Il Messaggero':['#202149','#fff'],'FARMACIA':['#00755a','#f7e498'],'Maria Sport':['#694632','#fff'],
 'PRO LOCO':['#ebe4c2','#315670'],'ANTIQUARIATO MOBILI':['#965839','#f2d4a0'],
 'GIONI':['#faf4e5','#303c62'],'Sapori di Mare':['#fff7e6','#273952'],
 'Trattoria':['#36363b','#f2deb4'],'BAR TABACCHI':['#f5e1b5','#356047']
 })[label]||['#efe3c9','#453832'];
 if(kind==='grocer'){paper='#fff6dd';ink=j===2?'#a23229':'#315d42'}
 if(!["Trattoria","TITO CAPRICCIOLI","RISTORANTE · ALBERGO","RISTORANTE","BAR LA LANTERNA","Sapori di Mare"].includes(label))plaque(label,3.22,w,.41,paper,ink);
 if(kind==='grocer'){
  let depth=1.04+.14*((id*7+Math.floor(j/(2+id%3))*5)%11%3);
  plaque(label,2.81-depth*.19,w,.225,paper,ink,depth+.2)
 }
 if(label==='Trattoria'){
  const map=paint(512,(g,N)=>{
   g.scale(1,3.8);
   g.fillStyle='#35312b';g.strokeStyle='#d9bf85';g.lineWidth=3;
   g.beginPath();g.moveTo(6,125);g.lineTo(6,62);g.quadraticCurveTo(256,-48,506,62);
   g.lineTo(506,125);g.closePath();g.fill();g.stroke();
   g.font='italic bold 90px Georgia';g.textAlign='center';g.fillStyle='#fff0c8';
   g.fillText(label,256,105,446);
  });
  const sign=part(new T.PlaneGeometry(w,w/3.8),new T.MeshBasicMaterial({map,alphaTest:.5}),x+c*u-s*.49,3.16,z+s*u+c*.49,scene);
  sign.rotation.y=angle;
 }
 if(label==='Il Messaggero'){
  // Illustrative newsprint, using only the two documented mastheads.
  for(let k=0;k<2;k++){
   const name=k?'IL TEMPO':'Il Messaggero',a=u+(k-.5)*.54;
   let map=paint(256,(g,N)=>{
    g.fillStyle='#e7e1cd';g.fillRect(0,0,N,N);
    g.fillStyle=k?'#92242a':'#242947';g.font='bold 30px Georgia';g.fillText(name,7,32,242);
    g.fillStyle='#484648';g.fillRect(6,39,244,4);
    g.fillStyle=k?'#756151':'#636f77';g.fillRect(7,53,156,91);
    g.fillStyle='#716c65';
    for(let i=0;i<3;i++)for(let r=i===2?52:154;r<248;r+=7)g.fillRect(8+82*i,r,70,3);
   });
   B(a,.56,.61,.54,1.1,.12,metal);
   part(new T.PlaneGeometry(.49,.69),new T.MeshBasicMaterial({map}),x+c*a-s*.68,.71,z+s*a+c*.68,scene).rotation.y=angle;
   B(a,.09,.62,.54,.11,.44,metal);
  }
 }
 if(kind==='grocer'&&label==='FRUTTERIA'){
  for(let k=-1;k<=1;k++){
   let a=u+k*.66;
   B(a,.32,.73,.61,.6,.54,0x80552f);
   for(let q=0;q<4;q++)B(a,.12+q*.14,1.01,.63,.1,.035,0xc79962);
   for(let r=0;r<4;r++)for(let t=0;t<3;t++){
    const A=a+(r-1.5)*.136,d=.73+(t-1)*.142;
    part(new T.IcosahedronGeometry(.081,1),[0xa6af58,0xd58432,0xad4130][k+1],x+c*A-s*d,.62+.034*Math.sin(r+t),z+s*A+c*d,scene);
   }
  }
 }
 if(label==='GIONI')plaque('SOUVENIR',2.52,w,.3,paper,ink);
 if(label==='Sapori di Mare'){
  let map=paint(512,(g,N)=>{
   g.fillStyle='#fffaf0';g.fillRect(0,0,N,N);g.scale(1,w/.58);
   g.font='italic 73px Georgia';g.fillStyle='#223447';g.textAlign='center';
   g.fillText(label,256,350*.58/w,484);
  });
  part(new T.PlaneGeometry(w,.58),new T.MeshBasicMaterial({map}),x+c*u-s*.37,3.29,z+s*u+c*.37,scene).rotation.y=angle;
 }

 }
 if(kind==='hardware'&&j===1){
 for(let q=0;q<15;q++)B(u,.14+q*.17,.32,pitch-.21,.155,.05,0x948e80);
 plaque('TITO   CAPRICCIOLI',3.19,pitch*1.52,.62,'#c7b89e','#514536');
 plaque('MOBILI   FERRAMENTA',3.19,pitch*.92,.55,'#c7b89e','#514536',.34,-pitch*1.22)
 }
 if(kind==='news'&&j===1)plaque('IL TEMPO',3.54,1.53,.39,'#9b1d21','#fff');
 if(kind==='credit'&&j===2){
 plaque('BANCA DI CREDITO COOPERATIVO',4.54,10,.53,'#d7b49f','#343236');
 plaque('AMATRICE',3.97,6,.42,'#d7b49f','#343236')
 }
 if(kind==='etruria'){
 B(u,3.78,.41,pitch,.85,.85,0xb5ad9e);
 for(let side of [-1,1])B(u+side*pitch*.29,3.18,.38,.42,1.14,.55,0xb4a897,.35);
 if(!j)plaque('BancaEtruria',3.78,5,.64,'#c1baad','#24395c',.86,pitch*.5)
 }
 if(kind==='rieti'){
 B(u,1.61,.34,pitch-.51,3.1,.19,0x232425);
 B(u,1.54,.46,pitch-.89,2.77,.06,0x536065);
 B(u,4.35,.61,pitch,.24,1.29,0xafa391);
 for(let r=0;r<17;r++)B(u+(r-8)*pitch/17,4.94,1.2,.03,1,.04,metal);
 B(u,5.46,1.2,pitch,.055,.05,metal);
 if(j===1)plaque('CASSA DI RISPARMIO DI RIETI',3.57,10.5,.57,'#ac9882','#241e18')
 }
 if(kind==='sisal'&&!j)blade(3.96,1.04,.53,lettering('Sisal','#1b3450','#fff',1.96));
 if(kind==='antiques'&&j===3)B(u,5,.04,pitch,8,.1,0xda8466);
 if(kind==='antiques'&&j>=4)B(u,5,.04,pitch,8,.1,0xe7daba);
 if(label==='FARMACIA'){
 B(u+1,3.96,.45,.82,.22,.21,0x14794a);B(u+1,3.96,.45,.22,.82,.21,0x14794a)
 }
}
