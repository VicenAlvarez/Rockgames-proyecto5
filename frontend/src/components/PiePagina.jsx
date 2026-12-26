import { useContext } from "react";
import { Link } from "react-router";
import { SesionContext } from "../context/SesionContext.js";
import "./PiePagina.css";

function PiePagina({ alVolverAlInicio }) {
    const { sesion } = useContext(SesionContext);

    function volverArriba() {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant",
        });
    }

    return (
        <footer className="pie-pagina">
            <div className="contenedor">
                <div
                    className={
                        sesion
                            ? "pie-pagina__bloques pie-pagina__bloques--con-sesion"
                            : "pie-pagina__bloques"
                    }
                >
                    <div className="pie-pagina__presentacion">
                        <Link
                            className="pie-pagina__marca"
                            to="/"
                            onClick={alVolverAlInicio}
                        >
                            Rockgames
                        </Link>

                        <p className="pie-pagina__descripcion">
                            Descubre, guarda y compra tus juegos favoritos.
                        </p>
                    </div>

                    <nav
                        className="pie-pagina__grupo"
                        aria-label="Explora Rockgames"
                    >
                        <h2>Explora</h2>

                        <ul className="pie-pagina__enlaces">
                            <li>
                                <Link
                                    to="/"
                                    onClick={alVolverAlInicio}
                                >
                                    Catálogo
                                </Link>
                            </li>

                            <li>
                                <Link to="/favoritos">
                                    Mis favoritos
                                </Link>
                            </li>

                            <li>
                                <Link to="/carrito">
                                    Carrito
                                </Link>
                            </li>
                        </ul>
                    </nav>

                    {!sesion && (
                        <nav
                            className="pie-pagina__grupo"
                            aria-label="Acceso a tu cuenta"
                        >
                            <h2>Tu cuenta</h2>

                            <ul className="pie-pagina__enlaces">
                                <li>
                                    <Link to="/registro">
                                        Crear cuenta
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/login">
                                        Iniciar sesión
                                    </Link>
                                </li>
                            </ul>
                        </nav>
                    )}
                </div>

                <div className="pie-pagina__inferior">
                    <p>© Rockgames</p>

                    <button
                        className="pie-pagina__volver"
                        type="button"
                        onClick={volverArriba}
                    >
                        Volver arriba
                    </button>
                </div>
            </div>
        </footer>
    );
}

export default PiePagina;