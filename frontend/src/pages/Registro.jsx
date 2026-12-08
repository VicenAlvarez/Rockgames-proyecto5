import { useState } from "react";
import { Link } from "react-router";
import { registrarUsuario } from "../services/usuarios.js";

function Registro() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [enviando, setEnviando] = useState(false);
    const [error, setError] = useState("");
    const [cuentaCreada, setCuentaCreada] = useState(false);

    async function enviarFormulario(evento) {
        evento.preventDefault();
        setError("");
        setEnviando(true);

        try {
            await registrarUsuario(email, password);
            setPassword("");
            setCuentaCreada(true);
        } catch (error) {
            setError(error.message);
        } finally {
            setEnviando(false);
        }
    }

    return (
        <>
            <h1>Crear cuenta</h1>

            {cuentaCreada ? (
                <>
                    <p role="status">Cuenta creada correctamente.</p>
                    <p>
                        <Link to="/login">Iniciar sesión</Link>
                    </p>
                    <p>
                        <Link to="/">Volver al catálogo</Link>
                    </p>
                </>
            ) : (
                <form onSubmit={enviarFormulario}>
                    <p>
                        <label htmlFor="registro-email">Correo electrónico</label>
                        <br />
                        <input
                            id="registro-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={(evento) => setEmail(evento.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <label htmlFor="registro-password">Contraseña</label>
                        <br />
                        <input
                            id="registro-password"
                            name="password"
                            type="password"
                            autoComplete="new-password"
                            value={password}
                            onChange={(evento) => setPassword(evento.target.value)}
                            minLength={8}
                            required
                        />
                    </p>

                    {error && <p role="alert">{error}</p>}

                    <button type="submit" disabled={enviando}>
                        {enviando ? "Creando cuenta…" : "Crear cuenta"}
                    </button>
                </form>
            )}
        </>
    );
}

export default Registro;