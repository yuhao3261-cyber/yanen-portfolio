(()=>{
if(!window.THREE)return;
const T=THREE,root=$('.decor');
const renderer=()=>new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
let web;try{web=renderer()}catch{return}
const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,2500);cam.position.z=1000;
const grp=Array.from({length:4},()=>{let g=new T.Group;scene.add(g);return g});
// A procedural studio light field for the bevels and glass edges
function enamel(tint,opacity=1){
 return new T.ShaderMaterial({transparent:opacity<1,uniforms:{tint:{value:new T.Color(tint)},opacity:{value:opacity}},
 vertexShader:'varying vec3 n; varying vec3 pos; void main(){n=normalMatrix*normal;pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 n; varying vec3 pos;
 uniform vec3 tint;uniform float opacity;
 void main(){
 vec3 N=normalize(n);vec3 R=reflect(vec3(0.,0.,-1.),N);float edge=clamp(1.-abs(N.z),.002,1.);
 float a=R.x*.8+R.y*.55+pos.y*.37;float s=sin(a*5. +pos.x*1.4);
 float glint=pow(max(0.,s),32.)+pow(max(0.,cos(R.y*10.-pos.x)),24.)*.47;
 vec3 neon=mix(vec3(.14,.28,1.),vec3(.91,.115,.56),.5+.5*sin(R.z*4.+a*2.+pos.y*1.7));
 vec3 col=(tint*.62+neon*.38)*(.42+.4*edge+.18*s+.09*pos.y)+glint*vec3(.77,.64,.96)+pow(edge,4.)*vec3(.64,.7,.94);
 gl_FragColor=vec4(pow(max(col,vec3(.022)),vec3(.7)),opacity+(1.-opacity)*min(1.,glint+edge));
 }`})
}
function mesh(g,geo,mat,x=0,y=0,z=0){let m=new T.Mesh(geo,mat);m.position.set(x,y,z);g.add(m);return m}
const blue=enamel(0x2385ff),lilac=enamel(0xb436ed),pink=enamel(0xff72e7),silver=enamel(0xadbaff);
function extrude(g,s,m,depth=.25){let geom=new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelThickness:.09,bevelSize:.065,bevelSegments:7,curveSegments:46});geom.center();return mesh(g,geom,m)}
let crescent=new T.Shape();crescent.moveTo(.38,.96);crescent.bezierCurveTo(-1.3,1.12,-1.2,-1.42,.58,-.81);crescent.bezierCurveTo(-.29,-.52,-.57,.32,.38,.96);
extrude(grp[0],crescent,blue,.32);
const panel=new T.Shape();panel.moveTo(-.66,-.66);panel.lineTo(.66,-.66);panel.lineTo(.66,.66);panel.lineTo(-.66,.66);panel.closePath();
extrude(grp[1],panel,enamel(0x7734a0,.8),1.32);for(let x of [-.34,.34])for(let z of [-.34,.34])mesh(grp[1],new T.CylinderGeometry(.237,.237,.26,48),lilac,x,.87,z);
let ring=(g,r,w,m,arc=Math.PI*2)=>mesh(g,new T.TorusGeometry(r,w,18,80,arc),m);
ring(grp[2],.91,.06,pink);for(let x of [-.31,.31])mesh(grp[2],new T.SphereGeometry(.13,24,12),pink,x,.24,0).scale.set(.82,1.47,.82);
const smile=ring(grp[2],.54,.062,pink,2.34);smile.rotation.z=Math.PI*1.5-1.17;smile.position.y=.08;
let arrow=new T.Shape();arrow.moveTo(-.67,1);for(let [x,y] of [[.85,.04],[.16,-.08],[.58,-.77],[.24,-.94],[-.2,-.23],[-.6,.22],[-.67,1]])arrow.lineTo(x,y);extrude(grp[3],arrow,silver,.39);
let W=1,H=1;
function resize(){
 W=root.clientWidth;H=root.clientHeight;
 web.setPixelRatio(Math.min(devicePixelRatio,1.35));web.setSize(W,H,false);cam.left=-W/2;cam.right=W/2;cam.top=H/2;cam.bottom=-H/2;cam.updateProjectionMatrix();
 const scale=Math.min(W*.07,H*.105);
 grp.forEach((g,i)=>g.scale.setScalar(innerWidth<760?W*.097:scale));
}
resize();root.replaceChildren(web.domElement);
const points=[[-.355,.292],[.37,.31],[-.286,-.265],[.301,-.29]];
function render(t){
 grp.forEach((g,i)=>{
  g.position.set(W*points[i][0],H*(points[i][1]+.022*Math.sin(i+t*1.33)),0);
  g.rotation.set([.3,.48,.13,-.32][i]+.24*Math.sin(t*.74+i),i===1?t*.5+.56:[-.4,0,.66,.38][i]+.38*Math.sin(t*.9+i),[.37,-.11,-.44,-.15][i]+Math.cos(i+t*.67)*.24)
 });web.render(scene,cam)
}
render(0);
let rot,portrait,portraitScene,view,ready=false;
function drawFace(t,x,y){
 if(!ready)return;
 rot.rotation.y=x*.31+.047*Math.sin(t*.9);rot.rotation.x=y*.22+.035*Math.sin(t*1.6);
 portrait.render(portraitScene,view)
}
function build(tex){
 portrait=renderer();portraitScene=new T.Scene;view=new T.OrthographicCamera(-1,1,1,-1,.1,8);view.position.z=4;
 portrait.setSize(Math.min(1152,Math.ceil(face.offsetHeight*devicePixelRatio*1.2)),Math.min(1152,Math.ceil(face.offsetHeight*devicePixelRatio*1.2)),false);
 const shape=new T.PlaneGeometry(2,2,124,124),v=shape.attributes.position;
 for(let j=0;j<v.count;j++){
  const x=v.getX(j),y=v.getY(j);
  const lobe=(a,b,w,h)=>Math.exp(-(((x-a)/w)**2+((y-b)/h)**2));
  let skull=.5*Math.sqrt(Math.max(0,1-(x/.8)**2-((y+.04)/1.12)**2));
  const z=skull+.145*lobe(0,-.48,.105,.132)+.065*lobe(0,-.25,.078,.23)+.12*lobe(0,-.81,.27,.25)+.1*lobe(.29,-.44,.24,.16)+.1*lobe(-.29,-.44,.24,.16)+.13*lobe(-.14,.44,.47,.32)-.31;
  v.setZ(j,z)
 }
 tex.colorSpace=T.SRGBColorSpace;const skin=new T.MeshBasicMaterial({map:tex,transparent:true,side:T.DoubleSide});
 rot=mesh(portraitScene,shape,skin);ready=true;drawFace(0,0,0);
 face.insertBefore(portrait.domElement,face.lastElementChild);face.firstElementChild.hidden=true;face.firstElementChild.style.display='none';
 portrait.domElement.addEventListener('webglcontextlost',()=>{ready=false;face.firstElementChild.style.display='';face.firstElementChild.hidden=false;portrait.domElement.style.display='none'})
}
if(location.protocol!=='file:'){new T.TextureLoader().load('avatar.png',build)}
else{const s=document.createElement('script');s.src='local-texture.js';s.onload=()=>{new T.TextureLoader().load(window.localTexture,build);delete window.localTexture};document.head.append(s)}
window.drawStudio=(t,x,y)=>{if(aboutShown)render(t);if(shown)drawFace(t,x,y)};
addEventListener('resize',()=>{resize();render(0)})
})();
