import { useEffect, useReducer, useState } from "react";
import TarjetaVideojuego from "../components/TarjetaVideojuego.jsx";
import { obtenerVideojuegos } from "../services/videojuegos.js";
import "./Catalogo.css";

const filtrosIniciales = {
    busqueda: "",
    genero: "",
    plataforma: "",
};

const generosDestacados = [
    "Acción y aventura",
    "Acción RPG",
    "Deportes",
    "Conducción",
    "Plataformas",
];

function reducirFiltros(estado, accion) {
    switch (accion.tipo) {
        case "cambiarBusqueda":
            return { ...estado, busqueda: accion.valor };
        case "cambiarGenero":
            return { ...estado, genero: accion.valor };
        case "cambiarPlataforma":
            return { ...estado, plataforma: accion.valor };
        case "limpiar":
            return filtrosIniciales;
        default:
            return estado;
    }
}

function normalizarTexto(texto) {
    return texto
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
        .toLowerCase()
        .trim();
}

function obtenerOpciones(videojuegos, campo) {
    return [...new Set(videojuegos.map((juego) => juego[campo]))]
        .sort((primero, segundo) => primero.localeCompare(segundo, "es"));
}

function cerrarMenu(evento) {
    const menu = evento.currentTarget.closest("details");
    menu.open = false;
    menu.querySelector("summary").focus();
}

