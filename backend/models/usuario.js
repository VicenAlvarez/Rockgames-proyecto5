const mongoose = require("mongoose");

const usuarioSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    passwordHash: {
        type: String,
        required: true,
        select: false,
    },
    videojuegosFavoritos: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Videojuego",
        },
    ],
    videojuegosCarrito: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Videojuego",
        },
    ],
});

module.exports = mongoose.model("Usuario", usuarioSchema, "usuarios");