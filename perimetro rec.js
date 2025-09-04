// Ejercicio 4: Perímetro de un rectángulo 
const readline = require("readline"); 

const rl = readline.createInterface({ 

  input: process.stdin, 

  output: process.stdout 

}); 

rl.question("Ingrese el ancho del rectángulo: ", (a) => { 

  rl.question("Ingrese el alto del rectángulo: ", (h) => { 

    let ancho = parseFloat(a); 

    let alto = parseFloat(h); 

    let perimetro = 2 * (ancho + alto); 
    
    console.log(`El perímetro del rectángulo es: ${perimetro}`); 

    rl.close(); 

  }); 

}); 