import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import TarjetaVideojuego from "../components/TarjetaVideojuego.jsx";
import { obtenerVideojuegos } from "../services/videojuegos.js";
import "./Catalogo.css";

const generosDestacados = [
    "Acción y aventura",
    "Acción RPG",
    "Deportes",
    "Conducción",
    "Plataformas",
];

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
    const [parametros, setParametros] = useSearchParams();
    const [videojuegos, setVideojuegos] = useState(null);
    const [error, setError] = useState("");

    const filtros = {
        busqueda: parametros.get("q") ?? "",
        genero: parametros.get("genero") ?? "",
        plataforma: parametros.get("plataforma") ?? "",
    };

    const mismosFiltros =
        filtros.busqueda === estadoCatalogo.filtros.busqueda &&
        filtros.genero === estadoCatalogo.filtros.genero &&
        filtros.plataforma === estadoCatalogo.filtros.plataforma;

    const posicionGuardada = mismosFiltros
        ? estadoCatalogo.posicion
        : 0;

    const consulta = parametros.toString();
    const rutaCatalogo = consulta ? `/?${consulta}` : "/";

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

    function actualizarFiltros(accion) {
        setParametros(
            (actuales) => {
                const nuevos = new URLSearchParams(actuales);

                if (accion.tipo === "limpiar") {
                    nuevos.delete("q");
                    nuevos.delete("genero");
                    nuevos.delete("plataforma");

                    return nuevos;
                }

                let campo;

                switch (accion.tipo) {
                    case "cambiarBusqueda":
                        campo = "q";
                        break;
                    case "cambiarGenero":
                        campo = "genero";
                        break;
                    case "cambiarPlataforma":
                        campo = "plataforma";
                        break;
                    default:
                        return nuevos;
                }

                if (accion.valor) {
                    nuevos.set(campo, accion.valor);
                } else {
                    nuevos.delete(campo);
                }

                return nuevos;
            },
            { replace: true }
        );
    }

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
                            placeholder="busca un videojuego"
                            value={filtros.busqueda}
                            onChange={(evento) =>
                                actualizarFiltros({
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
                                            actualizarFiltros({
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
                                            actualizarFiltros({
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
                                        actualizarFiltros({ tipo: "limpiar" })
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
                                        actualizarFiltros({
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
                                            actualizarFiltros({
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
                                                    actualizarFiltros({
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
                                                    actualizarFiltros({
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
                                            actualizarFiltros({ tipo: "limpiar" })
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
                                    <TarjetaVideojuego
                                        videojuego={videojuego}
                                        rutaCatalogo={rutaCatalogo}
                                    />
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