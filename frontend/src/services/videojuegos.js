async function solicitarVideojuegos(url, signal) {
    try {
        return await fetch(url, { signal });
    } catch (error) {
        if (signal?.aborted) {
            throw error;
        }

        throw new Error(
            "No se pudo conectar con el servidor. Comprueba tu conexión e inténtalo de nuevo."
        );
    }
}

export async function obtenerVideojuegos(signal) {
    const respuesta = await solicitarVideojuegos("/api/videojuegos", signal);

    if (!respuesta.ok) {
        throw new Error("No se pudieron cargar los videojuegos.");
    }

    return respuesta.json();
}

export async function obtenerVideojuego(codigoVideojuego, signal) {
    const codigo = encodeURIComponent(codigoVideojuego);
    const respuesta = await solicitarVideojuegos(
        `/api/videojuegos/${codigo}`,
        signal
    );

    if (respuesta.status === 404) {
        throw new Error("Videojuego no encontrado.");
    }

    if (!respuesta.ok) {
        throw new Error("No se pudo cargar la ficha del videojuego.");
    }

    return respuesta.json();
}