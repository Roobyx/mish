---
title: Configuración
description: Cada variable de entorno, puerto, montaje y opción de escaneo, con su valor predeterminado y su función.
---

## Variables de entorno

| Variable              | Predeterminado                           | Función                                                                                       |
| --------------------- | ---------------------------------------- | --------------------------------------------------------------------------------------------- |
| `MISH_DATA_DIR`       | `./data`                                 | Catálogo, instantáneas y diario                                                               |
| `MISH_BIND`           | `127.0.0.1:9543`                         | Dirección de escucha del servidor; fuera de loopback requiere un token                        |
| `MISH_AUTH_TOKEN`     | —                                        | Token Bearer requerido por la API (obligatorio si se escucha fuera de loopback)               |
| `MISH_ALLOWED_HOSTS`  | `localhost,127.0.0.1,[::1]`              | Encabezados `Host` aceptados (protección contra DNS rebinding)                                |
| `MISH_TRUST_PROXY`    | `false`                                  | Confiar en `X-Forwarded-Host`/`X-Forwarded-For` de un proxy inverso                           |
| `MISH_MAX_SSE`        | `32`                                     | Máximo de flujos de progreso SSE simultáneos                                                  |
| `MISH_MAX_BODY_BYTES` | `1048576`                                | Tamaño máximo del cuerpo de una solicitud JSON                                                |
| `MISH_DOCS_URL`       | Página de errores en GitHub              | URL base o de página de la documentación usada en el enlace `docs` de los errores (`/errors/#<code>`) |
| `MISH_CORE_SOCKET`    | `/tmp/mish.sock`                         | Socket Unix del daemon del núcleo                                                             |
| `MISH_CORE_BIN`       | —                                        | Ruta al binario `mish` que supervisa el servidor                                              |
| `MISH_ROOTS`          | —                                        | Lista canónica de raíces escaneables permitidas (separadas por comas); vacía rechaza los escaneos |
| `MISH_DOCKER`         | `false`                                  | Habilitar la integración con Docker (también controla el recopilador del núcleo)              |
| `MISH_WEB_DIR`        | —                                        | Carpeta con los recursos compilados de la SPA que se servirán                                 |
| `MISH_DOCKER_SOCKET`  | `$DOCKER_HOST` o `/var/run/docker.sock`  | Endpoint de Docker (`unix://`, `tcp://`)                                                      |
| `DOCKER_HOST`         | —                                        | Endpoint de Docker usado cuando `MISH_DOCKER_SOCKET` no está definido                         |

Compose también lee `MISH_PUBLISH_ADDR` (predeterminado `127.0.0.1`), `MISH_PORT` y
`MISH_SITE_PORT`.

## Autenticación

Defina `MISH_AUTH_TOKEN` y envíe `Authorization: Bearer <token>` en cada solicitud a la API excepto
`/api/v1/health`. El cliente web pide el token una vez por pestaña y lo guarda en `sessionStorage`;
nunca se coloca en una URL. Si el servidor escucha fuera de loopback sin token, genera uno y lo
escribe en `<dataDir>/auth-token` (modo `0600`). Un proxy inverso puede aportar su propia
autenticación en su lugar.

## Opciones de escaneo

`incremental`, `oneFileSystem` (predeterminado true), `followSymlinks`, `exclusions` (globs de
gitignore), `ignoreFiles`, `threads`, `allocated` (predeterminado true).

El servidor y el núcleo aplican límites: como máximo 32 raíces, 128 exclusiones, 4 escaneos
simultáneos, 10k resultados por consulta, profundidad 32 y un tope de 100k en las exportaciones.

## Instantáneas y GC

Cada escaneo produce una instantánea inmutable. `snapshots gc --keep N` (o `POST /api/v1/gc`)
elimina las instantáneas completadas que exceden las N más recientes. Copia de seguridad de los
datos = copiar `blocks/` (si existe), `snapshots/` y `catalog.db`.
