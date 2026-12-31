import FootPhoto,{FootPhotoCredit} from './FootPhoto'
import type {Fabric,Needle,Source} from '../data/types'
import {fabrics,needles} from '../catalog'
import {presserFeet,recommendNagoya,type PresserFoot,type NagoyaAdvice} from '../data/nagoya'
import {Sources} from './Common'

export const NAGOYA_MANUAL='https://cdn.shopify.com/s/files/1/0681/7769/0816/files/nagoya_sm698_IM_240711.pdf?v=1760018809'
export const NAGOYA_PRODUCT='https://thorbenstore.cl/products/https-thorbenstore-cl-products-maquina-de-coser-12-puntadas-nagoya-sm698'
const manualSource:Source={label:'Manual oficial Nagoya SM698 (12 puntadas)',url:NAGOYA_MANUAL}
const productSource:Source={label:'Ficha del distribuidor Thorbenstore',url:NAGOYA_PRODUCT}
const label=(id:string)=>needles.find(n=>n.id===id)?.name||id
const footName=(id:string)=>presserFeet.find(p=>p.id===id)?.name||id
export const safeNeedles=needles.filter(n=>!['overlock','industrial','triple'].includes(n.id))
const statusText={recommended:'Punto de partida',conditional:'Con precauciones',avoid:'No recomendado'} as const
const firstText=(s:unknown)=>String(s??'').split(';')[0]
const shortStitch=(s:string)=>/no recomend|evitar|no coser|no forzar/i.test(s)?'Revisar antes de coser':/^zigzag/i.test(s)?'Zigzag estrecho':/^recta/i.test(s)?'Recta':/^sobrehil/i.test(s)?'Sobrehilado elástico':firstText(s)
const shortLength=(s:string)=>s.match(/\d[\d,.]*[–-]\d[\d,.]*\s*mm/)?.[0]||s.match(/\d[\d,.]*\s*mm/)?.[0]||firstText(s)
export function StitchSymbol({name}:{name:string}){
 const norm=name.toLowerCase()
 let path='M2 14H42'
 if(/ciega|invisible/.test(norm))path='M2 16H10L13 5L16 16H24L27 5L30 16H42'
 else if(/overlock|sobrehil/.test(norm))path='M2 20H43M2 20L8 5L14 20L20 5L26 20L32 5L38 20'
 else if(/3 puntos|tres|z de 3/.test(norm))path='M2 20L7 15L12 10L17 5L22 10L27 15L32 20L37 15L42 10'
 else if(/zig.?zag|elást|elast/.test(norm))path='M2 20L9 6L16 20L23 6L30 20L37 6L42 16'
 else if(/ojal/.test(norm))path='M5 5H12V22H5ZM32 5H39V22H32ZM11 5H33M11 22H33'
 return <svg className="stitch-symbol" viewBox="0 0 44 28" aria-hidden="true"><path d={path} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={/recta/.test(norm)?'3 2':undefined}/></svg>
}
export function RecipeSummary({f,needleId,onNeedle,onFoot,onDetails}:{f:Fabric;needleId?:string;onNeedle:(id:string)=>void;onFoot:(id:string)=>void;onDetails:()=>void}){
 const advice=recommendNagoya(f,needleId),selected=needleId||advice.needleId
 return <div className="nagoya-recipe-summary" aria-label="Configuración Nagoya SM698"><div className="recipe-kicker"><span className="nagoya-badge">SM698</span><span className={'recipe-status '+advice.status}>{statusText[advice.status]}</span></div>
 <label className="gallery-gauge recipe-needle">Aguja<select aria-label="Aguja para este género" value={selected} onChange={e=>onNeedle(e.target.value)}>{safeNeedles.map(n=><option key={n.id} value={n.id}>{n.name}</option>)}</select></label>
 <dl className="gallery-facts recipe-facts"><div><dt>Calibre</dt><dd>{advice.gauge}</dd></div><div><dt>Unión</dt><dd><StitchSymbol name={String(advice.joining)}/>{shortStitch(advice.joining)}</dd></div><div><dt>Pie</dt><dd>{advice.status==='avoid'?'No realizar prueba':advice.footIds[0]?<button className="inline-guide-link" onClick={()=>onFoot(advice.footIds[0])}>{footName(advice.footIds[0])} ↗</button>:'Revisar antes de coser'}</dd></div><div><dt>Largo</dt><dd>{advice.status==='avoid'?'No ajustar sin autorización':shortLength(advice.length)}</dd></div>{advice.status!=='avoid'&&<div><dt>Tensión inicial</dt><dd>3–4 · probar</dd></div>}</dl>
 {advice.needleId!==selected&&<span className="recipe-warning">Sugerida: {label(advice.needleId)}; revisa la combinación.</span>}
 {advice.status==='avoid'&&<span className="recipe-warning">No fuerces la máquina. Consulta la ficha antes de coser.</span>}
 <button className="recipe-more" type="button" onClick={onDetails}>Cómo coser y ajustar <span aria-hidden="true">↗</span></button>
 </div>
}
function GuideSources({sources}:{sources:Source[]}){const list=[manualSource,...sources].filter((s,i,a)=>a.findIndex(x=>x.url===s.url)===i);return <Sources sources={list}/>}
export function RecipeGuide({f,needleId,onNeedle,onFoot}:{f:Fabric;needleId?:string;onNeedle:(id:string)=>void;onFoot:(id:string)=>void}){
 const advice=recommendNagoya(f,needleId)
 return <section className="nagoya-guide" aria-label="Receta de costura Nagoya SM698">
 <p className="guide-eyebrow">TU MÁQUINA · 12 PUNTADAS</p><h2>Cómo coser {f.name.toLowerCase()} en tu SM698</h2>
 <p className={'guide-status '+advice.status}>{statusText[advice.status]}. Los ajustes son una prueba inicial, no una garantía para todos los pesos o mezclas.</p>
 <label className="guide-select">Aguja que vas a usar<select aria-label="Aguja de la receta" value={needleId||advice.needleId} onChange={e=>onNeedle(e.target.value)}>{safeNeedles.map(n=><option key={n.id} value={n.id}>{n.name}</option>)}</select></label>
 {advice.status!=='avoid'&&<div className="guide-setup"><div><span>Aguja y calibre</span><strong>{label(advice.needleId)} · {advice.gauge}</strong></div><div><span>Largo orientativo (ruleta 0–3,6)</span><strong>{advice.length}</strong></div><div><span>Ancho / patrón</span><strong>{advice.width}</strong></div><div><span>Tensión superior</span><strong>{advice.tension}</strong></div></div>}
 <h3>Elige el patrón por su dibujo</h3><div className="guide-stitches"><div><StitchSymbol name={String(advice.joining)}/><span>Unir prendas</span><strong>{advice.joining}</strong></div><div><StitchSymbol name={String(advice.finishing)}/><span>Terminar borde</span><strong>{advice.finishing}</strong></div></div>
 <p className="guide-help">Sube la aguja al máximo antes de cambiar el selector. Esta SM698 tiene perilla de patrón y largo; el ancho se elige por la variante del zigzag disponible, no por un dial independiente.</p>
 <h3>Prensatelas</h3><div className="guide-foot-links">{advice.footIds.map(id=><button key={id} type="button" onClick={()=>onFoot(id)}>{footName(id)} ↗</button>)}</div>
 <h3>Pasos de costura</h3><ol className="guide-steps">{advice.steps.map((s,i)=><li key={i}>{s}</li>)}</ol>
 {!!advice.warnings.length&&<div className="guide-warning"><h3>Ten en cuenta</h3><ul>{advice.warnings.map((s,i)=><li key={i}>{s}</li>)}</ul></div>}
 <GuideSources sources={advice.sources}/></section>
}
export function FootGuide({foot,onFabric}:{foot:PresserFoot;onFabric:(id:string)=>void}){
 const recommended=fabrics.filter(f=>{const a=recommendNagoya(f);return a.status!=='avoid'&&a.footIds.includes(foot.id)})
 return <section className="nagoya-guide"><p className="guide-eyebrow">PRENSATELAS · SM698</p><h2>{foot.name}</h2><div className="guide-foot-photo"><FootPhoto key={foot.id} foot={foot}/></div><FootPhotoCredit foot={foot}/><p>{foot.description}</p>
 <h3>Aplicaciones</h3><ul>{foot.uses.map((s,i)=><li key={i}>{s}</li>)}</ul>
 <h3>Patrones de puntada</h3><div className="guide-foot-links">{foot.stitches.map((s,i)=><span key={i}><StitchSymbol name={s}/>{s}</span>)}</div>
 <h3>Compatibilidad con tu Nagoya</h3><p>{foot.compatibility}</p><h3>Cómo instalarlo</h3><ol className="guide-steps">{foot.installation.map((s,i)=><li key={i}>{s}</li>)}</ol>
 <div className="guide-warning"><h3>Seguridad y límites</h3><ul>{foot.warnings.map((s,i)=><li key={i}>{s}</li>)}</ul></div>
 {recommended.length>0&&<><h3>Géneros donde puede servir</h3><div className="guide-foot-links">{recommended.slice(0,12).map(f=><button key={f.id} onClick={()=>onFabric(f.id)}>{f.name} ↗</button>)}</div></>}
 <GuideSources sources={foot.sources}/></section>
}
export function MachineGuide(){
 const stitches=[
 {name:'Recta',description:'Unión de telas estables y pespuntes. Selecciona la línea recta, usa el pie universal y remata con reversa; evita tirar de la tela.',range:'Manual p. 19'},
 {name:'Zigzag',description:'Termina bordes y permite algo de elasticidad. Elige la variante estrecha o ancha que corresponda al trabajo; prueba el ancho y el largo en un retazo.',range:'Manual p. 19'},
 {name:'Overlock doméstica',description:'Imita un sobrehilado para rematar los bordes, sin cuchilla ni garfios de una overlock real. Guía el borde con el pie universal.',range:'Manual p. 20'},
 {name:'Z de 3 puntos',description:'Zigzag dividido en tres pequeños pasos, útil para bordes frágiles, elásticos y géneros de punto. Permite repartir la tensión de la costura.',range:'Manual p. 20'},
 {name:'Ciega',description:'Dobla la basta, dejando un margen de trabajo; el salto lateral debe tomar apenas una hebra del pliegue. Ensaya para que no se vea por el derecho.',range:'Manual p. 21'},
 {name:'Decorativas',description:'Úsalas en adornos y aplicaciones, con entretela en géneros muy finos. Elige el símbolo según el acabado.',range:'Manual p. 21'},
 {name:'Ojal en 4 pasos',description:'Usa el pie de ojal incluido, marca el largo y practica en un retazo con entretela. Sigue las posiciones 1–4 del selector en el orden del manual.',range:'Manual pp. 22–23'}
 ]
 return <section className="nagoya-guide"><p className="guide-eyebrow">MODELO CONFIRMADO</p><h2>Nagoya SM698 · 12 puntadas</h2><p>Guía centrada en los mandos documentados para tu máquina doméstica.</p>
 <div className="guide-setup"><div><span>Selector de largo</span><strong>0–3,6</strong></div><div><span>Tensión estándar superior</span><strong>3–4</strong></div><div><span>Accesorios de origen</span><strong>Universal zigzag y ojal</strong></div><div><span>Ojal</span><strong>4 pasos</strong></div></div>
 <h3>Patrones disponibles y cómo usarlos</h3><div className="guide-stitch-list">{stitches.map(s=><article key={s.name}><StitchSymbol name={s.name}/><div><h4>{s.name}</h4><p>{s.description}</p><small>{s.range}</small></div></article>)}</div>
 <h3>Antes de coser</h3><ol className="guide-steps"><li>Apaga y desconecta para instalar la aguja adecuada y el pie. Sube la aguja girando el volante hacia ti.</li><li>Coloca la aguja con su cara plana hacia atrás según el manual, enhebra con el pie levantado y verifica el enhebrado superior y de bobina.</li><li>Con el equipo apagado, gira el volante a mano para confirmar que la aguja no choque con el prensatelas o la placa.</li><li>Escoge el patrón por el símbolo, ajusta el largo y comienza con la tensión de referencia. Haz una prueba con las mismas capas e hilo.</li><li>Deja avanzar la tela por el arrastre; no la empujes ni tires de ella. Detén la máquina si la aguja golpea, flexiona o el motor se esfuerza.</li></ol>
 <a className="manual-link" href={NAGOYA_MANUAL} target="_blank" rel="noreferrer">Abrir manual original (PDF) ↗</a><GuideSources sources={[productSource]}/></section>
}
