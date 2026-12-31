import type { Fabric, Source } from './types'

const ref = (label: string, url: string): Source => ({label,url})
const schmetz = ref('SCHMETZ · Selección de agujas por género','https://www.schmetzneedles.com/pages/needle-guide')
const janome = ref('Janome · Manual técnico de costura doméstica (referencia general)','https://www.janome.com/wp-content/uploads/2024/09/inst-book-6019qc.pdf')
const footGuide = ref('Janome · Guía de prensatelas (referencia, no compatibilidad Nagoya)','https://www.janome.com/product/presser-foot-workbook/')
const accessory = ref('Janome · Prensatelas de terminación y sus requisitos','https://www.janome.com/product/fashion-finishing-accessory-kit/')
const hem = ref('Janome · Prensatelas para dobladillo enrollado','https://www.janome.com/product/rolled-hem-foot/')
const brother = ref('Brother · Ejemplo de arrastre dual y prensatelas especializados','https://www.brother-usa.com/p/sewing-embroidery/BQ3100')
const officialSM = ref('Thorbenstore · Ficha comercial SM698 (12 puntadas)','https://thorbenstore.cl/products/https-thorbenstore-cl-products-maquina-de-coser-12-puntadas-nagoya-sm698')
export const nagoyaManual = ref('Nagoya · Manual oficial SM698', 'https://cdn.shopify.com/s/files/1/0681/7769/0816/files/nagoya_sm698_IM_240711.pdf?v=1760018809')
const listing698 = ref('Mercado Libre Chile · Ficha comercial 698 (17 puntadas; no manual técnico)','https://www.mercadolibre.cl/nagoya-698/up/MLCU62612955')
export const nagoya = {
  name:'Nagoya SM698 · 12 puntadas',
  variants:[
    {model:'698',stitchCount:17,verification:'Referencia comercial, pendiente de verificar con manual o foto de la máquina.',details:'La variante publicada como 698 indica 17 puntadas. No se ha comprobado qué números o símbolos corresponden ni el rango de ancho, el anclaje o el sistema de aguja.',sources:[listing698]},
    {model:'SM698',stitchCount:12,verification:'Variante confirmada por el usuario; manual oficial de Thorbenstore localizado.',details:'12 patrones, largo seleccionable entre 0 y 3,6 mm, tensión superior regulable (inicio habitual 3–4), prensatelas universal zigzag y de ojal incluidos. El ancho depende del patrón; el manual no identifica un dial de ancho independiente. Montaje de pie por encaje y aguja con lado plano atrás.',sources:[nagoyaManual,officialSM]}
  ],
  cautions:[
    'El modelo de 12 puntadas confirmado dispone de recta, zigzag, sobrehilado doméstico tipo overlock, zigzag de tres pasos, basta ciega, decorativas y ojal en cuatro pasos. Compara el símbolo del patrón con el manual y cambia el selector con la aguja levantada.',
    'Las recomendaciones son rangos orientativos en milímetros para una prueba de costura, no posiciones numeradas del dial de Nagoya.',
    'El manual confirma encaje de prensatelas y aguja con cara plana hacia atrás; no especifica un código de sistema de aguja ni altura de caña para accesorios de terceros. Usa solo los accesorios aprobados por Nagoya.',
    'La Nagoya es una máquina doméstica, no una overlock ni una recubridora. Un zigzag o pie de sobrehilado no reproduce sus mecanismos.',
    'No fuerces la máquina con materiales densos ni pruebes accesorios que puedan chocar con la aguja.'
  ],
  sources:[nagoyaManual,officialSM,listing698,schmetz,janome]
}
export interface PresserFoot {
  id:string; name:string; aliases:string[]; description:string; uses:string[]; stitches:string[];
  compatibility:string; installation:string[]; warnings:string[]; sources:Source[]
}
const generalCompatibility = 'La SM698 usa montaje por encaje. Este accesorio no figura entre los incluidos; utilízalo solo si Nagoya confirma anclaje, altura de caña, posición de aguja y patrón compatibles. No basta con parecido visual.'
const checkFoot = ['Desconecta la máquina, levanta aguja y prensatelas.', 'Instala solo mediante el mecanismo previsto por el manual; comprueba que queda firme.', 'Con la máquina desconectada, gira el volante a mano un ciclo completo y verifica la holgura con la puntada y ancho seleccionados.']
const foot = (entry: Omit<PresserFoot,'compatibility'|'installation'> & {compatibility?:string; installation?:string[]}):PresserFoot => ({...entry,compatibility:entry.compatibility ?? generalCompatibility,installation:[...checkFoot,...(entry.installation ?? [])]})
export const presserFeet: PresserFoot[] = [
  foot({id:'universal',name:'Prensatelas universal',aliases:['Pie de zigzag','Pie estándar'],description:'Base plana con ventana lateral amplia que permite mover la aguja en puntadas autorizadas.',uses:['Costuras generales','Zigzag','Bastas simples'],stitches:['Recta','Zigzag y otros patrones admitidos por su ventana'],warnings:['La forma de la ventana no garantiza un ancho específico.'],compatibility:'Prensatelas original incluido y recomendado para la mayoría de costuras; utiliza el patrón que corresponde al manual.',sources:[nagoyaManual,footGuide,janome]}),
  foot({id:'recta',name:'Prensatelas de recta',aliases:['Pie de puntada recta'],description:'Orificio estrecho que mejora el soporte alrededor de la perforación, útil en telas finas.',uses:['Costura recta precisa','Géneros delicados'],stitches:['Recta centrada según posición especificada'],warnings:['No selecciones zigzag, desplazamiento lateral ni aguja doble o triple con este pie.'],sources:[footGuide,janome]}),
  foot({id:'cierre',name:'Prensatelas para cierres',aliases:['Pie para cremallera','Pie de cierre'],description:'Base estrecha que permite coser cerca de los dientes del cierre.',uses:['Instalar cierres comunes','Vivos o ribetes cuando sea adecuado'],stitches:['Recta en posición permitida'],installation:['Coloca el pie al lado indicado y comprueba la posición de aguja antes de acercarla a los dientes.'],warnings:['No atravieses dientes ni topes del cierre; no selecciones zigzag.'],sources:[footGuide,janome]}),
  foot({id:'sobrehilado',name:'Prensatelas de sobrehilado',aliases:['Pie overcast','Pie de sobreorillado'],description:'Guía el borde mientras una puntada ancha forma el remate alrededor del margen.',uses:['Evitar deshilachado','Acabar bordes de telas planas'],stitches:['Sobrehilado si está incluido y es compatible','Zigzag solo si el manual del pie autoriza esa puntada'],warnings:['La aguja puede golpear la varilla central si la anchura o la puntada no es la prescrita.','No corta el borde ni reemplaza una overlock.'],sources:[footGuide,accessory,janome]}),
  foot({id:'basta-invisible',name:'Prensatelas de basta invisible',aliases:['Pie de dobladillo invisible'],description:'Guía ajustable para mantener el doblez y tomar pequeñas porciones de la capa visible.',uses:['Basta de pantalón','Falda de vestir'],stitches:['Puntada invisible si está presente y autorizada'],installation:['Prepara el doblez según el manual del equipo y ajusta la guía en retazo.'],warnings:['Sin puntada invisible confirmada, utiliza técnica manual o terminación recta apta.'],sources:[footGuide,janome]}),
  foot({id:'ojal',name:'Prensatelas para ojales',aliases:['Pie de ojal','Ojalador'],description:'Ayuda a estabilizar y guiar las hileras del ojal. Hay versiones manuales de cuatro pasos y automáticas diferentes.',uses:['Ojales en camisas','Ojales reforzados'],stitches:['Ojal que corresponda al mecanismo y selector exactos'],compatibility:'El prensatelas de ojales original está incluido; utiliza la secuencia de ojal en cuatro pasos indicada en el manual.',warnings:['No intercambies ojaladores de un paso y cuatro pasos por parecido.','Abre el ojal con cuidado después de coser y verificar el remate.'],sources:[nagoyaManual,footGuide,janome]}),
  foot({id:'boton',name:'Prensatelas para botones',aliases:['Pie botonero'],description:'Sujeta el botón mientras una puntada lateral compatible pasa por sus orificios.',uses:['Botones planos de dos o cuatro agujeros'],stitches:['Zigzag de amplitud exacta, solo con función de fijación autorizada'],installation:['Confirma cómo se desactiva o cubre el arrastre del tejido según el manual. Ajusta el recorrido a mano antes de activar el motor.'],warnings:['La aguja no debe tocar el botón. Si no hay control apropiado de ancho y arrastre, cose a mano.'],sources:[footGuide,janome]}),
  foot({id:'dobladillo-enrollado',name:'Prensatelas de dobladillo enrollado',aliases:['Pie de basta fina','Dobladillador'],description:'Una guía en espiral recoge y dobla el borde para formar una basta estrecha.',uses:['Blusas de batista','Pañuelos','Volantes finos'],stitches:['Recta o patrón especificado por el pie'],installation:['Preforma el comienzo del doblez, introduce el borde cortado regularmente y practica con un sobrante.'],warnings:['Evita cambios bruscos de grosor y capas densas. No es un dobladillo enrollado de overlock.'],sources:[hem,footGuide]}),
  foot({id:'antiadherente',name:'Prensatelas antiadherente',aliases:['Pie de teflón (nombre habitual)','Pie deslizante'],description:'Base de baja fricción que facilita el deslizamiento de superficies adherentes.',uses:['Vinilo delgado','Ecocuero flexible','Materiales recubiertos admitidos'],stitches:['Recta','Zigzag solo cuando la ventana y el material lo permiten'],warnings:['No amplía la fuerza del motor ni permite coser cuero grueso.'],sources:[accessory]}),
  foot({id:'doble-arrastre',name:'Prensatelas de doble arrastre',aliases:['Pie caminante','Walking foot'],description:'Accesorio que ayuda a alimentar la capa superior junto con los dientes inferiores, reduciendo desfases.',uses:['Capas de acolchado delgadas','Pana','Terciopelo','Cuadros o rayas alineados'],stitches:['Recta y únicamente otros patrones autorizados'],installation:['Confirma mecanismo de accionamiento y sujeción específico; no adaptes piezas a presión.'],warnings:['No convierte una máquina doméstica en una industrial de doble o triple arrastre.','Algunos pies limitan velocidad, tipo de puntada y retroceso.'],sources:[brother,footGuide]}),
  foot({id:'cierre-invisible',name:'Prensatelas de cierre invisible',aliases:['Pie de cremallera oculta'],description:'Canales bajo la base guían la espiral para colocar la costura junto al cierre abierto.',uses:['Vestidos','Faldas','Cojines con cierre oculto'],stitches:['Recta compatible con el pie'],warnings:['Evita perforar la espiral; verifica la posición de aguja con el volante.'],sources:[accessory,footGuide]})
]

