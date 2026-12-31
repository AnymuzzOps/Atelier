# Atelier · Nagoya SM698 (12 puntadas)

Aplicación educativa de costura en español de Chile y Latinoamérica, centrada en la máquina doméstica Nagoya SM698 de 12 puntadas (variante confirmada). El catálogo, las ilustraciones, las reglas y el cuaderno funcionan sin cuentas, sin API, sin base de datos externa ni publicidad.

## Inicio rápido

Requisitos: Node.js 20.19+ (se recomienda Node 22) y npm.

```sh
npm install
npm run dev
```

Abre la dirección que imprime Vite. El service worker solo se registra en el modo de producción, para probarlo:

```sh
npm run build
npm run preview
```

## Funciones

- 64 fichas de fibras, tejidos, acabados y materiales con propiedades orientativas, usos, agujas, hilos, puntadas, cuidados y fuentes.
- 26 patrones textiles originales SVG que conservan trama y relieve al recolorear; laboratorio con paletas, selector, HEX, tonos recientes, zoom y comparación de dos tonos.
- 14 agujas, 12 máquinas y compatibilidad por estados explicados. Se distingue calibre, geometría de punta y sistema.
- 14 proyectos con recomendaciones por reglas locales.
- 17 lecciones progresivas y 34 preguntas con explicación y progreso persistente; glosario con 23 conceptos.
- Buscador global y filtros textiles; comparación de hasta tres fichas del mismo tipo.
- Favoritos, notas, colores, combinaciones, historial, exportación e importación JSON validada.
- Atelier inmersivo: hero blanco perla y lista vertical desplazable con buscador por nombre y sinónimos de géneros, agujas domésticas y 11 prensatelas. Toca y arrastra la tela para plegarla localmente; se relaja suavemente al soltarla.
- PWA con manifest, iconos y precaché versionada de los recursos de producción. Las fuentes se consultan en línea; todo el contenido educativo de las fichas está en el código local.

## Arquitectura

- `src/data/`: tipos, catálogos y contenido educativo. Las relaciones usan identificadores estables.
- `src/services.ts`: compatibilidad, búsqueda y almacenamiento local validado.
- `src/catalog.ts`: consulta de entidades, búsqueda global y resolución de referencias.
- `src/components/`: componentes de interfaz, textura, laboratorio, detalles, aprendizaje, comparador, cuaderno.
- `src/App.tsx`: estado y navegación compatible con enlaces antiguos; Home único y ventanas de contenido complementario.
- `src/components/Studio.tsx`, `StudioModel.tsx`, `model3d.ts`: lista de desplazamiento nativo, WebGL con contacto textil amortiguado y textura local, zoom y rotación. `FootPhoto.tsx` muestra fotos de referencia con crédito y licencia y `FootIllustration.tsx` conserva los esquemas cuando no hay fotografía libre verificada.
- `src/styles.css` y `src/app-extra.css`: diseño y responsive; Tailwind CSS 4.
- `vite.config.ts`: base relativa para subdirectorios y generación de service worker con recursos compilados.
- `tests/`: pruebas unitarias y de navegador. Las evidencias se guardan en `test-results/evidencias/` al ejecutar Playwright.

Agregar una ficha: crea un registro con ID único con el tipo correspondiente, agrega fuentes verificables y relaciones a IDs existentes. No requiere alterar componentes visuales.

## Validaciones

```sh
npm run test
npm run typecheck
npm run build
npx playwright install --with-deps chromium webkit
npm run test:e2e
```

O ejecuta `npm run check` después de instalar Chromium y WebKit. La suite Playwright está preparada para verificar los ocho anchos de 320 a 1920 px, navegación, comparación, laboratorio, notas/favoritos, progreso, importación/exportación, tema oscuro, instalación técnica PWA (manifest, iconos y service worker), uso offline y errores de JavaScript. Las capturas de 390 y 1440 px se guardan como evidencia. WebKit permite comprobar el motor usado por Safari; la instalación real en iPhone/Android deberá probarse físicamente.

## Despliegue gratuito

### GitHub Pages

1. Publica estos archivos en tu repositorio de GitHub.
2. En Settings → Pages, selecciona GitHub Actions como fuente.
3. El flujo **Publicar Atelier en GitHub Pages** se ejecuta automáticamente tras una validación exitosa de un push a `main`; también puede iniciarse manualmente desde Actions.
4. Abre la URL de Pages. La base relativa y la navegación por hash no dependen de reescrituras de rutas.

El flujo **Validar Atelier** ejecuta pruebas y compila en cada push/PR de código. Descarga sus artefactos para ver capturas y resultados. La publicación automática está restringida a validaciones exitosas de pushes del propio repositorio a main.

### Cloudflare Pages

Conecta el repositorio, configura el comando de compilación `npm run build` y directorio de salida `dist`. O sube manualmente `dist/` si ya compilaste localmente. Usa HTTPS para permitir service workers.

## Privacidad y modo offline

El cuaderno se guarda con LocalStorage, no se transmite a un servidor. La función Exportar JSON permite conservar una copia. Importar reemplaza los datos después de confirmar. Si el navegador borra el almacenamiento, restaura tu copia. Después de la carga inicial, el service worker guarda los recursos de la compilación; no promete conservarlos si el sistema elimina la caché. La app no solicita credenciales ni procesa pagos.

## Rigurosidad educativa

