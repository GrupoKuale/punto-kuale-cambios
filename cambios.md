# Registro de cambios

Estado: `En producción` (ya está en vivo) o `Por desplegar` (listo, pero aún no se publica). Cuando un cambio pase a vivo, solo cambia esa línea.

Cada cambio es un bloque que empieza con `##` y el título. Los más nuevos pueden ir arriba o abajo: el sitio los ordena solo por fecha.


## Plantilla (copia este bloque y llénalo; el sitio ignora este bloque)
- Fecha: 2026-01-31
- Módulo: Reclutamiento
- Tipo: Mejora
- Estado: En producción
- Captura: capturas/nombre-del-archivo.png | Pie de foto: cómo se ve ahora
Descripción breve de lo que cambió y por qué.

## Corrección del error HTTP 500 al guardar una nueva promoción
- Fecha: 2026-12-18
- Módulo: Track Promo
- Tipo: Corrección
- Estado: Por desplegar
Al crear una promoción en el dashboard de Track Promo (por ejemplo «Pay de manzana») y presionar guardar, aparecía el mensaje *«No se pudo guardar: HTTP 500»*. La corrección ya está lista y falta publicarla.

> **Pendiente de confirmar:** todavía no se ha verificado con el usuario que reportó el error. Cuando se confirme, agrega aquí una captura del guardado exitoso (estado actual) y ajusta la fecha.

## Los dashboards muestran solo la sucursal del usuario
- Fecha: 2026-12-18
- Módulo: Dashboards
- Tipo: Mejora
- Estado: En producción
Cada usuario ve ahora en los dashboards únicamente la información de la **sucursal a la que pertenece**, en lugar de todas las sucursales.

## Ventas por sucursal con filtros correctos en Desarrollo humano
- Fecha: 2026-12-18
- Módulo: Desarrollo humano
- Tipo: Mejora
- Estado: En producción
En el módulo de **Desarrollo humano**, las ventas ahora se pueden consultar solo de la sucursal del usuario y los filtros funcionan correctamente.

