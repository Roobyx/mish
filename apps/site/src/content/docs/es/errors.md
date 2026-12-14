---
title: Errores
description: Cada código de error de mish, qué significa y cómo corregirlo.
---

Todos los errores de la API devuelven el mismo sobre JSON:

```json
{
  "error": "forbidden_host",
  "message": "The Host header \"mish.lan\" is not in the allowed list. Add mish.lan to MISH_ALLOWED_HOSTS, or use * behind a proxy that rewrites Host.",
  "docs": "https://mish.example/errors/#forbidden_host"
}
```

- `error` es un código estable para máquinas. Tome decisiones en función de él, no del mensaje.
- `message` explica qué ocurrió y normalmente nombra el valor problemático.
- `docs` enlaza a la sección de este código más abajo.

El enlace `docs` proviene de `MISH_DOCS_URL`. De forma predeterminada apunta a esta página en
GitHub; defínalo con el sitio de su documentación (por ejemplo `https://mish.example`) para que los
enlaces abran la página renderizada. También se acepta una URL directa a la página.

## Acceso y autenticación

### unauthorized

**401.** No hay token Bearer, o el token no coincide con el del servidor (`MISH_AUTH_TOKEN` o el
`<dataDir>/auth-token` generado).

Envíe `Authorization: Bearer <token>` en todos los endpoints excepto `/api/v1/health`. Si no definió
`MISH_AUTH_TOKEN`, mish generó uno en `<dataDir>/auth-token`; léalo con
`docker compose exec mish cat /data/auth-token`.

### forbidden_host

**403.** El encabezado `Host` de la solicitud no está en la lista de permitidos. Es la protección
contra DNS rebinding, y se refiere a la URL con la que abrió mish, no a la ruta que escanea.

La lista de permitidos siempre contiene `localhost`, `127.0.0.1` y `[::1]`, más cada entrada de
`MISH_ALLOWED_HOSTS`, más la dirección de escucha cuando `MISH_BIND` es una IP concreta. Una
dirección comodín como `0.0.0.0:9543` no agrega nada, así que los clientes de la LAN se rechazan
hasta que incluya en la lista el nombre o la IP que usan.

Agregue el nombre de host o la IP del navegador a `MISH_ALLOWED_HOSTS`, sin esquema ni puerto:

```bash
MISH_ALLOWED_HOSTS=192.168.1.50,mish.lan
```

Use `MISH_ALLOWED_HOSTS=*` cuando un proxy inverso o el enrutador de una tienda de aplicaciones
reescriba `Host`; el token Bearer y las comprobaciones de Origin se siguen aplicando. El mensaje de
error nombra el host rechazado.

### cross_site_request

**403.** La solicitud incluía un `Sec-Fetch-Site` distinto de `same-origin`/`none`. Las solicitudes
no seguras solo se aceptan desde la interfaz de mish en el mismo origen. Abra la interfaz
directamente en lugar de llamar a la API desde el JavaScript de otro sitio.

### invalid_origin

**403.** El encabezado `Origin` no es una URL válida. Normalmente se debe a un proxy que reescribe o
elimina encabezados. Revise la configuración del proxy, o defina `MISH_TRUST_PROXY=true` solo si
confía en que ese proxy establezca los encabezados de reenvío.

### cross_origin_request

**403.** El host de `Origin` no coincide con el `Host` de la solicitud. Abra la interfaz en el mismo
nombre de host desde el que se sirve la API. Detrás de un proxy que reescribe `Host`, agregue el
nombre de host público a `MISH_ALLOWED_HOSTS` y defina `MISH_TRUST_PROXY=true`.

### unsupported_media_type

**415.** Una solicitud `POST`/`PUT`/`PATCH`/`DELETE` no usó `Content-Type: application/json`. Envíe
el tipo de contenido JSON, incluso con un cuerpo vacío.

### rate_limited

