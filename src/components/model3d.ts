// Modelos didácticos originales. Geometría tridimensional procedural y materiales
// sin archivos remotos, para que el visor funcione también sin conexión.
import type {Fabric,Needle,Machine,Texture} from '../data/types'
type V=[number,number,number]
type RGB=[number,number,number]
type Mesh={data:number[]}
type Vertex={p:V;n:V;uv:[number,number]}
const sub=(a:V,b:V):V=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]]
const cross=(a:V,b:V):V=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const normal=(a:V):V=>{const d=Math.hypot(...a)||1;return a.map(v=>v/d) as V}
const rgb=(hex:string):RGB=>{const h=hex.replace('#','');return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255) as RGB}
const vert=(m:Mesh,v:Vertex,c:RGB,t:number)=>m.data.push(...v.p,...v.n,...v.uv,...c,t)
function triangle(m:Mesh,a:V,b:V,c:V,col:RGB,mat:number,uvs:[[number,number],[number,number],[number,number]]=[[0,0],[1,0],[1,1]]){
 const n=normal(cross(sub(b,a),sub(c,a)));[a,b,c].forEach((p,i)=>vert(m,{p,n,uv:uvs[i]},col,mat))
}
function quad(m:Mesh,a:V,b:V,c:V,d:V,col:RGB,mat:number){triangle(m,a,b,c,col,mat);triangle(m,a,c,d,col,mat,[[0,0],[1,1],[0,1]])}
function box(m:Mesh,center:V,size:V,color:string,mat=0){
 const [x,y,z]=center,[a,b,c]=size.map(v=>v/2);const p=(i:number,j:number,k:number):V=>[x+i*a,y+j*b,z+k*c];const col=rgb(color)
 quad(m,p(-1,-1,1),p(1,-1,1),p(1,1,1),p(-1,1,1),col,mat)
 quad(m,p(1,-1,-1),p(-1,-1,-1),p(-1,1,-1),p(1,1,-1),col,mat)
 quad(m,p(-1,-1,-1),p(-1,-1,1),p(-1,1,1),p(-1,1,-1),col,mat)
 quad(m,p(1,-1,1),p(1,-1,-1),p(1,1,-1),p(1,1,1),col,mat)
 quad(m,p(-1,1,1),p(1,1,1),p(1,1,-1),p(-1,1,-1),col,mat)
 quad(m,p(-1,-1,-1),p(1,-1,-1),p(1,-1,1),p(-1,-1,1),col,mat)
}
// Revolución con normales suaves, eje Y o Z.
function lathe(m:Mesh,center:V,profile:[number,number][],color:string,mat=2,axis:'y'|'z'|'x'='y',segments=40){
 const col=rgb(color),orient=(p:V):V=>axis==='z'?[p[0],-p[2],p[1]]:axis==='x'?[p[1],p[0],-p[2]]:p
 const point=(i:number,j:number):Vertex=>{const [y,r]=profile[i],a=j/segments*Math.PI*2;const prev=profile[Math.max(0,i-1)],next=profile[Math.min(profile.length-1,i+1)],slope=(next[1]-prev[1])/(next[0]-prev[0]||.001)
 const q=orient([r*Math.cos(a),y,r*Math.sin(a)]),n=orient(normal([Math.cos(a),-slope,Math.sin(a)]));return {p:[q[0]+center[0],q[1]+center[1],q[2]+center[2]],n,uv:[j/segments,i/(profile.length-1)]}}
 for(let i=0;i<profile.length-1;i++)for(let j=0;j<segments;j++){const a=point(i,j),b=point(i,j+1),c=point(i+1,j+1),d=point(i+1,j);[a,c,b,a,d,c].forEach(v=>vert(m,v,col,mat))}
}
function cylinder(m:Mesh,center:V,r:number,h:number,color:string,mat=2,axis:'y'|'z'|'x'='y'){lathe(m,center,[[-h/2,0],[-h/2+.001,r],[h/2-.001,r],[h/2,0]],color,mat,axis)}
function roundedBox(m:Mesh,center:V,size:V,color:string,mat=0){
 // Smooth bevelled housing. Face and edge normals interpolate along a quarter circle.
 const [w,h,d]=size.map(v=>v/2);const [x,y,z]=center,col=rgb(color),segments=64
 const bevel=Math.min(.085,w*.32,h*.32,d*.58),rings:{z:number;inset:number;nz:number;nr:number}[]=[]
 for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;rings.push({z:-d+bevel*(1-Math.cos(a)),inset:bevel*(1-Math.sin(a)),nz:-Math.cos(a),nr:Math.sin(a)})}
 for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;rings.push({z:d-bevel+bevel*Math.sin(a),inset:bevel*(1-Math.cos(a)),nz:Math.sin(a),nr:Math.cos(a)})}
 const get=(k:number,j:number):Vertex=>{const a=j/segments*Math.PI*2,r=rings[k];const sx=Math.sign(Math.cos(a))*Math.pow(Math.abs(Math.cos(a)),.26),sy=Math.sign(Math.sin(a))*Math.pow(Math.abs(Math.sin(a)),.26);const n=normal([Math.sign(sx)*Math.pow(Math.abs(sx),5)/Math.max(w,.01)*r.nr,Math.sign(sy)*Math.pow(Math.abs(sy),5)/Math.max(h,.01)*r.nr,r.nz]);return {p:[x+sx*(w-r.inset),y+sy*(h-r.inset),z+r.z],n,uv:[j/segments,k/(rings.length-1)]}}
 for(let i=0;i<rings.length-1;i++)for(let j=0;j<segments;j++){const a=get(i,j),b=get(i,j+1),c=get(i+1,j+1),d=get(i+1,j);[a,b,c,a,c,d].forEach(v=>vert(m,v,col,mat))}
 for(let j=0;j<segments;j++){triangle(m,[x,y,z+d],get(rings.length-1,j).p,get(rings.length-1,j+1).p,col,mat);triangle(m,[x,y,z-d],get(0,j+1).p,get(0,j).p,col,mat)}
}
function rod(m:Mesh,a:V,b:V,r:number,color:string,mat=2){
 const axis=normal(sub(b,a)),basis=normal(cross(axis,Math.abs(axis[1])>.9?[1,0,0]:[0,1,0])),second=cross(axis,basis),col=rgb(color);const point=(p:V,i:number):Vertex=>{const t=i/20*Math.PI*2,n:V=[basis[0]*Math.cos(t)+second[0]*Math.sin(t),basis[1]*Math.cos(t)+second[1]*Math.sin(t),basis[2]*Math.cos(t)+second[2]*Math.sin(t)];return {p:[p[0]+r*n[0],p[1]+r*n[1],p[2]+r*n[2]],n,uv:[i/20,0]}}
 for(let j=0;j<20;j++){const v=point(a,j),w=point(a,j+1),x=point(b,j+1),y=point(b,j);[v,w,x,v,x,y].forEach(q=>vert(m,q,col,mat))}
}
function screw(m:Mesh,x:number,y:number,z:number,r=.034){cylinder(m,[x,y,z],r,.019,'#BFC8CA',2,'z');box(m,[x,y,z+.012],[r*1.4,.008,.006],'#303638',0)}
function spool(m:Mesh,x:number,y:number,z:number,hex:string,h=.43){cylinder(m,[x,y,z],.14,h,hex,4);cylinder(m,[x,y-h/2,z],.19,.037,'#D9D4C7',3);cylinder(m,[x,y+h/2,z],.19,.037,'#D9D4C7',3);cylinder(m,[x,y+h/2+.027,z],.066,.018,'#424B4E',0)}
const textures:Texture[]=['cotton','linen','silk','wool','coarse','smooth','satin','chiffon','organza','tulle','velvet','corduroy','knit','rib','fleece','denim','twill','canvas','lace','jacquard','felt','leather','coated','neoprene','crepe','terry']
export function patternIndex(texture:Texture){return Math.max(0,textures.indexOf(texture))}
export function fabricMesh(f:Fabric,color:string,flat:boolean,preview=false):Mesh{
 const m:Mesh={data:[]},col=rgb(color),N=preview?30:72
 const fluid=f.properties.drape/5,body=1-fluid
 // A loosely suspended swatch: a broad saddle, a single diagonal fold, and
 // rounded falling edges. Avoid repetitive corrugations and stretched UVs.
 const pos=(u:number,v:number):V=>{
   const sx=u-.5,sy=v-.5,fall=1-v
   if(flat)return [sx*3.10,sy*2.45,0]
   const broad=Math.sin((u*.91+v*.27+.10)*Math.PI*2)
   const diagonal=Math.exp(-Math.pow((u-.29-v*.30)/(.17+.08*body),2))
   const edge=Math.pow(Math.abs(sx)*2,3)
   const z=(.13+.10*fluid)*broad+(.10+.13*fluid)*diagonal*fall-(.04+.11*fluid)*edge*fall
   const x=sx*(3.10-.10*fluid*fall)+.055*Math.sin(v*Math.PI)*(1-2*u)
   const y=sy*2.45-.13*fluid*fall*edge+.065*Math.sin(u*Math.PI*2.0+.4)*fall
   return [x,y,z]
 }
 const get=(u:number,v:number):Vertex=>{
   const p=pos(u,v),du=sub(pos(u+.001,v),pos(u-.001,v)),dv=sub(pos(u,v+.001),pos(u,v-.001))
   return {p,n:normal(cross(du,dv)),uv:[u,v]}
 }
 // Shared material coordinates on every triangle and both sides of the fabric.
 // A thin, double-sided surface avoids moving seams at the swatch borders.
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
   const a=get(x/N,y/N),b=get((x+1)/N,y/N),c=get((x+1)/N,(y+1)/N),d=get(x/N,(y+1)/N)
   ;[a,b,c,a,c,d].forEach(v=>vert(m,v,col,1))
 }
 return m
}
export function needleMesh(n:Needle,gauge:number):Mesh{
 const m:Mesh={data:[]},metal='#B9C5CE',shank='#CDD3D5',radius=(gauge/80)*.065,ball=/jersey|bola|stretch|jeans/.test(n.id),leather=n.id==='cuero',sharp=n.id==='microtex'
 const count=n.id==='doble'?2:n.id==='triple'?3:1
 const single=(x:number)=>{
   lathe(m,[x,0,0],[[-.90,radius*.92],[.65,radius],[.85,.14],[1.42,.14],[1.46,0]],shank,2)
   // Ojo pasante: dos paredes curvas, espacio visible entre ambas.
   const eye=n.id==='topstitch'?.06:0
   for(const dir of [-1,1]){const sx=x+dir*radius*.68;lathe(m,[sx,0,0],[[-1.15-eye,radius*.40],[-1.00,radius*.47],[-.90,radius*.38]],metal,2)}
   lathe(m,[x,0,0],[[-1.16,radius*.82],[-1.24,radius*.70],[-1.43,ball?radius*.20:sharp?.005:.015],[-1.48,0]].reverse() as [number,number][],metal,2, 'y',leather?4:40)
   box(m,[x,-.94,.035],[radius*.8,.13,.028],'#7C8991',2)
   if(n.id==='stretch'||n.id==='bordado')box(m,[x,-.70,-.045],[radius*.7,.19,.026],'#809098',2)
 }
 for(let i=0;i<count;i++)single((i-(count-1)/2)*.25)
 if(count>1)roundedBox(m,[0,.84,0],[count*.26,.28,.28],'#A65440',0)
 return m
}
export function machineMesh(e:Machine):Mesh{
 const m:Mesh={data:[]},shell='#D7D9D9',cream='#E9E7E2',edge='#3C535A',steel='#BAC8CB',dark='#20282B'
 const id=e.id,serger=id==='overlock'||id==='collaretera',embro=id==='bordadora',digital=id==='computarizada'||id==='domestica-electronica',industrial=!serger&&!embro&&!id.startsWith('domestica')&&id!=='computarizada'
 roundedBox(m,[0,-1.04,0],[3.05,.25,1.38],shell,3);roundedBox(m,[0,-1.18,0],[2.98,.10,1.30],dark,0);roundedBox(m,[0,-1.0,.64],[2.78,.08,.12],'#A5ADB0',2)
 if(serger){
  roundedBox(m,[.52,-.12,0],[2.0,1.60,1.18],cream,3);roundedBox(m,[-.77,.31,-.08],[.80,1.10,.88],shell,3);roundedBox(m,[-.71,-.62,-.17],[.86,.40,.78],cream,3)
  roundedBox(m,[-.66,-.72,.25],[.83,.05,.85],steel,2);roundedBox(m,[.50,-.40,.59],[1.60,.77,.08],'#A9B5B7',3);roundedBox(m,[.50,-.40,.638],[1.49,.66,.037],'#E2E4E2',3)
  rod(m,[-.22,-.12,.67],[1.22,-.12,.67],.009,'#77898E',0);for(const x of [-.16,1.16])screw(m,x,-.64,.67)
  roundedBox(m,[.89,-.45,.67],[.42,.20,.05],edge,0);for(let k=0;k<5;k++)box(m,[.73+k*.075,-.45,.705],[.035,.006,.008],'#D6DBD5',0)
  cylinder(m,[-.71,-.22,.32],.032,.40,steel,2);rod(m,[-.71,-.43,.32],[-.71,-.68,.32],.015,steel,2);roundedBox(m,[-.71,-.68,.35],[.19,.045,.28],steel,2);rod(m,[-.45,-.45,.45],[-.45,-.66,.45],.024,'#818C91',2)
  for(let k=0;k<7;k++)box(m,[-.95+k*.09,-.688,.48],[.012,.008,.25],'#687678',0)
  for(let i=0;i<(id==='overlock'?4:3);i++){const x=-.38+i*.46;cylinder(m,[x,.58,.64],.125,.065,'#2D4047',0,'z');cylinder(m,[x,.58,.69],.095,.027,'#7F9399',3,'z');cylinder(m,[x,.58,.708],.044,.014,'#D0D5D1',2,'z');spool(m,x,.95,-.25,['#BC8377','#E2DAC5','#729187','#708EA7'][i],.48);rod(m,[x,1.2,-.25],[x,1.55,-.43],.008,'#BFC9C9',2);rod(m,[x,1.55,-.43],[x,.72,.62],.006,['#BC8377','#E2DAC5','#729187','#708EA7'][i],0)}
  cylinder(m,[.54,1.12,-.43],.04,.91,steel,2);box(m,[.54,1.56,-.43],[1.93,.05,.1],steel,2)
  cylinder(m,[-.78,-.25,.36],.027,.43,steel,2);box(m,[-.78,-.53,.36],[.18,.05,.24],steel,2)
 }else{
  const height=industrial?1.35:1.50
  roundedBox(m,[1.02,-.12,0],[.86,height,1.0],cream,3);roundedBox(m,[.02,.70,0],[2.88,.68,1.04],cream,3);roundedBox(m,[.03,.89,-.04],[2.51,.12,.85],shell,3)
  roundedBox(m,[-1.16,.41,.03],[.54,.78,.99],shell,3);roundedBox(m,[-1.16,.40,.53],[.40,.63,.065],'#C4CFD0',3);screw(m,-1.16,.59,.59);screw(m,-1.16,.21,.59)
  if(industrial)roundedBox(m,[.70,-.38,.54],[.58,.34,.065],edge,3)
  else roundedBox(m,[.12,.52,.54],[.72,.19,.065],edge,3)
  roundedBox(m,[-1.10,-.80,.03],[.74,.055,.87],steel,2);cylinder(m,[-1.10,-.30,.17],.062,.44,steel,2);cylinder(m,[-1.10,-.54,.17],.025,.37,steel,2);cylinder(m,[-1.10,-.24,.29],.074,.035,dark,0,'z');screw(m,-1.10,-.24,.32,.044)
  for(let k=0;k<7;k++)box(m,[-1.39+k*.095,-.765,.29],[.014,.012,.35],'#67777C',0)
  rod(m,[-1.13,.10,.36],[-1.13,-.62,.36],.009,'#D2B3A6',0);roundedBox(m,[-1.10,-.67,.20],[.18,.13,.16],steel,2);roundedBox(m,[-1.10,-.75,.24],[.24,.05,.35],steel,2)
  box(m,[-1.10,-.72,.17],[.21,.055,.29],steel,2)
  lathe(m,[1.50,.55,0],[[-.11,0],[-.10,.33],[.12,.34],[.15,.28],[.16,0]],dark,0,'x');cylinder(m,[1.67,.55,0],.24,.043,steel,2,'x');cylinder(m,[1.70,.55,0],.15,.028,edge,3,'x');for(let k=0;k<18;k++){const a=k/18*Math.PI*2;rod(m,[1.43,.55+Math.cos(a)*.336,Math.sin(a)*.336],[1.60,.55+Math.cos(a)*.336,Math.sin(a)*.336],.012,'#47565B',0)}
  if(digital||embro){roundedBox(m,[.78,.37,.57],[.83,.52,.11],dark,0);roundedBox(m,[.78,.40,.64],[.63,.35,.028],'#426F87',3);for(let i=0;i<3;i++){cylinder(m,[.50+i*.24,.15,.65],.046,.035,cream,3,'z');box(m,[.60+i*.17,.43,.663],[.09,.012,.004],'#D0E9E9',0)}for(let i=0;i<4;i++)box(m,[.60+i*.12,.34,.663],[.07,.011,.004],'#9CC2D3',0)}
  else{cylinder(m,[.86,.35,.56],.20,.11,edge,3,'z');cylinder(m,[.86,.35,.63],.15,.042,shell,3,'z');cylinder(m,[.86,.35,.657],.063,.021,steel,2,'z');cylinder(m,[.02,.60,.57],.11,.075,steel,2,'z');for(let k=0;k<12;k++){const a=k/12*Math.PI*2;rod(m,[.86+.17*Math.cos(a),.35+.17*Math.sin(a),.657],[.86+.19*Math.cos(a),.35+.19*Math.sin(a),.657],.006,'#20282B',0)}}
  cylinder(m,[.07,1.09,-.12],.035,.57,steel,2);spool(m,.07,1.26,-.12,'#B77F71',.34);rod(m,[.07,1.44,-.12],[-.68,1.02,-.12],.009,'#D7A291',0);rod(m,[-.68,1.02,-.12],[-1.13,.10,.36],.009,'#D7A291',0)
  if(embro){roundedBox(m,[-.25,-.65,.04],[1.38,.10,1.0],edge,0);roundedBox(m,[-.25,-.58,.04],[1.13,.07,.78],'#D9A7A7',1)}
  if(id==='ojal'||id==='botonera'){box(m,[-.87,-.58,.32],[.55,.10,.50],steel,2);box(m,[-.87,-.43,.32],[.36,.12,.27],dark,0)}
  if(id==='doble-arrastre'||id==='triple-arrastre'){box(m,[-.89,-.58,.32],[.36,.20,.28],steel,2);cylinder(m,[-.89,.15,.55],.21,.06,edge,0,'z')}
  if(id==='invisible')roundedBox(m,[-.70,-.55,.19],[.76,.36,.62],edge,0)
 }
 for(const x of [-1.18,1.18])for(const z of [-.45,.45])roundedBox(m,[x,-1.27,z],[.24,.12,.23],dark,0)
 return m
}
// Touch input is a local, damped displacement in material space. Both position
// and normal are differentiated from the same smooth function, so the texture
// and highlights move coherently without phase resets or detached edges.
export type FabricContact={u:number;v:number;strength:number;dx:number;dy:number}
const neutralContact:FabricContact={u:.5,v:.5,strength:0,dx:0,dy:0}
const vs=`attribute vec3 aPos;attribute vec3 aNormal;attribute vec2 aUV;attribute vec3 aColor;attribute float aMat;
uniform vec2 uAngle;uniform float uZoom;uniform float uAspect;uniform float uTime;uniform float uMotion;uniform float uDrape;
uniform vec3 uContact;uniform vec2 uPull;
varying vec3 vN;varying vec3 vColor;varying vec2 vUV;varying float vMat;varying vec3 vPos;
float cloth(vec2 uv){
 vec2 q=uv-uContact.xy;
 float flex=.65+.35*uDrape;
 float area=exp(-dot(q,q)/(0.055+0.045*uDrape));
 float pull=clamp(dot(q,uPull)*1.8,-.32,.32);
 float local=area*uContact.z*flex*(.52+pull);
 // Very slow, small settling motion, weighted away from the top edge.
 float ripple=.027*sin(uv.x*4.1+uv.y*2.4-uTime*.85)*(1.-uv.y)*uMotion;
 return local+ripple;
}
void main(){float t=uTime;vec3 pos=aPos,n=aNormal;
if(aMat>.5&&aMat<1.5){
 float h=cloth(aUV);pos.z+=h;
 vec2 q=aUV-uContact.xy;float area=exp(-dot(q,q)/(.075+.04*uDrape));
 pos.xy+=uPull*area*uContact.z*.24;
 vec2 dh=vec2(cloth(aUV+vec2(.002,0.))-cloth(aUV-vec2(.002,0.)),cloth(aUV+vec2(0.,.002))-cloth(aUV-vec2(0.,.002)))/.004;
 n=normalize(n-vec3(dh.x/3.10,dh.y/2.45,0.)*n.z);
}
float yaw=uAngle.x;float pit=uAngle.y;
float c=cos(yaw),s=sin(yaw),p=cos(pit),q=sin(pit);
mat3 ry=mat3(c,0.,-s,0.,1.,0.,s,0.,c);mat3 rx=mat3(1.,0.,0.,0.,p,q,0.,-q,p);
vec3 w=rx*ry*pos;vN=rx*ry*n;vColor=aColor;vUV=aUV;vMat=aMat;vPos=w;
float base=.51*uZoom;float perspective=5.8/(5.8-w.z);gl_Position=vec4(w.x*base*perspective/max(uAspect,1.),w.y*base*perspective*min(uAspect,1.),-w.z*.12,1.);}`
const fs=`precision mediump float;varying vec3 vN;varying vec3 vColor;varying vec2 vUV;varying float vMat;varying vec3 vPos;uniform int uPattern;uniform float uTile;uniform float uAtlasReady;uniform sampler2D uAtlas;
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float tex(vec2 p){vec2 t=(uPattern==15||uPattern==16)?fract(p):1.-abs(mod(p,2.)-1.);vec2 cell=vec2(mod(uTile,4.),floor(uTile/4.));return texture2D(uAtlas,(cell+.019+t*.962)/4.).r;}
void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 key=normalize(vec3(-.6,.65,.9)),fill=normalize(vec3(.8,.1,.55)),rim=normalize(vec3(.5,.65,-.8));vec3 v=normalize(vec3(0.,0.,5.)-vPos);
float diffuse=max(0.,dot(n,key)),side=max(0.,dot(n,fill)),edge=max(0.,dot(n,rim));float fresnel=pow(1.-max(dot(n,v),0.),3.);float shine=pow(max(0.,dot(n,normalize(key+v))),vMat>1.5?38.:15.);
vec3 c=vColor;
if(vMat>.5&&vMat<1.5){vec2 uv=vUV;float freq=48.;float spec=.035;float repeat=1.35;
if(uPattern==4||uPattern==11||uPattern==12||uPattern==13||uPattern==18||uPattern==19)repeat=1.0;if(uPattern==15||uPattern==16)repeat=1.0;
if(uPattern==2||uPattern==5||uPattern==6||uPattern==8)spec=.11;
float a=sin(uv.x*freq*6.283),b=sin(uv.y*freq*6.283),fuzz=hash(floor(uv*480.));float fibers=.97+.035*max(a,b)+.016*(fuzz-.5);
if(uPattern==15||uPattern==16)fibers=.94+.08*sin((uv.x+uv.y*.95)*freq*6.283);
float grain=tex(uv*repeat);float gx=tex(uv*repeat+vec2(.006,0.))-grain,gy=tex(uv*repeat+vec2(0.,.006))-grain;
float material=mix(fibers,.76+grain*.48,uAtlasReady);
if(uPattern==9||uPattern==18){if(uAtlasReady>.5&&grain<.22)discard;}
float lighting=.53+.50*diffuse+.15*side+.10*edge;vec3 cloth=c*material*lighting+vec3(spec*shine+.08*fresnel*edge);
gl_FragColor=vec4(clamp(cloth,0.,1.),1.);return;}
if(vMat>3.5){float w=sin(vUV.y*145.*6.283+vUV.x*1.1);c*=.92+.10*w;}
if(vMat>1.5&&vMat<2.5){float env=.44+.28*cos(n.x*8.+n.z*5.)+.17*cos(n.y*12.);c=c*(.28+.45*diffuse+.20*side+.38*env)+vec3(.58*shine+.18*fresnel);}
else{float coat=vMat>2.5&&vMat<3.5?.24:.09;c=c*(.39+.64*diffuse+.20*side+.10*edge)+vec3(coat*shine+.11*fresnel*edge);}
gl_FragColor=vec4(clamp(c,0.,1.),1.);}`
const atlasTiles=[0,1,2,3,4,2,2,5,5,6,7,8,9,8,7,10,10,11,12,13,14,15,15,14,1,3]
let atlasImage:HTMLImageElement|undefined,atlasReady=false
const atlasCallbacks=new Set<()=>void>()
function subscribeAtlas(f:()=>void){atlasCallbacks.add(f);if(atlasReady){f();return()=>atlasCallbacks.delete(f)}if(!atlasImage){atlasImage=new Image();atlasImage.onload=()=>{atlasReady=true;for(const cb of atlasCallbacks)cb()};atlasImage.src=import.meta.env.BASE_URL+'material-atlas.jpg'}return()=>atlasCallbacks.delete(f)}
export function createRenderer(canvas:HTMLCanvasElement,onTextureReady?:()=>void){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,preserveDrawingBuffer:true});if(!gl)return null
 const shader=(type:number,source:string)=>{const s=gl.createShader(type)!;gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);throw new Error('Shader 3D no disponible')}return s}
 const v=shader(gl.VERTEX_SHADER,vs),f=shader(gl.FRAGMENT_SHADER,fs),program=gl.createProgram()!;gl.attachShader(program,v);gl.attachShader(program,f);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error('Visor no disponible');gl.useProgram(program)
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);let count=0,ready=0,disposed=false
 for(const [name,size,offset] of [['aPos',3,0],['aNormal',3,3],['aUV',2,6],['aColor',3,8],['aMat',1,11]] as [string,number,number][]){const loc=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,48,offset*4)}
 const uniform=(name:string)=>gl.getUniformLocation(program,name)
 const angle=uniform('uAngle'),zoom=uniform('uZoom'),aspect=uniform('uAspect'),pattern=uniform('uPattern'),tile=uniform('uTile'),time=uniform('uTime'),motion=uniform('uMotion'),drape=uniform('uDrape'),atlas=uniform('uAtlas'),atlasFlag=uniform('uAtlasReady'),contact=uniform('uContact'),pull=uniform('uPull')
 const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([128,128,128,255]));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.uniform1i(atlas,0)
 const unsub=subscribeAtlas(()=>{if(disposed||!atlasImage)return;gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlasImage);ready=1;onTextureReady?.()})
 gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0)
 return {mesh(m:Mesh){gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(m.data),gl.STATIC_DRAW);count=m.data.length/12},draw(x:number,y:number,z:number,p:number,t=0,move=0,drapeValue=.6,preview=false,touch:FabricContact=neutralContact){const d=preview?1:Math.min(devicePixelRatio||1,1.7);const w=Math.max(1,Math.round((canvas.clientWidth||canvas.width||256)*d)),h=Math.max(1,Math.round((canvas.clientHeight||canvas.height||256)*d));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h};gl.viewport(0,0,w,h);gl.clearColor(0,0,0,preview?1:0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform2f(angle,x,y);gl.uniform1f(zoom,z);gl.uniform1f(aspect,w/h);gl.uniform1i(pattern,p);gl.uniform1f(tile,atlasTiles[p]||0);gl.uniform1f(time,t);gl.uniform1f(motion,move);gl.uniform1f(drape,drapeValue);gl.uniform3f(contact,touch.u,touch.v,touch.strength);gl.uniform2f(pull,touch.dx,touch.dy);gl.uniform1f(atlasFlag,ready);canvas.dataset.atlas=ready?'ready':'loading';gl.drawArrays(gl.TRIANGLES,0,count)},dispose(){disposed=true;unsub();gl.deleteTexture(tex);gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(v);gl.deleteShader(f);queueMicrotask(()=>{if(!canvas.isConnected)gl.getExtension("WEBGL_lose_context")?.loseContext()})}}
}

