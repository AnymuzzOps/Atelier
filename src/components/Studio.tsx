import {useEffect,useRef,useState,type CSSProperties,type PointerEvent} from 'react'
import {fabrics,needles,machines} from '../catalog'
import {type Ref,type PersonalState} from '../services'
import type {Fabric,Needle,Machine} from '../data/types'
import {levelLabel} from './Common'
import StudioModel,{type StudioKind,type ModelEntity} from './StudioModel'
const categories=[{kind:'fabric',label:'Géneros'},{kind:'needle',label:'Agujas'},{kind:'machine',label:'Máquinas'}] as const
const lists={fabric:fabrics,needle:needles,machine:machines}
const colors=['#D8C9AF','#D9A7A7','#8DAB92','#557FA4','#A85F42','#343434']
const gaugeMap:Record<string,number[]>={universal:[60,65,70,75,80,90,100,110,120,130],jersey:[70,80,90,100],'punta-bola':[70,80,90],stretch:[65,75,90],jeans:[70,80,90,100,110],microtex:[60,70,80,90,100,110],cuero:[65,80,90,100,110,120],bordado:[75,90],quilting:[75,90],topstitch:[70,80,90,100],doble:[70,80,90],triple:[80],overlock:[70,80,90],industrial:[70,80,90,100,110]}
const gaugeUS:Record<number,number>={60:8,65:9,70:10,75:11,80:12,90:14,100:16,110:18,120:19,130:21}
const systems:Record<string,string>={universal:'130/705 H',jersey:'130/705 H SUK',stretch:'130/705 H-S',jeans:'130/705 H-J',microtex:'130/705 H-M',cuero:'130/705 H LL',bordado:'130/705 H-E',quilting:'130/705 H-Q',topstitch:'130/705 H-N'}
const refSchmetz='https://www.schmetz.com/mm/media/web/7_tochtergesellschaften/bilder_18/schmetz/pdfs_4/datenblaetter/gegenueberstellung/Schmetz_DB_Gegenueberstellung_ES.pdf'
const wrap=(i:number,n:number)=>((i%n)+n)%n
const getColor=(kind:StudioKind,e:ModelEntity,state:PersonalState)=>kind==='fabric'?state.colors[e.id]||(e as Fabric).color:'#D7DCE0'
function GalleryWheel({kind,selected,state,onPick,gauge}:{kind:StudioKind;selected:ModelEntity;state:PersonalState;onPick:(ref:Ref)=>void;gauge:number}){
 const entries=lists[kind],active=Math.max(0,entries.findIndex(e=>e.id===selected.id)),wheel=useRef<HTMLDivElement>(null),lastWheel=useRef(0),drag=useRef<{x:number;y:number}|null>(null),suppressClick=useRef(false)
 const step=(delta:number)=>onPick({kind,id:entries[wrap(active+delta,entries.length)].id})
 const latest=useRef(step);latest.current=step
 useEffect(()=>{const el=wheel.current;if(!el)return;const handler=(e:WheelEvent)=>{e.preventDefault();const delta=e.deltaY||e.deltaX,now=Date.now();if(Math.abs(delta)>3&&now-lastWheel.current>145){lastWheel.current=now;latest.current(delta>0?1:-1)}};el.addEventListener('wheel',handler,{passive:false});return()=>el.removeEventListener('wheel',handler)},[])
 const start=(e:PointerEvent<HTMLDivElement>)=>{drag.current={x:e.clientX,y:e.clientY};suppressClick.current=false}
 const end=(e:PointerEvent<HTMLDivElement>)=>{const v=drag.current;drag.current=null;if(!v)return;const dx=e.clientX-v.x,dy=e.clientY-v.y,delta=Math.abs(dy)>=Math.abs(dx)?dy:dx;if(Math.abs(delta)>25){suppressClick.current=true;step(delta>0?-Math.min(4,Math.ceil(Math.abs(delta)/115)):Math.min(4,Math.ceil(Math.abs(delta)/115)));setTimeout(()=>suppressClick.current=false,200)}}
 return <section className="gallery-rail" aria-label="Ruleta del catálogo">
 <div ref={wheel} className="gallery-wheel" role="group" tabIndex={0} aria-label="Gira o desliza para explorar referencias" onPointerDown={start} onPointerUp={end} onPointerCancel={()=>drag.current=null} onKeyDown={e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowDown'||e.key==='ArrowRight'?1:-1)}}}>
  {[-2,-1,0,1,2].map(offset=>{const e=entries[wrap(active+offset,entries.length)],style={'--offset':offset,'--abs':Math.abs(offset)} as CSSProperties;return offset===0?
  <div key={e.id} className="gallery-object gallery-selected" style={style} aria-current="true"><StudioModel kind={kind} entity={e} color={getColor(kind,e,state)} gauge={gauge}/></div>:
  <button key={e.id} className="gallery-object gallery-preview" style={style} aria-label={'Elegir '+e.name} onClick={()=>{if(!suppressClick.current)onPick({kind,id:e.id})}}><StudioModel kind={kind} entity={e} color={getColor(kind,e,state)} preview/></button>})}
 </div>
 <div className="gallery-indicator"><span>{String(active+1).padStart(2,'0')}<i/> {String(entries.length).padStart(2,'0')}</span><small>Desliza para explorar</small></div>
 </section>
}
function FabricFacts({f,color,onColor}:{f:Fabric;color:string;onColor:(v:string)=>void}){
 return <><dl className="gallery-facts"><div><dt>Grosor</dt><dd>{levelLabel(f.properties.thickness)}</dd></div><div><dt>Elasticidad</dt><dd>{levelLabel(f.properties.elasticity)}</dd></div><div><dt>Caída</dt><dd>{levelLabel(f.properties.drape)}</dd></div></dl>
 <div className="gallery-colors" aria-label="Color de la tela">{colors.map(c=><button key={c} title={c} aria-label={'Elegir color '+c} aria-pressed={color.toUpperCase()===c} style={{background:c}} onClick={()=>onColor(c)}/>)}<label title="Color personalizado" className="gallery-custom"><input aria-label="Color personalizado" type="color" value={color} onChange={e=>onColor(e.target.value.toUpperCase())}/><span>+</span></label></div>
 <span className="gallery-muted">Textura y caída simuladas · no a escala</span></>
}
function NeedleFacts({n,gauge,onGauge}:{n:Needle;gauge:number;onGauge:(v:number)=>void}){
 const known=systems[n.id],sizes=gaugeMap[n.id]||[80]
 return <><label className="gallery-gauge">Calibre <select value={gauge} aria-label="Calibre de aguja" onChange={e=>onGauge(Number(e.target.value))}>{sizes.map(g=><option key={g} value={g}>{g}/{gaugeUS[g]}</option>)}</select></label><dl className="gallery-facts"><div><dt>Diámetro</dt><dd>{(gauge/100).toFixed(2).replace('.',',')} mm</dd></div><div><dt>Punta</dt><dd>{n.point}</dd></div><div><dt>Sistema</dt><dd>{known||'Según la variante'}</dd></div><div><dt>Cabo a ojo</dt><dd>{known?(n.id==='topstitch'?'33,5':'33,9')+' mm':'Según sistema'}</dd></div></dl><span className="gallery-muted">{known?<a href={refSchmetz} target="_blank" rel="noreferrer">Referencia SCHMETZ</a>:'Medidas según fabricante'} · largo total variable</span></>
}
function MachineFacts({m}:{m:Machine}){return <><dl className="gallery-facts"><div><dt>Función</dt><dd>{m.uses.slice(0,2).join(' · ')}</dd></div><div><dt>Partes</dt><dd>{m.parts.slice(0,3).join(' · ')}</dd></div></dl><span className="gallery-muted">Modelo ilustrativo · dimensiones según fabricante</span></>}
type Props={kind:StudioKind;entity:ModelEntity;state:PersonalState;onKind:(k:StudioKind)=>void;onPick:(r:Ref)=>void;onColor:(id:string,hex:string)=>void;onDetails:()=>void}
export default function Studio({kind,entity,state,onKind,onPick,onColor,onDetails}:Props){
 const sizes=gaugeMap[entity.id]||[80],initial=sizes.includes(80)?80:sizes[0]
 const [gauge,setGauge]=useState(initial);useEffect(()=>setGauge(initial),[kind,entity.id])
 const color=getColor(kind,entity,state)
 return <div className="immersive-home"><header className="gallery-top"><span className="gallery-brand">atelier<span>.</span></span><nav className="gallery-tabs" aria-label="Categoría del estudio">{categories.map(({kind:k,label})=><button key={k} aria-pressed={kind===k} onClick={()=>onKind(k)}>{label}</button>)}</nav></header>
 <div className="gallery-hero" aria-label="Estudio de costura Atelier">
  <GalleryWheel kind={kind} selected={entity} state={state} onPick={onPick} gauge={gauge}/>
  <section className="gallery-info" aria-label="Información de la referencia">
   <span className="gallery-eyebrow">{kind==='fabric'?(entity as Fabric).kind:kind==='needle'?'Agujas':'Máquinas'}</span>
   <h1 aria-label={entity.name}><button className="gallery-title" title="Abrir ficha completa" aria-label="Ver ficha completa" onClick={onDetails}>{entity.name}</button></h1>
   <p className="gallery-description">{entity.description}</p>
   {kind==='fabric'?<FabricFacts f={entity as Fabric} color={color} onColor={c=>onColor(entity.id,c)}/>:kind==='needle'?<NeedleFacts n={entity as Needle} gauge={gauge} onGauge={setGauge}/>:<MachineFacts m={entity as Machine}/>}
  </section>
 </div></div>
}
