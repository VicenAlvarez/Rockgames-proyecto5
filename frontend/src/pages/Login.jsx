import VentanaAcceso from "../components/VentanaAcceso.jsx";

function Login({ alCompletar }) {
    return (
        <VentanaAcceso
            tipo="login"
            alCompletar={alCompletar}
        />
    );
}

export default Login;