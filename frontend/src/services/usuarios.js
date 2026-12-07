async function enviarDatosUsuario(ruta, email, password, mensajeError) {
    const respuesta = await fetch(`/api/usuarios/${ruta}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
    });

    if (!respuesta.ok) {
        const datos = await respuesta.json().catch(() => null);
        throw new Error(datos?.mensaje || mensajeError);
    }

    return respuesta.json();
}

export function registrarUsuario(email, password) {
    return enviarDatosUsuario(
        "registro",
        email,
        password,
        "No se pudo crear la cuenta."
    );
}

export function iniciarSesion(email, password) {
    return enviarDatosUsuario(
        "login",
        email,
        password,
        "No se pudo iniciar sesión."
    );
}