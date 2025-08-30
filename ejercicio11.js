//Dado let numeros = [1, 2, 3, 4, 5], usa .map() para obtener un nuevo array donde cada número esté elevado al cuadrado.

//GENERAMOS EL ARREGLO
let numeros = [1, 2, 3, 4, 5];

//LOS ELEVAMOS AL CUADRADO MULTIPLICANDOLOS POR SI MISMOS
let numeroselevados = numeros.map(function(element) {
    return element * element;
});

//LOS IMPRIMIMOS EN CONSOLA
console.log(numeroselevados); 
