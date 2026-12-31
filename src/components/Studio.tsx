import {useEffect,useMemo,useRef,useState,type CSSProperties,type PointerEvent} from 'react'
import {ChevronUp,ChevronDown,ChevronLeft,ChevronRight,Layers3,Scissors,Factory,Heart,GitCompare,RotateCcw,Ruler,Info,Search,ArrowUpRight} from 'lucide-react'
import {fabrics,needles,machines,labels} from '../catalog'
import {includesQuery,normalize,validHex,type Ref,type PersonalState} from '../services'
import type {Fabric,Needle,Machine} from '../data/types'
import {Difficulty,EquipmentIllustration,levelLabel} from './Common'
import Texture from './Texture'
import StudioModel,{type StudioKind,type ModelEntity} from './StudioModel'
const categories=[{kind:'fabric',label:'Géneros',icon:Layers3},{kind:'needle',label:'Agujas',icon:Scissors},{kind:'machine',label:'Máquinas',icon:Factory}] as const
const lists={fabric:fabrics,needle:needles,machine:machines}
const colors=['#E7D8C5','#D9A7A7','#A8B5A2','#C58B70','#536B87','#343434','#FAF7F2']
const gaugeMap:Record<string,number[]>={universal:[60,65,70,75,80,90,100,110,120,130],jersey:[70,80,90,100],'punta-bola':[70,80,90],stretch:[65,75,90],jeans:[70,80,90,100,110],microtex:[60,70,80,90,100,110],cuero:[65,80,90,100,110,120],bordado:[75,90],quilting:[75,90],topstitch:[70,80,90,100],doble:[70,80,90],triple:[80],overlock:[70,80,90],industrial:[70,80,90,100,110]}
const gaugeUS:Record<number,number>={60:8,65:9,70:10,75:11,80:12,90:14,100:16,110:18,120:19,130:21}
const systems:Record<string,string>={universal:'130/705 H',jersey:'130/705 H SUK',stretch:'130/705 H-S',jeans:'130/705 H-J',microtex:'130/705 H-M',cuero:'130/705 H LL',bordado:'130/705 H-E',quilting:'130/705 H-Q',topstitch:'130/705 H-N'}
const refSchmetz='https://www.schmetz.com/mm/media/web/7_tochtergesellschaften/bilder_18/schmetz/pdfs_4/datenblaetter/gegenueberstellung/Schmetz_DB_Gegenueberstellung_ES.pdf'
const wrap=(i:number,n:number)=>((i%n)+n)%n
function wheelSearch(kind:StudioKind,query:string){
 const q=normalize(query)
 const score=(e:ModelEntity)=>{const names=[e.name,e.id,...e.aliases].map(normalize);return names.some(n=>n===q)?0:names.some(n=>n.startsWith(q))?1:includesQuery(query,names)?2:3}
 return lists[kind].filter(e=>includesQuery(query,[e.name,e.id,...e.aliases,e.description])).sort((a,b)=>q?score(a)-score(b):0)
}
function Tile({kind,e,state}:{kind:StudioKind;e:ModelEntity;state:PersonalState}){return <span className="wheel-thumb">{kind==='fabric'?<Texture type={(e as Fabric).texture} color={state.colors[e.id]||(e as Fabric).color} label={e.name}/>:<EquipmentIllustration kind={kind} id={e.id}/>}</span>}
function Wheel({kind,selected,state,onPick}:{kind:StudioKind;selected:ModelEntity;state:PersonalState;onPick:(ref:Ref)=>void}){
 const [q,setQ]=useState(''),wheelRef=useRef<HTMLDivElement>(null),drag=useRef<{x:number;y:number}|null>(null),lastWheel=useRef(0),dragged=useRef(false)
 const entries=useMemo(()=>wheelSearch(kind,q),[kind,q]);const active=Math.max(0,entries.findIndex(e=>e.id===selected.id))
 useEffect(()=>setQ(''),[kind])
 const step=(delta:number)=>{if(!entries.length)return;const e=entries[wrap(active+delta,entries.length)];onPick({kind,id:e.id})}
 const stepRef=useRef(step);stepRef.current=step
 const countRef=useRef(entries.length);countRef.current=entries.length
 useEffect(()=>{const wheel=wheelRef.current;if(!wheel)return;const handler=(e:WheelEvent)=>{if(countRef.current<2)return;e.preventDefault();const now=Date.now();const delta=e.deltaY||e.deltaX;if(Math.abs(delta)>2&&now-lastWheel.current>125){lastWheel.current=now;stepRef.current(delta>0?1:-1)}};wheel.addEventListener('wheel',handler,{passive:false});return()=>wheel.removeEventListener('wheel',handler)},[])
 const pick=(e:ModelEntity)=>onPick({kind,id:e.id})
 function start(e:PointerEvent<HTMLDivElement>){drag.current={x:e.clientX,y:e.clientY};dragged.current=false}
 function end(e:PointerEvent<HTMLDivElement>){const a=drag.current;drag.current=null;if(!a)return;const dx=e.clientX-a.x,dy=e.clientY-a.y;const delta=Math.abs(dy)>Math.abs(dx)?dy:dx;if(Math.abs(delta)>28){dragged.current=true;step(delta>0?-Math.min(4,Math.ceil(Math.abs(delta)/95)):Math.min(4,Math.ceil(Math.abs(delta)/95)));setTimeout(()=>dragged.current=false,150)}}
 const visible=entries.length>5?[-2,-1,0,1,2].map(i=>({e:entries[wrap(active+i,entries.length)],offset:i})):entries.map((e,i)=>({e,offset:i-active}))
 return <aside className="studio-wheel-panel" aria-label="Ruleta del catálogo">
  <div className="wheel-heading"><span className="studio-kicker">MUESTRARIO</span><h2>{labels[kind]}</h2><span className="wheel-count">{entries.length} / {lists[kind].length} referencias</span></div>
  <label className="wheel-search"><Search size={16}/><input aria-label="Buscar en ruleta" placeholder={'Buscar '+labels[kind].toLowerCase()+'…'} value={q} onChange={e=>{const value=e.target.value;setQ(value);const a=wheelSearch(kind,value);if(value.trim()&&a.length&&a[0].id!==selected.id)pick(a[0])}}/></label>
  <div className="wheel-control"><button className="wheel-step" type="button" aria-label="Anterior en ruleta" onClick={()=>step(-1)} disabled={entries.length<2}><ChevronUp className="wheel-vertical" size={22}/><ChevronLeft className="wheel-horizontal" size={22}/></button>
  <div ref={wheelRef} className="wheel-arc" role="group" tabIndex={0} aria-label="Gira la ruleta con el ratón o desliza" onPointerDown={start} onPointerUp={end} onPointerCancel={()=>drag.current=null} onKeyDown={e=>{if(['ArrowDown','ArrowRight','ArrowUp','ArrowLeft'].includes(e.key)){e.preventDefault();step(e.key==='ArrowDown'||e.key==='ArrowRight'?1:-1)}}}>
   <div className="wheel-ring" aria-hidden="true"/>
   {visible.map(({e,offset})=><button key={e.id} className={'wheel-item '+(e.id===selected.id?'wheel-active':'')} style={{'--offset':offset,'--arc':Math.abs(offset)} as CSSProperties} aria-label={'Elegir '+e.name} aria-pressed={e.id===selected.id} onClick={()=>{if(!dragged.current)pick(e)}}><Tile kind={kind} e={e} state={state}/><span>{e.name}</span></button>)}
   {!entries.length&&<p className="wheel-empty">Sin coincidencias</p>}
  </div><button className="wheel-step" type="button" aria-label="Siguiente en ruleta" onClick={()=>step(1)} disabled={entries.length<2}><ChevronDown className="wheel-vertical" size={22}/><ChevronRight className="wheel-horizontal" size={22}/></button></div>
  <div className="wheel-footer"><span>{entries.length?String(active+1).padStart(2,'0'):'00'} / {String(entries.length).padStart(2,'0')}</span><small>Gira o desliza para explorar</small></div>
  <label className="wheel-direct">Ir a una referencia<select aria-label="Seleccionar referencia" value={selected.id} onChange={e=>onPick({kind,id:e.target.value})}>{lists[kind].map(e=><option value={e.id} key={e.id}>{e.name}</option>)}</select></label>
 </aside>
}
function NeedleMeasurements({n,gauge,onGauge}:{n:Needle;gauge:number;onGauge:(v:number)=>void}){
 const known=systems[n.id],length=n.id==='topstitch'?'33,5':'33,9',sizes=gaugeMap[n.id]||[80]
 return <><div className="studio-label">CALIBRE NOMINAL <span>NM / US</span></div><div className="gauge-list" role="group" aria-label="Calibre de aguja">{sizes.map(g=><button key={g} aria-pressed={g===gauge} onClick={()=>onGauge(g)}>{g}/{gaugeUS[g]}</button>)}</div>
 <dl className="measure-grid"><div><dt>Diámetro del cuerpo</dt><dd>{(gauge/100).toFixed(2).replace('.',',')} mm</dd></div><div><dt>Tipo de punta</dt><dd>{n.point}</dd></div><div><dt>Sistema</dt><dd>{known||'Según variante y máquina'}</dd></div><div><dt>Longitud cabo a ojo</dt><dd>{known?length+' mm':'Según sistema exacto'}</dd></div>{known&&<div><dt>Diámetro del cabo</dt><dd>2,04 mm</dd></div>}<div><dt>Largo total</dt><dd>Consultar ficha del modelo</dd></div></dl>
 <p className="studio-note"><Ruler size={14}/> El calibre modifica el grosor ilustrado, no el largo. {known?<><a href={refSchmetz} target="_blank" rel="noreferrer">Medidas de referencia SCHMETZ</a>; no son dimensiones universales.</>:'Los calibres son ejemplos; verifica disponibilidad y sistema.'}</p></>
}
function FabricControls({f,color,onColor,flat,onFlat}:{f:Fabric;color:string;onColor:(c:string)=>void;flat:boolean;onFlat:(v:boolean)=>void}){
 const [hex,setHex]=useState(color);useEffect(()=>setHex(color.toUpperCase()),[color])
 return <><div className="studio-label">COLOR <button onClick={()=>onColor(f.color)} aria-label="Restaurar color"><RotateCcw size={15}/> Restaurar</button></div><div className="studio-colors">{colors.map(c=><button key={c} title={c} aria-label={'Elegir color '+c} aria-pressed={color.toUpperCase()===c} style={{background:c}} onClick={()=>onColor(c)}/>)}<label className="studio-custom-color" title="Color personalizado"><input type="color" aria-label="Color personalizado" value={color} onChange={e=>onColor(e.target.value.toUpperCase())}/><span>+</span></label></div><label className="studio-hex">HEX <input aria-label="Código hexadecimal" value={hex} maxLength={7} onChange={e=>{setHex(e.target.value);if(validHex(e.target.value))onColor(e.target.value.toUpperCase())}} onBlur={()=>{if(!validHex(hex))setHex(color.toUpperCase())}}/></label>
 <div className="studio-label">VISUALIZACIÓN <span>Simulación</span></div><div className="studio-segment"><button aria-pressed={!flat} onClick={()=>onFlat(false)}>Caída 3D</button><button aria-pressed={flat} onClick={()=>onFlat(true)}>Extendido</button></div>
 <dl className="measure-grid"><div><dt>Grosor</dt><dd>{levelLabel(f.properties.thickness)} · {f.properties.thickness}/5</dd></div><div><dt>Elasticidad</dt><dd>{levelLabel(f.properties.elasticity)}</dd></div><div><dt>Caída</dt><dd>{levelLabel(f.properties.drape)}</dd></div><div><dt>Muestra</dt><dd>Proporción ilustrativa</dd></div></dl><p className="studio-note"><Ruler size={14}/> Grosor, ancho y gramaje reales dependen de la tela y el fabricante. No es una fotografía ni una escala física.</p></>
}
type Props={kind:StudioKind;entity:ModelEntity;state:PersonalState;onKind:(k:StudioKind)=>void;onPick:(r:Ref)=>void;onColor:(id:string,hex:string)=>void;onFavorite:(r:Ref)=>void;onCompare:(r:Ref)=>void;isCompared:(r:Ref)=>boolean;onDetails:()=>void}
export default function Studio({kind,entity,state,onKind,onPick,onColor,onFavorite,onCompare,isCompared,onDetails}:Props){
 const [flat,setFlat]=useState(false),[gauge,setGauge]=useState(80);const ref={kind,id:entity.id} as Ref,color=kind==='fabric'?state.colors[entity.id]||(entity as Fabric).color:'#D7DCE0'
 useEffect(()=>{setFlat(false);if(kind==='needle'){const gs=gaugeMap[entity.id]||[80];setGauge(gs.includes(80)?80:gs[0])}},[kind,entity.id])
 const fav=state.favorites.some(r=>r.kind===kind&&r.id===entity.id)
 return <div className="studio-home"><header className="studio-intro"><div><span className="studio-kicker">ATELIER / ESTUDIO</span><h1>Explora, toca, crea.</h1><p>Tu biblioteca interactiva de costura.</p></div><div className="studio-category-tabs" role="group" aria-label="Categoría del estudio">{categories.map(({kind:k,label,icon:Icon})=><button key={k} aria-pressed={kind===k} onClick={()=>onKind(k)}><Icon size={18}/><span>{label}</span></button>)}</div></header>
  <div className="studio-layout"><Wheel kind={kind} selected={entity} state={state} onPick={onPick}/>
  <section className="studio-display" aria-label="Referencia seleccionada"><div className="studio-object-head"><div><span className="studio-kicker">{kind==='fabric'?(entity as Fabric).kind:kind==='needle'?'AGUJAS':'MÁQUINAS'}</span><h2>{entity.name}</h2></div><div className="studio-object-actions"><button title={fav?'Quitar de favoritos':'Agregar a favoritos'} aria-label={(fav?'Quitar de favoritos ':'Agregar a favoritos ')+entity.name} aria-pressed={fav} onClick={()=>onFavorite(ref)}><Heart size={19}/></button><button title="Comparar" aria-label={'Comparar '+entity.name} aria-pressed={isCompared(ref)} onClick={()=>onCompare(ref)}><GitCompare size={19}/></button></div></div>
  <StudioModel key={kind} kind={kind} entity={entity} color={color} gauge={gauge} flat={flat}/>
  <div className="studio-model-caption"><span>{kind==='fabric'?'Simulación de trama, relieve y caída':kind==='needle'?'Geometría didáctica, grosor exagerado para visualizar':'Modelo genérico, no representa una marca'}</span><span>01 / 3D</span></div></section>
  <section className="studio-inspector" aria-label="Características de la referencia"><span className="studio-kicker">FICHA RÁPIDA</span><h2>Al detalle</h2><p className="studio-description">{entity.description}</p>
  {kind==='fabric'?<FabricControls f={entity as Fabric} color={color} onColor={c=>onColor(entity.id,c)} flat={flat} onFlat={setFlat}/>:kind==='needle'?<NeedleMeasurements n={entity as Needle} gauge={gauge} onGauge={setGauge}/>:<><div className="studio-label">FUNCIONAMIENTO</div><p className="studio-note">{(entity as Machine).operation}</p><dl className="measure-grid"><div><dt>Aplicaciones</dt><dd>{(entity as Machine).uses.slice(0,2).join(' · ')}</dd></div><div><dt>Medidas físicas</dt><dd>Dependen del modelo</dd></div><div><dt>Partes destacadas</dt><dd>{(entity as Machine).parts.slice(0,3).join(' · ')}</dd></div></dl><p className="studio-note"><Info size={14}/> Revisa el manual para dimensiones y sistemas compatibles.</p></>}
  <Difficulty level={kind==='fabric'?(entity as Fabric).properties.difficulty:(entity as Needle|Machine).difficulty}/>
  <button className="studio-detail-button" onClick={onDetails}>Ver ficha completa <ArrowUpRight size={18}/></button></section></div>
  <footer className="studio-footer"><span>Aprende, crea y cose.</span><span>Modelos originales · no a escala · referencias educativas</span></footer></div>
}
