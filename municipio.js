// Local coordinates follow the Corso frontage. Rear wing steps back toward Piazza Orsini.
const hall=new T.Group();scene.add(hall);hall.position.set(220,0,149);hall.rotation.y=.055;
const plaster=0xe0a47b, limestone=0xffe6bf, wood=0x5d392b, green=0x384e45;
function block(x,y,z,w,h,d,m,par=hall){return box(w,h,d,m,x,y,z,par)}
const piers=[0.35,3.46,6.57,9.68], rows=[.35,4.78,9.21,13.64];
function localHall(x,z){return [(x-220)*.99849-(z-149)*.05497,(x-220)*.05497+(z-149)*.99849]}
function hallHeight(x,z){
 let [u,v]=localHall(x,z);u-=v*.157;
 if(u<0||u>18.35||v<0||v>(u>13.85?9.35:14))return null;
 if(u>10||p.y>3.3||piers.some(q=>Math.abs(u-q)<.48)&&rows.some(q=>Math.abs(v-q)<.49))return 13.6;
 return 0
}
function underHall(x,z){return hallHeight(x,z)===0}
const shell=new T.Group();hall.add(shell);shell.matrixAutoUpdate=false;shell.matrix.set(1,0,.157,0,0,1,0,0,0,0,1,0,0,0,0,1);
function mass(u,y,v,w,h,d,m){return block(u,y,v,w,h,d,m,shell)}
mass(6.94,7.88,7,13.88,7.76,14,plaster);
mass(16.1,7.88,4.67,4.5,7.76,9.34,plaster);
mass(12,2,7,4,4,14,0xc3ac91);mass(16.1,2,4.67,4.5,4,9.34,0xc3ac91);
mass(5,.015,7,10,.03,14,0x928879);
mass(5,3.97,7,10,.15,14,0x9e886e);
for(let z of rows){
 for(let x of piers){
  mass(x,1.42,z,.62,2.84,.64,0xdac6a8);
  for(let y of [.23,2.62,2.79])mass(x,y,z,.79,y<1?.46:.14,.8,0xb49f84)
 }
 for(let x of piers.slice(0,3)){
  let path=new T.Shape();path.moveTo(0,2.78);path.lineTo(.31,2.78);
  path.bezierCurveTo(.4,4.14,2.71,4.14,2.80,2.78);path.lineTo(3.11,2.78);path.lineTo(3.11,4.1);path.lineTo(0,4.1);path.closePath();
  part(new T.ExtrudeGeometry(path,{depth:.65,bevelEnabled:false}),0xd8c1a0,x,0,z-.325,shell)
 }
}
for(let y of [4.1,7.98,11.67]){
 mass(9.18,y,4.65,18.64,.18,9.65,limestone);
 mass(6.94,y,11.67,14.17,.18,4.94,limestone)
}
for(let [x,z,w,d] of [[9.17,4.65,19.1,10.15],[6.94,11.46,14.55,5.83]]){
 mass(x,11.94,z,w,.24,d,wood);
 for(let j=0;j<12;j++)mass(x,12.08+j*.105,z,w-j*.58,.135,d*(1-j/12),j%2?0xa35033:0xbf6d45)
}
const glass=new T.MeshStandardMaterial({color:0x344656,roughness:.25});
function opening(x,y,z,angle,door=false){
 const f=new T.Group();hall.add(f);f.position.set(x,y,z);f.rotation.y=angle;
 let h=door?2.95:2.08;
 function b(x,y,z,w,h,d,m){block(x,y,z,w,h,d,m,f)}
 b(0,0,0,1.62,h+.32,.19,limestone);b(0,0,-.11,1.34,h,.09,wood);
 for(let s of [-1,1]){
 b(.31*s,.04,-.17,.54,h-.2,.035,glass);
 b(1*s,0,-.15,.62,h,.13,green);
 for(let i=0;i<11;i++)b(s,i*h/11-h*.44,-.23,.54,.04,.05,0x293d35)
 }
 b(0,.15,-.21,1.29,.055,.05,wood);
 b(0,-h/2-.13,-.11,1.88,.16,.41,limestone);
 b(0,h/2+.18,-.09,1.81,.12,.32,limestone)
}
for(let y of [6.06,9.87]){
 for(let x of [1.9,5,8.12,11.22,14.28,17.05])opening(x,y,0,0,y<7&&x<10);
 for(let z of [1.9,5.25,8.65,12])opening(.157*z,y,z,1.415);
 for(let x of [1.8,5.2,8.6,12])opening(x+2.2,y,14,Math.PI)
}
for(let x of [11.65,14.43,17.05])opening(x,1.77,0,0,true);
block(5,4.33,-.66,9.84,.27,1.65,limestone);
for(let i=0;i<=56;i++)block(.18+i*.172,4.96,-1.43,.032,1,.032,iron);
for(let y of [4.55,5.23,5.47])block(5,y,-1.43,9.7,.05,.06,iron);
for(let x of [.18,9.82])block(x,5.47,-.74,.06,.05,1.4,iron);
let sign=paint(1024,(c,n)=>{c.fillStyle='#efe2c7';c.fillRect(0,0,n,n);c.fillStyle='#352920';c.textAlign='center';c.scale(1,7.4);c.font='bold 69px Georgia';c.fillText('M U N I C I P I O',512,95)});
let plate=part(new T.PlaneGeometry(4,.54),new T.MeshBasicMaterial({map:sign}),5,4.02,-1.51,hall);plate.rotation.y=Math.PI;
for(let side of [-1,1]){
 let pole=block(5+side*.66,6.24,-2.05,.05,3.1,.05,iron);pole.rotation.set(-.56,0,-side*.44);
 let fabric=paint(512,(c,n)=>{
 if(side===1){['#13804e','#fffcf2','#ce3233'].forEach((v,i)=>{c.fillStyle=v;c.fillRect(i*171,0,171,n)})}
 else{c.fillStyle='#173e8c';c.fillRect(0,0,n,n);c.translate(256,256);c.fillStyle='#ffd755';for(let j=0;j<12;j++){c.rotate(Math.PI/6);c.beginPath();for(let i=0;i<10;i++){let r=i%2?9:23;c.lineTo(r*Math.sin(i*Math.PI/5),-146-r*Math.cos(i*Math.PI/5))}c.fill()}}
 });
 let cloth=new T.PlaneGeometry(1.47,1.04,18,4),v=cloth.attributes.position;
 for(let i=0;i<v.count;i++){let u=v.getX(i)+.735;v.setXYZ(i,side*(u+.48*v.getY(i)),v.getY(i)-u*.22,.14*Math.sin(u*6)-v.getY(i)*.56)}
 part(cloth,new T.MeshBasicMaterial({map:fabric,side:T.DoubleSide}),5+side*1.06,6.94,-2.52,hall)
}
