// Seasonal dressing only. Remove this include to return to the daytime model.
{
 scene.background.set(0x435786);
 scene.fog.color.set(0x938eae);
 sun.intensity=1.05;
 scene.children.forEach(o=>{
  if(o.isHemisphereLight){o.intensity=1.12;o.color.set(0xc8d7ff)}
  if(o.material?.isMeshBasicMaterial&&!o.material.map)o.material.color.multiplyScalar(.47)
 });
 const lights=[],foliage=[],ornaments=[];
 const gold=0xffd271,cream=0xfff6cf,ruby=0xd51b30;
 function bulb(x,y,z,r=.051,tint=cream){lights.push([x,y,z,r,tint])}
 function star(x,y,z,r,axis=0){
  const vertices=[];
  for(let i=0;i<10;i++){
   let t=i*Math.PI/5,d=i%2?r*.43:r;
   vertices.push([Math.sin(t)*d,Math.cos(t)*d])
  }
  for(let i=0;i<10;i++){
   const [u,v]=vertices[i],[U,V]=vertices[(i+1)%10];
   for(let j=0;j<6;j++){
    let w=u+(U-u)*j/6;
    bulb(x+w*Math.sin(axis),y+v+(V-v)*j/6,z+w*Math.cos(axis),r*.066,gold)
   }
  }
 }
 function garland(x,y,z,width,sag){
  for(let j=0;j<=60;j++){
   let u=j/30-1,h=y-sag*(1-u*u),a=x+width*u/2;
   foliage.push([a,h,z,.112+.028*Math.sin(j*2),j%2?0x18573c:0x0b3828]);
   if(j%6===0)ornaments.push([a,h-.06,z-.10,.095,ruby]);
   if(j%3===1)bulb(a,h+.045,z-.125,.044,gold)
  }
 }
 for(let x=45;x<400;x+=20){
  const i=spine.findIndex(q=>q[0]>x),[u,v]=spine[i-1],[X,Z]=spine[i];
  const z=v+(x-u)*(Z-v)/(X-u);
  for(let j=-38;j<=38;j++){
   let offset=j*.16,h=5.94+1.12*(offset/5.6)**2;
   bulb(x,h,z+offset,.045,j%3?gold:cream);
   if(j%5===0)for(let k=1;k<=2+Math.cos(j)*1.5;k++)bulb(x,h-k*.115,z+offset,.035)
  }
  star(x,5.21,z,.69);
  for(let s of [-1,1])star(x,5.52,z+3.1*s,.32)
 }
 function tree(x,z,h){
  part(new T.CylinderGeometry(.13,.21,.9,9),0x6a4330,x,.45,z,scene);
  for(let i=0;i<5;i++){
   let base=h*(.12+i*.143),radius=h*(.215-i*.027),size=h*(.37-i*.014);
   let branch=part(new T.ConeGeometry(radius,size,12),i%2?0x115e40:0x0c4934,x,base+size/2,z,scene);
   branch.rotation.y=i*.31;
   for(let j=0;j<30;j++){
    const a=j*Math.PI/15,dy=.145+.052*Math.sin(3*a),r=radius*(1-dy);
    const px=x+r*Math.cos(a),pz=z+r*Math.sin(a);
    bulb(px,base+size*dy,pz,h*.009,j%3?cream:gold);
    if(j%4===0)ornaments.push([px,base+size*dy+.09,pz,h*.019,j%8?ruby:gold])
   }
  }
  star(x,h*1.058,z,h*.092,.8);star(x,h*1.058,z,h*.092,2.37)
 }
 tree(223.85,136,6.5);
 tree(151,138.6,3.8);tree(304,148.72,3.5);
 garland(229.2,8.66,147.2,5.9,.45);
 for(let x of [222.6,227.2,231.7,236.05])garland(x,4.52,148.62-(x-220)*.055,3.95,.36);
 for(let i=0;i<3;i++)garland(228.3+3.75*i,4.34,138.91+.1*i,3.77,.41);
 for(let i=0;i<48;i++){
  let a=i*Math.PI/24,x=219.5+Math.cos(a)*1.1,y=5.55+Math.sin(a)*1.1;
  foliage.push([x,y,137.92,.195,0x19583c]);
  if(i%3===0)bulb(x,y,138.11,.062,gold);
  if(i%4===1)ornaments.push([x,y,138.1,.105,ruby])
 }
 function instances(list,geometry,mat){
  const group=new T.InstancedMesh(geometry,mat,list.length);
  const matrix=new T.Matrix4();
  list.forEach(([x,y,z,r,color],i)=>{
   group.setMatrixAt(i,matrix.makeScale(r,r,r).setPosition(x,y,z));
   group.setColorAt(i,new T.Color(color))
  });scene.add(group)
 }
 instances(foliage,new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial());
 instances(ornaments,new T.IcosahedronGeometry(1,1),new T.MeshBasicMaterial());
 instances(lights,new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial());
 const glow=paint(64,c=>{
  const g=c.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,'#fff6d2');g.addColorStop(.24,'#ffb33477');g.addColorStop(1,'#ff8b1200');
  c.fillStyle=g;c.fillRect(0,0,64,64)
 });
 const points=new T.BufferGeometry().setFromPoints(lights.map(([x,y,z])=>new T.Vector3(x,y,z)));
 scene.add(new T.Points(points,new T.PointsMaterial({map:glow,size:.4,transparent:true,opacity:.67,blending:T.AdditiveBlending,depthWrite:false})));
}
