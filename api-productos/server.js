const express = require('express');
const cors = require('cors');
const productosDB = require('./data/productos');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/api/productos', (req, res) => res.json(productosDB.getAll()));

app.get('/api/productos/:id', (req, res) => {
  const producto = productosDB.getById(req.params.id);
  if (!producto) return res.status(404).json({ mensaje: 'Producto no encontrado' });
  res.json(producto);
});

app.post('/api/productos', (req, res) => {
  const { nombre, precio, stock, categoria } = req.body;
  if (!nombre || precio == null) return res.status(400).json({ mensaje: 'Nombre y precio son requeridos' });
  res.status(201).json(productosDB.create({ nombre, precio, stock: stock || 0, categoria: categoria || '' }));
});

app.put('/api/productos/:id', (req, res) => {
  const actualizado = productosDB.update(req.params.id, req.body);
  if (!actualizado) return res.status(404).json({ mensaje: 'Producto no encontrado' });
  res.json(actualizado);
});

app.delete('/api/productos/:id', (req, res) => {
  const eliminado = productosDB.delete(req.params.id);
  if (!eliminado) return res.status(404).json({ mensaje: 'Producto no encontrado' });
  res.status(204).send();
});

app.listen(PORT, () => console.log(`✅ API corriendo en http://localhost:${PORT}`));
