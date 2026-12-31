// July 2011 Street View Z6KPyg1uO3b9BtXXmdAqKQ. Approximate terrace
// layout. The restaurant name comes from local recollection.
const dining=[[226.7,166.1],[229,165.9],[231.35,166.1],[231.6,168.5],
 [231.9,171],[229.55,171.6],[227,171.45],[226.55,168.7]];
function orsiniBlocked(x,z){
 return z>164&&z<174&&x>225&&x<234&&(
  Math.hypot(x-229,z-168.8)<1.17||
  dining.some(([u,v])=>Math.abs(x-u)<.79&&Math.abs(z-v)<.79))
}
function orsini(){
 const iron=0x343936,oak=0x805038,stone=0xb3ada0;
 const solid=(geo,m,x,y,z)=>part(geo,m,x,y,z,scene);
 const pole=(x,z,r,h,m,y=.12)=>solid(new T.CylinderGeometry(r,r*1.12,h,12),m,x,y+h/2,z);
 // Paved apron and raised stone terrace
 const paving=new T.PlaneGeometry(16,14),uv=paving.attributes.uv;
 for(let i=0;i<4;i++)uv.setXY(i,uv.getX(i)*4,uv.getY(i)*3.5);
 const floorMat=pavement.clone();floorMat.map=setts.clone();floorMat.map.needsUpdate=true;floorMat.bumpMap=floorMat.map;
 solid(paving,floorMat,226.6,.044,169.5).rotation.x=-Math.PI/2;
 for(let i=0;i<10;i++)for(let j=0;j<12;j++)
  cuboid(225.75+i*.8,.078,164.85+j*.7,.791,.083,.692,[0xa4a199,0xaba8a1,0x999995][(i*j+i+j)%3]);
 for(const z of [164.65,167.3,170,172.7]){
  pole(225.44,z,.042,.85,iron);
  pole(225.44,z,.061,.065,stone,.95)
 }
 for(const z of [165.9,168.65,171.45]){
  cuboid(225.63,.32,z,.43,.42,1.72,stone);
  cuboid(225.63,.54,z,.37,.036,1.63,0x48362e);
  for(let i=0;i<13;i++){
   const x=225.63+.11*Math.cos(i*4),v=z-.73+i*.12;
   cuboid(x,.61,v,.17,.19,.18,0x446338,i);
   cuboid(x,.73+.05*Math.sin(i),v,.083,.09,.11,i%3?0xc22b52:0xffe6bd,i)
  }
 }
 // The back windows of the town hall have low iron guards and flowers.
 for(const x of [4,7.4,10.8,14.2])for(const y of [6.06,9.87]){
  function rail(u,v,w,h,d,m){
   const q=new T.Vector3(x+u,y+v,14.39).applyQuaternion(hall.quaternion).add(hall.position);
   cuboid(q.x,q.y,q.z,w,h,d,m,.055)
  }
  rail(0,-.96,1.53,.18,.23,0x793d2b);
  rail(0,-.37,1.55,.036,.035,iron);
  for(let i=-5;i<=5;i++){
   rail(i*.143,-.69,.019,.65,.023,iron);
   rail(i*.128,-.82,.14,.12,.17,0x36592d);
   rail(i*.128,-.72+Math.sin(i*x)*.06,.104,.11,.165,i%2?0xa1284b:0xde4669)
  }
 }
 // Tree seat with ironwork
 pole(229,168.8,1.05,.29,stone);
 pole(229,168.8,.85,.025,0x48382a,.41);
 for(let i=0;i<32;i++){
  const a=i*Math.PI/16;
  cuboid(229+.89*Math.sin(a),.75,168.8+.89*Math.cos(a),.026,.68,.026,iron);
  cuboid(229+.89*Math.sin(a),1.09,168.8+.89*Math.cos(a),.18,.042,.038,iron,a)
 }
 pole(229,168.8,.265,4.7,0x614438);
 let seed=2011;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let i=0;i<7;i++){
  const a=i*2.4;
  const branch=solid(new T.CylinderGeometry(.065,.16,2.7,8),oak,229+.6*Math.sin(a),3.7,168.8+.6*Math.cos(a));
  branch.rotation.set(0,a,.51,'YXZ');branch.rotateX(.48);
 }
 const spray=paint(128,(c,n)=>{
  for(let i=0;i<145;i++){
   const a=rand()*6.28,r=rand()*57;
   c.fillStyle=['#a9b49b','#d5ddbc','#ffffff'][i%3];
   c.beginPath();c.ellipse(64+r*Math.sin(a),64+r*Math.cos(a),6,3,rand()*3,0,6.29);c.fill()
  }
 });
 const leaves=new T.InstancedMesh(new T.PlaneGeometry(2,2),new T.MeshStandardMaterial({
  map:spray,alphaTest:.5,side:T.DoubleSide,roughness:1
 }),1100);
 for(let i=0;i<leaves.count;i++){
  const a=rand()*6.28,h=rand()*2-1,r=2.36*Math.sqrt(1-h*h)*Math.sqrt(rand());
  unit.position.set(229+r*Math.sin(a),5.53+h*2.15,168.8+r*Math.cos(a));
  unit.rotation.set(rand()*3,a,rand());unit.scale.set(.32+rand()*.32,.45,.43);unit.updateMatrix();
  leaves.setMatrixAt(i,unit.matrix);leaves.setColorAt(i,new T.Color().setHSL(.22+rand()*.065,.39,.24+rand()*.21+h*.055))
 }
 scene.add(leaves);
 const cloth=paint(128,(c,n)=>{
  c.fillStyle='#be3024';c.fillRect(0,0,n,n);c.fillStyle='#ffe2ab50';
  for(let k=0;k<n;k+=16){c.fillRect(k,0,3,n);c.fillRect(0,k,n,3)}
 });
 const linen=new T.MeshStandardMaterial({map:cloth,side:T.DoubleSide});
 for(const [x,z] of dining){
  pole(x,z,.055,.73,iron);
  const top=new T.PlaneGeometry(1.34,1.34,18,18),v=top.attributes.position;
  for(let i=0;i<v.count;i++){
   const u=v.getX(i),w=v.getY(i),drop=q=>Math.max(0,Math.abs(q)-.425);
   v.setXYZ(i,u-Math.sign(u)*drop(u)*.86,-Math.hypot(drop(u),drop(w)), -w+Math.sign(w)*drop(w)*.86)
  }
  top.computeVertexNormals();solid(top,linen,x,.88,z);
  cuboid(x,.969,z,.12,.17,.08,0xffedca);
  for(let j=0;j<4;j++){
   const a=j*Math.PI/2;
   function chair(u,y,d,w,h,b){
    cuboid(x+u*Math.cos(a)+d*Math.sin(a),y,z+d*Math.cos(a)-u*Math.sin(a),w,h,b,iron,a)
   }
   chair(0,.56,.667,.407,.045,.396);
   for(const u of [-.18,.18]){
    chair(u,.34,.49,.027,.45,.027);chair(u,.57,.85,.027,.9,.027)
   }
   for(let k=0;k<6;k++)chair(0,.76+k*.05,.85,.38,.023,.023)
  }
 }
 for(const [x,z] of [[227.7,167.25],[231.25,167.32],[228.3,170.59],[231.95,170.66]]){
  pole(x,z,.043,2.89,oak);
  const canopy=solid(new T.ConeGeometry(2.28,.53,4,1,true),new T.MeshStandardMaterial({color:0xfff6df,side:T.DoubleSide}),x,2.68,z);
  canopy.rotation.y=Math.PI/4;
  for(let s of [-1,1]){
   cuboid(x,2.34,z+s*1.60,3.21,.17,.025,0xeee4d0);
   cuboid(x+s*1.60,2.34,z,.025,.17,3.21,0xeee4d0)
  }
 }
 for(const z of [166.15,171.94]){
  const x=232.73+(z-161.96)*.186-.47;
  for(let k=-1;k<=1;k++)cuboid(x+k*.14,.55,z,.13,.07,2.18,oak,.184);
  for(let s of [-1,1])cuboid(x+s*.15,.31,z+s*.81,.38,.46,.066,iron,.184)
 }
}
