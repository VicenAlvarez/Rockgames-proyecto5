import { useContext, useEffect } from "react";
import { Link } from "react-router";
import { CarritoContext } from "../context/CarritoContext.js";
import ElementoCarrito from "../components/ElementoCarrito.jsx";
import FormularioPago from "../components/FormularioPago.jsx";
import "../components/BotonCarrito.css";
import "./Carrito.css";

function Carrito() {
    const {
        videojuegosCarrito,
        errorCarrito,
        actualizandoCarrito,
        reintentarCarrito,
    } = useContext(CarritoContext);

    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant",
        });
    }, []);

    const videojuegos = videojuegosCarrito ?? [];

    const totalCentimos = videojuegos.reduce(
        (total, videojuego) =>
            total + Math.round(videojuego.precio * 100),
        0
    );

    const total = totalCentimos / 100;

    return (
        <div className="carrito">
            <div className="carrito__cabecera">
                <h1>Mi carrito</h1>

                <p>
                    <Link to="/">Volver al catálogo</Link>
                </p>
            </div>

            {errorCarrito && (
                <div role="alert">
                    <p>{errorCarrito}</p>

                    <button
                        className="boton-carrito"
                        type="button"
                        disabled={actualizandoCarrito}
                        onClick={reintentarCarrito}
                    >
                        Reintentar
                    </button>
                </div>
            )}

            {videojuegosCarrito === null && !errorCarrito && (
                <p role="status">Cargando carrito…</p>
            )}

            {videojuegosCarrito !== null && videojuegos.length === 0 && (
                <p>Todavía no tienes videojuegos en el carrito.</p>
            )}

            {videojuegos.length > 0 && (
                <div className="carrito__distribucion">
                    <section
                        className="carrito__productos"
                        aria-label="Videojuegos del carrito"
                    >
                        <p
                            className="carrito__contador"
                            role="status"
                        >
                            {videojuegos.length === 1
                                ? "1 videojuego"
                                : `${videojuegos.length} videojuegos`}
                        </p>

                        <ul
                            className="carrito__lista"
                            aria-busy={actualizandoCarrito}
                        >
                            {videojuegos.map((videojuego) => (
                                <li key={videojuego.codigoVideojuego}>
                                    <ElementoCarrito
                                        videojuego={videojuego}
                                    />
                                </li>
                            ))}
                        </ul>
                    </section>

                    <FormularioPago total={total} />
                </div>
            )}
        </div>
    );
}

export default Carrito;