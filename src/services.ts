import type { Fabric, Machine, Needle, Source } from './data/types'

export type Kind = 'fabric' | 'needle' | 'machine' | 'project' | 'lesson' | 'concept'
export type Ref = { kind: Kind; id: string }
export type Compatibility = 'recommended' | 'conditional' | 'avoid'
export type Match = { status: Compatibility; reason: string; sources?: Source[] }

const kinds = new Set<Kind>(['fabric', 'needle', 'machine', 'project', 'lesson', 'concept'])
const unsafeKeys = new Set(['__proto__', 'prototype', 'constructor'])

/** Normalización pensada para el buscador de términos textiles en español. */
export function normalize(str: string): string {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/\s+/g, ' ')
}

// Nombres regionales corrientes. Los nombres de marca y las estructuras que se parecen
// no se sustituyen entre sí: la ficha conserva su identidad y composición reales.
const synonymGroups = [
  ['denim', 'mezclilla', 'tejano', 'jean', 'jeans'],
  ['collaretera', 'recubridora', 'coverstitch'],
  ['overlock', 'remalladora', 'serger'],
  ['polera', 'camiseta', 'remera'],
  ['cremallera', 'cierre', 'zíper', 'zipper'],
  ['pespunte', 'topstitch'],
  ['jersey', 'yérsey'],
  ['satén', 'satín', 'satin'],
  ['chifón', 'chiffon'],
  ['ecocuero', 'cuerina', 'cuero sintético'],
  ['hilo', 'hebra'],
].map(group => group.map(normalize))

function containsPhrase(haystack: string, phrase: string): boolean {
  return (' ' + haystack + ' ').includes(' ' + phrase + ' ')
}

/** Todas las palabras deben aparecer en algún campo; permite buscar por sinónimos regionales. */
export function includesQuery(query: string, values: string[]): boolean {
  const q = normalize(query)
  if (!q) return true
  let haystack = normalize(values.join(' '))
  for (const group of synonymGroups) {
    if (group.some(phrase => containsPhrase(haystack, phrase))) {
      haystack += ' ' + group.join(' ')
    }
  }
  return q.split(' ').every(word => haystack.includes(word))
}

const schmetzGuide: Source = {
  label: 'SCHMETZ · Guía de agujas y aplicaciones',
  url: 'https://www.schmetzneedles.com/pages/needle-guide',
}
const schmetzLeather: Source = {
  label: 'SCHMETZ · Aguja para cuero',
  url: 'https://www.schmetzneedles.com/products/leather-sewing-machine-needles',
}
const schmetzStretch: Source = {
  label: 'SCHMETZ · Agujas para tejidos de punto',
  url: 'https://www.schmetz.com/en/household-needles/inspired-by-schmetz/four-needles-for-jersey.html',
}
const schmetzJeans: Source = {
  label: 'SCHMETZ · Aguja para mezclilla',
  url: 'https://www.schmetz.com/en/household-needles/products/single-needles/jeans-needle/',
}
const jukiOverlock: Source = {
  label: 'JUKI · Comparación de overlock y recubridoras',
  url: 'https://www.juki.co.jp/household_en/products/spec/lock.html',
}

function match(status: Compatibility, reason: string, sources: Source[] = []): Match {
  return { status, reason, sources: Array.from(new Map(sources.map(s => [s.url, s])).values()) }
}

/**
 * Recomendación orientativa para el material, no certificación de una combinación
 * aguja-máquina. Las listas de la ficha son una base de trabajo, no universales.
 * Una fibra, por sí sola, no permite determinar la aguja ni el arrastre.
 */
