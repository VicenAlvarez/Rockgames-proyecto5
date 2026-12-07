const Videojuego = require("../models/videojuego");
const Usuario = require("../models/usuario");

async function listarVideojuegosFavoritos(req, res) {
    try {
        const usuario = await Usuario.findById(req.usuarioId)
            .select("videojuegosFavoritos")
            .populate({ path: "videojuegosFavoritos", model: Videojuego });

        if (!usuario) {
            return res.status(401).json({ mensaje: "La cuenta ya no existe" });
        }

        return res.json(usuario.videojuegosFavoritos ?? []);
    } catch (error) {
        console.error("Error al consultar los videojuegos favoritos:", error.message);
        return res.status(500).json({
            mensaje: "No se pudieron consultar los videojuegos favoritos",
        });
    }
}

async function guardarVideojuegoFavorito(req, res) {
    try {
        const { codigoVideojuego } = req.params;
        const videojuego = await Videojuego.findOne({ codigoVideojuego }).select("_id");

        if (!videojuego) {
            return res.status(404).json({ mensaje: "Videojuego no encontrado" });
        }

        const resultado = await Usuario.updateOne(
            { _id: req.usuarioId },
            { $addToSet: { videojuegosFavoritos: videojuego._id } }
        );

        if (resultado.matchedCount === 0) {
            return res.status(401).json({ mensaje: "La cuenta ya no existe" });
        }

        return res.json({ mensaje: "Videojuego guardado en favoritos" });
    } catch (error) {
        console.error("Error al guardar el videojuego favorito:", error.message);
        return res.status(500).json({
            mensaje: "No se pudo guardar el videojuego en favoritos",
        });
    }
}

async function quitarVideojuegoFavorito(req, res) {
    try {
        const { codigoVideojuego } = req.params;
        const videojuego = await Videojuego.findOne({ codigoVideojuego }).select("_id");

        if (!videojuego) {
            return res.status(404).json({ mensaje: "Videojuego no encontrado" });
        }

        const resultado = await Usuario.updateOne(
            { _id: req.usuarioId },
            { $pull: { videojuegosFavoritos: videojuego._id } }
        );

        if (resultado.matchedCount === 0) {
            return res.status(401).json({ mensaje: "La cuenta ya no existe" });
        }

        return res.json({ mensaje: "Videojuego quitado de favoritos" });
    } catch (error) {
        console.error("Error al quitar el videojuego favorito:", error.message);
        return res.status(500).json({
            mensaje: "No se pudo quitar el videojuego de favoritos",
        });
    }
}

module.exports = {
    listarVideojuegosFavoritos,
    guardarVideojuegoFavorito,
    quitarVideojuegoFavorito,
};