const mongoose = require("mongoose");

const connectDB = async () => {
    const url = process.env.DB_URL?.trim();

    if (!url) {
        throw new Error("Falta configurar la variable de entorno DB_URL");
    }

    await mongoose.connect(url, {
        autoCreate: false,
        autoIndex: false,
    });

    console.log("Conectado con éxito a MongoDB");
};

module.exports = { connectDB };