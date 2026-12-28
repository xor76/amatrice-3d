// West to east within each footprint. Blank bays are intentionally unlettered.
// Entries specify plaster, bay sequence, and optional façade type.
const blocks={
438772705:[0xe48473,'|||||','theatre'],
438772568:[0xe6d6ba,'|'],438772570:[0xd8c6b7,'|RISTORANTE · ALBERGO|'],
438939964:[0xf2e5d6,'||','arch'],438770464:[0xe6d7bd,'|'],
438770465:[0xe2c499,'||'],438939966:[0xe4ddca,'||RISTORANTE|','stonebase'],
438746929:[0xeee6d4,'','whitechurch'],438939972:[0xbdb6a9,'|'],
438939973:[0xf3e7d5,'|','arch'],438746934:[0xde9068,'|||||','arch'],
438939974:[0xe4c3b4,'||||','credit'],438939975:[0xece3d6,'||||||'],
438769217:[0xcdbca7,'BAR|BAR|'],438746930:[0xe6cf9e,'||'],
438769219:[0xe6cdab,'PRO LOCO'],438939982:[0xe7dacc,'||Maria Sport|'],
438746924:[0xe9cf9e,'','suffragio'],438939981:[0xe1b48a,"BAR TAZZA D’ORO||",'sisal'],
438769220:[0xe1c59c,''],438754544:[0xd4c4ae,'|','etruria'],
438754558:[0xd9937b,'GIOCHI|||BAR|','weathered'],438754542:[0xcdb993,'Il Messaggero|PROFUMERIA|','news'],
438754560:[0xb4a896,'BIANCHERIA|'],438754543:[0xb78551,'|TITO CAPRICCIOLI||PIZZERIA|TAVOLA CALDA|PASTICCERIA','hardware'],
438754555:[0xcabda6,'|LAVANDERIA|ROSTICCERIA DEL CORSO|ALIMENTARI|FRUTTERIA','grocer'],
438754556:[0xe0a065,'COLA DELL’AMATRICE||||||','cafe'],438754545:[0xc4784e,'vodafone|||Sì Moda|||||','gateway'],
438795093:[0xe4aca2,'|||PESCHERIA||ARTE|ELETTRICITÀ|BAR TABACCHI|FARMACIA','wine'],
438982514:[0xe6d7b6,'Fiori|'],438754589:[0xb86044,'||','rieti'],
438795094:[0xdba886,'|||'],438754588:[0xe1b892,'||'],
438795095:[0xbca78f,'ANTIQUARIATO MOBILI|ACCONCIATORE|||ALIMENTARI','antiques'],
438754587:[0xe2ded0,'FRUTTERIA||'],438795096:[0xeee0bf,'ELETTROSYSTEM||'],
438795098:[0xb6a48b,'|'],438754597:[0xd8a581,'GIONI|||','souvenir'],
438795099:[0xe7e2d7,'|'],438759290:[0xf0dda0,'||ALEX||'],
438795101:[0xe4ba77,'|||'],438795102:[0xebe4cf,'||'],
438759297:[0xb2a58f,'|||||','palace'],438795103:[0xd69c78,'Vittoria|FERRAMENTA|'],
438795104:[0xc6cab9,'||CENTRO STAMPA & SERVIZI|'],438759304:[0xf2e6d6,'Sapore di Mare||||','sea'],
439798316:[0xdfd3c3,''],438794059:[0xe1ccae,''],
438794058:[0xd2c6ad,'||'],438759306:[0xd98256,'BAR LA LANTERNA||'],
439798310:[0xe3c7ac,'Trattoria||','arch'],438756503:[0xeddabd,'||||','arch'],
438756504:[0xe8c69e,'|'],438743996:[0xb5a28a,'','agostino']
};
// Ground-floor openings and first-floor balcony positions, west to east.
// S grey shutter, B brown shutter, G grille, A arched timber, F fanlight,
// D straight door, H half-round light. Dots preserve the shop or existing bay.
// Each tuple also gives the shutter colour and optional lower wall finish.
const survey2011={
 438795094:['DBAD','02',0x46745a,0xe2ad8f],
 438754588:['ABB','12',0x72513a,0xe4b991],
 438795095:['..HD.','',0x755239,0xdd9572],
 438754587:['.AD','',0x625448,0xddd8d0],
 438795096:['.HA','',0x553832,0xe9d9b8],
 438795098:['DA','',0x74513c],
 438754597:['.AHD','03',0x654839,0xd3a380],
 438795099:['DS','1',0x684a39,0xe3bb75],
 438759290:['DD.DA','12',0x89553a,0xe5d695],
 438795101:['DGDD','01',0x75523c],
 438795102:['DGD','',0x62513f,0x938376],
 438759297:['GAGGAG','14',0x6a4834],
 438795103:['..D','',0x734736,0xd9a17c],
 438795104:['DA.A','12',0x5a4233,0xbfb8a7],
 438759304:['.DASD','2',0x5e4437,0xe7e2d5],
 439798316:['A','0',0x715242],
 438794059:['B','0',0x643e30,0xcacbc3],
 438794058:['ADA','',0x5a4739,0x9b9487],
 438759306:['.AD','',0x693b2c,0xa69578],
 439798310:['AGG','',0x523d2d,0xc3b497],
 438756503:['DAGGD','1',0x624b3c,0xddd6c2],
 438756504:['AG','',0x543f34],
 438754560:['.G','01',0x773f32,0xc0b29c],
 438754543:['......','',0x6a4830,0xb6a28a],
 438754555:['GSF..','01',0x5b4536,0xe2d6c6],
 438754556:['SADGD..','3',0x633f2c,0xe1dacf],
 438754545:['..D.DAGDD','',0x574633,0xb36749],
 438795093:['....A.S..','0148',0x784c33,0xc8beac],
 438982514:['.D','01',0x78523e,0xdac6ac],
 438754589:['...','',0x704734,0xa18b79],
 438772705:['DGDDGD','',0x563832,0xe68270],
 438772568:['DA','',0x704738,0xcabda9],
 438772570:['D.S','012',0x825c40,0xddd4c9],
 438939964:['AFG','',0x514839,0xe0e0d6],
 438770464:['DS','01',0x604735,0xd3c9b8],
 438770465:['AGD','',0x5e493f],
 438939966:['GD.D','2',0x433f37],
 438939972:['BD','01',0x553b30,0xada99d],
 438939973:['AD','',0x604b36,0xe4dfd6],
 438746934:['AFDAGD','03',0x8e5737,0xd18d66],
 438939974:['GDDGD','',0x443f34],
 438939975:['AHHDGDA','',0x554539,0xe5ccab],
 438769217:['..D','1',0x75513b,0xc7b7a3],
 438746930:['DSG','',0x35352f,0xb7aa96],
 438769219:['.','',0x594634,0xe7d2ab],
 438939982:['DA.S','1',0x795442,0xdbc2a4],
 438939981:['.SS','1',0x725742,0xd49377],
 438769220:['D','0',0x906344,0xe4be92],
 438754544:['..','',0x443d32,0xc2b7a7],
 438754558:['.DG.A','04',0x674137,0xcdbbab],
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
 'GIONI':['#faf4e5','#303c62'],'Sapore di Mare':['#fff7e6','#273952'],
 'Trattoria':['#36363b','#f2deb4'],'BAR TABACCHI':['#f5e1b5','#356047']
 })[label]||['#efe3c9','#453832'];
 if(kind==='grocer'&&j>=3){paper='#fff6dd';ink=j===2?'#a23229':'#315d42'}
 if(label==='ACCONCIATORE'){
  plaque(label,3.38,1.92,.44,'#4c3730','#faf7e9');
  plaque('L’Acconciatore',2.52,w,.3,'#999fa2','#3f4142',1.64);
 }else if(kind==='antiques'&&label==='ALIMENTARI'){
  plaque(label,3.01,2.19,.48,'#1b457a','#fff');
  B(u,3.38,.49,2.69,.09,.93,0xe8e5cb,.22);
 }else if(label==='Vittoria'){
  plaque(label,3.26,w*.8,.42,'#e5e9e4','#25476c');
  plaque('Assicurazioni',2.94,w*.8,.23,'#e5e9e4','#25476c');
  for(let side of [-1,1]){
   B(u+side*.52,1.36,.3,.99,2.61,.09,0xccd4ca);
   B(u+side*1.04,1.36,.36,.1,2.71,.12,0x24583e);
  }
  B(u,1.36,.36,.08,2.71,.12,0x24583e);
 }else if(label==='FERRAMENTA'){
  for(let k=-6;k<=6;k++)B(u+k*.2,3.24,.24,.21,.56+.42*Math.cos(k*.24),.12,0x825232);
  plaque(label,3.22,2.48,.46,'#825232','#f6e5c4');
 }else if(label==='CENTRO STAMPA & SERVIZI'){
  plaque('CENTRO',3.36,w,.32,'#443933','#d19851');
  plaque('STAMPA & SERVIZI',3.01,w,.39,'#443933','#f2e7cb');
 }else if(label==='ELETTROSYSTEM'){
  plaque(label,3.2,2.14,.55,'#482f23','#f9e3b6');
  for(let k=-3;k<=3;k++)B(u+k*.26,1.33,.32,.022,2.51,.035,0xcaccc5);
  for(let k=1;k<15;k++)B(u,k*.18,.32,1.86,.024,.035,0xcaccc5);
 }else if(label==='ALEX'){
  plaque(label,3.33,1.92,.61,'#ebdfb0','#175887');

 }else if(label==='LAVANDERIA'){
  B(u,3.04,.55,2.1,.08,1.04,0x985446,.38);
  plaque(label,2.87,2.09,.38,'#dbb88d','#48523b',1.07);
  plaque('PRESTO E BENE',2.59,2.09,.18,'#914832','#fff1d2',1.07);
 }else if(label==='COLA DELL’AMATRICE'){
  plaque('ASSOCIAZIONE CULTURALE',2.94,w,.18,'#dbc9ae','#554339');
  plaque(label,2.74,w,.21,'#dbc9ae','#554339');
 }else if(label==='Fiori'){
  for(let k=0;k<19;k++){
   let a=u+Math.cos(k*.35)*1.12,y=3.12+Math.sin(k*.35)*.47;
   B(a,y,.32,.32,.22,.21,0x435f32);
   B(a,y,.46,.13,.14,.12,k%2?0xa82d45:0xffe6aa);
  }
  B(u,3.12,.25,2.13,.81,.1,0xc5c485);
 }else if(label==='ELETTRICITÀ')plaque(label,2.95,w*.72,.36,'#ceb9ad','#983632');
 else if(label==='ARTE')plaque(label,2.99,1.42,.41,'#282124','#eddfbb');
 else if(label==='PESCHERIA'){
  plaque(label,3.17,w*.82,.36,'#146288','#fff');
  plaque('Natalino',2.91,w*.82,.16,'#d7c592','#25435b');
  for(let k=-4;k<=4;k++)B(u+k*.2,1.37,.32,.029,2.64,.04,metal);
  for(let k=1;k<14;k++)B(u,k*.19,.33,1.7,.023,.04,metal);
 }else if(kind==='sisal'||label==='GIOCHI'||id===438769217){
   if(kind==='sisal')plaque(label,2.52,w,.24,'#f1e7d0','#232630',1.25);
  }else if(kind==='news')plaque(label,j===0?2.77:3.26,j===0?1.86:2.33,j===0?.45:.54,paper,ink);
 else if(!["Trattoria","TITO CAPRICCIOLI","RISTORANTE · ALBERGO","RISTORANTE","BAR LA LANTERNA","Sapore di Mare"].includes(label))plaque(label,3.22,w,.41,paper,ink);
 if(kind==='grocer'&&j>=3){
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
 if(label==='GIOCHI')plaque(label,2.51,w,.23,'#eee1c8','#34271e',1.25);
 if(id===438794059){
  plaque('AFFITTASI',2.71,.61,.21,'#bb3932','#fff',.36,-1.47);
  for(let k=0;k<3;k++)B(u+(k-1)*.52,1.41+.13*Math.cos(k*3),.36,.46,.74,.018,k===0?0xe1cb84:0xd9d3c7);
 }
 if((id===438754587&&j===0)||label==='Trattoria'||label==='BAR LA LANTERNA'||(id===438795098&&j===0)){
  for(let side of [-1,1]){
   const a=u+side*1.22;
   B(a,.28,.62,.44,.55,.44,0xa24e32);
   B(a,.53,.62,.51,.1,.51,0xc87652);
   B(a,.87,.62,.066,.72,.066,wood);
   part(new T.IcosahedronGeometry(.39,1),0x395633,x+c*a-s*.62,1.12,z+s*a+c*.62,scene);
  }
 }
 if(label==='GIONI')plaque('SOUVENIR',2.52,w,.3,paper,ink);
 if(label==='Sapore di Mare'){
  B(u,3.99,.23,2.68,.64,.14,0xac393c);

  let map=paint(512,(g,N)=>{
   g.fillStyle='#fffaf0';g.fillRect(0,0,N,N);g.scale(1,w/.58);
   g.font='italic 73px Georgia';g.fillStyle='#223447';g.textAlign='center';
   g.fillText(label,256,350*.58/w,484);
  });
  part(new T.PlaneGeometry(w,.58),new T.MeshBasicMaterial({map}),x+c*u-s*.37,3.29,z+s*u+c*.37,scene).rotation.y=angle;
 }

 }
 if(kind==='hardware'){
  if(j===1){
   for(let q=0;q<15;q++)B(u,.14+q*.17,.32,pitch-.21,.155,.05,0x948e80);
   plaque('TITO CAPRICCIOLI',3.19,pitch,.62,'#c7b89e','#514536');
  }
  if(j===0||j===2){
   plaque(j?'MOBILI':'MATERIALI',3.34,pitch,.32,'#c7b89e','#514536');
   plaque(j?'FERRAMENTA':'DA COSTRUZIONI',3.02,pitch,.32,'#c7b89e','#514536');
  }
  if(j===4)plaque('CAFFÈ PATRIZIA',3.81,pitch*1.86,.68,'#edede5','#223d78',.4,-pitch*.46);
  if(j>=3)for(let side of [-1,1]){
   B(u+side*pitch*.43,1.41,.32,.27,.25,.28,0xb06e49);
   B(u+side*pitch*.43,1.59,.32,.31,.16,.29,0x526732);
  }
 }
 if(kind==='wine'&&j===7){
  plaque('TABACCHI',2.51,2.1,.2,'#efe0c9','#453633',1.21);
  B(u+1.23,1.27,.41,.42,.71,.39,0xa02c28);
 }
 if(kind==='rieti'&&j===1){
  B(u+.8,1.45,.56,.81,1.51,.19,0xe4ded4);
  B(u+.8,1.78,.67,.67,.55,.06,0x262527);
  B(u+.8,1.79,.71,.43,.32,.03,0x546771);
  B(u+.8,1.33,.68,.51,.07,.08,0x39362f);
 }
 if(kind==='sisal'&&j===1)plaque('GIOIE',2.45,1.08,.29,'#d49377','#443631',.39,pitch/2);
 if(id===438769217&&j===0)plaque('BAR',2.46,1,.22,'#eccab7','#623c32',1.25);
 if(kind==='credit'&&j===2){
 plaque('BANCA DI CREDITO COOPERATIVO',4.54,10,.53,'#d7b49f','#343236');
 plaque('AMATRICE',3.97,6,.42,'#d7b49f','#343236')
 }
 if(kind==='etruria'){
 B(u,3.78,.41,pitch,.85,.85,0xb5ad9e);
 for(let side of [-1,1]){
  const a=u+side*pitch*.33;
  B(a,1.22,.39,.48,2.44,.78,0xb6ab99);
  for(let k=0;k<8;k++)B(a,.24+k*.29,.79,.49,.022,.035,0x827965);
  for(let dir of [-1,1]){
   const b=a+dir*.28;
   const brace=part(new T.BoxGeometry(.32,1.22,.64),0xafa596,x+c*b-s*.39,2.93,z+s*b+c*.39,scene);
   brace.rotation.set(0,angle,-dir*.51,'YXZ');
  }
 }
 if(!j){
  plaque('BancaEtruria',3.78,4,.64,'#c1baad','#24395c',.86,-pitch*.5);
  plaque('B',3.78,.6,.64,'#248562','#fff',.87,-pitch*.5-2.31)
 }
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

 if(kind==='antiques'&&j===4)B(u,4.5,.04,pitch,8.94,.1,0xda8466);
 if(label==='FARMACIA'){
 B(u+1,3.96,.45,.82,.22,.21,0x14794a);B(u+1,3.96,.45,.22,.82,.21,0x14794a)
 }
}
