const express = require('express');
const { exec } = require('child_process');

const app = express();
app.use(express.json());

app.post('/ping', (req, res) => {
  const { host } = req.body;

  // ERROR PARA SEMGREP: Concatenar entrada del usuario directo en exec()
  exec(`ping -n 1 ${host}`, (error, stdout, stderr) => {
    if (error) {
      return res.status(500).json({ error: stderr });
    }
    res.json({ resultado: stdout });
  });
});

app.listen(3000, () => {
  console.log('Servidor listo en http://localhost:3000');
});