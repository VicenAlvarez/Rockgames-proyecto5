const express = require("express");
const { registrarUsuario, iniciarSesion } = require("../controllers/usuarios");
const {
    listarVideojuegosFavoritos,
    guardarVideojuegoFavorito,
    quitarVideojuegoFavorito,
} = require("../controllers/videojuegosFavoritos");
const { comprobarToken } = require("../middlewares/autenticacion");

const router = express.Router();

router.post("/registro", registrarUsuario);
router.post("/login", iniciarSesion);

router.get("/favoritos/videojuegos", comprobarToken, listarVideojuegosFavoritos);
router.put(
    "/favoritos/videojuegos/:codigoVideojuego",
    comprobarToken,
    guardarVideojuegoFavorito
);
router.delete(
    "/favoritos/videojuegos/:codigoVideojuego",
    comprobarToken,
    quitarVideojuegoFavorito
);

module.exports = router;