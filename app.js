// ==========================================
// 1. Bienvenida y captura
// ==========================================

// Solicitar el nombre del cliente
let nombre = prompt("¡Bienvenido a Catálogo Tech Web! Por favor, ingresa tu nombre:");

// Preguntar si desea iniciar una cotización
let iniciar = confirm("Hola " + nombre + ", ¿deseas iniciar una cotización?");

if (iniciar) {
    // ==========================================
    // 2. Menú y validación
    // ==========================================
    let opcion = prompt(
        "Selecciona un producto del catálogo ingresando el número (1, 2 o 3):\n" +
        "1. Laptop Ultrabook Pro 15\" ($780 USD)\n" +
        "2. Teclado Mecánico Inalámbrico ($95 USD)\n" +
        "3. Audífonos Inalámbricos ANC ($130 USD)"
    );

    // Validar con ciclo while que la opción sea válida (1, 2 o 3)
    while (opcion !== "1" && opcion !== "2" && opcion !== "3") {
        alert("Opción no válida. Debes ingresar únicamente 1, 2 o 3.");
        opcion = prompt(
            "Selecciona un producto válido (1, 2 o 3):\n" +
            "1. Laptop Ultrabook Pro 15\" ($780 USD)\n" +
            "2. Teclado Mecánico Inalámbrico ($95 USD)\n" +
            "3. Audífonos Inalámbricos ANC ($130 USD)"
        );
    }

    alert("Opción seleccionada correctamente: " + opcion);

} else {
    alert("Entendido. ¡Gracias por visitar Catálogo Tech Web!");
}
