/*10.-Dado el arreglo let edades = [12, 18, 25, 10, 30, 16], usa filter()
para crear un nuevo arreglo solo con los mayores de edad.*/

//GENERAMOS EL ARREGLO
let edades = [12, 18, 25, 10, 30, 16]

//GENERAMOS UNA FUNCIÓN PARA PODER FILTRAR LAS EDADES
function edadesfil(edades){
    return edades >= 18;
}

//GENERAMOS EL NUEVO ARREGLO FILTRADO
var edadesfilt = [12, 18, 25, 10, 30, 16].filter(edadesfil);
console.log(edadesfilt);