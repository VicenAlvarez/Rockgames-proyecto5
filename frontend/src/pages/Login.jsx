import { useContext, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { SesionContext } from "../context/SesionContext.js";
import { iniciarSesion } from "../services/usuarios.js";

function Login() {
    const { sesion, setSesion } = useContext(SesionContext);
    const navegar = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [enviando, setEnviando] = useState(false);
    const [error, setError] = useState("");

    async function enviarFormulario(evento) {
        evento.preventDefault();
        setError("");
        setEnviando(true);

        try {
            const datosSesion = await iniciarSesion(email, password);
            setSesion(datosSesion);
            navegar("/", { replace: true });
        } catch (error) {
            setError(error.message);
        } finally {
            setEnviando(false);
        }
    }

    if (sesion) {
        return <Navigate to="/" replace />;
    }

    return (
        <>
            <h1>Iniciar sesión</h1>

            <form onSubmit={enviarFormulario}>
                <p>
                    <label htmlFor="login-email">Correo electrónico</label>
                    <br />
                    <input
                        id="login-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(evento) => setEmail(evento.target.value)}
                        required
                    />
                </p>

                <p>
                    <label htmlFor="login-password">Contraseña</label>
                    <br />
                    <input
                        id="login-password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(evento) => setPassword(evento.target.value)}
                        required
                    />
                </p>

                {error && <p role="alert">{error}</p>}

                <button type="submit" disabled={enviando}>
                    {enviando ? "Iniciando sesión…" : "Iniciar sesión"}
                </button>
            </form>

            <p><Link to="/registro">Crear cuenta</Link></p>
        </>
    );
}

export default Login;