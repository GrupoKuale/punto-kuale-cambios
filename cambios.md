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

