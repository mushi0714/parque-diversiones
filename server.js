const express = require('express');
const path = require('path');
const app = express();
const PORT = 2000;

// Middleware para archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Ruta principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Servidor del Parque Diversiones en: http://localhost:${PORT}`);
});