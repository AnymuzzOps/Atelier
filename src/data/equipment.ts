import type { Machine, Needle, Source } from './types'

const ref = (label: string, url: string): Source => ({label, url})
const guide = ref('SCHMETZ · Guía de agujas', 'https://www.schmetzneedles.com/pages/needle-guide')
const points = ref('SCHMETZ · Formas de punta', 'https://www.schmetzneedles.com/pages/do-you-know-your-sew-machine-needle-points')
const anatomy = ref('SCHMETZ · Anatomía y calibre', 'https://www.schmetz.com/en/household-needles/knowledge/needle-anatomy/')
const types = ref('SCHMETZ · Tipos y calibres', 'https://www.schmetzneedles.com/blogs/blog/sewing-machine-needle-types')
const twin = ref('SCHMETZ · Selección de la aguja', 'https://www.schmetzneedles.com/pages/how-to-pick-the-correct-sewing-machine-needle')
const serger = ref('SCHMETZ · Sistemas para overlock', 'https://schmetz.com/en/household-needles/knowledge/needle-systems-for-overlock-machines/')
const ind = ref('SCHMETZ · Agujas industriales', 'https://www.schmetz.com/en/household-needles/new-at-schmetz-the-industrial-line.html')
const domestic = ['domestica-mecanica','domestica-electronica','computarizada']
const commonInstall = ['Apaga y desconecta la máquina antes de cambiar la aguja.', 'Verifica el sistema y la orientación del cabo en el manual. Inserta hasta el tope indicado y aprieta el tornillo de sujeción.', 'Gira el volante a mano según el sentido indicado antes de coser; prueba en un retazo.']
const commonWear = ['Aguja doblada, punta dañada o rebaba en el ojo.', 'Ruidos al perforar, hilo deshilachado o puntadas saltadas que persisten tras verificar enhebrado y ajuste.']
const replace = 'Utiliza una aguja en buen estado al comenzar un proyecto; cámbiala si se daña, golpea algo, presenta rebabas o deja de formar puntadas correctamente. No intentes enderezarla.'
const domesticSystem = 'Habitualmente 130/705 H en versiones domésticas; revisa el sistema y el sufijo específico de la aguja. El calibre NM (70 = 0,70 mm; 80 = 0,80 mm; 90 = 0,90 mm; 100 = 1,00 mm) mide el grosor del cuerpo de la aguja. 10, 12, 14 y 16 son sus equivalentes en otra escala.'
type NeedleDetails = Omit<Needle,'installation'|'wear'|'replacement'> & Partial<Pick<Needle,'installation'|'wear'|'replacement'>>
function needle(entry: NeedleDetails): Needle {
  return {...entry, installation: entry.installation ?? commonInstall, wear: entry.wear ?? commonWear, replacement: entry.replacement ?? replace}
}

