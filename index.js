const express =  require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

let tareas = [];
let idCounter = 1;

app.get('/api/tareas', (req,res) =>{    
    res.json(tareas);
})

app.post('/api/tareas', (req, res)=>{
    const { descripcion } = req.body;
    if (!descripcion) {
        return res.status(400).json({ error: 'Descripción requerida' });
    }
    const nuevaTarea = {
        id: idCounter++,
        descripcion,
        completada: false
    };
    tareas.push(nuevaTarea);
    res.status(201).json(nuevaTarea);
})

app.delete('/api/tareas/:id', (req,res)=>{
    const id = parseInt(req.params.id);
    const index = tareas.findIndex(t => t.id === id);
    if (index === -1) {
        return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    const tareaEliminada = tareas.splice(index, 1);
    res.json(tareaEliminada[0]);
})

app.put('/api/tareas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = tareas.findIndex(t => t.id === id);
    if (index === -1) {
        return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    const { descripcion, completada } = req.body;
    if (descripcion !== undefined) {
        tareas[index].descripcion = descripcion;
    }
    if (completada !== undefined) {
        tareas[index].completada = completada;
    }
    res.json(tareas[index]);
})

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
