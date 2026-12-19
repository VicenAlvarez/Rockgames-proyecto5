# Rockgames

Catálogo de videojuegos para personas que quieren consultar títulos por género y plataforma y guardar los que les interesan. Cada ficha muestra la descripción, la edición, la plataforma, el género y el precio.

El registro y el inicio de sesión permiten que cada cuenta gestione su propia lista de favoritos.

## Enlaces

- Web: https://rockgames-proyecto5.vercel.app/
- API: https://rockgames-api.vercel.app/
- Repositorio: https://github.com/VicenAlvarez/Rockgames-proyecto5

La web publicada funciona sin ejecutar los servidores locales.

## Funcionalidades

- Consulta de un catálogo de 50 videojuegos.
- Búsqueda por título sin distinguir mayúsculas ni tildes.
- Filtros combinables de género y plataforma.
- Restauración de los filtros y de la posición del catálogo al volver desde una ficha.
- Fichas individuales con información e imágenes.
- Registro e inicio de sesión.
- Favoritos independientes para cada cuenta.
- Protección de las operaciones de favoritos mediante JWT.
- Mensajes de carga, errores y listas vacías.
- Reintento de la consulta inicial de favoritos desde la ficha.
- Diseño adaptable a ordenador y móvil.

La sesión se mantiene en memoria. Al recargar la página es necesario iniciar sesión de nuevo. Los favoritos permanecen guardados en MongoDB.

## Tecnologías

El frontend utiliza React, React Router, Vite y CSS.

El backend utiliza Node.js, Express y Mongoose para acceder a MongoDB Atlas. Las contraseñas se almacenan mediante bcryptjs y la autenticación utiliza jsonwebtoken.

La importación utiliza fs para leer los archivos y csv-parse para interpretar los CSV. El análisis del código del frontend utiliza Oxlint.

## Estructura

- `backend/config`: conexión a MongoDB.
- `backend/controllers`: operaciones de usuarios, videojuegos y favoritos.
- `backend/data`: libro Excel y archivos CSV.
- `backend/middlewares`: comprobación de los tokens.
- `backend/models`: modelos de usuarios, videojuegos, clientes y ventas.
- `backend/routes`: rutas de la API.
- `backend/seeds`: importación de los datos.
- `frontend/public`: recursos públicos.
- `frontend/src/components`: componentes reutilizables.
- `frontend/src/context`: contexto de sesión.
- `frontend/src/data`: direcciones de las imágenes.
- `frontend/src/pages`: páginas y sus estilos.
- `frontend/src/services`: peticiones a la API.
- `frontend/vercel.json`: conexión con la API publicada y configuración de las rutas de React.

## Datos y relaciones

El libro `backend/data/proyecto5-videojuegos.xlsx` contiene 130 registros distribuidos en tres hojas:

| Hoja | Colección | Registros |
| --- | --- | ---: |
| Videojuegos | `videojuegos` | 50 |
| Clientes | `clientes` | 40 |
| Ventas | `ventas` | 40 |

Los títulos corresponden a videojuegos reales. Los precios, clientes y ventas son datos de demostración.

Cada venta utiliza `codigoCliente` y `codigoVideojuego` en el CSV para identificar al cliente y al videojuego. Durante la importación, la semilla busca ambos documentos y guarda sus `ObjectId` en la venta.

La colección `usuarios` contiene las cuentas registradas en la aplicación. Cada usuario guarda referencias a sus videojuegos favoritos. Estas cuentas son independientes de los clientes ficticios del Excel.

Los tres CSV exportados desde el Excel están en `backend/data`. La semilla los lee con `fs`, interpreta el separador `;` y carga primero videojuegos y clientes, seguidos de las ventas.

La importación actualiza o crea los documentos según su código. No elimina automáticamente los documentos que hayan dejado de aparecer en los CSV.

La web consulta videojuegos y usuarios. Clientes y ventas forman parte de los datos relacionados del proyecto y no tienen páginas de gestión en la aplicación.

## Preparación de una base de datos nueva

Este apartado es necesario únicamente para utilizar una base de datos propia y vacía. La base de datos del despliegue ya está preparada.

Necesitas Node.js 24.x, npm y una base de datos MongoDB Atlas accesible desde el equipo que realiza la preparación.

### Colecciones e índices

Con un usuario de preparación que pueda crear colecciones, índices e importar datos, crea la base de datos `Proyecto5` y estas colecciones en Atlas:

- `videojuegos`
- `clientes`
- `ventas`
- `usuarios`

Configura los siguientes índices ascendentes y únicos:

| Colección | Campo | Tipo |
| --- | --- | --- |
| `videojuegos` | `codigoVideojuego` | Ascendente, único |
| `clientes` | `codigoCliente` | Ascendente, único |
| `ventas` | `codigoVenta` | Ascendente, único |
| `usuarios` | `email` | Ascendente, único |

