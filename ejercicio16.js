//16.- Crea una función que valide si una cadena de texto es un correo electrónico válido

//GENERAMOS LA FUNCIÓN PARA VALIDAR EL CORREO
function esCorreoValido(correo) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //DEFINIMOS LOS CARACTERES DEL CORREO
  return regex.test(correo);
}

//GENERAMOS ALGUNAS IMPRESIONES
console.log(esCorreoValido("usuario@dominio.com")); // si
console.log(esCorreoValido("usuario@dominio"));     // no
console.log(esCorreoValido("usuario@.com"));        // no
console.log(esCorreoValido("usuario.com"));         // no