Todas las fichas enlazan sus referencias técnicas. La compatibilidad depende de la estructura y gramaje del género, calibre, punta y sistema de aguja, hilo, capas, puntada y modelo de máquina. Las propiedades 1–5 son escalas didácticas relativas para variantes habituales, no resultados de ensayos normalizados; una fibra no determina por sí sola un tejido. Revisa la etiqueta y el manual del fabricante; prueba siempre en un retazo. Las muestras SVG y los modelos WebGL de las telas son simulaciones didácticas originales. El atlas local `public/material-atlas.jpg` se creó con generación de imagen y contiene muestras de aspecto macrofotográfico, no fotografías reales o microscopía. Los materiales se recolorean y animan en geometría 3D; el modo de movimiento reducido desactiva la animación. Se distinguen patrones de textura y caída; los modelos 3D de agujas y máquinas no están a escala. Se indica el diámetro nominal NM y la longitud cabo-ojo de las variantes domésticas documentadas por SCHMETZ, no un largo total universal. El color real depende del tinte, iluminación y pantalla. Las ilustraciones de maquinaria y agujas son esquemas originales, no planos ni indicaciones de montaje.

## Licencias y recursos

Los patrones SVG, iconos y textos de la aplicación son originales para este proyecto. React, Vite, TypeScript, Tailwind CSS, Lucide, Vitest y Playwright tienen sus propias licencias de software libre; consulta los archivos LICENSE que acompañan sus paquetes. Los enlaces educativos atribuyen a sus fuentes; no se distribuyen sus imágenes ni manuales. Las fuentes tipográficas son las del sistema, sin descargas externas.

## Estado de verificación

El pipeline de GitHub Actions ya comprobó los datos (9 controles), TypeScript, la compilación de producción y 20 pruebas unitarias y 30 pruebas de navegador. Consulta [VALIDATION.md](VALIDATION.md) y la última ejecución de [Actions](https://github.com/AnymuzzOps/Atelier/actions) para ver los resultados del navegador y la publicación.

## Guía específica de la Nagoya SM698

- 64 recetas por género y tipo de aguja: calibre, patrón recomendado para unión y remate, largo orientativo, tensión, prensatelas y pasos para probar/coser. No se inventan números del selector ni un dial de ancho independiente.
- 11 prensatelas; nueve referencias fotográficas reutilizables y dos esquemas con enlaces al fabricante; universal zigzag y ojal de cuatro pasos incluidos según el manual. Los nueve accesorios restantes exigen confirmación de compatibilidad por Nagoya, no solo parecido del anclaje.
- El manual del distribuidor confirma largo de 0 a 3,6 y tensión superior habitual 3–4. No especifica el código exacto del sistema de aguja. Los rangos son orientativos, se prueban con las capas e hilos reales y no amplían las capacidades de una máquina doméstica.
- [Manual original SM698 (PDF)](https://cdn.shopify.com/s/files/1/0681/7769/0816/files/nagoya_sm698_IM_240711.pdf?v=1760018809). El nombre Atelier abre la guía de la máquina. Los nombres de las referencias y «Cómo coser y ajustar» abren fichas completas.

### Créditos fotográficos de prensatelas

Imágenes de Wikimedia Commons, descargadas, recortadas y redimensionadas para uso local y offline. No se garantiza que correspondan a los accesorios originales de Nagoya. Las adaptaciones mantienen la licencia indicada. Los créditos están también en cada ficha.

| Archivo local | Foto original | Autor | Licencia |
|---|---|---|---|
| `public/feet/universal.jpg` | [Zigzag foot.jpg](https://commons.wikimedia.org/wiki/File:Zigzag_foot.jpg) | Naberacka | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `public/feet/recta.jpg` | [Naaimachinevoetje-02.jpg](https://commons.wikimedia.org/wiki/File:Naaimachinevoetje-02.jpg) | Algont | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `public/feet/cierre.jpg` | [Zipper foot.jpg](https://commons.wikimedia.org/wiki/File:Zipper_foot.jpg) | Naberacka | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `public/feet/sobrehilado.jpg` | [Overcast foot.jpg](https://commons.wikimedia.org/wiki/File:Overcast_foot.jpg) | Lyndadelz | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `public/feet/basta-invisible.jpg` | [Naaimachinevoetje-07A.jpg](https://commons.wikimedia.org/wiki/File:Naaimachinevoetje-07A.jpg) | Algont | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `public/feet/ojal.jpg` | [Buttonhole foot.jpg](https://commons.wikimedia.org/wiki/File:Buttonhole_foot.jpg) | Naberacka | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `public/feet/boton.jpg` | [Button foot.jpg](https://commons.wikimedia.org/wiki/File:Button_foot.jpg) | Naberacka | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `public/feet/dobladillo-enrollado.jpg` | [Hemmer foot.jpg](https://commons.wikimedia.org/wiki/File:Hemmer_foot.jpg) | Naberacka | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `public/feet/doble-arrastre.jpg` | [Sewing machine foot seam measurements.jpg](https://commons.wikimedia.org/wiki/File:Sewing_machine_foot_seam_measurements.jpg) | epicxero | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |

Para el antiadherente y el cierre invisible se enlazan las fotografías oficiales de Janome, sin copiarlas al proyecto. El pie de basta invisible se acompaña de referencia del fabricante, ya que la foto libre muestra una guía antigua.
