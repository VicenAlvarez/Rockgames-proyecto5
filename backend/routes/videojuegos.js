const express = require("express");
const {
  listarVideojuegos,
  obtenerVideojuego,
} = require("../controllers/videojuegos");

const router = express.Router();

router.get("/", listarVideojuegos);
router.get("/:codigoVideojuego", obtenerVideojuego);

module.exports = router;