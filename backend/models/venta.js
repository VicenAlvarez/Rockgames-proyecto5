const mongoose = require("mongoose");

const ventaSchema = new mongoose.Schema({
  codigoVenta: { type: String, required: true, unique: true, trim: true },
  cliente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Cliente",
    required: true,
  },
  videojuego: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Videojuego",
    required: true,
  },
  fecha: { type: Date, required: true },
  importe: { type: Number, required: true, min: 0 },
});

module.exports = mongoose.model("Venta", ventaSchema, "ventas");