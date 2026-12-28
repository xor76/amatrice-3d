// Reusable illustrated display windows. These are generic trades, not a shop census.
const shopPaints=['#592e27','#304e46','#633a2c','#253745','#873d3d','#534a39','#483839','#38513e','#844133','#544635','#674329','#845336','#403c3d'];
const shopTextures=shopPaints.map((frame,i)=>paint(384,(c,N)=>{
 function rect(x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h)}
 rect(0,0,N,N,frame);
 let grad=c.createLinearGradient(0,0,0,330);
 grad.addColorStop(0,'#1b2024');grad.addColorStop(.4,'#405055');grad.addColorStop(1,'#211d1a');
 rect(13,15,358,312,grad);
 for(let x of [68,182,285]){
 rect(x,16,2,34,'#161516');rect(x-12,50,26,6,'#ffd991');
 let halo=c.createRadialGradient(x,58,1,x,58,49);halo.addColorStop(0,'#ffdc8777');halo.addColorStop(1,'#ffdc8700');rect(x-50,16,100,95,halo)
 }
 if(i===8){
  // Pastry counter with brass rails.
  rect(15,162,352,165,'#594534');
  for(let row=0;row<3;row++){
   const y=197+row*52;
   rect(15,y,352,6,'#cfb26e');
   for(let j=0;j<7;j++){
    const x=41+j*49;
    c.fillStyle=['#b66a34','#e4bc7c','#763e2a'][(j+row)%3];
    c.beginPath();c.ellipse(x,y-10,19,10,0,0,7);c.fill();
    rect(x-9,y-19,18,4,'#ffdea4');
   }
  }
 }else if(i===9){
  // Tool board.
  rect(14,101,356,219,'#79624b');
  for(let j=0;j<8;j++){
   const x=31+j*43;
   rect(x,126,8,79,j%2?'#e7b271':'#a63827');
   rect(x-12,122,32,14,'#b3bfc0');
   rect(x-7,246,30,54,['#ad4e36','#ceb47b','#46615d'][j%3]);
   rect(x-9,241,34,7,'#c7c6ba');
  }
 }else if(i===10){
  // Timber glazed entrance with notices.
  rect(13,102,358,223,'#352822');
  for(let x of [22,201]){
   rect(x,110,159,166,'#504340');
   rect(x,282,159,35,'#744932');
   rect(x+71,186,35,57,'#ffecd3');
   rect(x+74,194,29,9,'#ac3925');
  }
 }else if(i===11){
  for(let row=0;row<3;row++)for(let j=0;j<6;j++){
   let x=22+j*57,y=104+row*74;
   rect(x,y,49,64,'#f1e4c4');
   rect(x+3,y+3,43,39,['#538198','#99523d','#738052'][(j+row)%3]);
   rect(x+7,y+49,34,4,'#756347');
   rect(x-6,y+62,58,8,frame);
  }
 }else if(i===12){
  rect(33,104,121,161,'#b7bbaa');rect(38,109,111,151,'#758888');
  rect(179,165,149,91,'#662e25');rect(195,254,119,35,'#8e4838');
  rect(247,289,14,30,'#d7cdb1');rect(219,314,70,6,'#d7cdb1');
 }else if(i===6){
  for(let row=0;row<3;row++){
   for(let j=0;j<7;j++){
    const x=21+j*49,y=88+row*79;
    rect(x,y,44,68,'#f3ead4');
    rect(x+2,y+3,40,9,['#822732','#1d395f','#45756e'][(row+j)%3]);
    rect(x+3,y+17,38,27,['#536f78','#b08057','#6c7760'][(row*2+j)%3]);
    for(let k=0;k<4;k++)rect(x+3,y+48+k*4,36,2,'#787269');
   }
   rect(15,156+row*79,354,7,'#997454');
  }
 }else if(i===7){
  for(let row=0;row<3;row++)for(let j=0;j<4;j++){
   let x=19+j*87,y=147+row*73;
   rect(x,y-38,83,52,'#53331f');
   for(let k=0;k<12;k++){
    c.fillStyle=['#a6ac5a','#c34d32','#f3ac40','#799459'][(row+j)%4];
    c.beginPath();c.arc(x+10+16*(k%5)+(k>=10?23:0),y-13-14*Math.floor(k/5),9,0,Math.PI*2);c.fill();
   }
   rect(x,y-5,83,20,'#b98146');rect(x+31,y,23,11,'#ffefcc');
  }
 }else if(i===2){

 for(let x of [75,189,290]){
 rect(x,77,2,49,'#b3a581');rect(x-43,129,86,20,'#e1cda8');
 c.fillStyle=x===75?'#a44740':x===189?'#d2a35d':'#4d6876';
 c.beginPath();c.moveTo(x-15,123);for(let [a,b] of [[-45,142],[-52,180],[-30,186],[-24,165],[-29,267],[29,267],[24,165],[30,186],[52,180],[45,142],[15,123]])c.lineTo(x+a,b);c.fill()
 }
 }else if(i===3||i===5){
 rect(12,265,358,16,frame);
 for(let x of [75,282]){
 rect(x,168,4,94,'#e1b172');
 c.fillStyle='#ffdea2';c.beginPath();c.moveTo(x-22,140);c.lineTo(x+22,140);c.lineTo(x+43,188);c.lineTo(x-43,188);c.fill()
 }
 if(i===5)for(let k=0;k<12;k++)rect(16+30*k,15,12,250,'#eadac140')
 }else for(let y of (i===1?[242,311]:[195,253,311])){
 rect(16,y,350,6,'#c89e69');
 for(let x=28;x<360;x+=27){
 let color=['#c57d58','#dacaaa','#9c4842','#668068','#ceb86b'][Math.floor(rnd()*5)];
 if(i%3===0){
 c.fillStyle=color;c.beginPath();c.ellipse(x,y-10,12,8,-.4,0,7);c.fill();
 }else if(i%3===1){
 rect(x,y-30,14,30,color);rect(x+4,y-42,6,12,color);rect(x,y-22,14,13,'#f5dbad');
 }else{let h=17+rnd()*24;rect(x,y-h,21,h,color);rect(x+7,y-h,3,h,'#fae3ba')}
 }}
 c.fillStyle='#cee6fa22';c.beginPath();c.moveTo(14,32);c.lineTo(370,151);c.lineTo(370,241);c.lineTo(14,180);c.fill();
 rect(i%2?124:255,0,12,360,frame);rect(0,88,384,9,frame);
 rect(10,338,364,34,'#221e1960');rect(14,342,356,26,frame)
}));
const tileMap=paint(256,(c,n)=>{
 c.fillStyle='#994228';c.fillRect(0,0,n,n);
 for(let y=0;y<n;y+=32)for(let x=0;x<n;x+=16){
 c.fillStyle=['#b65938','#bc6742','#ab5137','#c36b46'][Math.floor(rnd()*4)];
 c.fillRect(x,y,15,30);c.fillStyle='#efaa785e';c.fillRect(x+1,y,4,30)
 }
});
tileMap.wrapS=tileMap.wrapT=T.RepeatWrapping;
const tilesMaterial=new T.MeshStandardMaterial({map:tileMap,side:T.DoubleSide});
function roofscape(pts,H,id){
 let bounds=new T.Box2().setFromPoints(pts),size=bounds.getSize(new T.Vector2()),center=bounds.getCenter(new T.Vector2());
 let ridge=Math.min(2.6,Math.min(size.x,size.y)*(.12+.025*(id%4)));
 let geo=new T.ShapeGeometry(new T.Shape(pts)),tri=geo.toNonIndexed(),v=tri.attributes.position;
 // Subdivide inside each mapped triangle so courtyards stay open.
 let verts=[],uvs=[];
 function add(q){
 let d=Infinity;
 for(let j=0;j<pts.length;j++){
 let a=pts[j],b=pts[(j+1)%pts.length],edge=b.clone().sub(a);
 let u=Math.min(1,Math.max(0,q.clone().sub(a).dot(edge)/(edge.lengthSq()||1)));
 d=Math.min(d,a.clone().addScaledVector(edge,u).distanceTo(q))
 }
 verts.push(q.x,H+.25+Math.min(d*.34,ridge),q.y);uvs.push(q.x/3,q.y/3)
 }
 for(let k=0;k<v.count;k+=3){
 let A=new T.Vector2().fromBufferAttribute(v,k),B=new T.Vector2().fromBufferAttribute(v,k+1).sub(A),C=new T.Vector2().fromBufferAttribute(v,k+2).sub(A);
 let q=(i,j)=>A.clone().addScaledVector(B,i/8).addScaledVector(C,j/8);
 for(let i=0;i<8;i++)for(let j=0;j<8-i;j++){
 add(q(i,j));add(q(i,j+1));add(q(i+1,j));
 if(i+j<7){add(q(i+1,j));add(q(i,j+1));add(q(i+1,j+1))}
 }}
 let roof=new T.BufferGeometry();roof.setAttribute('position',new T.Float32BufferAttribute(verts,3));roof.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));roof.computeVertexNormals();
 part(roof,tilesMaterial,0,0,0,scene);
 if(id%3&&pts.length<=6){
 let x=center.x,z=center.y;
 cuboid(x,H+ridge,z,.61,2.1,.64,0xc79973);cuboid(x,H+ridge+1.12,z,.75,.18,.78,wood);
 cuboid(x,H+ridge+1.4,z,.34,.44,.36,0xa45035)
 }
}
const masonry=new T.MeshStandardMaterial({map:rock,bumpMap:rock,bumpScale:.115});
const signs=new Map();
function enamel(label,bg){
 if(!signs.has(label))signs.set(label,paint(256,c=>{
 c.fillStyle=bg;c.fillRect(0,0,256,256);c.strokeStyle='#e7d4a3';c.lineWidth=4;c.strokeRect(6,9,244,238);
 c.scale(1,3.8);c.fillStyle='#fff0ce';c.textAlign='center';c.font='bold 43px Georgia';c.fillText(label,128,49,220)
 }));
 return signs.get(label)
}