export function compatibility(f: Fabric, kind: 'needle' | 'machine', item: Needle | Machine): Match {
  const id = item.id
  const isFiber = f.kind === 'Fibra natural' || f.kind === 'Fibra manufacturada'
  const isKnit = f.kind === 'Tejido de punto'
  const isWoven = f.kind === 'Tejido plano'
  const known = (kind === 'needle' ? f.needles : f.machines).includes(id)
  const refs = [...(f.sources ?? []), ...(item.sources ?? [])]
  const sys = 'Verifica el sistema de aguja que especifica el manual de tu equipo y el calibre para el grosor y el hilo.'
  const sample = 'Prueba en un retazo de igual material y número de capas.'

  if (isFiber) {
    return match('conditional',
      'La fibra no determina por sí sola la estructura, gramaje ni elasticidad del género. Primero identifica cómo está tejido o acabado. ' +
      (kind === 'needle' ? sys : 'Verifica las puntadas y el rango de grosores admitidos por el modelo.') + ' ' + sample,
      refs)
  }

  if (kind === 'needle') {
    if (id === 'cuero' && (isWoven || isKnit)) {
      return match('avoid',
        'Su punta cortante puede seccionar los hilos de un tejido plano o las mallas de un tejido de punto. Es preferible una punta apropiada que no corte esos hilos.',
        [schmetzLeather, ...refs])
    }
    if (id === 'cuero' && f.texture === 'coated') {
      return match('conditional',
        'En un material recubierto depende de si tiene soporte tejido y de la dureza del recubrimiento; una punta cortante puede dejar perforaciones permanentes. Compara una punta fina adecuada al soporte. ' + sys + ' ' + sample,
        [schmetzLeather, schmetzGuide, ...refs])
    }
    if (id === 'industrial' || id === 'overlock') {
      return match('conditional',
        'El nombre describe una aplicación o equipo, no una geometría ni un sistema único. Confirma el sistema exacto, punta y calibre compatibles con tu modelo y la estructura del género. ' + sample,
        [schmetzGuide, ...refs])
    }
    if (id === 'doble' || id === 'triple') {
      return match('conditional',
        'Adecuada solo para ciertas terminaciones y efectos cuando el modelo autoriza esa aguja múltiple, la separación y la puntada. Comprueba manualmente que las puntas no toquen el prensatelas ni la placa antes de coser. ' + sample,
        [schmetzGuide, ...refs])
    }
    if (['bordado', 'quilting', 'topstitch'].includes(id)) {
      return match('conditional',
        'Es una aguja especializada en el tipo de trabajo o hilo, no una recomendación automática para unir este género. ' + sys + ' ' + sample,
        [schmetzGuide, ...refs])
    }
    if (isKnit && f.properties.elasticity >= 4 && ['universal', 'jersey', 'punta-bola'].includes(id)) {
      return match('conditional',
        'En puntos muy elásticos, una aguja Stretch suele ser un mejor punto de partida si saltan puntadas. Compara ambas puntas con el hilo y la puntada previstos. ' + sys,
        [schmetzStretch, ...refs])
    }
    if (id === 'jeans' && f.properties.thickness <= 2 && !known) {
      return match('conditional',
        'Esta aguja está diseñada para materiales gruesos y compactos. En telas finas una punta o calibre inadecuado puede dejar marcas; considera una aguja fina acorde a la estructura. ' + sys + ' ' + sample,
        [schmetzJeans, ...refs])
    }
    if (known) {
      return match('recommended',
        'La ficha de este género sugiere esta punta como punto de partida. ' + sys + ' ' + sample,
        [schmetzGuide, ...refs])
    }
    return match('conditional',
      'No es la primera recomendación de la ficha. Puede resultar adecuada para una costura concreta según el grosor, densidad y elasticidad. ' + sys + ' ' + sample,
      [schmetzGuide, ...refs])
  }

  if (id === 'recta-industrial' && isKnit && f.properties.elasticity === 5 && !known) {
    return match('avoid',
      'Una máquina recta convencional no suele ser la mejor para una costura de unión que necesita estirarse tanto como este punto. Una puntada elástica puede ser más apropiada; una zona estabilizada puede admitir puntada recta.',
      [schmetzStretch, ...refs])
  }
  if (['domestica-mecanica', 'domestica-electronica', 'computarizada'].includes(id) && f.properties.thickness >= 5) {
    return match('conditional',
      'El material puede exigir capacidad de arrastre, espacio bajo el prensatelas y aguja apropiados, especialmente en cruces de costuras. Revisa el grosor admitido por el modelo; no fuerces la máquina. ' + sample,
      refs)
  }
  if (['bordadora', 'invisible', 'ojal', 'botonera'].includes(id)) {
    return match('conditional',
      'Es un equipo especializado en una operación concreta. Su utilidad depende de la terminación buscada, el material y las capacidades del modelo, no sustituye automáticamente una máquina para unir costuras. ' + sample,
      refs)
  }
  if (id === 'overlock' || id === 'collaretera') {
    const use = id === 'overlock' ? 'sobrehilado y, según configuración, unión de puntos' : 'dobladillos y recubrimiento'
    return match(known ? 'recommended' : 'conditional',
      (known ? 'La ficha recomienda este equipo para ' : 'Puede ser útil para ') + use +
      '; verifica que sus puntadas, cuchilla (si corresponde) y sistema de aguja sean adecuados al material y al modelo. ' + sample,
      [jukiOverlock, ...refs])
  }
  return match(known ? 'recommended' : 'conditional',
    (known ? 'La ficha sugiere este tipo de máquina como punto de partida. ' : 'Su utilidad depende de la operación y del material concreto. ') +
    'El modelo debe admitir el grosor y número de capas, la puntada y el sistema de aguja elegidos. ' + sample,
    refs)
}

