// Ejercicio 1: Metros a centímetros 
const readline = require("readline"); 

const rl = readline.createInterface({ 

  input: process.stdin, 

  output: process.stdout 

}); 

rl.question("Ingrese la cantidad en metros: ", (metros) => { 

  let cm = parseFloat(metros) * 100; 

  console.log(`${metros} metros equivalen a ${cm} centímetros.`); 

  rl.close(); 

}); 