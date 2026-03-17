const formTarea= document.getElementById('formTarea');

formTarea.addEventListener('submit', async (e) =>{
    e.preventDefault();
    adicionarTarea();
})

async function adicionarTarea(){
    const tareaInput = document.getElementById('tarea');
    const descripcion = tareaInput.value.trim();
    if (!descripcion) {
        alert('Por favor, ingresa una descripción para la tarea.');
        return;
    }
    try {
        const response = await fetch('/api/tareas', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ descripcion })
        });
        if (response.ok) {
            const nuevaTarea = await response.json();
            console.log('Tarea añadida:', nuevaTarea);
            tareaInput.value = '';
            cargarTareas(); // Recargar la lista después de agregar
        } else {
            const errorData = await response.json();
            alert('Error al añadir tarea: ' + errorData.error);
        }
    } catch (error) {
        console.error('Error al conectar con el servidor:', error);
        alert('Error al conectar con el servidor. Por favor, intenta nuevamente.');
    }
}

async function cargarTareas(){
    try {
        const response = await fetch('/api/tareas');
        if (response.ok) {
            const tareas = await response.json();
            console.log('Tareas cargadas:', tareas);
            renderizarTareas(tareas);
        } else {
            const errorData = await response.json();
            alert('Error al cargar tareas: ' + errorData.error);
        }   
    } catch (error) {
        console.error('Error al conectar con el servidor:', error);
        alert('Error al conectar con el servidor. Por favor, intenta nuevamente.');
    }
}

function renderizarTareas(tareas) {
    const ul = document.querySelector('ul');
    ul.innerHTML = ''; // Limpiar la lista
    if (tareas.length === 0) {
        ul.innerHTML = '<li>No tiene ninguna tarea todavía</li>';
        return;
    }
    tareas.forEach(tarea => {
        const li = document.createElement('li');
        li.className = tarea.completada ? 'completada' : '';
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = tarea.completada;
        checkbox.addEventListener('change', () => toggleCompletada(tarea.id, checkbox.checked));
        
        const span = document.createElement('span');
        span.textContent = tarea.descripcion;
        
        const buttonEliminar = document.createElement('button');
        buttonEliminar.textContent = 'Eliminar';
        buttonEliminar.addEventListener('click', () => eliminarTarea(tarea.id));
        
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(buttonEliminar);
        ul.appendChild(li);
    });
}

async function toggleCompletada(id, completada) {
    try {
        const response = await fetch(`/api/tareas/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ completada })
        });
        if (response.ok) {
            console.log('Tarea actualizada');
            cargarTareas(); // Recargar la lista
        } else {
            const errorData = await response.json();
            alert('Error al actualizar tarea: ' + errorData.error);
        }
    } catch (error) {
        console.error('Error al conectar con el servidor:', error);
        alert('Error al conectar con el servidor. Por favor, intenta nuevamente.');
    }
}

async function eliminarTarea(id) {
    try {
        const response = await fetch(`/api/tareas/${id}`, {
            method: 'DELETE'
        });
        if (response.ok) {
            console.log('Tarea eliminada');
            cargarTareas(); // Recargar la lista
        } else {
            const errorData = await response.json();
            alert('Error al eliminar tarea: ' + errorData.error);
        }
    } catch (error) {
        console.error('Error al conectar con el servidor:', error);
        alert('Error al conectar con el servidor. Por favor, intenta nuevamente.');
    }
}

window.onload = cargarTareas;
