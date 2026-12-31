import {useEffect,useLayoutEffect,useRef,useState} from 'react'
import {fabrics} from '../catalog'
import {includesQuery,type PersonalState} from '../services'
import type {Fabric,Needle} from '../data/types'
import {presserFeet,recommendNagoya,type PresserFoot} from '../data/nagoya'
import {RecipeSummary,safeNeedles} from './NagoyaGuide'
import StudioModel from './StudioModel'
import FootPhoto,{FootPhotoCredit} from './FootPhoto'
export type StudioKind='fabric'|'needle'|'foot'
export type StudioEntity=Fabric|Needle|PresserFoot
const categories=[{kind:'fabric',label:'Géneros'},{kind:'needle',label:'Agujas'},{kind:'foot',label:'Prensatelas'}] as const
const lists={fabric:fabrics,needle:safeNeedles,foot:presserFeet}
const colors=['#D8C9AF','#D9A7A7','#8DAB92','#557FA4','#A85F42','#343434']
const gaugeMap:Record<string,number[]>={universal:[65,70,75,80,90,100],jersey:[70,80,90,100],'punta-bola':[70,80,90],stretch:[65,75,90],jeans:[70,80,90,100],microtex:[65,70,80,90,100],cuero:[65,80,90,100],bordado:[75,90],quilting:[75,90],topstitch:[70,80,90,100],doble:[70,80,90]}
const gaugeUS:Record<number,number>={60:8,65:9,70:10,75:11,80:12,90:14,100:16}
const systems:Record<string,string>={universal:'130/705 H',jersey:'130/705 H SUK',stretch:'130/705 H-S',jeans:'130/705 H-J',microtex:'130/705 H-M',cuero:'130/705 H LL',bordado:'130/705 H-E',quilting:'130/705 H-Q',topstitch:'130/705 H-N'}
const refSchmetz='https://www.schmetz.com/mm/media/web/7_tochtergesellschaften/bilder_18/schmetz/pdfs_4/datenblaetter/gegenueberstellung/Schmetz_DB_Gegenueberstellung_ES.pdf'
const getColor=(kind:StudioKind,e:StudioEntity,state:PersonalState)=>kind==='fabric'?state.colors[e.id]||(e as Fabric).color:'#D7DCE0'
function Model({kind,e,state,gauge,preview=false}:{kind:StudioKind;e:StudioEntity;state:PersonalState;gauge?:number;preview?:boolean}){
 return kind==='foot'?<FootPhoto foot={e as PresserFoot} preview={preview}/>:<StudioModel kind={kind} entity={e as Fabric|Needle} color={getColor(kind,e,state)} gauge={gauge} preview={preview}/>
}
function Preview({kind,e,state}:{kind:StudioKind;e:StudioEntity;state:PersonalState}){
 const ref=useRef<HTMLDivElement>(null),[visible,setVisible]=useState(false)
 useEffect(()=>{const el=ref.current;if(!el)return;const io=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setVisible(true);io.disconnect()}},{rootMargin:'100px'});io.observe(el);return()=>io.disconnect()},[])
 return <div className="gallery-preview-visual" ref={ref}>{visible&&<Model kind={kind} e={e} state={state} preview/>}</div>
}
function GalleryWheel({kind,selected,state,onPick,gauge}:{kind:StudioKind;selected:StudioEntity;state:PersonalState;onPick:(kind:StudioKind,id:string)=>void;gauge:number}){
 const [query,setQuery]=useState('')
 const entries=lists[kind],filtered=entries.filter(e=>includesQuery(query,[e.name,e.id,...e.aliases])),active=Math.max(0,entries.findIndex(e=>e.id===selected.id)),wheel=useRef<HTMLDivElement>(null),selectedRow=useRef<HTMLDivElement>(null)
 // Scroll real contents, not a simulated five-item wheel. No touch handler
 // intercepts scrolling on previews, labels or the generous side gutter.
 useLayoutEffect(()=>{const el=wheel.current,row=selectedRow.current;if(!el||!row)return;el.scrollTop=Math.max(0,row.offsetTop-(el.clientHeight-row.offsetHeight)/2)},[kind,selected.id])
 useEffect(()=>setQuery(''),[kind])
 const choose=(id:string)=>onPick(kind,id)
 const step=(delta:number)=>{const i=filtered.findIndex(e=>e.id===selected.id);const next=filtered[Math.max(0,Math.min(filtered.length-1,i+delta))];if(next)choose(next.id)}
 return <section className="gallery-rail" aria-label="Catálogo vertical">
 <label className="gallery-search"><span className="gallery-search-icon" aria-hidden="true">⌕</span><input type="search" value={query} onChange={e=>{setQuery(e.target.value);if(wheel.current)wheel.current.scrollTop=0}} placeholder={kind==='fabric'?'Buscar género':kind==='needle'?'Buscar aguja':'Buscar prensatelas'} aria-label={kind==='fabric'?'Buscar géneros':kind==='needle'?'Buscar agujas':'Buscar prensatelas'} /></label>
 <div ref={wheel} className="gallery-wheel" role="group" tabIndex={0} aria-label="Desliza verticalmente para explorar referencias" onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(['ArrowUp','ArrowDown','Home','End'].includes(e.key)){e.preventDefault();if(e.key==='Home'&&filtered[0])choose(filtered[0].id);else if(e.key==='End'&&filtered.length)choose(filtered[filtered.length-1].id);else step(e.key==='ArrowDown'?1:-1)}}}>
 {filtered.length===0&&<p className="gallery-empty">Sin resultados</p>}{filtered.map(e=>e.id===selected.id?
  <div key={kind+e.id} ref={selectedRow} className="gallery-object gallery-selected" aria-current="true"><div className="gallery-selected-visual"><Model kind={kind} e={e} state={state} gauge={gauge}/></div><span className="gallery-object-name">{e.name}</span></div>:
  <button key={kind+e.id} className="gallery-object gallery-preview" aria-label={'Elegir '+e.name} onClick={()=>choose(e.id)}><Preview kind={kind} e={e} state={state}/><span className="gallery-object-name">{e.name}</span></button>)}
 </div>
 <div className="gallery-indicator"><span>{String(active+1).padStart(2,'0')}<i/> {String(entries.length).padStart(2,'0')}</span><small>{query?filtered.length+' resultado(s)':'Desliza ↑ ↓ · toca para elegir'}</small></div>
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
 return <><div className={'foot-compat '+(original?'original':'optional')}>{original?'Incluido en tu SM698':'Accesorio: verificar compatibilidad'}</div><dl className="gallery-facts"><div><dt>Usos</dt><dd>{foot.uses.slice(0,2).join(' · ')}</dd></div><div><dt>Puntada</dt><dd>{foot.stitches[0]}</dd></div></dl><span className="gallery-muted">{original?'Instalación por encaje según manual.':'No se ha confirmado que encaje en esta máquina. Usa solo accesorios aprobados por Nagoya.'}</span><FootPhotoCredit foot={foot}/><button className="recipe-more" onClick={onDetails}>Cómo usar e instalar <span aria-hidden="true">↗</span></button></>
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
