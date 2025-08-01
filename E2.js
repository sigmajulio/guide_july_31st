//Enunciado:
//Solicita una cantidad en kilómetros (decimal), convierte a millas, sabiendo que 1km = 0.621371mi. 
// Muestra el resultado con dos decimales. 
import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let kilometros;
let millas;
let factor = 0.621371;

rl.question("Ingresa los kilómetros OwO: ", (km) => {
    kilometros = parseFloat(km);
    
    millas = kilometros * factor;

    console.log(kilometros + " kilómetros = " + millas + " millas");
    
    rl.close();
});