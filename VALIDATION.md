# Estado de verificación — Atelier

## Validado en la máquina de desarrollo

- Comprobador independiente de Node para catálogo, esquemas y propiedades: 9 comprobaciones aprobadas.
- 64 fichas textiles, 14 agujas, 12 máquinas, 14 proyectos, 17 lecciones, 34 preguntas, 23 conceptos; IDs únicos y referencias internas sin errores.
- Todas las fichas tienen enlaces HTTPS de referencia. Las fuentes fueron seleccionadas y revisadas por tema; no se ejecutó un rastreo automatizado exhaustivo de todas las URLs.
- Se evaluaron todos los cruces de textiles / agujas / máquinas: siempre devuelven estado válido y explicación; la fibra por sí sola da compatibilidad condicional.
- Exportación/importación de estado comprobada por el comprobador, incluidos valores inválidos y claves de prototipo.
- Manifest PWA en modo standalone y archivos locales 192, 512 y 180 px presentes.
- Contraste calculado de los pares base de diseño: texto/fondo 11,65:1 en claro y 13,25:1 en oscuro, texto secundario/fondo 5,40:1 y 8,79:1; los pares de estado verde, amarillo y rojo superan 4,5:1. Esto es análisis de tokens, no auditoría completa del DOM.

## Pruebas ejecutadas en GitHub Actions

La ejecución en GitHub Actions confirmó los nueve controles de datos, los veinte tests unitarios de Vitest, TypeScript y Vite build de producción. También superó el flujo de color, cuaderno, navegación de compatibilidad, comparador, academia, modo oscuro y PWA offline tanto en Chromium como WebKit. Se detectó y corrigió un problema de geometría de los paneles independientes para escritorio; está en proceso de revalidación.

Consulta el estado de la última [ejecución CI](https://github.com/AnymuzzOps/Atelier/actions). El workflow guarda capturas, reportes y el build de producción. No se ha probado la instalación en un teléfono físico ni hecho una auditoría exhaustiva de enlaces externos.
