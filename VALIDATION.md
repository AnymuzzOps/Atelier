# Estado de verificación — Atelier

## Validado en la máquina de desarrollo

- Comprobador independiente de Node para catálogo, esquemas y propiedades: 9 comprobaciones aprobadas.
- 64 fichas textiles, 14 agujas, 12 máquinas, 14 proyectos, 17 lecciones, 34 preguntas, 23 conceptos; IDs únicos y referencias internas sin errores.
- Todas las fichas tienen enlaces HTTPS de referencia. Las fuentes fueron seleccionadas y revisadas por tema; no se ejecutó un rastreo automatizado exhaustivo de todas las URLs.
- Se evaluaron todos los cruces de textiles / agujas / máquinas: siempre devuelven estado válido y explicación; la fibra por sí sola da compatibilidad condicional.
- Exportación/importación de estado comprobada por el comprobador, incluidos valores inválidos y claves de prototipo.
- Manifest PWA en modo standalone y archivos locales 192, 512 y 180 px presentes.
- Contraste calculado de los pares base de diseño: texto/fondo 11,65:1 en claro y 13,25:1 en oscuro, texto secundario/fondo 5,40:1 y 8,79:1; los pares de estado verde, amarillo y rojo superan 4,5:1. Esto es análisis de tokens, no auditoría completa del DOM.

## Validación de producción aprobada

Ejecución [Validar Atelier #52896953604](https://github.com/AnymuzzOps/Atelier/actions/runs/52896953604), commit `73f3930a432c1e73ad98243ae158ff73f319de3a`:

- 9 controles del catálogo y reglas de datos aprobados.
- 20 de 20 tests unitarios de Vitest aprobados.
- TypeScript sin errores y compilación Vite de producción aprobada.
- 28 de 28 pruebas Playwright aprobadas en Chromium y WebKit: 320, 375, 390, 430, 768, 1024, 1440 y 1920 px; scroll independiente en escritorio y apertura de railes en tablet; ausencia de desplazamiento horizontal.
- Validación de laboratorio cromático, persistencia de notas/favoritos, comparador, academia y progreso, importación/exportación JSON, navegación de compatibilidades, tema oscuro, funcionamiento offline tras primera carga, manifest, iconos y service worker, y consola sin errores de aplicación en el flujo probado.
- Capturas de escritorio 1440 px y móvil 390 px disponibles en los artefactos `atelier-capturas` y `atelier-validacion`.

## Limitaciones de validación

La instalación física en iPhone y Android no se probó; WebKit y Chromium verifican los motores de navegador, no un dispositivo físico. Las fuentes externas se enlazan mediante HTTPS, pero no se ejecutó una comprobación exhaustiva de disponibilidad de cada URL. El contraste de tokens base fue comprobado; no constituye una auditoría WCAG completa. Las propiedades textiles se presentan como aproximaciones educativas, y las texturas son simulaciones SVG.

La publicación automática se realiza tras una validación exitosa de un push al repositorio principal. Ver el estado de [GitHub Pages](https://github.com/AnymuzzOps/Atelier/actions).

## Atelier Studio — actualización del Home

Validación [#52898830861](https://github.com/AnymuzzOps/Atelier/actions/runs/52898830861), commit `933c60ee6928405096db185861fc6798216295e0`: 9 comprobaciones de catálogo, 20 unitarias, TypeScript, Vite y 30 pruebas Playwright (Chromium y WebKit) aprobadas. Incluye la ruleta en ocho anchos, búsqueda exacta por sinónimos, giro de rueda, cambio de categorías, rotación, zoom, calibre y dimensiones, dibujado real WebGL (píxel visible en Chromium), y conservación de color, compatibilidad, cuaderno, academia y PWA offline. Capturas verificadas de escritorio, móvil, aguja y máquina. Los modelos son simulaciones originales; no se verificó un iPhone físico. Las medidas de las agujas se contrastaron con la tabla técnica SCHMETZ enlazada en la ficha; el largo total y las medidas de modelos no identificados dependen del fabricante.

## Hero inmersivo negro — revisión según boceto

Ejecución [#52901961738](https://github.com/AnymuzzOps/Atelier/actions/runs/52901961738), commit `81c3fdd95973947e9979d643d4cf47efafa91835`: 9 comprobaciones de datos, 20 pruebas unitarias, TypeScript y Vite aprobados; 30 pruebas Playwright aprobadas (Chromium y WebKit). Hero negro, ruleta por rueda/teclado, selección, rotación y zoom, textura local cargada, animación y respeto por movimiento reducido, ocho anchos, modelos de agujas/máquinas, color, cuaderno y PWA offline (incluido el atlas). [Publicación y verificación HTTP](https://github.com/AnymuzzOps/Atelier/actions/runs/52902160334) aprobadas. Capturas de WebKit verificadas. Los modelos y el atlas son generados, no mediciones ni fotografías de materiales y equipos físicos.

### Revisión de selección visual en Chromium

La ejecución [#52902614348](https://github.com/AnymuzzOps/Atelier/actions/runs/52902614348) y el [despliegue #52902859471](https://github.com/AnymuzzOps/Atelier/actions/runs/52902859471) fueron exitosos. Se verificó visualmente la desaparición de los resaltados rosados de selección en las miniaturas de agujas y máquinas. Se mantuvieron la rotación, el zoom, los gestos, el atlas de texturas y el hero negro.

## Nagoya SM698 · actualización específica

Ejecución [#52961520657](https://github.com/AnymuzzOps/Atelier/actions/runs/52961520657), commit `c3f604737b4adf44e511eb0d9e0a5237897d0bee`: 24 pruebas unitarias y 30 pruebas Playwright de Chromium/WebKit, nueve comprobaciones de datos, TypeScript y Vite aprobados. Se verificaron 64 recetas relacionadas con 11 prensatelas, cambios de aguja y recomendación, patrón y ajuste específicos de la SM698, generación real de WebGL, contacto localizado, evolución de la animación sin reinicio, relajación al soltar, giro/zoom, reducción de movimiento, PWA offline y vista móvil/escritorio. Se verificaron las capturas y la publicación [#52961774603](https://github.com/AnymuzzOps/Atelier/actions/runs/52961774603) con respuesta HTTP del sitio. Los modelos de prensatelas son ilustraciones educativas, no reproducciones físicas a escala; los accesorios no incluidos requieren confirmación de compatibilidad. El manual oficial SM698 está enlazado en la interfaz. No se probó físicamente un iPhone ni la máquina del usuario.

## Fondo perla, catálogo vertical y fotografías (31-12-2026)

- CI [52966605240](https://github.com/AnymuzzOps/Atelier/actions/runs/52966605240): 24 unitarias y 35 Playwright aprobadas. Una prueba de gesto CDP omitida exclusivamente en WebKit (Chromium aprobó el gesto nativo). TypeScript, Vite y checks del catálogo correctos.
- Publicación de la misma implementación [52966790616](https://github.com/AnymuzzOps/Atelier/actions/runs/52966790616): sitio público y manifest verificados.
- Comprobado desplazamiento real del listado lateral sin seleccionar accidentalmente, teclado, nombre sin acento, sinónimos, resultado vacío, selección y fotografías locales incluso sin red. Los créditos identifican la fuente y licencia; las referencias no garantizan compatibilidad con la Nagoya.
- Revisadas capturas de escritorio y 390 px en Chromium/WebKit. No se ha probado en un iPhone físico; el gesto móvil se verificó con eventos táctiles nativos simulados en Chromium.