// One shared scratch context produces static floating previews. Only the selected
// object keeps a real-time renderer, avoiding five concurrent WebGL contexts.
let thumbCanvas:HTMLCanvasElement|undefined,thumbRenderer:ReturnType<typeof createRenderer>|undefined
const thumbCache=new Map<string,string>()
function waitAtlas(){if(atlasReady)return Promise.resolve();return new Promise<void>(resolve=>{let off:()=>void=()=>{};const done=()=>{off();resolve()};off=subscribeAtlas(done);setTimeout(done,2200)})}
export async function floatingPreview(kind:'fabric'|'needle'|'machine',entity:Fabric|Needle|Machine,color:string):Promise<string>{
 const key=kind+':'+entity.id+':'+color;const known=thumbCache.get(key);if(known)return known
 if(kind==='fabric')await waitAtlas()
 if(!thumbCanvas){thumbCanvas=document.createElement('canvas');thumbCanvas.width=260;thumbCanvas.height=220;thumbRenderer=createRenderer(thumbCanvas)}
 if(!thumbRenderer)return ''
 const mesh=kind==='fabric'?fabricMesh(entity as Fabric,color,false,true):kind==='needle'?needleMesh(entity as Needle,80):machineMesh(entity as Machine)
 thumbRenderer.mesh(mesh);thumbRenderer.draw(kind==='fabric'?-.40:kind==='needle'?.18:-.45,.17,1.03,kind==='fabric'?patternIndex((entity as Fabric).texture):0,0,0,.6,true)
 const data=thumbCanvas.toDataURL('image/png');thumbCache.set(key,data);if(thumbCache.size>40)thumbCache.delete(thumbCache.keys().next().value!);return data
}
