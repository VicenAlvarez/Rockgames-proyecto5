const Videojuego = require("../models/videojuego");

async function listarVideojuegos(req, res) {
  try {
    const videojuegos = await Videojuego.find().sort({ codigoVideojuego: 1 });
    return res.status(200).json(videojuegos);
  } catch (error) {
    console.error("Error al listar los videojuegos:", error.message);
    return res.status(500).json({
      mensaje: "No se pudo obtener el listado de videojuegos.",
    });
  }
}

async function obtenerVideojuego(req, res) {
  try {
    const { codigoVideojuego } = req.params;
    const videojuego = await Videojuego.findOne({ codigoVideojuego });

    if (!videojuego) {
      return res.status(404).json({ mensaje: "Videojuego no encontrado." });
    }

    return res.status(200).json(videojuego);
  } catch (error) {
    console.error("Error al obtener el videojuego:", error.message);
    return res.status(500).json({
      mensaje: "No se pudo obtener la ficha del videojuego.",
    });
  }
}

module.exports = { listarVideojuegos, obtenerVideojuego };