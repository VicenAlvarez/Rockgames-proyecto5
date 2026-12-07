const mongoose = require("mongoose");

const connectDB = async () => {
    if (!process.env.DB_URL) {
        throw new Error("Falta configurar DB_URL en el archivo .env");
    }

    await mongoose.connect(process.env.DB_URL);
    console.log("Conectado con éxito a MongoDB");
};

module.exports = { connectDB };