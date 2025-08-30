//17.- Dado un string "Hola, cómo estás?", conviértelo a mayúsculas y elimina las comas.

//DEFINIMOS LA CADENA
var cadena = "Hola, cómo estás?";

//RELIMINAMOS LAS COMAS
var cadenaNoComas= cadena.replace(/[,]/g,'')

//GENERAMOS LAS MAYUSCULAS
cadenaChida= cadenaNoComas.toUpperCase();

console.log(cadenaChida)