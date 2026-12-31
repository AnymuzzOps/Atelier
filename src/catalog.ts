import { fabrics } from './data/fabrics'
import { needles, machines } from './data/equipment'
import { projects, lessons, concepts } from './data/learning'
import type { Fabric, Needle, Machine, Project, Lesson, Concept, Source } from './data/types'
import { normalize, includesQuery, type Kind, type Ref } from './services'

export { fabrics, needles, machines, projects, lessons, concepts }
export const labels:Record<Kind,string>={fabric:'Géneros',needle:'Agujas',machine:'Máquinas',project:'Proyectos',lesson:'Lecciones',concept:'Conceptos'}
export type Entity = Fabric|Needle|Machine|Project|Lesson|Concept
export type SearchItem = Ref&{name:string;detail:string;aliases:string[]}
const byKind:Record<Kind,Entity[]>={fabric:fabrics,needle:needles,machine:machines,project:projects,lesson:lessons,concept:concepts}
export function item(kind:Kind,id:string){return byKind[kind]?.find(x=>x.id===id)}
export function itemName(ref:Ref){const e=item(ref.kind,ref.id);return e?('name'in e?e.name:e.title):ref.id}
export function itemDescription(e:Entity){return 'description'in e?e.description:e.summary}
export function isEquipment(k:Kind):k is 'fabric'|'needle'|'machine'{return k==='fabric'||k==='needle'||k==='machine'}
export function resolveId(k:Kind,identifier:string):string|undefined{
 const q=normalize(identifier);return byKind[k].find(x=>normalize(x.id)===q||normalize('name'in x?x.name:x.title)===q||('aliases'in x&&x.aliases.some(a=>normalize(a)===q)))?.id
}
export function projectRefs(kind:Kind,ids:string[]):Ref[]{return [...new Set(ids.map(id=>resolveId(kind,id)).filter((x):x is string=>Boolean(x)))].map(id=>({kind,id}))}
export const catalogSearch:SearchItem[]=Object.entries(byKind).flatMap(([k,items])=>items.map(e=>({kind:k as Kind,id:e.id,name:'name'in e?e.name:e.title,detail:itemDescription(e),aliases:'aliases'in e?e.aliases:[]})))
export function searchCatalog(query:string){const q=normalize(query);if(!q)return [];return catalogSearch.filter(x=>includesQuery(query,[x.name,x.id,x.detail,...x.aliases,labels[x.kind]])).sort((a,b)=>Number(!normalize(a.name).startsWith(q))-Number(!normalize(b.name).startsWith(q))).slice(0,75)}
export function sourcesOf(e:Entity):Source[]{return e.sources??[]}
