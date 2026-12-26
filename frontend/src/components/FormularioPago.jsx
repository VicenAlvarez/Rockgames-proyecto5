const formatoPrecio = new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
});

function FormularioPago({ total }) {
    function impedirEnvio(evento) {
        evento.preventDefault();
    }

    return (
        <section
            className="carrito__pago"
            aria-labelledby="carrito-pago-titulo"
        >
            <h2 id="carrito-pago-titulo">Pago</h2>

            <form
                className="carrito__formulario"
                autoComplete="off"
                onSubmit={impedirEnvio}
            >
                <div className="carrito__campo">
                    <label htmlFor="carrito-titular">
                        Titular de la tarjeta
                    </label>

                    <input
                        id="carrito-titular"
                        type="text"
                        maxLength={100}
                    />
                </div>

                <div className="carrito__campo">
                    <label htmlFor="carrito-numero-tarjeta">
                        Número de tarjeta
                    </label>

                    <input
                        id="carrito-numero-tarjeta"
                        type="text"
                        inputMode="numeric"
                        maxLength={23}
                    />
                </div>

                <div className="carrito__datos-tarjeta">
                    <div className="carrito__campo">
                        <label htmlFor="carrito-caducidad">
                            Fecha de caducidad
                        </label>

                        <input
                            id="carrito-caducidad"
                            type="text"
                            placeholder="MM/AA"
                            maxLength={5}
                        />
                    </div>

                    <div className="carrito__campo">
                        <label htmlFor="carrito-cvv">
                            CVV
                        </label>

                        <input
                            id="carrito-cvv"
                            type="password"
                            inputMode="numeric"
                            maxLength={4}
                        />
                    </div>
                </div>

                <p className="carrito__total">
                    <span>Total a pagar</span>
                    <strong>{formatoPrecio.format(total)}</strong>
                </p>

                <button
                    className="carrito__realizar-pago"
                    type="button"
                >
                    Realizar pago
                </button>
            </form>
        </section>
    );
}

export default FormularioPago;