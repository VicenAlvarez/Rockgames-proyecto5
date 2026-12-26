import { useContext, useState } from "react";
import { Link } from "react-router";
import { CarritoContext } from "../context/CarritoContext.js";
import { imagenesVideojuegos } from "../data/imagenesVideojuegos.js";
import "./TarjetaVideojuego.css";

const formatoPrecio = new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
});

const imagenAlternativa = "/imagen-no-disponible.svg";

function ElementoCarrito({ videojuego }) {
    const {
        actualizandoCarrito,
        quitarVideojuego,
    } = useContext(CarritoContext);

    const [logoNoDisponible, setLogoNoDisponible] = useState(false);
    const [quitando, setQuitando] = useState(false);

    const codigo = encodeURIComponent(videojuego.codigoVideojuego);
    const imagenes = imagenesVideojuegos[videojuego.codigoVideojuego];
    const mostrarAlternativa = !imagenes?.logo || logoNoDisponible;

    async function pulsarQuitar() {
        if (actualizandoCarrito || quitando) {
            return;
        }

        setQuitando(true);

        try {
            await quitarVideojuego(videojuego);
        } finally {
            setQuitando(false);
        }
    }

    return (
        <article className="carrito__videojuego">
            <Link
                className="carrito__enlace"
                to={`/videojuegos/${codigo}`}
            >
                <div
                    className="tarjeta-videojuego__portada carrito__logo"
                    data-codigo={
                        mostrarAlternativa
                            ? undefined
                            : videojuego.codigoVideojuego
                    }
                    aria-hidden="true"
                >
                    <img
                        className={
                            !mostrarAlternativa && imagenes?.logoBlanco
                                ? "tarjeta-videojuego__logo-blanco"
                                : undefined
                        }
                        src={
                            mostrarAlternativa
                                ? imagenAlternativa
                                : imagenes.logo
                        }
                        alt=""
                        loading="lazy"
                        onError={() => {
                            if (!mostrarAlternativa) {
                                setLogoNoDisponible(true);
                            }
                        }}
                    />
                </div>

                <div className="carrito__informacion">
                    <h2>{videojuego.titulo}</h2>
                    <p>{videojuego.plataforma}</p>
                </div>
            </Link>

            <div className="carrito__acciones">
                <p className="carrito__precio">
                    {formatoPrecio.format(videojuego.precio)}
                </p>

                <button
                    className="carrito__quitar"
                    type="button"
                    disabled={actualizandoCarrito || quitando}
                    aria-label={`Quitar ${videojuego.titulo} del carrito`}
                    onClick={pulsarQuitar}
                >
                    {quitando ? "Quitando…" : "Quitar"}
                </button>
            </div>
        </article>
    );
}

export default ElementoCarrito;