//Enunciado: 
//Crea un programa en Node.js que solicite al usuario tres notas (pueden ser decimales). 
//El programa debe calcular el promedio de las tres notas y mostrar el resultado en consola.

import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let nota1;
let nota2;
let nota3;
let promedio;

console.log("Buenas UwU, ingrese las 3 notas porfavor :3");

rl.question("1ra nota: ", (input1) => {
    nota1 = parseFloat(input1);
    rl.question("2da nota: ", (input2) => {
        nota2 = parseFloat(input2);
        rl.question("3ra nota: ", (input3) => {
            nota3 = parseFloat(input3);
            
            promedio = (nota1 + nota2 + nota3) / 3;
            
            console.log("Primera nota: " + nota1);
            console.log("Segunda nota: " + nota2);
            console.log("Tercera nota: " + nota3);
            console.log("Promedio: " + promedio.toFixed(2));
            
            rl.close();
        });
    });
});