import { useContext, useState } from "react";
import { useNavigate } from "react-router";
import { CarritoContext } from "../context/CarritoContext.js";
import { SesionContext } from "../context/SesionContext.js";
import IconoCarrito from "./IconoCarrito.jsx";
import "./BotonCarrito.css";

function BotonCarrito({ videojuego }) {
    const { sesion } = useContext(SesionContext);
    const {
        videojuegosCarrito,
        actualizandoCarrito,
        anadirVideojuego,
    } = useContext(CarritoContext);

    const navegar = useNavigate();
    const [enviando, setEnviando] = useState(false);

    const guardado = Boolean(
        sesion &&
        videojuegosCarrito?.some(
            (juego) =>
                juego.codigoVideojuego === videojuego.codigoVideojuego
        )
    );

    const deshabilitado = Boolean(
        sesion &&
        (
            guardado ||
            videojuegosCarrito === null ||
            actualizandoCarrito
        )
    );

    async function pulsarBoton() {
        if (!sesion) {
            navegar("/login");
            return;
        }

        if (deshabilitado || enviando) {
            return;
        }

        setEnviando(true);

        try {
            await anadirVideojuego(videojuego);
        } finally {
            setEnviando(false);
        }
    }

    const texto = enviando
        ? "Añadiendo…"
        : guardado
            ? "Añadido"
            : "Añadir";

    return (
        <button
            className="boton-carrito"
            type="button"
            disabled={deshabilitado || enviando}
            aria-label={
                guardado
                    ? `${videojuego.titulo} ya está en el carrito`
                    : `Añadir ${videojuego.titulo} al carrito`
            }
            onClick={pulsarBoton}
        >
            <IconoCarrito />
            <span>{texto}</span>
        </button>
    );
}

export default BotonCarrito;