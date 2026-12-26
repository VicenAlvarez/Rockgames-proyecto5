import { useContext } from "react";
import { Link } from "react-router";
import { SesionContext } from "../context/SesionContext.js";
import CorreoUsuario from "./CorreoUsuario.jsx";
import IconoCarrito from "./IconoCarrito.jsx";

function Cabecera({ alVolverAlInicio, ocultarCarrito = false }) {
    const { sesion, setSesion } = useContext(SesionContext);
    const mostrarCarrito = Boolean(sesion) && !ocultarCarrito;

    const claseCabecera = sesion
        ? mostrarCarrito
            ? "cabecera cabecera--con-sesion cabecera--con-carrito"
            : "cabecera cabecera--con-sesion"
        : "cabecera";

    return (
        <header className={claseCabecera}>
            <div className="contenedor">
                <strong>
                    <Link to="/" onClick={alVolverAlInicio}>
                        Rockgames
                    </Link>
                </strong>

                <nav aria-label="Navegación principal">
                    {sesion ? (
                        <>
                            <Link
                                className="cabecera__favoritos"
                                to="/favoritos"
                            >
                                Mis favoritos
                            </Link>

                            {mostrarCarrito && (
                                <Link
                                    className="cabecera__carrito"
                                    to="/carrito"
                                >
                                    <IconoCarrito />
                                    Carrito
                                </Link>
                            )}

                            <CorreoUsuario email={sesion.email} />

                            <button
                                type="button"
                                onClick={() => setSesion(null)}
                            >
                                Cerrar sesión
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/registro">
                                Crear cuenta
                            </Link>

                            <Link to="/login">
                                Iniciar sesión
                            </Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
}

export default Cabecera;