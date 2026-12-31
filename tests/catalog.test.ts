import { describe, expect, it } from 'vitest'
import { fabrics } from '../src/data/fabrics'
import { needles, machines } from '../src/data/equipment'
import { projects, lessons, concepts } from '../src/data/learning'
import { compatibility, includesQuery } from '../src/services'
import { projectRefs, searchCatalog } from '../src/catalog'

describe('integridad de la biblioteca',()=>{
  it('incluye los catálogos completos y sus fuentes',()=>{
    expect(fabrics.length).toBeGreaterThanOrEqual(60)
    expect(needles.length).toBeGreaterThanOrEqual(14)
    expect(machines.length).toBeGreaterThanOrEqual(12)
    expect(projects.length).toBeGreaterThanOrEqual(14)
    expect(lessons.length).toBeGreaterThanOrEqual(17)
    const all=[...fabrics,...needles,...machines,...projects,...lessons,...concepts]
    for(const e of all){
      expect(e.sources.length).toBeGreaterThan(0)
      for(const s of e.sources){expect(s.label.trim().length).toBeGreaterThan(0);expect(new URL(s.url).protocol).toBe('https:')}
    }
  })
  it('no contiene duplicados dentro de cada catálogo',()=>{
    for(const list of [fabrics,needles,machines,projects,lessons,concepts]){
      expect(new Set(list.map(x=>x.id)).size).toBe(list.length)
      for(const x of list)expect(x.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    }
  })
  it('incluye colores RGB y escalas de cinco niveles',()=>{
    for(const f of fabrics){
      expect(f.color).toMatch(/^#[0-9a-f]{6}$/i)
      for(const v of Object.values(f.properties))expect([1,2,3,4,5]).toContain(v)
    }
  })
  it('enlaces de recomendaciones de los proyectos apuntan a fichas reales',()=>{
    for(const p of projects){
      for(const [kind,ids] of [['fabric',p.fabrics],['needle',p.needles],['machine',p.machines]] as const){
        expect(projectRefs(kind,ids).length).toBe(new Set(ids).size)
      }
    }
    for(const f of fabrics){
      for(const id of f.needles)expect(needles.some(n=>n.id===id)).toBe(true)
      for(const id of f.machines)expect(machines.some(m=>m.id===id)).toBe(true)
    }
    for(const n of needles)for(const id of n.machines)expect(machines.some(m=>m.id===id)).toBe(true)
    for(const m of machines)for(const id of m.needles)expect(needles.some(n=>n.id===id)).toBe(true)
  })
  it('la academia ofrece dos preguntas por lección con respuesta válida',()=>{
    for(const l of lessons){expect(l.questions.length).toBeGreaterThanOrEqual(2);for(const q of l.questions){expect(q.correct).toBeGreaterThanOrEqual(0);expect(q.correct).toBeLessThan(q.options.length);expect(q.explanation.length).toBeGreaterThan(10)}}
  })
  it('localiza mezclilla y recubridora como sinónimos',()=>{
    expect(searchCatalog('mezclilla').some(x=>x.kind==='fabric'&&x.id==='denim')).toBe(true)
    expect(searchCatalog('recubridora').some(x=>x.kind==='machine'&&x.id==='collaretera')).toBe(true)
    expect(includesQuery('algodon',['Algodón'])).toBe(true)
  })
  it('no da compatibilidad universal de una fibra y evita punta cortante en tejidos de punto',()=>{
    const cotton=fabrics.find(f=>f.id==='algodon')!,jersey=fabrics.find(f=>f.id==='jersey')!,leather=needles.find(n=>n.id==='cuero')!,machine=machines.find(m=>m.id==='domestica-mecanica')!
    expect(compatibility(cotton,'machine',machine).status).toBe('conditional')
    expect(compatibility(jersey,'needle',leather).status).toBe('avoid')
  })
})
