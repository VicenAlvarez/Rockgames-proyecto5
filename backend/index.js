const express = require("express");
const mongoose = require("mongoose");
const { connectDB } = require("./config/db");
const rutasUsuarios = require("./routes/usuarios");
const rutasVideojuegos = require("./routes/videojuegos");

const app = express();
const puerto = process.env.PORT || 3000;

let conexion;

const prepararAplicacion = async () => {
    if (!process.env.JWT_SECRET?.trim()) {
        throw new Error("Falta configurar JWT_SECRET");
    }

    if (!conexion) {
        conexion = connectDB().catch((error) => {
            conexion = null;
            throw error;
        });
    }

    await conexion;
};

app.use(express.json());

app.use(async (req, res, next) => {
    try {
        await prepararAplicacion();
        next();
    } catch (error) {
        console.error("No se pudo preparar la API:", error.message);
        res.status(503).json({
            mensaje: "El servicio no está disponible temporalmente.",
        });
    }
});

app.get("/", (req, res) => {
    res.json({ mensaje: "API de Rockgames en funcionamiento" });
});

app.use("/api/usuarios", rutasUsuarios);
app.use("/api/videojuegos", rutasVideojuegos);

app.use((req, res) => {
    res.status(404).json({
        mensaje: "Ruta no encontrada",
    });
});

app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    if (error.type === "entity.parse.failed") {
        return res.status(400).json({
            mensaje: "El cuerpo de la petición debe contener un JSON válido",
        });
    }

    if (error.type === "entity.too.large") {
        return res.status(413).json({
            mensaje: "La petición supera el tamaño permitido",
        });
    }

    console.error("Error inesperado en la API:", error.message);

    return res.status(500).json({
        mensaje: "Se ha producido un error interno en el servidor",
    });
});

const gestionarErrorArranque = async (error) => {
    console.error("No se pudo iniciar el servidor:", error.message);
    process.exitCode = 1;

    try {
        await mongoose.disconnect();
    } catch (errorConexion) {
        console.error(
            "No se pudo cerrar la conexión a MongoDB:",
            errorConexion.message
        );
    }
};

const iniciarServidor = async () => {
    try {
        await prepararAplicacion();

        const servidor = app.listen(puerto, (error) => {
            if (!error) {
                console.log(`Servidor iniciado en http://localhost:${puerto}`);
            }
        });

        servidor.on("error", gestionarErrorArranque);
    } catch (error) {
        await gestionarErrorArranque(error);
    }
};

if (require.main === module) {
    iniciarServidor();
}

module.exports = app;