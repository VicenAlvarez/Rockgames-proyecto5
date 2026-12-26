import { useContext, useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router";
import BotonCarrito from "../components/BotonCarrito.jsx";
import { SesionContext } from "../context/SesionContext.js";
import { imagenesVideojuegos } from "../data/imagenesVideojuegos.js";
import { obtenerVideojuego } from "../services/videojuegos.js";
import {
    guardarVideojuegoFavorito,
    obtenerVideojuegosFavoritos,
    quitarVideojuegoFavorito,
} from "../services/videojuegosFavoritos.js";
import "./FichaVideojuego.css";

const formatoPrecio = new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
});

const imagenAlternativa = "/imagen-no-disponible.svg";

function FichaVideojuego() {
    const { codigoVideojuego } = useParams();
    const ubicacion = useLocation();
    const rutaRecibida = ubicacion.state?.rutaCatalogo;

    const rutaCatalogo =
        typeof rutaRecibida === "string" &&
        (rutaRecibida === "/" || rutaRecibida.startsWith("/?"))
            ? rutaRecibida
            : "/";

    return (
        <DetalleVideojuego
            key={codigoVideojuego}
            codigo={codigoVideojuego}
            rutaCatalogo={rutaCatalogo}
        />
    );
}

function DetalleVideojuego({ codigo, rutaCatalogo }) {
    const { sesion, setSesion } = useContext(SesionContext);
    const [videojuego, setVideojuego] = useState(null);
    const [error, setError] = useState("");
    const [caratulaNoDisponible, setCaratulaNoDisponible] = useState(false);

    const caratula = imagenesVideojuegos[codigo]?.caratula;
    const mostrarAlternativa = !caratula || caratulaNoDisponible;

    useEffect(() => {
        const controlador = new AbortController();
        const { signal } = controlador;

        async function cargarVideojuego() {
            try {
                const datos = await obtenerVideojuego(codigo, signal);

                if (!signal.aborted) {
                    setVideojuego(datos);
                }
            } catch (error) {
                if (!signal.aborted) {
                    setError(error.message);
                }
            }
        }

        cargarVideojuego();

        return () => controlador.abort();
    }, [codigo]);

    return (
        <>
            <Link to={rutaCatalogo}>Volver al catálogo</Link>

            {error && <p role="alert">{error}</p>}

            {!videojuego && !error && (
                <p role="status">Cargando videojuego…</p>
            )}

            {videojuego && (
                <article className="ficha-videojuego">
                    <h1>{videojuego.titulo}</h1>

                    <img
                        className="ficha-videojuego__caratula"
                        src={
                            mostrarAlternativa
                                ? imagenAlternativa
                                : caratula
                        }
                        alt={
                            mostrarAlternativa
                                ? `Carátula no disponible de ${videojuego.titulo}`
                                : `Carátula de ${videojuego.titulo}, edición ${videojuego.edicion}`
                        }
                        onError={() => {
                            if (!mostrarAlternativa) {
                                setCaratulaNoDisponible(true);
                            }
                        }}
                    />

                    <p className="ficha-videojuego__descripcion">
                        {videojuego.descripcion}
                    </p>

                    <dl className="ficha-videojuego__datos">
                        <div>
                            <dt>Edición</dt>
                            <dd>{videojuego.edicion}</dd>
                        </div>
                        <div>
                            <dt>Plataforma</dt>
                            <dd>{videojuego.plataforma}</dd>
                        </div>
                        <div>
                            <dt>Género</dt>
                            <dd>{videojuego.genero}</dd>
                        </div>
                        <div>
                            <dt>Precio</dt>
                            <dd className="ficha-videojuego__precio">
                                {formatoPrecio.format(videojuego.precio)}
                            </dd>
                        </div>
                    </dl>

                    <div className="ficha-videojuego__acciones">
                        <BotonCarrito videojuego={videojuego} />

                        {sesion ? (
                            <BotonFavorito
                                key={sesion.token}
                                codigo={videojuego.codigoVideojuego}
                                token={sesion.token}
                                setSesion={setSesion}
                            />
                        ) : (
                            <p>
                                <Link to="/login">
                                    Iniciar sesión para guardar en favoritos
                                </Link>
                            </p>
                        )}
                    </div>
                </article>
            )}
        </>
    );
}

function BotonFavorito({ codigo, token, setSesion }) {
    const [guardado, setGuardado] = useState(null);
    const [actualizando, setActualizando] = useState(false);
    const [error, setError] = useState("");
    const [intento, setIntento] = useState(0);

    useEffect(() => {
        const controlador = new AbortController();
        const { signal } = controlador;

        async function consultarFavorito() {
            try {
                const favoritos = await obtenerVideojuegosFavoritos(
                    token,
                    signal
                );

                if (!signal.aborted) {
                    setGuardado(
                        favoritos.some(
                            (juego) => juego.codigoVideojuego === codigo
                        )
                    );
                }
            } catch (error) {
                if (signal.aborted) {
                    return;
                }

                if (error.status === 401) {
                    setSesion((actual) =>
                        actual?.token === token ? null : actual
                    );
                } else {
                    setError(error.message);
                }
            }
        }

        consultarFavorito();

        return () => controlador.abort();
    }, [codigo, token, setSesion, intento]);

    async function cambiarFavorito() {
        setActualizando(true);
        setError("");

        try {
            if (guardado) {
                await quitarVideojuegoFavorito(codigo, token);
            } else {
                await guardarVideojuegoFavorito(codigo, token);
            }

            setGuardado(!guardado);
        } catch (error) {
            if (error.status === 401) {
                setSesion((actual) =>
                    actual?.token === token ? null : actual
                );
            } else {
                setError(error.message);
            }
        } finally {
            setActualizando(false);
        }
    }

    return (
        <>
            {guardado === null && !error && (
                <p role="status">Consultando favoritos…</p>
            )}

            {guardado !== null && (
                <button
                    className="ficha-videojuego__boton"
                    type="button"
                    disabled={actualizando}
                    onClick={cambiarFavorito}
                >
                    {guardado ? "Quitar de favoritos" : "Guardar en favoritos"}
                </button>
            )}

            {guardado === null && error && (
                <button
                    className="ficha-videojuego__boton"
                    type="button"
                    onClick={() => {
                        setError("");
                        setIntento((actual) => actual + 1);
                    }}
                >
                    Reintentar
                </button>
            )}

            {actualizando && (
                <p role="status">Actualizando favoritos…</p>
            )}

            {error && <p role="alert">{error}</p>}
        </>
    );
}

export default FichaVideojuego;