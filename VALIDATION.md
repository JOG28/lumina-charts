# Verificación

- `npm test`: 16 pruebas correctas: variantes, datos no finitos/desalineados, histogramas y extremos numéricos, CSV con neutralización de fórmulas, actualización acotada, coordenadas/tamaños de burbuja, helpers de intervalos, overlays inmutables y liberación de grupos.
- Una prueba renderiza los **35 ejemplos** con ECharts real en SVG SSR y comprueba que no hay NaN/Infinity en la geometría. En ese test el grafo usa layout circular determinista; el ejemplo de navegador utiliza force.
- `npm run build`: compilación Angular de biblioteca, galería y **aplicación Ionic 9**. Ionic consume los archivos compilados en `dist/lumina-charts`.
- `npm pack ./dist/lumina-charts --pack-destination .`: paquete `lumina-charts-0.2.0.tgz`, con manifiesto, tipos, módulo Angular, guías móvil/funciones y licencia.
- Revisión en navegador local: gráficos visibles, zoom por controles, guardado de rango 15–85, incorporación de un nuevo punto conservando ese rango y tabla accesible con el nuevo dato.
- En Ionic: exportación PNG desde SVG (payload generado), cambio de ancho, navegación a Gantt y regreso con contador de entradas incrementado. La página Ionic conserva su instancia; el adaptador gestiona el ciclo de vida de la gráfica.
- `npm audit --omit=dev`: 0 vulnerabilidades notificadas en dependencias de producción durante esta verificación.
- La instalación npm informó 18 avisos moderados en herramientas de desarrollo tras añadir el ejemplo Ionic/Capacitor. No se aplicaron actualizaciones forzadas de versiones mayores. La auditoría con `--omit=dev` no informó avisos en producción.

La versión 0.2.1 está publicada en npm como estable (latest). No se han compilado ni firmado aplicaciones nativas Android/iOS, ni comprobado gestos físicos, compartir/guardar nativo, VoiceOver/TalkBack o toda la matriz de navegadores. No se han verificado todas las combinaciones de opciones de ECharts ni SSR de una aplicación Angular consumidora completa. La biblioteca protege la inicialización del motor con `isPlatformBrowser`.

## Corrección 0.2.1: Angular 22

- La versión npm 0.2.0 solo declaraba Angular 21; se amplía a `^21.0.0 || ^22.0.0` para core/common en 0.2.1.
- Las 16 pruebas originales y las compilaciones de biblioteca, galería e Ionic pasan con el entorno Angular 21.
- `npm run test:compat`: tarball instalado en un consumidor independiente Angular 22.2.4 / TypeScript 6.0.3, `npm ls` correcto y compilación AOT satisfactoria, sin --force/--legacy-peer-deps. La prueba forma parte del workflow de GitHub.
- Navegador Angular 22: gráfica y Gantt visibles, zoom 15–85, nuevo punto conservando ese rango y exportación PNG generada (106514 caracteres en la prueba).
- Paquete local preparado: lumina-charts-0.2.1.tgz. La corrección 0.2.1 se publicó y se promovió a latest; la aplicación de administración del usuario compila según su resultado compartido.

## Mejoras del reporte de integración · 3 de diciembre de 2026

- `npm test`: **25 pruebas aprobadas**, incluidas nueve regresiones nuevas: vacío con estilos, fuentes nativas y control explícito, combinación opcional sin mutaciones, formatos monetarios/intervalos enteros, nombres y traducciones, tabla independiente, tema/exportación transparente, error y recuperación, contenedor oculto y destrucción durante importación diferida.
- `npm run build`: biblioteca, galería e Ionic compilados correctamente con los cambios finales.
- `npm run test:compat`: tarball actualizado instalado y compilado con Angular **22.2.4** / TypeScript **6.0.3**, sin forzar dependencias. El consumidor compila también los inputs `messages`/`tableMode` y las nuevas opciones.
- Se corrigió el script de compatibilidad: usa un tarball con hash de contenido para evitar que npm reutilice un paquete anterior con la misma versión. La instalación final necesitó acceso a npm fuera del aislamiento de red; no se cambió la política de scripts de instalación.
- `node scripts/benchmark-engine.mjs`: bundles de motor completo y de barras modular, tamaño minificado/gzip y tres procesos fríos por escenario. Datos y límites en [INTEGRATION.md](docs/INTEGRATION.md). La galería compilada conserva un chunk diferido de ECharts de aproximadamente 1.14 MB (estimación de transferencia Angular: 311.70 kB).
- `git diff --check`: sin errores de espacios.

