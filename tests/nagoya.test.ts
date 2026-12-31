import {describe,it,expect} from 'vitest'
import {fabrics} from '../src/data/fabrics'
import {needles} from '../src/data/equipment'
import {nagoya, presserFeet,recommendNagoya,recommendForFabric} from '../src/data/nagoya'
describe('Nagoya SM698',()=>{
  it('uses the confirmed twelve-stitch model and the official manual',()=>{
    expect(nagoya.name).toContain('SM698')
    expect(nagoya.variants.find(v=>v.model==='SM698')?.stitchCount).toBe(12)
    expect(nagoya.sources.some(s=>s.url.includes('nagoya_sm698_IM'))).toBe(true)
  })
  it('returns a complete, linked recipe for every fabric',()=>{
    const needleIds=new Set(needles.map(n=>n.id))
    const footIds=new Set(presserFeet.map(f=>f.id))
    for(const f of fabrics) {
      const r=recommendForFabric(f)
      expect(needleIds.has(r.needleId)).toBe(true)
      expect(r.footIds.every(id=>footIds.has(id))).toBe(true)
      expect(r.gauge).not.toBe('')
      expect(r.steps.length).toBeGreaterThan(1)
      expect(r.sources.some(s=>s.url.includes('nagoya_sm698_IM'))).toBe(true)
    }
  })
  it('sets practical choices for denim, rib and delicate fabrics',()=>{
    const recipe=(id:string)=>recommendNagoya(fabrics.find(f=>f.id===id)!)
    expect(recipe('denim').needleId).toBe('jeans')
    expect(recipe('rib').needleId).toBe('stretch')
    expect(recipe('interlock').needleId).toBe('jersey')
    expect(recipe('seda').needleId).toBe('microtex')
    expect(recipe('cuero').status).toBe('avoid')
  })
  it('does not offer multiple needles as ordinary joining needles',()=>{
    const r=recommendNagoya(fabrics.find(f=>f.id==='algodon')!,'triple')
    expect(r.status).toBe('conditional')
    expect(r.needleId).toBe('universal')
  })
})
