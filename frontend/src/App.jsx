import { useContext, useState } from "react";
import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router";
import { SesionContext } from "./context/SesionContext.js";
import { CarritoContext } from "./context/CarritoContext.js";
import ProveedorCarrito from "./context/ProveedorCarrito.jsx";
import Cabecera from "./components/Cabecera.jsx";
import PiePagina from "./components/PiePagina.jsx";
import Catalogo from "./pages/Catalogo.jsx";
import Favoritos from "./pages/Favoritos.jsx";
import FichaVideojuego from "./pages/FichaVideojuego.jsx";
import Carrito from "./pages/Carrito.jsx";
import Login from "./pages/Login.jsx";
import Registro from "./pages/Registro.jsx";
import "./components/BotonCarrito.css";

function App() {
    const [sesion, setSesion] = useState(null);
    const [mensajeAcceso, setMensajeAcceso] = useState("");
    const [reinicioCatalogo, setReinicioCatalogo] = useState(0);
    const [estadoCatalogo, setEstadoCatalogo] = useState({
        filtros: {
            busqueda: "",
            genero: "",
            plataforma: "",
        },
        posicion: 0,
    });

    function completarAcceso(esRegistro) {
        setMensajeAcceso(
            esRegistro
                ? "Cuenta creada correctamente. Ya puedes iniciar sesión."
                : ""
        );
    }

    function volverAlInicio() {
        setEstadoCatalogo({
            filtros: {
                busqueda: "",
                genero: "",
                plataforma: "",
            },
            posicion: 0,
        });
        setMensajeAcceso("");
        setReinicioCatalogo((actual) => actual + 1);
    }

    const catalogo = (
        <Catalogo
            key={reinicioCatalogo}
            estadoCatalogo={estadoCatalogo}
            setEstadoCatalogo={setEstadoCatalogo}
        />
    );

    return (
        <SesionContext.Provider value={{ sesion, setSesion }}>
            <BrowserRouter>
                <ProveedorCarrito key={sesion?.token || "sin-sesion"}>
                    <div className="aplicacion">
                        <Routes>
                            <Route
                                path="/carrito"
                                element={
                                    <Cabecera
                                        alVolverAlInicio={volverAlInicio}
                                        ocultarCarrito
                                    />
                                }
                            />

                            <Route
                                path="*"
                                element={
                                    <>
                                        <Cabecera
                                            alVolverAlInicio={volverAlInicio}
                                        />
                                        <AvisoCarrito />
                                    </>
                                }
                            />
                        </Routes>

                        <main className="contenedor contenido">
                            {mensajeAcceso && (
                                <p role="status">{mensajeAcceso}</p>
                            )}

                            <Routes>
                                <Route path="/" element={catalogo} />

                                <Route
                                    path="/videojuegos/:codigoVideojuego"
                                    element={<FichaVideojuego />}
                                />

                                <Route
                                    path="/registro"
                                    element={
                                        <>
                                            {catalogo}
                                            <Registro
                                                alCompletar={completarAcceso}
                                            />
                                        </>
                                    }
                                />

                                <Route
                                    path="/login"
                                    element={
                                        <>
                                            {catalogo}
                                            <Login
                                                alCompletar={completarAcceso}
                                            />
                                        </>
                                    }
                                />

                                <Route
                                    path="/favoritos"
                                    element={
                                        sesion
                                            ? <Favoritos />
                                            : <Navigate to="/login" replace />
                                    }
                                />

                                <Route
                                    path="/carrito"
                                    element={
                                        sesion
                                            ? <Carrito />
                                            : <Navigate to="/login" replace />
                                    }
                                />

                                <Route
                                    path="*"
                                    element={
                                        <>
                                            <h1>Página no encontrada</h1>
                                            <Link to="/">
                                                Volver al catálogo
                                            </Link>
                                        </>
                                    }
                                />
                            </Routes>
                        </main>

                        <PiePagina alVolverAlInicio={volverAlInicio} />
                    </div>
                </ProveedorCarrito>
            </BrowserRouter>
        </SesionContext.Provider>
    );
}

function AvisoCarrito() {
    const {
        errorCarrito,
        actualizandoCarrito,
        reintentarCarrito,
    } = useContext(CarritoContext);

    if (!errorCarrito) {
        return null;
    }

    return (
        <div className="contenedor" role="alert">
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
    );
}

export default App;