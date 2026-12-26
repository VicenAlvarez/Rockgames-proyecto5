# Rockgames

Rockgames es una aplicación web para descubrir videojuegos, consultar sus características y guardar los títulos que interesan a cada usuario.

El catálogo permite buscar y combinar filtros de género y plataforma. Las personas registradas pueden gestionar sus favoritos y preparar un carrito que permanece guardado en su cuenta.

La aplicación está desarrollada con React en el frontend y Node.js en el backend. Los datos se almacenan en MongoDB Atlas.

## Enlaces

- [Web publicada](https://rockgames-proyecto5.vercel.app/)
- [API publicada](https://rockgames-api.vercel.app/)
- [Repositorio de GitHub](https://github.com/VicenAlvarez/Rockgames-proyecto5)

La web publicada funciona sin necesidad de arrancar los servidores locales.

## Funcionalidades

### Catálogo y fichas

- Catálogo de 50 videojuegos.
- Búsqueda por título sin distinguir mayúsculas ni tildes.
- Filtros combinables de género y plataforma.
- Contador que se actualiza según los resultados.
- Opción para limpiar los filtros.
- Fichas individuales con descripción, edición, plataforma, género y precio.
- Filtros guardados en la URL para conservarlos al recargar y compartir búsquedas.
- Recuperación de los filtros al volver de una ficha mediante el enlace del catálogo o la flecha Atrás del navegador.
- Conservación de la posición guardada del catálogo al regresar de una ficha durante la navegación.
- Reinicio del catálogo al pulsar Rockgames: limpia la búsqueda y los filtros y vuelve al principio, sin cerrar la sesión ni modificar favoritos o carrito.
- Imagen alternativa local cuando falta un logo o una carátula, o cuando falla su carga.

### Filtros en la URL

La dirección del catálogo representa los filtros seleccionados mediante estos parámetros:

| Parámetro | Contenido |
| --- | --- |
| `q` | Texto de búsqueda |
| `genero` | Género seleccionado |
| `plataforma` | Plataforma seleccionada |

Por ejemplo:

```text
/?q=sports&genero=Deportes&plataforma=PS4+y+PS5
```

La URL es la fuente de los filtros. React Router permite leerlos y actualizarlos con `useSearchParams`, sin mantener otro estado independiente para esos mismos valores.

Al abrir el enlace en otra pestaña o recargarlo, se recuperan la búsqueda y las selecciones.

Los cambios de filtros sustituyen la entrada actual del historial para evitar generar una entrada por cada letra escrita. Entrar en una ficha y volver con Atrás permite regresar a la dirección filtrada.

El enlace «Volver al catálogo» de una ficha abierta desde el catálogo también recupera la dirección de origen. Si la ficha se abre directamente o desde favoritos o carrito, ese enlace lleva al catálogo sin filtros.

«Limpiar filtros» elimina los parámetros de búsqueda, género y plataforma. Pulsar Rockgames lleva a la dirección principal y reinicia el catálogo.

### Registro e inicio de sesión

El registro y el inicio de sesión utilizan una ventana compartida sobre el catálogo, adaptada a ordenador y móvil.

La ventana puede cerrarse con la X o con Escape. También permite cambiar entre registro e inicio de sesión y recorrer sus controles con Tab y Mayús + Tab.

Al crear una cuenta, la ventana se cierra y aparece una confirmación. Después, el usuario puede iniciar sesión.

Al iniciar sesión, la ventana se cierra y la cabecera muestra los accesos personales, el correo y la opción de cerrar sesión.

La sesión se mantiene en memoria. Al recargar la página es necesario iniciar sesión de nuevo. Los favoritos y el carrito permanecen guardados en MongoDB.

### Favoritos

- Lista independiente para cada cuenta.
- Incorporación y eliminación de videojuegos.
- Protección de las operaciones mediante autenticación.
- Acceso a las fichas y al botón de añadir al carrito.
- Mensaje específico cuando la lista está vacía.

### Carrito

Cada videojuego dispone de un botón para añadirlo desde el catálogo, su ficha o la lista de favoritos.

- El botón muestra «Añadido» cuando el juego ya está en el carrito.
- Un mismo videojuego no se incorpora varias veces.
- Añadir un juego permite permanecer en la pantalla actual.
- El carrito se guarda por usuario y se conserva al cerrar sesión.
- La pantalla del carrito muestra los juegos, sus precios, el contador y el total.
- Quitar un juego actualiza el contador y el importe.
- Quitar un juego del carrito no lo elimina de favoritos.
- Cuando el carrito está vacío, aparece un mensaje y se oculta el formulario de pago.
- El acceso Carrito se oculta en la cabecera mientras se está dentro de esa pantalla.

El formulario de pago contiene titular, número de tarjeta, fecha de caducidad, CVV y total a pagar.

El botón «Realizar pago» no ejecuta ninguna operación. Los datos introducidos en ese formulario no se envían a la API ni se guardan en la base de datos. No hay integración con una pasarela de pago ni se generan pedidos o ventas desde la aplicación.

### Diseño y navegación

- Diseño adaptable a ordenador y móvil.
- Filtros laterales en ordenador y filas deslizables en móvil.
- Tarjetas adaptadas al espacio disponible.
- Correo de la cabecera en una línea, con ajuste de tamaño según el espacio.
- Mensajes de carga, error y listas vacías.
- Opciones de reintento para recuperar consultas.
- Footer con accesos al catálogo, favoritos y carrito.
- Enlaces de registro e inicio de sesión en el footer cuando no hay una sesión abierta.
- Botón «Volver arriba», que desplaza la página sin recargarla.

### Imágenes no disponibles

Las tarjetas, las fichas y los elementos del carrito comprueban si existe una imagen antes de utilizarla.

Si falta la dirección o el navegador informa de un error al cargarla, se muestra el recurso local:

```text
frontend/public/imagen-no-disponible.svg
```

Esta alternativa mantiene disponible la información y las acciones del videojuego sin depender de otro servidor de imágenes.

Los logos de catálogo y favoritos comparten el mismo componente de tarjeta.

## Tecnologías

| Parte | Tecnologías |
| --- | --- |
| Frontend | React, React Router y Vite |
| Estilos | CSS, variables, Flexbox, Grid y media queries |
| Backend | Node.js y Express |
| Base de datos | MongoDB Atlas y Mongoose |
| Contraseñas | bcryptjs |
| Autenticación | jsonwebtoken |
| Importación de datos | `fs` de Node.js y csv-parse |
| Análisis del frontend | Oxlint |
| Despliegue | Vercel |

`csv-parse` se utiliza para interpretar los CSV exportados desde el Excel.

## Organización del proyecto

```text
backend/
├── config/          Conexión a MongoDB
├── controllers/     Operaciones de usuarios, catálogo, favoritos y carrito
├── data/            Libro Excel y archivos CSV
├── middlewares/     Comprobación de la autenticación
├── models/          Modelos de usuarios, videojuegos, clientes y ventas
├── routes/          Rutas de la API
├── seeds/           Importación de los datos
└── index.js         Configuración y arranque de Express

frontend/
├── public/          Recursos públicos e imagen alternativa local
├── src/
│   ├── components/  Elementos compartidos de la interfaz
│   ├── context/     Contextos de sesión y carrito
│   ├── data/        Direcciones de las imágenes
│   ├── pages/       Pantallas y sus estilos
│   ├── services/    Peticiones a la API
│   ├── App.jsx      Rutas y composición de la aplicación
│   ├── main.jsx     Punto de entrada de React
│   └── style.css    Variables y estilos generales
├── vercel.json      Conexión con la API y rutas del despliegue
└── vite.config.js   Configuración del entorno de desarrollo
```

Los componentes compartidos incluyen la cabecera, el footer, las tarjetas, la ventana de acceso y los controles del carrito.

Los servicios agrupan las peticiones a la API. Los contextos permiten compartir la sesión y el estado del carrito entre las pantallas.

### Uso de hooks

- `useState`: estados de sesión, datos, carga y errores.
- `useEffect`: consultas a la API y gestión del ciclo de vida de los componentes.
- `useContext`: acceso a la sesión y al carrito desde los componentes.
- `useRef`: referencias a elementos, gestión del foco y control de operaciones en curso.
- `useSearchParams`, de React Router: lectura y actualización de los filtros en la URL.
- `useLocation`, de React Router: recuperación de la dirección de retorno recibida al abrir una ficha.
- `useParams`, de React Router: lectura del código del videojuego de una ficha.
- `useNavigate`, de React Router: navegación tras completar o cerrar el acceso.

## Datos y relaciones

El archivo `backend/data/proyecto5-videojuegos.xlsx` contiene 130 registros distribuidos en tres hojas:

| Hoja | Colección | Registros |
| --- | --- | ---: |
| Videojuegos | `videojuegos` | 50 |
| Clientes | `clientes` | 40 |
| Ventas | `ventas` | 40 |

Los títulos corresponden a videojuegos reales. Los precios, clientes y ventas son datos de demostración.

Cada venta identifica un cliente y un videojuego mediante los campos `codigoCliente` y `codigoVideojuego` del CSV. Durante la importación, la semilla obtiene los documentos correspondientes y guarda sus referencias `ObjectId`.

La colección `usuarios` contiene las cuentas registradas en la web. Cada usuario guarda referencias a sus videojuegos favoritos y a los de su carrito.

Las cuentas de la aplicación son independientes de los clientes del Excel.

La web utiliza videojuegos y usuarios. Clientes y ventas forman parte de los datos relacionados del proyecto y no tienen pantallas de gestión. El formulario visual de pago no modifica la colección de ventas.

### Importación desde CSV

Los tres CSV exportados desde el Excel se encuentran en `backend/data`.

La semilla:

1. Lee los archivos con `fs`.
2. Interpreta el separador `;` mediante `csv-parse`.
3. Comprueba los campos, los códigos y las relaciones.
4. Importa primero videojuegos y clientes.
5. Importa las ventas con las referencias correspondientes.

La importación crea o actualiza los documentos según su código. No elimina automáticamente los documentos que hayan dejado de aparecer en los CSV.

## Ejecutar en local

Se necesita Node.js 24.x, npm y una base de datos MongoDB preparada y accesible.

Si se utiliza una base de datos nueva, debe completarse primero el apartado «Preparar una base de datos nueva».

### 1. Backend

Desde la raíz del proyecto:

```powershell
cd backend
npm install
```

Si todavía no existe `backend/.env`, copia el archivo de ejemplo:

```powershell
Copy-Item -LiteralPath '.env.example' -Destination '.env'
```

Edita `.env` con los valores de tu entorno:

```dotenv
DB_URL="tu_conexion_del_usuario_de_aplicacion"
JWT_SECRET="tu_secreto_para_firmar_tokens"
PORT=3000
```

La conexión debe seleccionar la base de datos preparada. El secreto JWT debe ser propio.

Arranca el backend:

```powershell
npm run dev
```

Deja abierta esa terminal. Con el puerto indicado, el catálogo de la API está disponible en:

```text
http://localhost:3000/api/videojuegos
```

### 2. Frontend

Abre otra terminal desde la raíz del proyecto:

```powershell
cd frontend
npm install
npm run dev
```

Abre la dirección que Vite muestra junto a `Local`, habitualmente:

```text
http://localhost:5173/
```

En desarrollo, Vite redirige las peticiones `/api` al backend en `http://localhost:3000`.

Si se cambia el puerto del backend, también debe actualizarse el destino del proxy en `frontend/vite.config.js`.

Para probar favoritos y carrito, crea una cuenta desde la web e inicia sesión.

### Detener los servidores

Pulsa `Ctrl + C` en cada terminal que esté ejecutando el frontend o el backend.

Detener los servidores locales no detiene la web publicada ni elimina los datos guardados en MongoDB.

## Preparar una base de datos nueva

Este procedimiento solo es necesario para una base de datos propia y vacía. La base de datos del despliegue ya está preparada.

### Colecciones e índices

Con un usuario autorizado para crear colecciones, índices e importar datos, crea la base de datos `Proyecto5` y estas colecciones:

- `videojuegos`
- `clientes`
- `ventas`
- `usuarios`

Configura los siguientes índices ascendentes y únicos:

| Colección | Campo |
| --- | --- |
| `videojuegos` | `codigoVideojuego` |
| `clientes` | `codigoCliente` |
| `ventas` | `codigoVenta` |
| `usuarios` | `email` |

Respeta los nombres y las mayúsculas indicadas.

El backend tiene desactivadas las opciones `autoCreate` y `autoIndex`. Por ello, las colecciones y sus índices deben existir antes de utilizar el usuario limitado de la aplicación.

### Cargar los datos

Desde la carpeta `backend`, con las dependencias instaladas, crea un archivo local `.env.preparacion`:

```dotenv
DB_URL="tu_conexion_con_permisos_de_preparacion"
```

La conexión debe seleccionar `Proyecto5`.

Ejecuta:

```powershell
node --env-file=.env.preparacion seeds/seed-videojuegos.js
```

La semilla necesita los tres CSV de `backend/data`. No es necesario ejecutarla cada vez que se arranca la aplicación.

El usuario limitado del backend no tiene permisos de importación. Para esta preparación se utiliza una conexión separada.

## Permisos y autenticación

El despliegue utiliza el usuario de MongoDB `rockgames_app`, con el rol personalizado `rockgames_backend`.

Sus permisos son:

| Base de datos | Colección | Acciones |
| --- | --- | --- |
| `Proyecto5` | `videojuegos` | `find` |
| `Proyecto5` | `usuarios` | `find`, `insert`, `update` |

Estos permisos permiten consultar el catálogo, registrar cuentas, iniciar sesión y actualizar favoritos y carrito.

Quitar un juego de favoritos o del carrito modifica las referencias guardadas en el usuario. No elimina el videojuego del catálogo.

El usuario de la aplicación no puede borrar documentos, modificar videojuegos ni acceder a clientes y ventas.

La aplicación no incluye roles de administrador ni operaciones para cambiar los roles de otras cuentas. Las operaciones personales utilizan la identidad obtenida del token.

Las contraseñas se almacenan mediante un hash generado con bcryptjs. Las respuestas de registro e inicio de sesión no incluyen la contraseña ni su hash.

Las operaciones protegidas requieren un token JWT. Los tokens caducan en una hora.

Los archivos `.env` y `.env.*` están excluidos de Git, salvo `.env.example`, que contiene valores de ejemplo. Las credenciales de administración e importación se mantienen separadas de las de la aplicación.

## Rutas de la API

| Método | Ruta | Acceso | Función |
| --- | --- | --- | --- |
| GET | `/` | Público | Comprueba que la API responde y puede preparar la conexión. |
| GET | `/api/videojuegos` | Público | Consulta el catálogo. |
| GET | `/api/videojuegos/:codigoVideojuego` | Público | Consulta una ficha. |
| POST | `/api/usuarios/registro` | Público | Crea una cuenta. |
| POST | `/api/usuarios/login` | Público | Inicia sesión. |
| GET | `/api/usuarios/favoritos/videojuegos` | Autenticado | Consulta los favoritos. |
| PUT | `/api/usuarios/favoritos/videojuegos/:codigoVideojuego` | Autenticado | Añade un favorito sin duplicarlo. |
| DELETE | `/api/usuarios/favoritos/videojuegos/:codigoVideojuego` | Autenticado | Quita un favorito. |
| GET | `/api/usuarios/carrito/videojuegos` | Autenticado | Consulta el carrito. |
| PUT | `/api/usuarios/carrito/videojuegos/:codigoVideojuego` | Autenticado | Añade un juego al carrito sin duplicarlo. |
| DELETE | `/api/usuarios/carrito/videojuegos/:codigoVideojuego` | Autenticado | Quita un juego del carrito. |

Registro e inicio de sesión reciben un cuerpo JSON con `email` y `password`.

Las rutas protegidas requieren esta cabecera:

```text
Authorization: Bearer TU_TOKEN
```

No existe una ruta de pago: el formulario de la interfaz no realiza peticiones.

## Comandos disponibles

### Backend

Ejecutar desde `backend`:

| Comando | Función |
| --- | --- |
| `npm run dev` | Arranca el servidor cargando las variables de `.env`. |
| `npm start` | Arranca el servidor con las variables del entorno. |
| `npm run seed` | Importa los CSV utilizando la conexión de `.env`. |

`npm run seed` necesita permisos de importación. Si `.env` contiene la conexión del usuario limitado, utiliza el procedimiento de preparación con `.env.preparacion`.

### Frontend

Ejecutar desde `frontend`:

| Comando | Función |
| --- | --- |
| `npm run dev` | Arranca Vite en desarrollo. |
| `npm run lint` | Analiza el código con Oxlint. |
| `npm run build` | Genera la compilación en `dist`. |
| `npm run preview` | Previsualiza la compilación local. |

`npm run preview` no reproduce las reglas de conexión con la API configuradas en Vercel. Para probar la aplicación completa, utiliza el entorno de desarrollo o la web publicada.

## Despliegue en Vercel

El repositorio está conectado a dos proyectos de Vercel. Ambos utilizan `master` como rama de producción.

### Backend: rockgames-api

- Carpeta raíz: `backend`.
- Aplicación Express.
- Node.js 24.x.
- Variables privadas: `DB_URL` y `JWT_SECRET`.
- `index.js` exporta la aplicación.
- Las peticiones esperan a que se prepare la conexión a MongoDB.
- El puerto local solo se abre al ejecutar directamente `index.js`.

### Frontend: rockgames-proyecto5

- Carpeta raíz: `frontend`.
- Configuración de Vite.
- Comando de compilación: `npm run build`.
- Carpeta de salida: `dist`.
- No necesita las credenciales de MongoDB ni el secreto JWT.

En desarrollo, la conexión con el backend utiliza el proxy de Vite.

En producción, `frontend/vercel.json` redirige las peticiones `/api` al backend publicado. Por tanto, la web desplegada no depende del proxy de desarrollo.

Ese archivo también permite abrir directamente las rutas de React y las direcciones del catálogo con filtros.

Si cambia el dominio del backend, debe actualizarse esa configuración.

Los cambios subidos a `master` activan el proceso de despliegue de Vercel.

### Acceso de red a MongoDB Atlas

Atlas tiene configurado `0.0.0.0/0` para admitir conexiones desde las IP variables de Vercel.

La conexión sigue requiriendo autenticación y utiliza los permisos limitados del usuario de la aplicación. Las credenciales se configuran como variables privadas en Vercel.

## Comprobaciones realizadas

Las pruebas funcionales se han realizado manualmente durante el desarrollo. Las mejoras más recientes deben comprobarse también en la web publicada después de su despliegue.

### Catálogo y navegación

- Carga de los 50 videojuegos.
- Búsqueda y combinación de filtros.
- Actualización del contador.
- Limpieza de filtros.
- Apertura y recarga directa de fichas.
- Recuperación de filtros y posición al volver de una ficha.
- Reinicio del catálogo al pulsar Rockgames sin cerrar la sesión ni modificar el carrito.

Para los filtros en la URL se ha comprobado en local:

- Actualización de los parámetros de búsqueda, género y plataforma.
- Conservación de los filtros al recargar.
- Apertura de una dirección filtrada en una pestaña nueva.
- Regreso desde una ficha mediante «Volver al catálogo».
- Regreso desde una ficha mediante Atrás del navegador.
- Eliminación de los parámetros al limpiar filtros o pulsar Rockgames.
- Funcionamiento de los filtros en móvil sin cambiar el diseño.

### Registro y acceso

- Registro correcto.
- Validación del correo y de la longitud mínima de la contraseña.
- Rechazo de correos duplicados.
- Inicio de sesión correcto y contraseña incorrecta.
- Apertura de la ventana desde la cabecera, el footer y las acciones que requieren acceso.
- Cierre con la X y con Escape.
- Navegación con Tab y Mayús + Tab.
- Cambio entre registro e inicio de sesión.
- Cierre de sesión y protección de las rutas personales.

### Favoritos y carrito

- Incorporación y eliminación de favoritos.
- Separación de los datos entre dos cuentas.
- Incorporación al carrito desde catálogo, ficha y favoritos.
- Ausencia de duplicados.
- Actualización del estado «Añadido».
- Conservación del carrito al cerrar sesión y volver a entrar.
- Actualización del contador y del total al añadir o quitar juegos.
- Conservación de favoritos al quitar juegos del carrito.
- Mensaje de carrito vacío y ocultación del formulario.
- Botón «Realizar pago» sin efectos sobre la navegación o el carrito.

### Imágenes

En local se ha bloqueado temporalmente la carga de imágenes desde las herramientas del navegador para comprobar:

- Sustitución del logo por la imagen alternativa en el catálogo.
- Sustitución de la carátula en la ficha.
- Sustitución del logo en favoritos y carrito.
- Conservación de los títulos, datos, precios y acciones.
- Recuperación del logo original al desactivar el bloqueo y recargar.

Los bloqueos utilizados durante estas pruebas no forman parte del código del proyecto.

### Diseño y footer

- Distribución de las pantallas en ordenador y móvil.
- Comprobaciones en vistas móviles de 320 y 390 píxeles.
- Filtros móviles deslizables.
- Correo de la cabecera en una línea.
- Juegos del carrito encima del formulario en móvil.
- Footer con «Explora» y «Tu cuenta» en columnas en móvil.
- Ocultación de «Tu cuenta» al iniciar sesión.
- Enlaces del footer y retorno al catálogo.
- «Volver arriba» sin recargar la página.
- Ausencia de desplazamiento lateral en las vistas comprobadas.

### API y herramientas

- Rechazo de peticiones protegidas sin token o con un token inválido.
- Respuestas de recurso no encontrado.
- Mensajes de error y opciones de reintento.
- Funcionamiento con el usuario limitado de MongoDB.
- Consulta de los permisos efectivos sin operaciones destructivas.
- Cancelación de las consultas que utilizan `AbortController` al desmontar sus componentes.
- Análisis del frontend con Oxlint sin errores ni avisos.
- Compilación del frontend con Vite completada correctamente.
- Carga de la web pública con los servidores locales apagados.

## Consideraciones

Las imágenes originales se cargan desde direcciones externas y dependen de la disponibilidad de sus servidores. Si faltan o no pueden cargarse, se utiliza la imagen alternativa local.

Los precios, clientes y ventas son datos de demostración.

El carrito es persistente por usuario. El formulario de pago es únicamente visual: no procesa cobros, no guarda datos de tarjetas y no genera pedidos.