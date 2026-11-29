// ==========================================
// 1. Bienvenida y captura
// ==========================================

// Solicitar el nombre del cliente
let nombre = prompt("¡Bienvenido a Catálogo Tech Web! Por favor, ingresa tu nombre:");

// Preguntar si desea iniciar una cotización
let iniciar = confirm("Hola " + nombre + ", ¿deseas iniciar una cotización?");

if (iniciar) {
    alert("¡Perfecto! Iniciando el simulador de cotización...");
} else {
    alert("Entendido. ¡Gracias por visitar Catálogo Tech Web!");
}
