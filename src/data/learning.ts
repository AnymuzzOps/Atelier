import type { Lesson, Project, Concept, Source } from './types'

const guide: Source = { label: 'SCHMETZ · Guía de agujas', url: 'https://www.schmetzneedles.com/pages/needle-guide' }
const match: Source = { label: 'SCHMETZ · Agujas según tejido', url: 'https://www.schmetzneedles.com/blogs/blog/needle-fabric-recommendations' }
const threads: Source = { label: 'Coats · Selección de hilos', url: 'https://www.coats.com/en/info-hub/selecting-your-sewing-threads/' }
const stitches: Source = { label: 'Coats · Tipos básicos de puntada', url: 'https://www.coats.com/es/info-hub/basic-stitch-types/' }
const seams: Source = { label: 'Coats · Tipos de costura', url: 'https://www.coats.com/en-us/info-hub/seam-types/' }
const active: Source = { label: 'Coats · Costuras para ropa deportiva e interior', url: 'https://www.coats.com/en/info-hub/about-soft-and-secure-seams-for-activewear-and-intimates/' }
const manual: Source = { label: 'Brother · Manual de máquina doméstica (ES/EN, serie LX)', url: 'https://www.brother-usa.com/-/media/brother/product-catalog-media/documents/2020/08/17/09/19/um_lx_3125_enes_1612.pdf' }
const threading: Source = { label: 'Singer · Cómo enhebrar una máquina', url: 'https://help.singer.com/en-US/how-do-i-thread-my-sewing-machine-389064' }
const singer: Source = { label: 'Singer · Solución de problemas y consejos', url: 'https://www.singer.com/pages/singer-machine-faqs-helpful-tips-and-troubleshooting-guide' }
const prep: Source = { label: 'Sewing & Craft Alliance · Preparación del género', url: 'https://www.sewing.org/learn_to_sew/properly_preparing_fabric.html' }
const select: Source = { label: 'Sewing & Craft Alliance · Selección de géneros', url: 'https://www.sewing.org/learn_to_sew/selecting_suitable_fabrics.html' }
const serger: Source = { label: 'JUKI · Overlock MO-655N y alimentación diferencial', url: 'https://www.juki.co.jp/household_en/products/list/lock/mo655n.html' }
const cover: Source = { label: 'JUKI · Recubridora industrial MF-7900', url: 'https://www.juki.co.jp/industrial_e/products_e/apparel_e/cover_e/detail.php?cd=MF-7900%2F7900D_H22_H23_E' }
const industrial: Source = { label: 'JUKI · Overlock industrial MO-6900C', url: 'https://www.juki.co.jp/industrial_e/products_e/apparel_e/overlock_e/detail.php?cd=MO-6900C_E' }

