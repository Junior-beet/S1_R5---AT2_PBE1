const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post("/alunos/notas", (req, res) => {
  const { nome, nota1, nota2, nota3, nota4 } = req.body;

  if (
    !nome ||
    nota1 === undefined ||
    nota2 === undefined ||
    nota3 === undefined ||
    nota4 === undefined
  ) {
    return res.status(400).json({
      erro: "Corpo da requisição inválido. Certifique-se de enviar 'nome' e as notas (nota1, nota2, nota3, nota4).",
    });
  }

  const somaDasNotas = nota1 + nota2 + nota3 + nota4;
  const media = somaDasNotas / 4;

  const situacao = media >= 6 ? "APROVADO" : "REPROVADO";

  res.json({
    nome: nome,
    media: media.toFixed(2),
    situacao: situacao,
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
