import {useCallback,useEffect,useMemo,useRef,useState} from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, CircleHelp, Factory, GitCompare, GraduationCap, Heart, Home, Layers3, Lightbulb, Menu, Moon, NotebookPen, PanelLeftClose, PanelLeftOpen, PanelRightClose, PanelRightOpen, Palette, Scissors, Search, Sparkles, Sun, X } from 'lucide-react'
import {fabrics,needles,machines,projects,lessons,concepts,labels,item,itemName,isEquipment,searchCatalog,projectRefs} from './catalog'
import {readState,saveState,refKey,updateRecentColor,toggleRef,type Kind,type Ref,type PersonalState} from './services'
import type {Fabric,Needle,Machine,Lesson,Project,Concept} from './data/types'
import {FabricCatalog,EquipmentCatalog,FabricCard} from './components/CatalogPanels'
import {FabricDetail,NeedleDetail,MachineDetail} from './components/Detail'
import {Academy,LessonDetail,Projects,ProjectDetail,Glossary,ConceptDetail} from './components/Learning'
import {Comparator,Notebook,makeId,type CompareState} from './components/Notebook'
import {Badge,IconFor,SectionHead} from './components/Common'
import {Modal} from './components/ColorLab'
import Texture from './components/Texture'
import Studio,{type StudioKind,type StudioEntity} from './components/Studio'
import {presserFeet,recommendNagoya} from './data/nagoya'
import {RecipeGuide,FootGuide,MachineGuide,safeNeedles} from './components/NagoyaGuide'