Los nombres de las colecciones y de la base de datos deben respetar las mayúsculas indicadas.

El backend tiene desactivadas las opciones `autoCreate` y `autoIndex`. Por tanto, las colecciones y sus índices deben existir antes de utilizarlo con el usuario limitado.

### Importación

Desde la raíz del proyecto:

```powershell
cd backend
npm install
```

Crea un archivo local `backend/.env.preparacion` con la conexión del usuario autorizado para importar:

```dotenv
DB_URL="tu_conexion_con_permisos_de_preparacion"
```

La conexión debe seleccionar la base de datos `Proyecto5`. El archivo `.env.preparacion` queda excluido de Git mediante la regla `.env.*`.

Ejecuta la semilla:

```powershell
node --env-file=.env.preparacion seeds/seed-videojuegos.js
```

La semilla necesita los tres CSV de `backend/data`. Comprueba los datos y sus relaciones antes de importarlos.

No es necesario ejecutarla cada vez que se arranca la aplicación. No utilices para esta operación el usuario limitado del backend.

## Configuración del usuario de la aplicación

El despliegue utiliza el usuario de MongoDB `rockgames_app`, con el rol personalizado `rockgames_backend`.

Sus permisos efectivos son:

| Base de datos | Colección | Acciones |
| --- | --- | --- |
| `Proyecto5` | `videojuegos` | `find` |
| `Proyecto5` | `usuarios` | `find`, `insert`, `update` |

El usuario puede consultar el catálogo, registrar cuentas, iniciar sesión y actualizar favoritos.

No tiene permisos para borrar documentos, modificar videojuegos ni acceder a clientes y ventas. Quitar un favorito actualiza el documento del usuario; no borra el videojuego.

Para reproducir esta configuración en otra base de datos, crea un usuario de aplicación con esos permisos y utiliza su conexión en `DB_URL`.

Las credenciales de preparación y administración se mantienen separadas de las que utiliza la aplicación.

## Ejecutar en local

### Backend

Desde la raíz del proyecto:

```powershell
cd backend
npm install
```

Si todavía no existe un archivo `.env`, copia el ejemplo:

```powershell
Copy-Item -LiteralPath '.env.example' -Destination '.env'
```

Edita `backend/.env` y sustituye los valores de ejemplo:

```dotenv
DB_URL="tu_conexion_del_usuario_de_aplicacion"
JWT_SECRET="tu_secreto_para_firmar_tokens"
PORT=3000
```

La conexión debe seleccionar la base de datos preparada. Utiliza un secreto propio para firmar los tokens.

Los archivos `.env` y `.env.*` están excluidos de Git, salvo `.env.example`, que solo contiene valores de ejemplo.

Arranca el backend:

```powershell
npm run dev
```

Deja abierta esa terminal. Con el puerto de ejemplo, el listado está disponible en:

http://localhost:3000/api/videojuegos

### Frontend

Abre otra terminal desde la raíz del proyecto:

```powershell
cd frontend
npm install
npm run dev
```

Abre la dirección que Vite muestra junto a `Local`, habitualmente:

http://localhost:5173/

En desarrollo, Vite redirige las peticiones `/api` al backend en `http://localhost:3000`. Si cambias el puerto del backend, actualiza también el destino del proxy en `frontend/vite.config.js`.

Para probar los favoritos, crea una cuenta desde la web e inicia sesión.

### Detener la aplicación

Pulsa `Ctrl + C` en cada terminal que esté ejecutando el frontend o el backend.

Detener los servidores locales no detiene la web publicada.

## Comandos disponibles

### Backend

Ejecuta estos comandos desde `backend`:

| Comando | Función |
| --- | --- |
| `npm run dev` | Arranca el servidor cargando las variables de `.env`. |
| `npm start` | Arranca el servidor con las variables del entorno. |
| `npm run seed` | Importa los CSV utilizando la conexión de `.env`. |

`npm run seed` requiere que el usuario configurado en `.env` tenga permisos de importación. Con el usuario limitado del backend, utiliza el procedimiento de preparación anterior con `.env.preparacion`.

### Frontend

Ejecuta estos comandos desde `frontend`:

| Comando | Función |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo de Vite. |
| `npm run lint` | Analiza el código con Oxlint. |
| `npm run build` | Genera el frontend en `dist`. |
| `npm run preview` | Permite previsualizar la compilación local. |

`npm run preview` no reproduce las reglas de conexión con la API configuradas en Vercel. Para probar la aplicación completa utiliza el entorno de desarrollo o la web publicada.

## Rutas de la API

