---
title: Descripción general
description: Qué indexa mish, cómo se almacena una instantánea y por dónde empezar.
---

mish responde una sola pregunta: ¿adónde se fue el espacio en disco? Escanea un sistema de archivos y
lo convierte en una instantánea inmutable, sirve un cliente web interactivo desde un daemon sin
interfaz y expone el mismo índice a través de una CLI orientada a JSON.

## Empiece aquí

- [Primeros pasos](/es/getting-started/): ejecute el stack de compose, escanee una ruta, abra el mapa.
- [Instalación](/es/installation/): compose, Portainer y desde el código fuente.
- [Guía de la interfaz web](/es/web-ui/): cada vista, modo de color y forma de profundizar.

## Qué es una instantánea

Una instantánea es una carpeta de archivos planos, no una base de datos. Las consultas la leen;
nunca vuelven a recorrer el sistema de archivos.

Contiene cuatro archivos planos:

- `manifest.json`: metadatos, estadísticas, la tabla de extensiones y los errores del escaneo.
- `nodes.bin`: registros de nodos de tamaño fijo, con el índice en preorden como id.
- `names.bin`: nombres concatenados.
- `subtree.bin`: un tamaño de subárbol u32 por nodo.

Los nodos se emiten en preorden, así que cada subárbol es un rango contiguo de ids. `subtree_size`
se calcula durante el escaneo, al volver hacia arriba. Esa sola columna convierte el total de una
carpeta en una única lectura.

## El resto de la documentación

- [Arquitectura](/es/architecture/): el límite entre procesos, el formato del índice y el flujo de datos.
- [CLI](/es/cli/): cada comando, el contrato JSON y la vista de terminal.
- [API](/es/api/): endpoints REST y SSE para el cliente web.
- [Docker](/es/docker/): qué se recopila y cómo mantener el socket en solo lectura.
- [Configuración](/es/configuration/): variables de entorno y valores predeterminados.
- [Seguridad](/es/security/): garantías de solo lectura, permisos y exposición en la red.
- [Solución de problemas](/es/troubleshooting/): los modos de falla y qué revisar primero.
