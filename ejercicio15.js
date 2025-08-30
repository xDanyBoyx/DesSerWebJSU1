//15.- Modifica la función del ejercicio anterior para que use async y await.

//FUNCIÓN DE LA PROMESA
function promesaConRetraso() {
    return new Promise((resolve) => {
        setTimeout(() => { //DAMOS TIEMPO Y MENSAJE A LA PROMESA
            resolve("Promesa resuelta");
        }, 2000);
    });
}

//DAMOS SINCRONIA Y ESPERA A LA RESOLUCIÓN
async function ejecutarPromesa() {
    const mensaje = await promesaConRetraso();
    console.log(mensaje);
}

//EJECUTAMOS LA FUNCIÓN
ejecutarPromesa();
