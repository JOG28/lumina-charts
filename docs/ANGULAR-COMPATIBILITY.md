# Angular 21 y 22

La versión npm 0.2.0 declaraba solo Angular 21. Instalarla en una aplicación Angular 22 produce ERESOLVE. La versión 0.2.1 admite `^21.0.0 || ^22.0.0` en @angular/core y @angular/common.

El nombre correcto es **lumina-charts** y el motor es **echarts**.

## Verificar la corrección

Ejecuta desde la raíz:

```sh
npm run test:compat
```

El script compila con Angular 21, empaqueta la biblioteca y la instala desde un tarball en una aplicación independiente con Angular 22.2.4 y TypeScript 6.0.3. La instalación no usa --force ni --legacy-peer-deps. Después ejecuta npm ls y la compilación AOT del consumidor.

Los archivos temporales quedan en `.compat/angular22`, excluidos de Git. Para revisar la gráfica en el navegador, entra en esa carpeta y ejecuta `npm start`; abre http://127.0.0.1:4202.

En GitHub Actions se ejecuta la misma comprobación antes de generar el artefacto instalable.

## Publicar y actualizar

Desde la raíz de la biblioteca, tras pasar las verificaciones:

```sh
npm publish ./dist/lumina-charts --access public
```

La versión 0.2.1 ya está publicada como latest. Para próximas publicaciones, incrementa primero la versión; npm no permite sobrescribir una versión publicada.

En el proyecto consumidor:

```sh
npm install lumina-charts@0.2.1 echarts
```

También puedes instalar con npm install lumina-charts echarts: latest apunta a 0.2.1. No elimines el lockfile ni fuerces la instalación para resolver este conflicto.

La aplicación consumidora debe usar versiones coherentes de sus paquetes Angular. Esta prueba no reemplaza la compilación ni las pruebas de tu aplicación real.
