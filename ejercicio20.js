/*Crea un array llamado tareas que almacene objetos { id, descripcion, completado }. Agrega funciones para:
Agregar una tarea.
Eliminar una tarea por id.
Marcar una tarea como completada.*/

let tareas = [];

// Agregar tarea
function agregarTarea(id, descripcion) {
    tareas.push({ id, descripcion, completado: false });
    console.log("Tarea agregada:", tareas);
}

// Eliminar tarea por id
function eliminarTarea(id) {
    tareas = tareas.filter(tarea => tarea.id !== id);
    console.log("Tarea eliminada:", tareas);
}

// Marcar tarea como completada
function completarTarea(id) {
    const tarea = tareas.find(tarea => tarea.id === id);
    if (tarea) {
        tarea.completado = true;
        console.log("Tarea completada:", tarea);
    } else {
        console.log("Tarea no encontrada");
    }
}

agregarTarea(1, "Aprender Node.js");
agregarTarea(2, "Practicar JavaScript");
completarTarea(1);
eliminarTarea(2);