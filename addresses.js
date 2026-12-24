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
 if(label!=="TITO CAPRICCIOLI")plaque(label,3.22,w,.41,paper,ink);
 if(kind==='grocer'){
  let depth=1.04+.14*((id*7+Math.floor(j/(2+id%3))*5)%11%3);
  plaque(label,2.81-depth*.19,w,.225,paper,ink,depth+.2)
 }
 if(label==='GIONI')plaque('SOUVENIR',2.52,w,.3,paper,ink);
 if(label==='Sapori di Mare')plaque('Sapori di Mare',3.65,w,.62,'#aa463b','#fff5d5');
 if(label==='RISTORANTE · ALBERGO')plaque('ALBERGO',3.62,w,.51,'#fff7e9','#512e2c');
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
 if(kind==='sisal'&&!j)plaque('Sisal',3.96,1.24,.49,'#1b3450','#fff');
 if(kind==='antiques'&&j===3)B(u,5,.04,pitch,8,.1,0xda8466);
 if(kind==='antiques'&&j>=4)B(u,5,.04,pitch,8,.1,0xe7daba);
 if(label==='FARMACIA'){
 B(u+1,3.96,.45,.82,.22,.21,0x14794a);B(u+1,3.96,.45,.22,.82,.21,0x14794a)
 }
}