Estas verificaciones nuevas no incluyen inspección visual en navegador, auditoría de contraste/lectores de pantalla ni medición de rendimiento de STI. Las pruebas del componente usan dobles del DOM/motor para las rutas de estado; los 35 ejemplos originales sí renderizan SVG SSR con ECharts real. No se modificó el dashboard STI, no se publicó una versión npm y se conservó la carga diferida completa del motor mientras se evalúa una entrada modular. La API nueva se documenta en [la guía de integración](docs/INTEGRATION.md).

## Preparación de publicación 0.3.0 · 3 de diciembre de 2026

- Versiones de workspace y paquete actualizadas a 0.3.0; enlaces al repositorio añadidos al manifiesto publicado.
- Repetidas sobre 0.3.0: 25 pruebas aprobadas, build completo y compilación del tarball real en Angular 22.2.4.
- Tarball revisado: `lumina-charts-0.3.0.tgz`, 10 archivos, 52 421 bytes comprimidos. Incluye licencia, README, tres guías, módulo Angular y tipos; no incluye credenciales ni dependencias empaquetadas.

## Tarjetas y calendario de actividad · cambios locales

- Cinco componentes standalone exportados: tarjeta general, KPI, progreso, resumen y actividad. La galería añade una sección Tarjetas con filtros, ejemplos y control de carga.
- `activityCalendarChart` valida fechas/valores/rangos, genera tabla y adapta celdas cuadradas al tamaño. Corregido también el tema del modal de ejemplos.
- `npm test`: 31 pruebas aprobadas. Seis pruebas nuevas cubren validación de fechas, tablas, render real SVG del calendario a varios anchos y temas, formatos/tendencias KPI, minigráficas y progreso.
- `npm run test:compat`: tarball compilado e instalado con Angular 22.2.4; compila los cinco componentes y el calendario nuevos.
- Biblioteca compilada con `build:lib`. Galería e Ionic generados sin errores; el CLI 22.3 instalado previamente dejó abiertos los workers del build de la galería. Se verificaron ambos builds mediante `.compat/verify-build.mjs`, que espera el resultado del CLI y termina con ese código (ambos 0), sin modificar las dependencias del usuario.
- Revisión en navegador: tarjetas en claro/oscuro y a un ancho CSS aproximado de 387 px sin desbordamiento; filtros con teclado, carga y progreso accesible al 78%; calendario y modal oscuros, escala 0–10 y tabla con encabezados Fecha/Actividad y 90 filas.
- `git diff --check`: sin errores. Los cambios previos de package.json/package-lock.json se conservaron. Estos cambios de tarjetas y calendario aún no se publican en npm.

## Preparación de publicación 0.4.0 · 3 de diciembre de 2026

- Versiones de workspace y paquete actualizadas a 0.4.0; historial de cambios y documentación actualizados.
- `npm test`: 31 pruebas aprobadas sobre la versión final.
- `npm run test:compat`: tarball 0.4.0 instalado y compilado correctamente con Angular 22.2.4; incluye las cinco tarjetas y el calendario.
- `npm run build`: biblioteca, galería e Ionic completan con código 0. `scripts/build-app.mjs` espera el resultado del CLI y sale con ese mismo código para evitar que los workers mantengan abierto el proceso. Se conserva la versión del CLI que ya estaba instalada.
- Tarball revisado: `lumina-charts-0.4.0.tgz`, 11 archivos, 69 668 bytes comprimidos; incluye la guía de tarjetas/calendario. SHA-1: `064cd30276e62c9505d35b0a047f29b88d022e62`.