export interface NagoyaAdvice {
  status:'recommended'|'conditional'|'avoid'; needleId:string; gauge:string;
  joining:string; finishing:string; footIds:string[]; length:string; width:string; tension:string;
  steps:string[]; warnings:string[]; sources:Source[]
}
const delicate = new Set(['seda','viscosa','acetato','batista','saten','chifon','organza','georgette','charmeuse','tafetan','encaje','tul'])
const highRisk = new Set(['cuero','neopreno','lona','rizo'])
const sticky = new Set(['ecocuero','vinilo','softshell'])
const dense = new Set(['denim','yute','arpillera','pana','tweed','jacquard','fieltro','lona','gabardina','sarga'])
const nGauge = (needleId:string, thickness:number) => {
  if (needleId==='stretch') return thickness>=4?'90/14':'75/11'
  if (needleId==='jersey'||needleId==='punta-bola') return thickness===1?'70/10':thickness>=4?'90/14':'80/12'
  if (needleId==='microtex') return thickness===1?'65/9–70/10':thickness>=4?'90/14':'70/10–80/12'
  if (needleId==='jeans'||needleId==='topstitch') return thickness>=4?'90/14–100/16':'80/12–90/14'
  if (needleId==='cuero') return thickness>=4?'90/14–100/16':'80/12–90/14'
  return thickness===1?'70/10':thickness>=4?'90/14':'80/12'
}
export function recommendNagoya(fabric:Fabric, needleId?:string):NagoyaAdvice {
  const {thickness,elasticity,difficulty} = fabric.properties
  const knitted = fabric.kind==='Tejido de punto'||['knit','rib','fleece'].includes(fabric.texture)||['acrilico','modal','elastano'].includes(fabric.id)
  const stretchy = elasticity>=3
  const fine = thickness<=1 || delicate.has(fabric.id)
  const heavy = thickness>=4
  const warnings = ['El manual indica agujas 9–12 para tejidos livianos, 12–14 medios y 14/16 gruesos. Inserta con el lado plano hacia atrás; comprueba el código de sistema con Nagoya porque el manual no lo identifica.', 'El manual SM698 no describe un dial independiente de ancho. Elige el símbolo del patrón adecuado: los anchos sugeridos son metas de prueba, no ajustes exactos del selector.', 'Los prensatelas de terceros son alternativas educativas no confirmadas; usa el universal original salvo aprobación expresa de Nagoya.']
  const preferred = fabric.id==='cuero'?'cuero':elasticity>=4?'stretch':knitted?'jersey':stretchy?'stretch':fine?(fabric.needles.includes('microtex')?'microtex':fabric.needles[0]??'universal'):dense.has(fabric.id)&&heavy?'jeans':fabric.needles[0]??'universal'
  // Se recomienda una alternativa segura aunque la aguja que consulta el usuario no sea apropiada.
  const applicable = ['universal','jersey','punta-bola','stretch','jeans','microtex','cuero','topstitch','quilting']
  const selected = needleId && applicable.includes(needleId) && (needleId===preferred || fabric.needles.includes(needleId)) ? needleId : preferred
  let status:NagoyaAdvice['status'] = 'recommended'
  if (needleId && selected!==needleId) {
    status='conditional'
    warnings.push('La aguja consultada no es la primera opción para esta muestra y costura de unión; la ficha propone una alternativa. Agujas múltiples y especiales requieren otro procedimiento y compatibilidad expresa.')
  }
  let joining = 'Recta para unión estable.'
  let finishing = 'Zigzag o sobrehilado tipo overlock del manual sobre el margen, con pie universal original. No es una puntada de overlock industrial.'
  let footIds = ['universal']
  let length = '2,2–2,8 mm (orientativo)'
  let width = '0 mm para recta; 2–3 mm para zigzag de borde, si el modelo admite regulación.'
  let tension = 'Parte del dial de tensión superior 3–4 (manual SM698). Ajusta poco a poco hasta equilibrar ambas caras; para zigzag puede convenir una tensión algo menor. No alteres la canilla sin indicación.'
  if (stretchy || knitted || ['terciopelo','encaje','tul','crepe','cashmere'].includes(fabric.id) && elasticity>=2) {
    joining='Zigzag estrecho para unión flexible, o sobrehilado elástico tipo overlock indicado en el manual SM698 para jersey; comprueba recuperación con un retazo.'
    finishing='Sobrehilado elástico o zigzag de tres pasos cuando el borde lo necesite; algunas telas de punto no se deshilachan. Para basta, zigzag estrecho o patrón flexible; no equivale a recubridora.'
    length='2,0–2,8 mm; prueba la extensión antes de coser.'
    width='0,5–1,5 mm para zigzag de unión, 2–3 mm en remate; solo si el ajuste existe. Si hay patrones fijos, elige el zigzag más estrecho permitido.'
    warnings.push('La costura debe estirarse sin romperse. No tires de la tela; verifica que no se ondula.')
    if(selected==='jersey' && elasticity>=4) warnings.push('Si la aguja Jersey produce saltos pese a enhebrado correcto, prueba Stretch del sistema permitido.')
  } else if (fine) {
    joining='Recta fina en retazo; para bordes transparentes, considera costura francesa en dos pasadas en telas que lo permiten.'
    finishing='Costura francesa, dobladillo fino o zigzag delicado tras comprobar que no frunce.'
    footIds=['universal','recta','dobladillo-enrollado']
    length='1,8–2,2 mm (no acortar hasta dañar los hilos).'
    width='0 mm en recta; zigzag estrecho si se necesita y el pie lo admite.'
    tension='Prueba tensión 3–4 con hilo fino. Reduce ligeramente la tensión superior solo si el diagnóstico del retazo lo indica; usa entretela temporal adecuada si la tela se hunde.'
    status='conditional'
  }
  if (heavy) {
    status='conditional'
    length = stretchy?'2,5–3,0 mm':'2,8–3,3 mm'
    warnings.push('Prueba con la cantidad real de capas. Detente si el volante ofrece resistencia, el prensatelas no aloja el conjunto o la máquina pierde avance; no empujes ni tires.')
  }
  if (['terciopelo','pana','french-terry','rizo','polar'].includes(fabric.id)) {
    footIds.push('doble-arrastre')
    warnings.push('Alinea el pelo o controla el desplazamiento de las capas; un pie de arrastre autorizado puede ayudar.')
  }
  if (sticky.has(fabric.id)) {
    status='conditional'
    footIds=['universal','antiadherente']
    length=stretchy?'2,5–3,0 mm':'2,8–3,3 mm'
    warnings.push('Utiliza clips en lugar de alfileres si queda marca; la perforación es permanente y puede afectar la repelencia al agua.')
    if(fabric.id!=='softshell') finishing='Margen plano o acabado de borde según el soporte: normalmente no requiere zigzag si no se deshilacha.'
  }
  if (highRisk.has(fabric.id)) {
    status='avoid'
    warnings.push('No se ha verificado que la Nagoya 698 admita esta muestra gruesa o difícil de transportar. No coser versiones rígidas, densas o capas voluminosas; consulta manual o taller para alternativa.')
    if (fabric.id==='cuero') {joining='No se recomienda intentar unir este cuero en la Nagoya sin autorización explícita del manual.';finishing='El cuero no se sobrehila como tela tejida. Su acabado depende del tipo de cuero y proyecto.';footIds=['antiadherente']}
    else {joining='Solo considerar versiones mucho más delgadas si el manual y la capacidad efectiva lo permiten.'}
  }
  if (difficulty>=4 && status==='recommended') status='conditional'
  if (fabric.kind==='Fibra natural'||fabric.kind==='Fibra manufacturada') warnings.push('Esta ficha representa una tela habitual de la fibra; verifica su estructura, grosor y elasticidad reales antes de elegir aguja.')
  const steps = [
    'Consulta la etiqueta de modelo y el manual; identifica el símbolo de recta o zigzag de tu equipo. Si no puedes identificarlo, no elijas un número al azar.',
    'Con la máquina desconectada, instala la aguja del sistema y calibre autorizados con su cara plana hacia atrás. Monta primero el pie universal original.',
    'Enhebra con el hilo adecuado a la aguja y prepara dos capas del mismo género (incluye entretela o márgenes reales).',
    'Con la aguja levantada, selecciona el patrón. Ajusta el largo dentro de 0–3,6 mm; el ancho viene asociado al patrón. Acciona el volante a mano para comprobar holgura antes de conectar.',
    'Cose despacio un retazo, observa anverso y reverso, y cambia un solo ajuste cada vez. No fuerces el material.',
    stretchy?'Estira suavemente la prueba y confirma que no saltan, revientan ni se deforman las puntadas; comprueba después el borde.':'Revisa que la unión quede plana, sin bucles ni frunces; realiza únicamente el acabado compatible con tu equipo.'
  ]
  // Explica la técnica concreta además de la preparación común.
  if(status!=='avoid'){
    if(stretchy||knitted) steps.splice(4,0,'Selecciona el zigzag más estrecho del panel para la unión flexible. Mantén el canto alineado con una guía de la placa y sin estirar las capas durante la costura. Si necesitas rematar, elige el símbolo de sobrehilado elástico o zigzag de tres pasos; ambos se hacen con el pie universal original.')
    else if(fine) steps.splice(4,0,'Prueba la recta en una pieza estabilizada de la misma tela. Guía suavemente, sin tensión manual. Si el borde deshilacha o es transparente, prueba una costura francesa (dos pasadas rectas que encierran el margen) o una basta muy fina antes de decidir el remate.')
    else if(heavy) steps.splice(4,0,'Selecciona recta y el largo mayor sugerido, prueba las capas reales y baja el pie antes de coser. En cruces de costura, usa el volante con la máquina apagada para comprobar el recorrido; no obligues a la aguja a atravesar un desnivel.')
    else steps.splice(4,0,'Para la unión, selecciona recta con el pie universal y guía las capas por la placa. Refuerza el comienzo y final con unas puntadas en reversa; para rematar el canto, cambia al símbolo de zigzag o sobrehilado de la máquina con la aguja levantada.')
  }
  if (status==='avoid') steps.splice(1,steps.length-1,'No realices una prueba motorizada hasta confirmar la capacidad del equipo. Busca una versión liviana del género o asesoramiento de un taller.')
  return {status,needleId:selected,gauge:nGauge(selected,thickness),joining,finishing,footIds:[...new Set(footIds)],length,width,tension,steps,warnings,sources:[nagoyaManual,schmetz,janome,...fabric.sources]}
}

export const recommendForFabric = recommendNagoya
export type NagoyaRecipe = NagoyaAdvice