| Método | Ruta | Acceso | Función |
| --- | --- | --- | --- |
| GET | `/` | Público | Comprueba que la API responde y puede preparar la conexión. |
| GET | `/api/videojuegos` | Público | Lista los videojuegos. |
| GET | `/api/videojuegos/:codigoVideojuego` | Público | Obtiene una ficha. |
| POST | `/api/usuarios/registro` | Público | Crea una cuenta. |
| POST | `/api/usuarios/login` | Público | Inicia sesión y devuelve el correo y el token. |
| GET | `/api/usuarios/favoritos/videojuegos` | Autenticado | Consulta los favoritos de la cuenta. |
| PUT | `/api/usuarios/favoritos/videojuegos/:codigoVideojuego` | Autenticado | Añade un favorito sin duplicarlo. |
| DELETE | `/api/usuarios/favoritos/videojuegos/:codigoVideojuego` | Autenticado | Quita un favorito. |

Registro e inicio de sesión reciben un cuerpo JSON con `email` y `password`.

Las rutas protegidas requieren esta cabecera:

```text
Authorization: Bearer TU_TOKEN
```

Los tokens caducan en una hora. Las respuestas de registro e inicio de sesión no incluyen la contraseña ni su hash.

## Despliegue en Vercel

El mismo repositorio está conectado a dos proyectos de Vercel, con la rama de producción `master`.

### Backend: rockgames-api

- Carpeta raíz: `backend`.
- Configuración de aplicación: Express.
- Variables privadas: `DB_URL` y `JWT_SECRET`.
- `index.js` exporta la aplicación Express.
- Las peticiones esperan a que se prepare la conexión a MongoDB.
- El puerto local solo se abre al ejecutar directamente `index.js`.

### Frontend: rockgames-proyecto5

- Carpeta raíz: `frontend`.
- Configuración de aplicación: Vite.
- Compilación: `npm run build`.
- Carpeta de salida: `dist`.
- No necesita las credenciales de MongoDB ni el secreto JWT.

El archivo `frontend/vercel.json` envía las peticiones `/api` a:

```text
https://rockgames-api.vercel.app/api
```

También permite abrir y recargar directamente las rutas de React, como `/videojuegos/J008`.

Si se cambia el dominio del backend, hay que actualizar la regla correspondiente en ese archivo.

Los cambios subidos a la rama `master` activan el proceso de despliegue de Vercel.

### Acceso de red a Atlas

La lista de acceso de red de Atlas incluye `0.0.0.0/0` para admitir las conexiones desde las IP variables de Vercel.

Esta regla permite intentar conexiones desde cualquier IP, pero sigue siendo obligatorio autenticarse. Afecta al acceso de red del proyecto de Atlas, no solo al usuario de la aplicación.

El backend utiliza el usuario limitado descrito anteriormente. Las credenciales se configuran como variables privadas en Vercel y no se incluyen en el repositorio.

## Comprobaciones realizadas

Durante el desarrollo se han comprobado manualmente:

- Registro correcto, correo inválido, contraseña demasiado corta y correo duplicado.
- Inicio de sesión correcto y contraseña incorrecta.
- Rechazo de peticiones sin token y con un token inválido.
- Consulta, incorporación y eliminación de favoritos.
- Ausencia de duplicados al guardar el mismo favorito varias veces.
- Separación de los favoritos de dos cuentas.
- Respuesta de videojuego no encontrado.
- Mensajes de error al simular una conexión interrumpida.
- Recuperación de la consulta de favoritos mediante Reintentar.
- Arranque normal del backend y gestión del puerto ocupado.
- Registro, inicio de sesión y favoritos con el usuario limitado.
- Conservación del índice que impide registrar correos duplicados.

En la web publicada, con ambos servidores locales apagados, se han comprobado:

- Carga de los 50 videojuegos.
- Apertura y recarga directa de una ficha.
- Registro e inicio de sesión.
- Consulta, incorporación y eliminación de favoritos.
- Lista vacía de una cuenta nueva.
- Combinación de búsqueda, género y plataforma.
- Conservación de filtros y posición al volver de una ficha.
- Limpieza de filtros.
- Cierre de sesión.
- Redirección de `/favoritos` a `/login` sin sesión.
- Catálogo y logos en PC.
- Cabecera, catálogo, formularios, ficha y favoritos en una vista móvil de 390 píxeles.

Los permisos efectivos de MongoDB se han consultado mediante `connectionStatus`, sin realizar operaciones destructivas.

También se han ejecutado correctamente el análisis de Oxlint y la compilación con Vite.

## Consideraciones

Las imágenes se cargan desde direcciones externas y dependen de la disponibilidad de sus servidores.

Los precios, clientes y ventas son datos de demostración. La aplicación permite consultar videojuegos y guardar favoritos; no implementa compras ni pagos.