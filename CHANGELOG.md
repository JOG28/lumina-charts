# Historial de versiones

## 0.4.0 · 3 de diciembre de 2026

- Añade tarjetas standalone de contenido, KPI con tendencia y minigráfica, progreso de metas, resumen y actividad reciente.
- Incluye temas claro/oscuro, estado de carga, contenido proyectado y variantes visuales para tarjetas generales.
- Añade `activityCalendarChart` con fechas ISO validadas, tablas y celdas cuadradas adaptables al contenedor.
- Mejora la escala de intensidad y el tema oscuro del calendario y del detalle de ejemplos.
- Añade la sección Tarjetas a la galería, guía de uso y seis pruebas de regresión.
- Valida las nuevas exportaciones en Angular 22.2.4 con el tarball real.
- Hace que el build de las aplicaciones termine con el resultado del compilador aunque el CLI 22.3 deje workers abiertos.

## 0.3.0 · 3 de diciembre de 2026

- Corrige el estado vacío cuando se agregan opciones de presentación y permite controlarlo con `empty`.
- Añade combinación opcional de objetos de presentación con `optionMerge: 'preserve'`; conserva el reemplazo original como valor predeterminado.
- Añade intervalos enteros, formato monetario y numérico, formateadores y colores por punto.
- Unifica tokens de temas claro/oscuro y permite personalizar el fondo de exportación, incluida transparencia.
- Separa tabla, exportaciones y controles de interacción.
- Añade textos configurables globalmente y por gráfica/componente, con nombres alternativos para series sin nombre.
- Incluye nueve pruebas de regresión, medición reproducible del motor y guía de integración.
- Valida el tarball real con Angular 22.2.4 y evita reutilizar paquetes anteriores en la prueba de compatibilidad.

Se mantiene el motor ECharts completo con carga diferida. Los cambios de carga HTTP y apariencia del dashboard consumidor se aplican en esa aplicación.

## 0.2.1

- Amplía la compatibilidad declarada a Angular 21 y 22.
