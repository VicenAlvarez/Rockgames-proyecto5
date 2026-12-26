const rutaCarrito = "/api/usuarios/carrito/videojuegos";

async function solicitarCarrito(url, metodo, token, signal) {
    let respuesta;

    try {
        respuesta = await fetch(url, {
            method: metodo,
            headers: {
                Authorization: `Bearer ${token}`,
            },
            signal,
        });
    } catch (error) {
        if (signal?.aborted) {
            throw error;
        }

        throw new Error(
            "No se pudo conectar con el servidor. Comprueba tu conexión e inténtalo de nuevo."
        );
    }

    if (!respuesta.ok) {
        const datos = await respuesta.json().catch(() => null);
        const error = new Error(
            datos?.mensaje || "No se pudo completar la operación del carrito."
        );

        error.status = respuesta.status;
        throw error;
    }

    return respuesta.json();
}

export function obtenerVideojuegosCarrito(token, signal) {
    return solicitarCarrito(
        rutaCarrito,
        "GET",
        token,
        signal
    );
}

export function guardarVideojuegoCarrito(codigoVideojuego, token, signal) {
    const codigo = encodeURIComponent(codigoVideojuego);

    return solicitarCarrito(
        `${rutaCarrito}/${codigo}`,
        "PUT",
        token,
        signal
    );
}

export function quitarVideojuegoCarrito(codigoVideojuego, token, signal) {
    const codigo = encodeURIComponent(codigoVideojuego);

    return solicitarCarrito(
        `${rutaCarrito}/${codigo}`,
        "DELETE",
        token,
        signal
    );
}