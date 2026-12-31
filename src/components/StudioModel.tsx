import {useEffect,useMemo,useRef,useState,type PointerEvent as ReactPointerEvent} from 'react'
import type {Fabric,Needle,Machine} from '../data/types'
import {createRenderer,fabricMesh,needleMesh,machineMesh,patternIndex,floatingPreview} from './model3d'
import Texture from './Texture'
import {EquipmentIllustration} from './Common'
export type StudioKind='fabric'|'needle'|'machine'
export type ModelEntity=Fabric|Needle|Machine
export default function StudioModel({kind,entity,color,gauge=80,flat=false,preview=false}:{kind:StudioKind;entity:ModelEntity;color:string;gauge?:number;flat?:boolean;preview?:boolean}){
 const canvas=useRef<HTMLCanvasElement>(null),renderer=useRef<ReturnType<typeof createRenderer>|null>(null),stage=useRef<HTMLDivElement>(null)
 const pointers=useRef(new Map<number,{x:number;y:number}>()),pinch=useRef<{distance:number;zoom:number}|null>(null),drag=useRef<{x:number;y:number;a:number;b:number}|null>(null)
 const defaults=kind==='fabric'?[-.31,.12,1.04]:kind==='needle'?[.12,.06,1.12]:[-.44,.19,1.02]
 const [previewImage,setPreviewImage]=useState(''),[view,setView]=useState(defaults),[fallback,setFallback]=useState(false),[reduced,setReduced]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches)
 const mesh=useMemo(()=>preview?null:kind==='fabric'?fabricMesh(entity as Fabric,color,flat,preview):kind==='needle'?needleMesh(entity as Needle,gauge):machineMesh(entity as Machine),[kind,entity,color,gauge,flat,preview])
 const pattern=kind==='fabric'?patternIndex((entity as Fabric).texture):0
 const drape=kind==='fabric'?(entity as Fabric).properties.drape/5:.3
 const latest=useRef({view,pattern,drape,flat,reduced,preview});latest.current={view,pattern,drape,flat,reduced,preview}
 useEffect(()=>{setView(defaults)},[kind,entity.id])
 useEffect(()=>{if(!preview)return;let live=true;setPreviewImage('');floatingPreview(kind,entity,color).then(s=>{if(live)setPreviewImage(s)}).catch(()=>{});return()=>{live=false}},[kind,entity,color,preview])
 useEffect(()=>{const m=window.matchMedia('(prefers-reduced-motion: reduce)');const fn=()=>setReduced(m.matches);m.addEventListener?.('change',fn);return()=>m.removeEventListener?.('change',fn)},[])
 useEffect(()=>{
   const c=canvas.current;if(!c)return
   try{renderer.current=createRenderer(c,()=>{const s=latest.current;renderer.current?.draw(s.view[0],s.view[1],s.view[2],s.pattern,0,0,s.drape,s.preview)});setFallback(!renderer.current)}catch{setFallback(true)}
   const lost=(e:Event)=>{e.preventDefault();setFallback(true)};c.addEventListener('webglcontextlost',lost)
   let frame=0,last=0,start=performance.now(),disposed=false
   let visible=true;const io=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(([e])=>{visible=e.isIntersecting}):null;if(stage.current)io?.observe(stage.current)
   const draw=(now:number,force=false)=>{const s=latest.current;if(!renderer.current||disposed||!visible||document.hidden)return;const animated=!s.preview&&!s.reduced&&!s.flat
     if(force||animated&&now-last>34){last=now;const t=animated?(now-start)/1000:0;renderer.current.draw(s.view[0],s.view[1],s.view[2],s.pattern,t,animated?1:0,s.drape,s.preview);if(animated&&stage.current&&Math.floor(t*5)!==Number(stage.current.dataset.frame))stage.current.dataset.frame=String(Math.floor(t*5))}
   }
   const tick=(now:number)=>{draw(now);frame=requestAnimationFrame(tick)};if(!preview)frame=requestAnimationFrame(tick)
   const refresh=()=>draw(performance.now(),true)
   const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(refresh):null;ro?.observe(c);const warm=setTimeout(refresh,280),warm2=setTimeout(refresh,1100)
   return()=>{disposed=true;cancelAnimationFrame(frame);clearTimeout(warm);clearTimeout(warm2);io?.disconnect();ro?.disconnect();c.removeEventListener('webglcontextlost',lost);renderer.current?.dispose();renderer.current=null}
 },[preview])
 useEffect(()=>{if(mesh)renderer.current?.mesh(mesh);renderer.current?.draw(view[0],view[1],view[2],pattern,0,0,drape,preview)},[mesh,pattern])
 useEffect(()=>{renderer.current?.draw(view[0],view[1],view[2],pattern,0,0,drape,preview)},[view,pattern,reduced])
 const rotate=(d:number)=>setView(v=>[v[0]+d,v[1],v[2]])
 const zoom=(d:number)=>setView(v=>[v[0],v[1],Math.max(.7,Math.min(2.2,v[2]+d))])
 const distance=()=>{const [a,b]=[...pointers.current.values()];return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0}
 function down(e:ReactPointerEvent<HTMLDivElement>){if(preview||e.button!==0)return;e.stopPropagation();pointers.current.set(e.pointerId,{x:e.clientX,y:e.clientY});e.currentTarget.setPointerCapture(e.pointerId);if(pointers.current.size===2){pinch.current={distance:distance(),zoom:view[2]};drag.current=null}else drag.current={x:e.clientX,y:e.clientY,a:view[0],b:view[1]}}
 function move(e:ReactPointerEvent<HTMLDivElement>){if(!pointers.current.has(e.pointerId))return;e.stopPropagation();pointers.current.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pinch.current&&pointers.current.size===2){const p=pinch.current,d=distance();setView(v=>[v[0],v[1],Math.max(.7,Math.min(2.2,p.zoom*d/Math.max(p.distance,1))) ]);return}const a=drag.current;if(a)setView(v=>[a.a+(e.clientX-a.x)*.013,Math.max(-1.35,Math.min(1.35,a.b+(e.clientY-a.y)*.013)),v[2]])}
 function up(e:ReactPointerEvent<HTMLDivElement>){if(preview)return;e.stopPropagation();pointers.current.delete(e.pointerId);drag.current=null;pinch.current=null}
 if(preview)return <div className="floating-model model-preview" aria-hidden="true">{previewImage?<img className="floating-preview-img" src={previewImage} alt=""/>:<div className="floating-fallback">{kind==='fabric'?<Texture type={(entity as Fabric).texture} color={color} label={entity.name}/>:<EquipmentIllustration kind={kind} id={entity.id} large/>}</div>}</div>
 return <div ref={stage} className={'floating-model '+(preview?'model-preview':'model-active')+(fallback?' model-fallback-active':'')} role={preview?undefined:'img'} aria-label={preview?undefined:'Modelo tridimensional interactivo de '+entity.name} tabIndex={preview?undefined:0} data-model-kind={kind} data-yaw={view[0].toFixed(3)} data-zoom={view[2].toFixed(2)} data-motion={!preview&&!reduced&&!flat?'on':'off'} data-frame="0" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onDoubleClick={e=>{e.preventDefault();window.getSelection()?.removeAllRanges();if(!preview)setView(v=>[v[0],v[1],v[2]>1.4?defaults[2]:1.7])}} onKeyDown={e=>{if(!preview&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','0'].includes(e.key)){e.stopPropagation();e.preventDefault();if(e.key==='ArrowLeft')rotate(-.2);if(e.key==='ArrowRight')rotate(.2);if(e.key==='ArrowUp')setView(v=>[v[0],Math.min(1.35,v[1]+.2),v[2]]);if(e.key==='ArrowDown')setView(v=>[v[0],Math.max(-1.35,v[1]-.2),v[2]]);if(e.key==='+')zoom(.2);if(e.key==='-')zoom(-.2);if(e.key==='0')setView(defaults)}}}>
   <canvas ref={canvas} className={fallback?'webgl-unavailable':''} aria-hidden="true"/>
   {fallback&&<div className="floating-fallback" style={{transform:'perspective(700px) rotateY('+view[0]+'rad) rotateX('+view[1]+'rad) scale('+view[2]+')'}}>{kind==='fabric'?<Texture type={(entity as Fabric).texture} color={color} label={entity.name}/>:<EquipmentIllustration kind={kind} id={entity.id} large/>}</div>}
 </div>
}
