const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.post('/alunos/notas', (req, res) => {
  const { nome, notas } = req.body;

  if (typeof nome !== 'string' || !Array.isArray(notas)) {
    return res.status(400).json({ erro: "Dados inválidos. Envie 'nome' (string) e 'notas' (array de números)." });
  }

  const todasNumericas = notas.every(nota => typeof nota === 'number');

  if (!todasNumericas) {
    return res.status(400).json({ erro: "Todas as notas devem ser números." });
  }


  const soma = notas.reduce((total, nota) => total + nota, 0);
  const media = soma / notas.length;

  const situacao = media >= 6 ? "APROVADO" : "REPROVADO";

  
  res.json({
    nome,
    media: media.toFixed(2), 
    situacao
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
