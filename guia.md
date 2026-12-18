# Cómo agregar un cambio

No necesitas programar. Todo el contenido vive en archivos de texto; el sitio se arma solo al abrirlo.

## 1. Agrega la entrada

Abre el archivo `cambios.md` y copia este bloque al principio de la lista (debajo de la plantilla):

```
## Título corto del cambio
- Fecha: 2026-12-20
- Módulo: Empleados
- Tipo: Mejora
- Captura: capturas/empleados-ficha.png | Cómo se ve ahora la ficha
Descripción breve de lo que cambió y por qué.
```

- **Fecha**: año-mes-día (`2026-12-20`).
- **Módulo**: escríbelo igual que en `modulos.md` (Reclutamiento, Empleados, Bajas, Premiaciones, App de empleados, Asistencia, Nómina).
- **Tipo**: `Nuevo`, `Mejora`, `Corrección` o `Aviso`.
- **Versión** (opcional): por ejemplo `- Versión: 2.2`.
- **Ejemplo: sí** solo se usa en contenido ilustrativo; no lo pongas en cambios reales.

Puedes usar **negritas** con `**texto**`, *cursivas* con `*texto*`, listas con `- ` al inicio de línea y enlaces con `[texto](https://…)`.

## 2. Agrega la captura

1. Toma la captura del **estado actual**, es decir, ya con el cambio hecho (no la pantalla anterior).
2. Guárdala en la carpeta `capturas/` con un nombre sin espacios ni acentos, por ejemplo `empleados-ficha.png`.
3. Refiérela en la entrada con `- Captura: capturas/empleados-ficha.png | Pie de foto`.
4. Si hay varias capturas, repite la línea `- Captura:`.

> Antes de subir una captura, revisa que no muestre datos personales reales (nombres, teléfonos, RFC, salarios).

## 3. Agrega un módulo nuevo

Copia un bloque de `modulos.md` (título con `##`, una línea `- Resumen:` y un párrafo) y úsalo con el mismo nombre en `cambios.md`.

## 4. Publica

Guarda los archivos y súbelos al repositorio de GitHub (ver el README del proyecto). En uno o dos minutos GitHub Pages actualiza el sitio.
