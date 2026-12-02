<p align="center">
  <img src="assets/icon.png" width="72" alt="Rackly Móvil" />
</p>

<h1 align="center">Rackly Móvil</h1>

<p align="center">
  App para el personal de piso de un almacén: escanear producto, acomodarlo en racks y surtir pedidos desde el celular.
</p>

<p align="center">
  <img alt="CI" src="https://github.com/ivanocdev/mobile-app-demo/actions/workflows/ci.yml/badge.svg" />
  <img alt="Expo" src="https://img.shields.io/badge/Expo-SDK%2053-000020" />
  <img alt="React Native" src="https://img.shields.io/badge/React%20Native-0.79-61dafb" />
</p>

| Montacarguista | Surtidor | Ayudante |
| --- | --- | --- |
| ![Montacarguista](docs/montacargas.png) | ![Surtidor](docs/surtidor.png) | ![Ayudante](docs/ayudante.png) |

## ¿Qué problema resuelve?

Es el complemento de [Rackly web](https://github.com/ivanocdev/web-app-demo). En la oficina se cargan los pedidos y se ve el inventario; en el piso del almacén la gente necesita algo más rápido que una computadora. Con esta app:

- **Entradas por escaneo**: se escanea el código de barras de la caja, se elige la fecha de caducidad y la app sugiere un **rack libre** según la marca.
- **Montacarguista**: ve la lista de cajas pendientes de acomodar y confirma cada acomodo escaneando el **QR del rack**.
- **Surtidor**: consulta el inventario por marca, baja producto de racks o de suelto al piso y surte pedidos escaneando cada pieza.
- **Ayudante**: ve los pedidos que tiene asignados y su avance.
- Cada rol ve solo sus pestañas.

## Demo

> La demo corre con **datos ficticios** (los mismos de la versión web) y no necesita backend.

En el login hay accesos rápidos por rol: **Montacarguista**, **Surtidor** y **Ayudante**.

- **En el navegador:** la app se exporta a web con Expo. En la web la cámara depende del navegador, así que el escaneo funciona mejor en el celular.
- **En el celular:** `npx expo start` y abre el QR con Expo Go.

## Stack

| Capa | Tecnología | Por qué |
| --- | --- | --- |
| App | React Native 0.79 + Expo SDK 53 | Una sola base de código para Android, iOS y web. |
| Navegación | React Navigation (tabs + stacks por rol) | Cada rol tiene su propio flujo. |
| Cámara | expo-camera | Lectura de códigos de barras y QR de racks. |
| Datos | Supabase (misma base que la web) | Inventario compartido en tiempo real entre oficina y piso. |
| Calidad | Vitest, GitHub Actions | Tests de reglas de negocio y build web en cada push. |

## Arquitectura

```
api/client.js        # Cliente de datos: Supabase real o base demo en memoria
navigation/          # Navegación por rol (montacarguista, surtidor, ayudante)
screens/             # Una pantalla por ruta
components/          # Diseño atómico: atomos → moleculas → organismos → templates
hooks/               # Acceso a datos por dominio (productos, racks, ventas...)
context/             # Sesión del usuario (persistida en AsyncStorage)
domain/              # Reglas de surtido (FEFO), compartidas con la web
demo/                # Datos ficticios y funciones de la base para la demo
__tests__/           # Tests unitarios
```

**Decisiones importantes**

- **Misma base, mismas reglas.** Web y móvil escriben en las mismas tablas. Las operaciones que mueven inventario (`mover_caja_a_piso`, surtido) son funciones de la base de datos, para que nunca queden a medias si se cae la señal a mitad del proceso.
- **Confirmación en el lugar.** El acomodo se confirma desde el rack (escaneando su QR), no desde la oficina, para que el sistema refleje dónde quedó realmente la caja.
- **Sin llaves en el código.** La configuración llega por variables `EXPO_PUBLIC_*`; sin ellas, la app arranca en modo demo.

## Correr el proyecto

Requisitos: Node 22.

```bash
npm install
npx expo start         # Expo Go en el celular, o presiona "w" para web
npm test
npm run build:web      # exporta la versión web a dist/
```

Para conectarla a tu Supabase, copia `.env.example` a `.env` y llena las variables.

## Deploy de la versión web

`vercel.json` y `netlify.toml` ya traen el comando de build (`expo export`), las rutas y los headers de seguridad.

## Autor

**Angel Iván Ortega Chavarría** · [ivx](https://github.com/ivanocdev)
