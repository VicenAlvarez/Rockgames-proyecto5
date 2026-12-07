import { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import TarjetaVideojuego from "../components/TarjetaVideojuego.jsx";
import { SesionContext } from "../context/SesionContext.js";
import { obtenerVideojuegosFavoritos } from "../services/videojuegosFavoritos.js";

function Favoritos() {
    const { sesion, setSesion } = useContext(SesionContext);
    const token = sesion.token;
    const [videojuegos, setVideojuegos] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const controlador = new AbortController();
        const { signal } = controlador;

        async function cargarFavoritos() {
            try {
                const datos = await obtenerVideojuegosFavoritos(token, signal);

                if (!signal.aborted) {
                    setVideojuegos(datos);
                }
            } catch (error) {
                if (signal.aborted) {
                    return;
                }

                if (error.status === 401) {
                    setSesion(null);
                    return;
                }

                setError(error.message);
            }
        }

        cargarFavoritos();

        return () => controlador.abort();
    }, [token, setSesion]);

    return (
        <>
            <h1>Mis favoritos</h1>
            <p><Link to="/">Volver al catálogo</Link></p>

            {error && <p role="alert">{error}</p>}
            {!error && videojuegos === null && <p role="status">Cargando favoritos…</p>}
            {videojuegos?.length === 0 && <p>Todavía no tienes videojuegos guardados.</p>}

            {videojuegos?.length > 0 && (
                <ul className="lista-videojuegos">
                    {videojuegos.map((videojuego) => (
                        <li key={videojuego.codigoVideojuego}>
                            <TarjetaVideojuego videojuego={videojuego} />
                        </li>
                    ))}
                </ul>
            )}
        </>
    );
}

export default Favoritos;