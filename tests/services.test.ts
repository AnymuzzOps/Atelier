import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Fabric, Machine, Needle } from '../src/data/types'
import {
  compatibility, defaultState, includesQuery, normalize, parseImport, readState,
  refKey, saveState, STORAGE_KEY, toggleRef, updateRecentColor, validHex,
  type PersonalState,
} from '../src/services'

const denim: Fabric = {
  id: 'denim', name: 'Mezclilla', aliases: ['denim', 'tejano'], kind: 'Tejido plano',
  category: 'Sargas', texture: 'denim', color: '#24456A', description: 'Sarga compacta.',
  composition: 'Algodón con o sin mezcla.', origin: 'Tejido plano.',
  properties: { elasticity: 1, thickness: 4, breathability: 3, drape: 2, durability: 5, difficulty: 3 },
  features: [], uses: [], garments: [], needles: ['jeans', 'universal'], threads: [],
  machines: ['domestica-mecanica', 'recta-industrial'], stitches: [], tips: [], mistakes: [], care: [], sources: [],
}
const knit: Fabric = {
  ...denim, id: 'jersey', name: 'Jersey elástico', aliases: [], kind: 'Tejido de punto',
  texture: 'knit', properties: { ...denim.properties, elasticity: 5, thickness: 2 },
  needles: ['stretch', 'jersey'], machines: ['overlock', 'collaretera', 'domestica-mecanica'],
}
const fiber: Fabric = { ...denim, id: 'algodon', kind: 'Fibra natural', texture: 'cotton' }

function needle(id: string): Needle {
  return { id, name: id, aliases: [], point: '', description: '', features: [], gauges: '',
    system: '', recommended: [], avoid: [], machines: [], threads: [], uses: [],
    mistakes: [], installation: [], wear: [], replacement: '', difficulty: 1, sources: [] }
}
function machine(id: string): Machine {
  return { id, name: id, aliases: [], description: '', operation: '', parts: [], uses: [],
    stitches: [], fabrics: [], needles: [], advantages: [], limitations: [], difficulty: 1,
    examples: [], maintenance: [], differences: '', sources: [] }
}

describe('buscador regional', () => {
  it('ignora acentos, capitalización y puntuación', () => {
    expect(normalize('  Género, POLIÉSTER – 70/10  ')).toBe('genero poliester 70 10')
    expect(includesQuery('poliester satén', ['Género de SATÉN', 'Poliéster'])).toBe(true)
    expect(includesQuery('70 10', ['Aguja 70/10'])).toBe(true)
  })
  it('acepta sinónimos regionales y consulta dispersa en varios campos', () => {
    expect(includesQuery('mezclilla', ['Denim'])).toBe(true)
    expect(includesQuery('jeans', ['Mezclilla'])).toBe(true)
    expect(includesQuery('recubridora', ['Collaretera'])).toBe(true)
    expect(includesQuery('denim pantalon', ['Mezclilla', 'Pantalón'])).toBe(true)
    expect(includesQuery('bordado', ['Denim'])).toBe(false)
    expect(includesQuery('', [])).toBe(true)
  })
})

describe('criterios de compatibilidad', () => {
  it('recomienda la punta catalogada para un género concreto, sin prometer universalidad', () => {
    const result = compatibility(denim, 'needle', needle('jeans'))
    expect(result.status).toBe('recommended')
    expect(result.reason).toMatch(/manual/)
    expect(result.sources?.length).toBeGreaterThan(0)
  })
  it('reserva el rojo para un conflicto firme de punta o puntada', () => {
    expect(compatibility(denim, 'needle', needle('cuero')).status).toBe('avoid')
    expect(compatibility(knit, 'needle', needle('cuero')).status).toBe('avoid')
    expect(compatibility(knit, 'machine', machine('recta-industrial')).status).toBe('avoid')
    expect(compatibility(denim, 'needle', needle('stretch')).status).toBe('conditional')
  })
  it('no infiere una aguja o máquina por el nombre de la fibra', () => {
    expect(compatibility(fiber, 'needle', needle('jeans')).status).toBe('conditional')
    expect(compatibility(fiber, 'machine', machine('recta-industrial')).status).toBe('conditional')
  })
  it('distingue punta, sistema y operación específica', () => {
    expect(compatibility(knit, 'needle', needle('stretch')).status).toBe('recommended')
    expect(compatibility(knit, 'needle', needle('jersey')).status).toBe('conditional')
    expect(compatibility(denim, 'needle', needle('industrial')).status).toBe('conditional')
    expect(compatibility(denim, 'needle', needle('doble')).status).toBe('conditional')
    expect(compatibility(knit, 'machine', machine('overlock')).status).toBe('recommended')
    expect(compatibility(denim, 'machine', machine('bordadora')).status).toBe('conditional')
  })
})

