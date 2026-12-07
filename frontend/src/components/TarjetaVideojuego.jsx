import { useState } from "react";
import { Link } from "react-router";
import { imagenesVideojuegos } from "../data/imagenesVideojuegos.js";
import "./TarjetaVideojuego.css";

const formatoPrecio = new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
});

function TarjetaVideojuego({ videojuego }) {
    const [logoNoDisponible, setLogoNoDisponible] = useState(false);
    const codigo = encodeURIComponent(videojuego.codigoVideojuego);
    const imagenes = imagenesVideojuegos[videojuego.codigoVideojuego];

    return (
        <article className="tarjeta-videojuego">
            <Link className="tarjeta-videojuego__enlace" to={`/videojuegos/${codigo}`}>
                <div
                    className="tarjeta-videojuego__portada"
                    data-codigo={videojuego.codigoVideojuego}
                    aria-hidden="true"
                >
                    {imagenes?.logo && !logoNoDisponible && (
                        <img
                            className={imagenes.logoBlanco ? "tarjeta-videojuego__logo-blanco" : undefined}
                            src={imagenes.logo}
                            alt=""
                            loading="lazy"
                            onError={() => setLogoNoDisponible(true)}
                        />
                    )}
                </div>

                <div className="tarjeta-videojuego__informacion">
                    <h2>{videojuego.titulo}</h2>
                    <p className="tarjeta-videojuego__precio">
                        {formatoPrecio.format(videojuego.precio)}
                    </p>
                </div>
            </Link>
        </article>
    );
}

export default TarjetaVideojuego;