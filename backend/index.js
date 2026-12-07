const express = require("express");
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

const iniciarServidor = async () => {
    try {
        if (!process.env.JWT_SECRET?.trim()) {
            throw new Error("Falta configurar JWT_SECRET");
        }

        await connectDB();

        app.listen(puerto, () => {
            console.log(`Servidor iniciado en http://localhost:${puerto}`);
        });
    } catch (error) {
        console.error("No se pudo iniciar el servidor:", error.message);
        process.exitCode = 1;
    }
};

iniciarServidor();