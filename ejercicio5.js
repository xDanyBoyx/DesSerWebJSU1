/*5.- Escribe una función llamada saludar(nombre) que reciba un nombre y devuelva un mensaje de saludo, por ejemplo: 
"Hola, Juan".*/

//DEFINIMOS EL NOMBRE
var  nombre = 'daniel';

//GENERAMOS LA FUNCIÓN DEL SALUDO
function saludar(nombre){
    var saludo = 'hola, ' //DEFINIMOS EL SALUDO
  return console.log(saludo+nombre) //IMPRIMIMOS EN CONSOLA
    
}
saludar(nombre); //MANDAMOS A LLAMAR A LA FUNCIÓN