**429.** Más de 600 solicitudes por minuto desde un mismo token, cliente reenviado o el contador
local. Espere y vuelva a intentarlo. Detrás de un proxy, defina `MISH_TRUST_PROXY=true` para que los
contadores sean por cliente en lugar de compartidos. Los contadores están en memoria y se
restablecen al reiniciar.

### payload_too_large

**413.** El cuerpo de la solicitud superó `MISH_MAX_BODY_BYTES` (1 MiB de forma predeterminada).
Aumente el límite solo si realmente envía cuerpos más grandes; los escaneos se inician con rutas,
no con el contenido de los archivos.

## Validación de solicitudes

### not_found

**404.** Ninguna ruta coincide con la solicitada, o el id del escaneo o de la instantánea no existe.
Liste los escaneos con `GET /api/v1/scans` y use un id vigente.

### docker_disabled

**404.** La integración con Docker está desactivada. Defina `MISH_DOCKER=true` y asegúrese de que el
contenedor pueda acceder al proxy de socket de solo GET en `DOCKER_HOST`.

### invalid_json

**400.** El cuerpo de la solicitud no es JSON válido. Busque comas finales, claves sin comillas o un
cuerpo enviado como datos de formulario.

### invalid_roots

**400.** `roots` debe ser un arreglo de 1 a 32 cadenas no vacías, de 4096 caracteres como máximo
cada una. Envíe las rutas del contenedor que desea escanear, por ejemplo `{ "roots": ["/host"] }`.

### invalid_cron

**400.** `cron` debe ser una expresión de 5 campos: minuto hora día-del-mes mes día-de-la-semana. Por
ejemplo, `0 3 * * *` se ejecuta todos los días a las 03:00.

### invalid_enabled

**400.** `enabled` debe ser un booleano, no la cadena `"true"`.

### invalid_export_format

**400.** El parámetro de consulta `format` de la exportación debe ser `csv` o `json`.

### invalid_keep

**400.** `keep` debe ser un número. Es la cantidad de instantáneas más recientes que se conservan
durante la GC.

### invalid_docker_overlay_request

**400.** `/api/v1/docker/overlay-contents` requiere los parámetros de consulta `scan` y `container`.

## Núcleo y escaneos

### invalid_params

**400.** El núcleo rechazó los parámetros de la solicitud. El mensaje indica el problema concreto:
- `scan roots are not configured; set MISH_ROOTS`: no hay ninguna raíz utilizable montada; consulte
  la [configuración](/es/configuration/).
- `root '…' is outside the configured MISH_ROOTS`: la ruta no está dentro de una raíz permitida.
- `invalid root '…'`: la ruta no existe o no se puede resolver dentro del contenedor.
- `too many concurrent scans`: espere a que termine un escaneo en curso (el límite es 4).
- `too many exclusions` o `exclusion is longer than …`: reduzca o acorte los patrones.
- `docker integration is disabled`: defina `MISH_DOCKER=true`.

### conflict

**409.** El núcleo está ocupado o la operación entra en conflicto con un escaneo activo. Vuelva a
intentarlo cuando termine el escaneo.

### unsupported_format

**422.** La instantánea se escribió con un formato de índice que esta compilación no admite,
normalmente tras volver a una versión anterior. Vuelva a escanear la ruta o elimine la instantánea
antigua.

### method_not_found

**502.** El núcleo no implementa un método que llamó el servidor, lo que significa que los binarios
del servidor y del núcleo son de versiones distintas. Despliegue versiones que coincidan; la imagen
del contenedor incluye ambos.

### parse_error

**502.** El núcleo devolvió una respuesta que el servidor no pudo analizar. Revise los registros del
núcleo en busca de un fallo o de salida entremezclada; las versiones distintas de servidor y núcleo
también pueden causarlo.

### invalid_request