const s = (title:string, body:string) => ({title, body})
const q = (question:string, options:string[], correct:number, explanation:string) => ({question,options,correct,explanation})
export const lessons: Lesson[] = [
{
 id:'partes-maquina',title:'Conoce las partes de una máquina',level:'Principiante',duration:12,
 summary:'Identifica los mandos y el recorrido del hilo antes de sentarte a coser.',
 sections:[
 s('Zona de costura','La aguja lleva el hilo superior hacia la zona de la bobina (carrete inferior). El prensatelas sostiene el género sobre los dientes de arrastre. La placa aguja tiene aberturas y marcas que ayudan a guiar el margen.'),
 s('Mandos y alimentación','El selector de puntada controla el patrón; el largo y ancho, cuando se pueden ajustar, modifican su geometría. El volante mueve el mecanismo y el pedal o botón de inicio controla la marcha. No fuerces el volante ni supongas que todos los modelos giran igual.'),
 s('Seguridad','Lee el manual de tu modelo. Apaga y desconecta la máquina antes de intervenir la aguja, el prensatelas o la zona de la bobina; no abras tapas internas. Mantén los dedos alejados de la aguja y las cuchillas de una overlock.')
 ],
 practice:'Con la máquina desconectada, localiza diez piezas. Busca en el manual qué dispositivos de control tiene tu modelo y cómo se instala la bobina.',
 questions:[q('¿Qué elemento desplaza el género en una máquina doméstica convencional?',['La palanca tirahilo','Los dientes de arrastre','El portacarrete'],1,'Los dientes inferiores trabajan con el prensatelas para transportar el género.'),q('¿Qué representa la marca de margen en muchas placas aguja?',['Una referencia de distancia desde la aguja','La tensión del hilo','El calibre obligatorio'],0,'La placa suele incorporar guías de distancia; comprueba la posición de la aguja y el manual.')],sources:[manual,singer]
},
{
 id:'enhebrado',title:'Aprende a enhebrar',level:'Principiante',duration:15,
 summary:'Prepara el hilo superior y la bobina para formar una costura estable.',
 sections:[
 s('Hilo superior','Detén y desconecta la máquina; eleva el prensatelas y coloca la aguja y la palanca tirahilo arriba según el manual. Sigue las guías numeradas pasando entre los discos de tensión y por la palanca tirahilo. Enhebra el ojo en el sentido indicado por el fabricante.'),
 s('Bobina','Usa el tipo y altura de bobina de tu modelo. Enróllala uniformemente sin exceso. Colócala con el sentido de desenrollado indicado, alojando el hilo bajo su guía de tensión. El método de extraer el hilo inferior depende de la máquina.'),
 s('Comprobación','Vuelve a conectar después de completar la preparación. En un retazo, baja el prensatelas y cose lentamente; una maraña debajo puede deberse al hilo superior mal colocado, no necesariamente a la bobina.')
 ],
 practice:'Enhebra siguiendo el manual dos veces. Cose en un retazo doblado con hilos de colores distintos del mismo tipo para distinguir qué hilo aparece en cada cara.',
 questions:[q('¿Por qué se eleva el prensatelas al enhebrar el hilo superior?',['Para abrir la ruta de tensión en muchos modelos','Para aumentar la velocidad','Para deformar la bobina'],0,'En muchas máquinas domésticas, al levantar el prensatelas se abren los discos y el hilo puede asentarse bien.'),q('¿Una bobina de tamaño parecido sirve siempre?',['Sí, si es de plástico','No, debe corresponder al modelo','Sí, si enhebra fácilmente'],1,'La forma, altura y especificación de bobina pueden cambiar cómo se forma la puntada.')],sources:[threading,manual,singer]
},
{
 id:'tipos-agujas',title:'Elige entre los tipos de agujas',level:'Principiante',duration:15,
 summary:'Separa tres decisiones: sistema de aguja, punta y calibre.',
 sections:[
 s('Sistema','La forma del talón, longitud y posición del ojo deben corresponder al mecanismo de la máquina. 130/705 H es habitual en domésticas, pero no es un sistema universal de equipos; consulta el manual incluso en modelos overlock.'),
 s('Punta','Universal suele servir en numerosos géneros planos, Jersey en muchos tejidos de punto, Stretch ayuda en elásticos con saltos de puntada, Microtex ayuda en tejidos finos o tupidos y Jeans en mezclillas. Para cuero verdadero considera una punta cortante adecuada; una punta cortante puede dañar textiles.'),
 s('Calibre','80/12 combina NM 80 (diámetro nominal de 0,80 mm) y designación americana 12. El calibre se ajusta al grosor, densidad, número de capas e hilo, no solamente al nombre de la tela. Una aguja demasiado gruesa puede dejar perforaciones.')
 ],
 practice:'Compara costuras en popelina y jersey con agujas adecuadas a cada material. Cambia solamente una variable a la vez; observa saltos, enganches y perforaciones.',
 questions:[q('¿Qué cambia entre 70/10 y 90/14?',['El color del hilo','El calibre','Necesariamente el sistema'],1,'Son designaciones del diámetro nominal, no garantizan un sistema o tipo de punta concreto.'),q('¿Qué debes verificar primero al comprar agujas para una overlock?',['La marca del género','La longitud del pedal','El sistema aceptado por el modelo'],2,'Hay overlocks que requieren sistemas específicos. El manual tiene prioridad.')],sources:[guide,match,manual]
},
{
 id:'reconocer-generos',title:'Reconoce los géneros',level:'Principiante',duration:18,
 summary:'Identifica composición, estructura y acabados: son características distintas.',
 sections:[
 s('Fibra y estructura','Algodón, lino y poliéster son fibras. Popelina es una construcción de tejido plano; jersey es un tejido de punto; satén nombra una ligadura de superficie brillante. Una misma fibra puede formar géneros muy diferentes.'),
 s('Cómo observar','Examina con luz la superficie: en tejido plano se cruzan urdimbre y trama; en punto se entrelazan bucles. Prueba en ambas direcciones una extensión muy suave y observa recuperación, transparencia y caída. Un plano al bies también puede ceder.'),
 s('Antes de comprar o cortar','Revisa etiqueta de composición, ancho, encogimiento y cuidados. Peso, densidad, acabados y mezclas modifican el comportamiento. Lava o acondiciona una muestra conforme a los cuidados de la futura prenda.')
 ],
 practice:'Reúne tres retazos con etiqueta. Anota fibra, estructura, caída, dirección de máxima elasticidad y si se deshilachan.',
 questions:[q('¿El satén indica necesariamente que el género es seda?',['Sí','No, describe una estructura; admite distintas fibras','Solo en colores claros'],1,'Puede fabricarse con seda, poliéster y otras fibras.'),q('¿Qué conviene revisar junto con la composición?',['Solo el precio','Solo el color','Estructura, grosor, cuidados y elasticidad'],2,'Estas propiedades ayudan a predecir corte, costura, uso y conservación.')],sources:[select,prep,match]
},
{
 id:'puntadas-basicas',title:'Conoce las puntadas básicas',level:'Principiante',duration:16,
 summary:'Aprende a distinguir puntadas de unión, remate y acabado.',
 sections:[
 s('Puntada recta','La recta de doble pespunte forma una unión con hilo superior e inferior. Es habitual para uniones de tejido plano y pespuntes; puede limitar el estiramiento de una unión elástica.'),
 s('Zigzag','La aguja se mueve lateralmente en máquinas que lo admiten. Un zigzag estrecho o una puntada elástica del modelo permite más movimiento; uno más ancho puede ayudar a sobrehilar bordes, sin equivaler a una overlock.'),
 s('Largo y ancho','El largo cambia la separación de puntadas; el ancho afecta la oscilación cuando corresponde. El resultado depende del arrastre, tejido e hilo. En retazos anota los ajustes, verifica que no aparezcan frunces ni agujeros y revisa el revés.')
 ],
 practice:'Haz una muestra de recta, zigzag estrecho y zigzag amplio si tu máquina los ofrece. Etiqueta los ajustes y compara resistencia y extensión.',
 questions:[q('¿Qué puntada suele servir para unir popelina sin elasticidad?',['Recta','Solo ojal','Solo recubridora'],0,'Una recta de longitud adecuada al género suele bastar; verifica tensión y margen.'),q('¿Un zigzag doméstico corta el sobrante como una overlock?',['Sí','No, salvo un accesorio especial que lo permita','Sí, si es ancho'],1,'La overlock suele combinar recorte y formación de puntadas mediante áncoras; un zigzag solo no realiza ese mecanismo.')],sources:[stitches,seams,manual]
},
{
 id:'primeras-costuras',title:'Realiza tus primeras costuras',level:'Principiante',duration:20,
 summary:'Practica guiar el material, respetar márgenes y terminar la unión.',
 sections:[
 s('Preparación','Usa un tejido plano estable de peso medio. Corta dos piezas iguales con guía del hilo recto y marca un margen de 1 cm como ejercicio. Coloca las caras exteriores enfrentadas y sujeta fuera del recorrido de la aguja.'),
 s('Coser','Baja el prensatelas, inicia lento y fija el comienzo por el método que indique tu máquina y convenga al género. Mira la guía del margen en vez de la aguja; acompaña el género sin tirarlo. Para girar una esquina, detén la marcha y sigue la técnica del modelo con aguja abajo si es posible.'),
 s('Plancha y acabado','Revisa la unión por ambas caras, termina los bordes si se deshilachan y plancha según temperatura admisible. Usa un paño de plancha cuando el género lo requiera.')
 ],
 practice:'Realiza tres uniones rectas de 15 cm y una esquina con un margen uniforme, sin pasar sobre alfileres. Compara con la marca y anota cómo mejorar.',
 questions:[q('¿Qué haces si el género no se mantiene en la guía?',['Tirar fuerte desde atrás','Detener, realinear y continuar suavemente','Subir la velocidad'],1,'Forzar el arrastre puede desviar o quebrar la aguja y afectar la puntada.'),q('¿Qué revisar antes de planchar?',['Etiqueta de cuidado y prueba en un retazo','Solo ancho de tela','Número del pedal'],0,'El calor puede dañar fibras, acabados y recubrimientos.')],sources:[manual,prep,seams]
},
{
 id:'telas-elasticas',title:'Trabaja con telas elásticas',level:'Intermedio',duration:20,
 summary:'Evita costuras que se rompen, ondulan o saltan al estirarse.',
 sections:[
 s('Extensión y recuperación','Mide una sección sin deformarla permanentemente; si 10 cm llegan a 14 cm, la extensión es 40 %. Observa si vuelve a la longitud inicial. La dirección de mayor extensión importa al cortar y colocar la prenda.'),
 s('Aguja y unión','Prueba aguja Jersey o Stretch según estructura y contenido elástico, con calibre apropiado. Un zigzag estrecho, puntada elástica o overlock de 4 hilos adecuada conservan mejor el movimiento que una recta rígida en muchas aplicaciones.'),
 s('Evitar ondas','No estires al alimentar. Si hay regulación de presión, prueba una menor; una overlock con diferencial permite ajustar relación de arrastre. La regulación concreta cambia por máquina y material. Comprueba la costura estirándola como se usará.')
 ],
 practice:'Corta tiras con y contra la dirección más elástica. Compara unión al estirar y recuperación con tres ajustes; registra los resultados en el cuaderno.',
 questions:[q('10 cm se extienden a 13 cm. ¿Qué extensión tienen?',['3 %','30 %','130 %'],1,'La extensión relativa es (13 − 10) / 10 × 100 = 30 %.'),q('¿Qué hacer ante un jersey ondulado?',['Estirarlo más mientras cose','Probar arrastre y presión con un retazo','Cambiar siempre a la aguja más gruesa'],1,'Las ondas pueden originarse en alimentación o elongación; prueba parámetros compatibles.')],sources:[guide,active,serger]
},
{
 id:'dobladillos',title:'Realiza dobladillos',level:'Intermedio',duration:18,summary:'Elige un borde acorde a la caída, grosor y elasticidad de la prenda.',
 sections:[
 s('Borde doblado','En un plano estable, dobla una o dos veces según el acabado y el grosor. Marca y plancha sin estirar; en bordes curvos o al bies deja que la pieza repose antes de nivelarla si el modelo lo exige.'),
 s('Dobladillo discreto','La puntada invisible doméstica o una máquina específica toma pequeños bocados del derecho. Ajusta ancho y posición en un retazo para evitar que se vean excesivamente.'),
 s('Dobladillo elástico','Una collaretera crea líneas superiores y cobertura inferior; una aguja doble doméstica puede imitar el aspecto, pero necesita compatibilidad, ancho seguro y prueba de elongación. No son mecanismos idénticos.')
 ],
 practice:'Prepara tres muestras: doblez con recta en plano, invisible y opción elástica disponible. Compara el volumen y la apariencia exterior.',
 questions:[q('¿Una aguja doble puede instalarse en cualquier máquina?',['Sí','Solo si el modelo y la configuración lo permiten','Solo si el género es blanco'],1,'Comprueba área de aguja, placa, prensatelas, sistema y ajustes permitidos.'),q('¿Qué acabado considerarías en una polera que debe ceder?',['Recubridora o puntada elástica probada','Recta muy corta siempre','Puntada invisible sin prueba'],0,'La unión necesita acompañar la extensión de uso; comprueba una muestra.')],sources:[stitches,manual,cover,guide]
},
{
 id:'cierres',title:'Instala cierres',level:'Intermedio',duration:25,summary:'Controla la ubicación de los dientes y el acabado de la abertura.',
 sections:[
 s('Elegir cierre','Elige largo, tipo (espiral, dientes, invisible) y resistencia según la prenda. Una solapa o forro requiere prever dónde terminará el carro. Refuerza la abertura cuando el tejido se deforme.'),
 s('Posicionar y sujetar','Marca extremos y márgenes con la prenda presentada. Hilvana o usa sujeción adecuada al género. El prensatelas de cierre compatible permite coser cerca de la cadena sin rozar los dientes.'),
 s('Coser y verificar','Comprueba recorrido de aguja a mano conforme al manual antes de iniciar. Detente antes de obstáculos: pasa el carro con la máquina detenida y aguja en posición apropiada si el método lo permite. No coses sobre dientes metálicos ni topes rígidos. Prueba apertura completa.')
 ],
 practice:'Coloca un cierre convencional en una abertura de dos retazos. Verifica que los bordes se alineen con el cierre cerrado y que no haya enganches.',
 questions:[q('¿Qué accesorio suele facilitar coser junto al cierre?',['Prensatelas de cierre compatible','Bobina de mayor diámetro','Aguja doble obligatoria'],0,'El prensatelas adecuado deja espacio lateral para aproximarse sin golpear la cadena.'),q('¿Qué haces si la aguja podría golpear el tope?',['Acelerar','Detener y cambiar recorrido sin atravesarlo','Usar hilo más grueso'],1,'Los topes duros pueden romper o desviar una aguja.')],sources:[manual,guide,seams]
},
{
 id:'ojales',title:'Realiza ojales',level:'Intermedio',duration:22,summary:'Dimensiona una abertura segura y proporciona estabilidad a sus bordes.',
 sections:[
 s('Medir','El diámetro y grosor del botón influyen en el largo útil; utiliza la guía del prensatelas automático si existe, o marca el largo según la prueba. Considera posición vertical u horizontal según diseño y tracción.'),
 s('Estabilizar','Prueba con las mismas capas y entretela de la prenda. En géneros blandos o elásticos, un estabilizador adecuado puede mejorar la regularidad. Elige el ajuste de ojal siguiendo el manual.'),
 s('Abrir','Realiza una muestra y comprueba que el botón entra sin estirar demasiado. Con la pieza fuera de la máquina, abre cuidadosamente el centro del ojal sin cortar las presillas ni las columnas de puntadas.')
 ],
 practice:'Haz tres ojales en una tira con entretela; ajusta longitud y densidad. Ábrelos y comprueba con el mismo botón.',
 questions:[q('¿Por qué probar con las capas reales?',['Porque el arrastre y la densidad cambian con el espesor','Solo por color','Porque elimina siempre la necesidad de entretela'],0,'El grosor y estabilidad inciden en formación y regularidad del ojal.'),q('¿Qué parte no debes cortar al abrir el ojal?',['El centro libre','Las presillas y puntadas del borde','Un hilo de hilván externo'],1,'Las puntadas protegen y delimitan la abertura; cortarlas debilita el ojal.')],sources:[manual,singer,seams]
},
{
 id:'tension-hilo',title:'Ajusta la tensión del hilo',level:'Intermedio',duration:17,summary:'Distingue un defecto de enhebrado de un verdadero desajuste de tensión.',
 sections:[
 s('Equilibrio','En el doble pespunte normal, los entrelazados idealmente se acercan al interior de la unión. El grosor de capas, acabado, hilo y ajuste influyen. No extrapoles este criterio sin cambios a zigzag, puntadas decorativas u overlock.'),
 s('Diagnóstico ordenado','Ante lazos, revisa enhebrado superior con prensatelas elevado, bobina correcta y aguja nueva compatible. Retira pelusas siguiendo el manual y prueba antes de cambiar tensión.'),
 s('Ajuste gradual','Parte de la posición indicada para el modelo. Ajusta de a poco, anota posición y compara en igual muestra. No gires tornillos de la cápsula sin indicación y procedimiento del fabricante.')
 ],
 practice:'En dos capas planas y con hilos del mismo tipo de colores distintos, registra la tensión de referencia y prueba dos pequeños ajustes. Vuelve al valor inicial.',
 questions:[q('¿Qué se revisa primero si hay una madeja de hilo bajo el género?',['Enhebrado del hilo superior y aguja','Tornillo de bobina directamente','Cambiar placa'],0,'El superior fuera de tensión o de la palanca tirahilo es una causa frecuente; revisa las rutas antes de ajustar.'),q('¿Es correcto usar una sola tensión fija para todas las combinaciones?',['Sí','No, verifica costura de muestra','Solo en lino'],1,'Género, hilo y puntada modifican el equilibrio óptimo.')],sources:[manual,threading,singer]
},
{
 id:'overlock-basica',title:'Trabaja con overlock',level:'Intermedio',duration:25,summary:'Controla las áncoras, el diferencial y el recorte de bordes.',
 sections:[
 s('Qué hace','La overlock utiliza aguja(s) y áncoras para envolver el canto del género; muchos modelos recortan el borde al mismo tiempo. Algunas configuraciones unen y sobrehílan; otras son principalmente acabado.'),
 s('Enhebrado y muestra','Enhebra con el equipo desconectado en el orden especificado, que importa para formar cadena. Verifica tipo de aguja y posición de cuchillas. Comprueba ancho de corte, largo y tensión con la misma combinación de género e hilo.'),
 s('Diferencial','El arrastre diferencial altera la relación de avance entre grupos de dientes. Permite, según ajuste, compensar ondas o fruncir. No confundas diferencial con tensión; ambos afectan cosas distintas. Evita coser sobre alfileres y mantén dedos lejos de las cuchillas.')
 ],
 practice:'Con autorización e instrucción del manual, cose retazos de punto con diferencial de referencia y dos ajustes distintos. Compara ondulación, ancho y elongación.',
 questions:[q('¿Qué problema puede compensar el diferencial?',['Ondulación por alimentación del tejido elástico','Un sistema de aguja incompatible','Un hilo roto dentro del carrete'],0,'La relación entre dientes delanteros y posteriores influye en estiramiento o recogido.'),q('¿Una overlock de cuatro hilos es automáticamente collaretera?',['No, sus mecanismos/puntadas pueden ser distintos','Sí','Solo por tener pedal'],0,'La recubridora crea otra familia de puntadas. Solo equipos expresamente combinados ofrecen ambas funciones.')],sources:[serger,stitches,cover]
},
{
 id:'generos-delicados',title:'Trabaja con géneros delicados',level:'Avanzado',duration:22,summary:'Reduce enganches, desplazamientos y marcas en materiales finos.',
 sections:[
 s('Preparación','Identifica si el delicado es tejido fino, satén, encaje o punto. Corta sobre superficie lisa, sin dejar colgar el género. Emplea pesos o sujeciones que no dejen marcas y respeta dirección del hilo y brillo.'),
 s('Aguja, hilo y soporte','Para planos finos o densos, prueba Microtex de calibre fino compatible y hilo suave del grosor apropiado. Si el tejido es punto, la punta puede ser distinta. Un papel o estabilizador temporal compatible puede impedir que la tela baje por la placa; retíralo sin dañarla.'),
 s('Acabado','Una costura francesa puede encerrar bordes finos deshilachables en uniones rectas, pero agrega volumen en curvas. Un dobladillo enrollado requiere muestra para valorar caída y ondulación. Haz pruebas de planchado para evitar brillo o deformación.')
 ],
 practice:'Haz una unión fina y otra francesa en el mismo retazo. Revisa transparencia, volumen y orificios a contraluz.',
 questions:[q('¿Microtex es obligatoria para cualquier género delicado?',['Sí','No, depende de la estructura y máquina','Solo si es blanco'],1,'Una punta aguda puede perforar bucles de un punto; ajusta la elección a la estructura.'),q('¿Cuál es el propósito de una costura francesa?',['Encerrar bordes crudos en una segunda unión','Recubrir comandos de la máquina','Aumentar elasticidad automáticamente'],0,'Oculta el borde deshilachable y suele ser útil en planos finos.')],sources:[guide,match,seams,prep]
},
{
 id:'prendas-complejas',title:'Confecciona prendas complejas',level:'Avanzado',duration:30,summary:'Planifica el orden de montaje y prueba el ajuste antes de cerrar zonas.',
 sections:[
 s('Despiece','Lee molde, holguras, piezas al hilo, piquetes, orientación y márgenes. Identifica entretelas, forro, cierres, vistas y zonas con carga. Prepara una muestra de calce cuando el ajuste sea crítico.'),
 s('Secuencia','Trabaja primero detalles que requieren piezas abiertas (pinzas, bolsillos o cierres, según el molde); une y prueba el calce antes de completar forro o acabados inaccesibles. Plancha en cada etapa conforme al material.'),
 s('Capas y control','Ensaya en el retazo el máximo espesor de unión. Evita forzar máquina o aguja y distribuye volumen de márgenes sin debilitar costuras. Verifica simetría, movilidad, giro de forro y acceso al cierre.')
 ],
 practice:'Dibuja el orden de montaje de una falda forrada con cierre y pretina; marca dos puntos de prueba de ajuste antes del acabado final.',
 questions:[q('¿Cuál es la ventaja de probar el calce antes del forro definitivo?',['Facilita ajustar uniones todavía accesibles','Impide prelavar','Permite ignorar márgenes'],0,'Reabrir una prenda terminada es más costoso y puede dejar marcas.'),q('¿Qué retazo debes probar para evaluar la aguja en una pretina?',['Solo una capa','La combinación real de capas y entretela','Solo el forro'],1,'El máximo espesor real determina penetración, arrastre y formación de puntada.')],sources:[select,prep,seams,guide]
},
{
 id:'tecnicas-terminacion',title:'Técnicas de terminación',level:'Avanzado',duration:25,summary:'Selecciona un acabado que controle deshilachado, exposición y volumen.',
 sections:[
 s('Bordes internos','El sobrehilado de máquina doméstica y la overlock reducen bordes sueltos de distintas formas. Un ribete al bies puede cubrir un margen visible o prendas sin forro; demanda control de las curvas.'),
 s('Bordes encerrados','Una costura francesa encierra el canto con dos pasadas en tejidos planos finos. La costura cargada o de tipo vaquero puede proteger cantos y llevar pespuntes, a costa de espesor; verifica el diseño y capacidad de la máquina.'),
 s('Control final','Comprueba si el acabado deja marca al exterior, restringe la extensión, abulta o roza la piel. Ajusta secuencia, tamaño de margen y planchado con una muestra antes de repetir en la prenda.')
 ],
 practice:'Compara cuatro bordes, etiquetados: sobrehilado, ribete, margen encerrado y margen pespunteado. Evalúa volumen, resistencia visual y caída.',
 questions:[q('¿Qué acabado puede reducir la extensión de una prenda de punto?',['Una unión rígida que no acompaña el estiramiento','Ninguno','Solo aguja Stretch'],0,'El tipo de unión y puntada debe responder al movimiento previsto.'),q('¿Cuándo probarías ribete al bies?',['Cuando buscas cubrir un margen interior visible','Solo para colocar botones','Como sustituto de toda costura'],0,'Una tira al bies resulta útil en cantos y curvas, considerando peso y acabado.')],sources:[seams,stitches,active]
},
{
 id:'maquinas-industriales',title:'Utiliza diferentes máquinas industriales',level:'Avanzado',duration:25,summary:'Asocia operaciones y mecanismos sin asumir que industrial significa universal.',
 sections:[
 s('Especialización','Una recta industrial está diseñada típicamente para pespunte recto; overlock envuelve bordes, collaretera realiza recubrimiento y máquinas específicas hacen ojales o cosen botones. Algunas configuraciones son ajustables, pero la ficha técnica define el alcance.'),
 s('Arrastre y aguja','Para ciertas uniones voluminosas o con materiales que se deslizan, los arrastres especializados ayudan a mantener las capas. El sistema de aguja, largo, punta y accesorios dependen de subclase y operación; no intercambies piezas sin verificar.'),
 s('Operación y mantenimiento','Comienza bajo instrucción, ajusta velocidad si el equipo lo admite y usa protecciones. Apaga y desconecta para intervenir agujas, cuchillas o limpieza. La lubricación depende del diseño y el fabricante; no añadas aceite por rutina.')
 ],
 practice:'Elige una operación de una prenda y documenta en el manual de una máquina industrial el sistema de aguja, puntada, arrastre y mantenimiento permitido.',
 questions:[q('¿Qué equipo conviene estudiar para dobladillos recubiertos de prendas de punto?',['Botonera','Collaretera','Recta exclusivamente'],1,'La collaretera está concebida para puntadas de recubrimiento; verifica la configuración.'),q('¿Puedes montar una aguja doméstica en cualquier recta industrial?',['Sí por el calibre','No, debes verificar sistema y subclase','Sí si coincide la marca'],1,'Dos agujas del mismo calibre pueden tener distinta geometría y posición de ojo.')],sources:[industrial,cover,guide,stitches]
},
{
 id:'problemas-costura',title:'Identifica y soluciona problemas de costura',level:'Avanzado',duration:25,summary:'Diagnostica por síntomas, cambiando una variable cada vez.',
 sections:[
 s('Saltos de puntada','Detén la marcha y apaga. Revisa instalación y estado de aguja, sistema, punta y calibre; luego enhebrado, compatibilidad del hilo y presión permitida. En un punto elástico, la selección Jersey o Stretch puede influir.'),
 s('Rotura o frunce','Revisa abrasiones visibles sin desmontaje, ruta libre del hilo, carrete, aguja y tensión inicial. Ante frunce, distingue exceso de tensión, densidad de puntadas, arrastre desigual y uso de hilo demasiado grueso para el género.'),
 s('Límite de intervención','No ajustes sincronización, cuchillas, componentes eléctricos ni tornillos internos sin formación y procedimiento autorizado. Si la aguja choca, hay olor, ruido extraño o el fallo persiste con la configuración correcta, detén y busca servicio técnico.')
 ],
 practice:'Registra un defecto observado, su foto o descripción, las variables de material y máquina. Cambia una sola variable segura y compara muestras.',
 questions:[q('¿Qué conviene probar ante saltos en un jersey con elastano?',['Una aguja adecuada al elástico y compatible, correctamente instalada','Forzar volante','Engrosar el hilo sin revisar'],0,'Punta, sistema y estado de aguja son causas verificables antes de recurrir a ajustes mecánicos.'),q('¿Qué debes hacer ante choques reiterados de la aguja?',['Continuar despacio','Apagar, desconectar y solicitar revisión si persiste','Aumentar la tensión'],1,'Los impactos pueden indicar un problema de instalación o mecánico y generar roturas.')],sources:[singer,guide,threading,manual]
}
]

