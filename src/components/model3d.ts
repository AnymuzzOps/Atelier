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
 // Rounded edges produced by a swept superellipse, with genuine depth.
 const [w,h,d]=size.map(v=>v/2);const [x,y,z]=center,col=rgb(color),n=32
 const rings=[[-d,0.88],[-d+.06,1],[d-.06,1],[d,0.88]]
 const get=(ring:number,j:number):V=>{const a=j/n*Math.PI*2,s=rings[ring][1];return [x+Math.sign(Math.cos(a))*Math.pow(Math.abs(Math.cos(a)),.31)*w*s,y+Math.sign(Math.sin(a))*Math.pow(Math.abs(Math.sin(a)),.31)*h*s,z+rings[ring][0]]}
 for(let i=0;i<rings.length-1;i++)for(let j=0;j<n;j++)quad(m,get(i,j),get(i,j+1),get(i+1,j+1),get(i+1,j),col,mat)
 for(let j=0;j<n;j++){triangle(m,[x,y,z+d],get(3,j),get(3,j+1),col,mat);triangle(m,[x,y,z-d],get(0,j+1),get(0,j),col,mat)}
}
const textures:Texture[]=['cotton','linen','silk','wool','coarse','smooth','satin','chiffon','organza','tulle','velvet','corduroy','knit','rib','fleece','denim','twill','canvas','lace','jacquard','felt','leather','coated','neoprene','crepe','terry']
export function patternIndex(texture:Texture){return Math.max(0,textures.indexOf(texture))}
export function fabricMesh(f:Fabric,color:string,flat:boolean):Mesh{
 const m:Mesh={data:[]},col=rgb(color),N=80;const stiffness=1.0-(f.properties.drape/5)*.48
 const pos=(u:number,v:number):V=>{const x=(u-.5)*3.15,y=(v-.5)*2.65
 const wave=flat?.025:Math.sin(u*Math.PI*5.3+v*1.1)*(.12+.27*(1-stiffness))*(.45+v*.55)+Math.sin(v*Math.PI*2.1+u*3)*.1
 return [x+(flat?0:.10*Math.sin(v*4)*(u-.5)),y+(flat?0:.12*Math.sin(u*Math.PI*3.2)*(1-v)),wave]}
 const get=(u:number,v:number):Vertex=>{const p=pos(u,v),n=normal(cross(sub(pos(u+.001,v),p),sub(pos(u,v+.001),p)));return {p,n,uv:[u,v]}}
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const a=get(x/N,y/N),b=get((x+1)/N,y/N),c=get((x+1)/N,(y+1)/N),d=get(x/N,(y+1)/N);[a,b,c,a,c,d].forEach(v=>vert(m,v,col,1))}
 // Visible fabric edge (illustrative thickness, not a measurement).
 const thick=.012+f.properties.thickness*.012
 for(let i=0;i<N;i++){const u=i/N,v=(i+1)/N;for(const [a,b] of [[pos(u,0),pos(v,0)],[pos(v,1),pos(u,1)],[pos(0,v),pos(0,u)],[pos(1,u),pos(1,v)]])quad(m,a,b,[b[0],b[1],b[2]-thick],[a[0],a[1],a[2]-thick],col,1)}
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
 const m:Mesh={data:[]},shell='#E2DDD3',cream='#F3F0E8',edge='#889B8C',steel='#9DA8AE',dark='#414F50'
 const id=e.id,serger=id==='overlock'||id==='collaretera',embro=id==='bordadora',digital=id==='computarizada'||id==='domestica-electronica',industrial=!serger&&!embro&&!id.startsWith('domestica')&&id!=='computarizada'
 roundedBox(m,[0,-1.04,0],[3.05,.23,1.38],shell,0);box(m,[0,-1.18,0],[2.98,.09,1.30],dark,0)
 if(serger){
  roundedBox(m,[.30,-.14,0],[2.40,1.60,1.15],cream,0);roundedBox(m,[-.78,.33,0],[.78,1.20,1.05],shell,0)
  box(m,[-.66,-.70,.25],[.75,.055,.79],steel,2);box(m,[.55,-.46,.62],[1.48,.64,.045],edge,0)
  for(let i=0;i<(id==='overlock'?4:3);i++){const x=-.38+i*.46;cylinder(m,[x,.58,.66],.13,.06,'#647D6C',0,'z');cylinder(m,[x,.95,-.25],.14,.49,['#D29B8F','#E2DAC5','#77988A','#8CA0B2'][i],0);cylinder(m,[x,1.22,-.25],.20,.05,steel,2)}
  cylinder(m,[.54,1.12,-.43],.04,.91,steel,2);box(m,[.54,1.56,-.43],[1.93,.05,.1],steel,2)
  cylinder(m,[-.78,-.25,.36],.027,.43,steel,2);box(m,[-.78,-.53,.36],[.18,.05,.24],steel,2)
 }else{
  const height=industrial?1.35:1.50
  roundedBox(m,[1.02,-.12,0],[.86,height,1.0],cream,0);roundedBox(m,[.02,.70,0],[2.88,.68,1.04],cream,0)
  roundedBox(m,[-1.16,.41,.03],[.54,.78,.99],shell,0)
  if(industrial)box(m,[.70,-.38,.54],[.58,.34,.035],edge,0)
  else box(m,[.22,.42,.54],[.72,.21,.035],edge,0)
  box(m,[-1.10,-.80,.03],[.62,.055,.78],steel,2);box(m,[-1.10,-.45,.17],[.12,.34,.13],steel,2);cylinder(m,[-1.10,-.61,.17],.024,.30,steel,2)
  box(m,[-1.10,-.72,.17],[.21,.055,.29],steel,2)
  cylinder(m,[1.50,.55,0],.34,.20,dark,0,'x');cylinder(m,[1.62,.55,0],.24,.035,steel,2,'x')
  if(digital||embro){roundedBox(m,[.78,.37,.57],[.83,.52,.11],dark,0);box(m,[.78,.40,.64],[.63,.35,.028],'#8FADC0',0);for(let i=0;i<3;i++)cylinder(m,[.50+i*.24,.15,.65],.046,.035,cream,0,'z')}
  else{cylinder(m,[.81,.34,.56],.20,.09,edge,0,'z');cylinder(m,[.81,.34,.61],.11,.016,cream,0,'z');cylinder(m,[.04,.58,.56],.11,.10,steel,2,'z')}
  cylinder(m,[.07,1.09,-.12],.035,.57,steel,2);cylinder(m,[.07,1.27,-.12],.17,.34,'#BA8276',0);cylinder(m,[.07,1.46,-.12],.20,.045,cream,0)
  if(embro){roundedBox(m,[-.25,-.65,.04],[1.38,.10,1.0],edge,0);roundedBox(m,[-.25,-.58,.04],[1.13,.07,.78],'#D9A7A7',1)}
  if(id==='ojal'||id==='botonera'){box(m,[-.87,-.58,.32],[.55,.10,.50],steel,2);box(m,[-.87,-.43,.32],[.36,.12,.27],dark,0)}
  if(id==='doble-arrastre'||id==='triple-arrastre'){box(m,[-.89,-.58,.32],[.36,.20,.28],steel,2);cylinder(m,[-.89,.15,.55],.21,.06,edge,0,'z')}
  if(id==='invisible')roundedBox(m,[-.70,-.55,.19],[.76,.36,.62],edge,0)
 }
 for(const x of [-1.18,1.18])for(const z of [-.45,.45])box(m,[x,-1.27,z],[.24,.12,.23],dark,0)
 return m
}
const vs=`attribute vec3 aPos;attribute vec3 aNormal;attribute vec2 aUV;attribute vec3 aColor;attribute float aMat;
uniform vec2 uAngle;uniform float uZoom;uniform float uAspect;
varying vec3 vN;varying vec3 vColor;varying vec2 vUV;varying float vMat;varying vec3 vPos;
void main(){float c=cos(uAngle.x),s=sin(uAngle.x),p=cos(uAngle.y),q=sin(uAngle.y);
mat3 ry=mat3(c,0.,-s,0.,1.,0.,s,0.,c);mat3 rx=mat3(1.,0.,0.,0.,p,q,0.,-q,p);
vec3 w=rx*ry*aPos;vN=rx*ry*aNormal;vColor=aColor;vUV=aUV;vMat=aMat;vPos=w;
float base=0.49*uZoom;float perspective=5.5/(5.5-w.z);gl_Position=vec4(w.x*base*perspective/max(uAspect,1.),w.y*base*perspective*min(uAspect,1.),-w.z*.12,1.);}`
const fs=`precision mediump float;varying vec3 vN;varying vec3 vColor;varying vec2 vUV;varying float vMat;varying vec3 vPos;uniform int uPattern;
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 n=normalize(vN),l=normalize(vec3(-.5,.75,.82)),v=normalize(vec3(0.,0.,3.)-vPos);if(!gl_FrontFacing)n=-n;
float diffuse=max(0.,dot(n,l));float shine=pow(max(0.,dot(n,normalize(l+v))),vMat>1.5?42.:17.);
vec3 c=vColor;float ambient=.52,light=.55;
if(vMat>.5&&vMat<1.5){vec2 uv=vUV;float freq=125.;float modl=1.;float spec=.04;
if(uPattern==1||uPattern==4||uPattern==17)freq=70.;if(uPattern==3||uPattern==14||uPattern==20||uPattern==25)freq=100.;
float a=sin(uv.x*freq*6.283),b=sin(uv.y*freq*6.283);
float weave=sin(uv.x*freq*3.141)*sin(uv.y*freq*3.141);float fuzz=hash(floor(uv*660.));
modl=.93+.11*max(a,b)+.08*weave+.07*(fuzz-.5);
if(uPattern==15||uPattern==16){modl=.92+.19*sin((uv.x+uv.y*.87)*freq*6.283)+.07*(fuzz-.5);}
if(uPattern==2||uPattern==5||uPattern==6||uPattern==8){modl=.97+.035*a+.025*b;spec=.28;ambient=.65;}
if(uPattern==7||uPattern==9||uPattern==18){float holes=abs(a*b);modl=.9+.25*holes;if(uPattern==9||uPattern==18){if(holes<.09)discard;}}
if(uPattern==10||uPattern==11||uPattern==13){modl=.88+.2*sin(uv.x*53.*6.283)+.10*(fuzz-.5);spec=.12;}
if(uPattern==12||uPattern==13){modl=.94+.15*sin(uv.x*90.*6.283+sin(uv.y*88.*6.283)*1.8)+.06*b;}
if(uPattern==3||uPattern==14||uPattern==20||uPattern==25){modl=.90+.17*(fuzz-.5)+.12*sin((uv.x+uv.y)*340.);}
if(uPattern==21||uPattern==22||uPattern==23||uPattern==24){modl=.93+.09*sin(uv.x*380.+sin(uv.y*350.)*2.)+.07*(fuzz-.5);spec=uPattern==22?.20:.06;}
if(uPattern==19)modl=.95+.13*sin(uv.x*170.+sin(uv.y*93.)*2.)+.08*b;
c*=modl;gl_FragColor=vec4(c*(ambient+light*diffuse)+vec3(spec*shine),1.);return;}
if(vMat>1.5){float env=.55+.35*cos(n.x*8.+n.z*4.);c=c*(.42+.4*diffuse+.32*env)+vec3(.42*shine);}
else c=c*(ambient+light*diffuse)+vec3(.10*shine);
gl_FragColor=vec4(clamp(c,0.,1.),1.);}`
export function createRenderer(canvas:HTMLCanvasElement){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,preserveDrawingBuffer:true});if(!gl)return null
 const shader=(type:number,source:string)=>{const s=gl.createShader(type)!;gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);throw new Error('Shader 3D no disponible')}return s}
 const v=shader(gl.VERTEX_SHADER,vs),f=shader(gl.FRAGMENT_SHADER,fs),program=gl.createProgram()!;gl.attachShader(program,v);gl.attachShader(program,f);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error('Visor no disponible');gl.useProgram(program)
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
 let count=0
 for(const [name,size,offset] of [['aPos',3,0],['aNormal',3,3],['aUV',2,6],['aColor',3,8],['aMat',1,11]] as [string,number,number][]){const loc=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,48,offset*4)}
 const uniform=(name:string)=>gl.getUniformLocation(program,name)
 const angle=uniform('uAngle'),zoom=uniform('uZoom'),aspect=uniform('uAspect'),pattern=uniform('uPattern')
 gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0)
 return {mesh(m:Mesh){gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(m.data),gl.STATIC_DRAW);count=m.data.length/12},draw(x:number,y:number,z:number,p:number){const d=Math.min(devicePixelRatio||1,2);const w=Math.max(1,Math.round(canvas.clientWidth*d)),h=Math.max(1,Math.round(canvas.clientHeight*d));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h};gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform2f(angle,x,y);gl.uniform1f(zoom,z);gl.uniform1f(aspect,w/h);gl.uniform1i(pattern,p);gl.drawArrays(gl.TRIANGLES,0,count)},dispose(){gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(v);gl.deleteShader(f)}}
}
