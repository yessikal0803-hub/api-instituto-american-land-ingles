const express = require('express');
const app = express();
app.use(express.json());

let estudiantes = [
  { id: 1, nombre: "María López", edad: 20, curso: "Inglés A1", correo: "maria@correo.com" },
  { id: 2, nombre: "Juan Pérez", edad: 22, curso: "Inglés A2", correo: "juan@correo.com" }
];

app.get('/api/estudiantes', (req, res) => {
  res.json(estudiantes);
});

app.get('/api/estudiantes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const est = estudiantes.find(e => e.id === id);
  if (est) res.json(est);
  else res.status(404).json({ mensaje: "Estudiante no encontrado" });
});

app.post('/api/estudiantes', (req, res) => {
  const { nombre, edad, curso, correo } = req.body;
  if (!nombre || !edad || !curso || !correo) {
    return res.status(400).json({ mensaje: "Faltan datos obligatorios" });
  }
  const nuevo = { id: estudiantes.length + 1, nombre, edad, curso, correo };
  estudiantes.push(nuevo);
  res.status(201).json({ mensaje: "Estudiante creado", datos: nuevo });
});

app.put('/api/estudiantes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const indice = estudiantes.findIndex(e => e.id === id);
  if (indice === -1) return res.status(404).json({ mensaje: "Estudiante no encontrado" });
  const { nombre, edad, curso, correo } = req.body;
  estudiantes[indice] = { id, nombre, edad, curso, correo };
  res.json({ mensaje: "Actualizado correctamente", datos: estudiantes[indice] });
});

app.delete('/api/estudiantes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const indice = estudiantes.findIndex(e => e.id === id);
  if (indice === -1) return res.status(404).json({ mensaje: "Estudiante no encontrado" });
  estudiantes.splice(indice, 1);
  res.json({ mensaje: "Estudiante eliminado" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log("✅ Servidor corriendo en http://localhost:" + PORT);
});