import { useEffect, useRef } from "react";
import "./CorreoUsuario.css";

function CorreoUsuario({ email }) {
    const correoRef = useRef(null);

    useEffect(() => {
        function ajustarTamano() {
            const elemento = correoRef.current;

            if (!elemento) {
                return;
            }

            elemento.style.fontSize = "";

            const anchoDisponible = elemento.clientWidth;
            const anchoTexto = elemento.scrollWidth;
            const tamanoInicial = parseFloat(
                window.getComputedStyle(elemento).fontSize
            );

            if (anchoDisponible > 1 && anchoTexto > anchoDisponible) {
                const tamanoAjustado =
                    tamanoInicial * (anchoDisponible - 1) / anchoTexto;

                elemento.style.fontSize =
                    `${Math.floor(tamanoAjustado * 100) / 100}px`;
            }
        }

        ajustarTamano();
        window.addEventListener("resize", ajustarTamano);

        return () => {
            window.removeEventListener("resize", ajustarTamano);
        };
    });

    return (
        <span
            ref={correoRef}
            className="cabecera__correo"
            title={email}
        >
            {email}
        </span>
    );
}

export default CorreoUsuario;