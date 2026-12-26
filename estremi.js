// Historic OSM fuel node 4364624061. Compact forecourt beside the theatre bend.
const gardenTrees=[[431,169,8],[435,171,10],[442,169,8],[430,177,7],[432,182,9],[440,178,7],[448,181,9],[453,174,8],[460,174,11],[468,173,8],[464,179,8],[456,183,7],[440,194,8],[428,192,9],[425,200,7],[435,194,9],[444,185,6]];
{
 const blue=0x16416c,white=0xe6e6db,red=0xc83832,iron=0x243b36;
 function label(text,x,y,z,w,h,angle,bg='#113b68'){
  const map=lettering(text,bg,'#fff',w/h);
  part(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}),x,y,z,scene).rotation.y=angle;
 }
 cuboid(20.3,.031,142.4,8.4,.071,10.6,0x928e82);
 cuboid(19.2,.15,142,1.56,.21,5.65,0xd1cabc);
 cuboid(19.2,2.1,142,.47,4.2,.52,white);
 cuboid(19.2,.64,142,.49,1,.54,blue);
 cuboid(19.7,4.3,142,6.8,.52,7.9,blue);
 cuboid(19.7,4.58,142,6.86,.09,7.96,red);
 cuboid(19.7,4.01,142,6.76,.11,7.86,white);
 label('ERG',23.12,4.31,142,1.48,.5,Math.PI/2);
 label('ERG',19.7,4.31,145.97,1.48,.5,0);
 for(let side of [-1,1]){
  const z=142+side*1.72;
  cuboid(19.2,.78,z,.6,1.15,.85,blue);
  cuboid(19.2,1.61,z,.63,.77,.94,white);
  cuboid(19.53,1.58,z,.04,.32,.71,0x172327);
  cuboid(19.56,1.62,z,.03,.13,.5,0xb6cfb0);
  label(side>0?'Gasolio':'Benzina',19.53,1.88,z,.87,.19,Math.PI/2,side>0?'#252f40':'#167158');
  for(let k of [-1,1]){
   const hose=[[1.79,.43],[1.56,.67],[.52,.62],[.49,.47],[1.25,.4]].map(([y,d])=>new T.Vector3(19.28,y,z+k*d));
   part(new T.TubeGeometry(new T.CatmullRomCurve3(hose),24,.029,6,false),0x202020,0,0,0,scene);
   cuboid(19.36,1.28,z+k*.44,.15,.32,.09,side>0?0x343432:0x148951);
  }
  cuboid(20.3,3.94,z,2.31,.05,.22,0xffefbf);
  for(let x of [18.68,19.72])cuboid(x,.52,142+side*2.7,.1,.79,.1,red);
 }
 cuboid(23.8,1.79,146,.24,3.56,.22,white);
 cuboid(23.8,3.47,146,.23,1.26,1.67,blue);
 cuboid(23.8,4.08,146,.25,.13,1.71,red);
 for(let s of [-1,1])label('ERG',23.8+s*.125,3.46,146,1.65,.85,s*Math.PI/2);
 // OSM 438808253/254, with an opening where the main path meets the Corso.
 const [boundary,...paths]=GARDEN_PLAN;
 const lawn=paint(1024,(ctx,n)=>{
  ctx.fillStyle='#66784c';ctx.fillRect(0,0,n,n);
  ctx.scale(n/56,n/56);ctx.translate(-420,-160);
  for(let [x,z,h] of gardenTrees){
   const shade=ctx.createRadialGradient(x,z,0,x,z,h*.47);
   shade.addColorStop(0,'#1c3629bf');shade.addColorStop(1,'#24362300');
   ctx.fillStyle=shade;ctx.fillRect(x-h,z-h,2*h,2*h);
  }
  ctx.lineJoin=ctx.lineCap='round';
  for(let [w,color] of [[2.55,'#857866'],[2.26,'#c7b999']]){
   ctx.lineWidth=w;ctx.strokeStyle=color;
   for(let path of paths){ctx.beginPath();for(let pt of path)ctx.lineTo(...pt);ctx.stroke()}
  }
  let seed=93;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let j=0;j<80000;j++){ctx.fillStyle=j%2?'#ffffff20':'#1919092f';ctx.fillRect(420+56*rand(),160+56*rand(),.095,.084)}
 });
 const geo=new T.ShapeGeometry(new T.Shape(boundary.map(([x,z])=>new T.Vector2(x,-z))));
 const {position,uv}=geo.attributes;
 for(let i=0;i<position.count;i++)uv.setXY(i,(position.getX(i)-420)/56,1+(position.getY(i)+160)/56);
 part(geo,new T.MeshBasicMaterial({map:lawn}),0,.081,0,scene).rotation.x=-Math.PI/2;
 for(let i=1;i<boundary.length;i++){
  const [x,z]=boundary[i-1],[X,Z]=boundary[i],dx=X-x,dz=Z-z;
  const count=Math.ceil(Math.hypot(dx,dz)/.21),angle=-Math.atan2(dz,dx);
  for(let k=0;k<count;k++){
   let u=x+dx*k/count,v=z+dz*k/count;
   if(Math.hypot(u-450,v-167)<1.9)continue;
   const w=k%10?.035:.09;
   cuboid(u,.68,v,w,1.25,w,iron);
   for(let y of [.29,1.18])cuboid(u+dx/count/2,y,v+dz/count/2,.22,.053,.058,iron,angle);
   cuboid(u+dx/count/2,.14,v+dz/count/2,.22,.21,.24,0xb9ae96,angle);
  }
 }
 for(let x of [448,452]){
  stone(new T.BoxGeometry(.61,1.87,.61),x,.94,167+(x-450)*.09,scene);
  cuboid(x,1.89,167+(x-450)*.09,.79,.17,.79,0xd9ccb1);
  part(new T.SphereGeometry(.21,12,8),0xffedc4,x,2.17,167+(x-450)*.09,scene);
 }
 for(let [x,z,h] of gardenTrees){
  part(new T.CylinderGeometry(.13,.3,h*.75,9),0x534135,x,h*.375,z,scene);
  for(let j=0;j<8;j++){
   let a=j*2.4+x,r=j===7?0:h*.14;
   let crown=part(new T.IcosahedronGeometry(h*.195,1),[0x315846,0x416346,0x486648,0x26493d][j%4],x+r*Math.cos(a),h*(.57+j*.039),z+r*Math.sin(a),scene);
   crown.scale.y=1.38;crown.rotation.y=a;
  }
 }
 for(let [x,z] of [[433,173],[453,172],[458,185],[439,189],[442,172],[432,198]]){
  for(let j=0;j<5;j++)cuboid(x,.52,z+j*.11,2.1,.07,.095,0x9c5e36);
  for(let j=0;j<3;j++)cuboid(x,.76+j*.14,z+.46,2.1,.11,.08,0x9c5e36);
  for(let sign of [-1,1]){
   cuboid(x+sign*.79,.28,z+.21,.09,.48,.49,iron);
   cuboid(x+sign*.79,.72,z+.52,.07,.81,.07,iron);
  }
 }
 for(let [x,z] of [[446,170],[446,179],[433,184],[441,189],[460,183],[466,172]])lamp(x,z);
}
