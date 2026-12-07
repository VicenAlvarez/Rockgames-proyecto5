const rutaFavoritos = "/api/usuarios/favoritos/videojuegos";

async function solicitarFavoritos(url, metodo, token, signal) {
    const respuesta = await fetch(url, {
        method: metodo,
        headers: {
            Authorization: `Bearer ${token}`,
        },
        signal,
    });

    if (!respuesta.ok) {
        const datos = await respuesta.json().catch(() => null);
        const error = new Error(
            datos?.mensaje || "No se pudo completar la operación de favoritos."
        );
        error.status = respuesta.status;
        throw error;
    }

    return respuesta.json();
}

export function obtenerVideojuegosFavoritos(token, signal) {
    return solicitarFavoritos(rutaFavoritos, "GET", token, signal);
}

export function guardarVideojuegoFavorito(codigoVideojuego, token, signal) {
    const codigo = encodeURIComponent(codigoVideojuego);
    return solicitarFavoritos(`${rutaFavoritos}/${codigo}`, "PUT", token, signal);
}

export function quitarVideojuegoFavorito(codigoVideojuego, token, signal) {
    const codigo = encodeURIComponent(codigoVideojuego);
    return solicitarFavoritos(`${rutaFavoritos}/${codigo}`, "DELETE", token, signal);
}