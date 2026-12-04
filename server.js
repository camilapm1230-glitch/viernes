const express = require('express');
const { execFile } = require('child_process');

const app = express();
app.use(express.json());

// Endpoint POST reparado y seguro
app.post('/ping', (req, res) => {
  const { host } = req.body;

  // SOLUCIÓN: Usar execFile con los argumentos separados en un array
  execFile('ping', ['-n', '1', String(host)], (error, stdout, stderr) => {
    if (error) {
      return res.status(500).json({ error: stderr });
    }
    res.json({ resultado: stdout });
  });
});

app.listen(3000, () => {
  console.log('Servidor listo en http://localhost:3000');
});