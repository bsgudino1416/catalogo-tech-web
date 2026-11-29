let nombre = prompt("¡Bienvenido a Catálogo Tech Web! Por favor, ingresa tu nombre:");
let iniciar = confirm("Hola " + nombre + ", ¿deseas iniciar una cotización?");

if (iniciar) {
    let seguir = true;

    while (seguir) {
        let opcion = prompt(
            "Selecciona un producto del catálogo ingresando el número (1, 2 o 3):\n" +
            "1. Laptop Ultrabook Pro 15\" ($780 USD)\n" +
            "2. Teclado Mecánico Inalámbrico ($95 USD)\n" +
            "3. Audífonos Inalámbricos ANC ($130 USD)"
        );

        while (opcion !== "1" && opcion !== "2" && opcion !== "3") {
            alert("Opción no válida. Debes ingresar únicamente 1, 2 o 3.");
            opcion = prompt(
                "Selecciona un producto válido (1, 2 o 3):\n" +
                "1. Laptop Ultrabook Pro 15\" ($780 USD)\n" +
                "2. Teclado Mecánico Inalámbrico ($95 USD)\n" +
                "3. Audífonos Inalámbricos ANC ($130 USD)"
            );
        }

        let producto = "";
        let precioUnitario = 0;

        if (opcion === "1") {
            producto = "Laptop Ultrabook Pro 15\"";
            precioUnitario = 780;
        } else if (opcion === "2") {
            producto = "Teclado Mecánico Inalámbrico";
            precioUnitario = 95;
        } else if (opcion === "3") {
            producto = "Audífonos Inalámbricos ANC";
            precioUnitario = 130;
        }

        let cantidad = parseInt(prompt("Ingresa la cantidad de unidades que deseas cotizar de " + producto + ":"));

        while (isNaN(cantidad) || cantidad <= 0) {
            alert("Por favor, ingresa un número entero mayor a 0.");
            cantidad = parseInt(prompt("Ingresa la cantidad de unidades que deseas cotizar de " + producto + ":"));
        }

        let subtotal = precioUnitario * cantidad;
        let porcentajeDescuento = 0;

        if (cantidad >= 6) {
            porcentajeDescuento = 0.15;
        } else if (cantidad >= 3) {
            porcentajeDescuento = 0.10;
        } else {
            porcentajeDescuento = 0;
        }

        let descuento = subtotal * porcentajeDescuento;
        let total = subtotal - descuento;

        alert(
            "Resumen de Cotización:\n\n" +
            "Cliente: " + nombre + "\n" +
            "Producto: " + producto + "\n" +
            "Precio unitario: $" + precioUnitario + " USD\n" +
            "Cantidad: " + cantidad + "\n" +
            "Subtotal: $" + subtotal.toFixed(2) + " USD\n" +
            "Descuento (" + (porcentajeDescuento * 100) + "%): -$" + descuento.toFixed(2) + " USD\n" +
            "Total a pagar: $" + total.toFixed(2) + " USD"
        );

        console.log("Cliente: " + nombre);
        console.log("Ítem: " + producto);
        console.log("Subtotal: $" + subtotal);
        console.log("Descuento: $" + descuento);
        console.log("Total: $" + total);

        seguir = confirm("¿Deseas realizar otra cotización?");
    }

    alert("Gracias por usar el simulador de Catálogo Tech Web. ¡Hasta luego!");
} else {
    alert("Entendido. ¡Gracias por visitar Catálogo Tech Web!");
}
