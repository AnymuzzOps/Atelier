# Estado de verificación — Atelier

## Validado en la máquina de desarrollo

- Comprobador independiente de Node para catálogo, esquemas y propiedades: 9 comprobaciones aprobadas.
- 64 fichas textiles, 14 agujas, 12 máquinas, 14 proyectos, 17 lecciones, 34 preguntas, 23 conceptos; IDs únicos y referencias internas sin errores.
- Todas las fichas tienen enlaces HTTPS de referencia. Las fuentes fueron seleccionadas y revisadas por tema; no se ejecutó un rastreo automatizado exhaustivo de todas las URLs.
- Se evaluaron todos los cruces de textiles / agujas / máquinas: siempre devuelven estado válido y explicación; la fibra por sí sola da compatibilidad condicional.
- Exportación/importación de estado comprobada por el comprobador, incluidos valores inválidos y claves de prototipo.
- Manifest PWA en modo standalone y archivos locales 192, 512 y 180 px presentes.
- Contraste calculado de los pares base de diseño: texto/fondo 11,65:1 en claro y 13,25:1 en oscuro, texto secundario/fondo 5,40:1 y 8,79:1; los pares de estado verde, amarillo y rojo superan 4,5:1. Esto es análisis de tokens, no auditoría completa del DOM.

## Pruebas incluidas, aún no ejecutadas

TypeScript, Vitest, Vite build de producción, Playwright Chromium y WebKit, 320/375/390/430/768/1024/1440/1920 px, navegación, color, academia, comparador, almacenamiento, PWA en ejecución, modo offline, detección de errores de JavaScript y capturas de escritorio/móvil.

Bloqueo observado al instalar: npm respondió HTTP 403 Forbidden para @playwright/test desde registry.npmjs.org. El comando de instalación no completó; typecheck, test, build y e2e no se pudieron iniciar por ausencia de dependencias. No se generó un build ni una captura de la UI compilada en este entorno.

Para ejecutar la suite completa, usar un entorno con acceso al registro oficial de npm:

```sh
npm install
npm run check:data
npm run test
npm run build
npx playwright install --with-deps chromium webkit
npm run test:e2e
```

La acción de GitHub `Validar Atelier` ejecuta estos controles y conserva el build, lockfile, reportes y capturas. La acción separada `Publicar Atelier en GitHub Pages` se activa manualmente una vez que se configure Pages.
