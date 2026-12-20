import { useContext, useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { SesionContext } from "../context/SesionContext.js";
import { iniciarSesion, registrarUsuario } from "../services/usuarios.js";
import "./VentanaAcceso.css";

function VentanaAcceso({ tipo = "login", alCompletar }) {
    const { sesion, setSesion } = useContext(SesionContext);
    const navegar = useNavigate();
    const correoRef = useRef(null);
    const activaRef = useRef(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [enviando, setEnviando] = useState(false);
    const [error, setError] = useState("");
    const esRegistro = tipo === "registro";
    const titulo = esRegistro ? "Crear cuenta" : "Iniciar sesión";

    useEffect(() => {
        if (sesion) {
            return;
        }

        activaRef.current = true;
        const elementoAnterior = document.activeElement;
        const desbordamientoAnterior = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        correoRef.current?.focus();

        return () => {
            activaRef.current = false;
            document.body.style.overflow = desbordamientoAnterior;

            if (elementoAnterior?.isConnected) {
                elementoAnterior.focus();
            }
        };
    }, [sesion]);

    function cerrarVentana() {
        if (!enviando) {
            navegar("/", { replace: true });
        }
    }

    function gestionarTeclado(evento) {
        if (evento.key === "Escape") {
            evento.preventDefault();
            cerrarVentana();
            return;
        }

        if (evento.key !== "Tab") {
            return;
        }

        const controles = evento.currentTarget.querySelectorAll(
            "input:not(:disabled), button:not(:disabled), a[href]"
        );
        const primero = controles[0];
        const ultimo = controles[controles.length - 1];

        if (evento.shiftKey && document.activeElement === primero) {
            evento.preventDefault();
            ultimo.focus();
        } else if (!evento.shiftKey && document.activeElement === ultimo) {
            evento.preventDefault();
            primero.focus();
        }
    }

    async function enviarFormulario(evento) {
        evento.preventDefault();

        if (enviando) {
            return;
        }

        setError("");
        setEnviando(true);

        try {
            if (esRegistro) {
                await registrarUsuario(email, password);
            } else {
                const datosSesion = await iniciarSesion(email, password);

                if (!activaRef.current) {
                    return;
                }

                setSesion(datosSesion);
            }

            if (activaRef.current) {
                alCompletar?.(esRegistro);
                navegar("/", { replace: true });
            }
        } catch (error) {
            if (activaRef.current) {
                setError(error.message);
            }
        } finally {
            if (activaRef.current) {
                setEnviando(false);
            }
        }
    }

    if (sesion) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="ventana-acceso__fondo">
            <section
                className="ventana-acceso"
                role="dialog"
                aria-modal="true"
                aria-labelledby="ventana-acceso-titulo"
                onKeyDown={gestionarTeclado}
            >
                <div className="ventana-acceso__cabecera">
                    <h2 id="ventana-acceso-titulo">{titulo}</h2>

                    <button
                        className="ventana-acceso__cerrar"
                        type="button"
                        aria-label="Cerrar ventana"
                        disabled={enviando}
                        onClick={cerrarVentana}
                    >
                        <span aria-hidden="true">×</span>
                    </button>
                </div>

                <div className="ventana-acceso__cuerpo">
                    <form
                        className="ventana-acceso__formulario"
                        onSubmit={enviarFormulario}
                        aria-busy={enviando}
                    >
                        <div className="ventana-acceso__campo">
                            <label htmlFor="acceso-email">
                                Correo electrónico
                            </label>

                            <input
                                ref={correoRef}
                                id="acceso-email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                value={email}
                                onChange={(evento) =>
                                    setEmail(evento.target.value)
                                }
                                required
                            />
                        </div>

                        <div className="ventana-acceso__campo">
                            <label htmlFor="acceso-password">
                                Contraseña
                            </label>

                            <input
                                id="acceso-password"
                                name="password"
                                type="password"
                                autoComplete={
                                    esRegistro
                                        ? "new-password"
                                        : "current-password"
                                }
                                minLength={esRegistro ? 8 : undefined}
                                value={password}
                                onChange={(evento) =>
                                    setPassword(evento.target.value)
                                }
                                required
                            />
                        </div>

                        {error && (
                            <p
                                className="ventana-acceso__error"
                                role="alert"
                            >
                                {error}
                            </p>
                        )}

                        <button
                            className="ventana-acceso__enviar"
                            type="submit"
                            disabled={enviando}
                        >
                            {enviando
                                ? esRegistro
                                    ? "Creando cuenta…"
                                    : "Iniciando sesión…"
                                : titulo}
                        </button>
                    </form>

                    <p className="ventana-acceso__pie">
                        <Link
                            to={esRegistro ? "/login" : "/registro"}
                            aria-disabled={enviando}
                            onClick={(evento) => {
                                if (enviando) {
                                    evento.preventDefault();
                                }
                            }}
                        >
                            {esRegistro ? "Iniciar sesión" : "Crear cuenta"}
                        </Link>
                    </p>
                </div>
            </section>
        </div>
    );
}

export default VentanaAcceso;