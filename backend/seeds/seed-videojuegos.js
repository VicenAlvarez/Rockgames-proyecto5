const fs = require("node:fs/promises");
const path = require("node:path");
const mongoose = require("mongoose");
const { parse } = require("csv-parse/sync");

const Videojuego = require("../models/videojuego");
const Cliente = require("../models/cliente");
const Venta = require("../models/venta");

async function leerCsv(nombreArchivo) {
    const ruta = path.join(__dirname, "..", "data", nombreArchivo);
    const contenido = await fs.readFile(ruta, "utf8");

    return parse(contenido, {
        bom: true,
        columns: true,
        delimiter: ";",
        skip_empty_lines: true,
        trim: true,
    });
}

async function validarDatos(Modelo, datos, campos) {
    const documento = new Modelo(datos);

    try {
        await documento.validate(campos);
    } catch (error) {
        throw new Error(
            `Datos incorrectos en ${Modelo.modelName}: ${error.message}`
        );
    }
}

function comprobarCodigos(filas, campoCodigo) {
    const codigos = new Set();

    for (const fila of filas) {
        const codigo = fila[campoCodigo];

        if (!codigo) {
            throw new Error(`Falta un valor en la columna ${campoCodigo}.`);
        }

        if (codigos.has(codigo)) {
            throw new Error(`Código repetido en ${campoCodigo}: ${codigo}`);
        }

        codigos.add(codigo);
    }

    return codigos;
}

function leerFecha(texto, codigoVenta) {
    const partes = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(texto);

    if (!partes) {
        throw new Error(`Fecha incorrecta en ${codigoVenta}: ${texto}`);
    }

    const dia = Number(partes[1]);
    const mes = Number(partes[2]);
    const anio = Number(partes[3]);
    const fecha = new Date(Date.UTC(anio, mes - 1, dia));

    if (
        fecha.getUTCFullYear() !== anio ||
        fecha.getUTCMonth() !== mes - 1 ||
        fecha.getUTCDate() !== dia
    ) {
        throw new Error(`Fecha incorrecta en ${codigoVenta}: ${texto}`);
    }

    return fecha;
}

async function guardarPorCodigo(Modelo, campoCodigo, datos) {
    const filtro = { [campoCodigo]: datos[campoCodigo] };

    return Modelo.findOneAndUpdate(
        filtro,
        { $set: datos },
        {
            upsert: true,
            new: true,
            runValidators: true,
        }
    );
}

async function importarDatos() {
    const videojuegos = await leerCsv("videojuegos.csv");
    const clientes = await leerCsv("clientes.csv");
    const ventas = await leerCsv("ventas.csv");

    if (!videojuegos.length || !clientes.length || !ventas.length) {
        throw new Error("Los tres CSV deben contener registros.");
    }

    const total = videojuegos.length + clientes.length + ventas.length;

    if (total < 100) {
        throw new Error(
            `Hay ${total} registros. Se necesitan al menos 100 en conjunto.`
        );
    }

    const codigosVideojuego = comprobarCodigos(
        videojuegos,
        "codigoVideojuego"
    );
    const codigosCliente = comprobarCodigos(clientes, "codigoCliente");
    comprobarCodigos(ventas, "codigoVenta");

    for (const fila of videojuegos) {
        if (!fila.precio) {
            throw new Error(`Falta el precio en ${fila.codigoVideojuego}.`);
        }

        await validarDatos(Videojuego, fila);
    }

    for (const fila of clientes) {
        await validarDatos(Cliente, fila);
    }

    const ventasPreparadas = [];

    for (const fila of ventas) {
        if (!codigosCliente.has(fila.codigoCliente)) {
            throw new Error(
                `La venta ${fila.codigoVenta} tiene un cliente desconocido.`
            );
        }

        if (!codigosVideojuego.has(fila.codigoVideojuego)) {
            throw new Error(
                `La venta ${fila.codigoVenta} tiene un videojuego desconocido.`
            );
        }

        if (!fila.importe) {
            throw new Error(`Falta el importe en ${fila.codigoVenta}.`);
        }

        const venta = {
            ...fila,
            fecha: leerFecha(fila.fecha, fila.codigoVenta),
        };

        await validarDatos(Venta, venta, [
            "codigoVenta",
            "fecha",
            "importe",
        ]);

        ventasPreparadas.push(venta);
    }

    if (!process.env.DB_URL?.trim()) {
        throw new Error("Falta configurar DB_URL.");
    }

    await mongoose.connect(process.env.DB_URL);

    const idsVideojuego = new Map();
    const idsCliente = new Map();

    for (const fila of videojuegos) {
        const videojuego = await guardarPorCodigo(
            Videojuego,
            "codigoVideojuego",
            fila
        );

        idsVideojuego.set(videojuego.codigoVideojuego, videojuego._id);
    }

    for (const fila of clientes) {
        const cliente = await guardarPorCodigo(
            Cliente,
            "codigoCliente",
            fila
        );

        idsCliente.set(cliente.codigoCliente, cliente._id);
    }

    for (const fila of ventasPreparadas) {
        await guardarPorCodigo(Venta, "codigoVenta", {
            codigoVenta: fila.codigoVenta,
            cliente: idsCliente.get(fila.codigoCliente),
            videojuego: idsVideojuego.get(fila.codigoVideojuego),
            fecha: fila.fecha,
            importe: fila.importe,
        });
    }

    console.log(`Base de datos: ${mongoose.connection.name}`);
    console.log(`Videojuegos importados: ${videojuegos.length}`);
    console.log(`Clientes importados: ${clientes.length}`);
    console.log(`Ventas importadas: ${ventasPreparadas.length}`);
}

async function ejecutarSemilla() {
    try {
        await importarDatos();
    } catch (error) {
        console.error("Error al importar los CSV:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

ejecutarSemilla();