type View='home'|'catalog'|'detail'|'academy'|'projects'|'notebook'|'compare'|'glossary'|'search'|'foot'|'nagoya'
type CatalogKind='fabric'|'needle'|'machine'
type Route={view:View;kind?:CatalogKind;ref?:Ref;q?:string;footId?:string}
const kindNames:CatalogKind[]=['fabric','needle','machine']
const validKinds:Kind[]=['fabric','needle','machine','project','lesson','concept']
function routeFromHash():Route{
 try{
  const raw=decodeURIComponent(window.location.hash.slice(1));const [what,id]=raw.split('/')
  if(what==='prensatelas')return {view:'foot',footId:presserFeet.some(f=>f.id===id)?id:'universal'}
  if(what==='nagoya'||(what==='item'&&id==='machine')||(what==='catalog'&&id==='machine'))return {view:'nagoya'}
  if(what==='item'&&id==='needle'&&!safeNeedles.some(n=>n.id===raw.split('/')[2]))return {view:'detail',ref:{kind:'needle',id:'universal'}}
  if(what==='item'&&validKinds.includes(id as Kind)){const entity=raw.split('/').slice(2).join('/');if(item(id as Kind,entity))return {view:'detail',ref:{kind:id as Kind,id:entity}}}
  if(what==='catalog'&&kindNames.includes(id as CatalogKind))return {view:'catalog',kind:id as CatalogKind}
  if(what==='search')return {view:'search',q:raw.slice(7)}
  if(['academy','projects','notebook','compare','glossary'].includes(what))return {view:what as View}
 }catch{/* Recuperar ruta base si la URL está dañada. */}
 return {view:'home'}
}
function toHash(r:Route){if(r.view==='foot')return 'prensatelas/'+encodeURIComponent(r.footId||'universal');if(r.view==='detail'&&r.ref)return 'item/'+r.ref.kind+'/'+encodeURIComponent(r.ref.id);if(r.view==='catalog')return 'catalog/'+r.kind;if(r.view==='search')return 'search/'+encodeURIComponent(r.q||'');return r.view}
const initialCompare:CompareState={fabric:[],needle:[],machine:[]}
const defaultNav=[{label:'Inicio',id:'home',icon:Home},{label:'Géneros',id:'fabric',icon:Layers3},{label:'Agujas',id:'needle',icon:Scissors},{label:'Máquinas',id:'machine',icon:Factory},{label:'Aprender',id:'academy',icon:GraduationCap}] as const
function HomePage({state,navigate,open,onFavorite}:{state:PersonalState;navigate:(r:Route)=>void;open:(r:Ref)=>void;onFavorite:(r:Ref)=>void}){
 const featured=['lino','denim','saten'].map(id=>fabrics.find(f=>f.id===id)).filter((x):x is Fabric=>Boolean(x));const next=lessons.find(x=>!state.completed.includes(x.id))
 const links=[{title:'Explorar géneros',copy:fabrics.length+' fichas de telas y fibras',icon:Layers3,route:{view:'catalog',kind:'fabric'} as Route},{title:'Descubrir agujas',copy:'Puntas, calibres y sistemas',icon:Scissors,route:{view:'catalog',kind:'needle'} as Route},{title:'Conocer máquinas',copy:'Domésticas e industriales',icon:Factory,route:{view:'catalog',kind:'machine'} as Route},{title:'Aprender costura',copy:'Rutas y ejercicios a tu ritmo',icon:GraduationCap,route:{view:'academy'} as Route},{title:'¿Qué quieres coser?',copy:'Encuentra materiales para tu proyecto',icon:Lightbulb,route:{view:'projects'} as Route},{title:'Comparar materiales',copy:'Encuentra las diferencias',icon:GitCompare,route:{view:'compare'} as Route}]
 return <div className="home-view"><section className="hero"><div className="hero-copy"><span className="eyebrow"><span className="eyebrow-dot"/> Tu taller de aprendizaje</span><h1>Cada gran creación comienza con una puntada.</h1><p>Explora los géneros, encuentra tu paleta y aprende a elegir las herramientas adecuadas. Un espacio para descubrir, practicar y crear.</p><button className="action-button" onClick={()=>navigate({view:'catalog',kind:'fabric'})}>Explorar muestrario <ArrowRight size={18}/></button></div><div className="hero-textiles" aria-hidden="true"><span className="hero-fabric hero-fabric-1"><Texture type="linen" color="#D9A7A7"/></span><span className="hero-fabric hero-fabric-2"><Texture type="twill" color="#A8B5A2"/></span><span className="hero-fabric hero-fabric-3"><Texture type="satin" color="#C58B70"/></span><span className="hero-thread"><Scissors size={35}/></span></div></section>
 <section className="home-section"><SectionHead eyebrow="Escoge tu camino" title="Tu próximo descubrimiento"/><div className="home-grid">{links.map(({title,copy,icon:Icon,route})=><button className="feature-card" key={title} onClick={()=>navigate(route)}><span className="feature-icon"><Icon size={23}/></span><span><strong>{title}</strong><small>{copy}</small></span><ChevronRight size={18}/></button>)}</div></section>
 <section className="home-section"><SectionHead title="Muestras destacadas" action={<button className="text-button" onClick={()=>navigate({view:'catalog',kind:'fabric'})}>Ver todo <ArrowRight size={15}/></button>}/><div className="featured-grid">{featured.map(f=><FabricCard key={f.id} state={state} f={f} onOpen={open} onFavorite={onFavorite}/>)}</div></section>
 {next&&<section className="continue-card"><span className="feature-icon"><BookOpen size={26}/></span><div><span className="eyebrow">Continuar aprendiendo</span><h3>{next.title}</h3><p>{state.completed.length} de {lessons.length} lecciones completadas.</p></div><button className="secondary-button" onClick={()=>open({kind:'lesson',id:next.id})}>Continuar <ArrowRight size={16}/></button></section>}
 <section className="callout curiosity"><Lightbulb size={24}/><div><span className="eyebrow">¿Sabías que?</span><h3>El satén no siempre es seda.</h3><p>El satén describe una estructura de tejido que produce brillo. Puede elaborarse con seda, poliéster y otras fibras, y sus cuidados cambian según la composición.</p><button className="text-button" onClick={()=>open({kind:'fabric',id:'saten'})}>Descubre la ficha del satén <ArrowRight size={15}/></button></div></section><p className="footer-note">Atelier acompaña tu aprendizaje: las recomendaciones son orientativas, no sustituyen el manual de tu máquina ni la etiqueta del material.</p>
 </div>
}
export default function App(){
 const [state,setState]=useState<PersonalState>(()=>readState())
 const [route,setRoute]=useState<Route>(routeFromHash)
 const [selected,setSelected]=useState<Ref>(()=>{const r=routeFromHash();return r.ref&&(r.ref.kind==='fabric'||r.ref.kind==='needle')?r.ref:r.kind==='needle'?{kind:'needle',id:'universal'}:{kind:'fabric',id:'lino'}})
 const [detailsOpen,setDetailsOpen]=useState(false),[machineOpen,setMachineOpen]=useState(false)
 const selections=useRef<Record<'fabric'|'needle'|'machine'|'foot',string>>({fabric:'lino',needle:'universal',machine:'domestica-mecanica',foot:'universal'})
 const [fabricContextId,setFabricContextId]=useState(()=>route.ref?.kind==='fabric'?route.ref.id:'lino')
 const [recipeNeedle,setRecipeNeedle]=useState<string|undefined>()
 useEffect(()=>{
   if(route.ref&&(route.ref.kind==='fabric'||route.ref.kind==='needle')){setSelected(route.ref);selections.current[route.ref.kind]=route.ref.id;if(route.ref.kind==='fabric')setFabricContextId(route.ref.id)}
   else if(route.view==='catalog'&&route.kind&&route.kind!=='machine'){setSelected({kind:route.kind,id:selections.current[route.kind]})}
   else if(route.view==='foot')selections.current.foot=route.footId||'universal'
 },[route.view,route.kind,route.ref?.kind,route.ref?.id,route.footId])
 useEffect(()=>{setRecipeNeedle(undefined)},[fabricContextId])
 const fabricContext=fabrics.find(f=>f.id===fabricContextId)||fabrics[0]
 const selectedFoot=presserFeet.find(f=>f.id===route.footId)||presserFeet[0]
 const studioKind:StudioKind=route.view==='foot'?'foot':selected.kind==='needle'?'needle':'fabric'
 const studioEntity:StudioEntity=studioKind==='foot'?selectedFoot:(item(studioKind,selected.id)||fabricContext) as StudioEntity
 const [compare,setCompare]=useState<CompareState>(initialCompare)
 const [compareKind,setCompareKind]=useState<CatalogKind>('fabric')
 const tablet=()=>typeof window!=='undefined'&&window.innerWidth>=768&&window.innerWidth<1024
 const [leftCollapsed,setLeftCollapsed]=useState(tablet),[rightCollapsed,setRightCollapsed]=useState(tablet)
 const [search,setSearch]=useState(''),[searchOpen,setSearchOpen]=useState(false)
 const [moreOpen,setMoreOpen]=useState(false),[installInfo,setInstallInfo]=useState(false)
 const [toast,setToast]=useState(''),toastTimer=useRef<ReturnType<typeof setTimeout>|null>(null)
 const [offline,setOffline]=useState(!navigator.onLine)
 const [installPrompt,setInstallPrompt]=useState<(Event & {prompt:()=>Promise<void>;userChoice:Promise<{outcome:string}>})|null>(null)
 const centerRef=useRef<HTMLElement>(null),searchRef=useRef<HTMLDivElement>(null)
 const notify=useCallback((v:string)=>{setToast(v);if(toastTimer.current)clearTimeout(toastTimer.current);toastTimer.current=setTimeout(()=>setToast(''),3300)},[])
 useEffect(()=>{document.documentElement.dataset.theme='light';const saved=saveState(state);if(!saved)console.warn('Atelier: el almacenamiento local no está disponible.')},[state])
 useEffect(()=>{const close=(e:PointerEvent)=>{if(!searchRef.current?.contains(e.target as Node))setSearchOpen(false)};document.addEventListener('pointerdown',close);return()=>document.removeEventListener('pointerdown',close)},[])
 useEffect(()=>{const fn=()=>setRoute(routeFromHash());window.addEventListener('hashchange',fn);return ()=>window.removeEventListener('hashchange',fn)},[])
 useEffect(()=>{centerRef.current?.scrollTo({top:0,behavior:'auto'});window.scrollTo({top:0,behavior:'auto'})},[route.view,route.kind,route.ref?.id,route.ref?.kind])
 useEffect(()=>{const online=()=>setOffline(false),off=()=>setOffline(true),before=(e:Event)=>{e.preventDefault();setInstallPrompt(e as Event & {prompt:()=>Promise<void>;userChoice:Promise<{outcome:string}>})};window.addEventListener('online',online);window.addEventListener('offline',off);window.addEventListener('beforeinstallprompt',before);return()=>{window.removeEventListener('online',online);window.removeEventListener('offline',off);window.removeEventListener('beforeinstallprompt',before)}},[])
 const navigate=(r:Route)=>{setDetailsOpen(false);setRoute(r);const h=toHash(r);if(window.location.hash.slice(1)!==h)window.location.hash=h;setSearchOpen(false);setMoreOpen(false)}
 const open=(r:Ref)=>{if(r.kind==='machine'){navigate({view:'nagoya'});return}if(r.kind==='needle'&&!safeNeedles.some(n=>n.id===r.id)){notify('Aguja no verificada para la SM698');return}if(isEquipment(r.kind)){setSelected(r);selections.current[r.kind]=r.id}if(!item(r.kind,r.id)){notify('Esta ficha no está disponible.');return}setState(s=>({...s,recent:[r,...s.recent.filter(x=>refKey(x)!==refKey(r))].slice(0,30)}));navigate({view:'detail',ref:r})}
 const favorite=(r:Ref)=>{setState(s=>({...s,favorites:toggleRef(s.favorites,r)}));notify(state.favorites.some(x=>refKey(x)===refKey(r))?'Quitado de favoritos':'Guardado en favoritos')}
 const toggleCompare=(r:Ref)=>{if(!isEquipment(r.kind))return;const k=r.kind;const v=compare[k];if(!v.includes(r.id)&&v.length>=3){notify('Puedes comparar hasta tres elementos de este tipo.');return}setCompare(s=>({...s,[k]:s[k].includes(r.id)?s[k].filter(id=>id!==r.id):[...s[k],r.id]}));setCompareKind(k);notify(v.includes(r.id)?'Quitado del comparador':'Añadido al comparador')}
 const isCompared=(r:Ref)=>isEquipment(r.kind)&&compare[r.kind].includes(r.id)
 const setNote=(r:Ref,note:string)=>setState(s=>({...s,notes:{...s.notes,[refKey(r)]:note.slice(0,10000)}}))
 const rgb=(id:string,hex:string)=>setState(s=>({...s,colors:{...s.colors,[id]:hex},recentColors:updateRecentColor(s.recentColors,hex)}))
 const savePair=(id:string,first:string,second:string)=>{setState(s=>({...s,colorPairs:[...s.colorPairs,{id:makeId(),name:itemName({kind:'fabric',id}),fabricId:id,first,second}]}));notify('Combinación cromática guardada')}
 const answer=(lessonId:string,i:number,v:number)=>setState(s=>{const a=Array.from({length:lessons.find(l=>l.id===lessonId)?.questions.length||i+1},(_,j)=>s.answers[lessonId]?.[j]??-1);a[i]=v;return {...s,answers:{...s.answers,[lessonId]:a}}})
 const complete=(id:string)=>{setState(s=>({...s,completed:s.completed.includes(id)?s.completed:[...s.completed,id]}));notify('Lección completada. ¡Sigue creando!')}
 const reset=(id:string)=>{setState(s=>{const answers={...s.answers};delete answers[id];return {...s,answers,completed:s.completed.filter(x=>x!==id)}});notify('Evaluación reiniciada')}
 const results=useMemo(()=>searchCatalog(search),[search]);const totalCompare=Object.values(compare).reduce((a,v)=>a+v.length,0)
 const common={state,onOpen:open,onFavorite:favorite,onCompare:toggleCompare,isCompared,onNote:setNote}
 const active=route.view==='catalog'?route.kind:route.view==='detail'&&route.ref?(isEquipment(route.ref.kind)?route.ref.kind:route.ref.kind==='lesson'?'academy':route.ref.kind==='project'?'home':'academy'):route.view==='academy'||route.view==='glossary'?'academy':'home'
 const openFoot=(id:string)=>navigate({view:'foot',footId:id})
 const pickStudio=(k:StudioKind,id:string)=>{if(k==='foot')openFoot(id);else open({kind:k,id})}
 const chooseKind=(k:StudioKind)=>pickStudio(k,k==='needle'&&studioKind==='fabric'?(recipeNeedle||recommendNagoya(fabricContext).needleId):selections.current[k])
 function nav(id:string){if(kindNames.includes(id as CatalogKind)){navigate({view:'catalog',kind:id as CatalogKind});return}navigate({view:id as View})}
 const back=()=>{if(route.ref){const k=route.ref.kind;if(isEquipment(k))navigate({view:'catalog',kind:k});else if(k==='lesson')navigate({view:'academy'});else if(k==='project')navigate({view:'projects'});else navigate({view:'glossary'})}else navigate({view:'home'})}
 function renderContent(){
  if(route.view==='home')return <HomePage state={state} navigate={navigate} open={open} onFavorite={favorite}/>
  if(route.view==='catalog')return <section className="space-view"><SectionHead eyebrow="Biblioteca Atelier" title={labels[route.kind||'fabric']} description={route.kind==='fabric'?'Explora fibras, estructuras, acabados y otros materiales.':route.kind==='needle'?'Conoce las puntas, calibres y sistemas de aguja.':'Compara prestaciones, puntadas y tipos de máquina.'}/>{route.kind==='fabric'?<FabricCatalog {...common}/>:<EquipmentCatalog {...common} only={route.kind as 'needle'|'machine'}/>}</section>
  if(route.view==='academy')return <><Academy {...{state,onOpen:open}}/><button className="secondary-button" onClick={()=>navigate({view:'glossary'})}><CircleHelp size={17}/> Explorar glosario</button></>
  if(route.view==='projects')return <Projects onOpen={open}/>
  if(route.view==='glossary')return <Glossary onOpen={open}/>
  if(route.view==='notebook')return <Notebook {...{state,setState,onOpen:open,notify}}/>
  if(route.view==='compare')return <Comparator kind={compareKind} onKind={setCompareKind} compare={compare} onToggle={toggleCompare} onOpen={open} state={state}/>
  if(route.view==='search'){const list=searchCatalog(route.q||'');return <section className="space-view"><SectionHead eyebrow="Búsqueda global" title={'Resultados para “'+(route.q||'')+'”'} description={list.length+' coincidencias en el muestrario y la academia.'}/><div className="card-list">{list.map(r=><button key={refKey(r)} className="search-row" onClick={()=>open(r)}><IconFor kind={r.kind}/><span><strong>{r.name}</strong><small>{labels[r.kind]} · {r.detail}</small></span><ChevronRight size={16}/></button>)}{!list.length&&<p className="empty">No hay coincidencias; intenta un sinónimo o una palabra diferente.</p>}</div></section>}
  if(route.view==='detail'&&route.ref){const r=route.ref,e=item(r.kind,r.id);if(!e)return <p className="empty">No se encontró la ficha.</p>;
    if(r.kind==='fabric')return <FabricDetail f={e as Fabric} {...common} onColor={hex=>rgb(r.id,hex)} onSavePair={(a,b)=>savePair(r.id,a,b)}/>
    if(r.kind==='needle')return <NeedleDetail n={e as Needle} {...common}/>
    if(r.kind==='machine')return <MachineDetail m={e as Machine} {...common}/>
    if(r.kind==='lesson')return <LessonDetail lesson={e as Lesson} state={state} onAnswer={answer} onComplete={complete} onReset={reset} onBack={()=>navigate({view:'academy'})}/>
    if(r.kind==='project')return <ProjectDetail project={e as Project} onOpen={open} onSave={()=>{const p=e as Project;setState(s=>({...s,combinations:[...s.combinations,{id:makeId(),name:p.name,fabricId:projectRefs('fabric',p.fabrics)[0]?.id||'',needleId:projectRefs('needle',p.needles)[0]?.id||'',machineId:projectRefs('machine',p.machines)[0]?.id||'',thread:p.threads[0]||'',note:p.tips.join(' ')}]}));notify('Proyecto guardado en combinaciones') }}/>
    if(r.kind==='concept')return <ConceptDetail concept={e as Concept}/>
  }
  return <HomePage state={state} navigate={navigate} open={open} onFavorite={favorite}/>
 }
 async function install(){if(installPrompt){try{await installPrompt.prompt();await installPrompt.userChoice;setInstallPrompt(null)}catch{setInstallInfo(true)}}else setInstallInfo(true)}
 return <div className="atelier-studio-app immersive-app" data-theme="light">
 <main id="contenido" ref={centerRef} className="immersive-main"><Studio kind={studioKind} entity={studioEntity} state={state} fabricContext={fabricContext} recipeNeedle={recipeNeedle} onRecipeNeedle={setRecipeNeedle} onKind={chooseKind} onPick={pickStudio} onColor={rgb} onDetails={()=>setDetailsOpen(true)} onMachine={()=>setMachineOpen(true)}/></main>
 {detailsOpen&&<Modal title="Ficha Nagoya SM698" onClose={()=>setDetailsOpen(false)}>{studioKind==='foot'?<FootGuide foot={selectedFoot} onFabric={id=>open({kind:'fabric',id})}/>:studioKind==='fabric'?<><RecipeGuide f={studioEntity as Fabric} needleId={recipeNeedle} onNeedle={setRecipeNeedle} onFoot={openFoot}/><FabricDetail f={studioEntity as Fabric} {...common} focusNagoya onColor={hex=>rgb(studioEntity.id,hex)} onSavePair={(a,b)=>savePair(studioEntity.id,a,b)}/></>:<><RecipeGuide f={fabricContext} needleId={studioEntity.id} onNeedle={id=>open({kind:'needle',id})} onFoot={openFoot}/><NeedleDetail n={studioEntity as Needle} {...common} focusNagoya/></>}</Modal>}
 {(machineOpen||route.view==='nagoya')&&<Modal title="Mi Nagoya" onClose={()=>{setMachineOpen(false);if(route.view==='nagoya')navigate({view:'home'})}}><MachineGuide/></Modal>}
 {route.view!=='home'&&route.view!=='catalog'&&route.view!=='foot'&&route.view!=='nagoya'&&!(route.view==='detail'&&route.ref&&isEquipment(route.ref.kind))&&<Modal title={route.view==='academy'?'Academia':route.view==='projects'?'Proyectos':route.view==='notebook'?'Cuaderno':route.view==='compare'?'Comparador':route.view==='glossary'?'Glosario':route.view==='search'?'Búsqueda':'Aprender'} onClose={()=>navigate({view:'home'})}>{renderContent()}</Modal>}
 {toast&&<div className="toast" role="status"><Check size={17}/>{toast}<button className="icon-button" aria-label="Cerrar aviso" onClick={()=>setToast('')}><X size={14}/></button></div>}
 {moreOpen&&<Modal title="Atelier" onClose={()=>setMoreOpen(false)}><div className="card-list">{[{name:'Academia',view:'academy',icon:GraduationCap},{name:'Mi cuaderno',view:'notebook',icon:NotebookPen},{name:'Comparador',view:'compare',icon:GitCompare},{name:'Asistente de proyectos',view:'projects',icon:Lightbulb},{name:'Glosario',view:'glossary',icon:CircleHelp}].map(({name,view,icon:Icon})=><button key={view} className="search-row" onClick={()=>navigate({view:view as View})}><Icon size={20}/><strong>{name}</strong><ArrowRight size={17}/></button>)}<button className="search-row" onClick={()=>{setMoreOpen(false);install()}}><Sparkles size={20}/><strong>Instalar aplicación</strong><ArrowRight size={17}/></button></div></Modal>}
 {installInfo&&<Modal title="Lleva Atelier a tu pantalla de inicio" onClose={()=>setInstallInfo(false)}><ol className="bullet-list"><li>En iPhone o iPad: abre este sitio en Safari, pulsa Compartir y elige «Agregar a pantalla de inicio».</li><li>En Android: abre en Chrome, utiliza el menú y selecciona «Instalar aplicación» o «Agregar a pantalla principal».</li><li>En computador: busca el icono de instalación en Chrome o Edge.</li></ol><p className="footer-note">Tras la primera carga completa, el catálogo se guarda para consultarlo sin conexión. El navegador puede eliminar el almacenamiento local si el dispositivo necesita espacio; exporta tu cuaderno periódicamente.</p></Modal>}
 </div>
}
