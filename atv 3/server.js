const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.post('/soma', (req, res) => {
  const { numeros } = req.body;

  if (!Array.isArray(numeros)) {
    return res.status(400).json({ erro: "mande  um array chamado 'numeros'." });
  }

  const todosSaoNumeros = numeros.every(num => typeof num === 'number');

  if (!todosSaoNumeros) {
    return res.status(400).json({ erro: "Todos os valores devem ser numéricos." });
  }

  const soma = numeros.reduce((total, atual) => total + atual, 0);

  res.json({ resultado: soma });
});


app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
