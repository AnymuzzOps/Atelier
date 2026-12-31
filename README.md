# Atelier · Aprende, crea y cose

Aplicación educativa de costura en español de Chile y Latinoamérica. El catálogo, las ilustraciones, las reglas y el cuaderno funcionan sin cuentas, sin API, sin base de datos externa ni publicidad.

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
- Diseño para escritorio de tres paneles independientes y plegables, tablet y cinco accesos inferiores en teléfono; tema claro/oscuro e iconos propios.
- PWA con manifest, iconos y precaché versionada de los recursos de producción. Las fuentes se consultan en línea; todo el contenido educativo de las fichas está en el código local.

## Arquitectura

- `src/data/`: tipos, catálogos y contenido educativo. Las relaciones usan identificadores estables.
- `src/services.ts`: compatibilidad, búsqueda y almacenamiento local validado.
- `src/catalog.ts`: consulta de entidades, búsqueda global y resolución de referencias.
- `src/components/`: componentes de interfaz, textura, laboratorio, detalles, aprendizaje, comparador, cuaderno.
- `src/App.tsx`: navegación por hash, estado de aplicación y paneles.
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
3. Ejecuta manualmente el flujo **Publicar Atelier en GitHub Pages** desde Actions. Primero ejecuta las pruebas y compilación, luego publica `dist/`.
4. Abre la URL de Pages. La base relativa y la navegación por hash no dependen de reescrituras de rutas.

El flujo **Validar Atelier** ejecuta pruebas y compila en cada push/PR, sin publicar. Descarga sus artefactos para ver capturas y resultados. El flujo de publicación es manual para no abrir un sitio público por accidente.

### Cloudflare Pages

Conecta el repositorio, configura el comando de compilación `npm run build` y directorio de salida `dist`. O sube manualmente `dist/` si ya compilaste localmente. Usa HTTPS para permitir service workers.

## Privacidad y modo offline

El cuaderno se guarda con LocalStorage, no se transmite a un servidor. La función Exportar JSON permite conservar una copia. Importar reemplaza los datos después de confirmar. Si el navegador borra el almacenamiento, restaura tu copia. Después de la carga inicial, el service worker guarda los recursos de la compilación; no promete conservarlos si el sistema elimina la caché. La app no solicita credenciales ni procesa pagos.

## Rigurosidad educativa

Todas las fichas enlazan sus referencias técnicas. La compatibilidad depende de la estructura y gramaje del género, calibre, punta y sistema de aguja, hilo, capas, puntada y modelo de máquina. Las propiedades 1–5 son escalas didácticas relativas para variantes habituales, no resultados de ensayos normalizados; una fibra no determina por sí sola un tejido. Revisa la etiqueta y el manual del fabricante; prueba siempre en un retazo. Las muestras SVG son simulaciones didácticas originales, no fotografías de telas ni representaciones microscópicas. El color real depende del tinte, iluminación y pantalla. Las ilustraciones de maquinaria y agujas son esquemas originales, no planos ni indicaciones de montaje.

## Licencias y recursos

Los patrones SVG, iconos y textos de la aplicación son originales para este proyecto. React, Vite, TypeScript, Tailwind CSS, Lucide, Vitest y Playwright tienen sus propias licencias de software libre; consulta los archivos LICENSE que acompañan sus paquetes. Los enlaces educativos atribuyen a sus fuentes; no se distribuyen sus imágenes ni manuales. Las fuentes tipográficas son las del sistema, sin descargas externas.

## Estado de verificación inicial

Se ejecutó el comprobador independiente de datos con Node 24 (`npm run check:data`): 9 comprobaciones aprobadas; catálogo, referencias internas, compatibilidades, cuestionarios, almacenamiento y manifest/iconos. También se comprobaron los pares de contraste de los colores base. La instalación de dependencias en el entorno de desarrollo recibió HTTP 403 de npm; por eso todavía no hay `dist/` ni resultados de TypeScript, Vitest, Playwright o evidencias del navegador. La suite CI queda preparada para ejecutar esos controles en el repositorio. Consulta `VALIDATION.md` para ver los detalles sin confundir comprobaciones efectuadas con pruebas pendientes.
