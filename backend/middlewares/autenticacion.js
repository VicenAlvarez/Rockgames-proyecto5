const jwt = require("jsonwebtoken");

const comprobarToken = (req, res, next) => {
    const autorizacion = req.get("Authorization");
    const [tipo, token] = (autorizacion || "").split(" ");

    if (tipo !== "Bearer" || !token) {
        return res.status(401).json({ mensaje: "Debes iniciar sesión" });
    }

    try {
        const datos = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ["HS256"],
        });

        if (
            typeof datos.usuarioId !== "string" ||
            !/^[a-fA-F0-9]{24}$/.test(datos.usuarioId)
        ) {
            return res.status(401).json({
                mensaje: "El token no es válido o ha caducado",
            });
        }

        req.usuarioId = datos.usuarioId;
    } catch {
        return res.status(401).json({
            mensaje: "El token no es válido o ha caducado",
        });
    }

    next();
};

module.exports = { comprobarToken };