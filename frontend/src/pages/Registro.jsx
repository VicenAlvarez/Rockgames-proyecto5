import VentanaAcceso from "../components/VentanaAcceso.jsx";

function Registro({ alCompletar }) {
    return (
        <VentanaAcceso
            tipo="registro"
            alCompletar={alCompletar}
        />
    );
}

export default Registro;