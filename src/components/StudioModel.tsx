import {useEffect,useMemo,useRef,useState,type PointerEvent as ReactPointerEvent} from 'react'
import {RotateCcw,RotateCw,ZoomIn,ZoomOut,Move,Box,Maximize2,Minimize2} from 'lucide-react'
import type {Fabric,Needle,Machine} from '../data/types'
import {createRenderer,fabricMesh,needleMesh,machineMesh,patternIndex} from './model3d'
import Texture from './Texture'
import {EquipmentIllustration} from './Common'
export type StudioKind='fabric'|'needle'|'machine'
export type ModelEntity=Fabric|Needle|Machine
export default function StudioModel({kind,entity,color,gauge=80,flat=false}:{kind:StudioKind;entity:ModelEntity;color:string;gauge?:number;flat?:boolean}){
 const canvas=useRef<HTMLCanvasElement>(null),renderer=useRef<ReturnType<typeof createRenderer>|null>(null),drag=useRef<{x:number;y:number;a:number;b:number}|null>(null)
 const defaults=kind==='fabric'?[-.23,.17,1]:kind==='needle'?[.05,.02,1.15]:[-.32,.12,1]
 const [view,setView]=useState(defaults),[fallback,setFallback]=useState(false),[expanded,setExpanded]=useState(false)
 const mesh=useMemo(()=>kind==='fabric'?fabricMesh(entity as Fabric,color,flat):kind==='needle'?needleMesh(entity as Needle,gauge):machineMesh(entity as Machine),[kind,entity,color,gauge,flat])
 const pattern=kind==='fabric'?patternIndex((entity as Fabric).texture):0
 useEffect(()=>{setView(defaults);setExpanded(false)},[kind,entity.id])
 useEffect(()=>{const c=canvas.current;if(!c)return;try{renderer.current=createRenderer(c);setFallback(!renderer.current)}catch{setFallback(true)}const lost=(e:Event)=>{e.preventDefault();setFallback(true)};c.addEventListener('webglcontextlost',lost);return()=>{c.removeEventListener('webglcontextlost',lost);renderer.current?.dispose();renderer.current=null}},[])
 useEffect(()=>{renderer.current?.mesh(mesh);renderer.current?.draw(...view as [number,number,number],pattern)},[mesh,pattern])
 useEffect(()=>{const draw=()=>renderer.current?.draw(...view as [number,number,number],pattern);draw();const c=canvas.current;const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(draw):null;if(c)ro?.observe(c);return()=>ro?.disconnect()},[view,pattern])
 const rotate=(d:number)=>setView(v=>[v[0]+d,v[1],v[2]])
 const zoom=(d:number)=>setView(v=>[v[0],v[1],Math.max(.62,Math.min(2.4,v[2]+d))])
 function down(e:ReactPointerEvent<HTMLDivElement>){if(e.button!==0)return;drag.current={x:e.clientX,y:e.clientY,a:view[0],b:view[1]};e.currentTarget.setPointerCapture(e.pointerId)}
 function move(e:ReactPointerEvent<HTMLDivElement>){const a=drag.current;if(!a)return;setView(v=>[a.a+(e.clientX-a.x)*.012,Math.max(-1.35,Math.min(1.35,a.b+(e.clientY-a.y)*.012)),v[2]])}
 return <section className={'studio-model '+(expanded?'model-expanded':'')} aria-label="Visor tridimensional">
  <div className="model-tools-top"><span><Box size={16}/>{fallback?'Ilustración alternativa':'MODELO 3D'}</span><button type="button" aria-label={expanded?'Reducir visor':'Ampliar visor'} title={expanded?'Reducir visor':'Ampliar visor'} onClick={()=>setExpanded(v=>!v)}>{expanded?<Minimize2 size={18}/>:<Maximize2 size={18}/>}</button></div>
  <div className="model-stage" role="img" aria-label={'Modelo interactivo de '+entity.name} tabIndex={0} data-model-kind={kind} data-yaw={view[0].toFixed(3)} data-zoom={view[2].toFixed(2)} onPointerDown={down} onPointerMove={move} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null} onKeyDown={e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-'].includes(e.key)){e.preventDefault();if(e.key==='ArrowLeft')rotate(-.2);if(e.key==='ArrowRight')rotate(.2);if(e.key==='ArrowUp')setView(v=>[v[0],Math.min(1.35,v[1]+.2),v[2]]);if(e.key==='ArrowDown')setView(v=>[v[0],Math.max(-1.35,v[1]-.2),v[2]]);if(e.key==='+')zoom(.2);if(e.key==='-')zoom(-.2)}}}>
   <div className="model-shadow"/><canvas ref={canvas} className={fallback?'webgl-unavailable':''} aria-hidden="true"/>
   {fallback&&<div className="model-fallback" style={{transform:'perspective(700px) rotateY('+view[0]+'rad) rotateX('+view[1]+'rad) scale('+view[2]+')'}}>{kind==='fabric'?<Texture type={(entity as Fabric).texture} color={color} label={entity.name}/>:<EquipmentIllustration kind={kind} id={entity.id} large/>}</div>}
   {kind==='needle'&&<div className="model-ruler" aria-hidden="true"><span>Cabo</span><i/><span>Ojo</span><i/><span>Punta</span></div>}
  </div>
  <div className="model-tools-bottom"><span><Move size={15}/> Arrastra para girar</span><div><button type="button" aria-label="Girar a la izquierda" onClick={()=>rotate(-.3)}><RotateCcw size={17}/></button><button type="button" aria-label="Girar a la derecha" onClick={()=>rotate(.3)}><RotateCw size={17}/></button><button type="button" aria-label="Alejar modelo" onClick={()=>zoom(-.2)}><ZoomOut size={17}/></button><button type="button" aria-label="Acercar modelo" onClick={()=>zoom(.2)}><ZoomIn size={17}/></button><button type="button" className="reset-view" aria-label="Restablecer vista" onClick={()=>setView(defaults)}>1:1</button></div></div>
 </section>
}