const p = (id:string,name:string,aliases:string[],difficulty:Project['difficulty'],description:string,fabrics:string[],needles:string[],machines:string[],stitchNames:string[],threadNames:string[],tips:string[]):Project => ({id,name,aliases,difficulty,description,fabrics,needles,machines,stitches:stitchNames,threads:threadNames,tips,sources:[match,threads,seams,stitches,select]})
export const projects: Project[] = [
p('polera','Polera',['camiseta','remera','playera'],2,'Prenda de punto para el torso; necesita costuras que acompañen la extensión de cuello y mangas.',['jersey','interlock','rib'],['jersey','stretch','doble'],['domestica-mecanica','overlock','collaretera'],['Zigzag estrecho','Sobrehilado de unión 4 hilos','Recubrimiento'],['Poliéster de confección','Hilo para áncoras compatible'],['Comprueba elasticidad y recuperación del cuello.','Marca dirección de máxima extensión; evita estirar costados.','Ensaya el dobladillo con la misma cantidad de capas.']),
p('pantalon','Pantalón',['pantalones','jeans','trousers'],3,'Elige un plano estable o con elasticidad controlada según el molde y la movilidad prevista.',['denim','gabardina','lino'],['jeans','universal','topstitch'],['domestica-mecanica','recta-industrial','overlock'],['Recta','Sobrehilado','Pespunte'],['Poliéster de confección','Hilo de pespunte compatible con el ojo'],['Ensaya el cruce de costuras de entrepierna y pretina.','No fuerces el arrastre sobre grosor acumulado.','Prueba ajuste en cadera, tiro y rodilla.']),
p('vestido','Vestido',['vestidos'],3,'El tipo de vestido define la caída: usa plano fluido para movimiento o uno estable para volumen controlado.',['crepe','viscosa','popelina','saten'],['universal','microtex'],['domestica-electronica','overlock'],['Recta fina','Zigzag de acabado','Costura francesa'],['Poliéster fino compatible'],['Deja reposar piezas al bies antes de nivelar cuando corresponda.','Refuerza el cierre si el tejido se estira o cede.','Comprueba transparencia con forro o luz trasera.']),
p('falda','Falda',['pollera'],2,'Proyecto adaptable entre silueta recta, fruncida o con vuelo.',['lino','popelina','gabardina','viscosa'],['universal','microtex'],['domestica-mecanica','overlock','invisible'],['Recta','Dobladillo invisible','Sobrehilado'],['Poliéster de confección'],['Haz coincidir piquetes de costados.','Estabiliza la pretina según el molde.','Comprueba largo con la prenda puesta.']),
p('blusa','Blusa',['camisa'],3,'Prenda ligera con posibles cuellos, puños, botones o frunces.',['batista','popelina','chifon','viscosa'],['microtex','universal'],['domestica-electronica','overlock','ojal'],['Recta fina','Ojal','Costura francesa'],['Poliéster fino'],['Prueba entretela antes de cortar cuello y puños.','Distribuye holgura de copa de manga sin pliegues indeseados.','Ensaya un ojal con todas las capas.']),
p('cortina','Cortina',['visillo','cortinaje'],2,'El peso, la luz filtrada y la caída determinan las capas y la cabecera.',['lino','lona','organza','algodon'],['universal','microtex','jeans'],['domestica-mecanica','recta-industrial'],['Recta','Dobladillo doble'],['Poliéster de confección'],['Calcula holgura y margen de cabecera según sistema de soporte.','Mide altura en varios puntos.','Verifica resistencia de costuras y accesorios al peso real.']),
p('bolso','Bolso',['cartera','tote','bolsa'],3,'Estructura resistente para llevar carga, con asas y posibles capas de estabilizador.',['lona','denim','gabardina'],['jeans','universal','topstitch'],['domestica-mecanica','recta-industrial','doble-arrastre'],['Recta','Pespunte de refuerzo','Presillas según diseño'],['Poliéster resistente de título compatible'],['Refuerza unión de asas con patrón adecuado.','Prueba los espesores reales de asas y márgenes.','Emplea una máquina capaz del grosor; no fuerces capas.']),
p('ropa-deportiva','Ropa deportiva',['calzas','leggings','buzo'],4,'Necesita recuperación elástica, movilidad y uniones cómodas.',['jersey','elastano','french-terry','softshell'],['stretch','jersey','doble'],['domestica-electronica','overlock','collaretera'],['Zigzag estrecho','Sobrehilado elástico','Recubrimiento'],['Poliéster de confección','Poliéster texturizado para áncoras si admite el equipo'],['Mide extensión requerida según el patrón.','No confundas aspiración de humedad con composición.','Comprueba comodidad y resistencia de costura al estirar.']),
p('ropa-interior','Ropa interior',['lencería','calzón','calzoncillo'],4,'Materiales suaves con elasticidad apropiada, contacto directo y bordes de bajo volumen.',['jersey','interlock','encaje','elastano'],['stretch','jersey'],['domestica-electronica','overlock','collaretera'],['Zigzag','Recubrimiento','Sobrehilado suave'],['Poliéster ligero','Hilo texturizado para áncoras compatible'],['Usa elástico y forro adecuados al patrón y contacto.','Prueba recuperación con la banda cosida.','Comprueba que los remates no generen abrasión.']),
p('ropa-bebe','Ropa de bebé',['body','pilucho','ropa infantil'],3,'Piezas lavables con holgura, uniones suaves y sin accesorios sueltos.',['interlock','jersey','franela','batista'],['jersey','stretch','universal'],['domestica-mecanica','overlock','collaretera'],['Zigzag elástico','Recta en planos','Sobrehilado suave'],['Poliéster suave del calibre apropiado'],['Evita cordones o adornos que puedan soltarse.','Prueba cierres y costuras con uso y lavado previstos.','Prefiere acabados de bajo roce y comprueba holgura.']),
p('traje-bano','Traje de baño',['bañador','malla','bikini'],4,'Usa tejido con recuperación y elongación comprobadas para baño y forro compatible.',['elastano','nylon','jersey'],['stretch','jersey','doble'],['domestica-electronica','overlock','collaretera'],['Zigzag elástico','Sobrehilado 4 hilos','Recubrimiento'],['Poliéster compatible de uso húmedo'],['Busca elástico y tejido destinados específicamente a baño; la fibra sola no asegura resistencia a cloro.','Prueba recuperación húmeda en un retazo.','Verifica opacidad con tirantez y forro.']),
p('cojines','Cojines',['almohadones','fundas de cojín'],1,'Funda cuadrada o rectangular para interior, con abertura oculta o cierre.',['lino','lona','jacquard','algodon'],['universal','jeans'],['domestica-mecanica','overlock'],['Recta','Sobrehilado','Pespunte'],['Poliéster de confección'],['Considera relación de tamaño entre relleno y funda.','Prueba coincidencia de dibujo antes de cortar.','Refuerza extremos de cierre y libera volumen en esquinas sin cortar la costura.']),
p('manteles','Manteles',['mantel','individuales'],1,'Textil de mesa que requiere bordes planos y cuidados acordes a manchas y lavado.',['lino','algodon','popelina'],['universal','microtex'],['domestica-mecanica','overlock'],['Recta','Dobladillo doble','Esquinas ingleteadas'],['Poliéster de confección'],['Prepara el tejido según sus instrucciones de cuidado antes de medir.','Marca perímetro y caída iguales.','Ensaya una esquina a inglete para reducir volumen.']),
p('ropa-cama','Ropa de cama',['sábana','sabana','funda de almohada'],2,'Textiles de contacto con piezas grandes, margen uniforme y facilidad de lavado.',['percal','popelina','algodon','lino'],['universal','microtex'],['domestica-mecanica','recta-industrial','overlock'],['Recta','Costura francesa','Dobladillo doble'],['Poliéster de confección'],['Mide colchón incluido su alto para la sábana ajustable.','Comprueba encogimiento con el cuidado previsto.','Mantén las piezas grandes apoyadas sin que tiren de la costura.'])
]

