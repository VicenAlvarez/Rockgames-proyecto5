const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Usuario = require("../models/usuario");

const registrarUsuario = async (req, res) => {
    const { email, password } = req.body ?? {};

    if (typeof email !== "string" || typeof password !== "string") {
        return res.status(400).json({ mensaje: "Introduce un correo y una contraseña" });
    }

    const correo = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
        return res.status(400).json({ mensaje: "Introduce un correo válido" });
    }

    if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
        return res.status(400).json({
            mensaje: "La contraseña debe tener al menos 8 caracteres y ocupar como máximo 72 bytes",
        });
    }

    try {
        const passwordHash = await bcrypt.hash(password, 10);
        const usuario = await Usuario.create({ email: correo, passwordHash });

        return res.status(201).json({ email: usuario.email });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ mensaje: "Ese correo ya está registrado" });
        }

        console.error("Error al registrar el usuario:", error.message);
        return res.status(500).json({ mensaje: "No se pudo registrar el usuario" });
    }
};

const iniciarSesion = async (req, res) => {
    const { email, password } = req.body ?? {};

    if (
        typeof email !== "string" ||
        !email.trim() ||
        typeof password !== "string" ||
        !password ||
        Buffer.byteLength(password, "utf8") > 72
    ) {
        return res.status(400).json({ mensaje: "Introduce un correo y una contraseña válidos" });
    }

    try {
        const correo = email.trim().toLowerCase();
        const usuario = await Usuario.findOne({ email: correo }).select("+passwordHash");

        if (!usuario || !(await bcrypt.compare(password, usuario.passwordHash))) {
            return res.status(401).json({ mensaje: "Correo o contraseña incorrectos" });
        }

        const token = jwt.sign(
            { usuarioId: usuario._id.toString() },
            process.env.JWT_SECRET,
            { algorithm: "HS256", expiresIn: "1h" }
        );

        return res.json({ email: usuario.email, token });
    } catch (error) {
        console.error("Error al iniciar sesión:", error.message);
        return res.status(500).json({ mensaje: "No se pudo iniciar sesión" });
    }
};

module.exports = { registrarUsuario, iniciarSesion };