export const needles: Needle[] = [
  needle({
    id:'universal', name:'Universal', aliases:['Uso general','130/705 H'], point:'Ligeramente redondeada',
    description:'Aguja de uso general para muchos tejidos planos y algunos puntos estables; no reemplaza a una punta especializada.',
    features:['Punta suavemente redondeada.', 'Equilibrio entre perforación y separación de fibras.'],
    gauges:'60/8 a 120/19 según fabricante; 70/10, 80/12 y 90/14 son puntos de partida frecuentes.',
    system:domesticSystem, recommended:['Popelina','Algodón tejido plano','Lino de peso medio','Gabardina fina'],
    avoid:['Cuero natural grueso','Tejidos de punto muy elásticos','Capas densas de mezclilla'],
    machines:domestic, threads:['Poliéster de uso general','Algodón para telas planas, si corresponde'], uses:['Costuras de unión','Dobladillos','Costura cotidiana'],
    mistakes:['Usar el mismo calibre para todos los grosores.', 'Confundir «universal» con compatible con cualquier máquina.'], difficulty:1, sources:[guide,anatomy,types]
  }),
  needle({
    id:'jersey',name:'Jersey',aliases:['Ballpoint doméstica','130/705 H SUK'],point:'Bola mediana',
    description:'Separa los bucles de muchos tejidos de punto en lugar de cortarlos. Es una variante de punta de bola, diseñada para jersey y otros puntos.',
    features:['Punta de bola mediana.','Reduce el riesgo de perforar y romper los bucles.'],
    gauges:'70/10 a 100/16 en líneas domésticas comunes; elegir según densidad.',
    system:domesticSystem,recommended:['Jersey de algodón','Interlock','Rib de elasticidad moderada'],
    avoid:['Cuero','Tejidos planos extremadamente densos','Punto con mucho elastano que aún salta puntadas'],
    machines:domestic,threads:['Poliéster de uso general adecuado al calibre'],uses:['Poleras','Ropa de punto','Prendas de bebé'],
    mistakes:['Elegirla solo porque la tela estira sin distinguir su estructura.', 'Coser con una puntada recta que no acompaña la elasticidad.'],
    difficulty:2,sources:[guide,points,types]
  }),
  needle({
    id:'punta-bola',name:'Punta de bola',aliases:['Ballpoint','Punta esférica','SUK','SES'],point:'Redondeada; puede ser pequeña, mediana o grande',
    description:'Familia de puntas que tienden a apartar los hilos del tejido. La aguja Jersey suele pertenecer a esta familia; no son categorías excluyentes.',
    features:['La forma concreta varía con la aplicación y el fabricante.', 'Las siglas de punta no identifican por sí solas el sistema de aguja.'],
    gauges:'70/10 a 90/14 como ejemplos domésticos frecuentes; en industria la oferta depende del sistema y la punta.',
    system:'Ejemplo doméstico: 130/705 H SUK. En sistemas industriales existen variantes de punta de bola, cuya referencia completa debe corresponder al manual.',
    recommended:['Puntos finos o medios según punta','Interlock','Tejidos de malla'],
    avoid:['Cuero natural','Materiales compactos que requieren una punta aguda'],
    machines:[...domestic,'recta-industrial','overlock','collaretera'],
    threads:['Poliéster de costura','Hilos de poliéster para tejidos de punto, según máquina'],
    uses:['Confección de tejidos de punto','Reducir el daño de bucles'],
    mistakes:['Creer que todas las puntas redondeadas son idénticas.','Comprar por sigla de punta sin confirmar el sistema.'],
    difficulty:2,sources:[points,guide,ind]
  }),
  needle({
    id:'stretch',name:'Stretch',aliases:['Elástica','130/705 H-S'],point:'Bola mediana con geometría especial de ojo y rebaje',
    description:'Pensada para tejidos muy elásticos donde la formación del bucle de hilo resulta difícil. Su diseño ayuda a reducir puntadas saltadas.',
    features:['Ojo y rebaje optimizados para capturar el bucle de hilo.','No es sinónimo de cualquier punta de bola.'],
    gauges:'75/11 y 90/14 son habituales en la línea Stretch doméstica.',
    system:domesticSystem,recommended:['Lycra o elastano en tejido de punto','Trajes de baño','Jersey muy elástico'],
    avoid:['Cuero','Mezclilla rígida gruesa','Organza tupida sin elasticidad'],
    machines:domestic,threads:['Poliéster de uso general','Hilo adecuado para puntadas elásticas'],
    uses:['Ropa deportiva','Ropa interior','Trajes de baño'],
    mistakes:['Confundir con una aguja Jersey si el material presenta saltos.', 'Usar una puntada sin elasticidad en una zona que se estira.'],
    difficulty:2,sources:[guide,types,points]
  }),
  needle({
    id:'jeans',name:'Jeans',aliases:['Denim','Mezclilla','130/705 H-J'],point:'Bola mediana en el diseño SCHMETZ, con cuerpo reforzado',
    description:'Diseñada para perforar tejidos gruesos y densos con menor flexión que una aguja general equivalente.',
    features:['Cuerpo reforzado para mejorar estabilidad.','Su mayor resistencia no aumenta la capacidad de la máquina.'],
    gauges:'70/10 a 110/18 según serie; 90/14 y 100/16 son referencias frecuentes para denim.',
    system:domesticSystem,recommended:['Mezclilla','Gabardina gruesa','Lona de peso medio'],
    avoid:['Chifón delicado','Cuero que exige punta cortante','Punto fino muy elástico'],
    machines:domestic,threads:['Poliéster resistente en un grosor admitido','Hilo de pespunte compatible con el ojo'],
    uses:['Bastas de jeans','Pespuntes','Bolsillos'],
    mistakes:['Forzar el motor al pasar una costura voluminosa.','Elegir hilo demasiado grueso para el ojo de la aguja.'],
    difficulty:2,sources:[guide,points,types]
  }),
  needle({
    id:'microtex',name:'Microtex',aliases:['Aguja fina aguda','130/705 H-M'],point:'Muy fina y aguda',
    description:'La punta estilizada favorece puntadas precisas en tejidos planos densos y delicados.',
    features:['Penetración precisa.','Puede ser más sensible a roturas si se fuerza.'],
    gauges:'60/8 a 110/18 en líneas habituales; 60/8 o 70/10 como inicio en telas muy finas.',
    system:domesticSystem,recommended:['Seda tejida','Microfibra de tejido plano','Organza','Tafetán','Popelina fina'],
    avoid:['Jersey de bucles sensibles','Punto elastizado','Cuero grueso'],
    machines:domestic,threads:['Poliéster fino','Hilo fino adecuado a la tela y al ojo'],
    uses:['Costuras precisas','Pespuntes delicados','Confección de blusas finas'],
    mistakes:['Estirar la tela al introducirla.','Usarla doblada o desgastada en seda delicada.'],
    difficulty:3,sources:[guide,points,types]
  }),
  needle({
    id:'cuero',name:'Cuero',aliases:['Leather','130/705 H LL'],point:'Cortante; geometría según variante',
    description:'Abre una perforación por corte en cuero y ciertos materiales no tejidos. En una tela de hilos entrelazados esa acción puede debilitar la estructura.',
    features:['Punta cortante especializada.','El tamaño y la dirección del corte influyen en el aspecto final de la costura.'],
    gauges:'70/10 a 110/18 según línea; 90/14 o 100/16 como ejemplos para cuero liviano o medio, si la máquina lo permite.',
    system:'Ejemplo doméstico 130/705 H LL. Las industriales pueden tener puntas LR, LL u otras; confirma el sistema, calibre y punta admitidos.',
    recommended:['Cuero natural dentro de la capacidad de la máquina','Algunos materiales sintéticos homogéneos tras prueba'],
    avoid:['Tejidos de punto','Tejidos planos','Ecocuero con base textil cuando la punta cortante dañe el soporte'],
    machines:[...domestic,'doble-arrastre','triple-arrastre'],threads:['Poliéster resistente o hilo especificado para cuero por el fabricante'],
    uses:['Pequeña marroquinería','Costuras decorativas en cuero'],
    mistakes:['Probar sobre la prenda en vez de un retazo; los agujeros permanecen.','Usar puntada muy corta que perfore demasiado el material.'],
    difficulty:3,sources:[guide,points,ind]
  }),
  needle({
    id:'bordado',name:'Bordado',aliases:['Embroidery','130/705 H-E'],point:'Bola pequeña en muchas variedades domésticas',
    description:'El ojo y el rebaje facilitan el paso de hilos de bordado y ayudan a proteger sus filamentos durante puntadas repetidas.',
    features:['Ojo y canal adecuados a hilos decorativos.','La punta varía según especialidad y fabricante.'],
    gauges:'75/11 y 90/14 son frecuentes en bordado doméstico.',
    system:'130/705 H-E es un ejemplo doméstico; algunas bordadoras requieren otro sistema. Verifica manual y bastidor.',
    recommended:['Algodón tejido plano','Lino','Materiales estabilizados','Punto con estabilizador y punta adecuada'],
    avoid:['Capas excesivas para el equipo','Cuero grueso sin agujas ni configuración específicas'],
    machines:['bordadora',...domestic],threads:['Rayón o viscosa para bordado','Poliéster de bordado','Hilo de bobina recomendado'],
    uses:['Motivos bordados','Monogramas','Costuras decorativas'],
    mistakes:['Bordar sin estabilizador cuando la tela lo necesita.','Confundir hilo de coser común con hilo de bordado especificado.'],
    difficulty:3,sources:[guide,types,ref('Brother · Bordadora PE900','https://www.brother-usa.com/p/embroidery/PE900')]
  }),
  needle({
    id:'quilting',name:'Quilting',aliases:['Acolchado','130/705 H-Q'],point:'Taperada y ligeramente redondeada',
    description:'Facilita pasar por capas de tela y guata en acolchados sin tratar el conjunto como un tejido rígido único.',
    features:['Punta y transición del cuerpo adaptadas a capas de acolchado.','La adecuación depende del grosor total.'],
    gauges:'75/11 y 90/14 en líneas domésticas frecuentes.',
    system:domesticSystem,recommended:['Capas de algodón para patchwork','Guata delgada y algodón'],
    avoid:['Cuero grueso','Capas que exceden el espacio del prensatelas','Puntos muy elásticos sin pruebas'],
    machines:domestic,threads:['Algodón o poliéster para acolchado compatible con el ojo'],
    uses:['Quilts','Mantas acolchadas','Patchwork'],
    mistakes:['Confundir la elección de aguja con la solución a todos los problemas de arrastre.','Empujar o tirar de las capas.'],
    difficulty:3,sources:[guide,types]
  }),
  needle({
    id:'topstitch',name:'Topstitch',aliases:['Pespunte','130 N'],point:'Aguda en la variante SCHMETZ Topstitch',
    description:'Aguja con ojo alargado que permite pasar hilos decorativos relativamente voluminosos con menos fricción.',
    features:['Ojo más largo.','Adecuada para pespuntes visibles y precisos cuando el tejido admite la punta.'],
    gauges:'80/12, 90/14 y 100/16 son referencias de uso frecuente.',
    system:'130 N en la variante doméstica SCHMETZ. Comprueba sistema, eje, grosor y límites de hilo del equipo.',
    recommended:['Denim de peso medio','Gabardina','Cotones para pespunte'],
    avoid:['Punto de bucles delicados','Seda muy fina con hilo grueso'],
    machines:domestic,threads:['Hilo de pespunte decorativo','Poliéster de grosor adecuado al ojo'],
    uses:['Pespuntes de jeans','Costuras vistas','Detalles de patchwork'],
    mistakes:['Aumentar siempre la tensión superior para compensar un hilo grueso.','Usar un hilo que la máquina no admite.'],
    difficulty:3,sources:[guide,ref('SCHMETZ · Topstitch','https://www.schmetzneedles.com/collections/topstitch-home-sewing-machine-needles')]
  }),
  needle({
    id:'doble',name:'Aguja doble',aliases:['Twin needle','Gemela'],point:'Dos puntas; universal, Stretch u otras según variante',
    description:'Dos agujas montadas en un cabo comparten el accionamiento y forman dos líneas de puntada en el derecho.',
    features:['En el revés se entrelazan con el hilo de canilla.','La separación entre puntas en milímetros es independiente del calibre.'],
    gauges:'Por ejemplo, 2,5/80 o 4,0/80 indican 2,5 o 4 mm de separación y calibre NM 80.',
    system:'130/705 H ZWI y variantes específicas. Únicamente si el equipo admite aguja doble, separación y puntada elegidas.',
    recommended:['Jersey con doble Stretch adecuada','Popelina y algodón con doble universal'],
    avoid:['Máquina exclusivamente recta con orificio estrecho','Tejidos demasiado gruesos o que dañen las puntas de la variante elegida'],
    machines:domestic,threads:['Dos hilos superiores compatibles','Un hilo de canilla según el manual'],
    uses:['Basta decorativa','Puntadas paralelas','Alforzas'],
    mistakes:['Confundir separación con calibre.', 'Activar zigzag ancho sin comprobar espacio.','Asumir que equivale a una recubridora.'],
    installation:[...commonInstall,'Usa solamente un prensatelas, placa, ancho de aguja y modo de puntada admitidos. Gira lentamente el volante a mano durante todo el recorrido para verificar que ambas agujas pasen libres.'],
    difficulty:3,sources:[guide,twin,types]
  }),
  needle({
    id:'triple',name:'Aguja triple',aliases:['Triple needle','Drilling'],point:'Tres puntas, habitualmente universales según variante',
    description:'Tres agujas en un cabo producen pespuntes paralelos decorativos en máquinas expresamente compatibles.',
    features:['Requiere tres hilos superiores.', 'La separación impone límites de ancho y puntada.'],
    gauges:'Ejemplos 2,5/80 o 3,0/80 según fabricante; la primera cifra describe el espaciado y 80 el calibre NM.',
    system:'130/705 H DRI es una referencia doméstica. No utilizar si el fabricante de la máquina no admite expresamente la aguja triple.',
    recommended:['Tejidos planos de peso medio y estables'],
    avoid:['Placa de agujero redondo','Máquinas sin espacio apropiado y autorización para triple aguja','Capas gruesas que excedan límites'],
    machines:domestic,threads:['Tres hilos superiores del grosor indicado','Un hilo de canilla'],
    uses:['Pespuntes decorativos','Alforzas múltiples'],
    mistakes:['Instalarla como si fuera una doble sin consultar instrucciones.','Seleccionar puntadas laterales sin comprobar holgura.'],
    installation:[...commonInstall,'Comprueba el recorrido de las tres puntas con el volante a mano, y limita las puntadas y anchuras a las permitidas.'],
    difficulty:4,sources:[guide,twin,types]
  }),
  needle({
    id:'overlock',name:'Aguja para overlock',aliases:['Overlock needle','ELx705','Serger'],point:'Según sistema y punta: universal o redondeada, entre otras',
    description:'No existe una aguja única para todas las overlock. El diseño de ojo, canal y rebaje depende del sistema que necesita la formación de puntada con garfios.',
    features:['Algunas máquinas admiten sistema doméstico; otras necesitan ELx705 u otro específico.','Las agujas pueden tener segundo canal para la formación de cadeneta.'],
    gauges:'80/12 y 90/14 son ejemplos frecuentes en ciertas overlock domésticas; no son especificaciones universales.',
    system:'ELx705, ELx705 SUK, 130/705 H u otros según equipo. No sustituyas por parecido visual; verifica la referencia completa del manual.',
    recommended:['Puntos o planos dentro de la capacidad de la overlock y la punta seleccionada'],
    avoid:['Modelo que especifica otro sistema','Materiales no admitidos por la cuchilla o arrastre'],
    machines:['overlock','collaretera'],threads:['Poliéster para overlock','Hilo texturizado en garfio solo si el manual lo admite'],
    uses:['Sobrehilados','Costuras elásticas','Cadenetas en equipos preparados'],
    mistakes:['Intercambiar ELx705 por una aguja doméstica de aspecto parecido.','Ignorar la posición o altura de inserción indicada.'],
    difficulty:3,sources:[serger,guide]
  }),
  needle({
    id:'industrial',name:'Aguja industrial',aliases:['DBx1','DPx5','DPx17','Sistema industrial'],point:'Variable: aguda, bola, cortante o especializada',
    description:'Abarca distintos sistemas industriales. Se elige primero el sistema exacto que requiere la máquina, luego la punta y el calibre adecuados a la operación.',
    features:['El cabo puede ser redondo; no siempre hay una cara plana de referencia.','Longitud, diámetro del cabo y posición del ojo varían entre sistemas.'],
    gauges:'Los calibres pueden abarcar desde NM 65 hasta NM 200 o más en distintas familias; el rango permitido lo especifica cada modelo.',
    system:'Ejemplos de familias DBx1, 134/DPx5 y DPx17. Son ejemplos distintos, no equivalentes de intercambio. Consulta el manual.',
    recommended:['Material indicado para el tipo de máquina, sistema, calibre y punta concretos'],
    avoid:['Equipo que exige sistema diferente','Prendas finas con aguja de tapicería','Punto delicado con punta cortante'],
    machines:['recta-industrial','doble-arrastre','triple-arrastre','overlock','collaretera','bordadora','invisible','ojal','botonera'],
    threads:['Hilo cuyo grosor corresponda al ojo y al equipo'],
    uses:['Confección industrial','Operaciones especializadas','Costura pesada si el equipo la admite'],
    mistakes:['Comprar solo por el número NM sin saber el sistema.', 'Orientar una aguja de cabo redondo por intuición.'],
    installation:[...commonInstall,'En un entorno industrial aplica también el procedimiento de aislamiento de energía y seguridad indicado por el fabricante.'],
    difficulty:4,sources:[ind,anatomy,ref('SCHMETZ · Aguja 134','https://www.schmetz.com/en/household-needles/products/single-needles/134-universal-needle/')]
  })
]