const c=(id:string,name:string,aliases:string[],description:string,detail:string,sources:Source[]):Concept=>({id,name,aliases,description,detail,sources})
export const concepts: Concept[] = [
c('recta','Puntada recta',['pespunte','301','doble pespunte'],'Une mediante una línea de puntadas, habitual en planos.','La clase 301 entrelaza hilo de aguja y bobina. Sirve en muchas uniones y pespuntes; su extensión suele ser limitada, así que comprueba antes de usarla en géneros elásticos.',[stitches]),
c('zigzag','Puntada zigzag',['zig zag','304'],'Patrón de oscilación lateral.','Se utiliza para uniones con cierto movimiento y bordes según el ancho. No corta el tejido ni sustituye una overlock en todas las operaciones. Prueba ancho y largo compatibles con equipo y material.',[stitches,manual]),
c('sobrehilado','Sobrehilado',['surfilado','remallado','overedge','overlock'],'Recubre o controla el borde crudo.','Las puntadas de clase 500 suelen envolver el borde con hilos de aguja y áncoras. Varían desde acabados hasta uniones más resistentes; verifica configuración y número de hilos.',[stitches,serger]),
c('recubrimiento','Puntada de recubrimiento',['coverstitch','collareta','collaretera'],'Puntadas típicas para dobladillos de punto.','La clase 600 comprende puntadas con cobertura; clases 400 como 406 producen aspecto de dos líneas con cobertura inferior. El resultado y número de hilos dependen de la recubridora.',[stitches,cover]),
c('cadena','Puntada de cadeneta',['cadena','chainstitch','401'],'El entrelazado forma una cadena en una de las caras.','Existen cadenetas de uno o más hilos. Una 401 usa hilos de aguja y áncora; suele tener más extensibilidad que una recta 301 y requiere manejo apropiado de extremos.',[stitches]),
c('invisible','Dobladillo invisible',['puntada invisible','blind hem'],'Acabado que procura ocultar puntadas en la cara exterior.','El patrón de puntada toma pequeñas porciones del género; la configuración de puntada y el doblez dependen de máquina y material. Ensaya considerando grosor y color.',[manual,stitches]),
c('calibre','Calibre de aguja',['grosor de aguja','70/10','80/12','90/14','100/16','nm'],'Medida nominal del diámetro; cada etiqueta puede mostrar dos escalas.','70/10, 80/12, 90/14 y 100/16 corresponden a diámetros nominales NM de 0,70, 0,80, 0,90 y 1,00 mm y numeración americana 10, 12, 14 y 16. El calibre no define por sí solo punta ni sistema. Elige según capas, hilo y género.',[guide]),
c('sistema-aguja','Sistema de aguja',['130/705 h','elx705','dbx1','talon','sistema'],'Especificación geométrica de la aguja.','Incluye dimensiones, forma del talón y posición de ojo o ranuras. Un calibre igual no implica compatibilidad. Verifica código de sistema para tu marca, modelo y subclase en su manual.',[guide,manual]),
c('punta-aguja','Punta de aguja',['punta','ballpoint','punta de bola','microtex'],'Perfil del extremo que penetra el material.','Las puntas redondeadas procuran separar bucles en ciertos tejidos de punto, las afiladas facilitan penetración en planos tupidos y las cortantes se destinan a ciertos cueros. No son opciones intercambiables indiscriminadamente.',[guide,match]),
c('fibra','Fibra textil',['composición','algodón','poliéster'],'Elemento que compone el hilo o el material.','La fibra informa sobre el componente, no sobre la construcción final. Mezcla, hilatura, estructura y acabado cambian el resultado; una fibra de algodón puede formar popelina o jersey.',[select,match]),
c('urdimbre-trama','Urdimbre y trama',['hilo recto','ancho de tela','weft','warp'],'Dos conjuntos de hilos que se cruzan en un tejido plano.','Urdimbre corre habitualmente en el largo, paralela al orillo; trama cruza de orillo a orillo. Identificar direcciones ayuda a alinear patrones, evaluar estabilidad y caída.',[select,prep]),
c('bies','Corte al bies',['sesgo','bias','diagonal'],'Dirección diagonal respecto de urdimbre y trama.','El bies verdadero suele estar a 45° en planos ortogonales. Da más movilidad en muchas telas no elásticas; los bordes pueden deformarse. Un ribete al bies ayuda a seguir curvas.',[select,prep]),
c('tejido-punto','Tejido de punto',['género de punto','knit','malla'],'Estructura de bucles entrelazados.','La orientación y forma de los bucles afectan su superficie, elasticidad y recuperación; no toda tela de punto presenta la misma extensión. La aguja debe corresponder a estructura y sistema de máquina.',[match,active]),
c('caida','Caída',['drapeado','drape'],'Manera en que el género se curva por su propio peso.','Depende de peso, flexibilidad y estructura: observar una muestra colgada orienta mejor que solo ver su composición. Selecciona según volumen y movimiento previstos.',[select]),
c('elasticidad','Elasticidad y recuperación',['stretch','extensión','estiramiento'],'Capacidad de alargarse y volver hacia dimensiones iniciales.','Si 10 cm llegan a 15 cm, hay 50 % de extensión en la prueba; la recuperación se observa tras soltar. Mide en ambas direcciones sin forzar el material y usa condiciones coherentes.',[active,select]),
c('tension','Tensión del hilo',['tensor','lazos','bobina'],'Control de la alimentación de hilos al formar puntadas.','En una recta convencional el entrelazado suele quedar entre capas. Reenhebra y revisa aguja/bobina antes de ajustar. La posición óptima depende de puntada, hilo, género y máquina.',[manual,singer]),
c('diferencial','Arrastre diferencial',['differential feed','dientes','ondas'],'Variación de avance entre grupos de dientes.','Permite controlar elongación o recogido durante la alimentación en muchas overlocks y recubridoras. La escala y ajuste dependen del equipo; realiza una muestra.',[serger,cover]),
c('entretela','Entretela',['interfacing','estabilizador'],'Material auxiliar que da cuerpo o estabiliza áreas.','Puede ser adherible mediante calor o cosida, de diferentes espesores. Elige por caída, cuidados, compatibilidad térmica y función; prueba adherencia y apariencia antes de aplicarla.',[select,prep]),
c('costura-francesa','Costura francesa',['costura inglesa','french seam'],'Bordes encerrados mediante dos pasadas.','Se emplea especialmente en planos finos deshilachables. Primero cose con reveses enfrentados y margen adaptado, recorta si procede; luego vuelve y encierra el canto con la segunda costura, respetando margen final del molde.',[seams]),
c('margen','Margen de costura',['valor de costura','seam allowance'],'Distancia entre el borde de corte y la línea de costura.','Depende del molde y técnica; no es necesariamente 1 cm. Comprueba si está incluido antes de cortar. Mantener el margen controla dimensiones de la prenda.',[seams,manual]),
c('hilvan','Hilván',['hilvanar','basting'],'Unión provisional antes de coser definitivamente.','Se hace con puntadas temporales que facilitan alinear piezas, probar ajuste o sostener detalles. Se retira cuando ya no es necesario; evita dejar marcas permanentes en delicados.',[manual,seams]),
c('orillo','Orillo',['borde del telar','selvedge'],'Borde lateral formado en la fabricación de muchos tejidos planos.','Ayuda a reconocer dirección del hilo de urdimbre; puede tener tensión, densidad o acabado distintos al resto. No lo confundas con el canto cortado.',[select,prep]),
c('gramaje','Gramaje',['g/m2','gsm','peso por metro cuadrado'],'Masa por unidad de superficie.','Expresa gramos por metro cuadrado; no equivale necesariamente al espesor o rigidez. Dos materiales de igual gramaje pueden tener estructuras, densidades y caídas diferentes.',[select,match])
]