function Catalogo({ estadoCatalogo, setEstadoCatalogo }) {
    const [filtros, dispatch] = useReducer(
        reducirFiltros,
        estadoCatalogo.filtros
    );
    const [videojuegos, setVideojuegos] = useState(null);
    const [error, setError] = useState("");
    const posicionGuardada = estadoCatalogo.posicion;

    useEffect(() => {
        const controlador = new AbortController();
        const { signal } = controlador;

        async function cargarVideojuegos() {
            try {
                const datos = await obtenerVideojuegos(signal);

                if (!signal.aborted) {
                    setVideojuegos(datos);
                }
            } catch (error) {
                if (!signal.aborted) {
                    setError(error.message);
                }
            }
        }

        cargarVideojuegos();

        return () => controlador.abort();
    }, []);

    useEffect(() => {
        if (videojuegos !== null) {
            window.scrollTo({
                top: posicionGuardada,
                left: 0,
                behavior: "instant",
            });
        }
    }, [videojuegos, posicionGuardada]);

    function guardarPosicion() {
        setEstadoCatalogo({
            filtros,
            posicion: window.scrollY,
        });
    }

    const juegos = videojuegos ?? [];
    const generos = obtenerOpciones(juegos, "genero");
    const generosVisibles = generosDestacados.filter((genero) =>
        generos.includes(genero)
    );
    const plataformas = obtenerOpciones(juegos, "plataforma");
    const busqueda = normalizarTexto(filtros.busqueda);
    const hayFiltros = Boolean(
        filtros.busqueda || filtros.genero || filtros.plataforma
    );

    const videojuegosFiltrados = juegos.filter((juego) => {
        const coincideTitulo = normalizarTexto(juego.titulo).includes(busqueda);
        const coincideGenero = !filtros.genero || juego.genero === filtros.genero;
        const coincidePlataforma =
            !filtros.plataforma || juego.plataforma === filtros.plataforma;

        return coincideTitulo && coincideGenero && coincidePlataforma;
    });

    return (
        <div className="catalogo">
            <div className="catalogo__cabecera">
                <h1>Catálogo de videojuegos</h1>

                {juegos.length > 0 && (
                    <div className="buscador-catalogo__campo">
                        <span
                            className="buscador-catalogo__icono"
                            aria-hidden="true"
                        >
                            <svg
                                className="buscador-catalogo__lupa"
                                width="22"
                                height="22"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                            >
                                <circle cx="10.5" cy="10.5" r="6.5" />
                                <path d="m16 16 4 4" />
                            </svg>
                        </span>

                        <input
                            type="search"
                            aria-label="Buscar por título"
                            placeholder="Busca un videojuego por su nombre"
                            value={filtros.busqueda}
                            onChange={(evento) =>
                                dispatch({
                                    tipo: "cambiarBusqueda",
                                    valor: evento.target.value,
                                })
                            }
                        />
                    </div>
                )}
            </div>

            <div
                className={
                    juegos.length > 0
                        ? "catalogo__cuerpo catalogo__cuerpo--con-filtros"
                        : "catalogo__cuerpo"
                }
            >
                {juegos.length > 0 && (
                    <aside
                        className="buscador-catalogo"
                        aria-label="Filtros del catálogo"
                    >
                        <div className="buscador-catalogo__movil">
                            <div
                                className="buscador-catalogo__fila"
                                role="group"
                                aria-label="Géneros"
                            >
                                {[
                                    "",
                                    ...generosVisibles,
                                    ...generos.filter(
                                        (genero) =>
                                            !generosVisibles.includes(genero)
                                    ),
                                ].map((genero) => (
                                    <button
                                        key={genero}
                                        type="button"
                                        aria-pressed={filtros.genero === genero}
                                        onClick={() =>
                                            dispatch({
                                                tipo: "cambiarGenero",
                                                valor: genero,
                                            })
                                        }
                                    >
                                        {genero || "Ver todo"}
                                    </button>
                                ))}
                            </div>

                            <div
                                className="buscador-catalogo__fila"
                                role="group"
                                aria-label="Plataformas"
                            >
                                {["", ...plataformas].map((plataforma) => (
                                    <button
                                        key={plataforma}
                                        type="button"
                                        aria-pressed={
                                            filtros.plataforma === plataforma
                                        }
                                        onClick={() =>
                                            dispatch({
                                                tipo: "cambiarPlataforma",
                                                valor:
                                                    filtros.plataforma === plataforma
                                                        ? ""
                                                        : plataforma,
                                            })
                                        }
                                    >
                                        {plataforma || "Todas"}
                                    </button>
                                ))}
                            </div>

                            {hayFiltros && (
                                <button
                                    className="buscador-catalogo__reiniciar"
                                    type="button"
                                    onClick={() =>
                                        dispatch({ tipo: "limpiar" })
                                    }
                                >
                                    Limpiar filtros
                                </button>
                            )}
                        </div>

                        <div className="buscador-catalogo__grupo buscador-catalogo__grupo--escritorio">
                            <h2 className="buscador-catalogo__titulo">
                                Género
                            </h2>

                            <div
                                className="buscador-catalogo__generos"
                                role="group"
                                aria-label="Géneros"
                            >
                                <button
                                    type="button"
                                    aria-pressed={filtros.genero === ""}
                                    onClick={() =>
                                        dispatch({
                                            tipo: "cambiarGenero",
                                            valor: "",
                                        })
                                    }
                                >
                                    Todos
                                </button>

                                {generosVisibles.map((genero) => (
                                    <button
                                        key={genero}
                                        className="genero-visible"
                                        type="button"
                                        aria-pressed={filtros.genero === genero}
                                        onClick={() =>
                                            dispatch({
                                                tipo: "cambiarGenero",
                                                valor: genero,
                                            })
                                        }
                                    >
                                        {genero}
                                    </button>
                                ))}

                                <details
                                    className={
                                        filtros.genero &&
                                        !generosVisibles.includes(filtros.genero)
                                            ? "menu-filtro menu-filtro--generos menu-filtro--seleccionado"
                                            : "menu-filtro menu-filtro--generos"
                                    }
                                >
                                    <summary>
                                        <span className="menu-filtro__escritorio">
                                            {filtros.genero &&
                                            !generosVisibles.includes(filtros.genero)
                                                ? filtros.genero
                                                : "Ver más géneros"}
                                        </span>

                                        <span className="menu-filtro__movil">
                                            {filtros.genero || "Género"}
                                        </span>
                                    </summary>

                                    <div className="menu-filtro__opciones">
                                        {generos.map((genero) => (
                                            <button
                                                key={genero}
                                                className={
                                                    generosVisibles.includes(genero)
                                                        ? "genero-solo-movil"
                                                        : undefined
                                                }
                                                type="button"
                                                aria-pressed={
                                                    filtros.genero === genero
                                                }
                                                onClick={(evento) => {
                                                    dispatch({
                                                        tipo: "cambiarGenero",
                                                        valor: genero,
                                                    });
                                                    cerrarMenu(evento);
                                                }}
                                            >
                                                {genero}
                                            </button>
                                        ))}
                                    </div>
                                </details>
                            </div>
                        </div>

                        <div className="buscador-catalogo__grupo buscador-catalogo__grupo--plataforma buscador-catalogo__grupo--escritorio">
                            <h2 className="buscador-catalogo__titulo">
                                Plataforma
                            </h2>

                            <div className="buscador-catalogo__controles">
                                <details
                                    className={
                                        filtros.plataforma
                                            ? "menu-filtro menu-filtro--plataforma menu-filtro--seleccionado"
                                            : "menu-filtro menu-filtro--plataforma"
                                    }
                                    aria-label="Filtro de plataforma"
                                >
                                    <summary>
                                        <span className="menu-filtro__escritorio">
                                            {filtros.plataforma ||
                                                "Todas las plataformas"}
                                        </span>

                                        <span className="menu-filtro__movil">
                                            {filtros.plataforma || "Plataforma"}
                                        </span>
                                    </summary>

                                    <div className="menu-filtro__opciones">
                                        {["", ...plataformas].map((plataforma) => (
                                            <button
                                                key={plataforma}
                                                type="button"
                                                aria-pressed={
                                                    filtros.plataforma === plataforma
                                                }
                                                onClick={(evento) => {
                                                    dispatch({
                                                        tipo: "cambiarPlataforma",
                                                        valor: plataforma,
                                                    });
                                                    cerrarMenu(evento);
                                                }}
                                            >
                                                {plataforma ||
                                                    "Todas las plataformas"}
                                            </button>
                                        ))}
                                    </div>
                                </details>

                                {hayFiltros && (
                                    <button
                                        className="buscador-catalogo__reiniciar"
                                        type="button"
                                        onClick={() =>
                                            dispatch({ tipo: "limpiar" })
                                        }
                                    >
                                        Limpiar filtros
                                    </button>
                                )}
                            </div>
                        </div>
                    </aside>
                )}

                <div className="catalogo__resultados">
                    {juegos.length > 0 && (
                        <p
                            className="buscador-catalogo__resultados"
                            role="status"
                        >
                            {videojuegosFiltrados.length === 1
                                ? "1 videojuego"
                                : `${videojuegosFiltrados.length} videojuegos`}
                        </p>
                    )}

                    {error && <p role="alert">{error}</p>}

                    {!videojuegos && !error && (
                        <p role="status">Cargando videojuegos…</p>
                    )}

                    {videojuegos && videojuegosFiltrados.length === 0 && (
                        <p>
                            No hay videojuegos que coincidan con tu búsqueda.
                        </p>
                    )}

                    {videojuegosFiltrados.length > 0 && (
                        <ul
                            className="lista-videojuegos"
                            onClickCapture={guardarPosicion}
                        >
                            {videojuegosFiltrados.map((videojuego) => (
                                <li key={videojuego.codigoVideojuego}>
                                    <TarjetaVideojuego videojuego={videojuego} />
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Catalogo;