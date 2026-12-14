---
title: Guía de la interfaz web
description: Cada vista, modo de color, forma de profundizar, búsqueda y exportación.
---

El cliente web se genera a partir de una sola instantánea y mantiene todas las vistas vinculadas a la
misma selección.

## Vistas

- **Unidades**: la vista predeterminada. Una tarjeta por cada sistema de archivos del host montado en
  el contenedor: una barra de uso con el espacio libre y usado, el tipo de sistema de archivos, el
  tamaño y la antigüedad de la instantánea más reciente, y las acciones Abrir/Escanear. Cada tarjeta
  escanea solo su propio sistema de archivos.
- **Mapa de árbol**: rectángulos cuadrificados; área = tamaño, anidamiento = jerarquía. Haga clic
  para profundizar, use la ruta de navegación para alejarse y pase el cursor para ver una descripción emergente.
- **Proyección solar / Carámbano / Burbujas**: lecturas radial, apilada y agrupada de la misma
  jerarquía.
- **Barras**: las 25 entradas principales, alternando entre asignado y aparente.
- **Histograma**: cantidad de archivos y tamaño acumulado por intervalo de tamaño.
- **Extensiones / Antigüedad / Propietarios**: desgloses agregados con barras proporcionales.
- **Docker**: tarjetas de contenedores, una tabla de montajes y estadísticas de CPU/memoria en vivo.
- **Duplicados**: archivos con metadatos idénticos, ordenados por espacio desperdiciado.
- **Diferencias**: elija una instantánea de referencia y vea las rutas que crecieron, se redujeron,
  se agregaron o se eliminaron.

## Panel de árbol

El panel junto al gráfico es un árbol de toda la instantánea, siempre con raíz en la ruta desde la
que empezó el escaneo (no en la carpeta en la que profundizó), de modo que el camino recorrido
siempre está visible y la fila del ámbito actual aparece resaltada. Las carpetas se expanden con el
botón de flecha; las filas llevan un ícono de archivo o carpeta (los íconos de archivo se colorean
según la extensión) en lugar de una columna de tipo, y se pueden ordenar por nombre, asignado,
aparente o cantidad de elementos.

## Estadísticas de la unidad

El encabezado del panel del gráfico muestra el sistema de archivos de la instantánea seleccionada:
una pequeña barra de uso con el espacio libre, el total y el porcentaje usado, para que un mapa de
árbol se pueda leer en relación con la unidad de la que proviene.

## Modos de color

Coloree el mapa de árbol por **extensión** o por **tamaño**. Las superposiciones de montajes y
contenedores están etiquetadas para que los montajes bind y los volúmenes sean inconfundibles.

## Búsqueda y exportación

El panel de búsqueda filtra el subárbol actual por nombre, extensión, tipo y rango de tamaño.
**Exportar** descarga el subárbol como CSV o JSON.

## Estado compartible

La vista activa, el ámbito, el modo de color y la búsqueda se codifican en el hash de la URL
(`#view=icicle&scope=12&color=ext&q=log`), así que se puede enlazar cualquier vista.
