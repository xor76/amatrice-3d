// A separate depth pass keeps centimetre-scale details in town stable.
const mountains=new T.Scene(),vista=new T.PerspectiveCamera();
{
 const {n,width,grid,surface}=TERRAIN_DATA;
 const compressed=Uint8Array.from(atob(grid),c=>c.charCodeAt(0));
 const stream=new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'));
 const heights=new Int16Array(await new Response(stream).arrayBuffer());
 const ground=new T.PlaneGeometry(width,width,n,n);
 ground.rotateX(-Math.PI/2);
 const positions=ground.attributes.position;
 for(let i=0,h=0;i<positions.count;i++){
  h=i%(n+1)===0?heights[i]:h+heights[i];
  positions.setY(i,h);
 }
 const map=await new T.TextureLoader().loadAsync('data:image/jpeg;base64,'+surface);
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 // Feather the valley floor into the existing town grass. Add fine-grained
 // variation at ground level where the DEM pixels would be conspicuous.
 const material=new T.MeshBasicMaterial({map});
 material.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 local=(vMapUv-.5)*vec2(35840.,-35840.);
   vec2 outside=max(abs(local-vec2(34.,1.))-vec2(256.,144.),vec2(0.));
   float d=length(outside);
   float grain=fract(sin(dot(floor(local*.4),vec2(13.13,71.9)))*7453.);
   float woods=fract(sin(dot(floor(local*.137),vec2(23.61,78.37)))*9321.);
   diffuseColor.rgb*=1.+(.25*(woods-.5)+.19*(grain-.5))*(1.-smoothstep(2200.,6800.,length(local)));
   float patchiness=sin(local.x*.013+sin(local.y*.027))*cos(local.y*.019+sin(local.x*.032));
   vec3 meadow=vec3(.143,.19,.075)*(.90 +.21*grain+.16*patchiness);
   diffuseColor.rgb=mix(meadow,diffuseColor.rgb,smoothstep(0.,420.,d+min(d,85.)*patchiness));
  `);
 };
 const relief=new T.Mesh(ground,material);
 relief.position.set(222,0,143);
 mountains.add(relief);
 const dome=new T.Mesh(new T.SphereGeometry(28000,48,48),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,
  vertexShader:'varying float altitude;void main(){altitude=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying float altitude;
   void main(){
    vec3 sky=mix(vec3(.69,.66,.76),vec3(.27,.36,.55),smoothstep(.0,.44,altitude));
    sky=mix(sky,vec3(.115,.19,.36),smoothstep(.34,1.,altitude));
    gl_FragColor=vec4(sky,1.);
   }`
 }));
 dome.renderOrder=-2;mountains.add(dome);
}
r.autoClear=false;
function renderTown(){
 vista.position.copy(cam.position);vista.quaternion.copy(cam.quaternion);
 vista.aspect=cam.aspect;vista.fov=cam.fov;vista.near=1;vista.far=30000;vista.updateProjectionMatrix();
 r.clear();r.render(mountains,vista);r.clearDepth();r.render(scene,cam);
}