export type PersonalState = {
  favorites: Ref[]
  notes: Record<string, string>
  colors: Record<string, string>
  recentColors: string[]
  colorPairs: { id: string; name: string; first: string; second: string; fabricId: string }[]
  combinations: { id: string; name: string; fabricId: string; needleId: string; machineId: string; thread: string; note: string }[]
  recent: Ref[]
  completed: string[]
  answers: Record<string, number[]>
  theme: 'light' | 'dark'
}

function emptyState(): PersonalState {
  return { favorites: [], notes: {}, colors: {}, recentColors: [], colorPairs: [], combinations: [],
    recent: [], completed: [], answers: {}, theme: 'light' }
}

export const defaultState: PersonalState = emptyState()
export const STORAGE_KEY = 'atelier-state-v1'
export const refKey = (ref: Ref): string => ref.kind + ':' + ref.id

/** El selector trabaja con hexadecimal RGB de seis dígitos, sin transparencia. */
export function validHex(hex: string): boolean {
  return typeof hex === 'string' && /^#[0-9A-Fa-f]{6}$/.test(hex)
}

export function updateRecentColor(arr: string[], hex: string): string[] {
  if (!validHex(hex)) return arr.slice()
  const normalized = hex.toUpperCase()
  return [...new Set([normalized, ...arr.filter(validHex).map(c => c.toUpperCase())])].slice(0, 12)
}

export function toggleRef(arr: Ref[], ref: Ref): Ref[] {
  const key = refKey(ref)
  if (arr.some(item => refKey(item) === key)) return arr.filter(item => refKey(item) !== key)
  return [...arr, { kind: ref.kind, id: ref.id }]
}

// Validación deliberadamente estricta para importaciones. Los campos ausentes se
// inicializan para tolerar copias antiguas; los campos presentes inválidos no se rescatan
// silenciosamente. No se asignan objetos del JSON al estado ni claves de prototipo.
function invalid(field: string): never {
  throw new Error('El archivo de Atelier contiene un valor no válido en «' + field + '».')
}

type Obj = Record<string, unknown>
function object(value: unknown, field: string): Obj {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return invalid(field)
  for (const key of Object.keys(value)) if (unsafeKeys.has(key)) return invalid(field)
  return value as Obj
}

function ownField(obj: Obj, key: string, fallback: unknown): unknown {
  return Object.prototype.hasOwnProperty.call(obj, key) ? obj[key] : fallback
}

function textValue(value: unknown, field: string, max: number, min = 0): string {
  if (typeof value !== 'string' || value.length < min || value.length > max) return invalid(field)
  return value
}

const validKeyPattern = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,119}$/
function identifier(value: unknown, field: string, allowEmpty = false): string {
  const id = textValue(value, field, 120, allowEmpty ? 0 : 1)
  if (allowEmpty && id === '') return id
  if (!validKeyPattern.test(id) || unsafeKeys.has(id)) return invalid(field)
  return id
}

function list(value: unknown, field: string, max: number): unknown[] {
  if (!Array.isArray(value) || value.length > max) return invalid(field)
  return value
}

function dictionary<T>(value: unknown, field: string, parse: (value: unknown, field: string) => T): Record<string, T> {
  const obj = object(value, field)
  const entries = Object.entries(obj)
  if (entries.length > 1000) return invalid(field)
  return Object.fromEntries(entries.map(([key, val]) => [identifier(key, field), parse(val, field + '.' + key)]))
}

function hexValue(value: unknown, field: string): string {
  if (typeof value !== 'string' || !validHex(value)) return invalid(field)
  return value.toUpperCase()
}

function parseRef(value: unknown, field: string): Ref {
  const obj = object(value, field)
  if (typeof obj.kind !== 'string' || !kinds.has(obj.kind as Kind)) return invalid(field + '.kind')
  return { kind: obj.kind as Kind, id: identifier(obj.id, field + '.id') }
}

function uniqueRefs(list: Ref[]): Ref[] {
  return Array.from(new Map(list.map(ref => [refKey(ref), ref])).values())
}

function uniqueById<T extends { id: string }>(items: T[], field: string): T[] {
  if (new Set(items.map(i => i.id)).size !== items.length) return invalid(field)
  return items
}

