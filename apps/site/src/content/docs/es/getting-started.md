---
title: Primeros pasos
description: Escanee un sistema de archivos y explórelo en el navegador en pocos minutos.
---

mish responde rápido una sola pregunta: **¿adónde se fue mi espacio en disco?** Escanea e indexa
sistemas de archivos en una instantánea inmutable y luego sirve un cliente web interactivo y una CLI
orientada a JSON.

## 1. Ejecútelo

```bash
docker compose up -d --build
```

- Cliente web + API: <http://localhost:9543>
- Página principal + documentación: <http://localhost:3300>

El archivo compose publica en loopback de forma predeterminada, monta un `docker-socket-proxy` de
solo GET y ejecuta la aplicación como usuario sin privilegios. El contenedor escucha en
`0.0.0.0:9543` para que Docker pueda reenviar el puerto, por lo que la primera visita pide el token
de API generado:

```bash
docker compose exec mish cat /data/auth-token
```

Defina `MISH_AUTH_TOKEN` para elegir el suyo. Para acceder desde la LAN, defina también
`MISH_ALLOWED_HOSTS`; consulte [Seguridad](/es/security/).

## 2. Escanee algo

Abra el cliente web y pulse **Escanear**, o use la API. Las raíces deben estar dentro de `MISH_ROOTS`
(el valor predeterminado es `/host`):

```bash
curl -s -X POST http://localhost:9543/api/v1/scans \
  -H 'content-type: application/json' \
  -d '{"roots":["/host/etc"]}'
```

Si `MISH_AUTH_TOKEN` está definido, agregue `-H "Authorization: Bearer $MISH_AUTH_TOKEN"`.

## 3. Explore

- **Mapa de árbol**: el área es el tamaño; haga clic en un rectángulo para profundizar.
- **Proyección solar / Carámbano / Burbujas**: otras lecturas de la misma jerarquía.
- **Barras / Histograma / Extensiones / Antigüedad / Propietarios**: vistas ordenadas y agregadas.
- **Docker**: tamaño, montajes y estadísticas en vivo por contenedor.
- **Duplicados / Diferencias**: candidatos para limpieza y crecimiento entre dos instantáneas.

## Siguientes pasos

- [Instalación](/es/installation/): compose, Portainer, binario.
- [Guía de la interfaz web](/es/web-ui/): cada vista y modo de color.
- [Referencia de la CLI](/es/cli/): todos los comandos disponibles.
