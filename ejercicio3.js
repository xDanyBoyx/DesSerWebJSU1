//3.- Escribe un programa que pregunte al usuario su edad y le diga si es mayor de edad (18 años o más) o no.

//IMPORTACIÓN DE LA LIBRERÍA
const prompt = require('prompt-sync')();
//DEFINIMOS LA CARIABLE EDAD Y LE ASIGNANMOS UNA ENTRADA EN EL PROMPT
var edad = prompt('¿CUÁNTOS AÑOS TIENES? ');

//SI LA ENTRADA ES MENOR A 18 ES MENOR DE EDAD
if(edad < 18){
    console.log(`ERES MENOR DE EDAD`);
//DE LO CONTRARIO ES MAYOR DE EDAD
}else{
    console.log(`ERES MAYOR DE EDAD`);
}