describe('cuaderno y colores', () => {
  it('alterna referencias por kind e id, sin confundir coincidencias de nombre', () => {
    const fabric = { kind: 'fabric' as const, id: 'overlock' }
    const machineRef = { kind: 'machine' as const, id: 'overlock' }
    expect(refKey(fabric)).not.toBe(refKey(machineRef))
    const refs = toggleRef(toggleRef([], fabric), machineRef)
    expect(refs).toEqual([fabric, machineRef])
    expect(toggleRef(refs, fabric)).toEqual([machineRef])
    expect(refs).toHaveLength(2)
  })
  it('valida RGB y guarda recientes sin duplicarlos ni superar el límite', () => {
    expect(validHex('#D9a7A7')).toBe(true)
    expect(validHex('#abc')).toBe(false)
    expect(validHex('#D9A7A7FF')).toBe(false)
    expect(validHex('red')).toBe(false)
    expect(updateRecentColor(['#ffaabb', '#232323'], '#FFAABB')).toEqual(['#FFAABB', '#232323'])
    expect(updateRecentColor(['#123456'], 'bad')).toEqual(['#123456'])
    const colors = Array.from({ length: 20 }, (_, i) => '#' + i.toString(16).padStart(6, '0'))
    expect(updateRecentColor(colors, '#ABCDEF')).toHaveLength(12)
  })
})

describe('importación y persistencia', () => {
  const sample: PersonalState = {
    ...defaultState, favorites: [{ kind: 'fabric', id: 'denim' }], notes: { 'fabric:denim': 'Retazo teñido.' },
    colors: { denim: '#ABCD12' }, recentColors: ['#ABCD12'],
    colorPairs: [{ id: 'par-1', name: 'Muestra', fabricId: 'denim', first: '#ABCD12', second: '#000000' }],
    combinations: [{ id: 'combo-1', name: 'Pantalón', fabricId: 'denim', needleId: 'jeans',
      machineId: 'domestica-mecanica', thread: 'Poliéster', note: '' }],
    completed: ['costura'], answers: { costura: [0, -1, 2] },
    recent: [{ kind: 'needle', id: 'jeans' }], theme: 'dark',
  }

  afterEach(() => vi.unstubAllGlobals())

  it('permite exportar e importar sin perder los datos del cuaderno', () => {
    expect(parseImport(JSON.stringify(sample))).toEqual(sample)
  })
  it('rechaza entradas inválidas, ajenas o peligrosas sin contaminar prototipos', () => {
    expect(() => parseImport('no json')).toThrow()
    expect(() => parseImport('[]')).toThrow()
    expect(() => parseImport('{"other":"file"}')).toThrow()
    expect(() => parseImport('{"favorites":[{"kind":"otra","id":"a"}]}')).toThrow()
    expect(() => parseImport('{"colors":{"a":"red"}}')).toThrow()
    expect(() => parseImport('{"theme":"otro"}')).toThrow()
    expect(() => parseImport('{"notes":{"__proto__":{"danger":true}}}')).toThrow()
    expect(() => parseImport('{"notes":{"constructor":"pollution"}}')).toThrow()
    expect(() => parseImport('{"notes":{"a":"ok"},"unknown":{"prototype":{}}}')).toThrow()
    expect(({} as { danger?: unknown }).danger).toBeUndefined()
    expect(() => parseImport(JSON.stringify({ notes: { a: 'x'.repeat(10001) } }))).toThrow()
    expect(() => parseImport('{"answers":{"test":[3.1]}}')).toThrow()
  })
  it('normaliza colores y rellena campos ausentes en copias antiguas', () => {
    const imported = parseImport('{"colors":{"denim":"#aabbcc"},"recentColors":["#AaBbCc","#AABBCC"]}')
    expect(imported.colors.denim).toBe('#AABBCC')
    expect(imported.recentColors).toEqual(['#AABBCC'])
    expect(imported.theme).toBe('light')
    expect(imported.notes).toEqual({})
  })
  it('persiste usando almacenamiento del navegador y recupera un JSON dañado', () => {
    const map = new Map<string, string>()
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => map.get(key) ?? null,
      setItem: (key: string, value: string) => { map.set(key, value) },
    })
    expect(readState()).toEqual(defaultState)
    expect(saveState(sample)).toBe(true)
    expect(readState()).toEqual(sample)
    map.set(STORAGE_KEY, 'corrupto')
    expect(readState()).toEqual(defaultState)
    const result = readState()
    result.favorites.push({ kind: 'fabric', id: 'lino' })
    expect(defaultState.favorites).toEqual([])
    expect(readState().favorites).toEqual([])
  })
  it('no rompe la app con almacenamiento bloqueado', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => { throw new Error('inaccesible') },
      setItem: () => { throw new Error('inaccesible') },
    })
    expect(saveState(sample)).toBe(false)
    expect(readState()).toEqual(defaultState)
  })
})
