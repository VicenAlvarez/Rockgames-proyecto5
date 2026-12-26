import { useState } from "react";
import { Link } from "react-router";
import { imagenesVideojuegos } from "../data/imagenesVideojuegos.js";
import BotonCarrito from "./BotonCarrito.jsx";
import "./TarjetaVideojuego.css";

const formatoPrecio = new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
});

const imagenAlternativa = "/imagen-no-disponible.svg";

function TarjetaVideojuego({ videojuego, rutaCatalogo = "/" }) {
    const [logoNoDisponible, setLogoNoDisponible] = useState(false);
    const codigo = encodeURIComponent(videojuego.codigoVideojuego);
    const imagenes = imagenesVideojuegos[videojuego.codigoVideojuego];
    const mostrarAlternativa = !imagenes?.logo || logoNoDisponible;

    return (
        <article className="tarjeta-videojuego">
            <Link
                className="tarjeta-videojuego__enlace"
                to={`/videojuegos/${codigo}`}
                state={{ rutaCatalogo }}
            >
                <div
                    className="tarjeta-videojuego__portada"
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

                <div className="tarjeta-videojuego__informacion">
                    <h2>{videojuego.titulo}</h2>
                </div>
            </Link>

            <div className="tarjeta-videojuego__acciones">
                <p className="tarjeta-videojuego__precio">
                    {formatoPrecio.format(videojuego.precio)}
                </p>

                <BotonCarrito videojuego={videojuego} />
            </div>
        </article>
    );
}

export default TarjetaVideojuego;