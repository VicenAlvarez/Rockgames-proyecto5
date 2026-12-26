import { useContext, useEffect, useRef, useState } from "react";
import { CarritoContext } from "./CarritoContext.js";
import { SesionContext } from "./SesionContext.js";
import {
    obtenerVideojuegosCarrito,
    guardarVideojuegoCarrito,
    quitarVideojuegoCarrito,
} from "../services/videojuegosCarrito.js";

function ProveedorCarrito({ children }) {
    const { sesion, setSesion } = useContext(SesionContext);
    const token = sesion?.token;

    const [videojuegosCarrito, setVideojuegosCarrito] = useState(
        token ? null : []
    );
    const [errorCarrito, setErrorCarrito] = useState("");
    const [actualizandoCarrito, setActualizandoCarrito] = useState(false);
    const [intento, setIntento] = useState(0);

    const controladorRef = useRef(null);
    const actualizandoRef = useRef(false);

    useEffect(() => {
        if (!token) {
            return;
        }

        const controlador = new AbortController();
        const { signal } = controlador;
        controladorRef.current = controlador;

        async function cargarCarrito() {
            try {
                const datos = await obtenerVideojuegosCarrito(token, signal);

                if (!signal.aborted) {
                    setVideojuegosCarrito(datos);
                }
            } catch (error) {
                if (signal.aborted) {
                    return;
                }

                if (error.status === 401) {
                    setSesion((actual) =>
                        actual?.token === token ? null : actual
                    );
                    return;
                }

                setErrorCarrito(error.message);
            }
        }

        cargarCarrito();

        return () => controlador.abort();
    }, [token, setSesion, intento]);

    async function actualizarCarrito(videojuego, quitar) {
        const signal = controladorRef.current?.signal;

        if (
            !token ||
            !signal ||
            signal.aborted ||
            videojuegosCarrito === null ||
            actualizandoRef.current
        ) {
            return false;
        }

        const codigo = videojuego.codigoVideojuego;
        const yaGuardado = videojuegosCarrito.some(
            (juego) => juego.codigoVideojuego === codigo
        );

        if (!quitar && yaGuardado) {
            return true;
        }

        actualizandoRef.current = true;
        setActualizandoCarrito(true);
        setErrorCarrito("");

        try {
            if (quitar) {
                await quitarVideojuegoCarrito(codigo, token, signal);
            } else {
                await guardarVideojuegoCarrito(codigo, token, signal);
            }

            if (signal.aborted) {
                return false;
            }

            setVideojuegosCarrito((actuales) => {
                if (quitar) {
                    return actuales.filter(
                        (juego) => juego.codigoVideojuego !== codigo
                    );
                }

                const existe = actuales.some(
                    (juego) => juego.codigoVideojuego === codigo
                );

                return existe ? actuales : [...actuales, videojuego];
            });

            return true;
        } catch (error) {
            if (signal.aborted) {
                return false;
            }

            if (error.status === 401) {
                setSesion((actual) =>
                    actual?.token === token ? null : actual
                );
            } else {
                setErrorCarrito(error.message);
            }

            return false;
        } finally {
            actualizandoRef.current = false;

            if (!signal.aborted) {
                setActualizandoCarrito(false);
            }
        }
    }

    function anadirVideojuego(videojuego) {
        return actualizarCarrito(videojuego, false);
    }

    function quitarVideojuego(videojuego) {
        return actualizarCarrito(videojuego, true);
    }

    function reintentarCarrito() {
        if (!token || actualizandoRef.current) {
            return;
        }

        setErrorCarrito("");
        setVideojuegosCarrito(null);
        setIntento((actual) => actual + 1);
    }

    return (
        <CarritoContext.Provider
            value={{
                videojuegosCarrito,
                errorCarrito,
                actualizandoCarrito,
                anadirVideojuego,
                quitarVideojuego,
                reintentarCarrito,
            }}
        >
            {children}
        </CarritoContext.Provider>
    );
}

export default ProveedorCarrito;