---
title: Solución de problemas
description: Corrija una vista de Docker vacía, un puerto ya en uso, un escaneo fallido y una instantánea faltante.
---

Cada error de la API tiene un código estable, un mensaje legible y un enlace a la solución. La lista
completa está en [Errores](/es/errors/); esta página cubre los casos más comunes, organizados por
síntoma.

## La vista de Docker está vacía

No se puede acceder al socket de Docker. Compruebe que `docker-socket-proxy` se esté ejecutando y
que `DOCKER_HOST` apunte a él (`tcp://docker-socket-proxy:2375`). La compatibilidad con Docker sin
root y Podman no está garantizada.

## Los escaneos omiten archivos

El núcleo no tiene permiso de lectura en algunas carpetas. Ejecútelo como root o conceda
`CAP_DAC_READ_SEARCH`. Las entradas ilegibles se registran como errores y el escaneo continúa;
revise el recuento de `errors` de la instantánea.

## El núcleo aparece como "inactivo"

El servidor aún no se ha conectado al daemon. Confirme que `MISH_CORE_SOCKET` coincida con el
socket en el que escucha el daemon y que `MISH_CORE_BIN` apunte al binario `mish`.

## El puerto del sitio ya está en uso

Defina `MISH_SITE_PORT` con un puerto libre del host (el puerto canónico es 3000).

## Los tamaños difieren de `du`

De forma predeterminada, mish informa el tamaño **asignado** (`st_blocks * 512`) y cuenta los
enlaces físicos una sola vez. Compare con `du` (también asignado y con soporte de enlaces físicos)
en lugar de `du --apparent-size`. Los archivos dispersos informan ambas métricas.

## Restablecer el índice

Detenga el stack y elimine el volumen de datos; luego vuelva a escanear. mish nunca toca los
archivos escaneados.
