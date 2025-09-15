const express = require("express");
const servidor = express();
const PORTA = 8081; 

servidor.use(express.json());

servidor.post('/calcular', (req, res) => {
    const { valores } = req.body; 

    
    if (!Array.isArray(valores)) {
  return res.status(400).json({
    erro: "O campo 'valores' está incorreto.",
  });
}

    const total = valores
        .filter(item => typeof item === 'number' && !isNaN(item))
        .reduce((acumulador, atual) => acumulador + atual, 0);

    res.json({ resultado: total });
});

servidor.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});