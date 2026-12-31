import {useEffect,useRef,useState,type CSSProperties,type PointerEvent} from 'react'
import {fabrics} from '../catalog'
import {type PersonalState} from '../services'
import type {Fabric,Needle} from '../data/types'
import {presserFeet,recommendNagoya,type PresserFoot} from '../data/nagoya'
import {RecipeSummary,safeNeedles} from './NagoyaGuide'
import StudioModel from './StudioModel'
import FootIllustration from './FootIllustration'
export type StudioKind='fabric'|'needle'|'foot'
export type StudioEntity=Fabric|Needle|PresserFoot
const categories=[{kind:'fabric',label:'Géneros'},{kind:'needle',label:'Agujas'},{kind:'foot',label:'Prensatelas'}] as const
const lists={fabric:fabrics,needle:safeNeedles,foot:presserFeet}
const colors=['#D8C9AF','#D9A7A7','#8DAB92','#557FA4','#A85F42','#343434']
const gaugeMap:Record<string,number[]>={universal:[65,70,75,80,90,100],jersey:[70,80,90,100],'punta-bola':[70,80,90],stretch:[65,75,90],jeans:[70,80,90,100],microtex:[65,70,80,90,100],cuero:[65,80,90,100],bordado:[75,90],quilting:[75,90],topstitch:[70,80,90,100],doble:[70,80,90]}
const gaugeUS:Record<number,number>={60:8,65:9,70:10,75:11,80:12,90:14,100:16}
const systems:Record<string,string>={universal:'130/705 H',jersey:'130/705 H SUK',stretch:'130/705 H-S',jeans:'130/705 H-J',microtex:'130/705 H-M',cuero:'130/705 H LL',bordado:'130/705 H-E',quilting:'130/705 H-Q',topstitch:'130/705 H-N'}
const refSchmetz='https://www.schmetz.com/mm/media/web/7_tochtergesellschaften/bilder_18/schmetz/pdfs_4/datenblaetter/gegenueberstellung/Schmetz_DB_Gegenueberstellung_ES.pdf'
const wrap=(i:number,n:number)=>((i%n)+n)%n
const getColor=(kind:StudioKind,e:StudioEntity,state:PersonalState)=>kind==='fabric'?state.colors[e.id]||(e as Fabric).color:'#D7DCE0'
function Model({kind,e,state,gauge,preview=false}:{kind:StudioKind;e:StudioEntity;state:PersonalState;gauge?:number;preview?:boolean}){
 return kind==='foot'?<FootIllustration foot={e as PresserFoot} preview={preview}/>:<StudioModel kind={kind} entity={e as Fabric|Needle} color={getColor(kind,e,state)} gauge={gauge} preview={preview}/>
}
function GalleryWheel({kind,selected,state,onPick,gauge}:{kind:StudioKind;selected:StudioEntity;state:PersonalState;onPick:(kind:StudioKind,id:string)=>void;gauge:number}){
 const entries=lists[kind],active=Math.max(0,entries.findIndex(e=>e.id===selected.id)),wheel=useRef<HTMLDivElement>(null),lastWheel=useRef(0),drag=useRef<{x:number;y:number}|null>(null),suppressClick=useRef(false)
 const step=(delta:number)=>onPick(kind,entries[wrap(active+delta,entries.length)].id)
 const latest=useRef(step);latest.current=step
 useEffect(()=>{const el=wheel.current;if(!el)return;const handler=(e:WheelEvent)=>{e.preventDefault();const delta=e.deltaY||e.deltaX,now=Date.now();if(Math.abs(delta)>3&&now-lastWheel.current>145){lastWheel.current=now;latest.current(delta>0?1:-1)}};el.addEventListener('wheel',handler,{passive:false});return()=>el.removeEventListener('wheel',handler)},[])
 const start=(e:PointerEvent<HTMLDivElement>)=>{drag.current={x:e.clientX,y:e.clientY};suppressClick.current=false}
 const end=(e:PointerEvent<HTMLDivElement>)=>{const v=drag.current;drag.current=null;if(!v)return;const dx=e.clientX-v.x,dy=e.clientY-v.y,delta=Math.abs(dy)>=Math.abs(dx)?dy:dx;if(Math.abs(delta)>25){suppressClick.current=true;step(delta>0?-Math.min(4,Math.ceil(Math.abs(delta)/115)):Math.min(4,Math.ceil(Math.abs(delta)/115)));setTimeout(()=>suppressClick.current=false,200)}}
 return <section className="gallery-rail" aria-label="Ruleta del catálogo">
 <div ref={wheel} className="gallery-wheel" role="group" tabIndex={0} aria-label="Gira o desliza para explorar referencias" onPointerDown={start} onPointerUp={end} onPointerCancel={()=>drag.current=null} onKeyDown={e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowDown'||e.key==='ArrowRight'?1:-1)}}}>
  {[-2,-1,0,1,2].map(offset=>{const e=entries[wrap(active+offset,entries.length)],style={'--offset':offset,'--abs':Math.abs(offset)} as CSSProperties;return offset===0?
  <div key={kind+e.id} className="gallery-object gallery-selected" style={style} aria-current="true"><Model kind={kind} e={e} state={state} gauge={gauge}/></div>:
  <button key={kind+e.id} className="gallery-object gallery-preview" style={style} aria-label={'Elegir '+e.name} onClick={()=>{if(!suppressClick.current)onPick(kind,e.id)}}><Model kind={kind} e={e} state={state} preview/></button>})}
 </div>
 <div className="gallery-indicator"><span>{String(active+1).padStart(2,'0')}<i/> {String(entries.length).padStart(2,'0')}</span><small>{kind==='fabric'?'Toca la tela · desliza la ruleta':'Desliza para explorar'}</small></div>
 </section>
}
function FabricColors({color,onColor}:{color:string;onColor:(v:string)=>void}){
 return <div className="gallery-colors" aria-label="Color de la tela">{colors.map(c=><button key={c} title={c} aria-label={'Elegir color '+c} aria-pressed={color.toUpperCase()===c} style={{background:c}} onClick={()=>onColor(c)}/>)}<label title="Color personalizado" className="gallery-custom"><input aria-label="Color personalizado" type="color" value={color} onChange={e=>onColor(e.target.value.toUpperCase())}/><span>+</span></label></div>
}
function NeedleFacts({n,gauge,onGauge,fabric,onDetails}:{n:Needle;gauge:number;onGauge:(v:number)=>void;fabric:Fabric;onDetails:()=>void}){
 const known=systems[n.id],sizes=gaugeMap[n.id]||[80],advice=recommendNagoya(fabric,n.id)
 return <><label className="gallery-gauge">Calibre <select value={gauge} aria-label="Calibre de aguja" onChange={e=>onGauge(Number(e.target.value))}>{sizes.map(g=><option key={g} value={g}>{g}/{gaugeUS[g]}</option>)}</select></label><dl className="gallery-facts"><div><dt>Diámetro</dt><dd>{(gauge/100).toFixed(2).replace('.',',')} mm</dd></div><div><dt>Punta</dt><dd>{n.point}</dd></div><div><dt>Sistema ejemplo</dt><dd>{known||'Según la variante'}</dd></div><div><dt>Cabo a ojo</dt><dd>{known?(n.id==='topstitch'?'33,5':'33,9')+' mm':'Según sistema'}</dd></div></dl>
 <div className="needle-context"><span>Para {fabric.name}</span><strong className={'recipe-status '+advice.status}>{advice.needleId===n.id?'Calibre sugerido: '+advice.gauge:'Sugerida: '+(safeNeedles.find(x=>x.id===advice.needleId)?.name||advice.needleId)}</strong></div>
 <span className="gallery-muted">La SM698 no documenta un código de sistema de aguja; confirma el sistema con Nagoya. {known&&<a href={refSchmetz} target="_blank" rel="noreferrer">Medidas SCHMETZ</a>}</span><button className="recipe-more" onClick={onDetails}>Ver cómo coser <span aria-hidden="true">↗</span></button></>
}
function FootFacts({foot,onDetails}:{foot:PresserFoot;onDetails:()=>void}){
 const original=['universal','ojal'].includes(foot.id)
 return <><div className={'foot-compat '+(original?'original':'optional')}>{original?'Incluido en tu SM698':'Accesorio: verificar compatibilidad'}</div><dl className="gallery-facts"><div><dt>Usos</dt><dd>{foot.uses.slice(0,2).join(' · ')}</dd></div><div><dt>Puntada</dt><dd>{foot.stitches[0]}</dd></div></dl><span className="gallery-muted">{original?'Instalación por encaje según manual.':'No se ha confirmado que encaje en esta máquina. Usa solo accesorios aprobados por Nagoya.'}</span><button className="recipe-more" onClick={onDetails}>Cómo usar e instalar <span aria-hidden="true">↗</span></button></>
}
type Props={kind:StudioKind;entity:StudioEntity;state:PersonalState;fabricContext:Fabric;recipeNeedle?:string;onRecipeNeedle:(id:string)=>void;onKind:(k:StudioKind)=>void;onPick:(k:StudioKind,id:string)=>void;onColor:(id:string,hex:string)=>void;onDetails:()=>void;onMachine:()=>void}
export default function Studio({kind,entity,state,fabricContext,recipeNeedle,onRecipeNeedle,onKind,onPick,onColor,onDetails,onMachine}:Props){
 const sizes=gaugeMap[entity.id]||[80],initial=sizes.includes(80)?80:sizes[0]
 const [gauge,setGauge]=useState(initial);useEffect(()=>setGauge(initial),[kind,entity.id])
 const color=getColor(kind,entity,state)
 return <div className="immersive-home"><header className="gallery-top"><button className="gallery-brand nagoya-brand" aria-label="Guía de la Nagoya SM698" onClick={onMachine}>atelier<span>.</span><small>Nagoya SM698 · 12 puntadas</small></button><nav className="gallery-tabs" aria-label="Categoría del estudio">{categories.map(({kind:k,label})=><button key={k} aria-pressed={kind===k} onClick={()=>onKind(k)}>{label}</button>)}</nav></header>
 <div className={'gallery-hero nagoya-hero kind-'+kind} aria-label="Estudio de costura Atelier">
  <GalleryWheel kind={kind} selected={entity} state={state} onPick={onPick} gauge={gauge}/>
  <section className="gallery-info" aria-label="Información de la referencia">
   <span className="gallery-eyebrow">{kind==='fabric'?(entity as Fabric).kind:kind==='needle'?'Agujas domésticas':'Prensatelas'}</span>
   <h1 aria-label={entity.name}><button className="gallery-title" title="Abrir ficha completa" aria-label="Ver ficha completa" onClick={onDetails}>{entity.name}</button></h1>
   <p className="gallery-description">{entity.description}</p>
   {kind==='fabric'?<><RecipeSummary f={entity as Fabric} needleId={recipeNeedle} onNeedle={onRecipeNeedle} onFoot={id=>onPick('foot',id)} onDetails={onDetails}/><FabricColors color={color} onColor={c=>onColor(entity.id,c)}/><span className="gallery-muted">Textura y caída simuladas · prueba en un retazo</span></>:kind==='needle'?<NeedleFacts n={entity as Needle} gauge={gauge} onGauge={setGauge} fabric={fabricContext} onDetails={onDetails}/>:<FootFacts foot={entity as PresserFoot} onDetails={onDetails}/>}
  </section>
 </div></div>
}
