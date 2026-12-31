import {BookOpen, Check, ChevronDown, CircleHelp, Factory, Layers3, Scissors, Sparkles, Star, X, ArrowRight} from 'lucide-react'
import {useId,type ReactNode} from 'react'
import type {Level,Source} from '../data/types'
import type {Kind,Ref} from '../services'
import type {Compatibility} from '../services'
import {itemName} from '../catalog'
export const levelLabel=(n:number)=>['','Muy bajo','Bajo','Medio','Alto','Muy alto'][Math.max(1,Math.min(5,n))]
export const difficultyLabel=(n:number)=>n<=2?'Inicial':n===3?'Intermedio':'Avanzado'
export function Difficulty({level}:{level:Level}){return <span className={'difficulty difficulty-'+level} aria-label={'Dificultad '+difficultyLabel(level)}>{Array.from({length:5},(_,i)=><span key={i} className={i<level?'lit':''}/>)} <small>{difficultyLabel(level)}</small></span>}
export function IconFor({kind,size=18}:{kind:Kind,size?:number}){return kind==='fabric'?<Layers3 size={size}/>:kind==='needle'?<Scissors size={size}/>:kind==='machine'?<Factory size={size}/>:kind==='lesson'?<BookOpen size={size}/>:kind==='project'?<Sparkles size={size}/>:<CircleHelp size={size}/>}
export function EquipmentIllustration({kind,id,large=false}:{kind:'needle'|'machine';id:string;large?:boolean}){
 const uid=useId().replace(/:/g,'');const steel='steel-'+uid;
 const needle=kind==='needle', twin=['doble','triple'].includes(id),ball=['jersey','punta-bola','stretch'].includes(id),industrial=id==='industrial'||id==='overlock',cutting=id==='cuero',slender=id==='microtex',eye=id==='topstitch'||id==='bordado';
 const over=id==='overlock'||id==='collaretera',industrialMachine=['recta-industrial','doble-arrastre','triple-arrastre','invisible','ojal','botonera'].includes(id);
 return <svg className={large?'equipment-illustration large':'equipment-illustration'} viewBox="0 0 120 100" role="img" aria-label={'Ilustración esquemática '+(needle?'de aguja':'de máquina de coser')}>
 <defs><linearGradient id={steel}><stop offset="0" stopColor="#92958e"/><stop offset=".42" stopColor="#f3f1eb"/><stop offset="1" stopColor="#737970"/></linearGradient></defs>
 {needle?<g transform="translate(60 50) rotate(32) translate(-60 -50)" strokeLinecap="round" strokeLinejoin="round">
 {Array.from({length:id==='triple'?3:twin?2:1},(_,i)=>{const offset=(i-(id==='triple'?1:twin?0.5:0))*12;return <g key={i} transform={'translate('+offset+' 0)'}><rect x="56" y={industrial?9:11} width="8" height="21" rx={industrial?4:1} fill={'url(#'+steel+')'} stroke="#777b72"/><path d={ball?'M58 33 L58 77 Q58 85 60 87 Q62 85 62 77 L62 33 Z':cutting?'M58 33 L58 75 L60 89 L64 75 L62 33Z':slender?'M59 33 L59 82 L60 94 L61 82 L61 33Z':'M58 33 L58 80 L60 90 L62 80 L62 33Z'} fill={'url(#'+steel+')'} stroke="#737970" strokeWidth=".8"/><ellipse cx="60" cy={eye?73:76} rx={eye?1.65:1.1} ry={eye?7:4.5} fill="#575c54"/>{id==='stretch'&&<path d="M58 67h4" stroke="#8c6d59" strokeWidth="1.3"/>}{id==='jeans'&&<path d="M59 37v30" stroke="#737c8b" strokeWidth="1.6"/>}</g>})}{twin&&<rect x={id==='triple'?43:47} y="29" width={id==='triple'?34:26} height="5" rx="2" fill="#c58b70"/>}</g>:
 <g stroke="#575a51" strokeWidth="1.8" strokeLinejoin="round">
 {industrialMachine&&<><path d="M7 79 H113 V85 H7ZM20 85v10M100 85v10" fill="#a8b5a2"/><path d="M16 95h88" stroke="#a8b5a2"/></>}
 <path d="M12 77 H108 V84 H12Z" fill="#a8b5a2"/>
 {over?<path d="M37 69 V36 Q38 18 58 20 H95 Q105 20 105 34 V77 H35 Z" fill="#e6d8c7"/>:id==='invisible'?<path d="M17 74V32 Q17 19 33 19H96Q103 19 104 31V77H64V44H35V74Z" fill="#e6d8c7"/>:id==='ojal'||id==='botonera'?<path d="M31 63V44L43 22H92Q105 22 105 34V77H76V47H52L43 66Z" fill="#e6d8c7"/>:<path d="M30 65 V51 H42 V35 H78 V77 H105 V22 Q105 17 100 17 H32 Q21 17 21 29 V51 H30Z" fill="#e6d8c7"/>}
 <path d="M39 53 V74 M34 72 H46 M42 45 V54" fill="none"/><circle cx="94" cy="27" r="6" fill="#faf7f2"/>
 {['computarizada','bordadora','domestica-electronica'].includes(id)?<><rect x="67" y="23" width="15" height="13" rx="2" fill="#a8b5a2"/><path d="M70 28h9M70 32h6" stroke="#485f4b" strokeWidth="1"/></>:<circle cx="72" cy="29" r="6" fill="#d9a7a7"/>}
 {over&&<><path d="M70 8V22 M83 8V22 M96 8V22" stroke="#343434"/><ellipse cx="70" cy="8" rx="5" ry="6" fill="#d9a7a7"/><ellipse cx="83" cy="8" rx="5" ry="6" fill="#a8b5a2"/><ellipse cx="96" cy="8" rx="5" ry="6" fill="#c58b70"/>{id==='overlock'?<path d="M48 64l10 10m-10 0l10-10" stroke="#8e453b"/>:<path d="M35 73v-12m10 12v-12" stroke="#a8b5a2"/>}</>}
 {id==='bordadora'&&<><ellipse cx="42" cy="78" rx="27" ry="10" fill="#d9a7a7"/><ellipse cx="42" cy="78" rx="19" ry="5" fill="#faf7f2"/></>}
 {id==='doble-arrastre'||id==='triple-arrastre'?<><path d="M29 68H48M33 72H47M29 76H48" stroke="#c58b70"/>{id==='triple-arrastre'&&<path d="M39 60l8 9" stroke="#343434"/>}</>:null}
 {id==='ojal'?<rect x="26" y="71" width="23" height="5" rx="2" fill="#d9a7a7"/>:id==='botonera'?<><circle cx="38" cy="72" r="6" fill="#c58b70"/><circle cx="36" cy="71" r=".8"/><circle cx="40" cy="71" r=".8"/></>:null}
 <path d="M21 78 H112" stroke="#c58b70" strokeWidth="2"/>
 </g>}
 </svg>
}
export function Badge({children}:{children:ReactNode}){return <span className="chip">{children}</span>}
export function SectionHead({eyebrow,title,description,action}:{eyebrow?:string;title:string;description?:string;action?:ReactNode}){return <header className="section-title">{eyebrow&&<span className="eyebrow">{eyebrow}</span>}<div className="section-title-row"><h2>{title}</h2>{action}</div>{description&&<p>{description}</p>}</header>}
export function Accordion({title,children,open=false}:{title:string;children:ReactNode;open?:boolean}){return <details className="accordion" open={open||undefined}><summary>{title}<ChevronDown size={17}/></summary><div className="accordion-content">{children}</div></details>}
export function BulletList({items}:{items:string[]}){return <ul className="bullet-list">{items.map((v,i)=><li key={i}>{v}</li>)}</ul>}
export function Sources({sources}:{sources:Source[]}){return <Accordion title="Fuentes y criterios técnicos"><p className="footer-note">Los datos son educativos y orientativos. Verifica el manual de la máquina, la etiqueta del género y prueba en un retazo.</p><ul className="source-list">{[...new Map(sources.map(s=>[s.url,s])).values()].map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label} ↗</a></li>)}</ul></Accordion>}
export function RefChips({refs,onOpen}:{refs:Ref[];onOpen:(ref:Ref)=>void}){return <div className="chip-list">{refs.map(r=><button className="compat-pill" key={r.kind+':'+r.id} onClick={()=>onOpen(r)}><IconFor kind={r.kind} size={15}/>{itemName(r)}<ArrowRight size={13}/></button>)}</div>}
export function StatusBadge({status}:{status:Compatibility}){return <span className={'status-badge '+status}>{status==='recommended'?<Check size={14}/>:status==='avoid'?<X size={14}/>:<CircleHelp size={14}/>} {status==='recommended'?'Recomendado':status==='conditional'?'Depende':'No recomendado'}</span>}
export function FavoriteButton({active,onClick,name}:{active:boolean;onClick:()=>void;name:string}){return <button className={'icon-button '+(active?'is-favorite':'')} onClick={onClick} aria-pressed={active} aria-label={(active?'Quitar de favoritos: ':'Agregar a favoritos: ')+name} title={active?'Quitar de favoritos':'Agregar a favoritos'}><Star size={19} fill={active?'currentColor':'none'}/></button>}