const brotherMech = ref('Brother · XM2701 doméstica','https://www.brother-usa.com/p/sewing/XM2701')
const janome = ref('Janome · C30 computarizada','https://www.janome.com/the-c30-computerized-sewing-machine-from-janome/')
const juki = 'https://www.juki.co.jp/industrial_e/products_e/'
const lock = ref('JUKI · DDL-8700 recta','https://www.juki.co.jp/industrial_e/products_e/apparel_e/1needle_lock_e/detail.php?cd=DDL-8700_E')
const brotherOver = ref('Brother · 1034D overlock','https://www.brother-usa.com/p/sergers-coverstitch/1034D')
const brotherCover = ref('Brother · 2340CV recubridora','https://www.brother-usa.com/p/sergers-coverstitch/2340CV')
const commonDomesticNeedles = ['universal','jersey','stretch','jeans','microtex','cuero','bordado','quilting','topstitch','doble','triple']
const safe = 'Apaga y desconecta antes de limpiar o cambiar la aguja; sigue el manual.'
const oil = 'Lubrica solo los puntos, productos e intervalos indicados por el fabricante; algunos equipos no deben aceitarse por el usuario.'
const cleanBobbin = 'Retira pelusas de los dientes y la zona de canilla con el método indicado.'
const indSafe = 'Aplica el procedimiento indicado para apagar y aislar la energía; conserva los protectores instalados.'
const test = 'Prueba tensión, longitud y arrastre en un retazo con las mismas capas antes de coser.'
export const machines: Machine[] = [
  {
    id:'domestica-mecanica',name:'Doméstica mecánica',aliases:['Máquina familiar','Máquina casera','Mecánica'],
    description:'Equipo doméstico de uso versátil con mandos mecánicos para ajustar la costura. Puede utilizar motor eléctrico: «mecánica» no significa necesariamente manual.',
    operation:'El prensatelas y dientes arrastran la tela; el gancho entrelaza hilo superior con el de canilla para formar puntada cerrada.',
    parts:['Volante','Selector de puntada','Prensatelas','Dientes de arrastre','Canilla y portacanilla','Tensor','Pedal'],
    uses:['Arreglos cotidianos','Confección de prendas','Dobladillos y aplicaciones'],
    stitches:['Recta','Zigzag','Ojal y otras, según modelo'],
    fabrics:['Popelina','Lino','Denim liviano a medio según potencia','Punto con ajuste y aguja adecuados'],
    needles:commonDomesticNeedles,advantages:['Mandos directos y fáciles de interpretar.','Buena para practicar ajustes y costuras básicas.'],
    limitations:['Ancho de puntada, fuerza y altura de prensatelas dependen del modelo.','No sustituye una máquina especializada de trabajo pesado.'],
    difficulty:1,examples:['Funda de cojín','Basta de pantalón','Falda de algodón'],
    maintenance:[safe,cleanBobbin,oil],differences:'Frente a equipos computarizados, normalmente selecciona patrones mediante perillas y levas; puede incluir funciones automáticas simples.',
    sources:[brotherMech,guide]
  },
  {
    id:'domestica-electronica',name:'Doméstica electrónica',aliases:['Electrónica','Control electrónico'],
    description:'Máquina doméstica con control electrónico de funciones, por ejemplo velocidad o posición de aguja. La clasificación comercial puede solaparse con las computarizadas.',
    operation:'Forma puntadas cerradas con aguja y canilla; un circuito regula funciones del motor y, según modelo, el control de puntadas.',
    parts:['Control electrónico de velocidad','Botones o selectores','Prensatelas','Canilla','Pedal o botón de inicio','Volante'],
    uses:['Proyectos domésticos','Arreglos detallados','Confección con control de velocidad'],
    stitches:['Recta','Zigzag','Patrones útiles y decorativos que el modelo incluya'],
    fabrics:['Planos livianos y medios','Punto elástico con configuración compatible','Denim de grosor admitido'],
    needles:commonDomesticNeedles,advantages:['Control progresivo de velocidad en modelos equipados.','Funciones como aguja arriba/abajo pueden facilitar giros.'],
    limitations:['Los automatismos difieren por equipo.','Componentes electrónicos suelen requerir servicio técnico si fallan.'],
    difficulty:2,examples:['Blusa','Costura decorativa','Bolso de tela liviana'],
    maintenance:[safe,cleanBobbin,oil,'No introduzcas líquidos ni aerosoles en los controles electrónicos.'],
    differences:'Puede conservar selectores tradicionales; el término computarizada suele enfatizar patrones programados e interfaz digital. No hay una separación comercial universal.',
    sources:[ref('Janome · Ejemplo de controles electrónicos','https://www.janome.com/product/gi-computerized-sewing-machine-in-sable/'), guide]
  },
  {
    id:'computarizada',name:'Computarizada',aliases:['Digital','Programable'],
    description:'Máquina de costura con programas de puntada seleccionables por interfaz digital. No significa automáticamente que pueda bordar con bastidor.',
    operation:'Microcontroladores gobiernan los patrones disponibles, la posición del mecanismo y otras funciones del modelo; el hilo superior se entrelaza con la canilla.',
    parts:['Pantalla o panel de selección','Controlador de velocidad','Prensatelas','Canilla','Volante','Botones de función'],
    uses:['Costuras utilitarias y decorativas','Ojales repetidos','Proyectos que aprovechan ajustes programados'],
    stitches:['Recta','Zigzag','Costuras elásticas','Patrones decorativos, según modelo'],
    fabrics:['Algodón','Lino','Puntos','Géneros delicados o gruesos dentro de las especificaciones'],
    needles:commonDomesticNeedles,advantages:['Selección guiada de patrones.','Consistencia y comodidad al repetir ajustes.'],
    limitations:['No todos los modelos guardan configuraciones ni tienen bordado.','Requiere verificar límites físicos de cada programa.'],
    difficulty:2,examples:['Vestido con ojales','Acolchado','Puntadas ornamentales'],
    maintenance:[safe,cleanBobbin,oil,'No actualices software ni conectes accesorios no admitidos.'],
    differences:'Ofrece una interfaz y patrones programados, mientras que una mecánica suele usar selección física; ambas pueden formar puntadas cerradas.',
    sources:[janome,guide]
  },
  {
    id:'recta-industrial',name:'Recta industrial',aliases:['Plana industrial','Lockstitch de una aguja'],
    description:'Máquina especializada en costura recta de puntada cerrada para producción. Existen variantes para materiales ligeros, medios y pesados.',
    operation:'El gancho enlaza hilo superior e hilo de bobina mientras el arrastre sincronizado desplaza el material.',
    parts:['Cabezal','Mesa','Motor','Prensatelas','Dientes de arrastre','Gancho y bobina','Palanca de retroceso'],
    uses:['Costuras largas de unión','Pespuntes','Operaciones productivas repetidas'],
    stitches:['Recta de puntada cerrada','Remate hacia atrás si está equipado'],
    fabrics:['Tejidos planos de grosor admitido','Popelina','Gabardina','Denim según variante'],
    needles:['industrial','punta-bola'],advantages:['Alta productividad en su operación específica.','Buena regularidad con ajustes apropiados.'],
    limitations:['Generalmente no hace zigzag ni sobrehilado.','Requiere mesa, motor y sistema de aguja específico; no es garantía de coser cualquier espesor.'],
    difficulty:3,examples:['Costuras laterales de pantalón','Camisas','Producción de prendas'],
    maintenance:[indSafe,cleanBobbin,oil,'Vigila nivel de lubricación y protege los mecanismos según el manual.'],
    differences:'Especializada en recta, a diferencia de la doméstica multipuntada. Una recta de arrastre inferior tampoco equivale a una de triple arrastre.',
    sources:[lock,ind]
  },
  {
    id:'overlock',name:'Overlock',aliases:['Remalladora','Fileteadora','Serger','Sobrehiladora'],
    description:'Enlaza hilos alrededor del borde de la tela y habitualmente lo recorta en la misma pasada. Puede unir puntos y rematar bordes según variante y enhebrado.',
    operation:'Una o más agujas trabajan con garfios o loopers; una pareja de cuchillas corta el borde si está activa. El diferencial de arrastre puede compensar estiramiento y fruncido.',
    parts:['Agujas','Garfios o loopers','Cuchillas','Dientes de arrastre diferencial','Tensores','Prensatelas'],
    uses:['Sobrehilar bordes','Unir tejidos de punto','Terminaciones interiores'],
    stitches:['Overlock de tres o cuatro hilos en modelos que las admiten','Dobladillo enrollado y otras opciones según modelo'],
    fabrics:['Jersey','Interlock','Rib','Tejidos planos que se deshilachan'],
    needles:['overlock','industrial','punta-bola'],advantages:['Recorta y remata en una pasada.','Costuras flexibles según configuración.'],
    limitations:['No reemplaza la recta para cierres o pespuntes.','La cuchilla puede dañar material si se corta una zona incorrecta.','No todas tienen las mismas puntadas.'],
    difficulty:3,examples:['Costuras interiores de polera','Remate de márgenes','Terminación enrollada de tela fina'],
    maintenance:[safe,'Limpia pelusas de loopers y cuchillas sin tocar filos; sustituye cuchillas según manual.',oil,'Enhebra en el orden especificado con el prensatelas en la posición indicada.'],
    differences:'La overlock envuelve el borde y suele recortarlo; la collaretera hace puntadas de cobertura, normalmente sin cortarlo.',
    sources:[brotherOver,serger]
  },
  {
    id:'collaretera',name:'Collaretera',aliases:['Recubridora','Coverstitch','Collarinera'],
    description:'Realiza puntadas de cobertura, típicamente líneas paralelas en el derecho y una red de hilo en el revés, adecuadas a dobladillos elásticos.',
    operation:'Una, dos o tres agujas según programa se combinan con un garfio inferior. Algunas máquinas integran cobertura superior.',
    parts:['Agujas','Garfio inferior','Guías de hilo','Tensores','Prensatelas','Arrastre diferencial cuando está disponible'],
    uses:['Bastas de poleras','Terminación de mangas','Aplicación de ribetes con accesorio'],
    stitches:['Recubrimiento de dos o tres agujas según modelo','Cadeneta si está disponible'],
    fabrics:['Jersey','Rib','Interlock','Punto deportivo'],
    needles:['overlock','industrial','punta-bola'],advantages:['Acabado flexible y aspecto similar al industrial de muchas poleras.','Cubre el margen del dobladillo por el revés.'],
    limitations:['No sustituye la recta ni normalmente recorta borde.','Los inicios, finales y saltos de puntada requieren práctica.'],
    difficulty:3,examples:['Basta de polera','Manga de ropa deportiva','Ribete de escote'],
    maintenance:[safe,'Retira pelusas y residuos de hilo de las vías indicadas.',oil,test],
    differences:'No confundir con overlock ni aguja doble doméstica: la recubridora utiliza garfio y su formación de puntada es distinta.',
    sources:[brotherCover,serger]
  },
  {
    id:'bordadora',name:'Bordadora',aliases:['Máquina de bordar','Embroidery machine'],
    description:'Equipo que reproduce diseños de bordado sobre materiales estabilizados. Puede ser exclusiva de bordado o combinar costura y bordado.',
    operation:'La máquina controla el desplazamiento del bastidor relativo a la aguja siguiendo un diseño digital compatible.',
    parts:['Bastidor','Carro de bordado','Aguja','Prensatelas de bordado','Canilla','Panel de selección'],
    uses:['Personalización','Logos','Motivos ornamentales'],
    stitches:['Puntadas de bordado según diseño: corrido, satén, relleno y otras'],
    fabrics:['Algodón estabilizado','Lino','Polar con estabilizador adecuado','Punto estabilizado según modelo'],
    needles:['bordado','industrial'],advantages:['Repite diseños con precisión.','Permite personalización con distintos hilos.'],
    limitations:['Área limitada por bastidor y diseño.','Los espesores, archivos y cantidades de agujas admitidos dependen de modelo.','Un equipo exclusivo de bordado no sirve como máquina doméstica normal.'],
    difficulty:3,examples:['Iniciales en toalla','Logo en polera','Motivo en bolso'],
    maintenance:[safe,'Limpia zona de gancho y canilla; no bloquees ni fuerces el carro.',oil,'Mantén los bastidores y hilos libres de residuos.'],
    differences:'El bastidor se mueve de forma programada para crear un motivo; una doméstica decorativa normalmente desplaza el material con dientes de arrastre.',
    sources:[ref('Brother · PE900','https://www.brother-usa.com/p/embroidery/PE900'),guide]
  },
  {
    id:'invisible',name:'Puntada invisible',aliases:['Bastilladora invisible','Blindstitch','Bastera'],
    description:'Máquina especializada en sujetar bastas con mínimas mordidas de hilo visibles en el derecho; el resultado depende del tejido y ajuste.',
    operation:'En modelos especializados una aguja curva toma pequeñas porciones del tejido doblado y forma puntadas sin atravesar toda la capa exterior.',
    parts:['Guía para doblez','Prensador','Aguja específica','Ajuste de profundidad','Selector de salto si existe'],
    uses:['Bastas de pantalón','Faldas formales','Terminaciones discretas'],
    stitches:['Puntada invisible','Puntada con salto (en modelos equipados)'],
    fabrics:['Tejidos planos de peso liviano a medio según modelo','Lana de sastrería','Telas de vestir'],
    needles:['industrial'],advantages:['Bastas rápidas con pocas marcas externas.','Profundidad ajustable según equipo.'],
    limitations:['Los tejidos muy finos necesitan pruebas cuidadosas.','No reemplaza costuras de unión ni pespuntes.','Puede requerir aguja curva específica, como 29BL en un modelo.'],
    difficulty:3,examples:['Pantalón de vestir','Falda','Basta de abrigo si el espesor es admitido'],
    maintenance:[safe,'Limpia el mecanismo y conserva el protector ocular.',oil,test],
    differences:'Una doméstica con puntada invisible puede simular una operación similar; la especializada usa mecanismos y aguja propios del modelo.',
    sources:[ref('Reliable · Maestro 600SB: puntada invisible','https://www.reliablecorporation.com/pages/600sb')]
  },
  {
    id:'ojal',name:'Máquina de ojal',aliases:['Ojaladora','Buttonhole'],
    description:'Equipo especializado para fabricar ojales repetibles. Los modelos varían en forma, tamaño, tecnología y modo de corte.',
    operation:'Sujeta y desplaza la tela o el mecanismo de puntada para rodear la abertura; en equipos de corte integrado una cuchilla abre el ojal en el ciclo especificado.',
    parts:['Prensa o mordaza','Aguja','Mecanismo de puntada','Cuchilla si está equipada','Control de longitud y patrón','Protección'],
    uses:['Ojales de camisería','Ojales repetidos en producción','Terminaciones de chaquetas con equipo compatible'],
    stitches:['Ojal recto o forma específica del modelo','Presillas de refuerzo según el programa'],
    fabrics:['Camisería','Gabardina','Sastrería con estabilización y variante adecuadas'],
    needles:['industrial'],advantages:['Regularidad entre ojales.','Operación automatizada en modelos equipados.'],
    limitations:['No todos hacen ojo de cerradura ni todos los tamaños.','Cuchilla y mordaza requieren ajuste y seguridad profesional.'],
    difficulty:4,examples:['Camisa','Uniforme','Pantalón de vestir'],
    maintenance:[indSafe,'Revisa estado de la cuchilla y las mordazas con el equipo aislado, según manual.',oil,'Prueba primero con las mismas capas y entretela.'],
    differences:'La ojaladora forma y a veces corta ojales; la botonera fija botones. Las domésticas suelen hacer un ojal sin cortar automáticamente.',
    sources:[ref('JUKI · LBH-780 ojaladora',juki+'apparel_e/button_hole_e/detail.php?cd=LBH-780_E'),ind]
  },
  {
    id:'botonera',name:'Máquina botonera',aliases:['Fijadora de botones','Button attaching'],
    description:'Equipo para fijar botones al material mediante patrones de puntada; el tipo de botón y accesorios dependen del modelo.',
    operation:'La mordaza mantiene el botón y el material, mientras un mecanismo dirige la aguja por sus orificios siguiendo el patrón elegido.',
    parts:['Mordaza de botón','Aguja','Guía de hilo','Prensa de material','Control de patrón','Protector'],
    uses:['Fijación repetida de botones compatibles','Producción de camisas y uniformes'],
    stitches:['Patrón de dos o cuatro orificios si el modelo admite ambos','Refuerzo o ciclo programado según equipo'],
    fabrics:['Camisería','Telas de uniforme','Tejidos dentro del grosor autorizado'],
    needles:['industrial'],advantages:['Alineación y repetición controladas.','Reduce el tiempo de una operación específica.'],
    limitations:['No fabrica ojales.','Botones con pie pueden requerir accesorio o equipo diferente.','La posición incorrecta puede ocasionar colisión.'],
    difficulty:4,examples:['Camisas','Blusas','Ropa corporativa'],
    maintenance:[indSafe,'Limpia mordazas y zona de puntada según instrucciones.',oil,'Verifica patrón, diámetro y espacio de los orificios en una prueba.'],
    differences:'Fija el botón; una ojaladora confecciona su apertura correspondiente.',
    sources:[ref('JUKI · LK-1903C botonera',juki+'apparel_e/button_attach_e/detail.php?cd=LK-1903C_E'),ind]
  },
  {
    id:'doble-arrastre',name:'Doble arrastre',aliases:['Arrastre superior e inferior','Top and bottom feed','Pie caminante industrial'],
    description:'Máquina especializada con dos sistemas de alimentación, habitualmente prensatelas de arrastre superior y dientes inferiores; el término comercial puede variar.',
    operation:'El arrastre superior ayuda a mover las capas junto al inferior para limitar diferencias de desplazamiento entre ellas.',
    parts:['Prensatelas alternante o transportador superior','Dientes inferiores','Aguja','Gancho','Bobina','Control de presión y arrastre'],
    uses:['Costuras de capas múltiples','Tapicería de grosor admitido','Bolsos de materiales densos'],
    stitches:['Recta de puntada cerrada en variantes típicas'],
    fabrics:['Lona','Tejidos de tapicería','Ecocuero o cuero dentro de la capacidad del equipo'],
    needles:['industrial','cuero'],advantages:['Mejora transporte de capas con fricción distinta.','Ayuda a prevenir desfases entre capas.'],
    limitations:['No toda máquina de doble arrastre admite materiales muy gruesos.','No confundir con un accesorio de pie caminante doméstico.'],
    difficulty:4,examples:['Bolso de lona','Cojines de tapicería','Fundas resistentes'],
    maintenance:[indSafe,'Retira residuos cerca de gancho y transportadores.',oil,'Comprueba presión y sincronización mediante instrucciones del manual.'],
    differences:'En un doble arrastre superior e inferior, el transporte lo realizan prensatelas y dientes. En el triple arrastre unison-feed también participa la aguja. Consulta el mecanismo real del modelo.',
    sources:[ref('JUKI · DU-1181N arrastre superior e inferior',juki+'lether_e/flatbed_e/detail.php?cd=DU-1181N_E'),ind]
  },
  {
    id:'triple-arrastre',name:'Triple arrastre',aliases:['Arrastre compuesto','Unison feed','Compound feed'],
    description:'Máquina que habitualmente coordina aguja, prensatelas de transporte y dientes inferiores para alimentar materiales de varias capas. La denominación depende del mercado.',
    operation:'La aguja acompaña el movimiento del material durante una fase del ciclo, coordinada con prensatelas de arrastre y dientes inferiores.',
    parts:['Aguja con avance','Prensatelas alternantes','Dientes de arrastre','Gancho','Bobina','Reguladores de arrastre'],
    uses:['Tapicería','Marroquinería acorde al equipo','Costuras largas en multicapas'],
    stitches:['Recta de puntada cerrada en modelos habituales'],
    fabrics:['Cuero y ecocuero según punta y modelo','Lona','Tejidos de tapicería','Materiales técnicos multicapa admitidos'],
    needles:['industrial','cuero'],advantages:['Alimentación coordinada que puede reducir desplazamiento de capas.','Útil en operaciones pesadas que requieren un avance estable.'],
    limitations:['No garantiza capacidad ilimitada ni sustituye una máquina de cuero de cualquier clase.','Los mecanismos y el peso requieren entrenamiento y mantenimiento.'],
    difficulty:5,examples:['Tapicería','Bolsos robustos','Fundas de varias capas'],
    maintenance:[indSafe,oil,'Retira pelusas de arrastre y gancho; revisa protectores antes de operar.',test],
    differences:'El arrastre unificado incorpora el movimiento de aguja además del prensatelas de arrastre y los dientes; compara la especificación real, no solo el nombre comercial.',
    sources:[ref('JUKI · DNU-1541 arrastre unificado',juki+'lether_e/flatbed_e/detail.php?cd=DNU-1541_E'),ind]
  }
]
