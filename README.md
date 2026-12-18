# Registro de cambios · Punto Kuale

Sitio web estático con las actualizaciones, ajustes y cambios de **puntokuale.mx** (Odoo), organizados por módulo y por fecha, con capturas del estado actual. Estilo de documentación en tema claro con los colores de marca (rojo `#E8261B`, negro y grises, tipografía Arial). No requiere instalar nada ni compilar: son archivos HTML/CSS/JS y de texto, compatibles con GitHub Pages.

## Qué contiene

| Archivo / carpeta | Para qué sirve | ¿Lo edito? |
|---|---|---|
| `cambios.md` | **El registro**: una entrada por cada cambio | **Sí, aquí se trabaja** |
| `capturas/` | Imágenes (PNG/JPG) de las capturas | **Sí**, agrega archivos |
| `modulos.md` | Lista de módulos y su descripción (menú lateral) | Solo si hay un módulo nuevo |
| `inicio.md` | Texto de la página de inicio | Rara vez |
| `glosario.md` | Glosario de términos para personas no técnicas (`## Término` y su explicación) | Cuando haga falta |
| `index.html`, `css/`, `js/`, `assets/` | Diseño y funcionamiento del sitio | No |
| `ver-local.ps1` | Abre el sitio en tu computadora para revisarlo | Se ejecuta |

## Agregar un cambio (2 minutos)

1. Toma la captura del **estado actual** (ya con el cambio hecho) y guárdala en `capturas/` con un nombre sin espacios ni acentos, por ejemplo `empleados-ficha.png`.
2. Abre `cambios.md` y copia este bloque al principio de la lista:

   ```
   ## Título corto del cambio
   - Fecha: 2026-12-20
   - Módulo: Empleados
   - Tipo: Mejora
   - Estado: En producción
   - Captura: capturas/empleados-ficha.png | Cómo se ve ahora la ficha
   Descripción breve de lo que cambió y por qué.
   ```

3. Guarda. El sitio ordena las entradas por fecha y las muestra en el registro, en la página del módulo y en el buscador.

Notas:

- **Sección** (opcional) es el apartado dentro del módulo, por ejemplo `- Sección: Ventas`.
- **Estado** puede ser `En producción` (ya está en vivo) o `Por desplegar` (listo, pero aún no se publica). Cuando se publique, cambia solo esa línea.
- **Tipo** puede ser `Nuevo`, `Mejora`, `Corrección` o `Aviso`.
- **Módulo** debe escribirse igual que en `modulos.md`.
- `- Versión: 2.2` es opcional. Varias capturas: repite la línea `- Captura:`.
- Se permite **negrita** (`**texto**`), *cursiva* (`*texto*`), listas (`- `) y enlaces (`[texto](https://…)`).
- Revisa que las capturas no muestren datos personales reales (nombres, teléfonos, RFC, salarios).

### Agregar un módulo nuevo

En `modulos.md` copia un bloque (`## Nombre`, línea `- Resumen:` y un párrafo). Aparece solo en el menú lateral.

## Verlo en tu computadora

El navegador no permite leer los archivos de texto si abres `index.html` con doble clic. Para revisarlo antes de publicar:

```powershell
.\ver-local.ps1
```

(o clic derecho sobre `ver-local.ps1` → *Ejecutar con PowerShell*). Se abre en `http://localhost:8080`. Requiere Python, que ya está instalado en esta computadora. Ctrl+C para detenerlo.

## Publicación (GitHub Pages con GitHub Actions)

Repositorio: `GrupoKuale/punto-kuale-cambios` (público, porque GitHub Pages en cuentas gratuitas lo exige; no subas capturas con datos personales ni sensibles).

Cada vez que algo llega a la rama `main`, el flujo `.github/workflows/pages.yml` publica el sitio solo en 1 o 2 minutos. Para actualizar: edita `cambios.md` y agrega la captura en `capturas/` directamente en GitHub (*Add file → Upload files* o el lápiz de edición) y confirma el cambio (*Commit changes*). No hay nada más que hacer.

Para un subdominio propio (por ejemplo `cambios.puntokuale.mx`): *Settings → Pages → Custom domain* y un registro `CNAME` en el DNS hacia `grupokuale.github.io`.

## Detalles técnicos (por si algún día lo necesita un desarrollador)

- Sin dependencias ni paso de compilación: `js/app.js` descarga `cambios.md`, `modulos.md`, `inicio.md` y `glosario.md`, los interpreta y arma la interfaz (rutas con `#/`, así funciona en GitHub Pages sin configuración).
- Buscador (`Ctrl K` o `/`) sin acentos ni mayúsculas, sobre título, módulo, tipo, fecha y texto.
- Diseño responsivo: en pantallas medianas se oculta «En esta página»; en móvil el menú lateral pasa a un panel desplegable.
- El logo es la variante oficial `PK_H_2colores.svg` y el icono de pestaña es `PK_Favicon.png` (carpeta de variantes de logotipo).
