import { useState } from "react";
import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router";
import { SesionContext } from "./context/SesionContext.js";
import Catalogo from "./pages/Catalogo.jsx";
import Favoritos from "./pages/Favoritos.jsx";
import FichaVideojuego from "./pages/FichaVideojuego.jsx";
import Login from "./pages/Login.jsx";
import Registro from "./pages/Registro.jsx";

function App() {
    const [sesion, setSesion] = useState(null);
    const [estadoCatalogo, setEstadoCatalogo] = useState({
        filtros: {
            busqueda: "",
            genero: "",
            plataforma: "",
        },
        posicion: 0,
    });

    return (
        <SesionContext.Provider value={{ sesion, setSesion }}>
            <BrowserRouter>
                <header
                    className={
                        sesion
                            ? "cabecera cabecera--con-sesion"
                            : "cabecera"
                    }
                >
                    <div className="contenedor">
                        <strong>
                            <Link to="/">Rockgames</Link>
                        </strong>

                        <nav aria-label="Navegación principal">
                            {sesion ? (
                                <>
                                    <Link
                                        className="cabecera__favoritos"
                                        to="/favoritos"
                                    >
                                        Mis favoritos
                                    </Link>{" "}
                                    <span>{sesion.email}</span>{" "}
                                    <button
                                        type="button"
                                        onClick={() => setSesion(null)}
                                    >
                                        Cerrar sesión
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/registro">Crear cuenta</Link>{" "}
                                    <Link to="/login">Iniciar sesión</Link>
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                <main className="contenedor contenido">
                    <Routes>
                        <Route
                            path="/"
                            element={
                                <Catalogo
                                    estadoCatalogo={estadoCatalogo}
                                    setEstadoCatalogo={setEstadoCatalogo}
                                />
                            }
                        />
                        <Route
                            path="/videojuegos/:codigoVideojuego"
                            element={<FichaVideojuego />}
                        />
                        <Route path="/registro" element={<Registro />} />
                        <Route path="/login" element={<Login />} />
                        <Route
                            path="/favoritos"
                            element={
                                sesion
                                    ? <Favoritos />
                                    : <Navigate to="/login" replace />
                            }
                        />
                        <Route
                            path="*"
                            element={
                                <>
                                    <h1>Página no encontrada</h1>
                                    <Link to="/">Volver al catálogo</Link>
                                </>
                            }
                        />
                    </Routes>
                </main>
            </BrowserRouter>
        </SesionContext.Provider>
    );
}

export default App;