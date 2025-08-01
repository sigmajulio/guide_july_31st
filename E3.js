//Enunciado:
//Crea un programa en Node.js que permita calcular el costo total de una compra. 
// El programa debe: Solicitar al usuario el precio unitario de un producto (puede ser
// decimal), solicitar la cantidad de productos comprados (entero). Calcular el costo
//total multiplicando el precio unitario por la cantidad.
import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let precio;
let cantidad;
let total;

rl.question("Ingresa el precio unitario: $", (money) => {
    precio = parseFloat(money);
    
    rl.question("Ingresa la cantidad: ", (quantity) => {
        cantidad = parseInt(quantity);
        
        total = precio * cantidad;
        
        console.log("Precio unitario: $" + precio.toFixed(2));
        console.log("Cantidad: " + cantidad);
        console.log("Total: $" + total.toFixed(2));
        
        rl.close();
    });
});