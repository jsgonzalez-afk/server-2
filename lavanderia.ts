import promptSync from 'prompt-sync';
const prompt = promptSync();

const cantidadClientes: number = parseInt(prompt("Cuantos clientes vas a registrar hoy?:"));
const costoPorHora: number = 5000;
let acumuladores: number = 0;
let contadorDescuentos: number = 0;

for (let i: number = 1; i <= cantidadClientes; i++) {

    const nombreCliente: string = prompt(`Nombre del Cliente ${i}:`);
    const horasAlquiladas: number = parseInt(prompt(`Horas a alquilar para ${nombreCliente}:`));

    const costoTotal: number = horasAlquiladas * costoPorHora;
    let descuento: number = 0;
    let totalPagar: number;

    if (horasAlquiladas > 12) {
        descuento = costoTotal * 0.30;
        totalPagar = costoTotal - descuento;
        contadorDescuentos++;
    } else {
        descuento = 0;
        totalPagar = costoTotal;
    }

    const mensajeDescuento: string = horasAlquiladas > 12 ? "CON DESCUENTO" : "SIN DESCUENTO";

    console.log(`\n--- CLIENTE ${i}: ${nombreCliente} ---`);
    console.log(`Horas alquiladas: ${horasAlquiladas}`);
    console.log(`Subtotal: $${costoTotal.toLocaleString('es-CO')}`);
    console.log(`Descuento (30%): $${descuento.toLocaleString('es-CO')} — ${mensajeDescuento}`);
    console.log(`Total a pagar: $${totalPagar.toLocaleString('es-CO')}`);

    acumuladores += totalPagar;
}

console.log("\n=== RESUMEN DEL DÍA ===");
console.log(`Clientes atendidos: ${cantidadClientes}`);
console.log(`Ingreso total del día: $${acumuladores.toLocaleString('es-CO')}`);
console.log(`Clientes con descuento: ${contadorDescuentos}`);
