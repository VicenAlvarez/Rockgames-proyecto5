# proyecto5

Catálogo de videojuegos para personas que quieren consultar títulos por género y plataforma y guardar los que les interesan. Cada ficha muestra la descripción, la edición, la plataforma, el género y el precio. El registro y el inicio de sesión permiten que cada cuenta gestione su propia lista de favoritos.

El frontend está hecho con React y Vite. El backend utiliza Node.js, Express y Mongoose para acceder a MongoDB Atlas.

## Datos y relaciones

El libro `proyecto5-videojuegos.xlsx` contiene 130 registros distribuidos en tres hojas:

| Hoja | Colección | Registros |
| --- | --- | ---: |
| Videojuegos | `videojuegos` | 50 |
| Clientes | `clientes` | 40 |
| Ventas | `ventas` | 40 |

Los títulos del catálogo corresponden a videojuegos reales. Los precios, clientes y ventas son datos de demostración. Cada venta utiliza `codigoCliente` y `codigoVideojuego` para identificar al cliente y al juego. Al importar los datos, la semilla busca ambos documentos y guarda sus `ObjectId` en la venta.

La colección `usuarios` contiene las cuentas que se registran en la aplicación y sus referencias a videojuegos favoritos. Los clientes ficticios del Excel forman parte de los datos de ventas.

Los tres CSV exportados desde el Excel están en `backend/data`. La semilla `backend/seeds/seed-videojuegos.js` los lee con `fs`, interpreta el separador `;` y carga primero los videojuegos y clientes, seguidos de las ventas.

## Ejecutar en local

### Backend

Desde la raíz del proyecto, abre una terminal y entra en `backend`.

```powershell
cd backend
```

Instala las dependencias.

```powershell
npm install
```

Crea un archivo `.env` dentro de `backend` con tu cadena de conexión a MongoDB Atlas y un secreto propio para firmar los tokens. Los valores de abajo son ejemplos que debes sustituir.

```dotenv
DB_URL="tu_cadena_de_conexion_a_mongodb"
JWT_SECRET="tu_secreto_para_firmar_tokens"
```

Importa los datos de ejemplo.

```powershell
node --env-file=.env .\seeds\seed-videojuegos.js
```

Arranca el backend y deja abierta esa terminal.

```powershell
node --env-file=.env index.js
```

El listado de la API está disponible en [localhost:3000/api/videojuegos](http://localhost:3000/api/videojuegos).

### Frontend

Abre otra terminal desde la raíz del proyecto y entra en `frontend`.

```powershell
cd frontend
```

Instala las dependencias.

```powershell
npm install
```

Arranca Vite.

```powershell
npm run dev
```

Abre en el navegador la dirección que Vite muestra junto a **Local**. Desde el catálogo puedes filtrar los juegos, abrir una ficha y, tras iniciar sesión, guardar o quitar favoritos.