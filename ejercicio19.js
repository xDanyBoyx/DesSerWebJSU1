/*19.- Usa fetch() para obtener información de https://jsonplaceholder.typicode.com/todos/1 y muestra el resultado
en consola.*/

// Usamos fetch() para hacer la solicitud HTTP a la API
fetch('https://jsonplaceholder.typicode.com/todos/1')
  .then(response => {
    if (!response.ok) {
      throw new Error('Error en la solicitud: ' + response.status);
    }
    return response.json(); // Convierte la respuesta a formato JSON
  })
  .then(data => {
    console.log('Resultado:', data);
  })
  .catch(error => {
    console.error('Hubo un problema con la solicitud fetch:', error);
  });
