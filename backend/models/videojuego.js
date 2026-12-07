const mongoose = require("mongoose");

const videojuegoSchema = new mongoose.Schema({
  codigoVideojuego: { type: String, required: true, unique: true, trim: true },
  titulo: { type: String, required: true, trim: true },
  edicion: { type: String, required: true, trim: true },
  plataforma: { type: String, required: true, trim: true },
  genero: { type: String, required: true, trim: true },
  precio: { type: Number, required: true, min: 0 },
  descripcion: { type: String, required: true, trim: true },
});

module.exports = mongoose.model("Videojuego", videojuegoSchema, "videojuegos");