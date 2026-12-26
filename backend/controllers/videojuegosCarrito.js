const Videojuego = require("../models/videojuego");
const Usuario = require("../models/usuario");

async function listarVideojuegosCarrito(req, res) {
    try {
        const usuario = await Usuario.findById(req.usuarioId)
            .select("videojuegosCarrito")
            .populate({
                path: "videojuegosCarrito",
                model: Videojuego,
            });

        if (!usuario) {
            return res.status(401).json({
                mensaje: "La cuenta ya no existe",
            });
        }

        return res.json(usuario.videojuegosCarrito ?? []);
    } catch (error) {
        console.error(
            "Error al consultar el carrito:",
            error.message
        );

        return res.status(500).json({
            mensaje: "No se pudo consultar el carrito",
        });
    }
}

async function guardarVideojuegoCarrito(req, res) {
    try {
        const { codigoVideojuego } = req.params;
        const videojuego = await Videojuego.findOne({
            codigoVideojuego,
        }).select("_id");

        if (!videojuego) {
            return res.status(404).json({
                mensaje: "Videojuego no encontrado",
            });
        }

        const resultado = await Usuario.updateOne(
            { _id: req.usuarioId },
            {
                $addToSet: {
                    videojuegosCarrito: videojuego._id,
                },
            }
        );

        if (resultado.matchedCount === 0) {
            return res.status(401).json({
                mensaje: "La cuenta ya no existe",
            });
        }

        return res.json({
            mensaje: "Videojuego añadido al carrito",
        });
    } catch (error) {
        console.error(
            "Error al añadir el videojuego al carrito:",
            error.message
        );

        return res.status(500).json({
            mensaje: "No se pudo añadir el videojuego al carrito",
        });
    }
}

async function quitarVideojuegoCarrito(req, res) {
    try {
        const { codigoVideojuego } = req.params;
        const videojuego = await Videojuego.findOne({
            codigoVideojuego,
        }).select("_id");

        if (!videojuego) {
            return res.status(404).json({
                mensaje: "Videojuego no encontrado",
            });
        }

        const resultado = await Usuario.updateOne(
            { _id: req.usuarioId },
            {
                $pull: {
                    videojuegosCarrito: videojuego._id,
                },
            }
        );

        if (resultado.matchedCount === 0) {
            return res.status(401).json({
                mensaje: "La cuenta ya no existe",
            });
        }

        return res.json({
            mensaje: "Videojuego quitado del carrito",
        });
    } catch (error) {
        console.error(
            "Error al quitar el videojuego del carrito:",
            error.message
        );

        return res.status(500).json({
            mensaje: "No se pudo quitar el videojuego del carrito",
        });
    }
}

module.exports = {
    listarVideojuegosCarrito,
    guardarVideojuegoCarrito,
    quitarVideojuegoCarrito,
};