# Rockgames

Catálogo de videojuegos para personas que quieren consultar títulos por género y plataforma y guardar los que les interesan. Cada ficha muestra la descripción, la edición, la plataforma, el género y el precio.

El registro y el inicio de sesión permiten que cada cuenta gestione su propia lista de favoritos.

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

La sesión se mantiene en memoria mientras la aplicación está abierta. Al recargar la página es necesario iniciar sesión de nuevo. Los favoritos permanecen guardados en MongoDB.

## Tecnologías

El frontend utiliza React, React Router, Vite y CSS.

El backend utiliza Node.js, Express y Mongoose para acceder a MongoDB Atlas. Las contraseñas se almacenan mediante bcryptjs y la autenticación utiliza jsonwebtoken.

La importación utiliza fs para leer los archivos y csv-parse para interpretar los CSV.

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

## Ejecutar en local

Necesitas Node.js y npm, además de acceso a una base de datos MongoDB Atlas. Configura en Atlas el usuario de base de datos y el acceso de red correspondientes.

### Backend

Desde la raíz del proyecto:

```powershell
cd backend
npm install
```

Copia el archivo de configuración de ejemplo:

```powershell
Copy-Item -LiteralPath '.env.example' -Destination '.env'
```

Edita `backend/.env` y sustituye los valores de ejemplo:

```dotenv
DB_URL="tu_cadena_de_conexion_a_mongodb"
JWT_SECRET="tu_secreto_para_firmar_tokens"
PORT=3000
```

Utiliza un secreto propio para firmar los tokens. El archivo `.env` está excluido de Git.

Para importar los datos de demostración:

```powershell
npm run seed
```

La importación necesita que estén disponibles los tres CSV de `backend/data`. No es necesario ejecutarla cada vez que se arranca la aplicación.

Arranca el backend:

```powershell
npm run dev
```

Deja abierta esa terminal. Con el puerto de ejemplo, el listado está disponible en:

[http://localhost:3000/api/videojuegos](http://localhost:3000/api/videojuegos)

### Frontend

Abre otra terminal desde la raíz del proyecto:

```powershell
cd frontend
npm install
npm run dev
```

Abre la dirección que Vite muestra junto a `Local`, habitualmente:

[http://localhost:5173/](http://localhost:5173/)

En desarrollo, Vite redirige las peticiones `/api` al backend en `http://localhost:3000`. Si cambias el puerto del backend, actualiza también el destino del proxy en `frontend/vite.config.js`.

Para probar los favoritos, crea una cuenta desde la web e inicia sesión.

### Detener la aplicación

Pulsa `Ctrl + C` en cada terminal que esté ejecutando el frontend o el backend.

## Comandos disponibles

### Backend

Ejecuta estos comandos desde `backend`:

| Comando | Función |
| --- | --- |
| `npm run dev` | Arranca el servidor cargando las variables de `.env`. |
| `npm start` | Arranca el servidor con las variables del entorno. |
| `npm run seed` | Importa los CSV cargando las variables de `.env`. |

### Frontend

Ejecuta estos comandos desde `frontend`:

| Comando | Función |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo de Vite. |
| `npm run lint` | Analiza el código con Oxlint. |
| `npm run build` | Genera el frontend en `dist`. |
| `npm run preview` | Permite previsualizar la compilación local. |

El proxy configurado en `server.proxy` corresponde al desarrollo. La compilación del frontend necesita una configuración de acceso a la API en el alojamiento.

## Rutas de la API

| Método | Ruta | Acceso | Función |
| --- | --- | --- | --- |
| GET | `/` | Público | Comprueba que la API responde. |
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

## Comprobaciones realizadas

Se han realizado comprobaciones manuales de:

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
- Presentación del catálogo en ordenador y en una vista móvil de 390 píxeles.
- Búsqueda y limpieza de filtros.

También se han ejecutado correctamente el análisis de Oxlint y la compilación con Vite.

## Estado del despliegue

El despliegue y sus enlaces públicos están pendientes de configurar y verificar.

La comprobación final debe realizarse con los servidores locales apagados, incluyendo el catálogo, las fichas, el registro, el inicio de sesión y los favoritos.