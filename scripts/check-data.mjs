import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {fabrics} from '../src/data/fabrics.ts'
import {needles,machines} from '../src/data/equipment.ts'
import {lessons,projects,concepts} from '../src/data/learning.ts'
import {compatibility,includesQuery,normalize,parseImport,updateRecentColor,validHex,defaultState,toggleRef,refKey} from '../src/services.ts'

const sets = { fabric: new Set(fabrics.map(x=>x.id)), needle:new Set(needles.map(x=>x.id)), machine:new Set(machines.map(x=>x.id)) }
let tests=0
function check(title,fn){fn();tests++;console.log('✓ '+title)}
check('Catálogos: 60+ géneros, 14 agujas, 12 máquinas, 14 proyectos y 17 lecciones',()=>{
  assert(fabrics.length>=60);assert(needles.length>=14);assert(machines.length>=12);assert(projects.length>=14);assert(lessons.length>=17)
})
check('Identificadores y fuentes estructuralmente válidos',()=>{
  for(const list of [fabrics,needles,machines,lessons,projects,concepts]){
    assert.equal(new Set(list.map(x=>x.id)).size,list.length)
    for(const x of list){assert(x.sources.length>0);for(const s of x.sources){assert(s.label);assert.equal(new URL(s.url).protocol,'https:')}}
  }
})
check('Color RGB, tipos textiles y escalas didácticas completas',()=>{
  const kinds=new Set();const textures=new Set()
  for(const f of fabrics){assert(validHex(f.color));Object.values(f.properties).forEach(n=>assert(n>=1&&n<=5&&Number.isInteger(n)));kinds.add(f.kind);textures.add(f.texture);assert(f.description&&f.composition&&f.care.length)}
  assert.equal(kinds.size,7);assert.equal(textures.size,26)
})
check('Referencias internas de agujas, máquinas y proyectos',()=>{
  for(const f of fabrics){for(const n of f.needles)assert(sets.needle.has(n),n);for(const m of f.machines)assert(sets.machine.has(m),m)}
  for(const n of needles)for(const m of n.machines)assert(sets.machine.has(m),m)
  for(const m of machines)for(const n of m.needles)assert(sets.needle.has(n),n)
  for(const p of projects){for(const f of p.fabrics)assert(sets.fabric.has(f),f);for(const n of p.needles)assert(sets.needle.has(n),n);for(const m of p.machines)assert(sets.machine.has(m),m)}
})
check('Academia y respuestas explicadas',()=>{
  for(const l of lessons){assert(l.sections.length>=2);assert(l.questions.length>=2);for(const q of l.questions){assert(q.correct>=0&&q.correct<q.options.length);assert(q.explanation.length>15)}}
})
check('Sinónimos regionales y acentos',()=>{
  assert(includesQuery('mezclilla',['Denim']));assert(includesQuery('collaretera',['Recubridora']));assert.equal(normalize('Algodón'),'algodon')
})
check('Compatibilidad: fibras y sistemas especiales permanecen condicionales',()=>{
  const f=fabrics.find(f=>f.id==='algodon'),j=fabrics.find(f=>f.id==='jersey'),n=needles.find(n=>n.id==='cuero'),m=machines.find(m=>m.id==='domestica-mecanica')
  assert.equal(compatibility(f,'machine',m).status,'conditional');assert.equal(compatibility(j,'needle',n).status,'avoid')
  for(const f of fabrics){for(const n of needles){const q=compatibility(f,'needle',n);assert(['recommended','conditional','avoid'].includes(q.status));assert(q.reason.length>25)}for(const m of machines){const q=compatibility(f,'machine',m);assert(['recommended','conditional','avoid'].includes(q.status));assert(q.reason.length>25)}}
})
check('Cuaderno: exportación, importación protegida y favoritos',()=>{
  const r={kind:'fabric',id:'lino'};assert.equal(refKey(r),'fabric:lino');assert.equal(toggleRef([],r).length,1);assert.equal(toggleRef([r],r).length,0)
  assert.deepEqual(parseImport(JSON.stringify(defaultState)),defaultState);assert.throws(()=>parseImport('{"__proto__":{},"theme":"dark"}'))
  assert.deepEqual(updateRecentColor(['#abcabc','#AABBCC'],'#aabbcc'),['#AABBCC','#ABCABC'])
})
const manifest=JSON.parse(await readFile(new URL('../public/manifest.webmanifest',import.meta.url),'utf8'));assert.equal(manifest.display,'standalone');assert.equal(manifest.scope,'./');for(const i of manifest.icons)assert((await readFile(new URL('../public/'+i.src,import.meta.url))).length>100);console.log('✓ Manifest e iconos PWA presentes');tests++
console.log(JSON.stringify({tests,counts:{fabrics:fabrics.length,needles:needles.length,machines:machines.length,projects:projects.length,lessons:lessons.length,questions:lessons.reduce((n,l)=>n+l.questions.length,0),concepts:concepts.length}},null,2))
