const express = require("express");
const servidor = express();
const PORTA = 8081;
const fs = require("fs");
const caminho = require("path");

servidor.use(express.json());

servidor.post("/somar-valores", (req, res) => {
    try {
        const { valores } = req.body;

        // Verificação se é um array
        if (!Array.isArray(valores)) {
            return res.status(400).json({ erro: "O campo 'valores' deve ser um array de números." });
        }

        // Verifica se todos os itens são números válidos
        const saoNumerosValidos = valores.every(item => typeof item === "number" && !isNaN(item));
        if (!saoNumerosValidos) {
            return res.status(400).json({ erro: "Todos os itens devem ser números válidos." });
        }

        // Soma todos os valores
        const total = valores.reduce((acum, numero) => acum + numero, 0);

        res.status(201).json({ resultado: total });
    } catch (err) {
        console.error(err);
        res.status(500).json({ erro: "Erro interno no servidor." });
    }
});

servidor.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
