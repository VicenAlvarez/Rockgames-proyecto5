export async function obtenerVideojuegos(signal) {
    const respuesta = await fetch("/api/videojuegos", { signal });

    if (!respuesta.ok) {
        throw new Error("No se pudieron cargar los videojuegos.");
    }

    return respuesta.json();
}

export async function obtenerVideojuego(codigoVideojuego, signal) {
    const codigo = encodeURIComponent(codigoVideojuego);
    const respuesta = await fetch(`/api/videojuegos/${codigo}`, { signal });

    if (respuesta.status === 404) {
        throw new Error("Videojuego no encontrado.");
    }

    if (!respuesta.ok) {
        throw new Error("No se pudo cargar la ficha del videojuego.");
    }

    return respuesta.json();
}