**502.** El servidor envió al núcleo una solicitud JSON-RPC mal formada. Es un error de software o
una diferencia de versiones; obtenga las versiones del servidor y del núcleo con
`GET /api/v1/version` y los registros.

### core_unavailable

**502.** El servidor no pudo comunicarse con el daemon del núcleo a través del socket Unix.
Compruebe que `MISH_CORE_BIN` apunte al binario `mish`, que `MISH_CORE_SOCKET` coincida con el
socket en el que escucha el daemon y que el directorio de datos admita escritura. Si el daemon falla,
se reinicia automáticamente; busque `core exited; restarting` en los registros del contenedor.

### too_many_streams

**503.** Hay más de `MISH_MAX_SSE` (32 de forma predeterminada) flujos de progreso abiertos. Cierre
otra pestaña de escaneo o aumente `MISH_MAX_SSE`.

### scheduler_unavailable

**503.** El servidor se inició sin su programador. Reinicie el servidor; si persiste, informe las
versiones del servidor y del núcleo que devuelve `GET /api/v1/version`.

### internal_error

**500.** Un error inesperado del servidor. La respuesta omite los detalles a propósito; lea la línea
del registro del servidor que empieza con `"level":"error"` e infórmela junto con la versión que
devuelve `GET /api/v1/version`.

## Errores de la CLI

### cli

`mish` imprime `error: <message>` y un enlace `docs:` en stderr, o `{ "ok": false, "error": …,
"docs": … }` con `--json`. El mensaje nombra el paso que falló; las causas más comunes son:
- **Instantánea no encontrada**: el id no existe o todavía no hay ninguna instantánea completada.
  Ejecute `mish snapshots list` o pase `--snapshot <id>`.
- **Directorio de datos sin permiso de lectura o escritura**: revise `MISH_DATA_DIR`
  (predeterminado `./data`) y sus permisos.
- **Raíz o exclusión no válida**: la ruta debe existir y estar dentro de `MISH_ROOTS`; los globs
  deben poder analizarse.
- **El núcleo no se está ejecutando**: `mish daemon` debe estar escuchando en `MISH_CORE_SOCKET`
  para los comandos que llaman al daemon.

La base del enlace proviene de `MISH_DOCS_URL`, la misma variable que usa el servidor.

## Inicio y configuración

Estos mensajes se imprimen en el registro del contenedor o en el stderr del proceso, en lugar de
devolverse como errores de la API.

### `could not persist API token to …`

El directorio de datos no admite escritura. Monte un volumen con escritura en `MISH_DATA_DIR` (los
archivos compose usan `/data`) o defina usted mismo `MISH_AUTH_TOKEN`.

### `core spawn failed: …` or `core exited; restarting`

El servidor no puede iniciar el binario del núcleo. Confirme que `MISH_CORE_BIN` exista y sea
ejecutable, que exista la carpeta del socket y que el proceso tenga memoria suficiente. El servidor
espera y vuelve a intentarlo, pero la API sigue respondiendo `core_unavailable` hasta que el daemon
se esté ejecutando.

### `no usable MISH_ROOTS; all scan requests will be rejected`

Ninguna de las raíces configuradas existe dentro del contenedor. Defina `MISH_ROOTS` con una ruta
montada, como `/host`, y asegúrese de que el sistema de archivos del host esté montado en solo
lectura en esa ruta.

### `MISH_DATA_DIR is empty`

El núcleo se niega a iniciar sin un directorio de datos. Defina `MISH_DATA_DIR` (compose usa
`/data`).

### Address already in use

Otro proceso está usando el puerto. Cambie `MISH_PORT` (del lado del host) o `MISH_BIND` (del lado
del contenedor), o detenga el otro proceso.

## Consulte también

- [Configuración](/es/configuration/) para cada variable `MISH_*`.
- [Seguridad](/es/security/) para el modelo de token, Host y proxy.
- [Solución de problemas](/es/troubleshooting/) para soluciones según el síntoma.
