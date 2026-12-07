const mongoose = require("mongoose");

const clienteSchema = new mongoose.Schema({
  codigoCliente: { type: String, required: true, unique: true, trim: true },
  nombre: { type: String, required: true, trim: true },
  apellido: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
});

module.exports = mongoose.model("Cliente", clienteSchema, "clientes");