// One seamless lime and aggregate texture. Local seed keeps all shop artwork stable.
const plasterNoise=paint(512,(ctx,n)=>{
 let state=1341;
 const rand=()=>((state=state*16807%2147483647)/2147483647);
 const im=ctx.createImageData(n,n);
 const grid=Array.from({length:6},(_,i)=>Float32Array.from({length:4**(i+1)},()=>rand()-.5));
 function noise(x,y,k){
  const m=2<<k,a=x*m/n,b=y*m/n,i=Math.floor(a),j=Math.floor(b);
  const at=(u,v)=>grid[k][(v%m)*m+u%m],f=a-i,g=b-j;
  return (at(i,j)*(1-f)+at(i+1,j)*f)*(1-g)+(at(i,j+1)*(1-f)+at(i+1,j+1)*f)*g
 }
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  let v=236+24*(rand()-.5);
  for(let k=0;k<6;k++)v+=noise(x,y,k)*(23-k*2);
  if(rand()<.025)v-=rand()*55;
  im.data.set([v,v,v,255],4*(y*n+x))
 }
 ctx.putImageData(im,0,0)
});
plasterNoise.wrapS=plasterNoise.wrapT=T.RepeatWrapping;
const limeMaterials=new Map();
function limewash(color){
 if(!limeMaterials.has(color))limeMaterials.set(color,new T.MeshStandardMaterial({
  color,map:plasterNoise,bumpMap:plasterNoise,bumpScale:.035,roughness:.96
 }));
 return limeMaterials.get(color)
}
function plasterUV(geo){
 const {normal,position,uv}=geo.attributes;
 for(let i=0;i<position.count;i++){
  const u=Math.abs(normal.getX(i))>.7?position.getZ(i):position.getX(i);
  uv.setXY(i,u/4,position.getY(i)/4)
 }
}
// Project patina in metres, independent of the dimensions of each instanced block.
const reliefMaterial=new T.MeshStandardMaterial({roughness:.86});
reliefMaterial.onBeforeCompile=shader=>{
 shader.uniforms.patina={value:plasterNoise};
 shader.vertexShader='varying vec3 worldPoint;\n'+shader.vertexShader.replace('#include <project_vertex>',
  'worldPoint=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;\n#include <project_vertex>');
 shader.fragmentShader='varying vec3 worldPoint; uniform sampler2D patina;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
  #include <color_fragment>
  vec2 surfaceUV=vec2(worldPoint.x+worldPoint.z,worldPoint.y+.15*worldPoint.z);
  float weather=texture2D(patina,surfaceUV*.32).r;
  float dust=texture2D(patina,surfaceUV*1.72).g;
  diffuseColor.rgb*=clamp(.24+.64*weather+.30*dust,.55,1.10);
  diffuseColor.rgb*=.69+.31*smoothstep(.03,.85,worldPoint.y);
 `)
};
function glazing(B,u,y,h,key,balcony){
 // Pale reveals, timber casements, rails and a slightly lit interior.
 const glass=key%7===0?0xc18951:0x344750;
 B(u,y,.235,1.14,h-.06,.04,glass);
 for(const side of [-1,1]){
  B(u+side*.56,y,.267,.048,h,.042,0x563d2e);
  B(u+side*.68,y,.19,.075,h+.17,.115,0xcbbb9e);
  B(u+side*.255,y,.261,.018,h-.12,.022,0x846956)
 }
 B(u,y,.272,.058,h,.053,0x725440);
 for(let k=-1;k<=1;k++)B(u,y+k*h*.31,.271,1.15,.033,.036,0x826850);
 B(u,y+h/2+.103,.227,1.58,.08,.28,0xd4c4a8);
 if(!balcony){
  B(u,y-h/2-.13,.255,1.56,.078,.43,0xc0ad90);
  for(let side of [-1,1])B(u+side*.52,y-h/2-.227,.157,.13,.142,.25,0xb7a58d)
 }
}
function streetTrim(B,u,pitch,floor,H,key,j,shop){
 const width=pitch+.003;
 B(u,H-.24,.2,width,.11,.34,0xb79b80);
 B(u,H-.42,.155,width,.085,.23,0xccb496);
 for(let i=0;i<Math.floor(pitch/.48);i++)
  B(u-pitch/2+.23+i*.48,H-.34,.28,.11,.15,.25,0x765741);
 if(j===0){
  const a=u-pitch*.5+.17;
  B(a,H/2,.287,.093,H-.1,.1,0x594237);
  for(let y=.45;y<H-.3;y+=1.92)B(a,y,.286,.138,.059,.14,0x413b32)
 }
 if(!shop&&pitch>2.65&&key%3===0){
  const a=u+pitch*.39;
  B(a,1.41,.238,.132,.276,.058,0x735b42);
  for(let k=0;k<3;k++)B(a,1.34+.055*k,.273,.074,.015,.015,0xd0be8f)
 }
}
// Transparent glass sits in front of the illustrated interior. Street-side
// reflections shift with the view direction instead of following the camera.
const streetGlass=new T.ShaderMaterial({
 transparent:true,depthWrite:false,
 vertexShader:`varying vec3 eye; varying vec2 pane;
 void main(){
  vec3 ray=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
  eye=vec3(dot(ray,modelMatrix[0].xyz),ray.y,dot(ray,modelMatrix[2].xyz));
  pane=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
 fragmentShader:`varying vec3 eye; varying vec2 pane;
 void main(){
  vec3 v=normalize(eye);
  float glare=pow(1.-abs(v.z),2.);
  vec2 q=vec2(pane.x*.5-v.x*2.,pane.y*.4-v.y*2.);
  float sky=smoothstep(.72,.76,q.y+.12*sin(q.x*4.));
  vec2 cell=abs(fract(q*vec2(2.7,2.1))-.5);
  float window=(1.-smoothstep(.14,.155,cell.x))*(1.-smoothstep(.23,.24,cell.y));
  vec3 color=mix(vec3(.47,.42,.37),vec3(.16,.19,.23),window);
  color=mix(color,vec3(.69,.77,.89),sky);
  float edge=min(min(pane.x,1.-pane.x),min(pane.y,1.-pane.y));
  float shade=1.-smoothstep(0.,.065,edge);
  gl_FragColor=vec4(color*(1.-.83*shade),.17+.36*glare+.31*shade);
 }`
});
function shopfront(B,u,x,z,c,s,angle,w,top){
 const frame=0x493628;
 for(const side of [-1,1]){
  const a=u+side*w*.5;
  B(a,top/2,.27,.078,top,.14,frame);
  B(a-side*.057,top/2,.29,.02,top,.07,0xa58458);
  B(a+side*.096,top/2,.23,.068,top+.035,.21,0xcbbb9e);
  B(a,top-.09,.34,.22,.11,.29,0xbcaa8d)
 }
 B(u,.23,.276,w,.16,.122,frame);
 B(u,top*.77,.27,w,.069,.119,frame);
 B(u,top*.49,.27,.057,top*.94,.115,frame);
 B(u+.12,1.14,.375,.029,.35,.04,0xc7a064);
 for(const y of [.98,1.30])B(u+.12,y,.33,.041,.046,.11,0xb49764);
 part(new T.PlaneGeometry(w-.09,top-.34),streetGlass,x+c*u-s*.246,top/2+.11,z+s*u+c*.246,scene).rotation.y=angle
}
