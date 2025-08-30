//14.- Crea una función que devuelva una promesa que se resuelva después de 2 segundos con el mensaje "Promesa resuelta".

//DEFINIMOS LA FUNCIÓN DE LA PROMESA
function promesaConRetraso() {
    return new Promise((resolve) => {
        setTimeout(() => { //DEFINIMOS EL TIEMPO Y EL MENSAJE DE LA PROMESA
            resolve("Promesa resuelta");
        }, 2000);
    });
}

//RESOLVEMOS LA PROMESA
promesaConRetraso().then((mensaje) => {
    console.log(mensaje);
});
