import {useEffect,useMemo,useRef,useState,type PointerEvent as ReactPointerEvent} from 'react'
import type {Fabric,Needle,Machine} from '../data/types'
import {createRenderer,fabricMesh,needleMesh,machineMesh,patternIndex,floatingPreview,type FabricContact} from './model3d'
import Texture from './Texture'
import {EquipmentIllustration} from './Common'
export type StudioKind='fabric'|'needle'|'machine'
export type ModelEntity=Fabric|Needle|Machine
type View=[number,number,number]
const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n))
const emptyTouch=():FabricContact=>({u:.5,v:.5,strength:0,dx:0,dy:0})
const defaultsFor=(k:StudioKind):View=>k==='fabric'?[-.25,.14,1.04]:k==='needle'?[.12,.06,1.12]:[-.44,.19,1.02]
export default function StudioModel({kind,entity,color,gauge=80,flat=false,preview=false}:{kind:StudioKind;entity:ModelEntity;color:string;gauge?:number;flat?:boolean;preview?:boolean}){
 const canvas=useRef<HTMLCanvasElement>(null),renderer=useRef<ReturnType<typeof createRenderer>|null>(null),stage=useRef<HTMLDivElement>(null)
 const pointers=useRef(new Map<number,{x:number;y:number}>()),pinch=useRef<{distance:number;angle:number;view:View;cx:number;cy:number}|null>(null)
 const drag=useRef<{x:number;y:number;view:View;time:number}|null>(null)
 const defaults=defaultsFor(kind)
 const [previewImage,setPreviewImage]=useState(''),[view,setView]=useState<View>(defaults),[fallback,setFallback]=useState(false),[reduced,setReduced]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)
 const targetView=useRef<View>(defaults),renderedView=useRef<View>(defaults)
 const targetTouch=useRef<FabricContact>(emptyTouch()),renderedTouch=useRef<FabricContact>(emptyTouch())
 const motionTime=useRef(0),needsDraw=useRef(true),lastFrame=useRef(0)
 const renderNow=useRef<()=>void>(()=>{})
 const mesh=useMemo(()=>preview?null:kind==='fabric'?fabricMesh(entity as Fabric,color,flat,preview):kind==='needle'?needleMesh(entity as Needle,gauge):machineMesh(entity as Machine),[kind,entity,color,gauge,flat,preview])
 const pattern=kind==='fabric'?patternIndex((entity as Fabric).texture):0
 const drape=kind==='fabric'?(entity as Fabric).properties.drape/5:.3
 const latest=useRef({pattern,drape,flat,reduced,preview,kind,mesh});latest.current={pattern,drape,flat,reduced,preview,kind,mesh}
 const changeView=(next:View)=>{targetView.current=next;setView(next);needsDraw.current=true}
 useEffect(()=>{
   const next=defaultsFor(kind);targetView.current=next;renderedView.current=next;setView(next)
   targetTouch.current=emptyTouch();renderedTouch.current=emptyTouch();pointers.current.clear();pinch.current=null;drag.current=null;needsDraw.current=true;renderNow.current()
 },[kind,entity.id])
 useEffect(()=>{if(!preview)return;let live=true;setPreviewImage('');floatingPreview(kind,entity,color).then(s=>{if(live)setPreviewImage(s)}).catch(()=>{});return()=>{live=false}},[kind,entity,color,preview])
 useEffect(()=>{const m=window.matchMedia('(prefers-reduced-motion: reduce)');const fn=()=>setReduced(m.matches);m.addEventListener?.('change',fn);return()=>m.removeEventListener?.('change',fn)},[])
 useEffect(()=>{
   const c=canvas.current;if(!c)return
   let frame=0,disposed=false,visible=true,lastTick=0
   const draw=()=>{if(disposed||!renderer.current||!visible||document.hidden)return;const s=latest.current,v=renderedView.current
     renderer.current.draw(v[0],v[1],v[2],s.pattern,motionTime.current,s.kind==='fabric'&&!s.reduced&&!s.flat?1:0,s.drape,s.preview,s.kind==='fabric'&&!s.flat?renderedTouch.current:emptyTouch())
     if(stage.current){stage.current.dataset.touchStrength=renderedTouch.current.strength.toFixed(3);stage.current.dataset.motionTime=motionTime.current.toFixed(3)}
     needsDraw.current=false
   }
   renderNow.current=()=>{needsDraw.current=true;if(latest.current.reduced||latest.current.flat){renderedView.current=[...targetView.current];renderedTouch.current={...targetTouch.current}}draw()}
   const init=()=>{
     try{renderer.current?.dispose();renderer.current=null;renderer.current=createRenderer(c,()=>{needsDraw.current=true;renderNow.current()});if(renderer.current&&latest.current.mesh)renderer.current.mesh(latest.current.mesh);setFallback(!renderer.current);needsDraw.current=true;draw()}catch{renderer.current=null;setFallback(true)}
   }
   init()
   const lost=(e:Event)=>{e.preventDefault();setFallback(true);renderer.current?.dispose();renderer.current=null}
   const restored=()=>init()
   c.addEventListener('webglcontextlost',lost);c.addEventListener('webglcontextrestored',restored)
   const io=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible){lastTick=0;needsDraw.current=true}}):null;if(stage.current)io?.observe(stage.current)
   const tick=(now:number)=>{
     if(disposed)return
     // Integrate only visible time, and never recreate motion from time zero when
     // rotating, changing color, resizing or loading the material atlas.
     const dt=lastTick?Math.min((now-lastTick)/1000,.05):0;lastTick=now
     if(visible&&!document.hidden){
       const s=latest.current,active=pointers.current.size>0
       const alpha=s.reduced?1:1-Math.exp(-dt*(active?18:9))
       const prev=renderedView.current,to=targetView.current
       let moving=false
       const lerp=(a:number,b:number,k=alpha)=>{if(Math.abs(b-a)<.0008)return b;moving=true;return a+(b-a)*k}
       renderedView.current=[lerp(prev[0],to[0]),lerp(prev[1],to[1]),lerp(prev[2],to[2])]
       const old=renderedTouch.current,target=targetTouch.current
       const relax=s.reduced?1:1-Math.exp(-dt*(active?15:6))
       renderedTouch.current={u:lerp(old.u,target.u,alpha),v:lerp(old.v,target.v,alpha),strength:lerp(old.strength,target.strength,relax),dx:lerp(old.dx,target.dx,relax),dy:lerp(old.dy,target.dy,relax)}
       const animated=!s.preview&&!s.reduced&&!s.flat&&s.kind==='fabric'
       if(animated)motionTime.current+=dt
       if((needsDraw.current||moving||animated)&&now-lastFrame.current>(active||moving?12:30)){lastFrame.current=now;draw()}
       if(!s.reduced&&!s.flat&&stage.current){
         const f=String(Math.floor(now/150));if(stage.current.dataset.frame!==f)stage.current.dataset.frame=f
       }
     }
     frame=requestAnimationFrame(tick)
   }
   if(!preview)frame=requestAnimationFrame(tick)
   const refresh=()=>{needsDraw.current=true;renderNow.current()}
   const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(refresh):null;ro?.observe(c)
   const visibility=()=>{lastTick=0;needsDraw.current=true};document.addEventListener('visibilitychange',visibility)
   return()=>{disposed=true;cancelAnimationFrame(frame);io?.disconnect();ro?.disconnect();document.removeEventListener('visibilitychange',visibility);c.removeEventListener('webglcontextlost',lost);c.removeEventListener('webglcontextrestored',restored);renderer.current?.dispose();renderer.current=null;renderNow.current=()=>{}}
 },[preview])
 useEffect(()=>{if(mesh)renderer.current?.mesh(mesh);needsDraw.current=true;renderNow.current()},[mesh,pattern])
 useEffect(()=>{if(reduced||flat){targetTouch.current=emptyTouch();renderedTouch.current=emptyTouch()}needsDraw.current=true;renderNow.current()},[reduced,flat])
 const rotate=(d:number)=>{const v=targetView.current;changeView([v[0]+d,v[1],v[2]])}
 const zoom=(d:number)=>{const v=targetView.current;changeView([v[0],v[1],clamp(v[2]+d,.7,2.2)])}
 const metrics=()=>{const [a,b]=[...pointers.current.values()];return a&&b?{distance:Math.hypot(a.x-b.x,a.y-b.y),angle:Math.atan2(b.y-a.y,b.x-a.x),cx:(a.x+b.x)/2,cy:(a.y+b.y)/2}:null}
 const materialPoint=(x:number,y:number,element:HTMLDivElement)=>{
   const r=element.getBoundingClientRect(),v=renderedView.current
   // Project the local swatch into screen space; invert the yaw/pitch scaling
   // approximately so a touch lands where the visible material lies.
   const span=Math.min(r.width,r.height)*.51*v[2]
   return {u:clamp(.5+(x-r.left-r.width/2)/(span*3.10*.5+1)/2/Math.max(.35,Math.abs(Math.cos(v[0]))),.02,.98),v:clamp(.5-(y-r.top-r.height/2)/(span*2.45*.5+1)/2/Math.max(.45,Math.abs(Math.cos(v[1]))),.02,.98)}
 }
 const release=()=>{targetTouch.current={...targetTouch.current,strength:0,dx:0,dy:0};needsDraw.current=true}
 function touchAt(x:number,y:number,element:HTMLDivElement,dx=0,dy=0){
   if(kind!=='fabric'||flat)return
   const p=materialPoint(x,y,element)
   targetTouch.current={...p,strength:.84,dx:clamp(dx,-1,1),dy:clamp(dy,-1,1)}
   // Start at the contact point instead of sweeping a crease from the centre.
   if(renderedTouch.current.strength<.015){renderedTouch.current={...targetTouch.current,strength:reduced?.84:0}}
   needsDraw.current=true
 }
 function down(e:ReactPointerEvent<HTMLDivElement>){
   if(preview||e.button!==0)return;e.stopPropagation()
   pointers.current.set(e.pointerId,{x:e.clientX,y:e.clientY})
   try{e.currentTarget.setPointerCapture(e.pointerId)}catch{/* pointer may already have ended */}
   if(pointers.current.size===2){const m=metrics();if(m)pinch.current={...m,view:[...targetView.current]};drag.current=null;release()}
   else if(pointers.current.size===1){drag.current={x:e.clientX,y:e.clientY,view:[...targetView.current],time:performance.now()};touchAt(e.clientX,e.clientY,e.currentTarget)}
 }
 function move(e:ReactPointerEvent<HTMLDivElement>){
   const previous=pointers.current.get(e.pointerId);if(!previous)return;e.stopPropagation()
   pointers.current.set(e.pointerId,{x:e.clientX,y:e.clientY})
   if(pinch.current&&pointers.current.size>=2){const p=pinch.current,m=metrics();if(!m)return;let angle=m.angle-p.angle;while(angle>Math.PI)angle-=2*Math.PI;while(angle< -Math.PI)angle+=2*Math.PI
     changeView([p.view[0]+angle*.65+(m.cx-p.cx)*.006,clamp(p.view[1]+(m.cy-p.cy)*.007,-1.35,1.35),clamp(p.view[2]*m.distance/Math.max(p.distance,1),.7,2.2)]);return}
   const a=drag.current;if(!a)return
   const dx=e.clientX-a.x,dy=e.clientY-a.y
   const flex=kind==='fabric'&&!flat
   const sensitivity=flex?(e.pointerType==='touch'?.0038:.008):.013
   changeView([a.view[0]+dx*sensitivity,clamp(a.view[1]+dy*sensitivity,-1.35,1.35),targetView.current[2]])
   if(flex)touchAt(e.clientX,e.clientY,e.currentTarget,dx/90,-dy/90)
 }
 function up(e:ReactPointerEvent<HTMLDivElement>){
   if(preview||!pointers.current.has(e.pointerId))return;e.stopPropagation();pointers.current.delete(e.pointerId)
   pinch.current=null;drag.current=null;release()
   // A remaining finger continues naturally after pinching, from the current
   // angle and zoom rather than the original gesture's anchor.
   if(pointers.current.size===1){const p=[...pointers.current.values()][0];drag.current={...p,view:[...targetView.current],time:performance.now()};touchAt(p.x,p.y,e.currentTarget)}
 }
 if(preview)return <div className="floating-model model-preview" aria-hidden="true">{previewImage?<img className="floating-preview-img" src={previewImage} alt=""/>:<div className="floating-fallback">{kind==='fabric'?<Texture type={(entity as Fabric).texture} color={color} label={entity.name}/>:<EquipmentIllustration kind={kind} id={entity.id} large/>}</div>}</div>
 return <div ref={stage} className={'floating-model model-active'+(fallback?' model-fallback-active':'')} role="img" aria-label={'Modelo tridimensional interactivo de '+entity.name} tabIndex={0} data-model-kind={kind} data-yaw={view[0].toFixed(3)} data-zoom={view[2].toFixed(2)} data-motion={!reduced&&!flat?'on':'off'} data-frame="0" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up} onDoubleClick={e=>{e.preventDefault();window.getSelection()?.removeAllRanges();const v=targetView.current;changeView([v[0],v[1],v[2]>1.4?defaults[2]:1.7])}} onKeyDown={e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','0'].includes(e.key)){e.stopPropagation();e.preventDefault();const v=targetView.current;if(e.key==='ArrowLeft')rotate(-.2);if(e.key==='ArrowRight')rotate(.2);if(e.key==='ArrowUp')changeView([v[0],clamp(v[1]+.2,-1.35,1.35),v[2]]);if(e.key==='ArrowDown')changeView([v[0],clamp(v[1]-.2,-1.35,1.35),v[2]]);if(e.key==='+')zoom(.2);if(e.key==='-')zoom(-.2);if(e.key==='0')changeView(defaults)}}}>
   <canvas ref={canvas} className={fallback?'webgl-unavailable':''} aria-hidden="true"/>
   {fallback&&<div className="floating-fallback" style={{transform:'perspective(700px) rotateY('+view[0]+'rad) rotateX('+view[1]+'rad) scale('+view[2]+')'}}>{kind==='fabric'?<Texture type={(entity as Fabric).texture} color={color} label={entity.name}/>:<EquipmentIllustration kind={kind} id={entity.id} large/>}</div>}
 </div>
}
