// Historic junction. References and limits are recorded in Via-Roma.md.
// The signs are typeset from legible text. No panorama textures are used.
const junctionInk = new Map();
function lettering(words,paper,ink,aspect=5){
 const key=[words,paper,ink,aspect].join('/');
 if(!junctionInk.has(key))junctionInk.set(key,paint(512,(c,N)=>{
  c.fillStyle=paper;c.fillRect(0,0,N,N);
  c.fillStyle=ink;c.textAlign='center';c.textBaseline='middle';
  c.scale(1,aspect);c.font='bold '+Math.floor(350/aspect)+'px Georgia';
  c.fillText(words,256,274/aspect,482)
 }));
 return junctionInk.get(key)
}
const tobacco=paint(384,(c,n)=>{
 c.fillStyle='#182951';c.fillRect(0,0,n,n);c.fillStyle='#fff9e8';
 c.fillRect(9,8,366,68);c.fillRect(9,286,366,88);
 c.textAlign='center';c.font='italic bold 56px Georgia';c.fillStyle='#63322a';c.fillText('Caffè',192,60);
 c.fillStyle='#fff';c.fillRect(62,94,260,38);c.fillRect(156,116,72,151);
 c.fillStyle='#182951';c.font='bold 54px Georgia';c.fillText('TABACCHI',192,349,346)
});
const checkCloth=paint(256,(c,n)=>{
 c.fillStyle='#eee6cd';c.fillRect(0,0,n,n);
 for(let i=0;i<256;i+=24){
 c.fillStyle='#225a4990';c.fillRect(i,0,9,n);c.fillRect(0,i,n,5)
 }
});
function junctionDetail(B,x,z,c,s,angle,u,j,bays,pitch,id,main){
 const nw=id===438754556&&main,ne=id===438795093&&main;
 function face(y,d,w,h,map,tilt=0){
  let plane=part(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}),x+c*u-s*d,y,z+s*u+c*d,scene);
  plane.rotation.set(tilt,angle,0,'YXZ')
 }
 if(nw&&j===bays-2){
  face(2.943,.89,pitch-.15,1.42,checkCloth,-Math.PI/2+.38);
  face(2.59,1.51,pitch-.12,.27,checkCloth)
 }
 if(nw&&j===bays-1)face(2.59,1.55,2.4,.225,lettering('BAR    TABACCHI','#f5e8ce','#442a24',10));
 if(ne&&j<3)face(2.52,1.71,2.56,.225,lettering(['GELATERIA','BAR','WINE BAR'][j],'#922c3c','#f4e1bf',10));
 if(nw&&j===bays-1||ne&&j===1){
  B(u,1.23,.29,1.32,2.45,.12,0x522f26);
  for(let side of [-1,1]){
   B(u+side*.31,1.45,.37,.53,1.73,.065,0x263336);
   B(u+side*.11,1.1,.42,.04,.32,.045,0xe2bc75);
   B(u+side*.31,.33,.365,.54,.39,.09,0x7d4831)
  }
 }
 if(nw&&j>=bays-2){
  B(u,3.98,.43,1.62,.26,.38,0x854d34);
  for(let k=-5;k<=5;k++){
   let f=u+k*.14;
   B(f,4.14,.47,.16,.28,.18,0x465b34);
   B(f,4.15+.12*Math.cos(k*5),.62,.17,.19,.15,k%2?0xa82352:0xcf3761)
  }
 }
 if(id===438754545&&!main&&s<-.9&&j===bays-3){
  B(u,3.02,.37,2.68,.54,.26,0x384239);
  face(3.02,.52,2.57,.45,lettering('FARMACIA','#eee9dc','#2c5747',5.7));
  for(let side of [-1,1]){
   B(u+side*.54,1.42,.49,1.04,2.55,.14,0x29413f);
   B(u+side*.54,1.58,.58,.87,2.12,.06,0x708586);
   B(u+side*.11,1.35,.65,.045,.36,.04,0xd7b676)
  }
 }
}
function civicDetails(){
 // Municipal door surrounds and recessed blind arch outlines.
 for(let x of [11.65,16.05]){
  let lintel=part(new T.RingGeometry(1.56,1.62,36,1,0,Math.PI),0x8e8272,x,2.38,-.16,hall);
  lintel.rotation.y=Math.PI;
  for(let dx of [-1.59,1.59])block(x+dx,1.2,-.08,.055,2.4,.12,0x8e8272)
 }
 for(let i=0;i<4;i++){
 let x=2.55+4.5*i;
 for(let dx of [-1.06,1.06]){
  block(x+dx,4.5,-.21,.06,.65,.06,iron);
  part(new T.SphereGeometry(.084,8,6),0xb28848,x+dx,4.83,-.21,hall)
 }}
 // Notice board by the eastern door, without invented notices.
 block(17.91,1.83,-.18,.81,1.74,.19,iron);
 for(let r=0;r<3;r++)for(let q=0;q<2;q++)
 block(17.73+q*.36,1.29+r*.54,-.29,.34,.49,.035,[0xf4eee2,0xd4e1eb,0xe9d296][(q+r)%3]);
 // Paired memorial plaques on the tower, omitting illegible inscriptions.
 const memorial=new T.Group();tower.add(memorial);memorial.rotation.y=Math.PI/2;memorial.position.x=.25;
 for(let x of [-.79,.79]){
 box(1.49,2.36,.1,0xeee7d8,x,2.39,2.57,memorial);
 for(let dx of [-.61,.61])for(let dy of [-1,1])box(.065,.065,.09,iron,x+dx,2.39+dy,2.65,memorial);
 box(1.15,.048,.045,0x9b9686,x,3.26,2.63,memorial)
 }
}
civicDetails();