/** Rejects prototype keys even in ignored or future fields, limiting JSON depth and size. */
function checkJsonShape(value: unknown, depth = 0, count = { nodes: 0 }): void {
  if (++count.nodes > 30000 || depth > 12) return invalid('estructura')
  if (!value || typeof value !== 'object') return
  if (Array.isArray(value)) {
    if (value.length > 2000) return invalid('estructura')
    value.forEach(v => checkJsonShape(v, depth + 1, count))
  } else {
    const entries = Object.entries(value)
    if (entries.length > 2000) return invalid('estructura')
    for (const [key, val] of entries) {
      if (unsafeKeys.has(key)) return invalid('estructura')
      checkJsonShape(val, depth + 1, count)
    }
  }
}

/** Admite el JSON exportado del cuaderno. Lanza un Error legible sin tocar el estado en curso. */
export function parseImport(input: string): PersonalState {
  if (typeof input !== 'string' || input.length > 1_500_000) {
    throw new Error('El archivo de Atelier es demasiado grande o no tiene un formato válido.')
  }
  let parsed: unknown
  try { parsed = JSON.parse(input) } catch {
    throw new Error('No se pudo leer el JSON de Atelier. Revisa el formato del archivo.')
  }
  checkJsonShape(parsed)
  const obj = object(parsed, 'estado')
  // Para no borrar un cuaderno ante la importación accidental de un JSON ajeno.
  const stateKeys = ['favorites', 'notes', 'colors', 'recentColors', 'colorPairs', 'combinations',
    'recent', 'completed', 'answers', 'theme']
  if (!stateKeys.some(k => Object.prototype.hasOwnProperty.call(obj, k))) {
    throw new Error('El archivo no contiene datos personales de Atelier.')
  }
  const field = (key: string, fallback: unknown) => ownField(obj, key, fallback)
  const favorites = uniqueRefs(list(field('favorites', []), 'favoritos', 2000)
    .map((v, i) => parseRef(v, 'favoritos.' + i)))
  const recent = uniqueRefs(list(field('recent', []), 'recientes', 2000)
    .map((v, i) => parseRef(v, 'recientes.' + i)))
  const notes = dictionary(field('notes', {}), 'notas', (val, key) => textValue(val, key, 10000))
  const colors = dictionary(field('colors', {}), 'colores', hexValue)
  const recentColors = [...new Set(list(field('recentColors', []), 'colores recientes', 2000)
    .map(v => hexValue(v, 'colores recientes')))].slice(0, 12)
  const completed = [...new Set(list(field('completed', []), 'progreso', 2000)
    .map(v => identifier(v, 'progreso')))]
  const answers = dictionary(field('answers', {}), 'respuestas', (val, key) =>
    list(val, key, 100).map(n => {
      if (typeof n !== 'number' || !Number.isInteger(n) || n < -1 || n > 15) return invalid(key)
      return n
    }))
  const colorPairs = uniqueById(list(field('colorPairs', []), 'combinaciones de color', 1000).map((v, i) => {
    const key = 'combinaciones de color.' + i
    const item = object(v, key)
    return {
      id: identifier(item.id, key + '.id'),
      name: textValue(item.name, key + '.name', 160),
      first: hexValue(item.first, key + '.first'),
      second: hexValue(item.second, key + '.second'),
      fabricId: identifier(item.fabricId, key + '.fabricId'),
    }
  }), 'combinaciones de color')
  const combinations = uniqueById(list(field('combinations', []), 'combinaciones', 1000).map((v, i) => {
    const key = 'combinaciones.' + i
    const item = object(v, key)
    return {
      id: identifier(item.id, key + '.id'),
      name: textValue(item.name, key + '.name', 160),
      fabricId: identifier(item.fabricId, key + '.fabricId', true),
      needleId: identifier(item.needleId, key + '.needleId', true),
      machineId: identifier(item.machineId, key + '.machineId', true),
      thread: textValue(item.thread, key + '.thread', 300),
      note: textValue(item.note, key + '.note', 10000),
    }
  }), 'combinaciones')
  const theme = field('theme', 'light')
  if (theme !== 'light' && theme !== 'dark') return invalid('tema')
  return { favorites, notes, colors, recentColors, colorPairs, combinations, recent, completed, answers, theme }
}

export function readState(): PersonalState {
  try {
    if (typeof localStorage === 'undefined') return emptyState()
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? parseImport(raw) : emptyState()
  } catch {
    // Un JSON dañado o el almacenamiento inaccesible no impiden abrir el catálogo.
    return emptyState()
  }
}

/** Devuelve false si el navegador no permite guardar; no borra ni fuerza el almacenamiento. */
export function saveState(state: PersonalState): boolean {
  try {
    if (typeof localStorage === 'undefined') return false
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    return true
  } catch {
    return false
  }
}
