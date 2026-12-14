---
title: Seguridad y privacidad
description: Escaneo de solo lectura, autenticación con token, Docker con privilegio mínimo y validación de rutas.
---

## Escaneo de solo lectura

mish nunca elimina, mueve ni modifica los archivos escaneados. Solo escribe en su propio directorio
de datos (instantáneas y el catálogo).

La gestión de instantáneas es destructiva para los **datos de la aplicación**, no para los archivos
escaneados: `DELETE /api/v1/scans/:id`, `POST /api/v1/gc` y `mish snapshots delete|gc` eliminan
instantáneas. Proteja la API en consecuencia.

## Autenticación y exposición en la red

De forma predeterminada, el servidor escucha en `127.0.0.1:9543`. Si escucha en loopback puede
funcionar sin autenticación; en cualquier otra dirección requiere un token. Si `MISH_AUTH_TOKEN` no
está definido, el servidor genera uno y lo guarda en `<dataDir>/auth-token` (modo `0600`). Defina
su propio token para tener un acceso estable.

Los archivos compose publican solo en loopback de forma predeterminada, pero el contenedor escucha
en `0.0.0.0:9543` para que Docker pueda reenviar el puerto. Como esa dirección no es de loopback, la
primera visita pide el token generado; léalo con:

```bash
docker compose exec mish cat /data/auth-token
```

Para acceder desde la LAN:

1. Defina `MISH_PUBLISH_ADDR=0.0.0.0` y `MISH_BIND=0.0.0.0:9543`.
2. Defina un `MISH_AUTH_TOKEN` robusto (`openssl rand -hex 32`). La API requiere
   `Authorization: Bearer <token>`.
3. Defina `MISH_ALLOWED_HOSTS` con el nombre de host o la IP que usan los clientes.
4. Termine TLS en un proxy inverso. Defina `MISH_TRUST_PROXY=true` solo si confía en que ese proxy
   establezca `X-Forwarded-Host`/`X-Forwarded-For`.

La API también rechaza las solicitudes no seguras de otro origen y los cuerpos POST/PUT/PATCH que no
sean JSON, y aplica una lista de hosts permitidos para reducir el riesgo de DNS rebinding. El
endpoint de estado sigue sin autenticación para la comprobación de estado del contenedor.

## Validación de rutas

`MISH_ROOTS` es una lista de permitidos. El núcleo canonicaliza cada raíz de escaneo solicitada
(resolviendo los enlaces simbólicos) y rechaza todo lo que no sea igual a una raíz permitida o esté
debajo de ella. Si no hay raíces configuradas, se rechazan los escaneos. Mantenga la lista lo más
acotada posible.

## Permisos

El núcleo necesita acceso amplio de **lectura** al sistema de archivos escaneado. El contenedor se
ejecuta como el usuario sin privilegios `mish` con solo `CAP_DAC_READ_SEARCH`; los sistemas de
archivos del host se montan en solo lectura. No agregue capacidades de escritura ni monte rutas del
host en lectura y escritura.

## Docker

Solo se envían solicitudes `GET` a la API de Docker Engine. Los archivos compose dirigen la
aplicación a través de un proxy de socket de solo GET (`POST=0`); el proxy es el único servicio que
accede a `docker.sock`. Defina `MISH_DOCKER=false` para desactivar por completo la integración con
Docker.

Montar `docker.sock` en solo lectura **no** impide las escrituras en la API: `:ro` solo protege el
inodo del socket. El verdadero control es el proxy.

## Sin telemetría

No hay llamadas de red externas en tiempo de ejecución. mish puede funcionar completamente sin
conexión.

## Cómo informar una vulnerabilidad

Informe los problemas de seguridad de forma privada a los mantenedores en lugar de abrir una
incidencia pública. Incluya la versión, el tipo de despliegue y una reproducción mínima. Consulte
`SECURITY.md` en el repositorio para conocer la política de divulgación vigente.
