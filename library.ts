import promptSync from 'prompt-sync';
const prompt = promptSync();

const multaDiaria: number = 1500;
const multaAdicional: number = 10000;
const diasEstandar: number = 7;

const cantidadUsuarios: number = parseInt(prompt("Cuantos usuarios van a realizar devoluciones hoy?: "));

let totalMultas: number = 0;
let totalLibros: number = 0;
let librosConRetraso: number = 0;
let librosPuntuales: number = 0;

for (let i: number = 1; i <= cantidadUsuarios; i++) {

    const nombreUsuario: string = prompt(`\nNombre del usuario ${i}: `);

    // Validacion con while: no puede devolver mas de 3 libros
    let cantidadLibros: number = 0;
    while (cantidadLibros < 1 || cantidadLibros > 3) {
        cantidadLibros = parseInt(prompt(`Cantidad de libros a devolver (1-3): `));
        if (cantidadLibros < 1 || cantidadLibros > 3) {
            console.log("Error: solo puede devolver entre 1 y 3 libros.");
        }
    }

    let multaUsuario: number = 0;

    // For anidado: un ciclo por cada libro
    for (let j: number = 1; j <= cantidadLibros; j++) {

        const diasPrestamo: number = parseInt(prompt(`Libro ${j} - Dias que lo tuvo: `));
        const diasRetraso: number = diasPrestamo > diasEstandar ? diasPrestamo - diasEstandar : 0;

        let multaLibro: number = 0;

        if (diasRetraso === 0) {
            multaLibro = 0;
            librosPuntuales++;
        } else if (diasRetraso <= 15) {
            multaLibro = diasRetraso * multaDiaria;
            librosConRetraso++;
        } else {
            multaLibro = (diasRetraso * multaDiaria) + multaAdicional;
            librosConRetraso++;
        }

        multaUsuario += multaLibro;
        totalLibros++;

        console.log(`\n  -- Libro ${j} --`);
        console.log(`  Dias de prestamo: ${diasPrestamo}`);
        console.log(`  Dias de retraso: ${diasRetraso}`);
        console.log(`  Multa: $${multaLibro.toLocaleString('es-CO')}`);
    }

    // Operador ternario para clasificar usuario
    const estadoUsuario: string = multaUsuario === 0 ? "PUNTUAL" : "CON RETRASO";

    totalMultas += multaUsuario;

    console.log(`\n--- RESUMEN USUARIO: ${nombreUsuario} ---`);
    console.log(`Libros devueltos: ${cantidadLibros}`);
    console.log(`Estado: ${estadoUsuario}`);
    console.log(`Multa total: $${multaUsuario.toLocaleString('es-CO')}`);
}

console.log("\n=== RESUMEN DEL DIA - BIBLIOTECH ===");
console.log(`Total usuarios: ${cantidadUsuarios}`);
console.log(`Total libros devueltos: ${totalLibros}`);
console.log(`Libros puntuales: ${librosPuntuales}`);
console.log(`Libros con retraso: ${librosConRetraso}`);
console.log(`Multas recaudadas: $${totalMultas.toLocaleString('es-CO')}`);
