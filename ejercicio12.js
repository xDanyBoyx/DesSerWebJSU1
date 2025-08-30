//Dado let precios = [10, 20, 30, 40], usa .reduce() para obtener el total de la suma de los precios.

//DEFINIMOS EL ARREGLO
let precios = [10, 20, 30, 40]

//VALOR INICIAL PARA LA SUMA
const initialValue = 0;

//USO DEL REDUCE PARA SUMAR EL ARRAY
const sumWithInitial = precios.reduce(
  (accumulator, currentValue) => accumulator + currentValue,
  initialValue,
);

//IMPRIMIMOS EN CONSOLA
console.log(sumWithInitial);