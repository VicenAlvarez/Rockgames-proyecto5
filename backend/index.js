const express = require("express");
const mongoose = require("mongoose");
const { connectDB } = require("./config/db");
const rutasUsuarios = require("./routes/usuarios");
const rutasVideojuegos = require("./routes/videojuegos");

const app = express();
const puerto = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.json({ mensaje: "API de Rockgames en funcionamiento" });
});

app.use("/api/usuarios", rutasUsuarios);
app.use("/api/videojuegos", rutasVideojuegos);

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
        if (!process.env.JWT_SECRET?.trim()) {
            throw new Error("Falta configurar JWT_SECRET");
        }

        await connectDB();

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

iniciarServidor();