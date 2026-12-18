# Registro de cambios

Estado: `En producción` (ya está en vivo) o `Por desplegar` (listo, pero aún no se publica). Cuando un cambio pase a vivo, solo cambia esa línea.

Cada cambio es un bloque que empieza con `##` y el título. Los más nuevos pueden ir arriba o abajo: el sitio los ordena solo por fecha.


## Plantilla (copia este bloque y llénalo; el sitio ignora este bloque)
- Fecha: 2026-01-31
- Módulo: Reclutamiento
- Sección: Opcional, apartado dentro del módulo
- Tipo: Mejora
- Estado: En producción
- Captura: capturas/nombre-del-archivo.png | Pie de foto: cómo se ve ahora
Descripción breve de lo que cambió y por qué.

## Descarga de la información del candidato o de su CV
- Fecha: 2026-12-18
- Módulo: Reclutamiento
- Tipo: Nuevo
Ahora se puede **descargar la información** que el candidato llenó en el formulario de reclutamiento. Si el candidato **cargó su CV** en el formulario, en lugar de generar un documento nuevo se descarga ese mismo archivo.

## Rechazo de candidatos como «Viable» o «No viable»
- Fecha: 2026-12-18
- Módulo: Reclutamiento
- Tipo: Mejora
Al rechazar a un candidato ahora aparecen dos botones: **Viable** y **No viable**, además del motivo de rechazo y la opción de enviar o no el correo.
- El candidato queda con una **etiqueta** «Viable» o «No viable».
- Al filtrar por **rechazados**, la etiqueta se ve en cada candidato.

## Reingreso de candidatos al proceso de contratación
- Fecha: 2026-12-18
- Módulo: Reclutamiento
- Tipo: Mejora
Un candidato archivado o rechazado se puede **volver a enviar al proceso de contratación**. El movimiento queda registrado en el historial, marcado en **color amarillo**.

## Campos de fechas renombrados en el formulario de bajas
- Fecha: 2026-12-18
- Módulo: Bajas
- Tipo: Mejora
Se cambió el nombre de dos campos para que sean más claros:
- **Fecha de baja IMSS** ahora se llama **Último día laborado**.
- **Fecha de baja del sistema** ahora se llama **Fecha de renuncia**.

## Botón «Formato de finiquito» en el proceso de baja
- Fecha: 2026-12-18
- Módulo: Bajas
- Sección: Proceso de baja
- Tipo: Nuevo
En el formulario de **Proceso de baja** hay un botón nuevo, **Formato de finiquito**. Al presionarlo se descarga el formato de finiquito ya generado con los datos de la baja.

## Corrección del error HTTP 500 al guardar una nueva promoción
- Fecha: 2026-12-18
- Módulo: Business Intelligence
- Sección: Track Promo
- Tipo: Corrección
- Estado: Por desplegar
Al crear una promoción en el dashboard de Track Promo, dentro de Business Intelligence (por ejemplo «Pay de manzana») y presionar guardar, aparecía el mensaje *«No se pudo guardar: HTTP 500»*. La corrección ya está lista y falta publicarla.

> **Pendiente de confirmar:** todavía no se ha verificado con el usuario que reportó el error. Cuando se confirme, agrega aquí una captura del guardado exitoso (estado actual) y ajusta la fecha.

## Los dashboards muestran solo la sucursal del usuario
- Fecha: 2026-12-18
- Módulo: Business Intelligence
- Tipo: Mejora
- Estado: En producción
Cada usuario ve ahora en los dashboards únicamente la información de la **sucursal a la que pertenece**, en lugar de todas las sucursales.

## Ventas por sucursal con filtros correctos en Desarrollo Humano
- Fecha: 2026-12-18
- Módulo: Desarrollo Humano
- Sección: Ventas
- Tipo: Mejora
- Estado: En producción
En el apartado de **Ventas** del módulo **Desarrollo Humano**, ahora se pueden consultar solo las ventas de la sucursal del usuario y los filtros funcionan correctamente.

