---
title: Integración con Docker
description: Tamaños de contenedores, imágenes y volúmenes, montajes y estadísticas en vivo, en solo lectura.
---

mish se comunica con la API de Docker Engine en **solo lectura**: solo solicitudes `GET`, nunca una
modificación.

La integración es opcional. El proxy de socket solo se necesita para las vistas de Docker; el
escaneo y todas las demás vistas funcionan sin él. Para prescindir de él, elimine el servicio
`docker-socket-proxy`, defina `MISH_DOCKER=false` y quite `DOCKER_HOST` y `depends_on` de `mish`.

## Qué se recopila

| Origen                                | Datos                                                                     |
| ------------------------------------- | ------------------------------------------------------------------------- |
| `/containers/json?size=1`             | lista de contenedores, `SizeRw`, `SizeRootFs`, imagen, estado, etiquetas  |
| `/containers/{id}/json`               | montajes (tipo, origen, destino, RW)                                      |
| `/containers/{id}/stats?stream=false` | % de CPU, memoria usada/límite, red RX/TX, E/S de bloques                 |
| `/images/json`, `/volumes`            | tamaños de imágenes y volúmenes                                           |

## Privilegio mínimo

No monte `docker.sock` dentro de la aplicación. Los archivos compose incluidos ejecutan el proxy de
solo GET [`tecnativa/docker-socket-proxy`](https://github.com/Tecnativa/docker-socket-proxy) y
apuntan el núcleo hacia él:

```yaml
environment:
  DOCKER_HOST: tcp://docker-socket-proxy:2375
```

El proxy define `POST=0` (solo GET/HEAD) y `EVENTS=0`. Montar el socket con `:ro` no impide la
escritura: el inodo del socket es de solo lectura, pero un cliente conectado aún puede enviar
solicitudes a la API. El control es el proxy.

Defina `MISH_DOCKER=false` para desactivar por completo la recopilación de Docker; el núcleo no
contactará el endpoint y las rutas de la API de Docker devolverán 404.

El recopilador acepta endpoints `unix://`, `tcp://` y `http://`.

## Modos de falla

Sin socket, permiso denegado o Docker/Podman sin root → las vistas de Docker indican que no están
disponibles y todo lo demás sigue funcionando. Docker nunca es obligatorio.
